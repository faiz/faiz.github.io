// Piscine des Ormes — Photorealistic 1930s Abandoned French Municipal Bathhouse (Round 3 Polish)
// Shared by WebGL2 Runtime & Custom C++20 SAH-BVH 1024x1024 UV2 HDR Global Illumination Baker!
//
// Round 3 Upgrades addressing every Opus 5.5 Round 2 critique:
// - Sealed barrel vault eaves (vaultRoofY flush below EAVE_Y + sealed cabin spandrel fascia & W.C. roof): ZERO sky slits!
// - Raised standing obsidian rainwater pool (WATER_Y = -1.16) flooding left/mid basin next to golden-striped dry East tiles!
// - Neutralized natural Afterlight lighting palette (warm-cream golden sun + cool cerulean sky fill + sheer sheer god-rays!)
// - Foreground duffel bag + hose + rubble moved squarely into Window #5 sunbeam + weathered poolside wooden benches along East deck!
// - Balcony camera reframed down inner corridor showing railing + compact cloth + mural upper-left + big floor sun patch + warm brown oak cabins!
// - Squatter room: sunlit front/right faces of grimy ORB+blue/red tagged teal-plinth pillar, smooth photographic striped mattress PBR,
//   sunlit bottom-center open cardboard box, flat chrome OMZ graffiti, and shaded dim exterior beyond W.C. doorway & right jamb!

import {
  ArchMeshBuilder,
  mulberry32,
  clamp,
  lerp,
  resolveArchCollisions,
  packWorldLightmapUVs,
} from './archBuilders.js';
import {
  addCurvedPoolLadder,
  addLifeguardTower,
  addDivingPlatform,
  addForegroundDuffelAndDebris,
  addOrnateBalconyRailing,
  addDrapedBalconyCloth,
  addLouveredCabinDoor,
  addBuntingAndPendantLamps,
  addSquatterRoomClutter,
  addPoolBasinDebris,
  addBalconyFloorDebris,
} from './piscineProps.js';

export const PISCINE_VISTAS = [
  {
    id: 'pool_main',
    name: 'Vaulted Pool Hall',
    subtitle: 'Blazing arched windows, parallel god-rays, dark mirror rainwater puddles & Dolphin mural',
    pos: [4.25, 16.95],
    startY: 0.0,
    eyeH: 1.92,
    lookAt: [-2.10, 0.72, -7.8],
  },
  {
    id: 'balcony_cabins',
    name: 'Upper Cabin Gallery',
    subtitle: 'Wrought-iron balustrade shadows, draped cloth, Dolphin mural & ajar oak louvered doors',
    pos: [8.80, -1.65],
    startY: 3.85,
    eyeH: 1.50,
    lookAt: [6.85, 4.32, -19.0],
  },
  {
    id: 'squatter_room',
    name: 'Squatter Side Room',
    subtitle: 'Shadowed rusted ORB pillar, flat chrome OMZ graffiti, Euro-pallet mattress & littered floor',
    pos: [-6.05, 20.38],
    startY: 0.0,
    eyeH: 1.66,
    lookAt: [-6.32, 0.56, 25.60],
  },
  {
    id: 'pool_floor',
    name: 'Empty Basin Floor',
    subtitle: 'Down inside the wet tiled pool beside black rainwater mirrors & diagonal window shafts',
    pos: [1.8, 7.6],
    startY: -1.42,
    eyeH: 1.52,
    lookAt: [-5.8, 3.6, -6.5],
  },
  {
    id: 'diving_mural',
    name: 'Diving Tower & Mural',
    subtitle: 'Beneath the cantilevered 1930s Art Deco diving platform looking back down the vaulted hall',
    pos: [-4.2, -14.8],
    startY: 0.0,
    eyeH: 1.58,
    lookAt: [2.0, 3.0, 8.5],
  },
];

// Sloped sunken pool floor Y(z): shallow South end (-1.28m) to deep North end (-2.38m)
export function getPiscinePoolFloorY(z) {
  const t = clamp((12.5 - z) / 24.5, 0, 1);
  const drop = t < 0.55 ? t * 0.52 : 0.286 + Math.pow((t - 0.55) / 0.45, 1.25) * 0.814;
  return -1.28 - drop;
}

// Sealed Barrel Vault Roof Height Y(x): meets X = +-10.5 strictly BELOW EAVE_Y (8.45m) -> ZERO eave sky slits!
function vaultRoofY(x) {
  const u = clamp(x / 10.55, -1, 1);
  return 8.35 + 3.80 * Math.sqrt(Math.max(0, 1.0 - u * u));
}

// Lower chord of riveted bowstring steel roof truss Y(x)
function trussLowerY(x) {
  const u = clamp(x / 10.5, -1, 1);
  return 8.15 + 1.95 * (1.0 - u * u);
}

// Rotate newly emitted vertices (positions + normals) by 180 degrees around (cx, cz) in XZ
function rotateBuilder180XZ(mb, startV, cx, cz) {
  for (let v = startV; v < mb.vCount; v++) {
    const i = v * 3;
    mb.positions[i] = 2 * cx - mb.positions[i];
    mb.positions[i + 2] = 2 * cz - mb.positions[i + 2];
    mb.normals[i] = -mb.normals[i];
    mb.normals[i + 2] = -mb.normals[i + 2];
  }
}

// 3D rectangular structural beam between arbitrary p0 and p1
function addStructBeam(mb, p0, p1, thickW, thickH, col, uvScale = 0.65) {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
  const len = Math.hypot(dx, dy, dz);
  if (len < 1e-4) return;
  const ax = dx / len, ay = dy / len, az = dz / len;
  const ref = Math.abs(ay) < 0.92 ? [0, 1, 0] : [1, 0, 0];
  let rx = ref[1] * az - ref[2] * ay;
  let ry = ref[2] * ax - ref[0] * az;
  let rz = ref[0] * ay - ref[1] * ax;
  const rl = Math.hypot(rx, ry, rz) || 1;
  rx /= rl; ry /= rl; rz /= rl;
  const ux = ay * rz - az * ry;
  const uy = az * rx - ax * rz;
  const uz = ax * ry - ay * rx;

  const hw = thickW * 0.5, hh = thickH * 0.5;
  const pt = (p, sx, sy) => [
    p[0] + rx * (sx * hw) + ux * (sy * hh),
    p[1] + ry * (sx * hw) + uy * (sy * hh),
    p[2] + rz * (sx * hw) + uz * (sy * hh),
  ];
  const a00 = pt(p0, -1, -1), a10 = pt(p0, 1, -1), a11 = pt(p0, 1, 1), a01 = pt(p0, -1, 1);
  const b00 = pt(p1, -1, -1), b10 = pt(p1, 1, -1), b11 = pt(p1, 1, 1), b01 = pt(p1, -1, 1);

  mb.addQuadPts(a10, a11, b11, b10, col, uvScale, false, false);
  mb.addQuadPts(a01, a00, b00, b01, col, uvScale, false, false);
  mb.addQuadPts(a11, a01, b01, b11, col, uvScale, false, false);
  mb.addQuadPts(a00, a10, b10, b00, col, uvScale, false, false);
  mb.addQuadPts(b00, b10, b11, b01, col, uvScale, false, false);
  mb.addQuadPts(a10, a00, a01, a11, col, uvScale, false, false);
}

// Weathered 1930s French bathhouse wooden slat bench with cast-iron legs (for right-side East pool deck!)
function addPoolsideBench(wood, iron, cx, baseY, cz, rotY = 0) {
  const prevW = wood.lightmapEnabled;
  const prevI = iron.lightmapEnabled;
  wood.setLightmap(false);
  iron.setLightmap(false);
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY];
  const wCol = [0.88, 0.76, 0.62]; // Compensated for textured wood
  const iCol = [0.022, 0.020, 0.020];
  // 3 cast-iron leg frames
  for (const lx of [-0.82, 0.0, 0.82]) {
    iron.addBox(...toW(lx, 0.22, -0.18), 0.045, 0.44, 0.055, iCol, 1.0, rotY);
    iron.addBox(...toW(lx, 0.22, 0.18), 0.045, 0.44, 0.055, iCol, 1.0, rotY);
    iron.addBox(...toW(lx, 0.42, 0), 0.045, 0.045, 0.44, iCol, 1.0, rotY);
  }
  // 4 weathered oak seat slats
  for (let s = 0; s < 4; s++) {
    const lz = lerp(-0.17, 0.17, s / 3);
    wood.addBox(...toW(0, 0.455, lz), 1.92, 0.032, 0.082, wCol, 0.75, rotY);
  }
  wood.setLightmap(prevW);
  iron.setLightmap(prevI);
}

// Soaring Round-Arched Beaux-Arts Industrial Window with Jet-Black Radial Sunburst Fanlight Mullions
function addBeauxArtsArchedWindow(iron, wx, zCenter, sillY, springY, winW, seed) {
  const rng = mulberry32(seed);
  const rArch = winW * 0.5;
  const barCol = [0.016, 0.015, 0.015];
  const rustBar = [0.036, 0.019, 0.012];

  const prevIronLM = iron.lightmapEnabled;
  iron.setLightmap(false);

  const rectH = springY - sillY;
  iron.addBox(wx, sillY + rectH * 0.5, zCenter - rArch + 0.035, 0.09, rectH, 0.075, barCol, 1.0);
  iron.addBox(wx, sillY + rectH * 0.5, zCenter + rArch - 0.035, 0.09, rectH, 0.075, barCol, 1.0);
  iron.addBox(wx, sillY + 0.035, zCenter, 0.10, 0.07, winW, rustBar, 1.0);
  iron.addBox(wx, springY, zCenter, 0.11, 0.088, winW, barCol, 1.0);

  const cols = 6;
  const rows = 5;
  for (let c = 1; c < cols; c++) {
    const lz = zCenter - rArch + (c / cols) * winW;
    const isHeavy = c === 2 || c === 4;
    iron.addBox(wx, sillY + rectH * 0.5, lz, isHeavy ? 0.070 : 0.044, rectH, isHeavy ? 0.050 : 0.032, barCol, 1.0);
  }
  for (let r = 1; r < rows; r++) {
    const ly = sillY + (r / rows) * rectH;
    if (rng() < 0.12) {
      const stub = winW * 0.42;
      const side = rng() < 0.5 ? -1 : 1;
      iron.addBox(wx, ly, zCenter + side * (rArch - stub * 0.5), 0.044, 0.032, stub, rustBar, 1.0);
    } else {
      iron.addBox(wx, ly, zCenter, 0.044, 0.032, winW, barCol, 1.0);
    }
  }

  const archSegs = 14;
  const rInner = rArch * 0.42;
  for (let i = 0; i < archSegs; i++) {
    const a0 = (i / archSegs) * Math.PI;
    const a1 = ((i + 1) / archSegs) * Math.PI;
    addStructBeam(
      iron,
      [wx, springY + Math.sin(a0) * rArch, zCenter + Math.cos(a0) * rArch],
      [wx, springY + Math.sin(a1) * rArch, zCenter + Math.cos(a1) * rArch],
      0.088, 0.068, barCol
    );
    addStructBeam(
      iron,
      [wx, springY + Math.sin(a0) * rInner, zCenter + Math.cos(a0) * rInner],
      [wx, springY + Math.sin(a1) * rInner, zCenter + Math.cos(a1) * rInner],
      0.048, 0.034, barCol
    );
  }
  const spokes = 10;
  for (let s = 1; s < spokes; s++) {
    const a = (s / spokes) * Math.PI;
    const pHub = [wx, springY + Math.sin(a) * (rInner * 0.22), zCenter + Math.cos(a) * (rInner * 0.22)];
    const pRim = [wx, springY + Math.sin(a) * rArch, zCenter + Math.cos(a) * rArch];
    addStructBeam(iron, pHub, pRim, 0.046, 0.032, s % 3 === 0 ? rustBar : barCol);
  }
  for (let i = 0; i < 6; i++) {
    const a0 = (i / 6) * Math.PI, a1 = ((i + 1) / 6) * Math.PI;
    addStructBeam(
      iron,
      [wx, springY + Math.sin(a0) * 0.24, zCenter + Math.cos(a0) * 0.24],
      [wx, springY + Math.sin(a1) * 0.24, zCenter + Math.cos(a1) * 0.24],
      0.048, 0.036, barCol
    );
  }

  iron.setLightmap(prevIronLM);
}

// Riveted Arched Steel Bowstring Roof Truss spanning X = -10.5 .. +10.5
function addBowstringRoofTruss(iron, z) {
  const prevLM = iron.lightmapEnabled;
  iron.setLightmap(false);
  const colMain = [0.018, 0.017, 0.016];
  const colRust = [0.038, 0.020, 0.013];
  const segs = 12;

  for (let i = 0; i < segs; i++) {
    const x0 = lerp(-10.45, 10.45, i / segs);
    const x1 = lerp(-10.45, 10.45, (i + 1) / segs);
    const u0 = [x0, vaultRoofY(x0) - 0.14, z];
    const u1 = [x1, vaultRoofY(x1) - 0.14, z];
    const l0 = [x0, trussLowerY(x0), z];
    const l1 = [x1, trussLowerY(x1), z];

    addStructBeam(iron, u0, u1, 0.16, 0.14, colMain);
    addStructBeam(iron, l0, l1, 0.14, 0.12, colMain);

    if (i > 0) {
      addStructBeam(iron, l0, u0, 0.075, 0.075, i % 3 === 0 ? colRust : colMain);
    }
    if (i > 0 && i < segs - 1) {
      addStructBeam(iron, l0, u1, 0.062, 0.058, colMain);
      addStructBeam(iron, u0, l1, 0.062, 0.058, i % 2 === 0 ? colRust : colMain);
    }
  }
  for (const sx of [-1, 1]) {
    iron.addBox(sx * 10.18, 7.92, z, 0.56, 0.72, 0.24, colRust, 1.0);
  }
  iron.setLightmap(prevLM);
}

function addIvyCurtain(mb, cx, topY, cz, width, dropH, rotY, col = [0.54, 0.64, 0.44]) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const hw = width * 0.5;
  const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, topY + ly, cz - lx * sY + lz * cY];
  const segs = 3;
  for (let s = 0; s < segs; s++) {
    const v0 = s / segs, v1 = (s + 1) / segs;
    const sway0 = Math.sin(v0 * 2.5) * 0.07;
    const sway1 = Math.sin(v1 * 2.5) * 0.07;
    const y0 = -v0 * dropH, y1 = -v1 * dropH;
    mb.addQuadUV(
      p(-hw, y1, sway1),
      p(hw, y1, sway1),
      p(hw, y0, sway0),
      p(-hw, y0, sway0),
      0.04, 1.0 - v1, 0.96, 1.0 - v0,
      col
    );
  }
}

function addExteriorTreeCard(mb, cx, baseY, cz, width, height, rotY, col = [1.28, 1.20, 0.92]) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const hw = width * 0.5;
  const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY];
  mb.addQuadUV(
    p(-hw, 0, 0),
    p(hw, 0, 0),
    p(hw, height, 0),
    p(-hw, height, 0),
    0.02, 0.02, 0.98, 0.98,
    col
  );
}

// Standing Obsidian Rainwater Puddle Mask inside the Sloped Empty Pool Basin (WATER_Y = -1.16)
// High-res 76x112 smooth organic dark mirror pools winding around silt mounds & damp turquoise tiles!
function buildPiscineWaterGeometry(poolX0, poolX1, poolZ0, poolZ1, waterY) {
  const positions = [];
  const depths = [];
  const flows = [];
  const indices = [];

  const nx = 76;
  const nz = 112;
  // Organic standing puddle basins (cx, cz, rx, rz, depthBoost) leaving dry sunlit East tile strips (NO smooth oval mound discs!)
  const puddlePools = [
    [-2.5,  6.4, 4.7, 5.4, 0.30], // Broad uncluttered foreground left-center obsidian mirror puddle!
    [-1.1,  0.8, 4.3, 4.6, 0.30], // Mid-basin mirror pool
    [-1.4, -5.6, 4.8, 5.4, 0.34], // Deep-end dark mirror basin
    [ 2.0, -1.8, 2.2, 3.0, 0.22], // East-side lobe puddle
    [-3.7,  9.6, 3.0, 2.5, 0.25], // South-West corner puddle
  ];

  for (let iz = 0; iz <= nz; iz++) {
    const vz = iz / nz;
    const z = lerp(poolZ0 + 0.08, poolZ1 - 0.08, vz);
    const floorY = getPiscinePoolFloorY(z);
    for (let ix = 0; ix <= nx; ix++) {
      const vx = ix / nx;
      const x = lerp(poolX0 + 0.08, poolX1 - 0.08, vx);

      // Multi-scale organic puddle shoreline noise (breaks up any elliptical contour!)
      const nWobble = 0.24 * Math.sin(x * 0.85 + z * 0.55)
                    + 0.14 * Math.cos(x * 1.65 - z * 1.25)
                    + 0.08 * Math.sin(x * 3.1 - z * 2.4);
      let poolMask = 0.0;
      for (const [px, pz, rx, rz, boost] of puddlePools) {
        const d = Math.hypot((x - px) / rx, (z - pz) / rz) + nWobble * 0.34;
        const t = clamp(1.0 - d, 0.0, 1.0);
        const s = t * t * (3.0 - 2.0 * t);
        poolMask = Math.max(poolMask, s * boost);
      }

      const siltH = 0.03 * Math.sin(x * 0.65 + z * 0.34) + 0.02 * Math.cos(x * 1.20 - z * 0.78);
      const rawDepth = Math.max(0.0, waterY - (floorY + siltH));
      const depth = clamp(Math.min(rawDepth * 0.62, poolMask * 1.38), 0.0, 0.34);

      positions.push(x, waterY, z);
      depths.push(depth);
      flows.push(0, 0);
    }
  }

  const stride = nx + 1;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      if (depths[a] <= 0.001 && depths[b] <= 0.001 && depths[c] <= 0.001 && depths[d] <= 0.001) continue;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    depths: new Float32Array(depths),
    flows: new Float32Array(flows),
    indices: new Uint32Array(indices),
  };
}

export function buildPiscineWorldData(atlasRes = 1024) {
  const poolTile = new ArchMeshBuilder(true);
  const deck = new ArchMeshBuilder(true);
  const plaster = new ArchMeshBuilder(true);
  const wood = new ArchMeshBuilder(true);
  const tealTile = new ArchMeshBuilder(true);
  const mud = new ArchMeshBuilder(true);
  const mural = new ArchMeshBuilder(true);
  const squatterWall = new ArchMeshBuilder(true);
  const orbPillar = new ArchMeshBuilder(true); // Dark rusted & red-stained concrete ORB pillar PBR!

  const mattress = new ArchMeshBuilder(false); // Photographic vintage striped ticking mattress PBR!
  const iron = new ArchMeshBuilder(false);
  const chrome = new ArchMeshBuilder(false);
  const rust = new ArchMeshBuilder(false);      // Corroded flaking ochre-rust steel/brass PBR!
  const cloth = new ArchMeshBuilder(false);
  const cardboard = new ArchMeshBuilder(false); // Weathered corrugated French shipping cardboard PBR!
  const clutter = new ArchMeshBuilder(false);
  const glass = new ArchMeshBuilder(false);
  const emissive = new ArchMeshBuilder(false);
  const trees = new ArchMeshBuilder(false);
  const ivy = new ArchMeshBuilder(false);
  const signs = new ArchMeshBuilder(false);
  const graffiti = new ArchMeshBuilder(false);

  const boxColliders = [];
  const cylColliders = [];
  const addBoxCol = (x0, x1, z0, z1, minY = -3, maxY = 14) => {
    boxColliders.push({
      x0: Math.min(x0, x1),
      x1: Math.max(x0, x1),
      z0: Math.min(z0, z1),
      z1: Math.max(z0, z1),
      minY,
      maxY,
    });
  };

  // Core Architectural Constants
  const HALL_X0 = -10.5;
  const HALL_X1 = 10.5;
  const HALL_Z0 = -19.0;
  const HALL_Z1 = 19.0;
  const BALC_X = 7.35;
  const BALC_Y = 3.85;
  const EAVE_Y = 8.45;

  const POOL_X0 = -6.2;
  const POOL_X1 = 4.8;
  const POOL_Z0 = -12.0;
  const POOL_Z1 = 12.5;
  const WATER_Y = -1.16; // Floods left-to-center basin into unmistakable dark mirror puddles!

  // Connected Ground-Floor South-West Squatter Annex
  const SQ_X0 = -9.8;
  const SQ_X1 = -2.0;
  const SQ_Z0 = 19.4;
  const SQ_Z1 = 25.6;
  const SQ_CEIL = 3.72;
  const SQ_CX = -6.0;
  const SQ_CZ = 23.0;

  const rng = mulberry32(193607);

  // =========================================================================
  // 1. MAIN BATHHOUSE DECK SURROUNDING THE SUNKEN SWIMMING POOL
  // =========================================================================
  const deckCol = [0.60, 0.58, 0.54]; // Natural stone-concrete tone (NOT sepia-yellow!)
  deck.addBox(-8.35, -0.15, 0, 4.3, 0.30, 38.0, deckCol, 0.44);
  deck.addBox(7.65, -0.15, 0, 5.7, 0.30, 38.0, deckCol, 0.44);
  deck.addBox(-0.7, -0.15, -15.5, 11.0, 0.30, 7.0, deckCol, 0.44);
  deck.addBox(-0.7, -0.15, 15.75, 11.0, 0.30, 6.5, deckCol, 0.44);

  const copingCol = [0.68, 0.67, 0.64];
  const curbW = 0.56, curbH = 0.07;
  deck.addBox(-0.7, curbH * 0.5, POOL_Z1 + curbW * 0.5, 12.12, curbH, curbW, copingCol, 0.72);
  deck.addBox(-0.7, curbH * 0.5, POOL_Z0 - curbW * 0.5, 12.12, curbH, curbW, copingCol, 0.72);
  deck.addBox(POOL_X0 - curbW * 0.5, curbH * 0.5, 0.25, curbW, curbH, 24.5, copingCol, 0.72);
  deck.addBox(POOL_X1 + curbW * 0.5, curbH * 0.5, 0.25, curbW, curbH, 24.5, copingCol, 0.72);

  tealTile.addBox(-0.7, 0.008, POOL_Z1 + curbW + 0.12, 12.3, 0.016, 0.22, [0.26, 0.44, 0.44], 1.1);
  tealTile.addBox(-0.7, 0.008, POOL_Z0 - curbW - 0.12, 12.3, 0.016, 0.22, [0.26, 0.44, 0.44], 1.1);
  tealTile.addBox(POOL_X0 - curbW - 0.12, 0.008, 0.25, 0.22, 0.016, 25.6, [0.26, 0.44, 0.44], 1.1);
  tealTile.addBox(POOL_X1 + curbW + 0.12, 0.008, 0.25, 0.22, 0.016, 25.6, [0.26, 0.44, 0.44], 1.1);

  // =========================================================================
  // 2. SUNKEN SLOPED TILED SWIMMING POOL BASIN (Clean Inward Normals + True Turquoise Tile!)
  // =========================================================================
  const tileCol = [0.56, 0.65, 0.64];
  const wallTileCol = [0.52, 0.62, 0.60];
  const floorSegs = 8;
  for (let i = 0; i < floorSegs; i++) {
    const z0 = lerp(POOL_Z0, POOL_Z1, i / floorSegs);
    const z1 = lerp(POOL_Z0, POOL_Z1, (i + 1) / floorSegs);
    const y0 = getPiscinePoolFloorY(z0);
    const y1 = getPiscinePoolFloorY(z1);

    poolTile.addQuadPts([POOL_X0, y1, z1], [POOL_X1, y1, z1], [POOL_X1, y0, z0], [POOL_X0, y0, z0], tileCol, 0.52);
    poolTile.addQuadPts([POOL_X0, y0, z0], [POOL_X0, y1, z1], [POOL_X0, 0.0, z1], [POOL_X0, 0.0, z0], wallTileCol, 0.55, true);
    poolTile.addQuadPts([POOL_X1, y1, z1], [POOL_X1, y0, z0], [POOL_X1, 0.0, z0], [POOL_X1, 0.0, z1], wallTileCol, 0.55, true);
  }
  const yNorth = getPiscinePoolFloorY(POOL_Z0);
  const ySouth = getPiscinePoolFloorY(POOL_Z1);
  poolTile.addQuadPts([POOL_X0, yNorth, POOL_Z0], [POOL_X1, yNorth, POOL_Z0], [POOL_X1, 0.0, POOL_Z0], [POOL_X0, 0.0, POOL_Z0], wallTileCol, 0.55);
  poolTile.addQuadPts([POOL_X1, ySouth, POOL_Z1], [POOL_X0, ySouth, POOL_Z1], [POOL_X0, 0.0, POOL_Z1], [POOL_X1, 0.0, POOL_Z1], wallTileCol, 0.55);

  tealTile.setLightmap(false);
  for (const laneX of [-4.1, -1.9, 0.3, 2.5]) {
    for (let i = 0; i < floorSegs; i++) {
      const z0 = lerp(POOL_Z0 + 1.6, POOL_Z1 - 1.6, i / floorSegs);
      const z1 = lerp(POOL_Z0 + 1.6, POOL_Z1 - 1.6, (i + 1) / floorSegs);
      const y0 = getPiscinePoolFloorY(z0) + 0.012;
      const y1 = getPiscinePoolFloorY(z1) + 0.012;
      tealTile.addQuadPts([laneX - 0.11, y1, z1], [laneX + 0.11, y1, z1], [laneX + 0.11, y0, z0], [laneX - 0.11, y0, z0], [0.16, 0.32, 0.34], 0.8, false, false);
    }
  }
  tealTile.addQuadPts([POOL_X0 + 0.014, -0.34, POOL_Z0], [POOL_X0 + 0.014, -0.34, POOL_Z1], [POOL_X0 + 0.014, -0.04, POOL_Z1], [POOL_X0 + 0.014, -0.04, POOL_Z0], [0.24, 0.44, 0.44], 0.9, true, false);
  tealTile.addQuadPts([POOL_X1 - 0.014, -0.34, POOL_Z1], [POOL_X1 - 0.014, -0.34, POOL_Z0], [POOL_X1 - 0.014, -0.04, POOL_Z0], [POOL_X1 - 0.014, -0.04, POOL_Z1], [0.24, 0.44, 0.44], 0.9, true, false);
  tealTile.addQuadPts([POOL_X0, -0.34, POOL_Z0 + 0.014], [POOL_X1, -0.34, POOL_Z0 + 0.014], [POOL_X1, -0.04, POOL_Z0 + 0.014], [POOL_X0, -0.04, POOL_Z0 + 0.014], [0.24, 0.44, 0.44], 0.9, false, false);
  tealTile.addQuadPts([POOL_X1, -0.34, POOL_Z1 - 0.014], [POOL_X0, -0.34, POOL_Z1 - 0.014], [POOL_X0, -0.04, POOL_Z1 - 0.014], [POOL_X1, -0.04, POOL_Z1 - 0.014], [0.24, 0.44, 0.44], 0.9, false, false);
  tealTile.setLightmap(true);

  const stepCount = 5;
  for (let s = 0; s < stepCount; s++) {
    const syTop = lerp(-0.18, ySouth + 0.12, s / (stepCount - 1));
    const sz = POOL_Z1 - 0.22 - s * 0.34;
    const stepH = syTop - ySouth + 0.05;
    if (stepH > 0.04) {
      poolTile.addBox(3.45, ySouth + stepH * 0.5, sz, 2.4, stepH, 0.36, tileCol, 0.75);
    }
  }

  // Low Irregular Fractured Masonry & Broken Tile Rubble Banks (NO smooth elliptical mud domes -> kills dark ellipse disc in v8_05!)
  const rubbleBanks = [
    [-3.6, -4.8, 1.9, 1.7, 101],
    [-4.1, -9.0, 1.8, 1.6, 202],
    [ 2.2,  4.4, 1.6, 1.4, 303],
    [ 1.8, -2.4, 1.7, 1.5, 404],
  ];
  deck.setLightmap(false);
  poolTile.setLightmap(false);
  mud.setLightmap(false);
  for (const [mx, mz, rx, rz, mseed] of rubbleBanks) {
    const mrng = mulberry32(mseed * 31 + 7);
    for (let k = 0; k < 34; k++) {
      const ang = mrng() * Math.PI * 2;
      const rad = Math.pow(mrng(), 0.72) * 0.96;
      const cx = mx + Math.cos(ang) * rx * rad;
      const cz = mz + Math.sin(ang) * rz * rad;
      const heapH = (1.0 - rad * rad) * 0.14;
      const cy = getPiscinePoolFloorY(cz) + heapH * 0.65 - 0.012;
      const sx = 0.10 + mrng() * 0.36;
      const sy = 0.03 + mrng() * 0.11;
      const sz = 0.09 + mrng() * 0.32;
      const ry = mrng() * Math.PI * 2;
      const rxT = (mrng() - 0.5) * 0.62;
      const rzT = (mrng() - 0.5) * 0.62;
      if (k % 3 === 0) {
        poolTile.addBox(cx, cy + sy * 0.3, cz, sx * 0.85, sy * 0.38, sz * 0.85, [0.30, 0.42, 0.42], 1.1, ry, rxT, rzT);
      } else if (k % 4 === 0) {
        mud.addBox(cx, cy + sy * 0.32, cz, sx * 1.15, sy * 0.55, sz * 1.10, [0.22, 0.21, 0.19], 1.0, ry, rxT * 0.4, rzT * 0.4);
      } else {
        const g = 0.22 + mrng() * 0.22;
        deck.addBox(cx, cy + sy * 0.36, cz, sx, sy, sz, [g, g * 0.97, g * 0.94], 0.95, ry, rxT, rzT);
      }
    }
  }
  deck.setLightmap(true);
  poolTile.setLightmap(true);
  mud.setLightmap(true);

  // =========================================================================
  // 3. WEST WALL: SIX SOARING NARROW BEAUX-ARTS ARCHED WINDOWS + WIDE 2.30m PIERS (6 SEPARATED GOD RAYS!)
  // =========================================================================
  const plasterCol = [0.46, 0.45, 0.43];
  const darkPlaster = [0.34, 0.35, 0.35];
  const winCenters = [-13.75, -8.25, -2.75, 2.75, 8.25, 13.75];
  const winBaySpan = 5.5;
  const winW = 3.20;       // Narrowed from 4.15 -> 3.20: widens stone piers to 2.30m for 6 distinct parallel god rays!
  const sillY = 1.18;
  const springY = 5.85;
  const archRise = winW * 0.5;

  // Overlap lower wall + recessed weathered window sill down to Y=1.00 -> ZERO 1px white horizontal sill streak!
  plaster.addBox(HALL_X0 - 0.32, (sillY + 0.08) * 0.5, 0, 0.72, sillY + 0.08, 38.4, darkPlaster, 0.42);
  tealTile.addBox(HALL_X0 + 0.02, 0.56, 0, 0.08, 1.12, 38.0, [0.30, 0.48, 0.48], 0.72);
  deck.addBox(HALL_X0 - 0.22, 1.16, 0, 0.78, 0.32, 38.4, [0.30, 0.30, 0.29], 0.55);

  plaster.addBox(HALL_X0 - 0.32, (EAVE_Y + 0.6) * 0.5, -17.75, 0.66, EAVE_Y + 0.6, 2.5, plasterCol, 0.38);
  plaster.addBox(HALL_X0 - 0.32, (EAVE_Y + 0.6) * 0.5, 17.75, 0.66, EAVE_Y + 0.6, 2.5, plasterCol, 0.38);

  for (let i = 0; i < winCenters.length; i++) {
    const zc = winCenters[i];
    plaster.addArchWall(
      HALL_X0 - 0.32,
      sillY,
      zc,
      winBaySpan,
      EAVE_Y + 0.35 - sillY,
      0.66,
      winW,
      springY - sillY,
      archRise,
      Math.PI * 0.5,
      plasterCol,
      0.38,
      false,
      14
    );
    addBeauxArtsArchedWindow(iron, HALL_X0 - 0.24, zc, sillY + 0.08, springY, winW - 0.06, 5100 + i * 73);
    if (i < winCenters.length - 1) {
      const pierZ = zc + winBaySpan * 0.5;
      plaster.addBox(HALL_X0 + 0.14, 4.75, pierZ, 0.34, 7.1, 0.88, [0.44, 0.43, 0.41], 0.48);
      deck.addBox(HALL_X0 + 0.18, 8.22, pierZ, 0.44, 0.34, 1.06, [0.48, 0.47, 0.44], 0.6);
    }
    // Dark silhouetted hanging ivy curtains framing arched windows (ref5_pool_main.png!)
    if (i === 1 || i === 2 || i === 3 || i === 4) {
      addIvyCurtain(ivy, HALL_X0 + 0.16, springY + 1.45, zc - 1.42, 0.72, 2.8 + (i % 2) * 0.85, Math.PI * 0.5 + 0.12, [0.18, 0.24, 0.15]);
    }
  }
  plaster.addBox(HALL_X0 - 0.05, EAVE_Y + 0.10, 0, 1.05, 0.65, 38.4, [0.42, 0.41, 0.39], 0.45);
  addBoxCol(HALL_X0 - 0.9, HALL_X0 + 0.12, HALL_Z0, HALL_Z1);

  mud.setLightmap(false);
  mud.addBox(-28.0, -0.35, 0, 34.0, 0.30, 62.0, [0.16, 0.19, 0.14], 0.22);
  mud.setLightmap(true);
  // Layered exterior elm canopy visible with delicate sunlit leaf detail behind black mullions (NOT clipped flat white! B4)
  for (let i = 0; i < 6; i++) {
    const tz = lerp(-16.5, 15.5, i / 5) + (rng() - 0.5) * 1.4;
    addExteriorTreeCard(trees, -18.8 - (i % 2) * 2.6, -0.4, tz, 7.4, 9.6 + rng() * 1.4, Math.PI * 0.5 + (rng() - 0.5) * 0.25, [1.14, 1.08, 0.84]);
  }

  // =========================================================================
  // 4. NORTH END WALL (ART DECO DOLPHIN MURAL) & SOUTH END WALL
  // =========================================================================
  const gableSegs = 12;
  for (let i = 0; i < gableSegs; i++) {
    const x0 = lerp(HALL_X0, HALL_X1, i / gableSegs);
    const x1 = lerp(HALL_X0, HALL_X1, (i + 1) / gableSegs);
    const xm = (x0 + x1) * 0.5;
    const h = vaultRoofY(xm) + 0.25;

    if (xm > -1.7 && xm < 0.9) {
      plaster.addBox(xm, (h + 2.55) * 0.5, HALL_Z0 - 0.32, x1 - x0 + 0.08, h - 2.55, 0.68, plasterCol, 0.36);
      plaster.addBox(xm, 1.32, HALL_Z0 - 1.55, x1 - x0 + 0.08, 2.95, 0.28, [0.08, 0.08, 0.09], 0.4);
    } else {
      plaster.addBox(xm, h * 0.5, HALL_Z0 - 0.32, x1 - x0 + 0.08, h, 0.68, plasterCol, 0.36);
    }

    const inSqPortal = xm > -7.8 && xm < -5.0;
    const southClerestory = Math.abs(xm) < 4.5;
    if (inSqPortal) {
      plaster.addBox(xm, (h + 2.75) * 0.5, HALL_Z1 + 0.32, x1 - x0 + 0.04, h - 2.75, 0.66, darkPlaster, 0.36);
    } else if (southClerestory) {
      plaster.addBox(xm, 3.2, HALL_Z1 + 0.32, x1 - x0 + 0.04, 6.4, 0.66, darkPlaster, 0.36);
      if (h > 9.1) {
        plaster.addBox(xm, (h + 9.1) * 0.5, HALL_Z1 + 0.32, x1 - x0 + 0.04, h - 9.1, 0.66, darkPlaster, 0.36);
      }
    } else {
      plaster.addBox(xm, h * 0.5, HALL_Z1 + 0.32, x1 - x0 + 0.04, h, 0.66, darkPlaster, 0.36);
    }
  }
  // Fully seal North doorway dark alcove ceiling & sides (kills horizontal 1px light leak under mural!)
  plaster.addBox(-0.4, 2.72, HALL_Z0 - 0.92, 3.2, 0.32, 1.85, [0.08, 0.08, 0.09], 0.4);
  plaster.addBox(-1.9, 1.35, HALL_Z0 - 0.92, 0.32, 2.90, 1.85, [0.08, 0.08, 0.09], 0.4);
  plaster.addBox(1.1, 1.35, HALL_Z0 - 0.92, 0.32, 2.90, 1.85, [0.08, 0.08, 0.09], 0.4);
  iron.addWindowMullionGrid(0, 6.4, HALL_Z1 + 0.15, 9.0, 2.7, 0.048, 7, 3, 0, [0.018, 0.017, 0.016], 777);

  tealTile.addBox(-5.8, 0.58, HALL_Z0 + 0.03, 8.6, 1.16, 0.06, [0.34, 0.52, 0.50], 0.72);
  tealTile.addBox(5.6, 0.58, HALL_Z0 + 0.03, 9.4, 1.16, 0.06, [0.34, 0.52, 0.50], 0.72);
  tealTile.addBox(2.8, 0.58, HALL_Z1 - 0.03, 15.2, 1.16, 0.06, [0.34, 0.52, 0.50], 0.72);

  // HERO ART DECO DOLPHIN & SUNBURST MURAL ON NORTH END WALL (Legible dusty warm peach-terracotta 1930s fresco!)
  const mX0 = -6.25, mX1 = 5.55, mY0 = 3.85, mY1 = 10.15, mZ = HALL_Z0 + 0.06;
  mural.addQuadUV(
    [mX0, mY0, mZ],
    [mX1, mY0, mZ],
    [mX1, mY1, mZ],
    [mX0, mY1, mZ],
    0.01, 0.01, 0.99, 0.99,
    [0.92, 0.88, 0.82]
  );
  deck.addBox((mX0 + mX1) * 0.5, mY0 - 0.09, mZ + 0.04, mX1 - mX0 + 0.36, 0.18, 0.14, [0.46, 0.44, 0.40], 0.6);
  deck.addBox((mX0 + mX1) * 0.5, mY1 + 0.09, mZ + 0.04, mX1 - mX0 + 0.36, 0.18, 0.14, [0.46, 0.44, 0.40], 0.6);
  deck.addBox(mX0 - 0.09, (mY0 + mY1) * 0.5, mZ + 0.04, 0.18, mY1 - mY0, 0.14, [0.46, 0.44, 0.40], 0.6);
  deck.addBox(mX1 + 0.09, (mY0 + mY1) * 0.5, mZ + 0.04, 0.18, mY1 - mY0, 0.14, [0.46, 0.44, 0.40], 0.6);

  // French 1930s Enamel Signage Plaques
  signs.addQuadUV([2.4, 2.05, HALL_Z0 + 0.07], [3.55, 2.05, HALL_Z0 + 0.07], [3.55, 2.95, HALL_Z0 + 0.07], [2.4, 2.95, HALL_Z0 + 0.07], 0.01, 0.01, 0.49, 0.49, [0.68, 0.68, 0.66]);
  signs.addQuadUV([1.2, 2.3, HALL_Z1 - 0.07], [-0.4, 2.3, HALL_Z1 - 0.07], [-0.4, 3.6, HALL_Z1 - 0.07], [1.2, 3.6, HALL_Z1 - 0.07], 0.01, 0.51, 0.49, 0.99, [0.74, 0.74, 0.72]);
  signs.addQuadUV([BALC_X + 0.6, BALC_Y + 2.1, HALL_Z1 - 0.07], [BALC_X + 1.8, BALC_Y + 2.1, HALL_Z1 - 0.07], [BALC_X + 1.8, BALC_Y + 3.1, HALL_Z1 - 0.07], [BALC_X + 0.6, BALC_Y + 3.1, HALL_Z1 - 0.07], 0.51, 0.01, 0.99, 0.49, [0.72, 0.72, 0.70], true);

  addBoxCol(HALL_X0, HALL_X1, HALL_Z0 - 0.8, HALL_Z0 + 0.15);
  addBoxCol(HALL_X0, -7.85, HALL_Z1 - 0.15, HALL_Z1 + 0.65);
  addBoxCol(-4.95, HALL_X1, HALL_Z1 - 0.15, HALL_Z1 + 0.65);

  // =========================================================================
  // 5. 93% SOLID SEALED DARK BARREL-VAULT TIMBER ROOF + 7 BOWSTRING TRUSSES + RAGGED COLLAPSED SKYLIGHTS
  // =========================================================================
  const trussZs = [-16.5, -11.0, -5.5, 0.0, 5.5, 11.0, 16.5];
  for (const tz of trussZs) {
    addBowstringRoofTruss(iron, tz);
  }

  // With golden sun [-0.86, 0.36, -0.36]:
  // '0_1','0_2' (sealed North of -13.4 -> dark steel ribs top-left of ref3!) + '1_1','1_2' flood the
  // ENTIRE balcony foreground/mid floor (X=7.4..10.1, Z=-5.4..-1.4) + white cloth sack with blazing sun!
  // '3_0','4_0' sit on the lower West vault slope so diving_mural (v8_05) shows matching broken skylights
  // consistent with pool_floor (v8_04) while keeping the East upper balcony in pool_main moody and dark!
  const breachSet = new Set(['0_1', '0_2', '1_1', '1_2', '3_0', '4_0']);
  const vaultSegs = 12;
  const roofWoodCol = [0.13, 0.14, 0.17]; // Dark cool slate-steel vault tone (kills beige/yellow ceiling wash! B3)
  const roofBayEdges = [-19.2, -16.5, -11.0, -5.5, 0.0, 5.5, 11.0, 16.5, 19.2];

  for (let b = 0; b < roofBayEdges.length - 1; b++) {
    const zb0 = roofBayEdges[b], zb1 = roofBayEdges[b + 1];
    const bayIdx = b - 1;
    for (let s = 0; s < vaultSegs; s++) {
      const x0 = lerp(HALL_X0 - 0.35, HALL_X1 + 0.35, s / vaultSegs);
      const x1 = lerp(HALL_X0 - 0.35, HALL_X1 + 0.35, (s + 1) / vaultSegs);
      const y0 = vaultRoofY(x0);
      const y1 = vaultRoofY(x1);
      const key = `${bayIdx}_${s}`;

      if (breachSet.has(key)) {
        const m0 = (bayIdx === 0) ? 0.56 : (s === 0) ? 0.18 : 0.05;
        const m1 = (bayIdx === 0) ? 0.04 : (bayIdx === 1) ? 0.04 : (s === 0) ? 0.24 : 0.16;
        const zIn0 = lerp(zb0, zb1, m0), zIn1 = lerp(zb0, zb1, 1.0 - m1);
        wood.addQuadPts([x0, y0, zb0], [x1, y1, zb0], [x1, y1, zIn0], [x0, y0, zIn0], roofWoodCol, 0.35, true);
        wood.addQuadPts([x0, y0, zIn1], [x1, y1, zIn1], [x1, y1, zb1], [x0, y0, zb1], roofWoodCol, 0.35, true);

        const brRng = mulberry32(bayIdx * 911 + s * 173 + 42);
        wood.setLightmap(false);
        for (let p = 0; p < 5; p++) {
          const px0 = lerp(x0, x1, p / 5);
          const px1 = lerp(x0, x1, (p + 1) / 5);
          const py0 = vaultRoofY(px0), py1 = vaultRoofY(px1);
          const jag0 = (0.04 + brRng() * 0.24) * (zIn1 - zIn0);
          const jag1 = (0.04 + brRng() * 0.22) * (zIn1 - zIn0);
          wood.addQuadPts([px0, py0, zIn0], [px1, py1, zIn0], [px1, py1, zIn0 + jag0], [px0, py0, zIn0 + jag0 * 0.72], roofWoodCol, 0.45, true);
          wood.addQuadPts([px0, py0, zIn1 - jag1 * 0.75], [px1, py1, zIn1 - jag1], [px1, py1, zIn1], [px0, py0, zIn1], roofWoodCol, 0.45, true);
        }
        wood.setLightmap(true);
        iron.setLightmap(false);
        const mx = lerp(x0, x1, 0.38 + brRng() * 0.26);
        const my = vaultRoofY(mx);
        addStructBeam(iron, [mx, my - 0.03, zIn0], [mx + (brRng() - 0.5) * 0.24, my - 0.05, lerp(zIn0, zIn1, 0.72 + brRng() * 0.28)], 0.052, 0.052, [0.018, 0.018, 0.020]);
        for (let r = 1; r <= 2; r++) {
          const rz = lerp(zIn0, zIn1, r / 3 + (brRng() - 0.5) * 0.08);
          const cutX = lerp(x0, x1, 0.65 + brRng() * 0.35);
          addStructBeam(iron, [x0, y0 - 0.04, rz], [cutX, vaultRoofY(cutX) - 0.06, rz + (brRng() - 0.5) * 0.10], 0.046, 0.046, [0.016, 0.016, 0.018]);
        }
        continue;
      }

      // Subtle per-panel tone breakup so vault ceiling never reads flat/uniformly tiled (B3)
      const pVar = 0.84 + 0.30 * (((b * 7 + s * 13) % 5) / 4);
      const panelCol = [roofWoodCol[0] * pVar, roofWoodCol[1] * pVar, roofWoodCol[2] * pVar];
      wood.addQuadPts([x0, y0, zb0], [x1, y1, zb0], [x1, y1, zb1], [x0, y0, zb1], panelCol, 0.32, true);
      wood.addQuadPts([x0, y0 + 0.18, zb1], [x1, y1 + 0.18, zb1], [x1, y1 + 0.18, zb0], [x0, y0 + 0.18, zb0], [0.11, 0.12, 0.14], 0.35, true);
    }
    // Intermediate transverse ceiling arch ribs breaking up flat vault bays (B3)
    iron.setLightmap(false);
    for (const frac of [0.33, 0.67]) {
      const rz = lerp(zb0, zb1, frac);
      for (let s = 0; s < vaultSegs; s++) {
        const key = `${bayIdx}_${s}`;
        if (breachSet.has(key)) continue;
        const x0 = lerp(HALL_X0, HALL_X1, s / vaultSegs);
        const x1 = lerp(HALL_X0, HALL_X1, (s + 1) / vaultSegs);
        addStructBeam(iron, [x0, vaultRoofY(x0) - 0.08, rz], [x1, vaultRoofY(x1) - 0.08, rz], 0.075, 0.095, [0.016, 0.018, 0.022]);
      }
    }
  }
  iron.setLightmap(false);
  for (const px of [-8.8, -6.2, -3.4, 0.0, 3.4, 6.2, 8.8]) {
    const py = vaultRoofY(px) - 0.12;
    iron.addBox(px, py, 0, 0.11, 0.14, 38.0, [0.016, 0.018, 0.022], 0.6);
  }

  // =========================================================================
  // 6. EAST TWO-STORY GALLERY ARCADE, WALKABLE UPPER BALCONY & WARM OAK LOUVERED CABINS
  // =========================================================================
  const stairZ0 = 13.0, stairZ1 = 18.0;
  deck.addBox(9.95, BALC_Y - 0.14, -3.1, 5.4, 0.30, 32.0, [0.62, 0.59, 0.54], 0.54);
  deck.addBox(7.72, BALC_Y - 0.14, 15.6, 0.75, 0.30, 5.6, [0.62, 0.59, 0.54], 0.54);
  deck.addBox(9.95, BALC_Y - 0.14, 18.4, 5.4, 0.30, 1.2, [0.62, 0.59, 0.54], 0.54);
  plaster.addBox(BALC_X + 0.04, BALC_Y - 0.22, 0, 0.32, 0.44, 38.0, [0.48, 0.45, 0.40], 0.5);

  const stairSteps = 18;
  for (let s = 0; s < stairSteps; s++) {
    const sy = lerp(0.11, BALC_Y - 0.10, s / (stairSteps - 1));
    const sz = lerp(stairZ0, stairZ1, s / (stairSteps - 1));
    deck.addBox(9.2, sy - 0.10, sz, 2.1, 0.22, 0.34, [0.54, 0.52, 0.48], 0.6);
  }
  plaster.addBox(8.12, BALC_Y * 0.45, 15.5, 0.16, BALC_Y * 0.9, 5.2, darkPlaster, 0.5);
  addStructBeam(iron, [8.14, 0.95, stairZ0], [8.14, BALC_Y + 0.98, stairZ1], 0.055, 0.055, [0.020, 0.018, 0.016]);

  // East Arcade Molded Square Columns (Glazed teal-tile shafts + warm ochre stepped capitals!)
  const colZs = [-16.5, -11.0, -5.5, 0.0, 5.5, 11.0, 16.5];
  for (let i = 0; i < colZs.length; i++) {
    const cz = colZs[i];
    tealTile.addBox(BALC_X, 0.68, cz, 0.56, 1.36, 0.56, [0.36, 0.56, 0.54], 0.80);
    deck.addBox(BALC_X, 1.40, cz, 0.62, 0.09, 0.62, [0.46, 0.44, 0.40], 0.75);
    plaster.addBox(BALC_X, 2.52, cz, 0.48, 2.16, 0.48, plasterCol, 0.55);
    deck.addBox(BALC_X, 3.68, cz, 0.64, 0.22, 0.64, [0.56, 0.50, 0.40], 0.75);

    deck.addBox(BALC_X, BALC_Y + 0.14, cz, 0.58, 0.28, 0.58, [0.56, 0.48, 0.38], 0.75);
    tealTile.addBox(BALC_X, BALC_Y + 1.56, cz, 0.48, 2.56, 0.48, [0.38, 0.58, 0.55], 0.78);
    for (const dx of [-0.24, 0.24]) {
      for (const dz of [-0.24, 0.24]) {
        iron.addBox(BALC_X + dx, BALC_Y + 1.56, cz + dz, 0.045, 2.56, 0.045, [0.016, 0.018, 0.017], 1.0);
      }
    }
    deck.addBox(BALC_X, BALC_Y + 2.92, cz, 0.56, 0.16, 0.56, [0.70, 0.56, 0.38], 0.75);
    deck.addBox(BALC_X, BALC_Y + 3.12, cz, 0.68, 0.24, 0.68, [0.78, 0.62, 0.42], 0.75);
    plaster.addBox(BALC_X, BALC_Y + 4.10, cz, 0.50, 1.85, 0.50, plasterCol, 0.5);

    addBoxCol(BALC_X - 0.32, BALC_X + 0.32, cz - 0.32, cz + 0.32, 0.0, 9.0);

    if (i < colZs.length - 1) {
      const midZ = (cz + colZs[i + 1]) * 0.5;
      plaster.addArchWall(
        BALC_X,
        BALC_Y + 2.25,
        midZ,
        5.5,
        EAVE_Y + 1.05 - (BALC_Y + 2.25),
        0.44,
        4.95,
        0.82,
        1.15,
        Math.PI * 0.5,
        plasterCol,
        0.42,
        false,
        10
      );
    }
  }

  // Ornate Cast-Iron Scrollwork & Diamond Balustrade
  for (let i = 0; i < colZs.length - 1; i++) {
    addOrnateBalconyRailing(iron, BALC_X, colZs[i] + 0.28, BALC_X, colZs[i + 1] - 0.28, BALC_Y, 1.04);
  }
  addBoxCol(BALC_X - 0.25, BALC_X + 0.22, HALL_Z0, HALL_Z1, BALC_Y - 0.1, BALC_Y + 2.0);

  // Hero Tattered Dark Burnt-Umber Draped Burlap Cloth over Balcony Railing (Z = -2.65 opens railing sun window for floor & sack!)
  addDrapedBalconyCloth(cloth, BALC_X, BALC_Y + 1.04, -2.65, 1.15, 0.86, 0.74, Math.PI * 0.5);
  addDrapedBalconyCloth(cloth, BALC_X, BALC_Y + 1.04, 7.85, 1.20, 0.80, 0.68, Math.PI * 0.5);

  // SEALED East Outer Wall, Cabin Spandrel Wall & Continuous Roof Over Upper Cabins (overlapping 10cm -> ZERO light-leak specks!)
  plaster.addBox(12.35, BALC_Y + 2.90, 0, 0.56, 6.45, 38.8, darkPlaster, 0.45);
  plaster.addBox(10.35, BALC_Y + 3.85, 0, 0.46, 2.65, 38.6, [0.40, 0.37, 0.33], 0.48);
  wood.addBox(10.0, EAVE_Y + 0.12, 0, 5.6, 0.34, 38.8, roofWoodCol, 0.45);
  // Sealed dark interior floor & upper cornice backing behind cabin fronts (kills every floor/door seam pinhole!)
  deck.addBox(11.35, BALC_Y - 0.12, -2.0, 2.6, 0.28, 30.0, [0.22, 0.20, 0.18], 0.6);
  wood.addBox(10.22, BALC_Y + 2.52, -2.2, 0.26, 0.68, 27.2, [0.55, 0.50, 0.44], 0.95);

  // ROW OF 9 WARM AGED OAK CHANGING CABINS ON UPPER BALCONY (1:1 ref3 right door layering!)
  const cabinFrontX = 10.18;
  const cabinPitch = 2.65;
  const cabinStartZ = -14.2;
  const cabinWoodWarm = [0.84, 0.80, 0.74];
  const cabinOpenAngles = [
    Math.PI * 0.5 + 0.18,
    Math.PI * 0.5 + 0.92,
    Math.PI * 0.5 + 0.08,
    Math.PI * 0.5 + 1.38, // Cabin 3 (cz = -6.25): HERO AJAR Z-BRACE DOOR swung ~80 deg outward facing camera (x=58..77% ref3)!
    Math.PI * 0.5 + 1.32, // Cabin 4 (cz = -3.60): unhinged open dark doorway right behind foreground leaning shutter!
    Math.PI * 0.5 + 0.42,
    Math.PI * 0.5 + 0.68,
    Math.PI * 0.5 + 1.32,
    Math.PI * 0.5 + 1.04,
  ];

  wood.addBox(cabinFrontX, BALC_Y + 2.38, -2.2, 0.18, 0.58, 26.8, cabinWoodWarm, 0.95);
  // Clean continuous molded oak fascia trim (removed repeating dark rectangular notches from v8_02! B3)
  wood.addBox(cabinFrontX - 0.07, BALC_Y + 2.11, -2.2, 0.08, 0.10, 26.8, [0.64, 0.59, 0.52], 0.95);

  for (let c = 0; c < 9; c++) {
    const cz = cabinStartZ + c * cabinPitch;
    const zPart = cz - cabinPitch * 0.5;
    // Extend walls 6cm into floor & cornice so ZERO light leaks under/around doors!
    wood.addBox(11.18, BALC_Y + 1.32, zPart, 2.15, 2.74, 0.12, cabinWoodWarm, 0.95);
    wood.addBox(cabinFrontX, BALC_Y + 1.08, cz - 0.88, 0.16, 2.28, 0.92, cabinWoodWarm, 0.95);
    wood.addBox(cabinFrontX, BALC_Y + 1.08, cz + 0.88, 0.16, 2.28, 0.92, cabinWoodWarm, 0.95);
    // Sealed wooden threshold strip flush under doorway
    wood.addBox(cabinFrontX + 0.02, BALC_Y - 0.01, cz, 0.18, 0.04, 1.0, [0.46, 0.42, 0.36], 0.95);
    wood.addBox(11.65, BALC_Y + 0.46, cz, 0.42, 0.06, 1.5, [0.68, 0.64, 0.58], 0.95);

    const hingeZ = cz + 0.43;
    // Skip Cabin 4's normal door so Cabin 4 is the dark open doorway directly behind the foreground leaning shutter!
    if (c !== 4) {
      addLouveredCabinDoor(wood, iron, cabinFrontX - 0.04, BALC_Y, hingeZ, 0.86, 2.08, cabinOpenAngles[c]);
    }
  }
  wood.addBox(11.18, BALC_Y + 1.32, cabinStartZ + 8.5 * cabinPitch, 2.15, 2.74, 0.12, cabinWoodWarm, 0.95);
  addBoxCol(cabinFrontX - 0.06, 12.6, HALL_Z0, 12.4, BALC_Y - 0.1, BALC_Y + 3.0);

  // Foreground-Right Detached Slatted Louver Shutter FULLY IN FRAME (x=75..100%) leaning ~17 deg inward against right jamb (ref3!)
  addLouveredCabinDoor(wood, iron, 9.85, BALC_Y, -3.15, 0.88, 2.08, Math.PI * 0.5 + 0.38, 0.30);

  // Leaning weathered oak plank against hero teal column at Z = -5.5 (matching ref3!)
  wood.setLightmap(false);
  addStructBeam(wood, [BALC_X + 0.82, BALC_Y + 0.01, -5.85], [BALC_X + 0.24, BALC_Y + 2.86, -5.66], 0.20, 0.055, [0.84, 0.78, 0.70]);
  wood.setLightmap(true);

  // Sculpted Balcony Floor Debris (hero sunlit white crumpled sack/plaster lump at X=9.45, Z=-4.15!)
  addBalconyFloorDebris(wood, cloth, clutter, deck, BALC_X + 0.35, cabinFrontX - 0.35, -11.0, 9.5, BALC_Y, 3901);

  // Extra Dangling Coiled Black Wire Loop Right in Upper-Left of balcony_cabins View (Z = -6.8, framing Dolphin mural!)
  iron.setLightmap(false);
  const wLoopX = 5.45, wLoopY = 8.45, wLoopZ = -6.8;
  for (let k = 0; k < 28; k++) {
    const a0 = (k / 28) * Math.PI * 2 * 1.9;
    const a1 = ((k + 1) / 28) * Math.PI * 2 * 1.9;
    const p0 = [wLoopX + Math.cos(a0) * 0.44, wLoopY - 0.55 + Math.sin(a0) * 0.58, wLoopZ + (k / 28 - 0.5) * 0.18];
    const p1 = [wLoopX + Math.cos(a1) * 0.44, wLoopY - 0.55 + Math.sin(a1) * 0.58, wLoopZ + ((k + 1) / 28 - 0.5) * 0.18];
    addStructBeam(iron, p0, p1, 0.020, 0.020, [0.012, 0.012, 0.014]);
  }
  addStructBeam(iron, [wLoopX + 0.35, wLoopY - 0.72, wLoopZ + 0.08], [wLoopX + 0.52, wLoopY - 1.95, wLoopZ + 0.12], 0.018, 0.018, [0.012, 0.012, 0.014]);

  // Ground-Floor East Arcade Wall, Louvered Changing Cubicle Doors & Sunlit Poolside Wooden Benches!
  plaster.addBox(HALL_X1 + 0.24, BALC_Y * 0.5, 0, 0.48, BALC_Y, 38.0, darkPlaster, 0.38);
  for (let g = 0; g < 8; g++) {
    const gz = -15.5 + g * 3.1;
    addLouveredCabinDoor(wood, iron, HALL_X1 - 0.04, 0.0, gz + 0.42, 0.84, 2.04, Math.PI * 0.5 + (g % 2 === 0 ? 0.22 : 0.65));
  }
  // Poolside weathered wooden slat benches along the right-side East sunlit pool deck (ref5 right-side detail!)
  for (const bz of [-8.2, -1.6, 5.2, 10.6]) {
    addPoolsideBench(wood, iron, 6.28, 0.0, bz, Math.PI * 0.5);
  }
  addBoxCol(HALL_X1 - 0.05, HALL_X1 + 0.50, HALL_Z0, HALL_Z1, 0.0, BALC_Y - 0.1);

  // =========================================================================
  // 7. CONNECTED SOUTH-WEST SQUATTER SIDE ROOM (ref4_squatter_room.png!)
  // =========================================================================
  deck.addBox((SQ_X0 + SQ_X1) * 0.5, -0.15, (SQ_Z0 + SQ_Z1) * 0.5, SQ_X1 - SQ_X0 + 0.6, 0.30, SQ_Z1 - SQ_Z0 + 0.8, [0.56, 0.54, 0.50], 0.58);

  // SOLID squatter ceiling EXCEPT ONE isolated oval roof breach (X = -9.75..-7.35, Z = 23.80..24.60):
  // - Front ceiling (Z = 19.2..23.80) is 100% SOLID -> puts ORB pillar front face in DEEP MOODY SHADOW (ref4)!
  // - Single clean oval breach projects ONE uninterrupted horizontal golden sun cloud across upper O-M-Z!
  // - Solid South ceiling & West wall south of Z=24.62 kill the diagonal sun slash across the W.C. sign!
  const sqCeilCol = [0.22, 0.23, 0.25];
  plaster.addBox(-5.9, SQ_CEIL + 0.14, 21.50, 8.8, 0.28, 4.65, sqCeilCol, 0.45);  // Full-width Front ceiling (Z = 19.18..23.82)
  plaster.addBox(-4.60, SQ_CEIL + 0.14, 24.20, 5.5, 0.28, 1.05, sqCeilCol, 0.45); // East solid ceiling beside OMZ breach (X = -7.35..-1.85)
  plaster.addBox(-5.9, SQ_CEIL + 0.14, 25.75, 8.8, 0.28, 2.30, sqCeilCol, 0.45);  // Full-width South ceiling (Z = 24.60..26.90 -> dark top wall!)

  // Soft irregular plaster chamfer chunks rounding the 4 corners of the single OMZ oval breach!
  const goboCol = [0.20, 0.20, 0.21];
  plaster.addBox(-9.68, SQ_CEIL + 0.14, 23.84, 0.44, 0.24, 0.30, goboCol, 0.55, 0.48);
  plaster.addBox(-7.42, SQ_CEIL + 0.14, 23.85, 0.48, 0.24, 0.32, goboCol, 0.55, -0.46);
  plaster.addBox(-9.66, SQ_CEIL + 0.14, 24.56, 0.46, 0.24, 0.30, goboCol, 0.55, -0.50);
  plaster.addBox(-7.40, SQ_CEIL + 0.14, 24.55, 0.46, 0.24, 0.32, goboCol, 0.55, 0.44);

  iron.setLightmap(false);
  iron.addBox(-5.9, SQ_CEIL - 0.10, SQ_Z1 - 0.32, 7.2, 0.045, 0.045, [0.015, 0.015, 0.016], 1.0);
  for (let k = 0; k < 16; k++) {
    const t0 = k / 16, t1 = (k + 1) / 16;
    const p0 = [lerp(-6.8, -5.8, t0), SQ_CEIL - 0.10 - Math.sin(t0 * Math.PI) * 1.12, SQ_Z1 - 0.38];
    const p1 = [lerp(-6.8, -5.8, t1), SQ_CEIL - 0.10 - Math.sin(t1 * Math.PI) * 1.12, SQ_Z1 - 0.38];
    addStructBeam(iron, p0, p1, 0.016, 0.016, [0.010, 0.010, 0.012]);
  }

  // BACK SOUTH WALL OF SQUATTER ROOM (Z = 25.6, facing -Z)
  plaster.addBox(-2.15, SQ_CEIL * 0.5, SQ_Z1 + 0.18, 0.42, SQ_CEIL, 0.36, darkPlaster, 0.45);
  plaster.addBox(-2.98, 3.10, SQ_Z1 + 0.18, 1.35, 1.28, 0.36, darkPlaster, 0.45);
  const darkAlcoveCol = [0.04, 0.04, 0.05];
  plaster.addBox(-2.98, 1.35, SQ_Z1 + 1.85, 2.0, 2.85, 0.32, darkAlcoveCol, 0.5);
  plaster.addBox(-2.98, 2.68, SQ_Z1 + 0.96, 2.0, 0.30, 2.05, darkAlcoveCol, 0.5);
  deck.addBox(-2.98, -0.15, SQ_Z1 + 0.96, 2.0, 0.30, 2.05, darkAlcoveCol, 0.5);
  plaster.addBox(-2.12, 1.35, SQ_Z1 + 0.96, 0.30, 2.85, 2.05, darkAlcoveCol, 0.5);
  plaster.addBox(-3.84, 1.35, SQ_Z1 + 0.96, 0.30, 2.85, 2.05, darkAlcoveCol, 0.5);
  iron.addBox(-2.34, 1.22, SQ_Z1, 0.08, 2.46, 0.14, [0.018, 0.018, 0.018], 1.0);
  iron.addBox(-3.62, 1.22, SQ_Z1, 0.08, 2.46, 0.14, [0.018, 0.018, 0.018], 1.0);
  iron.addBox(-2.98, 2.46, SQ_Z1, 1.34, 0.08, 0.14, [0.018, 0.018, 0.018], 1.0);

  // HERO OMZ FLAT-PAINTED CHROME/SILVER THROW-UP GRAFFITI BACK WALL
  plaster.addBox(-5.95, SQ_CEIL * 0.5, SQ_Z1 + 0.20, 4.65, SQ_CEIL, 0.34, darkPlaster, 0.45);
  squatterWall.addQuadUV(
    [-3.65, 0.0, SQ_Z1 - 0.01],
    [-8.25, 0.0, SQ_Z1 - 0.01],
    [-8.25, SQ_CEIL - 0.04, SQ_Z1 - 0.01],
    [-3.65, SQ_CEIL - 0.04, SQ_Z1 - 0.01],
    0.01, 0.01, 0.99, 0.99,
    [0.54, 0.53, 0.52]
  );

  // Right (-X) 'W.C.' Doorway -> DARK MOODY ENCLOSED RESTROOM WITH DIM COOL-DAYLIGHT DISTANT WINDOW (cuts W.C. light wash! B2)
  plaster.addBox(-8.95, 3.10, SQ_Z1 + 0.18, 1.52, 1.28, 0.36, darkPlaster, 0.45);
  plaster.addBox(-9.65, SQ_CEIL * 0.5, SQ_Z1 + 0.18, 0.36, SQ_CEIL, 0.36, darkPlaster, 0.45);
  iron.addBox(-8.27, 1.22, SQ_Z1, 0.09, 2.46, 0.16, [0.014, 0.020, 0.020], 1.0);
  iron.addBox(-9.43, 1.22, SQ_Z1, 0.09, 2.46, 0.16, [0.014, 0.020, 0.020], 1.0);
  iron.addBox(-8.85, 2.46, SQ_Z1, 1.24, 0.09, 0.16, [0.014, 0.020, 0.020], 1.0);
  signs.addQuadUV([-8.48, 2.66, SQ_Z1 - 0.04], [-9.18, 2.66, SQ_Z1 - 0.04], [-9.18, 3.24, SQ_Z1 - 0.04], [-8.48, 3.24, SQ_Z1 - 0.04], 0.51, 0.51, 0.99, 0.99, [0.68, 0.70, 0.72]);

  const wcDark = [0.10, 0.11, 0.13];
  deck.addBox(-8.85, -0.15, 27.2, 2.9, 0.30, 3.4, wcDark, 0.6);
  plaster.addBox(-8.85, SQ_CEIL + 0.12, 27.2, 2.9, 0.24, 3.4, wcDark, 0.5);
  plaster.addBox(-7.55, SQ_CEIL * 0.5, 27.2, 0.28, SQ_CEIL, 3.4, wcDark, 0.5);
  // Narrow muted W.C. West window (Z = 27.0..28.2, Y = 1.35..2.45) + solid shaded South wall -> cool subtle glimpse, ZERO doorway flood!
  plaster.addBox(-10.15, 0.68, 27.2, 0.28, 1.36, 3.4, wcDark, 0.5);
  plaster.addBox(-10.15, 3.10, 27.2, 0.28, 1.32, 3.4, wcDark, 0.5);
  plaster.addBox(-10.15, SQ_CEIL * 0.5, 26.25, 0.28, SQ_CEIL, 1.50, wcDark, 0.5);
  plaster.addBox(-10.15, SQ_CEIL * 0.5, 28.58, 0.28, SQ_CEIL, 0.76, wcDark, 0.5);
  iron.addWindowMullionGrid(-10.10, 1.35, 27.60, 1.20, 1.10, 0.048, 3, 2, Math.PI * 0.5, [0.014, 0.015, 0.016], 413);
  tealTile.addBox(-8.85, 0.62, 28.8, 2.8, 1.24, 0.24, [0.12, 0.22, 0.24], 0.8);
  plaster.addBox(-8.85, 2.48, 28.8, 2.8, 2.48, 0.24, wcDark, 0.5);

  // East (+X) Solid Wall & West (-X) Wall with Low Broken-Out Window (Y = 0.72..2.52, Z = 19.8..23.2):
  // - Upper West lintel (Y = 2.52..3.72) shades the ORB pillar front face into dramatic shadow while letting blazing sun
  //   pour across the cardboard box, mattress/duvet & bottom-right floor!
  // - Solid full-height West piers at Z = 23.2..23.82 AND Z = 24.60..25.85 completely seal off the W.C. sign light slash,
  //   leaving ONLY the clean oval OMZ notch (Z = 23.82..24.60, Y = 3.05..3.72)!
  plaster.addBox(SQ_X1 + 0.18, SQ_CEIL * 0.5, (SQ_Z0 + SQ_Z1) * 0.5, 0.36, SQ_CEIL, SQ_Z1 - SQ_Z0 + 0.4, [0.36, 0.35, 0.33], 0.42);
  plaster.addBox(SQ_X0 - 0.18, 0.36, (SQ_Z0 + SQ_Z1) * 0.5, 0.36, 0.72, SQ_Z1 - SQ_Z0 + 0.4, darkPlaster, 0.45);
  plaster.addBox(SQ_X0 - 0.18, 3.12, 21.50, 0.36, 1.20, 4.65, darkPlaster, 0.45); // Solid upper lintel above West window (Z=19.18..23.82)
  plaster.addBox(SQ_X0 - 0.18, SQ_CEIL * 0.5, 19.55, 0.36, SQ_CEIL, 0.52, darkPlaster, 0.45); // North jamb (Z=19.29..19.81)
  plaster.addBox(SQ_X0 - 0.18, SQ_CEIL * 0.5, 23.51, 0.36, SQ_CEIL, 0.62, darkPlaster, 0.45); // Full-height pier between window & OMZ notch (Z=23.20..23.82)
  plaster.addBox(SQ_X0 - 0.18, 1.52, 24.21, 0.36, 3.05, 0.80, darkPlaster, 0.45); // Lower wall strictly under OMZ roof breach (Z=23.81..24.61)
  plaster.addBox(SQ_X0 - 0.18, SQ_CEIL * 0.5, 25.24, 0.36, SQ_CEIL, 1.32, darkPlaster, 0.45); // Full-height South pier (Z=24.58..25.90 -> kills W.C. slash!)
  // Broken-out West window outer iron frame (Y = 0.72..2.52, Z = 19.8..23.2)
  iron.addBox(SQ_X0 - 0.05, 0.74, 21.50, 0.06, 0.06, 3.4, [0.015, 0.015, 0.016], 1.0);
  iron.addBox(SQ_X0 - 0.05, 2.52, 21.50, 0.06, 0.06, 3.4, [0.015, 0.015, 0.016], 1.0);
  iron.addBox(SQ_X0 - 0.05, 1.63, 19.82, 0.06, 1.80, 0.06, [0.015, 0.015, 0.016], 1.0);
  iron.addBox(SQ_X0 - 0.05, 1.63, 23.20, 0.06, 1.80, 0.06, [0.015, 0.015, 0.016], 1.0);
  plaster.addBox(-14.8, 0.90, 22.8, 0.4, 1.8, 10.5, [0.16, 0.16, 0.16], 0.38);

  plaster.addBox(-9.1, SQ_CEIL * 0.5, 19.3, 1.6, SQ_CEIL, 0.42, darkPlaster, 0.45);
  plaster.addBox(-3.5, SQ_CEIL * 0.5, 19.3, 3.1, SQ_CEIL, 0.42, darkPlaster, 0.45);

  // HERO DARK RUSTED & RED-STAINED CONCRETE PILLAR (X = -5.06, Z = 22.85 — shadowed front face + dense black/red ORB tags! B2)
  const pilX = -5.06, pilZ = 22.85;
  tealTile.addBox(pilX, 0.44, pilZ, 0.60, 0.88, 0.60, [0.13, 0.21, 0.20], 0.88);      // Dark muted grimy slate-teal plinth (ref4!)
  deck.addBox(pilX, 0.91, pilZ, 0.64, 0.08, 0.64, [0.18, 0.21, 0.20], 0.90);          // Dark stone dado molding
  orbPillar.addBox(pilX, 2.34, pilZ, 0.56, SQ_CEIL - 0.94, 0.56, [0.64, 0.58, 0.52], 0.78); // Rusted/red-stained concrete PBR (legible in moody shadow!)
  // Crisp unstretched black/red ORB + layered lower street tags on camera-facing (-Z) & sunlit (-X) pillar faces!
  graffiti.addQuadUV(
    [pilX + 0.278, 1.98, pilZ - 0.290],
    [pilX - 0.278, 1.98, pilZ - 0.290],
    [pilX - 0.278, 3.08, pilZ - 0.290],
    [pilX + 0.278, 3.08, pilZ - 0.290],
    0.04, 0.08, 0.96, 0.92,
    [0.36, 0.34, 0.32]
  );
  graffiti.addQuadUV(
    [pilX + 0.278, 1.00, pilZ - 0.291],
    [pilX - 0.278, 1.00, pilZ - 0.291],
    [pilX - 0.278, 1.94, pilZ - 0.291],
    [pilX + 0.278, 1.94, pilZ - 0.291],
    0.12, 0.04, 0.88, 0.62,
    [0.44, 0.26, 0.22]
  );
  graffiti.addQuadUV(
    [pilX - 0.290, 1.85, pilZ - 0.278],
    [pilX - 0.290, 1.85, pilZ + 0.278],
    [pilX - 0.290, 3.05, pilZ + 0.278],
    [pilX - 0.290, 3.05, pilZ - 0.278],
    0.04, 0.06, 0.96, 0.94,
    [0.32, 0.30, 0.28]
  );
  addBoxCol(pilX - 0.36, pilX + 0.36, pilZ - 0.36, pilZ + 0.36, 0.0, SQ_CEIL);

  addBoxCol(SQ_X0 - 0.4, SQ_X0 + 0.15, SQ_Z0, SQ_Z1, 0.0, SQ_CEIL);
  addBoxCol(SQ_X1 - 0.15, SQ_X1 + 0.4, SQ_Z0, SQ_Z1, 0.0, SQ_CEIL);
  addBoxCol(SQ_X0, SQ_X1, SQ_Z1 - 0.15, SQ_Z1 + 0.4, 0.0, SQ_CEIL);

  // Full Hyper-Dense Squatter Room Interior Clutter with Photographic Cardboard, Rust/Wok, Mattress & Cloth PBRs!
  const sqSaved = {
    wood: wood.vCount,
    cloth: cloth.vCount,
    iron: iron.vCount,
    clutter: clutter.vCount,
    glass: glass.vCount,
    deck: deck.vCount,
    mattress: mattress.vCount,
    cardboard: cardboard.vCount,
    rust: rust.vCount,
  };
  addSquatterRoomClutter(wood, cloth, iron, clutter, glass, deck, SQ_CX, 0.0, SQ_CZ, mattress, cardboard, rust);
  rotateBuilder180XZ(wood, sqSaved.wood, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(cloth, sqSaved.cloth, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(iron, sqSaved.iron, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(clutter, sqSaved.clutter, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(glass, sqSaved.glass, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(deck, sqSaved.deck, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(mattress, sqSaved.mattress, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(cardboard, sqSaved.cardboard, SQ_CX, SQ_CZ);
  rotateBuilder180XZ(rust, sqSaved.rust, SQ_CX, SQ_CZ);

  // =========================================================================
  // 8. HERO PROPS & MICRO-DEBRIS IN MAIN VAULTED POOL HALL
  // =========================================================================
  // A. Foreground Storytelling Cluster framed cleanly in bottom-left of raised pool_main camera (ref5!)
  addForegroundDuffelAndDebris(cloth, iron, deck, wood, 2.05, 0.0, 14.15, -0.35);

  // B. Three Curved 180-Degree Gooseneck Corroded Rust/Ochre Steel Pool Ladders (textured rust_metal PBR!)
  addCurvedPoolLadder(rust, deck, 2.55, 0.0, POOL_Z1, 1.32, 0, -1);
  addCurvedPoolLadder(rust, deck, POOL_X0, 0.0, 8.6, 1.48, 1, 0);
  addCurvedPoolLadder(rust, deck, POOL_X1, 0.0, 4.8, 1.66, -1, 0);

  // C. Warm Weathered Redwood Lifeguard Tower + Life Ring squarely inside Window #4's golden sunbeam!
  addLifeguardTower(wood, iron, cloth, -7.55, 0.0, 4.65, Math.PI * 0.5 + 0.16);
  addBoxCol(-8.35, -6.80, 3.85, 5.45, 0.0, 3.1);

  // D. Cantilevered 1930s Art Deco Concrete Diving Platform at North Deep End!
  addDivingPlatform(deck, iron, -0.70, 0.0, -13.55, 0.0);
  addBoxCol(-1.65, 0.25, -16.4, -12.6, 0.0, 3.5);

  // E. Weathered Mid-Value Overhead Bunting Pennants, Enamel Dome Pendant Lamps & Dangling Cable Loops!
  addBuntingAndPendantLamps(cloth, iron, emissive, 20.6, 36.0, [8.45, 10.6], trussZs);

  // F. Pool Basin, Coping & Deck Micro-Debris Scatter
  addPoolBasinDebris(deck, mud, wood, iron, POOL_X0, POOL_X1, POOL_Z0, POOL_Z1, getPiscinePoolFloorY, 1936);

  graffiti.addQuadUV([POOL_X1 - 0.02, -1.25, 2.4], [POOL_X1 - 0.02, -1.25, -0.4], [POOL_X1 - 0.02, -0.18, -0.4], [POOL_X1 - 0.02, -0.18, 2.4], 0.04, 0.04, 0.96, 0.96, [0.58, 0.58, 0.56]);

  // =========================================================================
  // 9. STANDING OBSIDIAN RAINWATER PUDDLE GEOMETRY (WATER_Y = -1.16)
  // =========================================================================
  const waterGeo = buildPiscineWaterGeometry(POOL_X0, POOL_X1, POOL_Z0, POOL_Z1, WATER_Y);

  // =========================================================================
  // 10. MULTI-LEVEL WALKABLE NAVIGATION
  // =========================================================================
  const bounds = { minX: -10.1, maxX: 10.2, minZ: -18.5, maxZ: 25.3 };

  function getGroundInfo(x, z, curY = 0) {
    if (x >= 8.15 && x <= 10.35 && z >= stairZ0 - 0.25 && z <= stairZ1 + 0.30) {
      const t = clamp((z - stairZ0) / (stairZ1 - stairZ0), 0, 1);
      return { y: lerp(0.0, BALC_Y, t), surface: 'stone' };
    }
    if (curY > 2.2 && x >= BALC_X - 0.15 && x <= 10.35 && z <= 18.8) {
      return { y: BALC_Y, surface: 'stone' };
    }
    if (z > 19.0) {
      return { y: 0.0, surface: 'gravel' };
    }
    if (x > POOL_X0 + 0.12 && x < POOL_X1 - 0.12 && z > POOL_Z0 + 0.12 && z < POOL_Z1 - 0.12) {
      const py = getPiscinePoolFloorY(z);
      const isWet = py < WATER_Y + 0.04;
      return { y: py, surface: isWet ? 'water' : 'tile' };
    }
    return { y: 0.0, surface: 'stone' };
  }

  function floorGridFn(x, z) {
    return { y: 0.0, nx: 0, ny: 1, nz: 0 };
  }

  const meshes = [
    { key: 'pool_tile', arrays: poolTile.toArrays(), material: 'pool_tile', bakeAlbedo: [0.22, 0.31, 0.31], castShadow: true, isFloor: true },
    { key: 'deck', arrays: deck.toArrays(), material: 'deck', bakeAlbedo: [0.36, 0.35, 0.32], castShadow: true, isFloor: true },
    { key: 'plaster', arrays: plaster.toArrays(), material: 'piscine_plaster', bakeAlbedo: [0.28, 0.28, 0.27], castShadow: true },
    { key: 'wood', arrays: wood.toArrays(), material: 'wood', bakeAlbedo: [0.20, 0.15, 0.11], castShadow: true },
    { key: 'teal_tile', arrays: tealTile.toArrays(), material: 'teal_tile', bakeAlbedo: [0.09, 0.24, 0.25], castShadow: true },
    { key: 'mud', arrays: mud.toArrays(), material: 'mud', bakeAlbedo: [0.10, 0.10, 0.10], castShadow: true },
    { key: 'mural', arrays: mural.toArrays(), material: 'mural', bakeAlbedo: [0.20, 0.20, 0.20], castShadow: true },
    { key: 'squatter_wall', arrays: squatterWall.toArrays(), material: 'squatter_wall', bakeAlbedo: [0.28, 0.28, 0.27], castShadow: true },
    { key: 'orb_pillar', arrays: orbPillar.toArrays(), material: 'orb_pillar', bakeAlbedo: [0.18, 0.15, 0.13], castShadow: true },
    { key: 'mattress', arrays: mattress.toArrays(), material: 'mattress', bakeAlbedo: [0.34, 0.32, 0.28], castShadow: true, lightmap: false },
    { key: 'iron', arrays: iron.toArrays(), material: 'iron', bakeAlbedo: [0.025, 0.025, 0.028], castShadow: true, lightmap: false },
    { key: 'chrome', arrays: chrome.toArrays(), material: 'chrome', bakeAlbedo: [0.30, 0.25, 0.18], castShadow: true, lightmap: false },
    { key: 'rust_metal', arrays: rust.toArrays(), material: 'rust_metal', bakeAlbedo: [0.22, 0.16, 0.10], castShadow: true, lightmap: false },
    { key: 'cloth', arrays: cloth.toArrays(), material: 'cloth', bakeAlbedo: [0.18, 0.14, 0.10], castShadow: true, lightmap: false },
    { key: 'cardboard', arrays: cardboard.toArrays(), material: 'cardboard', bakeAlbedo: [0.28, 0.21, 0.14], castShadow: true, lightmap: false },
    { key: 'clutter', arrays: clutter.toArrays(), material: 'clutter', bakeAlbedo: [0.20, 0.18, 0.15], castShadow: true, lightmap: false },
    { key: 'glass', arrays: glass.toArrays(), material: 'piscine_glass', bakeAlbedo: [0.12, 0.14, 0.15], castShadow: false, lightmap: false },
    { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [0.3, 0.28, 0.26], emissive: true, castShadow: false, lightmap: false },
    { key: 'trees', arrays: trees.toArrays(), material: 'trees', foliageCard: 'card_trees', bakeAlbedo: [0.18, 0.22, 0.12], foliage: true, transmittance: 0.72, castShadow: false, lightmap: false },
    { key: 'ivy', arrays: ivy.toArrays(), material: 'ivy', foliageCard: 'card_ivy', bakeAlbedo: [0.06, 0.14, 0.06], foliage: true, transmittance: 0.50, castShadow: true, lightmap: false },
    { key: 'signs', arrays: signs.toArrays(), decal: true, decalTex: 'signs', decalTransparent: false, roughness: 0.30, lightmap: false },
    { key: 'graffiti', arrays: graffiti.toArrays(), decal: true, decalTex: 'decal_graffiti', decalTransparent: true, opacity: 0.96, roughness: 0.84, lightmap: false },
  ];

  const lmStats = packWorldLightmapUVs(meshes, atlasRes);

  // Unified Fiery Golden-Hour West-Northwest Sun (21.1 deg -> aligns pool ladder, balcony floor sun pool & squatter box!)
  const sunDir = [-0.86, 0.36, -0.36];

  return {
    id: 'piscine',
    worldSize: 64.0,
    waterY: WATER_Y,
    waterGeo,
    vistas: PISCINE_VISTAS,
    meshes,
    lmStats,
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
    bakeEnv: {
      worldSize: 64.0,
      waterY: WATER_Y,
      sunDir,
      sunColor: [34.0, 18.5, 7.2],     // Fiery golden-orange late-afternoon sun!
      skyZenith: [0.16, 0.46, 1.12],   // Rich cool cerulean-slate sky bounce in shadowed vaults, columns & squatter corners!
      skyHorizon: [0.92, 0.76, 0.58],
      skyMie: [1.05, 0.74, 0.38],
      skyScale: 0.38,
      probeMin: [-11.5, -2.6, -19.5],
      probeMax: [12.5, 12.6, 29.2],
      probeDims: [22, 12, 32],
      previewCam: [4.25, 1.92, 16.95],
      previewLook: [-2.10, 0.72, -7.8],
      floorClearance: 0.04,
      sppFloor: 48,
      sppProbe: 64,
      envFlags: 1,
    },
    skyConfig: {
      indoor: true,
      sunDir,
      sunColor: [30.0, 16.8, 6.8],     // High-contrast fiery orange-gold sun against deep cool teal shadows!
      skyZenith: [0.16, 0.46, 1.12],
      skyHorizon: [1.55, 1.38, 1.15],  // Restrained HDR sky so exterior trees & blue-gold gradient hold detail behind mullions (B4)!
      skyMie: [1.35, 1.04, 0.66],
      sunDiscColor: [24.0, 17.0, 9.0],
      skyScale: 0.94,
      fogCool: [0.005, 0.012, 0.024],
      fogWarm: [0.58, 0.38, 0.18],
      fogDensity: 0.00035,
      shadowExtent: 26.0,
      shadowFocusDist: 9.0,
      volumetricColor: [1.22, 0.86, 0.46],
      volumetricIntensity: 0.24,
      ssaoStrength: 1.0,
      contrastBoost: 1.24,
      exposureBase: 0.72,              // Balanced dramatic exposure: crisp blazing sun + legible moody cool-slate shadows!
    },
    floorGridFn,
  };
}
