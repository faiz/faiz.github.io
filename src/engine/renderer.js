// Multi-Pass HDR WebGL2 Engine for Sylva — Primeval Forest:
// 1. Dynamic texel-snapped high-res Sun Shadow Map pass (with alpha-tested swaying foliage!)
// 2. Real-time Planar Water Reflection pass (mirrors sky, canopy, trunks & ferns across WATER_Y)
// 3. Main HDR Scene pass (HalfFloat RGBA16F + DepthTexture)
// 4. Half-Res Ray-Marched Volumetric God Rays pass + separable blur
// 5. Separable HDR Bloom threshold & blur
// 6. Final AgX Filmic Tonemapping + Dynamic Eye Adaptation + Subtle Body-Cam Optical Pass

import * as THREE from 'three';
import { WATER_Y, SUN_DIR, getCanopyOpenness } from '../world/terrainMath.js';
import {
  FULLSCREEN_VERT,
  VOLUMETRIC_FRAG,
  BLUR_FRAG,
  COMPOSITE_FRAG,
} from '../shaders/postShaders.js';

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
  compat: { dpr: 1.0, shadowSize: 1024, reflW: 384, reflH: 216, volScale: 0.35, volSteps: 14, reflEveryN: 2, bloomScale: 0.25 },
  mobile: { dpr: 1.5, shadowSize: 2048, reflW: 512, reflH: 288, volScale: 0.45, volSteps: 20, reflEveryN: 1, bloomScale: 0.35 },
  medium: { dpr: 1.25, shadowSize: 2048, reflW: 640, reflH: 360, volScale: 0.5, volSteps: 22, reflEveryN: 1, bloomScale: 0.35 },
  high:   { dpr: 1.5, shadowSize: 3072, reflW: 854, reflH: 480, volScale: 0.5, volSteps: 30, reflEveryN: 1, bloomScale: 0.5 },
  ultra:  { dpr: 2.0, shadowSize: 4096, reflW: 1024, reflH: 576, volScale: 0.65, volSteps: 38, reflEveryN: 1, bloomScale: 0.5 },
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
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // Custom AgX + sRGB in composite pass!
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

    // Post-processing state
    this.exposureBase = 0.96;
    this.currentExposure = 0.96;
    this.volumetricIntensity = 0.48;
    this.bodyCamLens = 0.65;

    // Sun shadow orthographic camera
    this.sunCam = new THREE.OrthographicCamera(-26, 26, 26, -26, 1.0, 125.0);
    this.sunDir = new THREE.Vector3(SUN_DIR[0], SUN_DIR[1], SUN_DIR[2]).normalize();
    this.sunShadowMatrix = new THREE.Matrix4();
    this.lastShadowPos = new THREE.Vector3(999, 999, 999);

    // Mirrored reflection camera for planar creek & Emerald Pool reflections
    this.reflCam = new THREE.PerspectiveCamera();

    // Full-screen triangle/quad post-processing scene
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const fsGeo = new THREE.PlaneGeometry(2, 2);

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

    this.compMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: null },
        tVolumetric: { value: null },
        tBloom: { value: null },
        uExposure: { value: this.currentExposure },
        uTime: { value: 0 },
        uBodyCamLens: { value: this.bodyCamLens },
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
    this.volRT?.dispose();
    this.volBlurRT?.dispose();
    this.bloomRT1?.dispose();
    this.bloomRT2?.dispose();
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

    const vw = Math.max(64, Math.floor(rw * p.volScale));
    const vh = Math.max(36, Math.floor(rh * p.volScale));
    const rtOpts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
    };
    this.volRT = new THREE.WebGLRenderTarget(vw, vh, rtOpts);
    this.volBlurRT = new THREE.WebGLRenderTarget(vw, vh, rtOpts);

    const bw = Math.max(64, Math.floor(rw * p.bloomScale));
    const bh = Math.max(36, Math.floor(rh * p.bloomScale));
    this.bloomRT1 = new THREE.WebGLRenderTarget(bw, bh, rtOpts);
    this.bloomRT2 = new THREE.WebGLRenderTarget(bw, bh, rtOpts);
  }

  resize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this._disposeTargets();
    this._initTargets();
  }

  _updateSunShadowMap(forest, camera) {
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    const focus = camera.position.clone().addScaledVector(forward, 11.0);
    focus.y = Math.max(focus.y, 1.0);

    const moved = focus.distanceTo(this.lastShadowPos) > 0.35;
    if (this.isSoftware && !moved && this.frameCount > 2 && this.frameCount % 4 !== 0) {
      return;
    }
    this.lastShadowPos.copy(focus);

    const extent = 28.0;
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
    forest.shared.uShadowMatrix.value.copy(this.sunShadowMatrix);
    forest.shared.uShadowTexelSize.value.set(1.0 / smSize, 1.0 / smSize);

    // Eliminate WebGL2 feedback loop completely: hide ALL non-shadow-caster meshes & unbind shadowRT depth texture!
    const gl = this.renderer;
    const casterSet = new Set();
    const savedMats = [];
    for (const item of forest.shadowCasters) {
      casterSet.add(item.mesh);
      savedMats.push(item.mesh.material);
      item.mesh.material = item.depthMat;
    }
    const hiddenNodes = [];
    for (const child of forest.scene.children) {
      if (!casterSet.has(child) && child.visible) {
        child.visible = false;
        hiddenNodes.push(child);
      }
    }
    forest.shared.uShadowMap.value = forest.dummyTex;

    gl.setRenderTarget(this.shadowRT);
    gl.clear(true, true, false);
    gl.render(forest.scene, this.sunCam);

    for (let i = 0; i < forest.shadowCasters.length; i++) {
      forest.shadowCasters[i].mesh.material = savedMats[i];
    }
    for (const child of hiddenNodes) child.visible = true;

    forest.shared.uShadowMap.value = this.shadowRT.depthTexture;
  }

  _renderPlanarReflection(forest, camera) {
    if (this.frameCount % this.preset.reflEveryN !== 0 && this.frameCount > 1) return;

    // Mirror camera cleanly across horizontal plane y = WATER_Y
    this.reflCam.fov = camera.fov;
    this.reflCam.aspect = camera.aspect;
    this.reflCam.near = camera.near;
    this.reflCam.far = camera.far;
    this.reflCam.updateProjectionMatrix();

    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const target = camera.position.clone().add(dir);

    this.reflCam.position.set(camera.position.x, 2.0 * WATER_Y - camera.position.y, camera.position.z);
    const mirroredTarget = new THREE.Vector3(target.x, 2.0 * WATER_Y - target.y, target.z);
    this.reflCam.up.set(0, -1, 0);
    this.reflCam.lookAt(mirroredTarget);
    this.reflCam.updateMatrixWorld(true);

    forest.shared.uClipWater.value = 1.0;
    forest.shared.uCamPos.value.copy(this.reflCam.position);
    forest.shared.uPlanarRefl.value = forest.dummyTex;
    forest.waterMesh.visible = false;
    forest.pollenPts.visible = false;

    const gl = this.renderer;
    gl.setRenderTarget(this.planarReflRT);
    gl.clear(true, true, false);
    gl.render(forest.scene, this.reflCam);

    forest.waterMesh.visible = true;
    forest.pollenPts.visible = true;
    forest.shared.uClipWater.value = 0.0;
    forest.shared.uPlanarRefl.value = this.planarReflRT.texture;
  }

  render(forest, camera, time, dt) {
    this.frameCount++;
    forest.shared.uTime.value = time;
    forest.updateFauna(time);

    // 1. Update focused high-res sun shadow map
    this._updateSunShadowMap(forest, camera);

    // 2. Render real-time planar water reflection pass
    this._renderPlanarReflection(forest, camera);

    // 3. Render Main HDR Scene into HalfFloat target + DepthTexture
    camera.updateMatrixWorld(true);
    forest.shared.uCamPos.value.copy(camera.position);
    camera.getWorldDirection(forest.shared.uCamDir.value);

    const gl = this.renderer;
    gl.setRenderTarget(this.hdrRT);
    gl.clear(true, true, false);
    gl.render(forest.scene, camera);

    // 4. Ray-Marched Volumetric Golden Sunbeams (half-res) + smooth separable blur
    this.volMat.uniforms.tDepth.value = this.hdrRT.depthTexture;
    this.volMat.uniforms.uShadowMap.value = this.shadowRT.depthTexture;
    this.volMat.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    this.volMat.uniforms.uInvView.value.copy(camera.matrixWorld);
    this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix);
    this.volMat.uniforms.uCamPos.value.copy(camera.position);
    this.volMat.uniforms.uTime.value = time;
    this.volMat.uniforms.uIntensity.value =
      forest.shared.uGIMode.value === 0 ? this.volumetricIntensity : 0.0;

    this.postMesh.material = this.volMat;
    gl.setRenderTarget(this.volRT);
    gl.render(this.postScene, this.postCam);

    this.postMesh.material = this.blurMat;
    this.blurMat.uniforms.uThreshold.value = 0.0;
    this.blurMat.uniforms.tInput.value = this.volRT.texture;
    this.blurMat.uniforms.uDirection.value.set(1.0 / this.volRT.width, 0);
    gl.setRenderTarget(this.volBlurRT);
    gl.render(this.postScene, this.postCam);

    this.blurMat.uniforms.tInput.value = this.volBlurRT.texture;
    this.blurMat.uniforms.uDirection.value.set(0, 1.0 / this.volRT.height);
    gl.setRenderTarget(this.volRT);
    gl.render(this.postScene, this.postCam);

    // 5. Separable HDR Bloom for golden canopy sunlight halation (high threshold = zero milky wash!)
    this.blurMat.uniforms.uThreshold.value = 1.85;
    this.blurMat.uniforms.tInput.value = this.hdrRT.texture;
    this.blurMat.uniforms.uDirection.value.set(1.0 / this.bloomRT1.width, 0);
    gl.setRenderTarget(this.bloomRT1);
    gl.render(this.postScene, this.postCam);

    this.blurMat.uniforms.uThreshold.value = 0.0;
    this.blurMat.uniforms.tInput.value = this.bloomRT1.texture;
    this.blurMat.uniforms.uDirection.value.set(0, 1.0 / this.bloomRT2.height);
    gl.setRenderTarget(this.bloomRT2);
    gl.render(this.postScene, this.postCam);

    // 6. Smooth Eye Adaptation
    const openness = getCanopyOpenness(camera.position.x, camera.position.z);
    const lookSun = Math.max(0, forest.shared.uCamDir.value.dot(this.sunDir));
    const targetExp = this.exposureBase * (1.14 - openness * 0.16 - lookSun * 0.18);
    const adaptRate = 1.0 - Math.exp(-Math.min(dt, 0.1) * 1.8);
    this.currentExposure += (targetExp - this.currentExposure) * adaptRate;

    // 7. Final AgX Filmic HDR Composite + Body-Cam Optical Finishing -> Screen!
    this.compMat.uniforms.tScene.value = this.hdrRT.texture;
    this.compMat.uniforms.tVolumetric.value = this.volRT.texture;
    this.compMat.uniforms.tBloom.value = this.bloomRT2.texture;
    this.compMat.uniforms.uExposure.value = this.currentExposure;
    this.compMat.uniforms.uTime.value = time;
    this.compMat.uniforms.uBodyCamLens.value = this.bodyCamLens;

    this.postMesh.material = this.compMat;
    gl.setRenderTarget(null);
    gl.clear(true, false, false);
    gl.render(this.postScene, this.postCam);
  }
}
