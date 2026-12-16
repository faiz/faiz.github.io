// Multi-Pass HDR WebGL2 Engine for Sylva & Worlds:
// 1. Dynamic texel-snapped high-res Sun Shadow Map pass (with alpha-tested swaying foliage!)
// 2. Real-time Planar Reflection pass (mirrors sky, skylights, arches, neon, bar & canopy!)
// 3. Main HDR Scene pass (HalfFloat RGBA16F + DepthTexture)
// 4. Half-Res Real-Time GTAO + Screen-Space Sun Contact Shadows + Depth-Aware Bilateral Blur!
// 5. Half-Res Ray-Marched Volumetric God Rays pass + separable blur
// 6. 4-level mip-pyramid HDR bloom (13-tap Karis prefilter downsample + tent upsample)
// 7. Final AgX Filmic Tonemapping + GTAO Composite + Eye Adaptation + Subtle Body-Cam Optical Pass
//    (multi-scale bloom halo, 4-tap luminance micro-sharpen, teal-indigo toe / amber highlight grade)

import * as THREE from 'three';
import { WATER_Y, SUN_DIR, getCanopyOpenness } from '../world/terrainMath.js';
import {
  FULLSCREEN_VERT,
  VOLUMETRIC_FRAG,
  BLUR_FRAG,
  BLOOM_DOWN_FRAG,
  BLOOM_UP_FRAG,
  COMPOSITE_FRAG,
} from '../shaders/postShaders.js';
import { SSAO_FRAG, SSAO_BLUR_FRAG } from '../shaders/ssaoShader.js';

export function detectSoftwareWebGL(gl) {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    const s = String(rendererStr || '').toLowerCase();
    return s.includes('swiftshader') || s.includes('llvmpipe') || s.includes('softpipe') || s.includes('microsoft basic render');
  } catch {
    return false;
  }
}

export function detectMobileDevice() {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const uaMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || '');
  return !!(coarse || uaMobile || (navigator.maxTouchPoints > 1 && window.innerWidth < 1100));
}

const QUALITY_PRESETS = {
  compat: { dpr: 1.0, shadowSize: 2048, reflW: 854, reflH: 480, volScale: 0.50, volSteps: 40, ssaoScale: 0.5, reflEveryN: 2, bloomScale: 0.35 },
  mobile: { dpr: 1.5, shadowSize: 2048, reflW: 640, reflH: 360, volScale: 0.45, volSteps: 20, ssaoScale: 0.5, reflEveryN: 1, bloomScale: 0.35 },
  medium: { dpr: 1.25, shadowSize: 2048, reflW: 768, reflH: 432, volScale: 0.50, volSteps: 22, ssaoScale: 0.5, reflEveryN: 1, bloomScale: 0.35 },
  high:   { dpr: 1.5, shadowSize: 3072, reflW: 1024, reflH: 576, volScale: 0.50, volSteps: 42, ssaoScale: 0.5, reflEveryN: 1, bloomScale: 0.50 },
  ultra:  { dpr: 2.0, shadowSize: 4096, reflW: 1280, reflH: 720, volScale: 0.65, volSteps: 44, ssaoScale: 0.65, reflEveryN: 1, bloomScale: 0.50 },
};

export class ForestRenderer {
  constructor(canvas, onContextLost = () => {}) {
    this.canvas = canvas;
    const captureMode = typeof window !== 'undefined' && window.location.search.includes('capture=1');
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: captureMode,
      stencil: false,
      depth: true,
    });
    this.renderer.autoClear = false;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    const gl = this.renderer.getContext();
    this.isSoftware = detectSoftwareWebGL(gl);
    this.isMobile = detectMobileDevice();
    this.maxFragSamplers = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS);
    this.qualityName = this.isSoftware ? 'compat' : this.isMobile ? 'mobile' : 'high';
    this.preset = QUALITY_PRESETS[this.qualityName];

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.frameCount = 0;

    this.exposureBase = 0.96;
    this.currentExposure = 0.96;
    this.volumetricIntensity = 0.48;
    this.bodyCamLens = 0.65;
    this.ssaoStrength = 0.85;
    this.contrastBoost = 0.45;
    this.hasSun = true;

    this.sunCam = new THREE.OrthographicCamera(-26, 26, 26, -26, 1.0, 125.0);
    this.sunDir = new THREE.Vector3(SUN_DIR[0], SUN_DIR[1], SUN_DIR[2]).normalize();
    this.shadowExtent = 26.0;
    this.shadowFocusDist = 11.0;
    this.useCanopyAdaptation = true;
    this.sunShadowMatrix = new THREE.Matrix4();
    this.lastShadowPos = new THREE.Vector3(999, 999, 999);
    this._sunDirView = new THREE.Vector3();
    this._normalMat3 = new THREE.Matrix3();

    this.reflCam = new THREE.PerspectiveCamera();
    this.reflVP = new THREE.Matrix4();

    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const fsGeo = new THREE.PlaneGeometry(2, 2);

    this.ssaoMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDepth: { value: null },
        uProj: { value: new THREE.Matrix4() },
        uInvProj: { value: new THREE.Matrix4() },
        uTexelSize: { value: new THREE.Vector2(1 / 640, 1 / 360) },
        uSunDirView: { value: new THREE.Vector3(0, 1, 0) },
        uHasSun: { value: 1.0 },
        uTime: { value: 0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: SSAO_FRAG,
    });

    this.ssaoBlurMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: null },
        uDirection: { value: new THREE.Vector2(1 / 640, 0) },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: SSAO_BLUR_FRAG,
    });

    this.volMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tDepth: { value: null },
        uShadowMap: { value: null },
        uInvProj: { value: new THREE.Matrix4() },
        uInvView: { value: new THREE.Matrix4() },
        uShadowMatrix: { value: new THREE.Matrix4() },
        uCamPos: { value: new THREE.Vector3() },
        uSunDir: { value: this.sunDir },
        uSunColor: { value: new THREE.Vector3(14.5, 9.0, 3.6) },
        uVolColor: { value: new THREE.Vector3(1.12, 0.78, 0.36) },
        uTime: { value: 0 },
        uSteps: { value: this.preset.volSteps },
        uIntensity: { value: this.volumetricIntensity },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: VOLUMETRIC_FRAG,
    });

    this.blurMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: null },
        uDirection: { value: new THREE.Vector2(1 / 512, 0) },
        uThreshold: { value: 0.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: BLUR_FRAG,
    });

    this.bloomDownMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: null },
        uTexel: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
        uThreshold: { value: 0.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: BLOOM_DOWN_FRAG,
    });

    this.bloomUpMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tInput: { value: null },
        tBase: { value: null },
        uTexel: { value: new THREE.Vector2(1 / 160, 1 / 90) },
        uRadius: { value: 1.0 },
        uUpWeight: { value: 1.0 },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: BLOOM_UP_FRAG,
    });

    this.compMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: null },
        tVolumetric: { value: null },
        tBloom: { value: null },
        tSSAO: { value: null },
        uExposure: { value: this.currentExposure },
        uTime: { value: 0 },
        uBodyCamLens: { value: this.bodyCamLens },
        uSSAOStrength: { value: this.ssaoStrength },
        uContrastBoost: { value: this.contrastBoost },
      },
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: COMPOSITE_FRAG,
    });

    this.postMesh = new THREE.Mesh(fsGeo, this.compMat);
    this.postScene = new THREE.Scene();
    this.postScene.add(this.postMesh);

    this._initTargets();

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      onContextLost();
    });
  }

  setQuality(name) {
    if (name === 'auto') {
      name = this.isSoftware ? 'compat' : this.isMobile ? 'mobile' : 'high';
    }
    if (!QUALITY_PRESETS[name]) return;
    this.qualityName = name;
    this.preset = QUALITY_PRESETS[name];
    this.volMat.uniforms.uSteps.value = this.preset.volSteps;
    this._disposeTargets();
    this._initTargets();
    this.lastShadowPos.set(999, 999, 999);
  }

  _disposeTargets() {
    this.shadowRT?.dispose();
    this.planarReflRT?.dispose();
    this.hdrRT?.dispose();
    this.ssaoRT1?.dispose();
    this.ssaoRT2?.dispose();
    this.volRT?.dispose();
    this.volBlurRT?.dispose();
    for (const rt of this.bloomDown || []) rt.dispose();
    for (const rt of this.bloomUp || []) rt.dispose();
    this.bloomDown = [];
    this.bloomUp = [];
  }

  _initTargets() {
    const p = this.preset;
    const dpr = Math.min(window.devicePixelRatio || 1, p.dpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.width, this.height, false);

    const rw = Math.max(1, Math.floor(this.width * dpr));
    const rh = Math.max(1, Math.floor(this.height * dpr));

    const shadowDepth = new THREE.DepthTexture(p.shadowSize, p.shadowSize);
    shadowDepth.type = THREE.UnsignedIntType;
    shadowDepth.minFilter = THREE.NearestFilter;
    shadowDepth.magFilter = THREE.NearestFilter;
    this.shadowRT = new THREE.WebGLRenderTarget(p.shadowSize, p.shadowSize, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthTexture: shadowDepth,
    });

    this.planarReflRT = new THREE.WebGLRenderTarget(p.reflW, p.reflH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: true,
    });

    const sceneDepth = new THREE.DepthTexture(rw, rh);
    sceneDepth.type = THREE.UnsignedIntType;
    sceneDepth.minFilter = THREE.NearestFilter;
    sceneDepth.magFilter = THREE.NearestFilter;
    this.hdrRT = new THREE.WebGLRenderTarget(rw, rh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthTexture: sceneDepth,
    });

    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
    };

    const sw = Math.max(64, Math.floor(rw * (p.ssaoScale || 0.5)));
    const sh = Math.max(36, Math.floor(rh * (p.ssaoScale || 0.5)));
    this.ssaoRT1 = new THREE.WebGLRenderTarget(sw, sh, rtOpts);
    this.ssaoRT2 = new THREE.WebGLRenderTarget(sw, sh, rtOpts);

    const vw = Math.max(64, Math.floor(rw * p.volScale));
    const vh = Math.max(36, Math.floor(rh * p.volScale));
    this.volRT = new THREE.WebGLRenderTarget(vw, vh, rtOpts);
    this.volBlurRT = new THREE.WebGLRenderTarget(vw, vh, rtOpts);

    // 4-level bloom pyramid: L0 1/2, L1 1/4, L2 1/8, L3 1/16 res (+ upsample accumulators for L0..L2)
    this.bloomDown = [];
    this.bloomUp = [];
    for (let i = 0; i < 4; i++) {
      const div = 2 << i;
      const bw = Math.max(8, Math.floor(rw / div));
      const bh = Math.max(8, Math.floor(rh / div));
      this.bloomDown.push(new THREE.WebGLRenderTarget(bw, bh, rtOpts));
      if (i < 3) this.bloomUp.push(new THREE.WebGLRenderTarget(bw, bh, rtOpts));
    }
  }

  resize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this._disposeTargets();
    this._initTargets();
  }

  configureWorld(world, exposureOffsetEV = 0) {
    const cfg = world.skyConfig || {};
    if (cfg.sunDir) this.sunDir.set(cfg.sunDir[0], cfg.sunDir[1], cfg.sunDir[2]).normalize();
    if (cfg.sunColor) {
      this.volMat.uniforms.uSunColor.value.set(cfg.sunColor[0], cfg.sunColor[1], cfg.sunColor[2]);
      this.hasSun = (cfg.sunColor[0] + cfg.sunColor[1] + cfg.sunColor[2]) > 0.05;
    } else {
      this.hasSun = true;
    }
    if (cfg.volumetricColor) this.volMat.uniforms.uVolColor.value.set(cfg.volumetricColor[0], cfg.volumetricColor[1], cfg.volumetricColor[2]);
    this.volumetricIntensity = cfg.volumetricIntensity ?? 0.45;
    // Tighter default sun-shadow frustum for architectural interiors (16-20 m halls) so 3-4 cm
    // mullions, louver slats & rail bars resolve to >= 2 shadow texels; Sylva keeps its wide 26 m canopy.
    this.shadowExtent = cfg.shadowExtent ?? (world.id === 'sylva' ? 26.0 : 18.0);
    if (cfg.indoor && cfg.shadowExtent === undefined) this.shadowExtent = 17.0;
    this.shadowFocusDist = cfg.shadowFocusDist ?? 11.0;
    this.useCanopyAdaptation = !!cfg.useCanopyAdaptation;
    this.ssaoStrength = cfg.ssaoStrength ?? (world.id === 'sylva' ? 0.55 : 0.92);
    this.contrastBoost = cfg.contrastBoost ?? (world.id === 'sylva' ? 0.15 : 0.85);
    this.worldExposureBase = cfg.exposureBase ?? 0.96;
    this.exposureBase = this.worldExposureBase * Math.pow(2.0, exposureOffsetEV);
    this.currentExposure = this.exposureBase;
    this.lastShadowPos.set(999, 999, 999);
    this.frameCount = 0;
  }

  _updateSunShadowMap(world, camera) {
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    const focus = camera.position.clone().addScaledVector(forward, this.shadowFocusDist);
    focus.y = Math.max(focus.y, 1.0);

    const moved = focus.distanceTo(this.lastShadowPos) > 0.35;
    if (this.isSoftware && !moved && this.frameCount > 2 && this.frameCount % 4 !== 0) {
      return;
    }
    this.lastShadowPos.copy(focus);

    const extent = this.shadowExtent;
    this.sunCam.left = -extent;
    this.sunCam.right = extent;
    this.sunCam.top = extent;
    this.sunCam.bottom = -extent;
    this.sunCam.near = 1.0;
    this.sunCam.far = 128.0;
    this.sunCam.updateProjectionMatrix();

    this.sunCam.position.copy(focus).addScaledVector(this.sunDir, 56.0);
    this.sunCam.lookAt(focus);
    this.sunCam.updateMatrixWorld(true);

    const smSize = this.preset.shadowSize;
    const worldPerTexel = (extent * 2.0) / smSize;
    const lsOrigin = focus.clone().applyMatrix4(this.sunCam.matrixWorldInverse);
    lsOrigin.x = Math.round(lsOrigin.x / worldPerTexel) * worldPerTexel;
    lsOrigin.y = Math.round(lsOrigin.y / worldPerTexel) * worldPerTexel;
    const snappedWorld = lsOrigin.applyMatrix4(this.sunCam.matrixWorld);
    this.sunCam.position.copy(snappedWorld).addScaledVector(this.sunDir, 56.0);
    this.sunCam.lookAt(snappedWorld);
    this.sunCam.updateMatrixWorld(true);

    this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix, this.sunCam.matrixWorldInverse);
    world.shared.uShadowMatrix.value.copy(this.sunShadowMatrix);
    world.shared.uShadowTexelSize.value.set(1.0 / smSize, 1.0 / smSize);

    const gl = this.renderer;
    const casterSet = new Set();
    const savedMats = [];
    for (const item of world.shadowCasters) {
      casterSet.add(item.mesh);
      savedMats.push(item.mesh.material);
      item.mesh.material = item.depthMat;
    }
    const hiddenNodes = [];
    for (const child of world.scene.children) {
      if (!casterSet.has(child) && child.visible) {
        child.visible = false;
        hiddenNodes.push(child);
      }
    }
    world.shared.uShadowMap.value = world.dummyTex;

    gl.setRenderTarget(this.shadowRT);
    gl.clear(true, true, false);
    gl.render(world.scene, this.sunCam);

    for (let i = 0; i < world.shadowCasters.length; i++) {
      world.shadowCasters[i].mesh.material = savedMats[i];
    }
    for (const child of hiddenNodes) child.visible = true;

    world.shared.uShadowMap.value = this.shadowRT.depthTexture;
  }

  _renderPlanarReflection(world, camera) {
    if (!world.waterMesh) return;
    if (this.frameCount % this.preset.reflEveryN !== 0 && this.frameCount > 1) return;

    const waterY = world.waterY ?? WATER_Y;

    this.reflCam.fov = camera.fov;
    this.reflCam.aspect = camera.aspect;
    this.reflCam.near = camera.near;
    this.reflCam.far = camera.far;
    this.reflCam.updateProjectionMatrix();

    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const target = camera.position.clone().add(dir);

    this.reflCam.position.set(camera.position.x, 2.0 * waterY - camera.position.y, camera.position.z);
    const mirroredTarget = new THREE.Vector3(target.x, 2.0 * waterY - target.y, target.z);
    this.reflCam.up.set(0, -1, 0);
    this.reflCam.lookAt(mirroredTarget);
    this.reflCam.updateMatrixWorld(true);
    // Exact projective-texture matrix for puddle/mirror lookups (world -> reflection clip space)
    this.reflVP.multiplyMatrices(this.reflCam.projectionMatrix, this.reflCam.matrixWorldInverse);
    if (world.shared.uReflVP) world.shared.uReflVP.value.copy(this.reflVP);

    world.shared.uClipWater.value = 1.0;
    world.shared.uCamPos.value.copy(this.reflCam.position);
    world.shared.uPlanarRefl.value = world.dummyTex;
    world.waterMesh.visible = false;
    if (world.pollenPts) world.pollenPts.visible = false;

    const gl = this.renderer;
    gl.setRenderTarget(this.planarReflRT);
    gl.clear(true, true, false);
    gl.render(world.scene, this.reflCam);

    world.waterMesh.visible = true;
    if (world.pollenPts) world.pollenPts.visible = true;
    world.shared.uClipWater.value = 0.0;
    world.shared.uPlanarRefl.value = this.planarReflRT.texture;
  }

  render(world, camera, time, dt) {
    this.frameCount++;
    world.shared.uTime.value = time;
    if (world.update) world.update(time, dt);
    else if (world.updateFauna) world.updateFauna(time);

    // 1. Update focused high-res sun shadow map
    this._updateSunShadowMap(world, camera);

    // 2. Render real-time planar reflection pass (puddles / fountain / black marble mirror / creek)
    this._renderPlanarReflection(world, camera);

    // 3. Render Main HDR Scene into HalfFloat target + DepthTexture
    camera.updateMatrixWorld(true);
    world.shared.uCamPos.value.copy(camera.position);
    camera.getWorldDirection(world.shared.uCamDir.value);

    const gl = this.renderer;
    gl.setRenderTarget(this.hdrRT);
    gl.clear(true, true, false);
    gl.render(world.scene, camera);

    // 4. Real-Time Half-Res GTAO + Screen-Space Sun Contact Shadows + Depth-Aware Bilateral Blur!
    this._normalMat3.setFromMatrix4(camera.matrixWorldInverse);
    this._sunDirView.copy(this.sunDir).applyMatrix3(this._normalMat3).normalize();

    this.ssaoMat.uniforms.tDepth.value = this.hdrRT.depthTexture;
    this.ssaoMat.uniforms.uProj.value.copy(camera.projectionMatrix);
    this.ssaoMat.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    this.ssaoMat.uniforms.uTexelSize.value.set(1.0 / this.hdrRT.width, 1.0 / this.hdrRT.height);
    this.ssaoMat.uniforms.uSunDirView.value.copy(this._sunDirView);
    this.ssaoMat.uniforms.uHasSun.value = this.hasSun ? 1.0 : 0.0;
    this.ssaoMat.uniforms.uTime.value = time;

    this.postMesh.material = this.ssaoMat;
    gl.setRenderTarget(this.ssaoRT1);
    gl.render(this.postScene, this.postCam);

    this.postMesh.material = this.ssaoBlurMat;
    this.ssaoBlurMat.uniforms.tInput.value = this.ssaoRT1.texture;
    this.ssaoBlurMat.uniforms.uDirection.value.set(1.0 / this.ssaoRT1.width, 0);
    gl.setRenderTarget(this.ssaoRT2);
    gl.render(this.postScene, this.postCam);

    this.ssaoBlurMat.uniforms.tInput.value = this.ssaoRT2.texture;
    this.ssaoBlurMat.uniforms.uDirection.value.set(0, 1.0 / this.ssaoRT1.height);
    gl.setRenderTarget(this.ssaoRT1);
    gl.render(this.postScene, this.postCam);

    // 5. Ray-Marched Volumetric God Rays (half-res) + smooth separable blur
    this.volMat.uniforms.tDepth.value = this.hdrRT.depthTexture;
    this.volMat.uniforms.uShadowMap.value = this.shadowRT.depthTexture;
    this.volMat.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    this.volMat.uniforms.uInvView.value.copy(camera.matrixWorld);
    this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix);
    this.volMat.uniforms.uCamPos.value.copy(camera.position);
    this.volMat.uniforms.uTime.value = time;
    this.volMat.uniforms.uIntensity.value =
      world.shared.uGIMode.value === 0 ? this.volumetricIntensity : 0.0;

    this.postMesh.material = this.volMat;
    gl.setRenderTarget(this.volRT);
    gl.render(this.postScene, this.postCam);

    this.postMesh.material = this.blurMat;
    // v9: very tight 0.25x separable blur (only de-jitters): individual window shafts never smear
    // together across the dark pier shadow gaps (Sylva keeps its softer canopy shafts).
    const volSpread = world.id === 'sylva' ? 1.0 : 0.25;
    this.blurMat.uniforms.uThreshold.value = 0.0;
    this.blurMat.uniforms.tInput.value = this.volRT.texture;
    this.blurMat.uniforms.uDirection.value.set(volSpread / this.volRT.width, 0);
    gl.setRenderTarget(this.volBlurRT);
    gl.render(this.postScene, this.postCam);

    this.blurMat.uniforms.tInput.value = this.volBlurRT.texture;
    this.blurMat.uniforms.uDirection.value.set(0, volSpread / this.volRT.height);
    gl.setRenderTarget(this.volRT);
    gl.render(this.postScene, this.postCam);

    // 6. Mip-pyramid HDR bloom: smooth quadratic-knee threshold so ONLY the hottest sun-blasted window /
    //    skylight / neon pixels bloom, with a physically smooth exponential falloff (no halo rings).
    const bloomThreshold =
      world.id === 'club' ? 1.15 : world.id === 'sylva' ? 1.55 : world.id === 'piscine' ? 2.60 : 1.30;
    this.postMesh.material = this.bloomDownMat;
    let src = this.hdrRT.texture;
    let srcW = this.hdrRT.width;
    let srcH = this.hdrRT.height;
    for (let i = 0; i < this.bloomDown.length; i++) {
      const dst = this.bloomDown[i];
      this.bloomDownMat.uniforms.tInput.value = src;
      this.bloomDownMat.uniforms.uTexel.value.set(1.0 / srcW, 1.0 / srcH);
      this.bloomDownMat.uniforms.uThreshold.value = i === 0 ? bloomThreshold : 0.0;
      gl.setRenderTarget(dst);
      gl.render(this.postScene, this.postCam);
      src = dst.texture;
      srcW = dst.width;
      srcH = dst.height;
    }
    this.postMesh.material = this.bloomUpMat;
    let coarse = this.bloomDown[this.bloomDown.length - 1];
    for (let i = this.bloomUp.length - 1; i >= 0; i--) {
      const dst = this.bloomUp[i];
      this.bloomUpMat.uniforms.tInput.value = coarse.texture;
      this.bloomUpMat.uniforms.tBase.value = this.bloomDown[i].texture;
      this.bloomUpMat.uniforms.uTexel.value.set(1.0 / coarse.width, 1.0 / coarse.height);
      this.bloomUpMat.uniforms.uRadius.value = 1.0;
      this.bloomUpMat.uniforms.uUpWeight.value = 0.5;
      gl.setRenderTarget(dst);
      gl.render(this.postScene, this.postCam);
      coarse = dst;
    }
    const bloomTex = this.bloomUp[0].texture;

    // 7. Smooth Eye Adaptation
    const openness = this.useCanopyAdaptation ? getCanopyOpenness(camera.position.x, camera.position.z) : 0.45;
    const lookSun = Math.max(0, world.shared.uCamDir.value.dot(this.sunDir));
    const sunDip = world.id === 'club' ? 0.0 : lookSun * 0.14;
    const targetExp = this.exposureBase * (1.10 - openness * 0.14 - sunDip);
    const adaptRate = 1.0 - Math.exp(-Math.min(dt, 0.1) * 1.8);
    this.currentExposure += (targetExp - this.currentExposure) * adaptRate;

    // 8. Final AgX Filmic HDR + GTAO + Contact Shadow Composite -> Screen!
    this.compMat.uniforms.tScene.value = this.hdrRT.texture;
    this.compMat.uniforms.tVolumetric.value = this.volRT.texture;
    this.compMat.uniforms.tBloom.value = bloomTex;
    this.compMat.uniforms.tSSAO.value = this.ssaoRT1.texture;
    this.compMat.uniforms.uExposure.value = this.currentExposure;
    this.compMat.uniforms.uTime.value = time;
    this.compMat.uniforms.uBodyCamLens.value = this.bodyCamLens;
    this.compMat.uniforms.uSSAOStrength.value = this.ssaoStrength;
    this.compMat.uniforms.uContrastBoost.value = this.contrastBoost;

    this.postMesh.material = this.compMat;
    gl.setRenderTarget(null);
    gl.clear(true, false, false);
    gl.render(this.postScene, this.postCam);
  }
}
