// Shared procedural 3D geometry builders (zero Three.js/DOM dependency).
// Used identically by Node.js scene exporter (for C++ GI baker) and browser Three.js runtime.

import {
  WORLD_SIZE,
  WORLD_HALF,
  seededRng,
  clamp,
  lerp,
  smoothstep,
  getTerrainHeight,
  getTerrainNormal,
  getTerrainMaterials,
} from './terrainMath.js';

// Helper to append indexed geometry chunks into a growable builder
export class MeshBuilder {
  constructor() {
    this.pos = [];
    this.norm = [];
    this.uv = [];
    this.col = [];
    this.idx = [];
    this.vCount = 0;
  }

  addVertex(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) {
    this.pos.push(x, y, z);
    this.norm.push(nx, ny, nz);
    this.uv.push(u, v);
    this.col.push(r, g, b);
    return this.vCount++;
  }

  addTri(a, b, c) {
    this.idx.push(a, b, c);
  }

  toArrays() {
    return {
      positions: new Float32Array(this.pos),
      normals: new Float32Array(this.norm),
      uvs: new Float32Array(this.uv),
      colors: new Float32Array(this.col),
      indices: new Uint32Array(this.idx),
    };
  }
}

function norm3(x, y, z) {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

// Build orthonormal basis (right, fwd) perpendicular to tangent T
function basisFromTangent(T) {
  const up = Math.abs(T[1]) < 0.92 ? [0, 1, 0] : [1, 0, 0];
  const R = norm3(...cross3(up, T));
  const F = norm3(...cross3(T, R));
  return [R, F];
}

// =========================================================================
// 1. TERRAIN MESH (with exact material blend weights + alternating diagonals)
// =========================================================================
export function buildTerrainGeometry(segments = 216) {
  const vertsPerSide = segments + 1;
  const count = vertsPerSide * vertsPerSide;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const weights = new Float32Array(count * 4); // duff, moss, pebbles, rock
  const wetTrail = new Float32Array(count * 2); // wetness, trail

  for (let iz = 0; iz <= segments; iz++) {
    const vz = iz / segments;
    const z = (vz - 0.5) * WORLD_SIZE;
    for (let ix = 0; ix <= segments; ix++) {
      const vx = ix / segments;
      const x = (vx - 0.5) * WORLD_SIZE;
      const i = iz * vertsPerSide + ix;
      const y = getTerrainHeight(x, z);
      const n = getTerrainNormal(x, z);
      const m = getTerrainMaterials(x, z, y, n[1]);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      normals[i * 3] = n[0];
      normals[i * 3 + 1] = n[1];
      normals[i * 3 + 2] = n[2];

      uvs[i * 2] = vx;
      uvs[i * 2 + 1] = vz;

      weights[i * 4] = m.duff;
      weights[i * 4 + 1] = m.moss;
      weights[i * 4 + 2] = m.pebbles;
      weights[i * 4 + 3] = m.rock;

      wetTrail[i * 2] = m.wetness;
      wetTrail[i * 2 + 1] = m.trail;
    }
  }

  const indices = new Uint32Array(segments * segments * 6);
  let ptr = 0;
  for (let iz = 0; iz < segments; iz++) {
    for (let ix = 0; ix < segments; ix++) {
      const a = iz * vertsPerSide + ix;
      const b = a + 1;
      const c = a + vertsPerSide;
      const d = c + 1;
      if ((ix + iz) % 2 === 0) {
        indices[ptr++] = a; indices[ptr++] = c; indices[ptr++] = b;
        indices[ptr++] = b; indices[ptr++] = c; indices[ptr++] = d;
      } else {
        indices[ptr++] = a; indices[ptr++] = c; indices[ptr++] = d;
        indices[ptr++] = a; indices[ptr++] = d; indices[ptr++] = b;
      }
    }
  }

  return { positions, normals, uvs, weights, wetTrail, indices };
}

// =========================================================================
// 2. TUBE / LIMB SWEEPER WITH FLUTED BUTTRESS ROOTS
// =========================================================================
function addTube(mb, points, radii, radialSegs, opts = {}) {
  const {
    uRepeat = 1,
    vScale = 0.45,
    rootButtress = 0,
    rootCount = 6,
    rootPhase = 0,
    capTop = false,
    capBottom = false,
    colBase = [0.82, 0.80, 0.78],
    colTop = [1.0, 1.0, 1.0],
  } = opts;

  const ringCount = points.length;
  const ringStartIdx = [];
  let vAccum = 0;

  for (let i = 0; i < ringCount; i++) {
    const p = points[i];
    const r0 = radii[i];
    const t = i / Math.max(1, ringCount - 1);

    if (i > 0) {
      const prev = points[i - 1];
      vAccum += Math.hypot(p[0] - prev[0], p[1] - prev[1], p[2] - prev[2]) * vScale;
    }

    let T;
    if (i === 0) {
      T = norm3(points[1][0] - p[0], points[1][1] - p[1], points[1][2] - p[2]);
    } else if (i === ringCount - 1) {
      T = norm3(p[0] - points[i - 1][0], p[1] - points[i - 1][1], p[2] - points[i - 1][2]);
    } else {
      T = norm3(points[i + 1][0] - points[i - 1][0], points[i + 1][1] - points[i - 1][1], points[i + 1][2] - points[i - 1][2]);
    }
    const [R, F] = basisFromTangent(T);

    // Fluted buttress flare near ground (t < 0.22)
    const flare = rootButtress > 0 ? Math.pow(Math.max(0, 1.0 - t / 0.22), 2.1) * rootButtress : 0;

    const ringFirst = mb.vCount;
    ringStartIdx.push(ringFirst);

    const cr = lerp(colBase[0], colTop[0], smoothstep(0, 0.25, t));
    const cg = lerp(colBase[1], colTop[1], smoothstep(0, 0.25, t));
    const cb = lerp(colBase[2], colTop[2], smoothstep(0, 0.25, t));

    for (let j = 0; j <= radialSegs; j++) {
      const uFrac = j / radialSegs;
      const ang = uFrac * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      let flute = 1.0;
      if (flare > 0.001) {
        const lobe = 0.5 + 0.5 * Math.cos(ang * rootCount + rootPhase + Math.sin(ang * 2.0) * 0.6);
        flute = 1.0 + flare * (0.28 + 0.85 * Math.pow(lobe, 1.8));
      }
      const rad = r0 * flute;
      const nx = R[0] * ca + F[0] * sa;
      const ny = R[1] * ca + F[1] * sa;
      const nz = R[2] * ca + F[2] * sa;
      const [nnx, nny, nnz] = norm3(nx, ny, nz);

      // Darken concave grooves between root buttresses for grounded ambient occlusion
      const grooveAO = flare > 0.01 ? lerp(0.68, 1.0, clamp((flute - 1.0) / (flare * 0.9 + 0.01), 0, 1)) : 1.0;

      mb.addVertex(
        p[0] + nx * rad,
        p[1] + ny * rad,
        p[2] + nz * rad,
        nnx, nny, nnz,
        uFrac * uRepeat,
        vAccum,
        cr * grooveAO,
        cg * grooveAO,
        cb * grooveAO
      );
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < ringCount - 1; i++) {
    const a0 = ringStartIdx[i];
    const b0 = ringStartIdx[i + 1];
    for (let j = 0; j < radialSegs; j++) {
      const a = a0 + j;
      const b = a0 + j + 1;
      const c = b0 + j;
      const d = b0 + j + 1;
      mb.addTri(a, b, c);
      mb.addTri(b, d, c);
    }
  }

  if (capTop && ringCount > 1) {
    const tip = points[ringCount - 1];
    const tipIdx = mb.addVertex(tip[0], tip[1], tip[2], 0, 1, 0, 0.5, vAccum + 0.1, colTop[0] * 0.72, colTop[1] * 0.65, colTop[2] * 0.55);
    const lastRing = ringStartIdx[ringCount - 1];
    for (let j = 0; j < radialSegs; j++) {
      mb.addTri(lastRing + j, lastRing + j + 1, tipIdx);
    }
  }
  if (capBottom && ringCount > 1) {
    const basePt = points[0];
    const baseIdx = mb.addVertex(basePt[0], basePt[1], basePt[2], 0, 0.5, 0, 0.5, 0, colBase[0] * 0.65, colBase[1] * 0.58, colBase[2] * 0.48);
    const firstRing = ringStartIdx[0];
    for (let j = 0; j < radialSegs; j++) {
      mb.addTri(firstRing + j + 1, firstRing + j, baseIdx);
    }
  }
}

// Add a gently curved 2x2 botanical foliage card (8 triangles — volumetric silhouette, never stiff flat quad!)
function addCurvedFoliageCard(mb, origin, dir, side, width, height, droop, cup, shadeColor) {
  const D = norm3(dir[0], dir[1], dir[2]);
  let S = norm3(side[0], side[1], side[2]);
  const U = norm3(...cross3(S, D));
  S = norm3(...cross3(D, U));

  const segU = 2;
  const segV = 2;
  const start = mb.vCount;

  for (let iv = 0; iv <= segV; iv++) {
    const vf = iv / segV; // 0 = base stem, 1 = outer leaf tip
    for (let iu = 0; iu <= segU; iu++) {
      const uf = iu / segU; // 0..1 across width
      const sOff = (uf - 0.5) * width;
      const cupOff = -(uf - 0.5) * (uf - 0.5) * 4.0 * cup;
      const droopOff = -vf * vf * droop;
      const fwd = vf * height;

      const px = origin[0] + D[0] * fwd + S[0] * sOff + U[0] * (cupOff + droopOff);
      const py = origin[1] + D[1] * fwd + S[1] * sOff + U[1] * (cupOff + droopOff) - vf * vf * droop * 0.25;
      const pz = origin[2] + D[2] * fwd + S[2] * sOff + U[2] * (cupOff + droopOff);

      // Soft outward/upward spherical-biased foliage normal so crowns shade smoothly in 3D!
      const [nx, ny, nz] = norm3(
        U[0] * 0.72 + D[0] * 0.35 + S[0] * (uf - 0.5) * 0.4,
        U[1] * 0.72 + 0.42 + D[1] * 0.2,
        U[2] * 0.72 + D[2] * 0.35 + S[2] * (uf - 0.5) * 0.4
      );

      // Subtle inner-to-tip chlorophyll brightness gradient
      const tipBoost = lerp(0.84, 1.08, vf);
      mb.addVertex(
        px, py, pz,
        nx, ny, nz,
        uf, vf,
        shadeColor[0] * tipBoost,
        shadeColor[1] * tipBoost,
        shadeColor[2] * tipBoost
      );
    }
  }

  const stride = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = start + iv * stride + iu;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      mb.addTri(a, b, c);
      mb.addTri(b, d, c);
    }
  }
}

// =========================================================================
// 3. MULTI-SPECIES ANCIENT TREE GENERATOR (Fir, Oak, Birch, Vine Maple)
// =========================================================================
export function appendTreeToBuilders(tree, barkMB, foliageMB, detailLevel = 1, branchAnchors = null) {
  const rng = seededRng(tree.seed);
  const { species, x, y, z, height, radius, leanX, leanZ, crownDensity } = tree;
  const isHero = tree.hero;

  const trunkSegs = detailLevel > 0 ? (isHero ? 12 : 8) : 6;
  const radialSegs = detailLevel > 0 ? (isHero ? 12 : 8) : 6;

  // Build trunk spine points
  const trunkPts = [];
  const trunkRads = [];
  const bendAmp = species === 'oak' ? 0.85 : species === 'maple' ? 0.72 : species === 'birch' ? 0.55 : 0.25;
  const bendAng = rng() * Math.PI * 2;
  const bendAng2 = rng() * Math.PI * 2;

  for (let i = 0; i <= trunkSegs; i++) {
    const t = i / trunkSegs;
    const sway = Math.sin(t * Math.PI * 1.15) * bendAmp;
    const sway2 = Math.sin(t * Math.PI * 2.2) * bendAmp * 0.28;
    const px = x + leanX * height * t * t + Math.cos(bendAng) * sway + Math.cos(bendAng2) * sway2;
    const py = y + height * t;
    const pz = z + leanZ * height * t * t + Math.sin(bendAng) * sway + Math.sin(bendAng2) * sway2;
    trunkPts.push([px, py, pz]);

    const taper = species === 'fir'
      ? Math.pow(1.0 - t * 0.92, 0.85)
      : species === 'oak'
        ? Math.pow(1.0 - t * 0.78, 0.95)
        : Math.pow(1.0 - t * 0.88, 0.9);
    trunkRads.push(Math.max(0.035, radius * taper));
  }

  addTube(barkMB, trunkPts, trunkRads, radialSegs, {
    uRepeat: species === 'birch' ? 1.5 : Math.max(2, Math.round(radius * 3.5)),
    vScale: species === 'birch' ? 0.55 : 0.36,
    rootButtress: species === 'fir' ? 0.82 : species === 'oak' ? 0.94 : species === 'maple' ? 0.42 : 0.26,
    rootCount: species === 'oak' ? 6 : 7,
    rootPhase: rng() * Math.PI * 2,
    capTop: true,
    colBase: [0.68, 0.70, 0.65],
    colTop: [1.0, 1.0, 1.0],
  });

  function sampleTrunk(t) {
    const ft = clamp(t, 0, 1) * trunkSegs;
    const i0 = Math.min(trunkSegs - 1, Math.floor(ft));
    const f = ft - i0;
    const p0 = trunkPts[i0], p1 = trunkPts[i0 + 1];
    return [
      lerp(p0[0], p1[0], f),
      lerp(p0[1], p1[1], f),
      lerp(p0[2], p1[2], f),
      lerp(trunkRads[i0], trunkRads[i0 + 1], f),
    ];
  }

  // Organic gnarled surface roots hugging the forest floor closely!
  if (isHero && (species === 'oak' || species === 'fir')) {
    const rootArms = species === 'oak' ? 5 : 4;
    for (let r = 0; r < rootArms; r++) {
      const a = (r / rootArms) * Math.PI * 2 + (rng() - 0.5) * 0.45;
      const rLen = radius * lerp(1.65, 2.55, rng());
      const pts = [];
      const rads = [];
      for (let k = 0; k <= 5; k++) {
        const f = k / 5;
        const twist = Math.sin(f * Math.PI * 1.5) * 0.16;
        const rx = x + Math.cos(a + twist) * (radius * 0.42 + rLen * f);
        const rz = z + Math.sin(a + twist) * (radius * 0.42 + rLen * f);
        const groundY = getTerrainHeight(rx, rz);
        const bulge = Math.sin(f * Math.PI) * radius * 0.14;
        const ry = lerp(y + radius * 0.42, groundY - 0.12, Math.pow(f, 0.55)) + bulge;
        pts.push([rx, ry, rz]);
        rads.push(radius * lerp(0.32, 0.05, f));
      }
      addTube(barkMB, pts, rads, 6, { uRepeat: 1, vScale: 0.72, capTop: true, colBase: [0.62, 0.68, 0.58] });
    }
  }

  const nearPlayArea = Math.hypot(x, z) < 30.0;

  // Species-specific branching + layered volumetric botanical canopy cards!
  if (species === 'fir') {
    const tiers = Math.round((isHero ? 11 : 8) * crownDensity);
    for (let ti = 0; ti < tiers; ti++) {
      const tf = ti / Math.max(1, tiers - 1);
      const tHeight = lerp(0.42, 0.96, tf);
      const [bx, by, bz, tr] = sampleTrunk(tHeight);

      const tierWidth = height * lerp(0.21, 0.055, Math.pow(tf, 0.85)) * lerp(0.84, 1.18, rng());
      const branchesInWhorl = tf > 0.82 ? 3 : isHero ? 4 : 3;
      const baseAngle = ti * 2.39996 + rng() * 0.5;

      for (let bi = 0; bi < branchesInWhorl; bi++) {
        const ang = baseAngle + (bi / branchesInWhorl) * Math.PI * 2 + (rng() - 0.5) * 0.35;
        const bLen = tierWidth * lerp(0.75, 1.15, rng());
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);

        const p0 = [bx + dx * tr * 0.5, by, bz + dz * tr * 0.5];
        const p1 = [bx + dx * bLen * 0.52, by - bLen * lerp(0.14, 0.22, 1 - tf), bz + dz * bLen * 0.52];
        const p2 = [bx + dx * bLen, by - bLen * lerp(0.16, 0.05, tf), bz + dz * bLen];

        if (bLen > 1.2) {
          addTube(barkMB, [p0, p1, p2], [tr * 0.34, tr * 0.16, 0.03], 5, {
            uRepeat: 1, vScale: 0.8, capTop: true, colBase: [0.7, 0.7, 0.68],
          });
          // Anchor hanging lichen directly to lower real fir branches!
          if (branchAnchors && nearPlayArea && ti < 3 && (isHero || rng() < 0.32)) {
            branchAnchors.push({
              x: p1[0], y: p1[1] + 0.04, z: p1[2],
              width: lerp(0.75, 1.35, rng()),
              height: lerp(1.2, 2.3, rng()),
              rotY: ang + Math.PI * 0.5,
            });
          }
        }

        const sprays = 2;
        for (let si = 0; si < sprays; si++) {
          const sf = lerp(0.42, 0.95, si / Math.max(1, sprays - 1));
          const sx = lerp(p0[0], p2[0], sf);
          const sy = lerp(p0[1], p2[1], sf) - (1 - Math.abs(sf - 0.5) * 2) * 0.12;
          const sz = lerp(p0[2], p2[2], sf);
          const spraySize = bLen * lerp(0.56, 0.44, sf) * lerp(0.9, 1.15, rng());
          const sideYaw = (si % 2 === 0 ? 1 : -1) * lerp(0.15, 0.48, rng());
          const cA = ang + sideYaw;
          const dir = [Math.cos(cA), lerp(-0.15, 0.22, tf), Math.sin(cA)];
          const sideVec = [-Math.sin(cA), (rng() - 0.5) * 0.32, Math.cos(cA)];
          const crownShade = lerp(0.74, 1.08, tf * 0.6 + sf * 0.4);
          addCurvedFoliageCard(
            foliageMB, [sx, sy, sz], dir, sideVec,
            spraySize * 1.12, spraySize * 1.18, spraySize * 0.20, spraySize * 0.13,
            [crownShade * 0.96, crownShade * 1.04, crownShade * 0.92]
          );
          if (si === sprays - 1 && isHero) {
            addCurvedFoliageCard(
              foliageMB, [sx, sy + 0.12, sz],
              [Math.cos(cA), lerp(0.08, 0.36, tf), Math.sin(cA)],
              [-Math.sin(cA) * 0.6, 0.72, Math.cos(cA) * 0.6],
              spraySize * 0.88, spraySize * 0.98, spraySize * 0.13, spraySize * 0.11,
              [crownShade * 0.92, crownShade * 1.0, crownShade * 0.88]
            );
          }
        }
      }
    }
    const [ax, ay, az] = sampleTrunk(0.97);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      addCurvedFoliageCard(
        foliageMB, [ax, ay - 0.5, az],
        [Math.cos(a) * 0.35, 0.95, Math.sin(a) * 0.35],
        [-Math.sin(a), 0, Math.cos(a)],
        2.0, 2.5, 0.2, 0.14, [1.0, 1.06, 0.95]
      );
    }
  } else if (species === 'oak' || species === 'maple') {
    const isMaple = species === 'maple';
    const mainLimbs = Math.round((isHero ? (isMaple ? 5 : 7) : (isMaple ? 4 : 5)) * crownDensity);

    for (let li = 0; li < mainLimbs; li++) {
      const lf = li / Math.max(1, mainLimbs - 1);
      const tHeight = lerp(isMaple ? 0.42 : 0.48, 0.92, lf);
      const [bx, by, bz, tr] = sampleTrunk(tHeight);

      const ang = li * 2.39996 + rng() * 0.65;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);
      const limbLen = height * lerp(isMaple ? 0.52 : 0.44, isMaple ? 0.30 : 0.26, lf) * lerp(0.85, 1.2, rng());
      const upSlope = lerp(isMaple ? 0.30 : 0.38, 0.70, lf);

      const pts = [];
      const rads = [];
      for (let k = 0; k <= 4; k++) {
        const f = k / 4;
        const twist = Math.sin(f * Math.PI * 1.3 + li) * limbLen * 0.14;
        const px = bx + dx * limbLen * f - dz * twist;
        const py = by + limbLen * f * upSlope + Math.sin(f * Math.PI) * limbLen * 0.16;
        const pz = bz + dz * limbLen * f + dx * twist;
        pts.push([px, py, pz]);
        rads.push(Math.max(0.03, tr * lerp(0.56, 0.12, f)));
      }
      addTube(barkMB, pts, rads, isHero ? 7 : 5, { uRepeat: 1.5, vScale: 0.55, capTop: true });

      // Anchor hanging Usnea moss directly onto real oak/maple branches!
      if (branchAnchors && nearPlayArea && li < 4) {
        const aPt = pts[2];
        branchAnchors.push({
          x: aPt[0], y: aPt[1] + 0.04, z: aPt[2],
          width: lerp(0.85, 1.55, rng()),
          height: lerp(1.3, 2.5, rng()),
          rotY: ang + Math.PI * 0.5,
        });
      }

      const clusters = isHero ? 4 : 3;
      for (let ci = 0; ci < clusters; ci++) {
        const cf = lerp(0.50, 1.0, ci / Math.max(1, clusters - 1));
        const pi = Math.min(3, Math.floor(cf * 4));
        const pf = cf * 4 - pi;
        const cx = lerp(pts[pi][0], pts[pi + 1][0], pf);
        const cy = lerp(pts[pi][1], pts[pi + 1][1], pf);
        const cz = lerp(pts[pi][2], pts[pi + 1][2], pf);

        const clusterR = isMaple ? lerp(1.3, 2.0, rng()) : lerp(1.85, 2.95, rng());
        for (let k = 0; k < 2; k++) {
          const ca = ang + (k - 0.5) * 1.3 + (rng() - 0.5) * 0.65;
          const elev = lerp(-0.08, 0.52, rng());
          const dir = [Math.cos(ca), elev, Math.sin(ca)];
          const side = [-Math.sin(ca), (rng() - 0.5) * 0.45, Math.cos(ca)];
          const shade = lerp(0.76, 1.14, lf * 0.45 + cf * 0.55);
          const col = isMaple
            ? [shade * 1.10, shade * 1.14, shade * 0.76]
            : [shade * 0.96, shade * 1.05, shade * 0.86];

          addCurvedFoliageCard(
            foliageMB,
            [cx + (rng() - 0.5) * 0.5, cy + (rng() - 0.5) * 0.35, cz + (rng() - 0.5) * 0.5],
            dir, side, clusterR * 1.08, clusterR * 1.08, clusterR * 0.22, clusterR * 0.14, col
          );
        }
      }
    }
  } else if (species === 'birch') {
    const limbs = isHero ? 10 : 7;
    for (let li = 0; li < limbs; li++) {
      const lf = li / Math.max(1, limbs - 1);
      const tHeight = lerp(0.34, 0.95, lf);
      const [bx, by, bz, tr] = sampleTrunk(tHeight);
      const ang = li * 2.39996 + rng() * 0.5;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);
      const limbLen = height * lerp(0.32, 0.14, lf) * lerp(0.85, 1.2, rng());

      const p0 = [bx, by, bz];
      const p1 = [bx + dx * limbLen * 0.55, by + limbLen * 0.42, bz + dz * limbLen * 0.55];
      const p2 = [bx + dx * limbLen, by + limbLen * 0.36, bz + dz * limbLen];
      addTube(barkMB, [p0, p1, p2], [tr * 0.42, tr * 0.2, 0.02], 5, { uRepeat: 1, vScale: 0.9, capTop: true });

      // Airy delicate shimmering silver-birch leaf sprays
      for (let k = 0; k < (isHero ? 3 : 2); k++) {
        const kf = lerp(0.45, 1.0, k / 2);
        const cx = lerp(p0[0], p2[0], kf);
        const cy = lerp(p0[1], p2[1], kf);
        const cz = lerp(p0[2], p2[2], kf);
        const ca = ang + (k - 1) * 0.9 + (rng() - 0.5) * 0.5;
        const size = lerp(1.75, 2.75, rng());
        const shade = lerp(0.85, 1.16, lf * 0.5 + kf * 0.5);
        addCurvedFoliageCard(
          foliageMB,
          [cx, cy, cz],
          [Math.cos(ca), lerp(0.1, 0.45, rng()), Math.sin(ca)],
          [-Math.sin(ca), (rng() - 0.5) * 0.4, Math.cos(ca)],
          size,
          size * 1.08,
          size * 0.25,
          size * 0.12,
          [shade * 1.06, shade * 1.08, shade * 0.80]
        );
      }
    }
  }
}

// =========================================================================
// 4. FALLEN MOSSY NURSE LOG GENERATOR
// =========================================================================
export function appendLogToBuilder(log, mb) {
  const rng = seededRng(log.seed);
  const segs = 12;
  const pts = [];
  const rads = [];
  const dx = log.end[0] - log.start[0];
  const dy = log.end[1] - log.start[1];
  const dz = log.end[2] - log.start[2];
  const bend = (rng() - 0.5) * 0.45;
  const len = Math.hypot(dx, dz) || 1;
  const pxN = -dz / len;
  const pzN = dx / len;

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const arch = Math.sin(t * Math.PI);
    pts.push([
      log.start[0] + dx * t + pxN * bend * arch,
      log.start[1] + dy * t + arch * 0.14,
      log.start[2] + dz * t + pzN * bend * arch,
    ]);
    // Taper gently at both splintered ends so no flat truncated cylinder rim is visible!
    const endTaper = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.88, t);
    const knot = 1.0 + 0.08 * Math.sin(t * 17.0 + log.seed);
    rads.push(lerp(log.radiusStart, log.radiusEnd, t) * knot * lerp(0.68, 1.0, endTaper));
  }

  addTube(mb, pts, rads, 10, {
    uRepeat: 2,
    vScale: 0.48,
    rootButtress: 0.22,
    rootCount: 5,
    rootPhase: rng() * 6.28,
    capTop: true,
    capBottom: true,
    colBase: [0.76, 0.80, 0.72],
    colTop: [0.74, 0.78, 0.70],
  });
}

// =========================================================================
// 5. SCULPTED STRATIFIED GRANITE BOULDER / STEPPING STONE GENERATOR
// =========================================================================
function hash3(x, y, z, seed) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 0.0013) * 43758.5453;
  return n - Math.floor(n);
}

function rockNoise3(x, y, z, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);
  const c000 = hash3(ix, iy, iz, seed);
  const c100 = hash3(ix + 1, iy, iz, seed);
  const c010 = hash3(ix, iy + 1, iz, seed);
  const c110 = hash3(ix + 1, iy + 1, iz, seed);
  const c001 = hash3(ix, iy, iz + 1, seed);
  const c101 = hash3(ix + 1, iy, iz + 1, seed);
  const c011 = hash3(ix, iy + 1, iz + 1, seed);
  const c111 = hash3(ix + 1, iy + 1, iz + 1, seed);
  return lerp(
    lerp(lerp(c000, c100, ux), lerp(c010, c110, ux), uy),
    lerp(lerp(c001, c101, ux), lerp(c011, c111, ux), uy),
    uz
  );
}

export function appendBoulderToBuilder(spec, mb, flatTop = false) {
  const latSegs = flatTop ? 7 : 9;
  const lonSegs = flatTop ? 12 : 14;
  const { x, y, z, rotY, seed } = spec;
  const sx = spec.sx ?? spec.rx ?? 1;
  const sy = spec.sy ?? spec.ry ?? 1;
  const sz = spec.sz ?? spec.rz ?? 1;
  const cosR = Math.cos(rotY);
  const sinR = Math.sin(rotY);

  const grid = [];
  for (let il = 0; il <= latSegs; il++) {
    const v = il / latSegs;
    const phi = v * Math.PI;
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);
    const row = [];
    for (let io = 0; io <= lonSegs; io++) {
      const u = io / lonSegs;
      const theta = u * Math.PI * 2;
      const dx = sp * Math.cos(theta);
      const dy = cp;
      const dz = sp * Math.sin(theta);

      const n1 = rockNoise3(dx * 1.9 + 4.1, dy * 2.4 + 1.7, dz * 1.9 - 2.3, seed);
      const n2 = rockNoise3(dx * 4.2 - 1.3, dy * 5.0 + 3.1, dz * 4.2 + 0.9, seed + 77);
      const strata = Math.sin(dy * 9.0 + n1 * 3.0) * 0.055;
      let disp = 0.78 + n1 * 0.34 + n2 * 0.12 + strata;
      if (flatTop) {
        disp = 0.86 + n1 * 0.18 + n2 * 0.06;
      }

      let lx = dx * sx * disp;
      let ly = dy * sy * disp;
      let lz = dz * sz * disp;
      if (flatTop && ly > sy * 0.45) {
        ly = lerp(ly, sy * 0.56, 0.72);
      }
      if (ly < -sy * 0.42) ly = -sy * 0.42;

      const wx = x + lx * cosR - lz * sinR;
      const wy = y + ly;
      const wz = z + lx * sinR + lz * cosR;
      row.push([wx, wy, wz, u * 2.0, v * 2.0]);
    }
    grid.push(row);
  }

  const start = mb.vCount;
  const stride = lonSegs + 1;
  for (let il = 0; il <= latSegs; il++) {
    for (let io = 0; io <= lonSegs; io++) {
      const p = grid[il][io];
      const pL = grid[il][(io - 1 + lonSegs) % lonSegs];
      const pR = grid[il][(io + 1) % lonSegs];
      const pU = grid[Math.max(0, il - 1)][io];
      const pD = grid[Math.min(latSegs, il + 1)][io];
      const tU = [pR[0] - pL[0], pR[1] - pL[1], pR[2] - pL[2]];
      const tV = [pD[0] - pU[0], pD[1] - pU[1], pD[2] - pU[2]];
      let [nx, ny, nz] = norm3(...cross3(tV, tU));
      if (il === 0) { nx = 0; ny = 1; nz = 0; }
      if (il === latSegs) { nx = 0; ny = -1; nz = 0; }
      const mossHint = spec.mossBoost ?? 0.9;
      mb.addVertex(p[0], p[1], p[2], nx, ny, nz, p[3], p[4], mossHint, 1.0, 1.0);
    }
  }

  for (let il = 0; il < latSegs; il++) {
    for (let io = 0; io < lonSegs; io++) {
      const a = start + il * stride + io;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      if (il > 0) mb.addTri(a, c, b);
      if (il < latSegs - 1) mb.addTri(b, c, d);
    }
  }
}

// =========================================================================
// 6. BOTANICAL UNDERSTORY TEMPLATES (Curved 3D Ferns, Wildflowers, Sedges, Shrubs, Moss)
// =========================================================================
export function buildFernRosetteTemplate(frondCount = 9) {
  const mb = new MeshBuilder();
  const goldenAngle = 2.39996323;

  for (let f = 0; f < frondCount; f++) {
    const tier = f < 3 ? 0 : 1;
    const yaw = f * goldenAngle;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    const len = tier === 0 ? 0.68 : 0.96 + (f % 3) * 0.10;
    const width = len * 0.50;
    const pitchStart = tier === 0 ? 1.12 : 0.72 + (f % 2) * 0.14;
    const archCurve = tier === 0 ? 0.42 : 0.78;
    const segs = 5;
    const base = mb.vCount;

    for (let s = 0; s <= segs; s++) {
      const v = s / segs;
      const rDist = Math.sin(v * Math.PI * 0.56) * len * Math.cos(pitchStart * 0.45);
      const yH = Math.sin(pitchStart) * v * len - archCurve * v * v * len * 0.55 + 0.04;

      const dyDv = Math.sin(pitchStart) * len - 2 * archCurve * v * len * 0.55;
      const drDv = Math.cos(v * Math.PI * 0.56) * Math.PI * 0.56 * len * Math.cos(pitchStart * 0.45);
      const [nUpR, nUpY] = norm3(-dyDv, Math.max(0.25, drDv), 0);

      for (let side = 0; side <= 1; side++) {
        const u = side;
        const sOff = (u - 0.5) * width;
        const px = cosY * rDist - sinY * sOff;
        const py = yH - Math.abs(u - 0.5) * 0.05;
        const pz = sinY * rDist + cosY * sOff;

        const [nx, ny, nz] = norm3(
          cosY * nUpR - sinY * (u - 0.5) * 0.25,
          Math.max(0.35, nUpY),
          sinY * nUpR + cosY * (u - 0.5) * 0.25
        );
        const shade = lerp(0.70, 1.05, v);
        mb.addVertex(px, py, pz, nx, ny, nz, u, v, shade, shade, shade);
      }
    }

    for (let s = 0; s < segs; s++) {
      const a = base + s * 2;
      mb.addTri(a, a + 1, a + 2);
      mb.addTri(a + 1, a + 3, a + 2);
    }
  }
  return mb.toArrays();
}

export function buildBotanicalTuftTemplate(cards = 3, width = 0.78, height = 0.72, tilt = 0.22) {
  const mb = new MeshBuilder();
  for (let c = 0; c < cards; c++) {
    const yaw = (c / cards) * Math.PI + (c % 2) * 0.25;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const segV = 3;
    const base = mb.vCount;
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const lean = v * v * tilt;
      for (let iu = 0; iu <= 2; iu++) {
        const u = iu / 2;
        const sx = (u - 0.5) * width;
        const cup = -(u - 0.5) * (u - 0.5) * 0.14;
        const px = cosY * sx - sinY * (lean + cup);
        const py = v * height;
        const pz = sinY * sx + cosY * (lean + cup);
        const shade = lerp(0.72, 1.04, v);
        mb.addVertex(px, py, pz, -sinY * 0.35, 0.92, cosY * 0.35, u, v, shade, shade, shade);
      }
    }
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < 2; iu++) {
        const a = base + iv * 3 + iu;
        mb.addTri(a, a + 1, a + 3);
        mb.addTri(a + 1, a + 4, a + 3);
      }
    }
  }
  return mb.toArrays();
}

// Lush layered woodland understory shrub / young sapling bush (fills forest horizon depth naturally!)
export function buildUnderstoryShrubTemplate() {
  const mb = new MeshBuilder();
  const layers = 6;
  const golden = 2.39996323;
  for (let i = 0; i < layers; i++) {
    const yaw = i * golden;
    const elev = i < 2 ? 0.65 : 0.28 + (i % 2) * 0.18;
    const dir = [Math.cos(yaw) * Math.cos(elev), Math.sin(elev), Math.sin(yaw) * Math.cos(elev)];
    const side = [-Math.sin(yaw), 0.15, Math.cos(yaw)];
    const sz = i < 2 ? 1.55 : 1.95;
    const shade = i < 2 ? 0.95 : 0.78;
    addCurvedFoliageCard(
      mb,
      [Math.cos(yaw) * 0.15, 0.15 + (i % 3) * 0.25, Math.sin(yaw) * 0.15],
      dir, side, sz, sz * 1.05, 0.35, 0.18,
      [shade * 0.88, shade * 1.0, shade * 0.82]
    );
  }
  return mb.toArrays();
}

export function buildHangingMossTemplate() {
  const mb = new MeshBuilder();
  const segV = 4;
  for (let p = 0; p < 2; p++) {
    const ang = p * Math.PI * 0.52;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const base = mb.vCount;
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const wave = Math.sin(v * Math.PI) * 0.08;
      for (let iu = 0; iu <= 1; iu++) {
        const u = iu;
        const sx = (u - 0.5);
        const px = ca * sx - sa * wave;
        const py = -v;
        const pz = sa * sx + ca * wave;
        mb.addVertex(px, py, pz, -sa, 0.25, ca, u, 1.0 - v, 0.86, 0.92, 0.80);
      }
    }
    for (let iv = 0; iv < segV; iv++) {
      const a = base + iv * 2;
      mb.addTri(a, a + 1, a + 2);
      mb.addTri(a + 1, a + 3, a + 2);
    }
  }
  return mb.toArrays();
}

// =========================================================================
// 7. SCULPTED 3D MUSHROOMS (Rich Natural Pigmentation — zero flat glowing cream!)
// =========================================================================
function addLathe(mb, profile, segs, colFn, wobble = 0) {
  const rings = profile.length;
  const start = mb.vCount;
  for (let i = 0; i < rings; i++) {
    const [r0, y0, v] = profile[i];
    const prev = profile[Math.max(0, i - 1)];
    const next = profile[Math.min(rings - 1, i + 1)];
    const dr = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const [nr, ny] = norm3(dy, -dr, 0);
    for (let j = 0; j <= segs; j++) {
      const u = j / segs;
      const ang = u * Math.PI * 2;
      const w = 1.0 + wobble * Math.sin(ang * 5.0 + y0 * 12.0) * smoothstep(0.02, 0.14, r0);
      const r = r0 * w;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const col = colFn(i, rings, u, ang, r0, y0);
      mb.addVertex(ca * r, y0, sa * r, ca * nr, ny, sa * nr, u, v, col[0], col[1], col[2]);
    }
  }
  const stride = segs + 1;
  for (let i = 0; i < rings - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = start + i * stride + j;
      mb.addTri(a, a + 1, a + stride);
      mb.addTri(a + 1, a + stride + 1, a + stride);
    }
  }
}

export function buildMushroomChanterelle() {
  const mb = new MeshBuilder();
  const profile = [
    [0.015, 0.00, 0.0],
    [0.014, 0.04, 0.2],
    [0.022, 0.08, 0.45],
    [0.046, 0.115, 0.68],
    [0.070, 0.132, 0.85],
    [0.066, 0.138, 0.92],
    [0.034, 0.118, 0.96],
    [0.004, 0.108, 1.0],
  ];
  addLathe(mb, profile, 12, (i) => {
    // Authentic rich deep apricot-amber golden chanterelle (linear-calibrated so it never blows out white!)
    const f = i / 7;
    return [lerp(0.45, 0.72, f), lerp(0.24, 0.34, f), lerp(0.04, 0.025, f)];
  }, 0.16);
  return mb.toArrays();
}

export function buildMushroomAmanita() {
  const mb = new MeshBuilder();
  const profile = [
    [0.024, 0.00, 0.0],
    [0.026, 0.02, 0.1],
    [0.015, 0.06, 0.25],
    [0.014, 0.11, 0.42],
    [0.022, 0.118, 0.48],
    [0.013, 0.132, 0.54],
    [0.074, 0.135, 0.62],
    [0.082, 0.148, 0.72],
    [0.072, 0.175, 0.82],
    [0.046, 0.198, 0.92],
    [0.003, 0.208, 1.0],
  ];
  addLathe(mb, profile, 14, (i, _r, u, ang) => {
    if (i <= 5) return [0.58, 0.54, 0.44]; // Natural warm ivory stem
    if (i === 6) return [0.38, 0.34, 0.26]; // Shaded underside gills
    const spot = Math.sin(ang * 7.0 + i * 2.1) * Math.cos(i * 3.7 - ang * 3.0);
    if (spot > 0.64 && i >= 7 && i <= 9) return [0.74, 0.70, 0.58];
    return [0.48, 0.038, 0.022]; // Deep scarlet-crimson fly agaric cap
  }, 0.04);
  return mb.toArrays();
}

export function buildMushroomBracket() {
  const mb = new MeshBuilder();
  const segA = 10;
  const segR = 4;
  const start = mb.vCount;
  for (let ir = 0; ir <= segR; ir++) {
    const rf = ir / segR;
    const rad = lerp(0.015, 0.14, rf);
    const thickTop = lerp(0.030, 0.006, rf);
    for (let ia = 0; ia <= segA; ia++) {
      const af = ia / segA;
      const ang = (af - 0.5) * Math.PI * 1.15;
      const wave = Math.sin(af * Math.PI * 5.0) * 0.008 * rf;
      const x = Math.sin(ang) * rad;
      const z = Math.cos(ang) * rad;
      const y = thickTop + wave;
      // Authentic banded turkey-tail / artist's conk chestnut & ochre-cream edge!
      const band = 0.5 + 0.5 * Math.sin(rf * 16.0);
      const rCol = lerp(0.16, 0.58, rf * 0.72 + band * 0.28);
      const gCol = lerp(0.09, 0.44, rf * 0.78 + band * 0.22);
      const bCol = lerp(0.04, 0.26, rf * 0.82);
      mb.addVertex(x, y, z, Math.sin(ang) * 0.25, 0.95, Math.cos(ang) * 0.25, af, rf, rCol, gCol, bCol);
    }
  }
  const stride = segA + 1;
  for (let ir = 0; ir < segR; ir++) {
    for (let ia = 0; ia < segA; ia++) {
      const a = start + ir * stride + ia;
      mb.addTri(a, a + stride, a + 1);
      mb.addTri(a + 1, a + stride, a + stride + 1);
    }
  }
  return mb.toArrays();
}

// =========================================================================
// 8. ARTICULATED DOUBLE-WING BUTTERFLY & DELICATE 4-WING DRAGONFLY MESHES
// =========================================================================
export function buildButterflyGeometry() {
  const mb = new MeshBuilder();
  const cols = [0, 0.5, 1.0];
  const rows = [0, 1.0];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const u = cols[c];
      const v = rows[r];
      const x = (u - 0.5) * 2.0;
      const z = (v - 0.5) * 2.0;
      const wingDist = Math.abs(x);
      mb.addVertex(x, 0, z, 0, 1, 0, u, 1.0 - v, wingDist, 1, 1);
    }
  }
  mb.addTri(0, 3, 1);
  mb.addTri(1, 3, 4);
  mb.addTri(1, 4, 2);
  mb.addTri(2, 4, 5);
  return mb.toArrays();
}

export function buildDragonflyGeometry() {
  const mb = new MeshBuilder();
  // Slender dark-emerald/sapphire body needle (~7cm long) + 4 delicate slender gossamer wings
  const body = [
    [0, 0, 0.04], [-0.005, 0.004, 0.015], [0.005, 0.004, 0.015], [0, -0.003, -0.045],
  ];
  const b0 = mb.addVertex(...body[0], 0, 1, 0, 0, 0, 0.05, 0.24, 0.30);
  const b1 = mb.addVertex(...body[1], -1, 0.5, 0, 0, 0, 0.04, 0.20, 0.26);
  const b2 = mb.addVertex(...body[2], 1, 0.5, 0, 0, 0, 0.04, 0.20, 0.26);
  const b3 = mb.addVertex(...body[3], 0, 1, 0, 0, 0, 0.03, 0.16, 0.22);
  mb.addTri(b0, b1, b2);
  mb.addTri(b1, b3, b2);

  // 4 thin gossamer wings
  const wings = [
    [0.012, 0.046, 0.005],
    [0.002, 0.042, -0.008],
  ];
  for (const [zBase, span, zTip] of wings) {
    for (const side of [-1, 1]) {
      const w0 = mb.addVertex(0, 0.003, zBase, 0, 1, 0, 0, 0, 0.36, 0.44, 0.42);
      const w1 = mb.addVertex(side * span, 0.005, zBase + zTip, 0, 1, 0, 1, 0, 0.45, 0.52, 0.50);
      const w2 = mb.addVertex(side * span * 0.65, 0.004, zBase + zTip - 0.008, 0, 1, 0, 1, 1, 0.32, 0.40, 0.38);
      if (side > 0) mb.addTri(w0, w2, w1);
      else mb.addTri(w0, w1, w2);
    }
  }
  return mb.toArrays();
}
