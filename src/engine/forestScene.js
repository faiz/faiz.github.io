// Builds the complete biodiverse Three.js primeval forest scene from the shared deterministic layout,
// pairing all 29 PBR/botanical textures with C++ baked multi-bounce GI shaders and animated fauna.

import * as THREE from 'three';
import {
  SUN_DIR,
  WATER_Y,
  streamCenterX,
  streamHalfWidth,
  getPoolInfluence,
  getTerrainHeight,
} from '../world/terrainMath.js';
import { buildForestLayout } from '../world/forestLayout.js';
import {
  MeshBuilder,
  buildTerrainGeometry,
  appendTreeToBuilders,
  appendLogToBuilder,
  appendBoulderToBuilder,
  buildFernRosetteTemplate,
  buildBotanicalTuftTemplate,
  buildUnderstoryShrubTemplate,
  buildHangingMossTemplate,
  buildMushroomChanterelle,
  buildMushroomAmanita,
  buildMushroomBracket,
  buildButterflyGeometry,
  buildDragonflyGeometry,
} from '../world/geometryBuilders.js';
import { TERRAIN_VERT, TERRAIN_FRAG } from '../shaders/terrainShader.js';
import { SURFACE_VERT, SURFACE_FRAG } from '../shaders/surfaceShader.js';
import { FOLIAGE_VERT, FOLIAGE_FRAG, FOLIAGE_DEPTH_VERT, FOLIAGE_DEPTH_FRAG } from '../shaders/foliageShader.js';
import { WATER_VERT, WATER_FRAG, CASCADE_VERT, CASCADE_FRAG } from '../shaders/waterShader.js';
import { SKY_VERT, SKY_FRAG } from '../shaders/postShaders.js';

function arraysToBufferGeometry(a) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(a.positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(a.normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(a.uvs, 2));
  if (a.colors) geo.setAttribute('color', new THREE.BufferAttribute(a.colors, 3));
  if (a.weights) geo.setAttribute('aWeights', new THREE.BufferAttribute(a.weights, 4));
  if (a.wetTrail) geo.setAttribute('aWetTrail', new THREE.BufferAttribute(a.wetTrail, 2));
  geo.setIndex(new THREE.BufferAttribute(a.indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

function loadTexture(loader, url, { srgb = false, repeat = true, aniso = 8 } = {}) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        tex.anisotropy = aniso;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      (err) => reject(new Error(`Failed to load texture ${url}: ${err?.message || err}`))
    );
  });
}

async function loadAllTextures(maxAniso, onProgress) {
  const loader = new THREE.TextureLoader();
  const aniso = Math.min(maxAniso, 8);
  const surfaceNames = ['duff', 'moss', 'bark_fir', 'bark_oak', 'bark_birch', 'rock', 'pebbles'];
  const cardNames = [
    'card_fern',
    'card_broadleaf',
    'card_conifer',
    'card_birch',
    'card_wildflowers',
    'card_grass',
    'card_hanging_moss',
    'card_butterfly',
  ];

  const tasks = [];
  const texMap = {};
  let loaded = 0;
  const total = surfaceNames.length * 3 + cardNames.length;

  const track = (key, promise) =>
    promise.then((t) => {
      texMap[key] = t;
      loaded++;
      onProgress('Loading forest materials & botanical textures', 0.35 + (loaded / total) * 0.45);
    });

  for (const name of surfaceNames) {
    tasks.push(track(`${name}_albedo`, loadTexture(loader, `./media/textures/${name}_albedo.webp`, { srgb: true, repeat: true, aniso })));
    tasks.push(track(`${name}_normal`, loadTexture(loader, `./media/textures/${name}_normal.webp`, { srgb: false, repeat: true, aniso })));
    tasks.push(track(`${name}_orm`, loadTexture(loader, `./media/textures/${name}_orm.webp`, { srgb: false, repeat: true, aniso })));
  }
  for (const name of cardNames) {
    tasks.push(track(name, loadTexture(loader, `./media/textures/${name}.webp`, { srgb: true, repeat: false, aniso })));
  }

  await Promise.all(tasks);
  return texMap;
}

// Build exact stream & Emerald Pool water surface geometry with precomputed water depth & flow vector!
function buildWaterGeometry() {
  const segX = 76;
  const segZ = 160;
  const zMin = -18.5;
  const zMax = 36.0;
  const positions = [];
  const depths = [];
  const flows = [];
  const indices = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const fz = iz / segZ;
    const z = zMin + (zMax - zMin) * fz;
    const cx = streamCenterX(z);
    const cxNext = streamCenterX(z + 0.5);
    const hw = streamHalfWidth(z) + 3.2; // Generous margin so water cleanly tucks under banks

    // Flow velocity pointing gently downstream (+Z) along creek curve, calmer inside Emerald Pool
    const pool = getPoolInfluence(cx, z);
    const dirLen = Math.hypot(cxNext - cx, 0.5) || 1;
    const flowMag = 0.25 + (1.0 - pool) * 0.75;
    const fx = ((cxNext - cx) / dirLen) * flowMag;
    const fzVel = (0.5 / dirLen) * flowMag;

    for (let ix = 0; ix <= segX; ix++) {
      const fxU = (ix / segX) * 2.0 - 1.0;
      const x = cx + fxU * hw;
      const bedY = getTerrainHeight(x, z);
      const d = Math.max(0, WATER_Y - bedY);
      positions.push(x, WATER_Y, z);
      depths.push(d);
      flows.push(fx, fzVel);
    }
  }

  const stride = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      // Only emit quads near/inside water to minimize overdraw
      if (depths[a] > 0.001 || depths[b] > 0.001 || depths[c] > 0.001 || depths[d] > 0.001) {
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aDepth', new THREE.Float32BufferAttribute(depths, 1));
  geo.setAttribute('aFlow', new THREE.Float32BufferAttribute(flows, 2));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

// Sculpted curving cascade waterfall sheet pouring over the mossy granite slabs at (-13.1, -18.5 -> -16.4)
function buildCascadeGeometry() {
  const segX = 12, segY = 18;
  const positions = [], normals = [], uvs = [], indices = [];
  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 = top ledge, 1 = splash into Emerald Pool
    const z = -19.0 + v * 2.55;
    const baseY = WATER_Y + 2.35 * Math.pow(1.0 - v, 1.35) - 0.05;
    const width = 1.65 + v * 1.15;
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX;
      const x = -13.1 + (u - 0.5) * width;
      const ripple = Math.sin(u * Math.PI * 3.0 + v * 5.0) * 0.08;
      positions.push(x, baseY + ripple * 0.5, z + ripple * 0.4);
      normals.push(0, 0.55, 0.84);
      uvs.push(u, v);
    }
  }
  const stride = segX + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * stride + ix;
      indices.push(a, a + stride, a + 1, a + 1, a + stride, a + stride + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// Sunlit floating pollen, forest spores & golden dust motes
function buildPollenSystem(sharedUniforms) {
  const count = 900;
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 34.0;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const y = Math.max(getTerrainHeight(x, z), WATER_Y) + 0.35 + Math.random() * 8.5;
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    seed[i * 3] = Math.random() * 6.283;
    seed[i * 3 + 1] = 0.6 + Math.random() * 1.4;
    seed[i * 3 + 2] = 0.5 + Math.random() * 1.2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: sharedUniforms.uTime,
      uSunColor: sharedUniforms.uSunColor,
      uShadowMap: sharedUniforms.uShadowMap,
      uShadowMatrix: sharedUniforms.uShadowMatrix,
    },
    vertexShader: /* glsl */ `
      in vec3 aSeed;
      uniform float uTime;
      out float vLit;
      out float vAlpha;
      uniform sampler2D uShadowMap;
      uniform mat4 uShadowMatrix;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.28 * aSeed.y + aSeed.x) * 0.75;
        p.y += cos(uTime * 0.22 * aSeed.y + aSeed.x * 1.7) * 0.45;
        p.z += sin(uTime * 0.25 * aSeed.y - aSeed.x * 0.9) * 0.75;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        // Check sun shadow map so pollen sparkles magically inside volumetric sunbeams!
        vec4 sc = uShadowMatrix * vec4(p, 1.0);
        vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
        float lit = 0.22;
        if (proj.x > 0.01 && proj.x < 0.99 && proj.y > 0.01 && proj.y < 0.99 && proj.z < 0.999) {
          float md = texture(uShadowMap, proj.xy).r;
          lit = (proj.z - 0.001 <= md) ? 1.0 : 0.14;
        }
        vLit = lit;
        vAlpha = smoothstep(32.0, 6.0, dist) * smoothstep(0.6, 2.2, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x * 3.0));
        gl_PointSize = clamp((24.0 * aSeed.z) / dist, 1.5, 9.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec3 uSunColor;
      in float vLit;
      in float vAlpha;
      out vec4 fragColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = exp(-d * d * 4.2);
        if (soft < 0.02) discard;
        vec3 col = mix(vec3(0.45, 0.72, 0.55), uSunColor * vec3(1.1, 0.95, 0.65), vLit);
        fragColor = vec4(col * soft * vAlpha * (0.28 + 0.95 * vLit), 1.0);
      }
    `,
  });

  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

export async function createForestScene(renderer, bakedGI, onProgress = () => {}) {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tex = await loadAllTextures(maxAniso, onProgress);

  onProgress('Growing primeval canopy, flora & fauna', 0.85);
  const layout = buildForestLayout();

  // Shared uniforms across all custom GLSL3 materials
  const dummyTex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  dummyTex.needsUpdate = true;

  const shared = {
    uSunDir: { value: new THREE.Vector3(SUN_DIR[0], SUN_DIR[1], SUN_DIR[2]).normalize() },
    uSunColor: { value: new THREE.Vector3(14.5, 9.0, 3.6) },
    uTime: { value: 0 },
    uGIMode: { value: 0 },
    uGIBoost: { value: 0.72 },
    uFlashlight: { value: 0.0 },
    uCamPos: { value: new THREE.Vector3() },
    uCamDir: { value: new THREE.Vector3(0, 0, -1) },
    uProbeSH0: { value: bakedGI.probeSH0 },
    uProbeSHX: { value: bakedGI.probeSHX },
    uProbeSHY: { value: bakedGI.probeSHY },
    uProbeSHZ: { value: bakedGI.probeSHZ },
    uProbeMin: { value: bakedGI.probeMin },
    uProbeMax: { value: bakedGI.probeMax },
    uTerrainGI: { value: bakedGI.terrainGITex },
    uTerrainBent: { value: bakedGI.terrainBentTex },
    uShadowMap: { value: dummyTex },
    uShadowMatrix: { value: new THREE.Matrix4() },
    uShadowTexelSize: { value: new THREE.Vector2(1 / 2048, 1 / 2048) },
    uPlanarRefl: { value: dummyTex },
    uClipWater: { value: 0.0 },
  };

  const scene = new THREE.Scene();
  const shadowCasters = []; // { mesh, depthMat }

  // Solid default shadow depth material (GLSL3)
  const solidDepthMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      void main() {
        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * lp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      out vec4 fragColor;
      void main() { fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0); }
    `,
  });

  function makeSurfaceMat(opts) {
    return new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexColors: opts.vertexColors ?? true,
      uniforms: {
        ...shared,
        uAlbedoMap: { value: opts.albedo || dummyTex },
        uNormalMap: { value: opts.normal || dummyTex },
        uOrmMap: { value: opts.orm || dummyTex },
        uMossAlb: { value: tex.moss_albedo },
        uMossNorm: { value: tex.moss_normal },
        uUseTex: { value: opts.albedo ? 1.0 : 0.0 },
        uMossStrength: { value: opts.mossStrength ?? 0.5 },
        uNormalScale: { value: opts.normalScale ?? 1.0 },
        uRoughnessBase: { value: opts.roughnessBase ?? 0.65 },
        uSssStrength: { value: opts.sssStrength ?? 0.0 },
      },
      vertexShader: SURFACE_VERT,
      fragmentShader: SURFACE_FRAG,
    });
  }

  function makeFoliagePair(opts) {
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.DoubleSide,
      vertexColors: opts.vertexColors ?? true,
      uniforms: {
        ...shared,
        uMap: { value: opts.map },
        uAlphaCutoff: { value: opts.alphaCutoff ?? 0.36 },
        uTranslucency: { value: opts.translucency ?? 0.65 },
        uSssTint: { value: new THREE.Vector3(...(opts.sssTint || [1.1, 1.45, 0.45])) },
        uRoughness: { value: opts.roughness ?? 0.52 },
        uWindAmp: { value: opts.windAmp ?? 0.08 },
        uWindFreq: { value: opts.windFreq ?? 1.25 },
        uHanging: { value: opts.hanging ? 1.0 : 0.0 },
        uButterfly: { value: opts.butterfly ? 1.0 : 0.0 },
      },
      vertexShader: FOLIAGE_VERT,
      fragmentShader: FOLIAGE_FRAG,
    });

    const depthMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: shared.uTime,
        uMap: { value: opts.map },
        uAlphaCutoff: { value: opts.alphaCutoff ?? 0.36 },
        uWindAmp: { value: opts.windAmp ?? 0.08 },
        uWindFreq: { value: opts.windFreq ?? 1.25 },
        uHanging: { value: opts.hanging ? 1.0 : 0.0 },
      },
      vertexShader: FOLIAGE_DEPTH_VERT,
      fragmentShader: FOLIAGE_DEPTH_FRAG,
    });

    return { mat, depthMat };
  }

  // 1. Physical Sky Dome
  const skyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uSunDir: shared.uSunDir,
        uSkyZenith: { value: new THREE.Vector3(0.20, 0.44, 0.90) },
        uSkyHorizon: { value: new THREE.Vector3(1.42, 0.88, 0.46) },
        uSkyMie: { value: new THREE.Vector3(1.0, 0.66, 0.28) },
        uSunDiscColor: { value: new THREE.Vector3(20.0, 13.0, 5.8) },
        uSkyScale: { value: 0.95 },
      },
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
    })
  );
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -10;
  scene.add(skyMesh);

  // 2. High-Res 4-Material Sculpted Terrain Mesh (216x216 = 93,312 tris, strictly 13 samplers for iOS/mobile WebGL2!)
  const terrainGeo = arraysToBufferGeometry(buildTerrainGeometry(216));
  const terrainMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: {
      uSunDir: shared.uSunDir,
      uSunColor: shared.uSunColor,
      uTime: shared.uTime,
      uGIMode: shared.uGIMode,
      uGIBoost: shared.uGIBoost,
      uFlashlight: shared.uFlashlight,
      uCamPos: shared.uCamPos,
      uCamDir: shared.uCamDir,
      uTerrainGI: shared.uTerrainGI,
      uTerrainBent: shared.uTerrainBent,
      uShadowMap: shared.uShadowMap,
      uShadowMatrix: shared.uShadowMatrix,
      uShadowTexelSize: shared.uShadowTexelSize,
      uClipWater: shared.uClipWater,
      uDuffAlb: { value: tex.duff_albedo },
      uDuffNorm: { value: tex.duff_normal },
      uDuffOrm: { value: tex.duff_orm },
      uMossAlb: { value: tex.moss_albedo },
      uMossNorm: { value: tex.moss_normal },
      uMossOrm: { value: tex.moss_orm },
      uPebbleAlb: { value: tex.pebbles_albedo },
      uPebbleNorm: { value: tex.pebbles_normal },
      uRockAlb: { value: tex.rock_albedo },
      uRockNorm: { value: tex.rock_normal },
    },
    vertexShader: TERRAIN_VERT,
    fragmentShader: TERRAIN_FRAG,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  scene.add(terrainMesh);
  shadowCasters.push({ mesh: terrainMesh, depthMat: solidDepthMat });

  // 3. All 4 Ancient Tree Species + exact branch anchors for hanging lichen!
  const barkBuilders = { fir: new MeshBuilder(), oak: new MeshBuilder(), birch: new MeshBuilder(), maple: new MeshBuilder() };
  const folBuilders = { fir: new MeshBuilder(), oak: new MeshBuilder(), birch: new MeshBuilder(), maple: new MeshBuilder() };
  const branchAnchors = [];
  for (const t of layout.trees) {
    appendTreeToBuilders(t, barkBuilders[t.species], folBuilders[t.species], 1, branchAnchors);
  }

  const barkConfigs = {
    fir:   { albedo: tex.bark_fir_albedo, normal: tex.bark_fir_normal, orm: tex.bark_fir_orm, mossStrength: 0.45, normalScale: 1.15 },
    oak:   { albedo: tex.bark_oak_albedo, normal: tex.bark_oak_normal, orm: tex.bark_oak_orm, mossStrength: 0.78, normalScale: 1.1 },
    birch: { albedo: tex.bark_birch_albedo, normal: tex.bark_birch_normal, orm: tex.bark_birch_orm, mossStrength: 0.14, normalScale: 0.78 },
    maple: { albedo: tex.bark_oak_albedo, normal: tex.bark_oak_normal, orm: tex.bark_oak_orm, mossStrength: 0.65, normalScale: 0.95 },
  };
  const folConfigs = {
    fir:   { map: tex.card_conifer, alphaCutoff: 0.34, translucency: 0.55, windAmp: 0.08, windFreq: 1.0, sssTint: [0.95, 1.38, 0.42] },
    oak:   { map: tex.card_broadleaf, alphaCutoff: 0.36, translucency: 0.78, windAmp: 0.11, windFreq: 1.2, sssTint: [1.18, 1.52, 0.38] },
    birch: { map: tex.card_birch, alphaCutoff: 0.34, translucency: 0.88, windAmp: 0.14, windFreq: 1.55, sssTint: [1.35, 1.55, 0.42] },
    maple: { map: tex.card_broadleaf, alphaCutoff: 0.36, translucency: 0.92, windAmp: 0.12, windFreq: 1.35, sssTint: [1.32, 1.62, 0.34] },
  };

  for (const sp of ['fir', 'oak', 'birch', 'maple']) {
    const bMesh = new THREE.Mesh(arraysToBufferGeometry(barkBuilders[sp].toArrays()), makeSurfaceMat(barkConfigs[sp]));
    scene.add(bMesh);
    shadowCasters.push({ mesh: bMesh, depthMat: solidDepthMat });

    const { mat: fMat, depthMat: fDepth } = makeFoliagePair(folConfigs[sp]);
    const fMesh = new THREE.Mesh(arraysToBufferGeometry(folBuilders[sp].toArrays()), fMat);
    scene.add(fMesh);
    shadowCasters.push({ mesh: fMesh, depthMat: fDepth });
  }

  // 4. Fallen Mossy Nurse Logs (1 draw call)
  const logMB = new MeshBuilder();
  for (const log of layout.logs) appendLogToBuilder(log, logMB);
  const logMesh = new THREE.Mesh(
    arraysToBufferGeometry(logMB.toArrays()),
    makeSurfaceMat({
      albedo: tex.bark_oak_albedo,
      normal: tex.bark_oak_normal,
      orm: tex.bark_oak_orm,
      mossStrength: 0.95,
      normalScale: 1.15,
    })
  );
  scene.add(logMesh);
  shadowCasters.push({ mesh: logMesh, depthMat: solidDepthMat });

  // 5. Stratified Mossy Granite Boulders & Creek Stepping Stones (1 draw call)
  const rockMB = new MeshBuilder();
  for (const b of layout.boulders) appendBoulderToBuilder(b, rockMB, false);
  for (const s of layout.steppingStones) appendBoulderToBuilder(s, rockMB, true);
  const rockMesh = new THREE.Mesh(
    arraysToBufferGeometry(rockMB.toArrays()),
    makeSurfaceMat({
      albedo: tex.rock_albedo,
      normal: tex.rock_normal,
      orm: tex.rock_orm,
      mossStrength: 0.88,
      normalScale: 1.12,
    })
  );
  scene.add(rockMesh);
  shadowCasters.push({ mesh: rockMesh, depthMat: solidDepthMat });

  const dummy = new THREE.Object3D();
  const tmpCol = new THREE.Color();

  // 6. Instanced Curved 3D Sword Fern Rosettes (~740 rosettes!)
  const fernGeo = arraysToBufferGeometry(buildFernRosetteTemplate(9));
  const { mat: fernMat, depthMat: fernDepth } = makeFoliagePair({
    map: tex.card_fern,
    alphaCutoff: 0.34,
    translucency: 0.88,
    windAmp: 0.055,
    windFreq: 1.45,
    sssTint: [1.10, 1.55, 0.34],
    roughness: 0.48,
  });
  const fernInst = new THREE.InstancedMesh(fernGeo, fernMat, layout.ferns.length);
  layout.ferns.forEach((f, i) => {
    dummy.position.set(f.x, f.y, f.z);
    dummy.rotation.set(0, f.rotY, 0);
    dummy.scale.setScalar(f.scale);
    dummy.updateMatrix();
    fernInst.setMatrixAt(i, dummy.matrix);
    tmpCol.setRGB(0.86 * f.tint, 0.98 * f.tint, 0.80 * f.tint);
    fernInst.setColorAt(i, tmpCol);
  });
  fernInst.instanceMatrix.needsUpdate = true;
  fernInst.instanceColor.needsUpdate = true;
  scene.add(fernInst);
  shadowCasters.push({ mesh: fernInst, depthMat: fernDepth });

  // 7. Instanced Woodland Wildflower Tufts (~480 tufts!)
  const flowerGeo = arraysToBufferGeometry(buildBotanicalTuftTemplate(3, 0.82, 0.78, 0.16));
  const { mat: flowerMat } = makeFoliagePair({
    map: tex.card_wildflowers,
    alphaCutoff: 0.36,
    translucency: 0.38,
    windAmp: 0.045,
    windFreq: 1.8,
    sssTint: [0.95, 0.95, 0.90],
    roughness: 0.62,
  });
  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, layout.wildflowers.length);
  layout.wildflowers.forEach((w, i) => {
    dummy.position.set(w.x, w.y, w.z);
    dummy.rotation.set(0, w.rotY, 0);
    dummy.scale.setScalar(w.scale);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(i, dummy.matrix);
    tmpCol.setRGB(w.tint, w.tint, w.tint);
    flowerInst.setColorAt(i, tmpCol);
  });
  flowerInst.instanceMatrix.needsUpdate = true;
  flowerInst.instanceColor.needsUpdate = true;
  scene.add(flowerInst);

  // 8. Instanced Woodland Sedge & Grass Clumps (~860 clumps!)
  const grassGeo = arraysToBufferGeometry(buildBotanicalTuftTemplate(3, 0.92, 0.82, 0.24));
  const { mat: grassMat } = makeFoliagePair({
    map: tex.card_grass,
    alphaCutoff: 0.34,
    translucency: 0.76,
    windAmp: 0.068,
    windFreq: 1.7,
    sssTint: [1.15, 1.42, 0.38],
    roughness: 0.58,
  });
  const grassInst = new THREE.InstancedMesh(grassGeo, grassMat, layout.grasses.length);
  layout.grasses.forEach((g, i) => {
    dummy.position.set(g.x, g.y, g.z);
    dummy.rotation.set(0, g.rotY, 0);
    dummy.scale.setScalar(g.scale);
    dummy.updateMatrix();
    grassInst.setMatrixAt(i, dummy.matrix);
    tmpCol.setRGB(0.90 * g.tint, 0.98 * g.tint, 0.82 * g.tint);
    grassInst.setColorAt(i, tmpCol);
  });
  grassInst.instanceMatrix.needsUpdate = true;
  grassInst.instanceColor.needsUpdate = true;
  scene.add(grassInst);

  // 8B. Layered Mid-Story Woodland Shrubs & Young Hemlocks (infinite forest horizon depth!)
  const shrubGeo = arraysToBufferGeometry(buildUnderstoryShrubTemplate());
  const broadleafShrubs = layout.shrubs.filter((s) => s.kind === 'broadleaf');
  const coniferShrubs = layout.shrubs.filter((s) => s.kind === 'conifer');
  for (const [arr, cardTex] of [[broadleafShrubs, tex.card_broadleaf], [coniferShrubs, tex.card_conifer]]) {
    if (!arr.length) continue;
    const { mat: sMat, depthMat: sDepth } = makeFoliagePair({
      map: cardTex,
      alphaCutoff: 0.34,
      translucency: 0.65,
      windAmp: 0.06,
      windFreq: 1.15,
      sssTint: [1.05, 1.42, 0.38],
      roughness: 0.58,
    });
    const inst = new THREE.InstancedMesh(shrubGeo, sMat, arr.length);
    arr.forEach((s, i) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(0, s.rotY, 0);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      tmpCol.setRGB(0.84 * s.tint, 0.96 * s.tint, 0.78 * s.tint);
      inst.setColorAt(i, tmpCol);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.instanceColor.needsUpdate = true;
    scene.add(inst);
    shadowCasters.push({ mesh: inst, depthMat: sDepth });
  }

  // 9. Instanced Hanging Usnea Lichen Curtains anchored STRICTLY onto real tree branches!
  if (branchAnchors.length > 0) {
    const hangGeo = arraysToBufferGeometry(buildHangingMossTemplate());
    const { mat: hangMat } = makeFoliagePair({
      map: tex.card_hanging_moss,
      alphaCutoff: 0.30,
      translucency: 0.85,
      windAmp: 0.12,
      windFreq: 1.05,
      hanging: true,
      sssTint: [1.15, 1.40, 0.65],
      roughness: 0.78,
    });
    const hangInst = new THREE.InstancedMesh(hangGeo, hangMat, branchAnchors.length);
    branchAnchors.forEach((hm, i) => {
      dummy.position.set(hm.x, hm.y, hm.z);
      dummy.rotation.set(0, hm.rotY, 0);
      dummy.scale.set(hm.width, hm.height, hm.width);
      dummy.updateMatrix();
      hangInst.setMatrixAt(i, dummy.matrix);
      tmpCol.setRGB(0.88, 0.94, 0.78);
      hangInst.setColorAt(i, tmpCol);
    });
    hangInst.instanceMatrix.needsUpdate = true;
    hangInst.instanceColor.needsUpdate = true;
    scene.add(hangInst);
  }

  // 10. Sculpted 3D Woodland Mushrooms (rich earthy pigmentation, subtle organic SSS)
  const byKind = { chanterelle: [], amanita: [], bracket: [] };
  for (const m of layout.mushrooms) byKind[m.kind].push(m);
  const mushGeos = {
    chanterelle: arraysToBufferGeometry(buildMushroomChanterelle()),
    amanita: arraysToBufferGeometry(buildMushroomAmanita()),
    bracket: arraysToBufferGeometry(buildMushroomBracket()),
  };
  const mushMat = makeSurfaceMat({
    albedo: null,
    mossStrength: 0.0,
    roughnessBase: 0.52,
    sssStrength: 0.22,
  });
  for (const kind of ['chanterelle', 'amanita', 'bracket']) {
    const arr = byKind[kind];
    if (!arr.length) continue;
    const inst = new THREE.InstancedMesh(mushGeos[kind], mushMat, arr.length);
    arr.forEach((m, i) => {
      dummy.position.set(m.x, m.y, m.z);
      dummy.rotation.set(m.tiltX, m.rotY, m.tiltZ);
      dummy.scale.setScalar(m.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      tmpCol.setRGB(1, 1, 1);
      inst.setColorAt(i, tmpCol);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.instanceColor.needsUpdate = true;
    scene.add(inst);
  }

  // 11. Animated Fauna: Swallowtail Butterflies, Delicate 4-Wing Dragonflies, Brook Trout & Songbirds!
  const bflyGeo = arraysToBufferGeometry(buildButterflyGeometry());
  const { mat: bflyMat } = makeFoliagePair({
    map: tex.card_butterfly,
    alphaCutoff: 0.32,
    translucency: 0.62,
    windAmp: 0.0,
    butterfly: true,
    sssTint: [1.25, 1.12, 0.75],
    roughness: 0.45,
  });
  const butterflyInst = new THREE.InstancedMesh(bflyGeo, bflyMat, layout.butterflies.length);
  layout.butterflies.forEach((b, i) => {
    if (b.hueShift > 0.62) tmpCol.setRGB(0.45, 0.85, 1.35);
    else tmpCol.setRGB(1.10, 1.00, 0.90);
    butterflyInst.setColorAt(i, tmpCol);
  });
  butterflyInst.instanceColor.needsUpdate = true;
  butterflyInst.frustumCulled = false;
  scene.add(butterflyInst);

  // Delicate realistic 4-wing iridescent dragonflies skimming above the brook
  const dFlyGeo = arraysToBufferGeometry(buildDragonflyGeometry());
  const dFlyMat = makeSurfaceMat({ albedo: null, mossStrength: 0, roughnessBase: 0.28, sssStrength: 0.25, vertexColors: true });
  dFlyMat.side = THREE.DoubleSide;
  const dragonflyInst = new THREE.InstancedMesh(dFlyGeo, dFlyMat, layout.dragonflies.length);
  layout.dragonflies.forEach((_, i) => {
    tmpCol.setRGB(1, 1, 1);
    dragonflyInst.setColorAt(i, tmpCol);
  });
  dragonflyInst.instanceColor.needsUpdate = true;
  dragonflyInst.frustumCulled = false;
  scene.add(dragonflyInst);

  // Brook trout gliding beneath the clear Emerald Pool
  const troutGeo = new THREE.SphereGeometry(0.11, 8, 6);
  troutGeo.scale(0.30, 0.40, 1.85);
  const troutMat = makeSurfaceMat({ albedo: null, mossStrength: 0, roughnessBase: 0.35, sssStrength: 0.12, vertexColors: false });
  const troutInst = new THREE.InstancedMesh(troutGeo, troutMat, layout.trout.length);
  layout.trout.forEach((_, i) => {
    tmpCol.setRGB(0.16, 0.20, 0.14);
    troutInst.setColorAt(i, tmpCol);
  });
  troutInst.instanceColor.needsUpdate = true;
  troutInst.frustumCulled = false;
  scene.add(troutInst);

  // Gliding high-canopy woodland songbirds
  const birdGeo = new THREE.BufferGeometry();
  birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0.35, -0.75, 0.06, -0.1, 0, 0, -0.25,
    0, 0, 0.35, 0, 0, -0.25, 0.75, 0.06, -0.1,
  ], 3));
  birdGeo.computeVertexNormals();
  const birdMat = makeSurfaceMat({ albedo: null, mossStrength: 0, roughnessBase: 0.7, vertexColors: false });
  birdMat.side = THREE.DoubleSide;
  const birdInst = new THREE.InstancedMesh(birdGeo, birdMat, layout.birds.length);
  layout.birds.forEach((_, i) => {
    tmpCol.setRGB(0.12, 0.11, 0.10);
    birdInst.setColorAt(i, tmpCol);
  });
  birdInst.instanceColor.needsUpdate = true;
  birdInst.frustumCulled = false;
  scene.add(birdInst);

  // 12. Crystal-Clear Reflective Forest Creek, Emerald Pool & Cascade Ribbon
  const waterMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared },
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
  });
  const waterMesh = new THREE.Mesh(buildWaterGeometry(), waterMat);
  waterMesh.renderOrder = 2;
  scene.add(waterMesh);

  const cascadeMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { ...shared },
    vertexShader: CASCADE_VERT,
    fragmentShader: CASCADE_FRAG,
  });
  const cascadeMesh = new THREE.Mesh(buildCascadeGeometry(), cascadeMat);
  cascadeMesh.renderOrder = 3;
  scene.add(cascadeMesh);

  // 13. Floating Sunlit Pollen & Spores
  const pollenPts = buildPollenSystem(shared);
  pollenPts.renderOrder = 4;
  scene.add(pollenPts);

  function updateFauna(t) {
    for (let i = 0; i < layout.butterflies.length; i++) {
      const b = layout.butterflies[i];
      const ang = t * b.speed + b.phase;
      const x = b.cx + Math.cos(ang) * b.rx;
      const z = b.cz + Math.sin(ang * 2.0) * b.rz * 0.55;
      const y = b.cy + Math.sin(ang * 3.1 + b.phase) * 0.35;
      const dx = -Math.sin(ang) * b.rx * b.speed;
      const dz = Math.cos(ang * 2.0) * b.rz * 1.1 * b.speed;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0.18 * Math.sin(t * 2.5 + b.phase), Math.atan2(dx, dz), 0.25 * Math.cos(ang));
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      butterflyInst.setMatrixAt(i, dummy.matrix);
    }
    butterflyInst.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < layout.dragonflies.length; i++) {
      const d = layout.dragonflies[i];
      const u = t * d.speed + d.phase;
      const dart = u + 0.35 * Math.sin(u * 2.0);
      const x = d.cx + Math.cos(dart) * d.rx;
      const z = d.cz + Math.sin(dart * 0.7) * d.rz;
      const y = d.cy + Math.sin(t * 4.2 + d.phase) * 0.08;
      const vx = -Math.sin(dart) * d.rx;
      const vz = Math.cos(dart * 0.7) * d.rz * 0.7;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, Math.atan2(vx, vz), 0);
      dummy.scale.setScalar(1.35);
      dummy.updateMatrix();
      dragonflyInst.setMatrixAt(i, dummy.matrix);
    }
    dragonflyInst.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < layout.trout.length; i++) {
      const f = layout.trout[i];
      const ang = t * f.speed + f.phase;
      const x = f.cx + Math.cos(ang) * f.rx;
      const z = f.cz + Math.sin(ang) * f.rz;
      const vx = -Math.sin(ang) * f.rx * f.speed;
      const vz = Math.cos(ang) * f.rz * f.speed;
      dummy.position.set(x, f.cy + Math.sin(t * 1.1 + f.phase) * 0.04, z);
      dummy.rotation.set(0, Math.atan2(vx, vz) + Math.sin(t * 7.5 + f.phase) * 0.09, 0);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      troutInst.setMatrixAt(i, dummy.matrix);
    }
    troutInst.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < layout.birds.length; i++) {
      const b = layout.birds[i];
      const ang = t * b.speed + b.phase;
      const x = b.cx + Math.cos(ang) * b.rx;
      const z = b.cz + Math.sin(ang) * b.rz;
      const y = b.cy + Math.sin(ang * 2.0) * 1.4;
      const vx = -Math.sin(ang) * b.rx * b.speed;
      const vz = Math.cos(ang) * b.rz * b.speed;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0.1 * Math.cos(t * 5.0 + b.phase), Math.atan2(vx, vz), b.speed > 0 ? -0.25 : 0.25);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      birdInst.setMatrixAt(i, dummy.matrix);
    }
    birdInst.instanceMatrix.needsUpdate = true;
  }

  function dispose() {
    const mats = new Set();
    const geos = new Set();
    scene.traverse((obj) => {
      if (obj.geometry) geos.add(obj.geometry);
      if (obj.material) mats.add(obj.material);
    });
    for (const item of shadowCasters) {
      if (item.depthMat) mats.add(item.depthMat);
    }
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    for (const t of Object.values(tex)) t?.dispose();
    dummyTex.dispose();
    bakedGI.dispose?.();
  }

  return {
    id: 'sylva',
    scene,
    layout,
    shared,
    dummyTex,
    shadowCasters,
    waterMesh,
    waterY: WATER_Y,
    cascadeMesh,
    pollenPts,
    skyConfig: {
      sunDir: SUN_DIR,
      sunColor: [14.5, 9.0, 3.6],
      shadowExtent: 26.0,
      shadowFocusDist: 11.0,
      volumetricColor: [1.12, 0.78, 0.36],
      volumetricIntensity: 0.48,
      exposureBase: 0.96,
      useCanopyAdaptation: true,
    },
    updateFauna,
    update: updateFauna,
    dispose,
  };
}
