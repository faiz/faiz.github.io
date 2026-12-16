// Unified WebGL2 Architectural Scene Builder for Meridian Galleria (Mall), Club Velour, and London 1940:
// - Lazily loads per-world PBR textures, alpha cards, graffiti/signage decals, backlit onyx & skyline
// - Binds per-surface 640x640 C++ UV2 HDR lightmaps + ray-traced local crevice AO (aLmUv)
// - Strictly <= 10 fragment samplers per shader (100% iOS Safari / mobile WebGL2 compliant!)
// - Real-time planar reflections (organic ragged rainwater puddles & obsidian Nero Marquina mirror)
// - Dynamic atmosphere particles (dust motes, club bokeh, London ash) + full GPU disposal on switch!

import * as THREE from 'three';
import { buildPiscineWorldData } from '../worlds/piscineLayout.js';
import { buildMallWorldData } from '../worlds/mallLayout.js';
import { buildClubWorldData } from '../worlds/clubLayout.js';
import { buildLondonWorldData } from '../worlds/londonLayout.js';
import { ARCH_VERT, ARCH_FRAG } from '../shaders/archShader.js';
import { REFLECT_VERT, REFLECT_FRAG } from '../shaders/reflectSurfaceShader.js';
import { FOLIAGE_VERT, FOLIAGE_FRAG, FOLIAGE_DEPTH_VERT, FOLIAGE_DEPTH_FRAG } from '../shaders/foliageShader.js';
import { DECAL_VERT, DECAL_FRAG, EMISSIVE_TEX_FRAG, SKYLINE_FRAG } from '../shaders/decalShader.js';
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
  if (arr.lmUvs) {
    geo.setAttribute('aLmUv', new THREE.BufferAttribute(arr.lmUvs, 2));
  } else {
    const fallback = new Float32Array((arr.positions.length / 3) * 2);
    fallback.fill(-1.0);
    geo.setAttribute('aLmUv', new THREE.BufferAttribute(fallback, 2));
  }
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

function buildWorldParticles(worldId, shared) {
  const isClub = worldId === 'club';
  const isLondon = worldId === 'london';
  const isPiscine = worldId === 'piscine';
  const count = isPiscine ? 1850 : isClub ? 380 : 680;
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 3);

  const rx = isPiscine ? 10.6 : isClub ? 15.5 : isLondon ? 11.5 : 16.5;
  const rz = isPiscine ? 21.5 : isClub ? 16.5 : isLondon ? 22.0 : 23.0;
  const minY = isPiscine ? -1.1 : 0.30;
  const maxY = isPiscine ? 11.2 : isClub ? 4.8 : isLondon ? 10.5 : 10.2;

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() * 2 - 1) * rx;
    pos[i * 3 + 1] = minY + Math.random() * maxY;
    pos[i * 3 + 2] = (Math.random() * 2 - 1) * rz + (isPiscine ? 3.5 : 0);
    seed[i * 3] = Math.random() * 6.283;
    seed[i * 3 + 1] = 0.5 + Math.random() * 1.4;
    seed[i * 3 + 2] = isPiscine ? (0.35 + Math.random() * 0.85) : (0.55 + Math.random() * 1.1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));

  const pColor = isPiscine
    ? new THREE.Vector3(1.65, 1.18, 0.58)
    : isClub
      ? new THREE.Vector3(1.4, 0.55, 0.92)
      : isLondon
        ? new THREE.Vector3(1.05, 0.62, 0.36)
        : new THREE.Vector3(1.25, 0.95, 0.60);

  const mat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: shared.uTime,
      uPartColor: { value: pColor },
      uDriftUp: { value: isLondon ? 0.38 : 0.04 },
      uSunGate: { value: isPiscine ? 1.0 : 0.0 },
      uShadowMap: shared.uShadowMap,
      uShadowMatrix: shared.uShadowMatrix,
    },
    vertexShader: /* glsl */ `
      in vec3 aSeed;
      uniform float uTime;
      uniform float uDriftUp;
      out float vAlpha;
      out float vTint;
      out vec3 vWorldPos;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.24 * aSeed.y + aSeed.x) * 0.55;
        p.y += mod(uTime * uDriftUp * aSeed.y + aSeed.x, 4.0) * 0.22 + cos(uTime * 0.20 * aSeed.y + aSeed.x) * 0.28;
        p.z += cos(uTime * 0.22 * aSeed.y - aSeed.x) * 0.55;
        vWorldPos = p;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        vAlpha = smoothstep(26.0, 3.0, dist) * smoothstep(0.45, 1.6, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x * 3.0));
        vAlpha = max(vAlpha, 0.0);
        vTint = fract(aSeed.x * 1.73);
        gl_PointSize = clamp((14.0 * aSeed.z) / dist, 1.0, 4.8);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec3 uPartColor;
      uniform float uSunGate;
      uniform sampler2D uShadowMap;
      uniform mat4 uShadowMatrix;
      in float vAlpha;
      in float vTint;
      in vec3 vWorldPos;
      out vec4 fragColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float sunVis = 1.0;
        if (uSunGate > 0.5) {
          vec4 sc = uShadowMatrix * vec4(vWorldPos, 1.0);
          vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
          sunVis = 0.0;
          if (proj.x > 0.004 && proj.x < 0.996 && proj.y > 0.004 && proj.y < 0.996 && proj.z < 0.999) {
            float mapD = texture(uShadowMap, proj.xy).r;
            sunVis = (proj.z - 0.0004 <= mapD) ? 1.0 : 0.0;
          }
          if (sunVis < 0.05) discard;
        }
        float soft = exp(-d2 * 22.0);
        vec3 col = mix(uPartColor, vec3(1.45, 1.28, 0.94), vTint * 0.25);
        fragColor = vec4(col * 0.82, soft * vAlpha * sunVis * 0.62);
      }
    `,
  });

  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  return pts;
}

const WORLD_TEXTURE_SETS = {
  piscine: {
    base: './media/textures/piscine',
    pbr: ['pool_tile', 'deck', 'plaster', 'wood', 'teal_tile', 'mud', 'mattress', 'mural', 'squatter_wall', 'cloth', 'cardboard', 'orb_pillar', 'rust_metal'],
    cards: ['card_trees', 'card_ivy', 'decal_graffiti', 'signs'],
  },
  mall: {
    base: './media/textures/mall',
    pbr: ['terrazzo', 'plaster', 'shutter', 'concrete', 'ceiling'],
    cards: ['card_palm', 'card_ivy', 'decal_graffiti', 'signs'],
  },
  club: {
    base: './media/textures/club',
    pbr: ['marble', 'velvet', 'walnut', 'carpet', 'deco_mural'],
    cards: ['onyx', 'neon_script'],
  },
  london: {
    base: './media/textures/london',
    pbr: ['cobbles', 'brick', 'rubble', 'sandbag', 'limestone', 'wallpaper'],
    cards: ['signs', 'skyline'],
  },
};

const WORLD_BUILDERS = {
  piscine: buildPiscineWorldData,
  mall: buildMallWorldData,
  club: buildClubWorldData,
  london: buildLondonWorldData,
};

const WORLD_ATLAS_RES = {
  piscine: 1024,
  mall: 640,
  club: 640,
  london: 640,
};

export async function createArchScene(worldId, renderer, bakedGI, onProgress = () => {}) {
  const buildFn = WORLD_BUILDERS[worldId];
  const texSet = WORLD_TEXTURE_SETS[worldId];
  if (!buildFn || !texSet) throw new Error(`Unknown architectural world: ${worldId}`);

  onProgress('Loading architectural PBR & decal textures', 0.48);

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
    const rep = name !== 'mural' && name !== 'squatter_wall';
    jobs.push(loadTex(`${texSet.base}/${name}_albedo.webp`, true, rep).then((t) => { tex[`${name}_albedo`] = t; }));
    jobs.push(loadTex(`${texSet.base}/${name}_normal.webp`, false, rep).then((t) => { tex[`${name}_normal`] = t; }));
    jobs.push(loadTex(`${texSet.base}/${name}_orm.webp`, false, rep).then((t) => { tex[`${name}_orm`] = t; }));
  }
  for (const card of texSet.cards) {
    const rep = card === 'skyline';
    jobs.push(loadTex(`${texSet.base}/${card}.webp`, true, rep).then((t) => { tex[card] = t; }));
  }
  await Promise.all(jobs);

  onProgress('Constructing world architecture & UV2 maps', 0.78);

  const data = buildFn(WORLD_ATLAS_RES[worldId] || 640);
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
    uGIBoost: { value: worldId === 'club' ? 2.05 : worldId === 'piscine' ? 0.96 : worldId === 'mall' ? 1.02 : 0.96 },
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
    uReflVP: { value: new THREE.Matrix4() },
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

  // Material profiles (strictly <= 10 samplers!)
  const matProfiles = {
    // Piscine des Ormes (1930s French Municipal Bathhouse)
    pool_tile:       { tex: 'pool_tile',     rough: 0.34, metal: 0.0,  normalScale: 0.78, wetEdge: 0.78, weathering: 0.80 },
    deck:            { tex: 'deck',          rough: 0.74, metal: 0.0,  normalScale: 0.66, wetEdge: 0.62, weathering: 0.82 },
    piscine_plaster: { tex: 'plaster',       rough: 0.90, metal: 0.0,  normalScale: 0.78, weathering: 0.88 },
    wood:            { tex: 'wood',          rough: 0.72, metal: 0.0,  normalScale: 0.85, weathering: 0.44, doubleSide: true },
    teal_tile:       { tex: 'teal_tile',     rough: 0.24, metal: 0.04, normalScale: 0.85, wetEdge: 0.36, weathering: 0.54 },
    mud:             { tex: 'mud',           rough: 0.84, metal: 0.0,  normalScale: 1.35, wetEdge: 0.88, weathering: 0.48 },
    mattress:        { tex: 'mattress',      rough: 0.92, metal: 0.0,  normalScale: 0.68, weathering: 0.18 },
    mural:           { tex: 'mural',         rough: 0.88, metal: 0.0,  normalScale: 0.58, weathering: 0.36 },
    squatter_wall:   { tex: 'squatter_wall', rough: 0.72, metal: 0.10, normalScale: 0.52, weathering: 0.18 },
    iron:            { tex: null,            rough: 0.46, metal: 0.80, normalScale: 0.45, weathering: 0.58, doubleSide: true },
    chrome:          { tex: null,            rough: 0.22, metal: 0.92, normalScale: 0.35, weathering: 0.38 },
    cloth:           { tex: 'cloth',         rough: 0.94, metal: 0.0,  normalScale: 1.25, weathering: 0.38, doubleSide: true },
    cardboard:       { tex: 'cardboard',     rough: 0.88, metal: 0.0,  normalScale: 1.10, weathering: 0.34, doubleSide: true },
    orb_pillar:      { tex: 'orb_pillar',    rough: 0.88, metal: 0.0,  normalScale: 1.22, weathering: 0.72 },
    rust_metal:      { tex: 'rust_metal',    rough: 0.58, metal: 0.36, normalScale: 1.15, weathering: 0.40, doubleSide: true },
    clutter:         { tex: null,            rough: 0.86, metal: 0.04, normalScale: 0.45, weathering: 0.50, doubleSide: true },
    piscine_glass:   { tex: null,            rough: 0.22, metal: 0.12, normalScale: 0.25, weathering: 0.26, doubleSide: true },
    // Mall
    terrazzo:   { tex: 'terrazzo',   rough: 0.42, metal: 0.0,  normalScale: 1.05, wetEdge: 0.65, weathering: 0.65 },
    plaster:    { tex: 'plaster',    rough: 0.88, metal: 0.0,  normalScale: 1.35, weathering: 0.82 },
    shutter:    { tex: 'shutter',    rough: 0.46, metal: 0.68, normalScale: 1.25, weathering: 0.55 },
    concrete:   { tex: 'concrete',   rough: 0.80, metal: 0.0,  normalScale: 1.25, wetEdge: 0.45, weathering: 0.78 },
    ceiling:    { tex: 'ceiling',    rough: 0.90, metal: 0.0,  normalScale: 1.30, weathering: 0.55, doubleSide: true },
    accent:     { tex: null,         rough: 0.44, metal: 0.52, normalScale: 0.5,  weathering: 0.45 },
    glass:      { tex: null,         rough: 0.14, metal: 0.10, normalScale: 0.2,  weathering: 0.15 },
    // Club Velour
    marble:     { tex: 'marble',     rough: 0.14, metal: 0.06, normalScale: 0.45, clubSparkle: 1.0, weathering: 0.0 },
    velvet:     { tex: 'velvet',     rough: 0.86, metal: 0.0,  normalScale: 1.35, clubSparkle: 1.0, doubleSide: true, weathering: 0.0 },
    walnut:     { tex: 'walnut',     rough: 0.44, metal: 0.05, normalScale: 1.35, clubSparkle: 1.0, weathering: 0.0 },
    carpet:     { tex: 'carpet',     rough: 0.90, metal: 0.0,  normalScale: 0.90, clubSparkle: 1.0, weathering: 0.0 },
    deco_mural: { tex: 'deco_mural', rough: 0.36, metal: 0.62, normalScale: 1.35, clubSparkle: 1.0, weathering: 0.0 },
    brass:      { tex: null,         rough: 0.20, metal: 0.92, normalScale: 0.4,  clubSparkle: 1.0, weathering: 0.0 },
    bottle:     { tex: null,         rough: 0.08, metal: 0.14, normalScale: 0.2,  clubSparkle: 0.5, weathering: 0.0 },
    mirrorball: { tex: null,         rough: 0.06, metal: 0.98, normalScale: 0.2,  weathering: 0.0 },
    // London 1940
    cobbles:    { tex: 'cobbles',    rough: 0.38, metal: 0.0,  normalScale: 1.45, wetEdge: 0.95, weathering: 0.68 },
    brick:      { tex: 'brick',      rough: 0.88, metal: 0.0,  normalScale: 1.40, wetEdge: 0.28, weathering: 0.85 },
    limestone:  { tex: 'limestone',  rough: 0.82, metal: 0.0,  normalScale: 1.45, wetEdge: 0.30, weathering: 0.85 },
    wallpaper:  { tex: 'wallpaper',  rough: 0.88, metal: 0.0,  normalScale: 1.35, weathering: 0.70 },
    rubble:     { tex: 'rubble',     rough: 0.90, metal: 0.0,  normalScale: 1.45, wetEdge: 0.32, weathering: 0.72 },
    sandbag:    { tex: 'sandbag',    rough: 0.94, metal: 0.0,  normalScale: 1.45, weathering: 0.62 },
    timber:     { tex: null,         rough: 0.90, metal: 0.0,  normalScale: 0.6,  weathering: 0.55 },
    rediron:    { tex: null,         rough: 0.28, metal: 0.50, normalScale: 0.5,  wetEdge: 0.35, weathering: 0.35 },
    // Emissive tubes / embers
    emissive:   { tex: null, emissive: 1.0, emissiveGain: worldId === 'club' ? 0.38 : worldId === 'london' ? 0.30 : 0.44 },
  };

  let mirrorBallMesh = null;
  let emissiveMatRef = null;

  for (const bucket of data.meshes) {
    if (!bucket.arrays.indices.length) continue;
    const geo = arraysToGeo(bucket.arrays);

    // A. Botanical Alpha-Tested Foliage (Mall Palms, Piscine Exterior Elm Trees & Cascading Ivy Vines!)
    if (bucket.foliage) {
      const cardTex = tex[bucket.foliageCard || 'card_palm'] || dummyTex;
      const isIvy = bucket.foliageCard === 'card_ivy';
      const isTrees = bucket.foliageCard === 'card_trees';
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        vertexColors: true,
        uniforms: {
          ...shared,
          uMap: { value: cardTex },
          uAlphaCutoff: { value: isTrees ? 0.44 : isIvy ? 0.42 : 0.34 },
          uTranslucency: { value: isTrees ? 0.62 : isIvy ? 0.55 : 0.52 },
          uSssTint: { value: isTrees ? new THREE.Vector3(1.08, 1.02, 0.72) : new THREE.Vector3(0.88, 1.25, 0.44) },
          uRoughness: { value: isTrees ? 0.38 : 0.44 },
          uWindAmp: { value: isTrees ? 0.025 : isIvy ? 0.015 : 0.025 },
          uWindFreq: { value: isTrees ? 0.58 : 0.75 },
          uHanging: { value: isIvy ? 1.0 : 0.0 },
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
          uAlphaCutoff: { value: isTrees ? 0.28 : isIvy ? 0.38 : 0.34 },
          uWindAmp: { value: isTrees ? 0.032 : isIvy ? 0.018 : 0.025 },
          uWindFreq: { value: isTrees ? 0.62 : 0.75 },
          uHanging: { value: isIvy ? 1.0 : 0.0 },
        },
        vertexShader: FOLIAGE_DEPTH_VERT,
        fragmentShader: FOLIAGE_DEPTH_FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      if (bucket.castShadow) shadowCasters.push({ mesh, depthMat });
      continue;
    }

    // B. Photographic Lit Decals (Graffiti tags, 90s Mall Signage, 1940 London ARP/Shop Enamel Signs!)
    if (bucket.decal) {
      const mapTex = tex[bucket.decalTex] || dummyTex;
      const isOverlay = bucket.decalTransparent !== false;
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: bucket.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
        vertexColors: true,
        transparent: isOverlay,
        depthWrite: !isOverlay,
        polygonOffset: isOverlay,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        uniforms: {
          uMap: { value: mapTex },
          uProbeSH0: shared.uProbeSH0,
          uProbeSHX: shared.uProbeSHX,
          uProbeSHY: shared.uProbeSHY,
          uProbeSHZ: shared.uProbeSHZ,
          uShadowMap: shared.uShadowMap,
          uProbeMin: shared.uProbeMin,
          uProbeMax: shared.uProbeMax,
          uShadowMatrix: shared.uShadowMatrix,
          uSunDir: shared.uSunDir,
          uSunColor: shared.uSunColor,
          uCamPos: shared.uCamPos,
          uFogCool: shared.uFogCool,
          uFogWarm: shared.uFogWarm,
          uFogDensity: shared.uFogDensity,
          uGIBoost: shared.uGIBoost,
          uWaterY: shared.uWaterY,
          uClipWater: shared.uClipWater,
          uAlphaCutoff: { value: isOverlay ? 0.08 : 0.0 },
          uOpacity: { value: bucket.opacity ?? 0.96 },
          uRoughness: { value: bucket.roughness ?? 0.55 },
        },
        vertexShader: DECAL_VERT,
        fragmentShader: DECAL_FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      if (isOverlay) mesh.renderOrder = 3;
      scene.add(mesh);
      continue;
    }

    // C. Textured HDR Emissive Panels (Club backlit honey-amber onyx slab & cursive "Club Velour" neon!)
    if (bucket.emissiveTex) {
      const mapTex = tex[bucket.emissiveTex] || dummyTex;
      const blackKey = !!bucket.blackKey;
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        vertexColors: true,
        transparent: blackKey,
        depthWrite: !blackKey,
        blending: blackKey ? THREE.AdditiveBlending : THREE.NormalBlending,
        uniforms: {
          uMap: { value: mapTex },
          uCamPos: shared.uCamPos,
          uSunDir: shared.uSunDir,
          uFogCool: shared.uFogCool,
          uFogWarm: shared.uFogWarm,
          uFogDensity: shared.uFogDensity,
          uWaterY: shared.uWaterY,
          uClipWater: shared.uClipWater,
          uGain: { value: bucket.gain ?? 2.4 },
          uBlackKey: { value: blackKey ? 1.0 : 0.0 },
        },
        vertexShader: DECAL_VERT,
        fragmentShader: EMISSIVE_TEX_FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      if (blackKey) mesh.renderOrder = 4;
      scene.add(mesh);
      continue;
    }

    // D. Panoramic Distant Cityscape Backdrop (London 1940 St. Paul's & Blitz Smoke Horizon!)
    if (bucket.skyline) {
      const mapTex = tex[bucket.skylineTex || 'skyline'] || dummyTex;
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        side: THREE.DoubleSide,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: mapTex },
          uGain: { value: bucket.gain ?? 1.25 },
          uWaterY: shared.uWaterY,
          uClipWater: shared.uClipWater,
        },
        vertexShader: DECAL_VERT,
        fragmentShader: SKYLINE_FRAG,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = -5;
      scene.add(mesh);
      continue;
    }

    // E. Main Architectural PBR + Per-Surface UV2 C++ Lightmap + Weathering Shader (10 samplers!)
    const prof = matProfiles[bucket.material] || { tex: null, rough: 0.72, metal: 0.0, normalScale: 0.85, weathering: 0.4 };
    const useTex = prof.tex && tex[`${prof.tex}_albedo`] ? 1.0 : 0.0;

    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      side: (prof.doubleSide || bucket.doubleSide) ? THREE.DoubleSide : THREE.FrontSide,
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
        uUseFloorLM: { value: 0.0 },
        uEmissive: { value: prof.emissive ?? 0.0 },
        uEmissiveGain: { value: prof.emissiveGain ?? 0.4 },
        uClipWater: shared.uClipWater,
        uWetEdge: { value: prof.wetEdge ?? 0.0 },
        uWeathering: { value: prof.weathering ?? 0.0 },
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

  // 2. Real-Time Planar Reflection Surface (organic dark rainwater puddles / black marble mirror)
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
      uReflVP: shared.uReflVP,
      uMirrorMode: { value: data.isMirrorFloor ? 1.0 : 0.0 },
      uReflStrength: { value: data.isMirrorFloor ? 0.94 : worldId === 'piscine' ? 0.98 : 0.92 },
      uWaterTint: {
        value: worldId === 'piscine'
          ? new THREE.Vector3(0.008, 0.015, 0.016)
          : worldId === 'london'
            ? new THREE.Vector3(0.012, 0.015, 0.020)
            : new THREE.Vector3(0.009, 0.022, 0.024),
      },
    },
    vertexShader: REFLECT_VERT,
    fragmentShader: REFLECT_FRAG,
  });
  const waterMesh = new THREE.Mesh(buildWaterGeo(data.waterGeo), waterMat);
  waterMesh.renderOrder = 2;
  scene.add(waterMesh);

  // 3. Atmospheric Particles
  const pollenPts = buildWorldParticles(worldId, shared);
  scene.add(pollenPts);

  function update(t) {
    if (mirrorBallMesh) {
      mirrorBallMesh.rotation.y = t * 0.24;
    }
    if (emissiveMatRef) {
      if (worldId === 'mall') {
        const flick = 0.93 + 0.07 * Math.sin(t * 23.0) * Math.sin(t * 7.3);
        emissiveMatRef.uniforms.uEmissiveGain.value = 0.44 * flick;
      } else if (worldId === 'london') {
        emissiveMatRef.uniforms.uEmissiveGain.value = 0.26 + 0.07 * Math.sin(t * 2.4) * Math.cos(t * 1.1);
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
