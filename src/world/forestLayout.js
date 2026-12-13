// Deterministic biodiversity placement for Sylva — Primeval Forest.
// Shared between Node.js C++ GI scene exporter and browser Three.js builder.

import {
  WORLD_HALF,
  WATER_Y,
  VISTAS,
  CANOPY_OPENINGS,
  seededRng,
  clamp,
  lerp,
  smoothstep,
  fbm2,
  streamCenterX,
  streamHalfWidth,
  getPoolInfluence,
  getTrailDistance,
  getCanopyOpenness,
  getTerrainHeight,
  getTerrainNormal,
  getTerrainMaterials,
} from './terrainMath.js';

export function buildForestLayout() {
  const rng = seededRng(20261213);

  const trees = [];
  const logs = [];
  const boulders = [];
  const steppingStones = [];
  const ferns = [];
  const wildflowers = [];
  const grasses = [];
  const mushrooms = [];
  const hangingMoss = [];
  const colliders = []; // { x, z, r }

  function tooCloseToVista(x, z, pad = 2.6) {
    for (const v of VISTAS) {
      if (Math.hypot(x - v.pos[0], z - v.pos[1]) < pad) return true;
    }
    return false;
  }

  function tooCloseToTree(x, z, minD) {
    for (const t of trees) {
      if (Math.hypot(x - t.x, z - t.z) < minD + t.radius * 0.8) return true;
    }
    return false;
  }

  function addTree(spec) {
    const y = getTerrainHeight(spec.x, spec.z);
    const t = {
      id: trees.length,
      species: spec.species, // 'fir' | 'oak' | 'birch' | 'maple'
      x: spec.x,
      y: y - (spec.sink ?? 0.28),
      z: spec.z,
      height: spec.height,
      radius: spec.radius,
      leanX: spec.leanX ?? (rng() - 0.5) * 0.08,
      leanZ: spec.leanZ ?? (rng() - 0.5) * 0.08,
      seed: Math.floor(rng() * 1e9),
      hero: !!spec.hero,
      crownDensity: spec.crownDensity ?? 1.0,
    };
    trees.push(t);
    colliders.push({ x: t.x, z: t.z, r: t.radius * 1.15 + 0.22 });
    return t;
  }

  // =========================================================================
  // 1. HERO LANDMARK TREES (sculpting cathedral sightlines & canopy light breaks)
  // =========================================================================
  const heroTrees = [
    // Cathedral Grove twin sentinel giant Douglas firs framing the opening view!
    { species: 'fir', x: 1.5, z: 14.5, height: 28.5, radius: 1.08, leanX: -0.02, leanZ: -0.02, hero: true },
    { species: 'fir', x: 9.8, z: 12.2, height: 29.5, radius: 1.15, leanX: 0.02, leanZ: -0.01, hero: true },
    { species: 'fir', x: -3.2, z: 10.6, height: 26.0, radius: 0.92, leanX: 0.04, leanZ: 0.02, hero: true },
    { species: 'oak', x: 9.4, z: 6.2, height: 18.5, radius: 0.82, leanX: -0.10, leanZ: -0.04, hero: true },
    { species: 'maple', x: 1.6, z: 10.2, height: 8.8, radius: 0.24, leanX: -0.12, leanZ: -0.08, hero: true },

    // Moss Creek Crossing overhanging ancient beech/oak & maple framing the water
    { species: 'oak', x: -7.2, z: 1.5, height: 19.5, radius: 0.88, leanX: 0.14, leanZ: 0.06, hero: true },
    { species: 'fir', x: 6.8, z: 2.0, height: 26.5, radius: 0.96, leanX: -0.03, leanZ: 0.02, hero: true },
    { species: 'maple', x: -5.8, z: 6.8, height: 8.2, radius: 0.22, leanX: 0.14, leanZ: -0.08, hero: true },

    // Emerald Pool & Cascade rim trees (angled gracefully over the reflective water!)
    { species: 'oak', x: -16.8, z: -8.2, height: 18.0, radius: 0.82, leanX: 0.16, leanZ: 0.03, hero: true },
    { species: 'maple', x: -3.4, z: -11.4, height: 9.4, radius: 0.28, leanX: -0.18, leanZ: 0.06, hero: true },
    { species: 'fir', x: -19.2, z: -15.6, height: 28.0, radius: 1.05, leanX: 0.03, leanZ: 0.02, hero: true },
    { species: 'fir', x: -6.8, z: -20.5, height: 27.0, radius: 0.98, leanX: -0.02, leanZ: 0.04, hero: true },
    { species: 'maple', x: -16.4, z: -17.2, height: 7.8, radius: 0.23, leanX: 0.18, leanZ: 0.12, hero: true },

    // Grandmother Primeval Oak/Beech at the north overlook (colossal spreading crown & buttressed roots!)
    { species: 'oak', x: 5.2, z: -20.0, height: 22.0, radius: 1.28, leanX: -0.05, leanZ: 0.08, hero: true, crownDensity: 1.25 },
    { species: 'fir', x: 12.6, z: -18.2, height: 27.5, radius: 1.02, hero: true },

    // Fern Hollow deep lush canopy cathedral
    { species: 'fir', x: -20.2, z: 3.4, height: 28.0, radius: 1.10, hero: true },
    { species: 'oak', x: -19.0, z: 11.2, height: 19.5, radius: 0.86, leanX: 0.11, leanZ: -0.08, hero: true },
    { species: 'fir', x: -11.8, z: 12.8, height: 26.5, radius: 0.95, hero: true },
    { species: 'maple', x: -12.6, z: 2.2, height: 7.6, radius: 0.21, leanX: -0.12, leanZ: 0.10, hero: true },

    // Silver Birch Glade — luminous slender white birches ringing the sunlit meadow!
    { species: 'birch', x: 11.5, z: -6.8, height: 15.8, radius: 0.27, leanX: 0.08, leanZ: 0.04, hero: true },
    { species: 'birch', x: 10.6, z: -1.8, height: 14.5, radius: 0.24, leanX: 0.06, leanZ: -0.04, hero: true },
    { species: 'birch', x: 19.5, z: -8.2, height: 16.2, radius: 0.29, leanX: -0.09, leanZ: 0.05, hero: true },
    { species: 'birch', x: 21.4, z: -2.0, height: 15.4, radius: 0.26, leanX: -0.07, leanZ: -0.03, hero: true },
    { species: 'birch', x: 18.8, z: 4.2, height: 14.8, radius: 0.25, leanX: -0.06, leanZ: -0.06, hero: true },
    { species: 'birch', x: 12.2, z: 3.2, height: 13.8, radius: 0.22, leanX: 0.07, leanZ: -0.05, hero: true },
    { species: 'birch', x: 15.6, z: -10.4, height: 15.6, radius: 0.26, leanX: -0.04, leanZ: 0.07, hero: true },
    { species: 'birch', x: 20.6, z: 1.5, height: 13.2, radius: 0.21, leanX: -0.10, leanZ: 0.02, hero: true },
  ];

  for (const ht of heroTrees) addTree(ht);

  // =========================================================================
  // 2. PROCEDURAL OLD-GROWTH FOREST & OUTER PERIMETER CANOPY WALL
  // =========================================================================
  // Mid-forest trees (r = 8..34m) respecting trail, stream, vistas, and sunlit canopy openings
  for (let attempt = 0; attempt < 900 && trees.length < 104; attempt++) {
    const angle = rng() * Math.PI * 2;
    const dist = 7.5 + Math.pow(rng(), 0.72) * 34.5;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    if (Math.abs(x) > WORLD_HALF - 4.0 || Math.abs(z) > WORLD_HALF - 4.0) continue;

    const h = getTerrainHeight(x, z);
    if (h < WATER_Y + 0.52) continue; // Keep out of stream & pool
    if (getTrailDistance(x, z) < 2.5) continue;
    if (tooCloseToVista(x, z, 3.8)) continue;

    // Keep sunlit glades & sky windows genuinely open so golden shafts pour onto ferns & creek!
    const openness = getCanopyOpenness(x, z);
    if (openness > 0.25 && rng() < 0.96) continue;

    const minSpacing = dist < 24 ? 5.2 : 4.4;
    if (tooCloseToTree(x, z, minSpacing)) continue;

    // Species biome affinity
    const birchDist = Math.hypot(x - 15.5, z + 3.0);
    const fernDist = Math.hypot(x + 15.0, z - 6.0);
    const r = rng();
    let species = 'fir';
    if (birchDist < 12.5 && r < 0.65) {
      species = 'birch';
    } else if (fernDist < 14.0 && r < 0.48) {
      species = r < 0.26 ? 'oak' : 'maple';
    } else if (r < 0.48) {
      species = 'fir';
    } else if (r < 0.75) {
      species = 'oak';
    } else if (r < 0.88) {
      species = 'maple';
    } else {
      species = 'birch';
    }

    let height, radius;
    if (species === 'fir') {
      height = lerp(21.0, 30.0, rng());
      radius = lerp(0.55, 1.02, rng());
    } else if (species === 'oak') {
      height = lerp(14.5, 20.5, rng());
      radius = lerp(0.48, 0.86, rng());
    } else if (species === 'birch') {
      height = lerp(11.5, 16.5, rng());
      radius = lerp(0.18, 0.30, rng());
    } else {
      height = lerp(5.5, 9.5, rng());
      radius = lerp(0.14, 0.25, rng());
    }

    addTree({ species, x, z, height, radius, crownDensity: 0.85 });
  }

  // Forest rim ring (r = 35..45m): dense on E/S/N backdrop, airy cathedral pillars on WNW sun approach!
  for (let i = 0; i < 54; i++) {
    const angle = (i / 54) * Math.PI * 2 + (rng() - 0.5) * 0.08;
    const dist = lerp(36.0, 45.0, rng());
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    if (Math.abs(x) > WORLD_HALF - 2.2 || Math.abs(z) > WORLD_HALF - 2.2) continue;
    // Leave gentle sun corridors on WNW sunward edge
    const sunDot = (x * -0.71 + z * -0.56) / dist;
    if (sunDot > 0.55 && i % 2 === 0) continue;
    if (tooCloseToTree(x, z, 3.6)) continue;
    const species = rng() < 0.68 ? 'fir' : 'oak';
    addTree({
      species,
      x,
      z,
      height: species === 'fir' ? lerp(18.0, 26.0, rng()) : lerp(14.0, 19.0, rng()),
      radius: species === 'fir' ? lerp(0.58, 0.98, rng()) : lerp(0.50, 0.84, rng()),
      crownDensity: sunDot > 0.4 ? 0.55 : 0.78,
    });
  }

  // =========================================================================
  // 3. HERO FALLEN NURSE LOGS & DEADWOOD
  // =========================================================================
  // Log 1: Massive mossy nurse log spanning Moss Creek just upstream of stepping stones!
  logs.push({
    name: 'creek_nurse_log',
    start: [-5.6, getTerrainHeight(-5.6, -0.4) + 0.22, -0.4],
    end: [2.4, getTerrainHeight(2.4, 2.2) + 0.16, 2.2],
    radiusStart: 0.48,
    radiusEnd: 0.34,
    species: 'fir',
    seed: 101,
    hasFerns: true,
    hasMushrooms: true,
  });

  // Log 2: Fern Hollow giant mossy mushroom log (hero focal point of Fern Hollow!)
  logs.push({
    name: 'fern_hollow_log',
    start: [-13.2, getTerrainHeight(-13.2, 4.1) - 0.08, 4.1],
    end: [-8.2, getTerrainHeight(-8.2, 7.6) + 0.14, 7.6],
    radiusStart: 0.54,
    radiusEnd: 0.40,
    species: 'oak',
    seed: 202,
    hasFerns: true,
    hasMushrooms: true,
  });

  // Log 3: Cathedral Grove foreground mossy log framing right side of trail
  logs.push({
    name: 'cathedral_log',
    start: [7.8, getTerrainHeight(7.8, 10.8) + 0.14, 10.8],
    end: [12.4, getTerrainHeight(12.4, 13.2) + 0.12, 13.2],
    radiusStart: 0.36,
    radiusEnd: 0.24,
    species: 'fir',
    seed: 303,
    hasFerns: true,
    hasMushrooms: true,
  });

  // Log 4: Birch Glade fallen silver birch trunk
  logs.push({
    name: 'birch_log',
    start: [11.4, getTerrainHeight(11.4, -4.4) + 0.12, -4.4],
    end: [15.0, getTerrainHeight(15.0, -7.8) + 0.10, -7.8],
    radiusStart: 0.24,
    radiusEnd: 0.16,
    species: 'birch',
    seed: 404,
    hasFerns: false,
    hasMushrooms: true,
  });

  // Log 5: Emerald Pool mossy half-submerged bank log
  logs.push({
    name: 'pool_bank_log',
    start: [-14.2, getTerrainHeight(-14.2, -5.2) + 0.18, -5.2],
    end: [-9.8, WATER_Y - 0.12, -7.4],
    radiusStart: 0.34,
    radiusEnd: 0.20,
    species: 'oak',
    seed: 505,
    hasFerns: true,
    hasMushrooms: true,
  });

  // =========================================================================
  // 4. STEPPING STONES ACROSS MOSS CREEK CROSSING
  // =========================================================================
  const crossZ = 4.5;
  const cxMid = streamCenterX(crossZ);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const x = lerp(cxMid + 2.35, cxMid - 2.35, t);
    const z = crossZ + Math.sin(t * Math.PI * 1.4) * 0.45 + (rng() - 0.5) * 0.2;
    steppingStones.push({
      x,
      y: WATER_Y - 0.10,
      z,
      rx: lerp(0.42, 0.58, rng()),
      ry: 0.22,
      rz: lerp(0.36, 0.52, rng()),
      rotY: rng() * Math.PI * 2,
      seed: Math.floor(rng() * 1e9),
    });
  }

  // =========================================================================
  // 5. MOSSY GRANITE BOULDERS, CASCADE LEDGES & STREAM ROCKS
  // =========================================================================
  // Cascade rocky stepped amphitheater feeding the Emerald Pool
  const cascadeRocks = [
    { x: -14.8, z: -18.2, s: [2.6, 1.35, 2.0], rotY: 0.4 },
    { x: -11.4, z: -18.0, s: [2.4, 1.25, 1.9], rotY: -0.3 },
    { x: -13.0, z: -19.8, s: [3.2, 1.65, 2.2], rotY: 0.15 },
    { x: -16.8, z: -16.2, s: [2.5, 1.50, 2.1], rotY: 0.8 },
    { x: -9.2, z: -16.8, s: [2.1, 1.15, 1.8], rotY: -0.5 },
    { x: -13.2, z: -16.7, s: [1.5, 0.72, 1.3], rotY: 0.2 }, // Wet rock right beneath waterfall spray
    { x: -15.4, z: -12.6, s: [1.9, 1.05, 1.6], rotY: 1.1 },
    { x: -6.2, z: -13.8, s: [1.8, 0.95, 1.5], rotY: 2.0 },
    // Cathedral & Fern Hollow dramatic mossy boulders
    { x: 0.4, z: 13.6, s: [1.35, 0.82, 1.15], rotY: 0.6 },
    { x: 8.6, z: 11.4, s: [1.45, 0.88, 1.25], rotY: 1.8 },
    { x: -16.4, z: 3.4, s: [1.85, 1.15, 1.55], rotY: 0.9 },
    { x: -17.6, z: 9.2, s: [1.65, 1.05, 1.40], rotY: 2.3 },
    { x: 6.4, z: -19.2, s: [1.75, 0.95, 1.45], rotY: 0.5 },
  ];

  for (const cr of cascadeRocks) {
    const y = getTerrainHeight(cr.x, cr.z) - cr.s[1] * 0.25;
    boulders.push({
      x: cr.x,
      y,
      z: cr.z,
      sx: cr.s[0],
      sy: cr.s[1],
      sz: cr.s[2],
      rotY: cr.rotY,
      seed: Math.floor(rng() * 1e9),
      mossBoost: 1.0,
    });
    if (cr.s[0] > 1.2) {
      colliders.push({ x: cr.x, z: cr.z, r: Math.max(cr.s[0], cr.s[2]) * 0.72 });
    }
  }

  // Procedural creek-bank mossy river stones (lining BOTH banks richly!) & forest boulders
  for (let i = 0; i < 155; i++) {
    const alongStream = i < 105;
    let x, z;
    if (alongStream) {
      z = lerp(-18.5, 24.0, rng());
      const sx = streamCenterX(z);
      const sw = streamHalfWidth(z);
      const side = rng() < 0.5 ? -1 : 1;
      // Hug the exact waterline & mossy bank rim so the stream edge looks 100% organic & rocky!
      x = sx + side * (sw * lerp(0.75, 1.38, rng()));
    } else {
      const a = rng() * Math.PI * 2;
      const d = lerp(4.0, 32.0, rng());
      x = Math.cos(a) * d;
      z = Math.sin(a) * d;
    }
    if (getTrailDistance(x, z) < 1.55 || tooCloseToVista(x, z, 2.5)) continue;
    const h = getTerrainHeight(x, z);
    const scale = alongStream ? lerp(0.28, 1.08, Math.pow(rng(), 1.4)) : lerp(0.45, 1.45, Math.pow(rng(), 1.6));
    const sx = scale * lerp(0.85, 1.42, rng());
    const sy = scale * lerp(0.48, 0.85, rng());
    const sz = scale * lerp(0.85, 1.42, rng());
    boulders.push({
      x,
      y: h - sy * 0.44,
      z,
      sx,
      sy,
      sz,
      rotY: rng() * Math.PI * 2,
      seed: Math.floor(rng() * 1e9),
      mossBoost: h < WATER_Y + 0.32 ? 0.52 : 0.96,
    });
    if (scale > 0.95) {
      colliders.push({ x, z, r: Math.max(sx, sz) * 0.68 });
    }
  }

  // =========================================================================
  // 6. RICH BIODIVERSE UNDERSTORY FLORA
  // =========================================================================
  // 6A. Lush Sword Fern Rosettes (~740) — carpeting Fern Hollow, creek banks, Cathedral Grove & mossy logs!
  for (let attempt = 0; attempt < 2600 && ferns.length < 740; attempt++) {
    let x, z;
    if (attempt < 220) {
      const a = rng() * Math.PI * 2;
      const r = Math.pow(rng(), 0.72) * 12.5;
      x = -14.0 + Math.cos(a) * r;
      z = 6.2 + Math.sin(a) * r;
    } else if (attempt < 620) {
      // Dense overhanging creek-bank sword ferns framing the sparkling brook & Emerald Pool!
      z = lerp(-18.5, 22.0, rng());
      const side = rng() < 0.5 ? -1 : 1;
      x = streamCenterX(z) + side * (streamHalfWidth(z) + lerp(0.25, 4.6, rng()));
    } else {
      const a = rng() * Math.PI * 2;
      const r = lerp(2.0, 35.0, Math.sqrt(rng()));
      x = Math.cos(a) * r;
      z = Math.sin(a) * r;
    }

    const h = getTerrainHeight(x, z);
    if (h < WATER_Y + 0.14) continue;
    const tDist = getTrailDistance(x, z);
    if (tDist < 1.05) continue;
    if (tooCloseToVista(x, z, 1.5)) continue;
    const ny = getTerrainNormal(x, z)[1];
    if (ny < 0.68) continue;

    const birchDist = Math.hypot(x - 15.0, z + 3.0);
    if (birchDist < 5.5 && rng() < 0.65) continue;

    const mats = getTerrainMaterials(x, z, h, ny);
    const scale = lerp(0.72, 1.52, Math.pow(rng(), 0.9)) * (0.90 + mats.moss * 0.25);
    ferns.push({
      x,
      y: h - 0.04,
      z,
      scale,
      rotY: rng() * Math.PI * 2,
      frondCount: Math.floor(lerp(7, 11, rng())),
      tint: lerp(0.78, 1.08, rng()),
      seed: Math.floor(rng() * 1e9),
    });
  }

  for (const log of logs) {
    if (!log.hasFerns) continue;
    for (let i = 0; i < 7; i++) {
      const t = lerp(0.14, 0.86, (i + rng() * 0.4) / 7);
      const lx = lerp(log.start[0], log.end[0], t);
      const ly = lerp(log.start[1], log.end[1], t) + Math.sin(t * Math.PI) * 0.14;
      const lz = lerp(log.start[2], log.end[2], t);
      const rad = lerp(log.radiusStart, log.radiusEnd, t);
      ferns.push({
        x: lx + (rng() - 0.5) * 0.14,
        y: ly + rad * 0.80,
        z: lz + (rng() - 0.5) * 0.14,
        scale: lerp(0.45, 0.82, rng()),
        rotY: rng() * Math.PI * 2,
        frondCount: 7,
        tint: lerp(0.88, 1.12, rng()),
        seed: Math.floor(rng() * 1e9),
      });
    }
  }

  // 6B. Woodland Wildflowers (~480 tufts: bluebells, foxgloves, buttercups, wood sorrel)
  for (let attempt = 0; attempt < 2000 && wildflowers.length < 480; attempt++) {
    let x, z;
    if (attempt < 340) {
      const a = rng() * Math.PI * 2;
      const r = Math.pow(rng(), 0.72) * 11.0;
      x = 14.5 + Math.cos(a) * r;
      z = -3.0 + Math.sin(a) * r;
    } else if (attempt < 620) {
      const wpIdx = Math.floor(rng() * (TRAIL_WAYPOINTS_COUNT_SAFE(15)));
      const a = rng() * Math.PI * 2;
      const r = lerp(1.5, 24.0, Math.sqrt(rng()));
      x = Math.cos(a) * r + (wpIdx % 2 === 0 ? 2.0 : -1.0);
      z = Math.sin(a) * r;
    } else {
      const g = CANOPY_OPENINGS[Math.floor(rng() * CANOPY_OPENINGS.length)];
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * g.r * 1.1;
      x = g.x + Math.cos(a) * r;
      z = g.z + Math.sin(a) * r;
    }

    const h = getTerrainHeight(x, z);
    if (h < WATER_Y + 0.18) continue;
    if (getTrailDistance(x, z) < 0.92) continue;
    if (tooCloseToVista(x, z, 1.35)) continue;
    const ny = getTerrainNormal(x, z)[1];
    if (ny < 0.75) continue;

    wildflowers.push({
      x,
      y: h - 0.03,
      z,
      scale: lerp(0.50, 1.05, rng()),
      rotY: rng() * Math.PI * 2,
      tint: lerp(0.84, 1.08, rng()),
      phase: rng() * Math.PI * 2,
    });
  }

  // 6C. Forest Sedge & Woodland Grass Clumps (~860) — framing brook banks & meadow glades lushly!
  for (let attempt = 0; attempt < 2800 && grasses.length < 860; attempt++) {
    let x, z;
    if (attempt < 520) {
      z = lerp(-18.5, 24.0, rng());
      const side = rng() < 0.5 ? -1 : 1;
      x = streamCenterX(z) + side * (streamHalfWidth(z) + lerp(-0.1, 2.4, rng()));
    } else if (attempt < 820) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * 12.0;
      x = 14.5 + Math.cos(a) * r;
      z = -3.0 + Math.sin(a) * r;
    } else {
      const a = rng() * Math.PI * 2;
      const r = lerp(2.0, 34.0, Math.sqrt(rng()));
      x = Math.cos(a) * r;
      z = Math.sin(a) * r;
    }

    const h = getTerrainHeight(x, z);
    if (h < WATER_Y + 0.02) continue;
    if (getTrailDistance(x, z) < 0.85) continue;
    if (tooCloseToVista(x, z, 1.2)) continue;
    const ny = getTerrainNormal(x, z)[1];
    if (ny < 0.72) continue;

    grasses.push({
      x,
      y: h - 0.04,
      z,
      scale: lerp(0.58, 1.28, rng()),
      rotY: rng() * Math.PI * 2,
      tint: lerp(0.76, 1.08, rng()),
      phase: rng() * Math.PI * 2,
    });
  }

  // 6C-2. Mid-Story Woodland Shrubs & Young Hemlocks (~185) filling forest horizon depth cleanly!
  const shrubs = [];
  for (let attempt = 0; attempt < 900 && shrubs.length < 185; attempt++) {
    const a = rng() * Math.PI * 2;
    const r = lerp(13.0, 42.5, Math.pow(rng(), 0.78));
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = getTerrainHeight(x, z);
    if (h < WATER_Y + 0.45) continue;
    if (getTrailDistance(x, z) < 2.6 || tooCloseToVista(x, z, 4.2)) continue;
    if (getCanopyOpenness(x, z) > 0.55) continue;
    shrubs.push({
      x,
      y: h - 0.12,
      z,
      scale: lerp(0.85, 1.85, rng()),
      rotY: rng() * Math.PI * 2,
      kind: rng() < 0.55 ? 'broadleaf' : 'conifer',
      tint: lerp(0.72, 1.02, rng()),
    });
  }

  // 6D. Sculpted 3D Mushrooms & Bracket Fungi (strictly dry ground or exact log spine — ZERO floating!)
  function addMushroomCluster(cx, cy, cz, kind, count, spread = 0.45) {
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.pow(rng(), 0.7) * spread;
      const mx = cx + Math.cos(a) * d;
      const mz = cz + Math.sin(a) * d;
      const my = cy !== null ? cy : getTerrainHeight(mx, mz);
      if (my < WATER_Y + 0.25) continue; // Never spawn floating over creek water!
      mushrooms.push({
        kind,
        x: mx,
        y: my,
        z: mz,
        scale: lerp(0.65, 1.38, rng()),
        rotY: rng() * Math.PI * 2,
        tiltX: (rng() - 0.5) * 0.22,
        tiltZ: (rng() - 0.5) * 0.22,
      });
    }
  }

  for (const log of logs) {
    if (!log.hasMushrooms) continue;
    const logRng = seededRng(log.seed);
    const bend = (logRng() - 0.5) * 0.45; // Exact match to appendLogToBuilder bend!
    const dx = log.end[0] - log.start[0];
    const dy = log.end[1] - log.start[1];
    const dz = log.end[2] - log.start[2];
    const len = Math.hypot(dx, dz) || 1;
    const pxN = -dz / len;
    const pzN = dx / len;

    for (let i = 0; i < 4; i++) {
      const t = lerp(0.20, 0.80, (i + rng() * 0.3) / 4);
      const arch = Math.sin(t * Math.PI);
      const lx = log.start[0] + dx * t + pxN * bend * arch;
      const ly = log.start[1] + dy * t + arch * 0.14;
      const lz = log.start[2] + dz * t + pzN * bend * arch;
      const rad = lerp(log.radiusStart, log.radiusEnd, t);
      const side = i % 2 === 0 ? 1 : -1;
      for (let tier = 0; tier < 3; tier++) {
        mushrooms.push({
          kind: 'bracket',
          x: lx + pxN * side * (rad * 0.78),
          y: ly + (tier - 1) * 0.07 + rad * 0.18,
          z: lz + pzN * side * (rad * 0.78),
          scale: lerp(0.78, 1.25, rng()),
          rotY: Math.atan2(pxN * side, pzN * side) + (rng() - 0.5) * 0.3,
          tiltX: 0,
          tiltZ: 0,
        });
      }
    }
    const midX = (log.start[0] + log.end[0]) * 0.5;
    const midZ = (log.start[2] + log.end[2]) * 0.5;
    addMushroomCluster(midX + 0.65, null, midZ + 0.75, 'chanterelle', 7, 0.75);
    addMushroomCluster(midX - 0.75, null, midZ - 0.55, 'amanita', 6, 0.7);
  }

  for (let i = 0; i < 30; i++) {
    const t = trees[i % Math.min(trees.length, 38)];
    if (!t || Math.hypot(t.x, t.z) > 28) continue;
    const a = rng() * Math.PI * 2;
    const dist = t.radius + lerp(0.25, 0.95, rng());
    const cx = t.x + Math.cos(a) * dist;
    const cz = t.z + Math.sin(a) * dist;
    const h = getTerrainHeight(cx, cz);
    if (h < WATER_Y + 0.28) continue;
    const kind = i % 3 === 0 ? 'amanita' : 'chanterelle';
    addMushroomCluster(cx, null, cz, kind, Math.floor(lerp(3, 6, rng())), 0.55);

    if (t.species !== 'birch' && i % 2 === 0) {
      const ba = rng() * Math.PI * 2;
      for (let tier = 0; tier < 3; tier++) {
        mushrooms.push({
          kind: 'bracket',
          x: t.x + Math.cos(ba) * (t.radius * 0.85),
          y: t.y + 0.75 + tier * 0.13 + rng() * 0.3,
          z: t.z + Math.sin(ba) * (t.radius * 0.85),
          scale: lerp(0.75, 1.25, rng()),
          rotY: Math.atan2(Math.cos(ba), Math.sin(ba)),
          tiltX: 0,
          tiltZ: 0,
        });
      }
    }
  }

  // Hanging moss is now anchored strictly to real generated branch coordinates in forestScene.js!
  // =========================================================================
  // 7. LIVING FAUNA PATTERNS (Butterflies, Dragonflies, Canopy Birds, Pool Trout)
  // =========================================================================
  const butterflies = [];
  const gladeCenters = [
    [14.5, -3.0, 6.5],
    [3.5, 11.0, 5.0],
    [-3.5, 3.5, 4.5],
    [-11.0, 5.5, 4.0],
    [5.5, -13.5, 5.0],
  ];
  for (let i = 0; i < 32; i++) {
    const gc = gladeCenters[i % gladeCenters.length];
    const cx = gc[0] + (rng() - 0.5) * gc[2];
    const cz = gc[1] + (rng() - 0.5) * gc[2];
    const cy = Math.max(getTerrainHeight(cx, cz), WATER_Y) + lerp(0.65, 2.35, rng());
    butterflies.push({
      cx, cy, cz,
      rx: lerp(1.2, 3.4, rng()),
      rz: lerp(1.2, 3.4, rng()),
      speed: lerp(0.38, 0.78, rng()) * (rng() < 0.5 ? 1 : -1),
      phase: rng() * Math.PI * 2,
      flapSpeed: lerp(9.5, 14.5, rng()),
      scale: lerp(0.08, 0.135, rng()),
      hueShift: rng(),
    });
  }

  const dragonflies = [];
  for (let i = 0; i < 14; i++) {
    const z = lerp(-15.5, 12.0, rng());
    const cx = streamCenterX(z) + (rng() - 0.5) * streamHalfWidth(z) * 1.1;
    dragonflies.push({
      cx,
      cy: WATER_Y + lerp(0.28, 0.95, rng()),
      cz: z,
      rx: lerp(0.9, 2.4, rng()),
      rz: lerp(1.0, 2.8, rng()),
      speed: lerp(0.75, 1.45, rng()),
      phase: rng() * Math.PI * 2,
    });
  }

  const trout = [];
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const r = lerp(0.8, 3.8, rng());
    trout.push({
      cx: -10.2 + Math.cos(a) * r,
      cy: WATER_Y - lerp(0.28, 0.68, rng()),
      cz: -10.4 + Math.sin(a) * r,
      rx: lerp(0.8, 2.2, rng()),
      rz: lerp(0.7, 2.0, rng()),
      speed: lerp(0.22, 0.45, rng()) * (rng() < 0.5 ? 1 : -1),
      phase: rng() * Math.PI * 2,
      scale: lerp(0.18, 0.34, rng()),
    });
  }

  const birds = [];
  for (let i = 0; i < 10; i++) {
    birds.push({
      cx: (rng() - 0.5) * 20,
      cy: lerp(12.5, 22.0, rng()),
      cz: (rng() - 0.5) * 20,
      rx: lerp(9.0, 22.0, rng()),
      rz: lerp(9.0, 22.0, rng()),
      speed: lerp(0.18, 0.34, rng()) * (rng() < 0.5 ? 1 : -1),
      phase: rng() * Math.PI * 2,
      scale: lerp(0.22, 0.34, rng()),
    });
  }

  return {
    trees,
    logs,
    boulders,
    steppingStones,
    ferns,
    wildflowers,
    grasses,
    shrubs,
    mushrooms,
    hangingMoss,
    colliders,
    butterflies,
    dragonflies,
    trout,
    birds,
  };
}

function TRAIL_WAYPOINTS_COUNT_SAFE(n) {
  return n;
}
