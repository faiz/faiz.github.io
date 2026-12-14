// Unified WebGL2 Architectural Scene Builder for Meridian Galleria (Mall), Club Velour, and London 1940:
// - Loads per-world WebP PBR textures (albedo, normal, ORM, alpha cards) lazily on demand
// - Strictly <= 10 fragment samplers per shader (100% iOS Safari / mobile WebGL2 compliant!)
// - Real-time planar reflections (Mall rainwater fountain, Club black marble mirror, London puddles)
// - Dynamic atmosphere particles (dust motes, club mirror-ball sparkles, London dawn ash)
// - Clean full GPU resource disposal on world switch!

import * as THREE from 'three';
import { buildMallWorldData } from '../worlds/mallLayout.js';
import { buildClubWorldData } from '../worlds/clubLayout.js';
import { buildLondonWorldData } from '../worlds/londonLayout.js';
import { ARCH_VERT, ARCH_FRAG } from '../shaders/archShader.js';
import { REFLECT_VERT, REFLECT_FRAG } from '../shaders/reflectSurfaceShader.js';
import { FOLIAGE_VERT, FOLIAGE_FRAG, FOLIAGE_DEPTH_VERT, FOLIAGE_DEPTH_FRAG } from '../shaders/foliageShader.js';
import { SKY_VERT, SKY_FRAG } from '../shaders/postShaders.js';

const SOLID_DEPTH_VERT = /* glsl */ `
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const SOLID_DEPTH_FRAG = /* glsl */ `
precision highp float;
out vec4 fragColor;
void main() {
  fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0);
}
`;

function arraysToGeo(arr) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr.positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(arr.normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(arr.uvs, 2));
  if (arr.colors) geo.setAttribute('color', new THREE.BufferAttribute(arr.colors, 3));
  geo.setIndex(new THREE.BufferAttribute(arr.indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

function buildWaterGeo(wd) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(wd.positions, 3));
  geo.setAttribute('aDepth', new THREE.BufferAttribute(wd.depths, 1));
  geo.setAttribute('aFlow', new THREE.BufferAttribute(wd.flows, 2));
  geo.setIndex(new THREE.BufferAttribute(wd.indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

function makeDummyTex() {
  const tex = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

// Floating world-specific atmospheric particles (Mall sunlit dust, Club neon bokeh, London dawn ash!)
function buildWorldParticles(worldId, shared) {
  const isClub = worldId === 'club';
  const isLondon = worldId === 'london';
  const count = isClub ? 420 : 620;
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);

  const rx = isClub ? 15.5 : isLondon ? 11.0 : 17.0;
  const rz = isClub ? 16.5 : isLondon ? 22.0 : 24.0;
  const maxY = isClub ? 4.8 : isLondon ? 11.0 : 10.5;

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() * 2 - 1) * rx;
    pos[i * 3 + 1] = 0.35 + Math.random() * maxY;
    pos[i * 3 + 2] = (Math.random() * 2 - 1) * rz;
    seed[i * 3] = Math.random() * 6.283;
    seed[i * 3 + 1] = 0.5 + Math.random() * 1.4;
    seed[i * 3 + 2] = 0.6 + Math.random() * 1.1;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));

  const pColor = isClub
    ? new THREE.Vector3(1.4, 0.52, 0.95)
    : isLondon
      ? new THREE.Vector3(0.95, 0.64, 0.44)
      : new THREE.Vector3(1.15, 0.96, 0.70);

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: shared.uTime,
      uPartColor: { value: pColor },
      uDriftUp: { value: isLondon ? 0.35 : 0.08 },
    },
    vertexShader: /* glsl */ `
      in vec3 aSeed;
      uniform float uTime;
      uniform float uDriftUp;
      out float vAlpha;
      out float vTint;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.26 * aSeed.y + aSeed.x) * 0.65;
        p.y += mod(uTime * uDriftUp * aSeed.y + aSeed.x, 4.0) * 0.25 + cos(uTime * 0.21 * aSeed.y + aSeed.x) * 0.35;
        p.z += cos(uTime * 0.24 * aSeed.y - aSeed.x) * 0.65;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        vAlpha = smoothstep(28.0, 4.5, dist) * smoothstep(0.6, 2.0, dist) * (0.45 + 0.55 * sin(uTime * 1.3 + aSeed.x * 3.0));
        vAlpha = max(vAlpha, 0.0);
        vTint = fract(aSeed.x * 1.73);
        gl_PointSize = clamp((19.0 * aSeed.z) / dist, 1.4, 7.5);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec3 uPartColor;
      in float vAlpha;
      in float vTint;
      out vec4 fragColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float soft = exp(-d2 * 18.0);
        vec3 col = mix(uPartColor, uPartColor.bgr * 0.8 + vec3(0.2), vTint * 0.35);
        fragColor = vec4(col * 0.72, soft * vAlpha * 0.55);
      }
    `,
  });

  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 4;
  return pts;
}

const WORLD_TEXTURE_SETS = {
  mall: {
    base: './media/textures/mall',
    pbr: ['terrazzo', 'plaster', 'shutter', 'concrete'],
    cards: ['card_palm'],
  },
  club: {
    base: './media/textures/club',
    pbr: ['marble', 'velvet', 'walnut', 'carpet'],
    cards: [],
  },
  london: {
    base: './media/textures/london',
    pbr: ['cobbles', 'brick', 'rubble', 'sandbag'],
    cards: [],
  },
};

const WORLD_BUILDERS = {
  mall: buildMallWorldData,
  club: buildClubWorldData,
  london: buildLondonWorldData,
};

export async function createArchScene(worldId, renderer, bakedGI, onProgress = () => {}) {
  const buildFn = WORLD_BUILDERS[worldId];
  const texSet = WORLD_TEXTURE_SETS[worldId];
  if (!buildFn || !texSet) throw new Error(`Unknown architectural world: ${worldId}`);

  onProgress('Loading architectural PBR textures', 0.48);

  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tex = {};

  function loadTex(url, srgb = false, repeat = true) {
    return new Promise((resolve, reject) => {
      loader.load(
        url,
        (t) => {
          t.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          t.anisotropy = maxAniso;
          t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.needsUpdate = true;
          resolve(t);
        },
        undefined,
        () => reject(new Error(`Failed to load texture ${url}`))
      );
    });
  }

  const jobs = [];
  for (const name of texSet.pbr) {
    jobs.push(loadTex(`${texSet.base}/${name}_albedo.webp`, true, true).then((t) => { tex[`${name}_albedo`] = t; }));
    jobs.push(loadTex(`${texSet.base}/${name}_normal.webp`, false, true).then((t) => { tex[`${name}_normal`] = t; }));
    jobs.push(loadTex(`${texSet.base}/${name}_orm.webp`, false, true).then((t) => { tex[`${name}_orm`] = t; }));
  }
  for (const card of texSet.cards) {
    jobs.push(loadTex(`${texSet.base}/${card}.webp`, true, false).then((t) => { tex[card] = t; }));
  }
  await Promise.all(jobs);

  onProgress('Constructing world architecture', 0.78);

  const data = buildFn();
  const cfg = data.skyConfig;
  const scene = new THREE.Scene();
  const dummyTex = makeDummyTex();
  const shadowCasters = [];

  const sunDirVec = new THREE.Vector3(...cfg.sunDir).normalize();
  const shared = {
    uSunDir: { value: sunDirVec },
    uSunColor: { value: new THREE.Vector3(...cfg.sunColor) },
    uTime: { value: 0 },
    uGIMode: { value: 0 },
    uGIBoost: { value: worldId === 'club' ? 1.18 : 1.02 },
    uFlashlight: { value: 0.0 },
    uCamPos: { value: new THREE.Vector3() },
    uCamDir: { value: new THREE.Vector3(0, 0, -1) },
    uWorldSize: { value: data.worldSize },
    uWaterY: { value: data.waterY },
    uSkyZenith: { value: new THREE.Vector3(...cfg.skyZenith) },
    uSkyHorizon: { value: new THREE.Vector3(...cfg.skyHorizon) },
    uFogCool: { value: new THREE.Vector3(...cfg.fogCool) },
    uFogWarm: { value: new THREE.Vector3(...cfg.fogWarm) },
    uFogDensity: { value: cfg.fogDensity },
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

  const solidDepthMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: SOLID_DEPTH_VERT,
    fragmentShader: SOLID_DEPTH_FRAG,
  });

  // 1. World-Matched Physical Sky Dome
  const skyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uSunDir: shared.uSunDir,
        uSkyZenith: shared.uSkyZenith,
        uSkyHorizon: shared.uSkyHorizon,
        uSkyMie: { value: new THREE.Vector3(...cfg.skyMie) },
        uSunDiscColor: { value: new THREE.Vector3(...cfg.sunDiscColor) },
        uSkyScale: { value: cfg.skyScale },
      },
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
    })
  );
  skyMesh.frustumCulled = false;
  skyMesh.renderOrder = -10;
  scene.add(skyMesh);

  // Material factory strictly <= 10 samplers per shader!
  const matProfiles = {
    // Mall
    terrazzo: { tex: 'terrazzo', rough: 0.34, metal: 0.0, normalScale: 0.72, floorLM: 1.0, wetEdge: 0.25 },
    plaster:  { tex: 'plaster',  rough: 0.84, metal: 0.0, normalScale: 0.85, floorLM: 0.0 },
    shutter:  { tex: 'shutter',  rough: 0.44, metal: 0.65, normalScale: 1.15, floorLM: 0.0 },
    concrete: { tex: 'concrete', rough: 0.76, metal: 0.0, normalScale: 1.05, floorLM: 0.0, wetEdge: 0.35 },
    accent:   { tex: null,       rough: 0.42, metal: 0.38, normalScale: 0.5, floorLM: 0.0 },
    // Club Velour
    marble:   { tex: 'marble',   rough: 0.18, metal: 0.08, normalScale: 0.45, floorLM: 1.0, clubSparkle: 1.0 },
    velvet:   { tex: 'velvet',   rough: 0.86, metal: 0.0, normalScale: 1.25, floorLM: 0.0, clubSparkle: 1.0, doubleSide: true },
    walnut:   { tex: 'walnut',   rough: 0.54, metal: 0.05, normalScale: 1.20, floorLM: 0.0, clubSparkle: 1.0 },
    carpet:   { tex: 'carpet',   rough: 0.90, metal: 0.0, normalScale: 0.80, floorLM: 1.0, clubSparkle: 1.0 },
    brass:    { tex: null,       rough: 0.24, metal: 0.88, normalScale: 0.5, floorLM: 0.0, clubSparkle: 1.0 },
    mirrorball: { tex: null,     rough: 0.08, metal: 0.96, normalScale: 0.2, floorLM: 0.0 },
    // London 1940
    cobbles:  { tex: 'cobbles',  rough: 0.42, metal: 0.0, normalScale: 1.25, floorLM: 1.0, wetEdge: 0.88 },
    brick:    { tex: 'brick',    rough: 0.86, metal: 0.0, normalScale: 1.25, floorLM: 0.0, wetEdge: 0.25 },
    rubble:   { tex: 'rubble',   rough: 0.88, metal: 0.0, normalScale: 1.30, floorLM: 1.0, wetEdge: 0.22 },
    sandbag:  { tex: 'sandbag',  rough: 0.92, metal: 0.0, normalScale: 1.35, floorLM: 0.0 },
    stone:    { tex: 'brick',    rough: 0.78, metal: 0.0, normalScale: 0.62, floorLM: 0.0, wetEdge: 0.30 },
    timber:   { tex: null,       rough: 0.88, metal: 0.0, normalScale: 0.6, floorLM: 0.0 },
    rediron:  { tex: null,       rough: 0.32, metal: 0.45, normalScale: 0.5, floorLM: 0.0, wetEdge: 0.35 },
    // Emissive tubes / backlit bar / embers
    emissive: { tex: null, emissive: 1.0, emissiveGain: worldId === 'club' ? 0.36 : worldId === 'london' ? 0.32 : 0.42 },
  };

  let mirrorBallMesh = null;
  let emissiveMatRef = null;

  for (const bucket of data.meshes) {
    if (!bucket.arrays.indices.length) continue;
    const geo = arraysToGeo(bucket.arrays);

    if (bucket.foliage) {
      // Botanical palm foliage using crisp alpha-tested foliage shader (7 samplers!)
      const cardTex = tex.card_palm || dummyTex;
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        vertexColors: true,
        uniforms: {
          ...shared,
          uMap: { value: cardTex },
          uAlphaCutoff: { value: 0.34 },
          uTranslucency: { value: 0.52 },
          uSssTint: { value: new THREE.Vector3(0.95, 1.32, 0.48) },
          uRoughness: { value: 0.48 },
          uWindAmp: { value: 0.025 }, // Subtle indoor draft sway!
          uWindFreq: { value: 0.75 },
          uHanging: { value: 0.0 },
          uButterfly: { value: 0.0 },
        },
        vertexShader: FOLIAGE_VERT,
        fragmentShader: FOLIAGE_FRAG,
      });
      const depthMat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: shared.uTime,
          uMap: { value: cardTex },
          uAlphaCutoff: { value: 0.34 },
          uWindAmp: { value: 0.025 },
          uWindFreq: { value: 0.75 },
          uHanging: { value: 0.0 },
        },
        vertexShader: FOLIAGE_DEPTH_VERT,
        fragmentShader: FOLIAGE_DEPTH_FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      if (bucket.castShadow) shadowCasters.push({ mesh, depthMat });
      continue;
    }

    const prof = matProfiles[bucket.material] || { tex: null, rough: 0.7, metal: 0.0, normalScale: 0.8, floorLM: 0.0 };
    const useTex = prof.tex && tex[`${prof.tex}_albedo`] ? 1.0 : 0.0;

    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: prof.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
      vertexColors: true,
      uniforms: {
        uSunDir: shared.uSunDir,
        uSunColor: shared.uSunColor,
        uTime: shared.uTime,
        uGIMode: shared.uGIMode,
        uGIBoost: shared.uGIBoost,
        uFlashlight: shared.uFlashlight,
        uCamPos: shared.uCamPos,
        uCamDir: shared.uCamDir,
        uWorldSize: shared.uWorldSize,
        uWaterY: shared.uWaterY,
        uSkyZenith: shared.uSkyZenith,
        uSkyHorizon: shared.uSkyHorizon,
        uFogCool: shared.uFogCool,
        uFogWarm: shared.uFogWarm,
        uFogDensity: shared.uFogDensity,
        uProbeSH0: shared.uProbeSH0,
        uProbeSHX: shared.uProbeSHX,
        uProbeSHY: shared.uProbeSHY,
        uProbeSHZ: shared.uProbeSHZ,
        uProbeMin: shared.uProbeMin,
        uProbeMax: shared.uProbeMax,
        uTerrainGI: shared.uTerrainGI,
        uTerrainBent: shared.uTerrainBent,
        uShadowMap: shared.uShadowMap,
        uShadowMatrix: shared.uShadowMatrix,
        uShadowTexelSize: shared.uShadowTexelSize,
        uAlbedoMap: { value: useTex ? tex[`${prof.tex}_albedo`] : dummyTex },
        uNormalMap: { value: useTex ? tex[`${prof.tex}_normal`] : dummyTex },
        uOrmMap: { value: useTex ? tex[`${prof.tex}_orm`] : dummyTex },
        uUseTex: { value: useTex },
        uNormalScale: { value: prof.normalScale ?? 0.9 },
        uRoughnessBase: { value: prof.rough ?? 0.7 },
        uMetalness: { value: prof.metal ?? 0.0 },
        uUseFloorLM: { value: prof.floorLM ?? 0.0 },
        uEmissive: { value: prof.emissive ?? 0.0 },
        uEmissiveGain: { value: prof.emissiveGain ?? 0.4 },
        uClipWater: shared.uClipWater,
        uWetEdge: { value: prof.wetEdge ?? 0.0 },
        uClubSparkle: { value: prof.clubSparkle ?? 0.0 },
      },
      vertexShader: ARCH_VERT,
      fragmentShader: ARCH_FRAG,
    });

    const mesh = new THREE.Mesh(geo, mat);
    if (bucket.dynamicSpinPos) {
      mesh.position.set(...bucket.dynamicSpinPos);
      mirrorBallMesh = mesh;
    }
    if (prof.emissive) {
      emissiveMatRef = mat;
    }
    scene.add(mesh);
    if (bucket.castShadow) shadowCasters.push({ mesh, depthMat: solidDepthMat });
  }

  // 2. Real-Time Planar Reflection Surface (Mall rain fountain, Club black marble mirror, London puddles)
  const waterMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uSunDir: shared.uSunDir,
      uSunColor: shared.uSunColor,
      uTime: shared.uTime,
      uGIMode: shared.uGIMode,
      uGIBoost: shared.uGIBoost,
      uCamPos: shared.uCamPos,
      uFogCool: shared.uFogCool,
      uFogWarm: shared.uFogWarm,
      uFogDensity: shared.uFogDensity,
      uProbeSH0: shared.uProbeSH0,
      uProbeSHX: shared.uProbeSHX,
      uProbeSHY: shared.uProbeSHY,
      uProbeSHZ: shared.uProbeSHZ,
      uProbeMin: shared.uProbeMin,
      uProbeMax: shared.uProbeMax,
      uTerrainBent: shared.uTerrainBent,
      uShadowMap: shared.uShadowMap,
      uShadowMatrix: shared.uShadowMatrix,
      uPlanarRefl: shared.uPlanarRefl,
      uMirrorMode: { value: data.isMirrorFloor ? 1.0 : 0.0 },
      uReflStrength: { value: data.isMirrorFloor ? 0.90 : worldId === 'london' ? 0.88 : 0.86 },
      uWaterTint: {
        value: worldId === 'london'
          ? new THREE.Vector3(0.022, 0.026, 0.032)
          : new THREE.Vector3(0.014, 0.042, 0.044),
      },
    },
    vertexShader: REFLECT_VERT,
    fragmentShader: REFLECT_FRAG,
  });
  const waterMesh = new THREE.Mesh(buildWaterGeo(data.waterGeo), waterMat);
  waterMesh.renderOrder = 2;
  scene.add(waterMesh);

  // 3. Atmospheric Particles (Mall dust / Club bokeh sparkles / London dawn ash)
  const pollenPts = buildWorldParticles(worldId, shared);
  scene.add(pollenPts);

  function update(t) {
    if (mirrorBallMesh) {
      mirrorBallMesh.rotation.y = t * 0.24;
    }
    if (emissiveMatRef) {
      if (worldId === 'mall') {
        // Subtle dying-ballast buzz flicker on 90s mall neon
        const flick = 0.94 + 0.06 * Math.sin(t * 23.0) * Math.sin(t * 7.3);
        emissiveMatRef.uniforms.uEmissiveGain.value = 0.42 * flick;
      } else if (worldId === 'london') {
        // Gentle breathing coal ember pulse in the rubble hearth
        emissiveMatRef.uniforms.uEmissiveGain.value = 0.28 + 0.08 * Math.sin(t * 2.4) * Math.cos(t * 1.1);
      }
    }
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
    id: worldId,
    scene,
    shared,
    dummyTex,
    shadowCasters,
    waterMesh,
    waterY: data.waterY,
    pollenPts,
    vistas: data.vistas,
    navigation: data.navigation,
    skyConfig: cfg,
    update,
    updateFauna: update,
    dispose,
  };
}
