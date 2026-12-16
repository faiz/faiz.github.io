// Piscine des Ormes — Hyper-Detailed Procedural 3D Hero Props & Environmental Storytelling Clutter
// Pure deterministic ES module shared by WebGL2 runtime & C++20 UV2/SH Global Illumination Baker.
//
// ROUND 9 MASTERPIECE UPGRADES:
// 1. C1 Squatter Room (`addSquatterRoomClutter` w/ trailing `cardboard = clutter, rust = iron`):
//    - Replaced dome sphere with an open hollow concave dented aluminum cooking pot/wok (`rust` + `iron`
//      charred interior, thick rolled upper lip, tilted ~12 deg toward camera + curved riveted side handle).
//    - Open shipping box emitted into `cardboard` PBR with per-face [0..1] UVs, buckled flaps & water-stained base.
//    - Grimy dark charcoal-olive weathered rubber coiled hose, dirty grime-streaked bucket, crumpled dirty
//      clothing piles + torn dark plastic bags, cool-ivory crumpled white-cream duvet, and organically
//      clustered half-buried multi-faceted masonry/brick/mortar chunks (zero confetti!).
// 2. C2 Pool Main Foreground (`addForegroundDuffelAndDebris`):
//    - Deep worn brick-red `cloth` PBR duffel bag with stitched piping seams, side pocket, straps & `-10mm` sink;
//      muddy ochre/soot-black hose; 3x denser multi-scale fractured plaster, tile shards, damp papers & leaves (`-6mm`).
// 3. B3 & C3 Balcony (`addOrnateBalconyRailing`, `addDrapedBalconyCloth`, `addBalconyFloorDebris`):
//    - Dense 1930s Art-Deco `3.2-4.0cm` wrought-iron balustrade with 0.42m pickets, X-lattice, C-scrolls & rings.
//    - Heavy dark grimy burnt-umber burlap (`[0.15,0.09,0.05]` -> `[0.045,0.028,0.016]`) + sculpted multi-ridge
//      `cloth` sack at `(9.15, -4.35)` & dense sunlit-zone torn clothing, plaster chunks, splinters & leaves.
// 4. B5, B6 & Rust Handrail (`addDivingPlatform`, `addPoolBasinDebris`, `addCurvedPoolLadder`):
//    - Continuous world-meter triplanar UVs across diving platform pier, haunches & deck; multi-faceted masonry
//      & broken tile shards in pool basin; continuous `(u = circ * 4.0, v = arcLen * 2.5)` UVs on `rust` handrail.

import { mulberry32, lerp, clamp } from './archBuilders.js';

// ============================================================================
// INTERNAL GEOMETRIC SCULPTING & MATERIAL CALIBRATION HELPERS
// ============================================================================

const WOOD_TEX_LINEAR_MEAN = [0.225, 0.138, 0.070];
const CLOTH_TEX_LINEAR_MEAN = [0.392, 0.366, 0.320];

function isTexturedBuilder(builder) {
  return !!(
    builder &&
    (builder.lightmapEnabled || (Array.isArray(builder.charts) && builder.charts.length > 0))
  );
}

function resolveWoodCol(woodBuilder, linearTarget) {
  if (!isTexturedBuilder(woodBuilder)) return linearTarget;
  return [
    clamp(linearTarget[0] / WOOD_TEX_LINEAR_MEAN[0], 0.05, 2.40),
    clamp(linearTarget[1] / WOOD_TEX_LINEAR_MEAN[1], 0.05, 2.40),
    clamp(linearTarget[2] / WOOD_TEX_LINEAR_MEAN[2], 0.05, 2.40),
  ];
}

function clothTint(linearTarget) {
  return [
    clamp(linearTarget[0] / CLOTH_TEX_LINEAR_MEAN[0], 0.012, 1.60),
    clamp(linearTarget[1] / CLOTH_TEX_LINEAR_MEAN[1], 0.012, 1.60),
    clamp(linearTarget[2] / CLOTH_TEX_LINEAR_MEAN[2], 0.012, 1.60),
  ];
}

function makeXform(cx, baseY, cz, rotY = 0) {
  const cY = Math.cos(rotY);
  const sY = Math.sin(rotY);
  return {
    cY,
    sY,
    toW: (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY],
    vecW: (lx, ly, lz) => [lx * cY + lz * sY, ly, -lx * sY + lz * cY],
  };
}

function jitterColor(col, amt, rng) {
  const f = 1.0 + (rng() * 2.0 - 1.0) * amt;
  return [
    Math.max(0.002, col[0] * f),
    Math.max(0.002, col[1] * f),
    Math.max(0.002, col[2] * f),
  ];
}

function mixCol(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function sub3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function add3(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale3(a, s) {
  return [a[0] * s, a[1] * s, a[2] * s];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function norm3(a) {
  const len = Math.hypot(a[0], a[1], a[2]);
  return len > 1e-7 ? [a[0] / len, a[1] / len, a[2] / len] : [0, 1, 0];
}

function triFold(x) {
  const f = x - Math.floor(x);
  return 1.0 - 2.0 * Math.abs(f - 0.5);
}

function computeSmoothGridNormals(grid, flip = false, closedU = false, closedV = false) {
  const rows = grid.length - 1;
  const cols = grid[0].length - 1;
  const stride = cols + 1;
  const total = (rows + 1) * stride;
  const nx = new Float64Array(total);
  const ny = new Float64Array(total);
  const nz = new Float64Array(total);
  const sgn = flip ? -1.0 : 1.0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p00 = grid[r][c];
      const p01 = grid[r][c + 1];
      const p11 = grid[r + 1][c + 1];
      const p10 = grid[r + 1][c];

      const i00 = r * stride + c;
      const i01 = r * stride + (c + 1);
      const i11 = (r + 1) * stride + (c + 1);
      const i10 = (r + 1) * stride + c;

      const f1 = cross3(sub3(p01, p00), sub3(p11, p00));
      const f2 = cross3(sub3(p11, p00), sub3(p10, p00));

      const f1x = f1[0] * sgn, f1y = f1[1] * sgn, f1z = f1[2] * sgn;
      const f2x = f2[0] * sgn, f2y = f2[1] * sgn, f2z = f2[2] * sgn;

      nx[i00] += f1x + f2x; ny[i00] += f1y + f2y; nz[i00] += f1z + f2z;
      nx[i01] += f1x;       ny[i01] += f1y;       nz[i01] += f1z;
      nx[i11] += f1x + f2x; ny[i11] += f1y + f2y; nz[i11] += f1z + f2z;
      nx[i10] += f2x;       ny[i10] += f2y;       nz[i10] += f2z;
    }
  }

  if (closedU) {
    for (let r = 0; r <= rows; r++) {
      const a = r * stride;
      const b = r * stride + cols;
      const sx = nx[a] + nx[b], sy = ny[a] + ny[b], sz = nz[a] + nz[b];
      nx[a] = nx[b] = sx;
      ny[a] = ny[b] = sy;
      nz[a] = nz[b] = sz;
    }
  }
  if (closedV) {
    for (let c = 0; c <= cols; c++) {
      const a = c;
      const b = rows * stride + c;
      const sx = nx[a] + nx[b], sy = ny[a] + ny[b], sz = nz[a] + nz[b];
      nx[a] = nx[b] = sx;
      ny[a] = ny[b] = sy;
      nz[a] = nz[b] = sz;
    }
  }

  for (const poleR of [0, rows]) {
    const pFirst = grid[poleR][0];
    const pMid = grid[poleR][Math.floor(cols * 0.5)];
    if (Math.hypot(pFirst[0] - pMid[0], pFirst[1] - pMid[1], pFirst[2] - pMid[2]) < 1e-5) {
      let sx = 0, sy = 0, sz = 0;
      for (let c = 0; c <= cols; c++) {
        const idx = poleR * stride + c;
        sx += nx[idx]; sy += ny[idx]; sz += nz[idx];
      }
      for (let c = 0; c <= cols; c++) {
        const idx = poleR * stride + c;
        nx[idx] = sx; ny[idx] = sy; nz[idx] = sz;
      }
    }
  }

  const out = Array.from({ length: rows + 1 }, () => new Array(cols + 1));
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const idx = r * stride + c;
      out[r][c] = norm3([nx[idx], ny[idx], nz[idx]]);
    }
  }
  return out;
}

export function addSmoothMeshGrid(
  builder,
  grid,
  colOrFn = [1, 1, 1],
  uvScale = 1.0,
  flip = false,
  options = null
) {
  const rows = grid.length - 1;
  const cols = grid[0].length - 1;
  if (rows < 1 || cols < 1) return;

  const closedU = !!(options && options.closedU);
  const closedV = !!(options && options.closedV);
  const recordChart = !!(options && options.recordChart);
  const uvScaleV = (options && options.uvScaleV) || uvScale;
  const customUV = options && options.uvFn;
  const getCol = typeof colOrFn === 'function' ? colOrFn : () => colOrFn;

  const norms = (options && options.precomputedNormals) || computeSmoothGridNormals(grid, flip, closedU, closedV);
  const startV = builder.vCount;
  const stride = cols + 1;
  const lu = recordChart ? [] : null;
  const lv = recordChart ? [] : null;

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const p = grid[r][c];
      const n = norms[r][c];
      const col = getCol(u, v, r, c);
      let texU = u * uvScale;
      let texV = v * uvScaleV;
      let chartU = u;
      let chartV = v;
      if (customUV) {
        const uvRes = customUV(u, v, r, c, p);
        texU = uvRes[0];
        texV = uvRes[1];
        if (uvRes.length >= 4) {
          chartU = uvRes[2];
          chartV = uvRes[3];
        }
      }
      builder.addVertex(p[0], p[1], p[2], n[0], n[1], n[2], texU, texV, col[0], col[1], col[2]);
      if (recordChart) {
        lu.push(chartU);
        lv.push(chartV);
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i00 = startV + r * stride + c;
      const i01 = i00 + 1;
      const i10 = i00 + stride;
      const i11 = i10 + 1;
      if (!flip) {
        builder.addTri(i00, i01, i11);
        builder.addTri(i00, i11, i10);
      } else {
        builder.addTri(i00, i11, i01);
        builder.addTri(i00, i10, i11);
      }
    }
  }

  if (recordChart && builder.lightmapEnabled) {
    const wWorld = (options && options.chartW) || 1.4;
    const hWorld = (options && options.chartH) || 2.0;
    if (wWorld * hWorld >= 0.05) {
      builder.charts.push({
        startV,
        count: (rows + 1) * (cols + 1),
        w: wWorld,
        h: hWorld,
        lu,
        lv,
      });
    }
  }
}

function addSmoothRubbleMound(builder, cx, baseY, cz, rx, rz, height, seed = 1, col = [1, 1, 1], uvScale = 0.85) {
  const rings = 10;
  const segs = 26;
  const rng = mulberry32(seed);
  const p1 = rng() * 6.28, p2 = rng() * 6.28, p3 = rng() * 6.28, p4 = rng() * 6.28;

  const evalPt = (f, ang) => {
    const radMod =
      1.0 +
      0.20 * Math.sin(ang * 2.0 + p1) +
      0.14 * Math.cos(ang * 3.0 + p2) +
      0.09 * Math.sin(ang * 5.0 + p3);
    const rad = f * radMod;
    const dx = Math.cos(ang) * rx * rad;
    const dz = Math.sin(ang) * rz * rad;
    const plateau = Math.pow(Math.max(0, 1.0 - Math.pow(f, 1.75)), 0.92);
    const crags =
      1.0 +
      0.22 * (triFold(ang * 1.6 + f * 2.4 + p4) - 0.5) * (0.4 + 0.6 * f) +
      0.15 * Math.cos(ang * 4.0 - f * 4.2) * f;
    const y = baseY + (f >= 0.999 ? 0.0 : Math.max(0.0, height * plateau * crags));
    return [cx + dx, y, cz + dz];
  };

  const grid = [];
  for (let ir = 0; ir <= rings; ir++) {
    const f = ir / rings;
    const row = [];
    for (let is = 0; is <= segs; is++) {
      const ang = ((is % segs) / segs) * Math.PI * 2;
      row.push(evalPt(f, ang));
    }
    grid.push(row);
  }

  const darkRim = [col[0] * 0.68, col[1] * 0.68, col[2] * 0.68];
  addSmoothMeshGrid(
    builder,
    grid,
    (u, v) => {
      const mottle = 0.86 + 0.24 * triFold(u * 5.0 + v * 3.0);
      const baseC = mixCol(col, darkRim, Math.pow(v, 1.4));
      return [baseC[0] * mottle, baseC[1] * mottle, baseC[2] * mottle];
    },
    uvScale,
    false,
    {
      closedU: true,
      recordChart: builder.lightmapEnabled,
      chartW: rx * 2.2,
      chartH: rz * 2.2,
      uvFn: (_u, _v, _r, _c, p) => {
        const dx = p[0] - cx;
        const dz = p[2] - cz;
        return [
          (cx + dx) * uvScale,
          (cz + dz) * uvScale,
          clamp(0.5 + dx / (rx * 2.6), 0.02, 0.98),
          clamp(0.5 + dz / (rz * 2.6), 0.02, 0.98),
        ];
      },
    }
  );

  return evalPt;
}

function addSmoothThickClothGrid(builder, grid, colFn, thickness = 0.012, backShade = 0.80, uvScale = 2.4, uvScaleV = null) {
  const rows = grid.length - 1;
  const cols = grid[0].length - 1;
  if (rows < 1 || cols < 1) return;
  const vScale = uvScaleV || uvScale;

  const frontNorms = computeSmoothGridNormals(grid, false, false, false);
  addSmoothMeshGrid(builder, grid, colFn, uvScale, false, { precomputedNormals: frontNorms, uvScaleV: vScale });

  const back = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols + 1 }, (__, c) => {
      const p = grid[r][c];
      const n = frontNorms[r][c];
      return [p[0] - n[0] * thickness, p[1] - n[1] * thickness, p[2] - n[2] * thickness];
    })
  );
  const backNorms = frontNorms.map((row) => row.map((n) => [-n[0], -n[1], -n[2]]));
  addSmoothMeshGrid(
    builder,
    back,
    (u, v, r, c) => {
      const col = colFn(u, v, r, c);
      return [col[0] * backShade, col[1] * backShade, col[2] * backShade];
    },
    uvScale,
    true,
    { precomputedNormals: backNorms, uvScaleV: vScale }
  );

  for (let c = 0; c < cols; c++) {
    const cTop = colFn((c + 0.5) / cols, 0, 0, c);
    const cBot = colFn((c + 0.5) / cols, 1, rows - 1, c);
    builder.addQuadPts(back[0][c], back[0][c + 1], grid[0][c + 1], grid[0][c], cTop, uvScale, false, false);
    builder.addQuadPts(grid[rows][c], grid[rows][c + 1], back[rows][c + 1], back[rows][c], cBot, uvScale, false, false);
  }
  for (let r = 0; r < rows; r++) {
    const cL = colFn(0, (r + 0.5) / rows, r, 0);
    const cR = colFn(1, (r + 0.5) / rows, r, cols - 1);
    builder.addQuadPts(back[r + 1][0], back[r][0], grid[r][0], grid[r + 1][0], cL, uvScale, false, false);
    builder.addQuadPts(grid[r + 1][cols], grid[r][cols], back[r][cols], back[r + 1][cols], cR, uvScale, false, false);
  }
}

function addBeam(builder, p0, p1, w, h, col, uvScale = 0.65, upHint = null, capEnds = true) {
  const d = sub3(p1, p0);
  const len = Math.hypot(d[0], d[1], d[2]);
  if (len < 1e-5) return;
  const axis = [d[0] / len, d[1] / len, d[2] / len];
  let ref = upHint || (Math.abs(axis[1]) < 0.92 ? [0, 1, 0] : [1, 0, 0]);
  let R = cross3(ref, axis);
  if (Math.hypot(R[0], R[1], R[2]) < 1e-4) {
    ref = Math.abs(axis[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1];
    R = cross3(ref, axis);
  }
  R = norm3(R);
  const U = norm3(cross3(axis, R));

  const hw = w * 0.5;
  const hh = h * 0.5;
  const pt = (p, sx, sy) => [
    p[0] + R[0] * (sx * hw) + U[0] * (sy * hh),
    p[1] + R[1] * (sx * hw) + U[1] * (sy * hh),
    p[2] + R[2] * (sx * hw) + U[2] * (sy * hh),
  ];

  const a00 = pt(p0, -1, -1), a10 = pt(p0, 1, -1), a11 = pt(p0, 1, 1), a01 = pt(p0, -1, 1);
  const b00 = pt(p1, -1, -1), b10 = pt(p1, 1, -1), b11 = pt(p1, 1, 1), b01 = pt(p1, -1, 1);

  builder.addQuadPts(a10, a11, b11, b10, col, uvScale, false, false);
  builder.addQuadPts(a01, a00, b00, b01, col, uvScale, false, false);
  builder.addQuadPts(a11, a01, b01, b11, col, uvScale, false, false);
  builder.addQuadPts(a00, a10, b10, b00, col, uvScale, false, false);
  if (capEnds) {
    builder.addQuadPts(b00, b10, b11, b01, col, uvScale, false, false);
    builder.addQuadPts(a10, a00, a01, a11, col, uvScale, false, false);
  }
}

// Continuous parallel-transport 3D curved tube sweep with smooth radial, smooth vertex-color,
// AND continuous world-meter `(u = circumference * uScale, v = arcLen * vScale)` UV mapping!
function addCurvedTube(
  builder,
  pts,
  radiusOrFn,
  radialSegs = 8,
  colOrFn = [1, 1, 1],
  closed = false,
  capEnds = true,
  uvScale = 1.6,
  smoothVertCols = false,
  worldArcUV = null
) {
  const n = pts.length;
  if (n < 2) return;
  const getR = typeof radiusOrFn === 'function' ? radiusOrFn : () => radiusOrFn;
  const getC = typeof colOrFn === 'function' ? colOrFn : () => colOrFn;

  const arcLens = new Float64Array(n + 1);
  for (let i = 1; i < n; i++) {
    const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], dz = pts[i][2] - pts[i - 1][2];
    arcLens[i] = arcLens[i - 1] + Math.hypot(dx, dy, dz);
  }
  if (closed) {
    const dx = pts[0][0] - pts[n - 1][0], dy = pts[0][1] - pts[n - 1][1], dz = pts[0][2] - pts[n - 1][2];
    arcLens[n] = arcLens[n - 1] + Math.hypot(dx, dy, dz);
  } else {
    arcLens[n] = arcLens[n - 1];
  }
  const totalArc = Math.max(1e-5, closed ? arcLens[n] : arcLens[n - 1]);

  const tangents = new Array(n);
  for (let i = 0; i < n; i++) {
    const prev = closed ? pts[(i - 1 + n) % n] : pts[Math.max(0, i - 1)];
    const next = closed ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
    tangents[i] = norm3(sub3(next, prev));
  }

  const rings = new Array(n);
  const rNorms = new Array(n);
  const radii = new Float64Array(n);
  const T0 = tangents[0];
  const ref0 = Math.abs(T0[1]) < 0.92 ? [0, 1, 0] : [1, 0, 0];
  let R = norm3(cross3(ref0, T0));
  let U = norm3(cross3(T0, R));

  for (let i = 0; i < n; i++) {
    const T = tangents[i];
    if (i > 0) {
      const proj = sub3(R, scale3(T, dot3(R, T)));
      const pLen = Math.hypot(proj[0], proj[1], proj[2]);
      R = pLen > 1e-5 ? scale3(proj, 1 / pLen) : norm3(cross3(Math.abs(T[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], T));
      U = norm3(cross3(T, R));
    }
    const rad = getR(i / Math.max(1, closed ? n : n - 1), i);
    radii[i] = rad;
    const ring = new Array(radialSegs + 1);
    const rn = new Array(radialSegs + 1);
    for (let j = 0; j <= radialSegs; j++) {
      const ang = ((j % radialSegs) / radialSegs) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = R[0] * ca + U[0] * sa;
      const ny = R[1] * ca + U[1] * sa;
      const nz = R[2] * ca + U[2] * sa;
      ring[j] = [pts[i][0] + nx * rad, pts[i][1] + ny * rad, pts[i][2] + nz * rad];
      rn[j] = [nx, ny, nz];
    }
    rings[i] = ring;
    rNorms[i] = rn;
  }

  const useWorldUV = !!worldArcUV;
  const uCircMult = (worldArcUV && typeof worldArcUV === 'object' && worldArcUV.uScale) || 4.0;
  const vArcMult = (worldArcUV && typeof worldArcUV === 'object' && worldArcUV.vScale) || 2.5;

  const segCount = closed ? n : n - 1;
  for (let i = 0; i < segCount; i++) {
    const iNext = (i + 1) % n;
    const r0 = rings[i], r1 = rings[iNext];
    const n0 = rNorms[i], n1 = rNorms[iNext];
    const t0 = i / Math.max(1, segCount);
    const t1 = iNext / Math.max(1, segCount);
    const flatCol0 = smoothVertCols ? null : getC(t0, i, 0, 0, n0[0]);
    const base = builder.vCount;
    const v0 = useWorldUV ? arcLens[i] * vArcMult : (arcLens[i] / totalArc) * uvScale;
    const v1 = useWorldUV ? (closed && i === n - 1 ? arcLens[n] : arcLens[i + 1]) * vArcMult : ((closed && i === n - 1 ? arcLens[n] : arcLens[i + 1]) / totalArc) * uvScale;
    const circ0 = 2.0 * Math.PI * (0.5 * (radii[i] + radii[iNext]));
    const uSpan = useWorldUV ? circ0 * uCircMult : uvScale * 0.6;
    for (let j = 0; j <= radialSegs; j++) {
      const rIdx = j % radialSegs;
      const ang = (rIdx / radialSegs) * Math.PI * 2;
      const col0 = smoothVertCols ? getC(t0, i, ang, rIdx, n0[j]) : flatCol0;
      const col1 = smoothVertCols ? getC(t1, iNext, ang, rIdx, n1[j]) : flatCol0;
      const u = (j / radialSegs) * uSpan;
      builder.addVertex(r0[j][0], r0[j][1], r0[j][2], n0[j][0], n0[j][1], n0[j][2], u, v0, col0[0], col0[1], col0[2]);
      builder.addVertex(r1[j][0], r1[j][1], r1[j][2], n1[j][0], n1[j][1], n1[j][2], u, v1, col1[0], col1[1], col1[2]);
    }
    for (let j = 0; j < radialSegs; j++) {
      const a = base + j * 2;
      builder.addTri(a, a + 2, a + 1);
      builder.addTri(a + 2, a + 3, a + 1);
    }
  }

  if (!closed && capEnds) {
    const cStart = getC(0, 0, 0, 0, rNorms[0][0]);
    const rStart = rings[0];
    const tStart = tangents[0];
    const c0Idx = builder.addVertex(pts[0][0], pts[0][1], pts[0][2], -tStart[0], -tStart[1], -tStart[2], 0.5, 0.5, cStart[0], cStart[1], cStart[2]);
    const base0 = builder.vCount;
    for (let j = 0; j < radialSegs; j++) {
      builder.addVertex(rStart[j][0], rStart[j][1], rStart[j][2], -tStart[0], -tStart[1], -tStart[2], 0.5, 0.5, cStart[0], cStart[1], cStart[2]);
    }
    for (let j = 0; j < radialSegs; j++) {
      builder.addTri(c0Idx, base0 + ((j + 1) % radialSegs), base0 + j);
    }

    const cEnd = getC(1, segCount - 1, 0, 0, rNorms[n - 1][0]);
    const rEnd = rings[n - 1];
    const tEnd = tangents[n - 1];
    const c1Idx = builder.addVertex(pts[n - 1][0], pts[n - 1][1], pts[n - 1][2], tEnd[0], tEnd[1], tEnd[2], 0.5, 0.5, cEnd[0], cEnd[1], cEnd[2]);
    const base1 = builder.vCount;
    for (let j = 0; j < radialSegs; j++) {
      builder.addVertex(rEnd[j][0], rEnd[j][1], rEnd[j][2], tEnd[0], tEnd[1], tEnd[2], 0.5, 0.5, cEnd[0], cEnd[1], cEnd[2]);
    }
    for (let j = 0; j < radialSegs; j++) {
      builder.addTri(c1Idx, base1 + j, base1 + ((j + 1) % radialSegs));
    }
  }
}

// Irregular multi-faceted tapered/beveled 6-gon fractured masonry, brick & concrete chunk (ZERO rectangular cubes!)
function addFracturedChunk(builder, cx, baseY, cz, sx, sy, sz, rotY, rng, col, uvScale = 1.15, tiltX = 0, tiltZ = 0) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const xw = (lx, ly, lz) => {
    const ty = ly + lx * tiltZ + lz * tiltX;
    return [cx + lx * cY + lz * sY, baseY + ty, cz - lx * sY + lz * cY];
  };
  const hx = sx * 0.5, hz = sz * 0.5;
  const sides = 6;
  const taper = 0.42 + rng() * 0.36;
  const b = new Array(sides);
  const t = new Array(sides);

  for (let k = 0; k < sides; k++) {
    // Counter-clockwise in XZ viewed from +Y: lx = +cos(ang), lz = -sin(ang)
    const ang = ((k + 0.14 + (rng() - 0.5) * 0.28) / sides) * Math.PI * 2;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const rBase = 0.64 + rng() * 0.54;
    const rTop = rBase * taper * (0.72 + rng() * 0.44);
    const hEdge = sy * (0.42 + rng() * 0.44);
    b[k] = xw(ca * hx * rBase, 0.0, -sa * hz * rBase);
    t[k] = xw(ca * hx * rTop, hEdge, -sa * hz * rTop);
  }

  // Off-center fractured crest apex carves 6 distinct multi-angle beveled top fracture planes!
  const apex = xw(
    (rng() - 0.5) * hx * 0.32,
    sy * (0.78 + rng() * 0.36),
    (rng() - 0.5) * hz * 0.32
  );

  for (let k = 0; k < sides; k++) {
    const k1 = (k + 1) % sides;
    const fShade = 0.72 + 0.22 * ((k * 3) % sides) / sides;
    const sideCol = [col[0] * fShade, col[1] * fShade, col[2] * fShade];
    builder.addQuadPts(b[k], b[k1], t[k1], t[k], sideCol, uvScale, false, false);

    // Flat-shaded beveled top fracture facet `(apex, t[k], t[k1])` with exact outward normal & world-meter UVs
    const e1 = sub3(t[k], apex);
    const e2 = sub3(t[k1], apex);
    const fn = norm3(cross3(e1, e2));
    const topShade = 0.88 + 0.20 * ((k % 2 === 0) ? 1.0 : 0.4);
    const tc = [col[0] * topShade, col[1] * topShade, col[2] * topShade];
    const i0 = builder.addVertex(apex[0], apex[1], apex[2], fn[0], fn[1], fn[2], apex[0] * uvScale, apex[2] * uvScale, tc[0], tc[1], tc[2]);
    const i1 = builder.addVertex(t[k][0], t[k][1], t[k][2], fn[0], fn[1], fn[2], t[k][0] * uvScale, t[k][2] * uvScale, tc[0], tc[1], tc[2]);
    const i2 = builder.addVertex(t[k1][0], t[k1][1], t[k1][2], fn[0], fn[1], fn[2], t[k1][0] * uvScale, t[k1][2] * uvScale, tc[0], tc[1], tc[2]);
    builder.addTri(i0, i1, i2);
  }
}

// Irregular 5-sided snapped ceramic tile shard (glazed top face + pale broken biscuit/mortar fracture edges — ZERO square cubes!)
function addBrokenTileShard(builder, cx, baseY, cz, rx, rz, thick, rotY, rng, glazeCol, uvScale = 1.3, tiltX = 0, tiltZ = 0) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const xw = (lx, ly, lz) => {
    const ty = ly + lx * tiltZ + lz * tiltX;
    return [cx + lx * cY + lz * sY, baseY + ty, cz - lx * sY + lz * cY];
  };
  const sides = 5;
  const b = new Array(sides);
  const t = new Array(sides);
  for (let k = 0; k < sides; k++) {
    const ang = ((k + (rng() - 0.5) * 0.34) / sides) * Math.PI * 2;
    const rad = 0.62 + rng() * 0.56;
    const lx = Math.cos(ang) * rx * rad;
    const lz = -Math.sin(ang) * rz * rad;
    b[k] = xw(lx, 0.0, lz);
    t[k] = xw(lx * 0.97, thick, lz * 0.97);
  }
  const biscuitCol = mixCol(glazeCol, [0.62, 0.58, 0.50], 0.65);
  for (let k = 0; k < sides; k++) {
    const k1 = (k + 1) % sides;
    builder.addQuadPts(b[k], b[k1], t[k1], t[k], biscuitCol, uvScale, false, false);
  }
  const fn = norm3(cross3(sub3(t[1], t[0]), sub3(t[2], t[0])));
  const i0 = builder.addVertex(t[0][0], t[0][1], t[0][2], fn[0], fn[1], fn[2], t[0][0] * uvScale, t[0][2] * uvScale, glazeCol[0], glazeCol[1], glazeCol[2]);
  let prevIdx = builder.addVertex(t[1][0], t[1][1], t[1][2], fn[0], fn[1], fn[2], t[1][0] * uvScale, t[1][2] * uvScale, glazeCol[0], glazeCol[1], glazeCol[2]);
  for (let k = 2; k < sides; k++) {
    const curIdx = builder.addVertex(t[k][0], t[k][1], t[k][2], fn[0], fn[1], fn[2], t[k][0] * uvScale, t[k][2] * uvScale, glazeCol[0], glazeCol[1], glazeCol[2]);
    builder.addTri(i0, prevIdx, curIdx);
    prevIdx = curIdx;
  }
}

// Flush curled dry leaf (`y = +0.001..0.003m` — hugs floor with zero floating stencil shadow!)
function addCurledLeaf(builder, cx, baseY, cz, len, wid, rotY, curlH, col) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY];
  const h = Math.min(curlH, 0.005);
  const pStem = p(-len * 0.5, 0.0015, 0);
  const pTip = p(len * 0.5, 0.002 + h, 0.004);
  const pL = p(-len * 0.05, 0.0018 + h * 0.6, wid * 0.5);
  const pR = p(len * 0.05, 0.0012, -wid * 0.5);
  builder.addQuadPts(pStem, pR, pTip, pL, col, 2.4, false, false);
  builder.addQuadPts(pStem, pL, pTip, pR, [col[0] * 0.82, col[1] * 0.82, col[2] * 0.82], 2.4, false, false);
}

function addHorizontalCan(builder, cx, baseY, cz, r, len, rotY, bodyCol, rimCol = null, dented = false) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const rMidY = dented ? r * 0.68 : r;
  const p0 = [cx - (len * 0.5) * cY, baseY + r, cz + (len * 0.5) * sY];
  const pm = [cx, baseY + rMidY, cz];
  const p1 = [cx + (len * 0.5) * cY, baseY + r, cz - (len * 0.5) * sY];
  addCurvedTube(
    builder,
    dented ? [p0, pm, p1] : [p0, p1],
    dented ? (_, idx) => (idx === 1 ? r * 0.68 : r) : r,
    12,
    bodyCol,
    false,
    true,
    1.4
  );
  if (rimCol) {
    const d0 = [cx - (len * 0.52) * cY, baseY + r, cz + (len * 0.52) * sY];
    const d1 = [cx + (len * 0.52) * cY, baseY + r, cz - (len * 0.52) * sY];
    addCurvedTube(builder, [d0, p0], r * 1.05, 12, rimCol, false, true, 1.4);
    addCurvedTube(builder, [p1, d1], r * 1.05, 12, rimCol, false, true, 1.4);
  }
}

function addVintageLabeledCan(metal, cloth, cx, baseY, cz, r, len, rotY, upright, dented, tinCol, labelLinCol) {
  const rimCol = [0.19, 0.16, 0.13];
  const labelCol = clothTint(labelLinCol);
  if (upright) {
    const rMid = dented ? r * 0.78 : r;
    metal.addCylinder(cx, baseY, cz, r * 1.03, r, 0.009, 12, rimCol, 1.0, false, true);
    metal.addCylinder(cx, baseY + 0.009, cz, r, r, len * 0.20, 12, tinCol, 1.0, false, false);
    cloth.addCylinder(cx, baseY + len * 0.21, cz, r * 1.008, rMid * 1.008, len * 0.28, 12, labelCol, 2.4, false, false);
    cloth.addCylinder(cx, baseY + len * 0.49, cz, rMid * 1.008, r * 1.008, len * 0.28, 12, scale3(labelCol, 0.88), 2.4, false, false);
    metal.addCylinder(cx, baseY + len * 0.77, cz, r, r, len * 0.16, 12, tinCol, 1.0, false, false);
    metal.addCylinder(cx, baseY + len * 0.93, cz, r * 1.04, r * 0.96, 0.008, 12, rimCol, 1.0, true, false);
  } else {
    addHorizontalCan(metal, cx, baseY, cz, r, len, rotY, tinCol, rimCol, dented);
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const lHalf = len * 0.27;
    const lp0 = [cx - lHalf * cY, baseY + r, cz + lHalf * sY];
    const lpm = [cx, baseY + (dented ? r * 0.68 : r), cz];
    const lp1 = [cx + lHalf * cY, baseY + r, cz - lHalf * sY];
    addCurvedTube(
      cloth,
      dented ? [lp0, lpm, lp1] : [lp0, lp1],
      dented ? (_, idx) => (idx === 1 ? r * 0.695 : r * 1.012) : r * 1.012,
      12,
      labelCol,
      false,
      false,
      2.4
    );
  }
}

// ============================================================================
// 1. CORRODED FLAKING OCHRE-RUST PBR 1930s GOOSENECK POOL LADDER (`rust` PBR!)
//    (Continuous `(u = circumference * 4.0, v = arcLen * 2.5)` world-scaled UVs
//     map `rust_metal_{albedo,normal,orm}.webp` flaking ochre paint & dark iron
//     rust crisply around every curve + warm sunlit brass-ochre top arch!)
// ============================================================================
export function addCurvedPoolLadder(metal, concrete, x, deckY, z, poolDepth = 1.95, dirX = 1, dirZ = 0) {
  const prevMetalLM = metal.lightmapEnabled;
  const prevConcLM = concrete ? concrete.lightmapEnabled : false;
  metal.setLightmap(false);
  if (concrete) concrete.setLightmap(false);

  const dLen = Math.hypot(dirX, dirZ) || 1.0;
  const fx = dirX / dLen;
  const fz = dirZ / dLen;
  const rx = -fz;
  const rz = fx;

  const depth = Math.max(0.65, Math.abs(poolDepth || 1.95));
  const rng = mulberry32(((Math.round(x * 97) ^ Math.round(z * 193)) >>> 0) + 401);

  // Calibrated for `rust_metal_albedo.webp` (linMean `[0.140, 0.074, 0.030]`) so flaking yellow-ochre
  // paint chips & deep dark rust pits render at crisp high contrast with warm brass top-arch wear!
  const rustTexArch = [1.36, 1.22, 0.96];
  const rustTexPaint = [1.06, 1.02, 0.96];
  const rustTexMid = [0.84, 0.80, 0.76];
  const rustTexDeep = [0.44, 0.39, 0.35];

  const pt = (s, y, lat) => [x + fx * s + rx * lat, y, z + fz * s + rz * lat];

  const sDeck = -0.44;
  const sPool = 0.16;
  const arcCenterS = 0.5 * (sDeck + sPool);
  const arcR = 0.5 * (sPool - sDeck);
  const peakY = deckY + 0.88;
  const springY = peakY - arcR;
  const botY = deckY - depth + 0.15;
  const halfSpan = 0.27;
  const railR = 0.031;

  const treadCount = 5;
  const topTreadY = deckY - 0.22;
  const botTreadY = Math.min(topTreadY - 0.55, botY + 0.22);

  for (const side of [-1, 1]) {
    const lat = side * halfSpan;
    const anchorX = x + fx * sDeck + rx * lat;
    const anchorZ = z + fz * sDeck + rz * lat;
    const sidePhase = side > 0 ? 0.0 : 2.41;

    if (concrete) {
      concrete.addCylinder(anchorX, deckY - 0.004, anchorZ, 0.096, 0.084, 0.018, 12, [0.44, 0.40, 0.35], 1.2, true, false);
    }
    metal.addCylinder(anchorX, deckY + 0.006, anchorZ, 0.078, 0.070, 0.024, 12, rustTexDeep, 2.6, true, false);
    metal.addCylinder(anchorX, deckY + 0.028, anchorZ, 0.049, 0.039, 0.042, 12, side > 0 ? rustTexMid : rustTexPaint, 2.8, true, false);
    for (let b = 0; b < 4; b++) {
      const ba = (b + 0.5) * Math.PI * 0.5;
      metal.addCylinder(
        anchorX + Math.cos(ba) * 0.057,
        deckY + 0.028,
        anchorZ + Math.sin(ba) * 0.057,
        0.0075, 0.0075, 0.011, 6, rustTexDeep, 2.5, true, false
      );
    }

    const spine = [];
    const deckSegs = 14;
    for (let i = 0; i <= deckSegs; i++) {
      spine.push(pt(sDeck, lerp(deckY + 0.02, springY, i / deckSegs), lat));
    }
    const arcSegs = 24;
    for (let i = 1; i <= arcSegs; i++) {
      const theta = Math.PI - (i / arcSegs) * Math.PI;
      spine.push(pt(arcCenterS + Math.cos(theta) * arcR, springY + Math.sin(theta) * arcR, lat));
    }
    const dropSegs = 20;
    for (let i = 1; i <= dropSegs; i++) {
      spine.push(pt(sPool, lerp(springY, botY + 0.08, i / dropSegs), lat));
    }
    spine.push(pt(sPool * 0.65, botY + 0.016, lat));
    spine.push(pt(0.020, botY, lat));

    addCurvedTube(
      metal,
      spine,
      railR,
      16,
      (t, idx, ang, _rIdx, nrm) => {
        const pY = spine[Math.min(spine.length - 1, idx)][1];
        const upN = nrm ? nrm[1] : 0.0;
        const mottle = 0.5 + 0.5 * Math.sin(t * 17.0 + Math.cos(ang + sidePhase) * 1.6 + sidePhase);
        const archEnv = Math.exp(-Math.pow((t - 0.433) / 0.165, 2));
        const brassCrest = archEnv * clamp(0.42 + 0.72 * upN, 0.0, 1.0);

        let jointDark = 0.0;
        if (t > 0.60) {
          for (let k = 0; k < treadCount; k++) {
            const ty = lerp(topTreadY, botTreadY, k / (treadCount - 1));
            jointDark = Math.max(jointDark, 0.55 * Math.exp(-Math.pow((pY - ty) / 0.055, 2)));
          }
        }
        const dampBase = clamp((0.10 - t) / 0.10, 0, 1) * 0.55 + clamp((t - 0.76) / 0.24, 0, 1) * 0.68 + jointDark;

        let col = mixCol(rustTexMid, rustTexPaint, mottle);
        col = mixCol(col, rustTexArch, clamp(brassCrest * 0.90, 0, 0.92));
        col = mixCol(col, rustTexDeep, clamp(dampBase, 0, 0.85));
        return col;
      },
      false,
      true,
      2.5,
      true,
      { uScale: 4.0, vScale: 2.5 } // `(u = circumference * 4.0, v = arcLen * 2.5)` crisp `rust` PBR wrap!
    );

    addBeam(metal, pt(0.002, botY, lat), pt(0.036, botY, lat), 0.080, 0.080, rustTexDeep, 2.2);
  }

  for (let k = 0; k < treadCount; k++) {
    const ty = lerp(topTreadY, botTreadY, k / (treadCount - 1));
    const submergeT = k / Math.max(1, treadCount - 1);
    const tCol = mixCol(rustTexPaint, rustTexDeep, 0.25 + submergeT * 0.60);

    addBeam(metal, pt(sPool, ty, -halfSpan + 0.02), pt(sPool, ty, halfSpan - 0.02), 0.112, 0.018, tCol, 2.4);
    addBeam(metal, pt(sPool + 0.050, ty - 0.012, -halfSpan + 0.02), pt(sPool + 0.050, ty - 0.012, halfSpan - 0.02), 0.014, 0.028, rustTexDeep, 2.4);
    addBeam(metal, pt(sPool - 0.050, ty - 0.012, -halfSpan + 0.02), pt(sPool - 0.050, ty - 0.012, halfSpan - 0.02), 0.014, 0.028, rustTexDeep, 2.4);

    for (const rOff of [-0.030, 0.0, 0.030]) {
      const stripCol = rng() < 0.40 ? rustTexMid : jitterColor(rustTexArch, 0.08, rng);
      addBeam(metal, pt(sPool + rOff, ty + 0.011, -halfSpan + 0.04), pt(sPool + rOff, ty + 0.011, halfSpan - 0.04), 0.010, 0.006, stripCol, 2.4);
    }
    for (const side of [-1, 1]) {
      const rp = pt(sPool, ty, side * halfSpan);
      metal.addCylinder(rp[0], ty - 0.028, rp[2], railR * 1.30, railR * 1.30, 0.056, 12, rustTexDeep, 2.8, true, true);
      metal.addCylinder(rp[0], ty + 0.026, rp[2], railR * 1.22, railR * 1.12, 0.012, 12, k < 2 ? rustTexPaint : rustTexMid, 2.8, true, false);
    }
  }

  metal.setLightmap(prevMetalLM);
  if (concrete) concrete.setLightmap(prevConcLM);
}

// ============================================================================
// 2. ICONIC WARM WEATHERED REDWOOD LIFEGUARD CHAIR + PITCHED ROOF + LIFE RING
// ============================================================================
export function addLifeguardTower(wood, metal, cloth, x, baseY, z, rotY = 0) {
  const prevWoodLM = wood.lightmapEnabled;
  const prevMetalLM = metal.lightmapEnabled;
  const prevClothLM = cloth.lightmapEnabled;

  const woodDark = resolveWoodCol(wood, [0.20, 0.10, 0.045]);
  const woodMid = resolveWoodCol(wood, [0.235, 0.118, 0.054]);
  const woodBleach = resolveWoodCol(wood, [0.265, 0.135, 0.062]);
  const ironRust = [0.038, 0.022, 0.017];

  wood.setLightmap(false);
  metal.setLightmap(false);
  cloth.setLightmap(false);

  const { toW } = makeXform(x, baseY, z, rotY);
  const rng = mulberry32(((Math.round(x * 131) ^ Math.round(z * 257)) >>> 0) + 1932);

  const seatY = 1.75;
  const armY = 2.05;
  const legTopY = 2.55;
  const eaveY = 2.60;
  const ridgeY = 2.92;

  const legDefs = [
    { bx: -0.58, bz: -0.58, sx: -0.39, sz: -0.40 },
    { bx:  0.58, bz: -0.58, sx:  0.39, sz: -0.40 },
    { bx: -0.58, bz:  0.58, sx: -0.39, sz:  0.40 },
    { bx:  0.58, bz:  0.58, sx:  0.39, sz:  0.40 },
  ];

  const legPt = (idx, y) => {
    if (y <= seatY) {
      const t = y / seatY;
      return toW(lerp(legDefs[idx].bx, legDefs[idx].sx, t), y, lerp(legDefs[idx].bz, legDefs[idx].sz, t));
    }
    return toW(legDefs[idx].sx, y, legDefs[idx].sz);
  };

  for (let i = 0; i < 4; i++) {
    addBeam(wood, legPt(i, 0.0), legPt(i, seatY + 0.04), 0.080, 0.080, jitterColor(woodDark, 0.09, rng), 0.95);
    addBeam(wood, legPt(i, seatY), legPt(i, eaveY), 0.066, 0.066, jitterColor(woodMid, 0.09, rng), 0.95);
    const bp = legPt(i, 0.015);
    metal.addBox(bp[0], bp[1], bp[2], 0.11, 0.03, 0.11, ironRust, 1.0, rotY);
  }

  for (const ty of [0.52, 1.18, seatY - 0.03]) {
    addBeam(wood, legPt(0, ty), legPt(1, ty), 0.056, 0.066, jitterColor(woodMid, 0.09, rng), 0.95);
    addBeam(wood, legPt(0, ty), legPt(2, ty), 0.056, 0.066, jitterColor(woodMid, 0.09, rng), 0.95);
    addBeam(wood, legPt(1, ty), legPt(3, ty), 0.056, 0.066, jitterColor(woodMid, 0.09, rng), 0.95);
    if (ty > 1.5) {
      addBeam(wood, legPt(2, ty), legPt(3, ty), 0.056, 0.066, jitterColor(woodBleach, 0.08, rng), 0.95);
    }
  }

  for (const [a, b] of [[0, 1], [0, 2], [1, 3]]) {
    addBeam(wood, legPt(a, 0.14), legPt(b, 1.15), 0.038, 0.054, jitterColor(woodDark, 0.10, rng), 0.95);
    addBeam(wood, legPt(b, 0.14), legPt(a, 1.15), 0.038, 0.054, jitterColor(woodMid, 0.10, rng), 0.95);
    const midLow = scale3(add3(legPt(a, 0.645), legPt(b, 0.645)), 0.5);
    metal.addBox(midLow[0], midLow[1], midLow[2], 0.056, 0.056, 0.056, ironRust, 1.0, rotY);

    addBeam(wood, legPt(a, 1.20), legPt(b, 1.70), 0.036, 0.048, jitterColor(woodMid, 0.10, rng), 0.95);
    addBeam(wood, legPt(b, 1.20), legPt(a, 1.70), 0.036, 0.048, jitterColor(woodDark, 0.10, rng), 0.95);
  }

  addBeam(wood, toW(-0.27, 0.0, 0.86), toW(-0.27, seatY, 0.43), 0.050, 0.074, woodMid, 0.95);
  addBeam(wood, toW(0.27, 0.0, 0.86), toW(0.27, seatY, 0.43), 0.050, 0.074, woodMid, 0.95);

  const rungCount = 6;
  for (let r = 1; r <= rungCount; r++) {
    const t = r / (rungCount + 0.5);
    const ry = seatY * t;
    const rzPos = lerp(0.86, 0.43, t);
    const tilt = r === 3 ? 0.032 : (rng() - 0.5) * 0.012;
    addBeam(wood, toW(-0.30, ry - tilt, rzPos), toW(0.30, ry + tilt, rzPos), 0.098, 0.030, jitterColor(woodBleach, 0.10, rng), 0.95);
  }

  addBeam(wood, toW(-0.37, 1.34, 0.62), toW(0.37, 1.34, 0.62), 0.145, 0.030, woodBleach, 0.95);
  addBeam(wood, legPt(2, 1.08), toW(-0.34, 1.33, 0.60), 0.044, 0.044, woodDark, 0.95);
  addBeam(wood, legPt(3, 1.08), toW(0.34, 1.33, 0.60), 0.044, 0.044, woodDark, 0.95);

  for (let s = 0; s < 7; s++) {
    const sz = lerp(-0.38, 0.38, s / 6);
    addBeam(wood, toW(-0.42, seatY + 0.016, sz), toW(0.42, seatY + 0.016, sz), 0.096, 0.026, jitterColor(s % 2 === 0 ? woodBleach : woodMid, 0.10, rng), 0.95);
  }

  addBeam(wood, toW(-0.33, seatY, -0.36), toW(-0.33, 2.38, -0.49), 0.048, 0.054, woodDark, 0.95);
  addBeam(wood, toW(0.33, seatY, -0.36), toW(0.33, 2.38, -0.49), 0.048, 0.054, woodDark, 0.95);
  for (let b = 0; b < 5; b++) {
    const bt = b / 4;
    addBeam(wood, toW(-0.38, lerp(1.88, 2.34, bt), lerp(-0.38, -0.48, bt)), toW(0.38, lerp(1.88, 2.34, bt), lerp(-0.38, -0.48, bt)), 0.024, 0.070, jitterColor(woodBleach, 0.10, rng), 0.95);
  }
  for (const sx of [-1, 1]) {
    addBeam(wood, toW(sx * 0.41, armY, -0.42), toW(sx * 0.41, armY, 0.44), 0.10, 0.030, woodBleach, 0.95);
    addBeam(wood, toW(sx * 0.39, seatY, 0.05), toW(sx * 0.39, armY - 0.01, 0.05), 0.044, 0.044, woodMid, 0.95);
  }
  addCurvedTube(
    metal,
    Array.from({ length: 10 }, (_, k) => {
      const a = (k / 10) * Math.PI * 2;
      return toW(0.49 + Math.cos(a) * 0.055, armY - 0.01, 0.32 + Math.sin(a) * 0.055);
    }),
    0.006, 5, ironRust, true, false
  );

  addBeam(wood, toW(-0.42, legTopY, -0.43), toW(0.42, legTopY, -0.43), 0.058, 0.066, woodMid, 0.95);
  addBeam(wood, toW(-0.42, legTopY, 0.43), toW(0.42, legTopY, 0.43), 0.058, 0.066, woodMid, 0.95);
  addBeam(wood, toW(-0.41, eaveY, -0.52), toW(-0.41, eaveY, 0.52), 0.058, 0.066, woodMid, 0.95);
  addBeam(wood, toW(0.41, eaveY, -0.52), toW(0.41, eaveY, 0.52), 0.058, 0.066, woodMid, 0.95);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBeam(wood, toW(sx * 0.39, 2.34, sz * 0.40), toW(sx * 0.22, legTopY, sz * 0.40), 0.036, 0.036, woodMid, 0.95);
      addBeam(wood, toW(sx * 0.39, 2.34, sz * 0.40), toW(sx * 0.39, eaveY, sz * 0.22), 0.036, 0.036, woodMid, 0.95);
    }
  }

  addBeam(wood, toW(0, ridgeY, -0.58), toW(0, ridgeY, 0.58), 0.056, 0.066, woodDark, 0.95);
  for (const rzPos of [-0.52, -0.17, 0.17, 0.52]) {
    addBeam(wood, toW(-0.56, eaveY - 0.05, rzPos), toW(0, ridgeY, rzPos), 0.044, 0.052, woodMid, 0.95);
    addBeam(wood, toW(0.56, eaveY - 0.05, rzPos), toW(0, ridgeY, rzPos), 0.044, 0.052, woodMid, 0.95);
  }
  const plankRows = 6;
  for (const side of [-1, 1]) {
    for (let p = 0; p < plankRows; p++) {
      const t = p / (plankRows - 1);
      const lx = side * lerp(0.045, 0.57, t);
      const ly = lerp(ridgeY + 0.025, eaveY - 0.04, t);
      const slopeAng = side * Math.atan2(ridgeY - (eaveY - 0.04), 0.56);
      const upH = [-Math.sin(slopeAng), Math.cos(slopeAng), 0];
      const upW = [upH[0] * Math.cos(rotY), upH[1], -upH[0] * Math.sin(rotY)];
      const warpZ = (side === 1 && p === 4) ? 0.04 : 0.0;
      addBeam(
        wood,
        toW(lx + warpZ * 0.4, ly, -0.58),
        toW(lx - warpZ * 0.4, ly - warpZ * 0.3, 0.58),
        0.116,
        0.020,
        jitterColor(p % 2 === 0 ? woodBleach : woodMid, 0.12, rng),
        0.95,
        upW
      );
    }
  }

  const buoyCx = -0.52;
  const buoyCy = 1.24;
  const buoyCz = 0.04;
  const buoyR = 0.30;
  const tubeR = 0.068;

  addCurvedTube(
    metal,
    [
      toW(-0.45, buoyCy + buoyR + 0.05, buoyCz),
      toW(-0.53, buoyCy + buoyR + 0.05, buoyCz),
      toW(-0.56, buoyCy + buoyR - 0.01, buoyCz),
      toW(-0.51, buoyCy + buoyR - 0.04, buoyCz),
    ],
    0.010, 6, ironRust, false, true
  );

  const buoyRed = clothTint([0.34, 0.052, 0.022]);
  const buoyWhite = clothTint([0.34, 0.30, 0.24]);
  const ropeHemp = clothTint([0.20, 0.16, 0.10]);

  const torusSegs = 16;
  const ringPts = [];
  for (let i = 0; i < torusSegs; i++) {
    const a = (i / torusSegs) * Math.PI * 2;
    ringPts.push(toW(buoyCx - Math.sin(a) * 0.028, buoyCy + Math.sin(a) * buoyR, buoyCz + Math.cos(a) * buoyR));
  }
  addCurvedTube(
    cloth,
    ringPts,
    tubeR,
    12,
    (_, idx) => {
      const quad = Math.floor(((idx + 1) % torusSegs) / 4) % 2;
      return quad === 0 ? jitterColor(buoyRed, 0.08, rng) : jitterColor(buoyWhite, 0.08, rng);
    },
    true,
    false,
    2.6
  );

  const ropePts = [];
  for (let i = 0; i < torusSegs; i++) {
    const a = (i / torusSegs) * Math.PI * 2;
    const scallop = 1.0 + 0.14 * Math.abs(Math.sin(a * 2));
    const rOut = (buoyR + tubeR * 0.92) * scallop;
    ropePts.push(toW(buoyCx - Math.sin(a) * 0.028 - 0.012, buoyCy + Math.sin(a) * rOut, buoyCz + Math.cos(a) * rOut));
  }
  addCurvedTube(cloth, ropePts, 0.011, 6, ropeHemp, true, false, 3.0);

  wood.setLightmap(prevWoodLM);
  metal.setLightmap(prevMetalLM);
  cloth.setLightmap(prevClothLM);
}

// ============================================================================
// 3. CANTILEVERED 1930s ART DECO CONCRETE DIVING PLATFORM (`B5` Crisp World UVs!)
//    (Continuous seamless world-meter triplanar UV projection at `1.35` repeats/m
//     across every pier slice, curved haunch & cantilevered deck slab -> razor-sharp
//     poured concrete grain in `diving_mural` close-up with ZERO slice seams!)
// ============================================================================
export function addDivingPlatform(concrete, metal, x, deckY, z, rotY = 0) {
  const prevMetalLM = metal.lightmapEnabled;
  metal.setLightmap(false);

  const { toW } = makeXform(x, deckY, z, rotY);
  const cLight = [0.88, 0.84, 0.76];
  const cMid = [0.78, 0.74, 0.66];
  const cDark = [0.64, 0.60, 0.54];
  const ironRust = [0.036, 0.024, 0.018];
  const ironWarm = [0.085, 0.042, 0.022];

  // Continuous world-meter triplanar quad emitter (eliminates trapezoidal UV skew & 0.45x blur!)
  const addWorldConcreteQuad = (p0, p1, p2, p3, col, uvScale = 1.35, recordLM = true) => {
    const e1 = sub3(p1, p0);
    const e2 = sub3(p3, p0);
    const fn = norm3(cross3(e1, e2));
    const ax = Math.abs(fn[0]), ay = Math.abs(fn[1]), az = Math.abs(fn[2]);
    const projUV = (p) => {
      if (ax >= ay && ax >= az) return [p[2] * uvScale, p[1] * uvScale];
      if (ay >= ax && ay >= az) return [p[0] * uvScale, p[2] * uvScale];
      return [p[0] * uvScale, p[1] * uvScale];
    };
    const uv0 = projUV(p0), uv1 = projUV(p1), uv2 = projUV(p2), uv3 = projUV(p3);
    const i0 = concrete.addVertex(p0[0], p0[1], p0[2], fn[0], fn[1], fn[2], uv0[0], uv0[1], col[0], col[1], col[2]);
    const i1 = concrete.addVertex(p1[0], p1[1], p1[2], fn[0], fn[1], fn[2], uv1[0], uv1[1], col[0], col[1], col[2]);
    const i2 = concrete.addVertex(p2[0], p2[1], p2[2], fn[0], fn[1], fn[2], uv2[0], uv2[1], col[0], col[1], col[2]);
    const i3 = concrete.addVertex(p3[0], p3[1], p3[2], fn[0], fn[1], fn[2], uv3[0], uv3[1], col[0], col[1], col[2]);
    concrete.addTri(i0, i1, i2);
    concrete.addTri(i0, i2, i3);
    if (recordLM && concrete.lightmapEnabled) {
      const uW = 0.5 * (Math.hypot(e1[0], e1[1], e1[2]) + Math.hypot(p2[0] - p3[0], p2[1] - p3[1], p2[2] - p3[2]));
      const vW = 0.5 * (Math.hypot(e2[0], e2[1], e2[2]) + Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]));
      if (uW * vW >= 0.045 && uW >= 0.06 && vW >= 0.06) {
        concrete.charts.push({ startV: i0, count: 4, w: uW, h: vW, lu: [0, 1, 1, 0], lv: [0, 0, 1, 1] });
      }
    }
  };

  const topY = 2.94;
  const concUV = 1.35;

  concrete.addBox(...toW(0, 0.095, -0.75), 1.82, 0.21, 4.00, cMid, concUV, rotY);
  concrete.addBox(...toW(0, 0.26, -0.05), 1.52, 0.14, 2.15, cLight, concUV, rotY);

  const pierSlices = 8;
  const pierProfile = (t) => {
    const y = lerp(0.32, 2.68, t);
    const halfW = lerp(0.66, 0.52, Math.sin(t * Math.PI * 0.65)) + Math.pow(t, 2.1) * 0.34;
    const zBack = lerp(-0.62, -0.48, t);
    const zFront = lerp(0.54, 1.66, Math.pow(t, 1.32));
    return { y, halfW, zBack, zFront };
  };

  for (let i = 0; i < pierSlices; i++) {
    const s0 = pierProfile(i / pierSlices);
    const s1 = pierProfile((i + 1) / pierSlices);
    const col = i % 2 === 0 ? cLight : cMid;

    const pBL0 = toW(-s0.halfW, s0.y, s0.zBack), pBR0 = toW(s0.halfW, s0.y, s0.zBack);
    const pFL0 = toW(-s0.halfW * 0.88, s0.y, s0.zFront), pFR0 = toW(s0.halfW * 0.88, s0.y, s0.zFront);
    const pBL1 = toW(-s1.halfW, s1.y, s1.zBack), pBR1 = toW(s1.halfW, s1.y, s1.zBack);
    const pFL1 = toW(-s1.halfW * 0.88, s1.y, s1.zFront), pFR1 = toW(s1.halfW * 0.88, s1.y, s1.zFront);

    addWorldConcreteQuad(pFL0, pFR0, pFR1, pFL1, cLight, concUV);
    addWorldConcreteQuad(pBR0, pBL0, pBL1, pBR1, cMid, concUV);
    addWorldConcreteQuad(pBL0, pFL0, pFL1, pBL1, col, concUV);
    addWorldConcreteQuad(pFR0, pBR0, pBR1, pFR1, col, concUV);
  }

  const prevConcLM = concrete.lightmapEnabled;
  concrete.setLightmap(false);
  for (const side of [-1, 1]) {
    for (const zOff of [-0.20, 0.18]) {
      addBeam(concrete, toW(side * 0.62, 0.34, zOff), toW(side * 0.72, 2.58, zOff + 0.36), 0.095, 0.11, cLight, concUV);
    }
  }
  concrete.setLightmap(prevConcLM);

  const slabSegs = 9;
  const slabZ0 = -0.96;
  const slabZ1 = 3.35;
  const slabProfile = (t) => {
    const lz = lerp(slabZ0, slabZ1, t);
    const noseTaper = t > 0.88 ? lerp(1.0, 0.68, (t - 0.88) / 0.12) : 1.0;
    const halfW = lerp(0.86, 0.74, t) * noseTaper;
    const haunch = Math.exp(-Math.pow((lz - 0.65) / 1.25, 2)) * 0.32;
    const botY = topY - (0.22 + haunch);
    return { lz, halfW, botY };
  };

  for (let i = 0; i < slabSegs; i++) {
    const a = slabProfile(i / slabSegs);
    const b = slabProfile((i + 1) / slabSegs);

    const tL0 = toW(-a.halfW, topY, a.lz), tR0 = toW(a.halfW, topY, a.lz);
    const tL1 = toW(-b.halfW, topY, b.lz), tR1 = toW(b.halfW, topY, b.lz);
    const bL0 = toW(-a.halfW * 0.94, a.botY, a.lz), bR0 = toW(a.halfW * 0.94, a.botY, a.lz);
    const bL1 = toW(-b.halfW * 0.94, b.botY, b.lz), bR1 = toW(b.halfW * 0.94, b.botY, b.lz);

    addWorldConcreteQuad(tR0, tL0, tL1, tR1, cLight, concUV);
    addWorldConcreteQuad(bL0, bR0, bR1, bL1, cDark, concUV);
    addWorldConcreteQuad(bL0, bL1, tL1, tL0, cLight, concUV);
    addWorldConcreteQuad(bR1, bR0, tR0, tR1, cLight, concUV);

    if (i === 0) addWorldConcreteQuad(bR0, bL0, tL0, tR0, cMid, concUV);
    if (i === slabSegs - 1) addWorldConcreteQuad(bL1, bR1, tR1, tL1, cLight, concUV);
  }

  concrete.setLightmap(false);
  for (const side of [-1, 1]) {
    addBeam(concrete, toW(side * 0.79, topY + 0.065, -0.92), toW(side * 0.71, topY + 0.065, 2.25), 0.13, 0.13, cLight, concUV);
  }
  for (let r = 0; r < 8; r++) {
    const rz = lerp(1.75, 3.20, r / 7);
    concrete.addBox(...toW(0, topY + 0.014, rz), 0.86, 0.026, 0.15, [0.46, 0.39, 0.30], 1.5, rotY);
  }

  const stepCount = 11;
  const stairStartZ = -2.74;
  const stairEndZ = -0.96;
  addBeam(concrete, toW(0, 0.18, stairStartZ + 0.12), toW(0, topY - 0.24, stairEndZ), 1.02, 0.34, cMid, concUV);

  for (let s = 0; s < stepCount; s++) {
    const t0 = s / stepCount;
    const t1 = (s + 1) / stepCount;
    const y0 = lerp(0.20, topY, t0);
    const y1 = lerp(0.20, topY, t1);
    const z0 = lerp(stairStartZ, stairEndZ, t0);
    const z1 = lerp(stairStartZ, stairEndZ, t1);
    const stepH = y1 - y0;
    const stepD = z1 - z0;
    concrete.addBox(...toW(0, y0 + stepH * 0.5, (z0 + z1) * 0.5), 1.14, stepH, stepD, cMid, concUV, rotY);
    concrete.addBox(...toW(0, y1 - 0.018, (z0 + z1) * 0.5 - 0.018), 1.18, 0.036, stepD + 0.036, cLight, concUV, rotY);
  }
  concrete.setLightmap(prevConcLM);

  const railH = 0.92;
  const railR = 0.022;
  for (const side of [-1, 1]) {
    const lxStair = side * 0.55;
    const lxTop = side * 0.77;

    const topRail = [
      toW(lxStair, 0.52, stairStartZ - 0.08),
      toW(lxStair, 0.92, stairStartZ - 0.06),
      toW(lxStair, 1.12, stairStartZ + 0.04),
      toW(lxStair, topY + railH, stairEndZ),
      toW(lxTop, topY + railH, -0.58),
      toW(lxTop, topY + railH, 1.75),
      toW(lxTop, topY + railH * 0.92, 1.94),
      toW(lxTop, topY + railH * 0.68, 2.06),
      toW(lxTop, topY + railH * 0.36, 2.10),
      toW(lxTop, topY + 0.08, 2.10),
    ];
    addCurvedTube(metal, topRail, railR, 8, (_, idx) => (idx % 3 === 1 ? ironWarm : ironRust), false, true);

    const midRail = [
      toW(lxStair, 0.64, stairStartZ),
      toW(lxStair, topY + railH * 0.50, stairEndZ),
      toW(lxTop, topY + railH * 0.50, -0.58),
      toW(lxTop, topY + railH * 0.50, 2.08),
    ];
    addCurvedTube(metal, midRail, railR * 0.82, 7, ironRust, false, true);

    for (const st of [0.04, 0.36, 0.68, 0.98]) {
      const sy = lerp(0.20, topY, st);
      const sz = lerp(stairStartZ, stairEndZ, st);
      const pBot = toW(lxStair, sy, sz);
      const pTop = toW(lxStair, sy + railH, sz);
      metal.addTube(pBot, pTop, railR * 0.88, 7, ironRust);
      metal.addCylinder(pBot[0], pBot[1], pBot[2], 0.044, 0.038, 0.022, 8, ironWarm, 1.0, true, false);
    }
    for (const pz of [-0.58, 0.20, 0.98, 1.75]) {
      const pBot = toW(lxTop, topY + 0.08, pz);
      const pTop = toW(lxTop, topY + railH, pz);
      metal.addTube(pBot, pTop, railR * 0.88, 7, ironRust);
      metal.addCylinder(pBot[0], pBot[1], pBot[2], 0.046, 0.040, 0.024, 8, ironWarm, 1.0, true, false);
    }
  }

  metal.setLightmap(prevMetalLM);
}

// ============================================================================
// 4. FOREGROUND WORN BRICK-RED CANVAS DUFFEL BAG (`cloth` PBR!), MUDDY HOSE &
//    3x DENSER MULTI-SCALE FOREGROUND DEBRIS (`C2`, ALL SUNK `-6..10mm` INTO DECK!)
// ============================================================================
export function addForegroundDuffelAndDebris(cloth, metal, concrete, wood, x, baseY, z, rotY = 0) {
  const prevClothLM = cloth.lightmapEnabled;
  const prevMetalLM = metal.lightmapEnabled;
  const prevConcLM = concrete.lightmapEnabled;
  const prevWoodLM = wood.lightmapEnabled;

  const plankWarm = resolveWoodCol(wood, [0.165, 0.105, 0.055]);
  const plankDark = resolveWoodCol(wood, [0.115, 0.072, 0.038]);

  cloth.setLightmap(false);
  metal.setLightmap(false);
  concrete.setLightmap(false);
  wood.setLightmap(false);

  const { toW } = makeXform(x, baseY, z, rotY);
  const rng = mulberry32(((Math.round(x * 73) ^ Math.round(z * 179)) >>> 0) + 5050);

  // --------------------------------------------------------------------------
  // A. Worn Brick-Red / Dark Burnt-Rust Woven Canvas Duffel Bag (`cloth` PBR,
  //    `[0.40, 0.11, 0.05]` -> `[0.16, 0.05, 0.02]`, stitched piping seams,
  //    side pocket, brass zipper track, black webbing straps, sunk `-10mm`!)
  // --------------------------------------------------------------------------
  const bagXform = makeXform(...toW(-0.36, -0.010, -0.06), rotY + 0.44);
  const bW = bagXform.toW;
  const bagBrickRed = [0.40, 0.11, 0.05];
  const bagCreaseDark = [0.16, 0.05, 0.02];
  const bagSeamDark = [0.10, 0.032, 0.016];
  const bagMortarScuff = [0.32, 0.24, 0.18];
  const strapBlack = clothTint([0.014, 0.014, 0.016]);
  const leatherGrip = clothTint([0.075, 0.034, 0.016]);
  const brassZip = [0.30, 0.22, 0.10];

  const axSegs = 28;
  const radSegs = 26;
  const bagLen = 0.76;

  const bagSurfacePt = (v, ang) => {
    const lx = (v - 0.5) * bagLen;
    const endCap = Math.pow(Math.max(0.0, Math.sin(v * Math.PI)), 0.30);
    // Welted end-cap piping ridges at v=0.09, 0.91 + webbing strap cinch at v=0.22, 0.78
    const piping = 1.0 + 0.042 * (Math.exp(-Math.pow((v - 0.09) / 0.018, 2)) + Math.exp(-Math.pow((v - 0.91) / 0.018, 2)));
    const cinch = 1.0 - 0.068 * (Math.exp(-Math.pow((v - 0.22) / 0.038, 2)) + Math.exp(-Math.pow((v - 0.78) / 0.038, 2)));
    const crinkle =
      1.0 +
      0.062 * (triFold(v * 3.8 + ang * 0.65 + 0.24) - 0.5) +
      0.038 * Math.cos(v * 13.5 - ang * 3.0 - 0.8);
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const topSlump = sa > 0.10 ? 0.036 * Math.pow(sa, 1.4) * Math.sin(v * Math.PI) : 0.0;
    const shapeMod = endCap * piping * cinch * crinkle;
    const rx = 0.192 * shapeMod;
    const ry = 0.152 * shapeMod;

    const rawY = 0.132 + sa * ry - topSlump - 0.018 * Math.sin(v * Math.PI);
    const flatY = rawY < 0.016 ? Math.max(0.0, rawY) * 0.22 : rawY;
    const bulgeZ = ca * rx * (sa < 0 ? 1.18 : 0.95) + Math.sin(v * Math.PI) * 0.032;
    return bW(lx, flatY, bulgeZ);
  };

  const bagGrid = [];
  for (let iv = 0; iv <= axSegs; iv++) {
    const v = iv / axSegs;
    const row = [];
    for (let ir = 0; ir <= radSegs; ir++) {
      const ang = ((ir % radSegs) / radSegs) * Math.PI * 2;
      row.push(bagSurfacePt(v, ang));
    }
    bagGrid.push(row);
  }
  addSmoothMeshGrid(
    cloth,
    bagGrid,
    (u, v) => {
      const ang = u * Math.PI * 2;
      const sa = Math.sin(ang);
      const foldCrest = triFold(v * 3.8 + ang * 0.65 + 0.24);
      const isPiping = Math.abs(v - 0.09) < 0.020 || Math.abs(v - 0.91) < 0.020;
      const isZipWelt = Math.abs(ang - (Math.PI * 0.5 + 0.14)) < 0.09 && v > 0.14 && v < 0.86;
      if (isPiping || isZipWelt) return bagSeamDark;

      const bottomGrime = clamp((-sa + 0.05) * 0.95, 0, 0.92);
      const dustScuff = Math.pow(0.5 + 0.5 * Math.sin(v * 7.1 + 1.3) * Math.cos(ang * 2.0 - 0.5), 2.6) * Math.max(0, sa);
      let c = mixCol(bagCreaseDark, bagBrickRed, clamp(0.28 + 0.72 * foldCrest * Math.max(0.18, 0.55 + 0.45 * sa), 0, 1));
      c = mixCol(c, bagMortarScuff, dustScuff * 0.42);
      c = mixCol(c, bagCreaseDark, bottomGrime);
      return c;
    },
    5.6, // High-frequency wrapped canvas weave UVs so `cloth_normal.webp` fabric weave pops!
    true,
    { closedU: true, uvScaleV: 4.8 }
  );

  // Sculpted Side Zippered Cargo Pocket on camera-facing flank (`cloth` PBR!)
  const pktRows = 7, pktCols = 10;
  const pktGrid = [];
  for (let r = 0; r <= pktRows; r++) {
    const pv = r / pktRows;
    const row = [];
    for (let c = 0; c <= pktCols; c++) {
      const pu = c / pktCols;
      const vBag = lerp(0.30, 0.70, pu);
      const angBag = lerp(-0.18, 0.52, pv);
      const baseP = bagSurfacePt(vBag, angBag);
      const dome = Math.sin(pu * Math.PI) * Math.sin(pv * Math.PI);
      const nOut = bagXform.vecW(0, Math.sin(angBag) * 0.4, Math.cos(angBag));
      const bump = 0.004 + Math.pow(dome, 0.65) * 0.032;
      row.push([baseP[0] + nOut[0] * bump, baseP[1] + nOut[1] * bump, baseP[2] + nOut[2] * bump]);
    }
    pktGrid.push(row);
  }
  addSmoothMeshGrid(
    cloth,
    pktGrid,
    (pu, pv) => (pv > 0.84 ? bagSeamDark : mixCol(bagCreaseDark, bagBrickRed, 0.35 + 0.55 * Math.sin(pu * Math.PI) * pv)),
    3.4,
    false
  );

  // Stitched end-piping cords (`v = 0.09, 0.91`) + heavy black webbing cinch straps (`v = 0.22, 0.78`)
  for (const vPipe of [0.09, 0.91]) {
    const pipePts = [];
    for (let ir = 0; ir < radSegs; ir++) {
      pipePts.push(bagSurfacePt(vPipe, (ir / radSegs) * Math.PI * 2));
    }
    addCurvedTube(cloth, pipePts, 0.0055, 5, bagSeamDark, true, false, 4.0);
  }
  for (const uBand of [0.22, 0.78]) {
    const bandPts = [];
    for (let ir = 0; ir < radSegs; ir++) {
      const ang = (ir / radSegs) * Math.PI * 2;
      const p = bagSurfacePt(uBand, ang);
      bandPts.push([p[0], p[1] + Math.max(0, Math.sin(ang)) * 0.004, p[2]]);
    }
    addCurvedTube(cloth, bandPts, 0.0125, 6, strapBlack, true, false, 3.6);
  }

  // Dual stitched zipper welts + tarnished brass zipper track & pull tab
  const zipPts = [], weltL = [], weltR = [];
  for (let k = 0; k <= 12; k++) {
    const u = lerp(0.14, 0.86, k / 12);
    const p = bagSurfacePt(u, Math.PI * 0.5 + 0.14);
    const pL = bagSurfacePt(u, Math.PI * 0.5 + 0.08);
    const pR = bagSurfacePt(u, Math.PI * 0.5 + 0.20);
    zipPts.push([p[0], p[1] + 0.005, p[2]]);
    weltL.push([pL[0], pL[1] + 0.004, pL[2]]);
    weltR.push([pR[0], pR[1] + 0.004, pR[2]]);
  }
  addCurvedTube(cloth, weltL, 0.005, 5, bagSeamDark, false, true, 4.0);
  addCurvedTube(cloth, weltR, 0.005, 5, bagSeamDark, false, true, 4.0);
  addCurvedTube(metal, zipPts.slice(1, 11), 0.0055, 5, brassZip, false, true);
  metal.addBox(zipPts[4][0], zipPts[4][1] + 0.006, zipPts[4][2], 0.022, 0.010, 0.014, brassZip, 1.0, rotY + 0.44);

  const handle1 = [];
  const handle2 = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    const lx = lerp(-0.15, 0.15, t);
    const arch = Math.sin(t * Math.PI);
    handle1.push(bW(lx, 0.242 + arch * 0.092, 0.052 + arch * 0.036));
    handle2.push(bW(lx, 0.215 + arch * 0.030, -0.095 - arch * 0.118));
  }
  addCurvedTube(cloth, handle1, (_, idx) => (idx >= 3 && idx <= 5 ? 0.017 : 0.012), 6, (_, idx) => (idx >= 3 && idx <= 4 ? leatherGrip : strapBlack), false, true, 3.4);
  addCurvedTube(cloth, handle2, 0.012, 6, strapBlack, false, true, 3.4);

  // Brass end D-rings + coiled matte black webbing shoulder strap sunk flush onto concrete deck (`y = +0.004m`!)
  for (const endS of [-0.36, 0.36]) {
    const dp = bW(endS, 0.125, 0.02);
    metal.addCylinder(dp[0], dp[1], dp[2], 0.018, 0.018, 0.008, 8, brassZip, 1.0, true, true);
  }
  const trailStrap = [
    bW(-0.36, 0.125, 0.02),
    bW(-0.46, 0.012, 0.14),
    bW(-0.58, 0.010, 0.28),
    bW(-0.48, 0.010, 0.45),
    bW(-0.20, 0.010, 0.52),
    bW(0.10, 0.010, 0.40),
    bW(0.28, 0.012, 0.25),
    bW(0.36, 0.125, 0.02),
  ];
  addCurvedTube(cloth, trailStrap, 0.014, 6, strapBlack, false, true, 3.6);
  const extraCoil1 = [
    toW(-0.92, 0.004, 0.18),
    toW(-1.14, 0.004, 0.06),
    toW(-1.26, 0.004, 0.22),
    toW(-1.08, 0.004, 0.40),
    toW(-0.88, 0.004, 0.30),
  ];
  addCurvedTube(cloth, extraCoil1, 0.0125, 6, strapBlack, true, false, 3.6);

  // Heavily Desaturated Muddy-Ochre & Soot-Black Spiral Suction Hose (`[0.32,0.25,0.09]` / `[0.035,0.035,0.035]`, sunk `-6mm`!)
  const hoseMudOchre = [0.32, 0.25, 0.09];
  const hoseGrime = [0.15, 0.12, 0.06];
  const hoseSootBlack = [0.035, 0.035, 0.035];
  const hoseCtrl = [
    toW(0.14, 0.036, -0.52),
    toW(0.28, 0.036, -0.26),
    toW(0.19, 0.036, 0.00),
    toW(0.31, 0.036, 0.26),
    toW(0.47, 0.036, 0.46),
    toW(0.36, 0.038, 0.68),
    toW(0.18, 0.036, 0.84),
  ];
  const hoseSubSegs = 32;
  const hosePts = [];
  for (let i = 0; i <= hoseSubSegs; i++) {
    const ft = (i / hoseSubSegs) * (hoseCtrl.length - 1);
    const idx = Math.min(hoseCtrl.length - 2, Math.floor(ft));
    const frac = ft - idx;
    const pA = hoseCtrl[Math.max(0, idx - 1)];
    const pB = hoseCtrl[idx];
    const pC = hoseCtrl[idx + 1];
    const pD = hoseCtrl[Math.min(hoseCtrl.length - 1, idx + 2)];
    const f2 = frac * frac, f3 = f2 * frac;
    const cr = (k) => 0.5 * (
      (2 * pB[k]) +
      (-pA[k] + pC[k]) * frac +
      (2 * pA[k] - 5 * pB[k] + 4 * pC[k] - pD[k]) * f2 +
      (-pA[k] + 3 * pB[k] - 3 * pC[k] + pD[k]) * f3
    );
    hosePts.push([cr(0), cr(1), cr(2)]);
  }
  addCurvedTube(
    cloth,
    hosePts,
    (_, idx) => (idx % 2 === 0 ? 0.042 : 0.036),
    10,
    (t, idx, ang, _rIdx, nrm) => {
      const isOchre = Math.floor(idx / 2) % 2 === 0;
      if (!isOchre) return hoseSootBlack;
      const mud = clamp(0.45 - 0.45 * (nrm ? nrm[1] : 0) + 0.35 * Math.sin(t * 19.0 + ang * 2.0), 0, 0.88);
      return mixCol(hoseMudOchre, hoseGrime, mud);
    },
    false,
    true,
    4.2,
    false
  );
  for (const [endA, endB] of [[hosePts[0], hosePts[1]], [hosePts[hosePts.length - 1], hosePts[hosePts.length - 2]]]) {
    const dir = norm3(sub3(endA, endB));
    const tip = add3(endA, scale3(dir, 0.044));
    addCurvedTube(metal, [endA, tip], 0.045, 10, [0.11, 0.095, 0.08], false, true);
    addCurvedTube(metal, [tip, add3(tip, scale3(dir, 0.008))], 0.032, 10, [0.008, 0.008, 0.010], false, true);
  }

  // Dusty Worn Brown Leather Satchel (sunk `-6mm` into deck)
  const leatherMid = clothTint([0.105, 0.048, 0.022]);
  const leatherLight = clothTint([0.140, 0.068, 0.032]);
  const leatherDark = clothTint([0.042, 0.019, 0.010]);
  const sxf = makeXform(...toW(0.76, -0.006, 0.32), rotY - 0.36);
  const sW = sxf.toW;

  addCurvedTube(
    cloth,
    [sW(-0.20, 0.064, 0), sW(-0.08, 0.072, 0.01), sW(0.08, 0.070, -0.01), sW(0.20, 0.062, 0)],
    (_, i) => (i === 1 || i === 2 ? 0.084 : 0.068),
    12,
    leatherMid,
    false,
    true,
    3.2
  );
  const flapGrid = [];
  for (let r = 0; r <= 6; r++) {
    const vt = r / 6;
    const row = [];
    for (let c = 0; c <= 8; c++) {
      const ut = (c / 8 - 0.5) * 0.36;
      const fy = 0.138 * Math.cos(vt * 1.25) + 0.016;
      const fz = -0.05 + Math.sin(vt * 1.35) * 0.120;
      row.push(sW(ut, Math.max(0.008, fy), fz));
    }
    flapGrid.push(row);
  }
  addSmoothThickClothGrid(cloth, flapGrid, (u) => mixCol(leatherMid, leatherLight, Math.sin(u * Math.PI) * 0.55), 0.008, 0.80, 3.2);
  for (const bx of [-0.11, 0.11]) {
    addBeam(cloth, sW(bx, 0.118, 0.03), sW(bx, 0.014, 0.105), 0.024, 0.007, leatherDark, 2.8);
    const bp = sW(bx, 0.056, 0.080);
    metal.addBox(bp[0], bp[1], bp[2], 0.032, 0.026, 0.012, brassZip, 1.0, rotY - 0.36);
  }
  addCurvedTube(cloth, [sW(-0.07, 0.146, -0.01), sW(0, 0.180, -0.01), sW(0.07, 0.146, -0.01)], 0.010, 6, leatherDark, false, true, 3.0);

  // Sunk Weathered Wooden Planks & Broken Lath Splinters (`y = +0.006m`, embedded `-6mm` into concrete deck!)
  const boardDefs = [
    [0.45, 0.16, 0.72, 0.80, 0.105, plankWarm],
    [-1.02, 0.44, -0.48, 0.82, 0.092, plankDark],
    [-0.82, -0.56, -0.18, -0.42, 0.078, plankWarm],
    [-1.68, 0.08, -1.12, 0.44, 0.096, plankWarm],
    [1.06, -0.42, 1.54, -0.10, 0.088, plankDark],
    [-2.05, 0.58, -1.38, 0.92, 0.082, plankDark],
    [-0.24, 0.86, 0.36, 1.24, 0.074, plankWarm],
  ];
  for (const [xA, zA, xB, zB, bw, bCol] of boardDefs) {
    addBeam(wood, toW(xA, 0.006, zA), toW(xB, 0.006, zB), bw, 0.022, bCol, 1.05);
  }

  // Low mortar/grit drifts sunk `-6mm` into deck
  const dirtSpots = [
    { lx: -0.58, lz:  0.26, rx: 0.62, rz: 0.48, h: 0.026, col: [0.28, 0.25, 0.21] },
    { lx:  0.14, lz:  0.42, rx: 0.54, rz: 0.42, h: 0.024, col: [0.24, 0.22, 0.18] },
    { lx:  0.68, lz: -0.14, rx: 0.60, rz: 0.46, h: 0.026, col: [0.30, 0.27, 0.22] },
    { lx: -1.35, lz: -0.18, rx: 0.74, rz: 0.56, h: 0.028, col: [0.26, 0.23, 0.19] },
    { lx: -1.95, lz:  0.62, rx: 0.78, rz: 0.58, h: 0.026, col: [0.25, 0.22, 0.18] },
  ];
  for (let d = 0; d < dirtSpots.length; d++) {
    const ds = dirtSpots[d];
    const dp = toW(ds.lx, -0.006, ds.lz);
    if (z > 13.0 && dp[2] < 13.18) continue;
    addSmoothRubbleMound(concrete, dp[0], dp[1], dp[2], ds.rx, ds.rz, ds.h, 710 + d * 29, ds.col, 1.2);
  }

  // Safe foreground deck sampler: covers `x: -2.6..+2.0, z: -1.4..+1.8` local around duffel,
  // strictly staying on the South deck apron (`wp[2] >= 13.16`) & clear of camera stand!
  const sampleForegroundDeck = (minLX, maxLX, minLZ, maxLZ) => {
    for (let t = 0; t < 14; t++) {
      const lx = lerp(minLX, maxLX, rng());
      const lz = lerp(minLZ, maxLZ, rng());
      if (Math.hypot(lx + 0.36, lz + 0.06) < 0.35) continue; // Clear of duffel core
      const wp = toW(lx, 0, lz);
      if (z > 13.0 && wp[2] < 13.16) continue; // Never spill over pool coping edge `Z = 13.06`!
      if (Math.hypot(wp[0] - 3.95, wp[2] - 16.35) < 0.75) continue; // Clear of near camera foot
      return wp;
    }
    return toW(-0.95 - rng() * 1.1, 0, 0.30 + rng() * 1.1);
  };

  // 18 Broken Wooden Lath Splinters sunk `-6mm` into deck (`wood`)
  for (let sp = 0; sp < 18; sp++) {
    const wp = sampleForegroundDeck(-2.4, 1.9, -1.2, 1.8);
    const sAng = rng() * Math.PI * 2;
    const hLen = 0.11 + rng() * 0.22;
    const pA = [wp[0] - Math.cos(sAng) * hLen, baseY + 0.003, wp[2] - Math.sin(sAng) * hLen];
    const pB = [wp[0] + Math.cos(sAng) * hLen, baseY + 0.004, wp[2] + Math.sin(sAng) * hLen];
    if (z > 13.0 && (pA[2] < 13.14 || pB[2] < 13.14)) continue;
    addBeam(wood, pA, pB, 0.026 + rng() * 0.028, 0.014, jitterColor(sp % 2 === 0 ? plankWarm : plankDark, 0.16, rng), 1.15);
  }

  // 22 Curled Damp Dirty Torn Paper Sheets hugging the concrete deck (`cloth` PBR, sunk `-2mm` at edges -> zero float!)
  for (let pp = 0; pp < 22; pp++) {
    const wp = sampleForegroundDeck(-2.3, 1.8, -1.1, 1.75);
    const pRot = rng() * Math.PI * 2;
    const pw = 0.10 + rng() * 0.13, pd = 0.12 + rng() * 0.15;
    const pxf = makeXform(wp[0], baseY, wp[2], pRot);
    const pCol = clothTint(jitterColor(pp % 3 === 0 ? [0.24, 0.21, 0.16] : pp % 2 === 0 ? [0.30, 0.27, 0.21] : [0.18, 0.15, 0.11], 0.14, rng));
    const pg = [];
    for (let r = 0; r <= 3; r++) {
      const row = [];
      for (let c = 0; c <= 4; c++) {
        const u = c / 4, v = r / 3;
        const edgeCurl = 0.005 * Math.pow(u, 2.2) * Math.sin(v * Math.PI);
        row.push(pxf.toW((u - 0.5) * pw, 0.001 + edgeCurl, (v - 0.5) * pd));
      }
      pg.push(row);
    }
    addSmoothThickClothGrid(cloth, pg, (u, v) => mixCol(pCol, scale3(pCol, 0.65), triFold(u * 2.5 + v * 2.0) * 0.5), 0.002, 0.85, 3.2);
  }

  // 195 Fallen Brown / Ochre Dry Leaves (`3x` denser, hugging `baseY`!)
  const leafDark = clothTint([0.068, 0.034, 0.015]);
  const leafAmber = clothTint([0.140, 0.076, 0.025]);
  for (let lf = 0; lf < 195; lf++) {
    const wp = lf < 130
      ? sampleForegroundDeck(-2.3, 1.9, -1.15, 1.80)
      : sampleForegroundDeck(-3.4, 2.4, -1.20, 2.20);
    addCurledLeaf(cloth, wp[0], baseY - 0.0005, wp[2], 0.042 + rng() * 0.048, 0.024 + rng() * 0.028, rng() * Math.PI * 2, 0.003, jitterColor(mixCol(leafDark, leafAmber, rng()), 0.18, rng));
  }

  // TRIPLE (`780`!) Multi-Scale Irregular Fractured Plaster Chips, Cracked Turquoise Tile Shards & Mortar Grit (ALL sunk `-6mm`!)
  const tileAqua = [0.22, 0.58, 0.64];
  const tileTeal = [0.15, 0.42, 0.47];
  const tileWhite = [0.68, 0.65, 0.58];
  const plasterChip = [0.58, 0.54, 0.48];
  const mortarGrit = [0.38, 0.35, 0.31];
  const pebbleDark = [0.15, 0.14, 0.13];

  for (let i = 0; i < 780; i++) {
    const wp = i < 520
      ? sampleForegroundDeck(-2.35, 1.95, -1.20, 1.80)
      : sampleForegroundDeck(-3.60, 2.50, -1.25, 2.30);
    const rAng = rng() * Math.PI * 2;
    if (i % 5 === 0) {
      // Irregular 5-sided cracked ceramic tile shard sunk `-6mm` into floor (`thick = 0.012m` -> protrudes `+6mm`!)
      const rx = 0.018 + Math.pow(rng(), 1.3) * 0.046;
      const rz = 0.016 + Math.pow(rng(), 1.3) * 0.044;
      const baseT = i % 15 === 0 ? tileWhite : i % 10 === 0 ? tileAqua : tileTeal;
      addBrokenTileShard(concrete, wp[0], baseY - 0.006, wp[2], rx, rz, 0.012, rAng, rng, jitterColor(baseT, 0.18, rng), 1.4);
    } else {
      // Multi-scale irregular 6-gon fractured plaster chips, spalled concrete chunks & fine mortar grit sunk `-6mm`!
      const isCoarse = i % 9 === 1;
      const cs = isCoarse
        ? 0.048 + rng() * 0.068
        : 0.015 + Math.pow(rng(), 1.55) * 0.044;
      const baseP = i % 4 === 0 ? plasterChip : i % 2 === 0 ? pebbleDark : mortarGrit;
      addFracturedChunk(
        concrete,
        wp[0],
        baseY - 0.006,
        wp[2],
        cs * (0.80 + rng() * 0.68),
        0.007 + cs * (0.34 + rng() * 0.46),
        cs * (0.80 + rng() * 0.65),
        rAng,
        rng,
        jitterColor(baseP, 0.22, rng),
        1.35
      );
    }
  }

  cloth.setLightmap(prevClothLM);
  metal.setLightmap(prevMetalLM);
  concrete.setLightmap(prevConcLM);
  wood.setLightmap(prevWoodLM);
}

// ============================================================================
// 5. ORNATE 1930s ART-DECO WROUGHT-IRON SCROLLWORK GALLERY BALUSTRADE (`B3`!)
//    (Substantial `3.2–4.0cm` shadow-casting double-rails, `0.42m` pickets,
//     X-diagonal lattice frames, 8-segment curved C-scrolls & central rings!)
// ============================================================================
export function addOrnateBalconyRailing(metal, x0, z0, x1, z1, baseY, height = 1.05) {
  const prevLM = metal.lightmapEnabled;
  metal.setLightmap(false);

  const dx = x1 - x0;
  const dz = z1 - z0;
  const totalLen = Math.hypot(dx, dz);
  if (totalLen < 0.05) {
    metal.setLightmap(prevLM);
    return;
  }

  const ux = dx / totalLen;
  const uz = dz / totalLen;
  const nx = -uz;
  const nz = ux;
  const rng = mulberry32(((Math.round((x0 + x1) * 61) ^ Math.round((z0 + z1) * 113)) >>> 0) + 1934);

  const ironDark = [0.020, 0.018, 0.018];
  const ironRust = [0.042, 0.024, 0.016];

  const pt = (s, y, nOff = 0) => [x0 + ux * s + nx * nOff, baseY + y, z0 + uz * s + nz * nOff];

  // Heavy moulded top double-rails & bottom double-rails (`3.4–4.0cm` solid shadow-casting bars!)
  addBeam(metal, pt(0, height), pt(totalLen, height), 0.072, 0.038, ironRust);
  addBeam(metal, pt(0, height - 0.036), pt(totalLen, height - 0.036), 0.050, 0.032, ironDark);

  const friezeY = height - 0.165;
  const curbY = 0.095;
  const lowBarY = 0.040;
  addBeam(metal, pt(0, friezeY), pt(totalLen, friezeY), 0.044, 0.034, ironDark);
  addBeam(metal, pt(0, curbY), pt(totalLen, curbY), 0.048, 0.036, ironDark);
  addBeam(metal, pt(0, lowBarY), pt(totalLen, lowBarY), 0.038, 0.030, ironRust);

  const numBays = Math.max(1, Math.round(totalLen / 1.68));
  const bayLen = totalLen / numBays;

  for (let b = 0; b <= numBays; b++) {
    const s = b * bayLen;
    const postCol = b % 2 === 0 ? ironDark : ironRust;
    const pBase = pt(s, 0);
    addBeam(metal, pt(s, 0), pt(s, height + 0.022), 0.062, 0.062, postCol);
    metal.addCylinder(pBase[0], baseY, pBase[2], 0.060, 0.050, 0.058, 8, ironRust, 1.0, true, false);
    metal.addCylinder(pBase[0], baseY + height + 0.016, pBase[2], 0.046, 0.024, 0.042, 8, ironRust, 1.0, true, false);
  }

  for (let b = 0; b < numBays; b++) {
    const bStart = b * bayLen + 0.035;
    const bEnd = (b + 1) * bayLen - 0.035;
    const usable = bEnd - bStart;
    if (usable < 0.22) continue;

    // Dense vertical wrought-iron pickets every `~0.42m` (`3.4cm` thick!)
    const picketIntervals = Math.max(2, Math.round(usable / 0.42));
    const picketStep = usable / picketIntervals;
    for (let pk = 1; pk < picketIntervals; pk++) {
      const spk = bStart + pk * picketStep;
      const isMajor = pk % 2 === 0;
      const pw = isMajor ? 0.036 : 0.032;
      addBeam(metal, pt(spk, lowBarY), pt(spk, height - 0.032), pw, pw, isMajor ? ironRust : ironDark);
    }

    // Ornate Art-Deco scrollwork panels (`~0.84m` each, spanning pairs of 0.42m picket bays!)
    const subPanels = Math.max(1, Math.round(usable / 0.84));
    const subW = usable / subPanels;

    for (let sp = 0; sp < subPanels; sp++) {
      const s0 = bStart + sp * subW;
      const s1 = s0 + subW;
      const sm = (s0 + s1) * 0.5;
      const ym = (curbY + friezeY) * 0.5;
      const panelH = friezeY - curbY;
      const barCol = rng() < 0.38 ? ironRust : ironDark;

      // Substantial `3.4cm` X-diagonal lattice frames
      addBeam(metal, pt(s0 + 0.018, curbY + 0.012), pt(s1 - 0.018, friezeY - 0.012), 0.034, 0.032, barCol);
      addBeam(metal, pt(s0 + 0.018, friezeY - 0.012), pt(s1 - 0.018, curbY + 0.012), 0.034, 0.032, barCol);

      // Inner Art-Deco diamond frame (`3.2cm` bars)
      const dR = Math.min(0.185, subW * 0.24);
      const dH = Math.min(0.205, panelH * 0.28);
      const dTop = pt(sm, ym + dH);
      const dRight = pt(sm + dR, ym);
      const dBot = pt(sm, ym - dH);
      const dLeft = pt(sm - dR, ym);
      addBeam(metal, dTop, dRight, 0.032, 0.032, ironRust);
      addBeam(metal, dRight, dBot, 0.032, 0.032, ironRust);
      addBeam(metal, dBot, dLeft, 0.032, 0.032, ironRust);
      addBeam(metal, dLeft, dTop, 0.032, 0.032, ironRust);

      // Bold central wrought-iron ring (`rTube = 0.017m` -> `3.4cm` solid shadow-casting ring!)
      const ringPts = [];
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        ringPts.push(pt(sm + Math.cos(a) * dR * 0.64, ym + Math.sin(a) * dH * 0.64));
      }
      addCurvedTube(metal, ringPts, 0.017, 6, ironDark, true, false);

      // Four symmetrical 8-segment ornate curved wrought-iron C-scrolls (`3.2cm` thick!) in the 4 quadrants!
      const scrollRX = Math.min(0.145, subW * 0.175);
      const scrollRY = Math.min(0.155, panelH * 0.21);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const cxS = sm + sx * (subW * 0.26);
          const cyS = ym + sy * (panelH * 0.24);
          const cScroll = [];
          for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            // Spiral C-volute curling inward 285 degrees!
            const ang = lerp(-0.35, Math.PI * 1.58, t);
            const spiral = lerp(1.0, 0.36, Math.pow(t, 1.25));
            const ds = sx * Math.cos(ang) * scrollRX * spiral;
            const dy = sy * Math.sin(ang) * scrollRY * spiral;
            cScroll.push(pt(cxS + ds, cyS + dy));
          }
          addCurvedTube(metal, cScroll, 0.016, 6, (sx + sy === 0) ? ironRust : ironDark, false, true);
        }
      }

      // Upper frieze scrollwork medallions (`3.0cm` thick!)
      const fMidY = (friezeY + height - 0.036) * 0.5;
      const fR = Math.min(0.050, (height - 0.036 - friezeY) * 0.42);
      for (const qf of [0.18, 0.50, 0.82]) {
        const sc = lerp(s0, s1, qf);
        const fRing = [];
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          fRing.push(pt(sc + Math.cos(a) * fR, fMidY + Math.sin(a) * fR));
        }
        addCurvedTube(metal, fRing, 0.0145, 5, ironDark, true, false);
      }
    }
  }

  metal.setLightmap(prevLM);
}

// ============================================================================
// 6. OVER-RAIL DRAPED HEAVY DARK GRIMY BURNT-UMBER BURLAP (`C3`, `+32mm`!)
//    (Moody dark burnt-umber `[0.15,0.09,0.05]` -> `[0.045,0.028,0.016]` creases,
//     `backShade = 0.85`, deeper multi-ridge wrinkles & heavy sagging bottom hem!)
// ============================================================================
export function addDrapedBalconyCloth(cloth, x, railTopY, z, width = 1.25, dropFront = 0.82, dropBack = 0.68, rotY = 0) {
  const prevLM = cloth.lightmapEnabled;
  cloth.setLightmap(false);

  const { toW } = makeXform(x, railTopY, z, rotY);
  const effWidth = Math.min(width, 1.34);

  // Dark moody grimy burnt-umber burlap (`C3` spec: `[0.15, 0.09, 0.05]` crests -> `[0.045, 0.028, 0.016]` deep creases!)
  const pleatCrest = [0.15, 0.09, 0.05];
  const baseBurlap = [0.096, 0.058, 0.032];
  const creaseShadow = [0.045, 0.028, 0.016];

  const backRows = 12;
  const saddleRows = 5;
  const frontRows = 16;
  const totalRows = backRows + saddleRows + frontRows;
  const cols = 42;
  const railHalfW = 0.048; // Clears `0.036m` half-width of upgraded top iron handrail bar cleanly!
  const railTopClearY = 0.032; // `+32mm` above `railTopY` (`+13mm` above `+19mm` top iron rail face!)
  const vSaddleCenter = (backRows + saddleRows * 0.5) / totalRows;

  const tornHemMod = (u) => {
    const heavySag = 0.085 * Math.sin(u * Math.PI); // Heavy damp weighted center sag!
    const rip1 = -0.21 * Math.exp(-Math.pow((u - 0.24) / 0.045, 2));
    const rip2 = -0.25 * Math.exp(-Math.pow((u - 0.63) / 0.050, 2));
    const cornerRip = u > 0.80 ? -0.18 * Math.pow((u - 0.80) / 0.20, 1.2) : 0.0;
    const ragged = 0.052 * (triFold(u * 7.5 + 0.3) - 0.5) + 0.030 * (triFold(u * 16.0 + 0.7) - 0.5);
    return heavySag + rip1 + rip2 + cornerRip + ragged;
  };

  const grid = [];
  for (let r = 0; r <= totalRows; r++) {
    const row = [];
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const edgeGather = 1.0 - 0.09 * Math.pow(Math.abs(u * 2 - 1), 2.2);
      const lxBase = (u - 0.5) * effWidth;

      // Deep heavy vertical pleats + wrinkled hessian crinkles (`0.115m` peak-to-trough!)
      const sharpPleat =
        (triFold(u * 6.5 + 0.16) - 0.5) * 0.104 +
        (triFold(u * 14.0 + 0.62) - 0.5) * 0.038 +
        Math.cos(u * Math.PI * 3.0 - 0.4) * 0.022;

      const hemMod = tornHemMod(u);
      let ly, lz, foldWeight;

      if (r < backRows) {
        const vBack = 1.0 - r / backRows;
        const dBack = Math.max(0.18, dropBack + hemMod * 0.82);
        const wrinkle = 0.012 * Math.sin(vBack * 11.0 + u * 8.0) * vBack;
        ly = railTopClearY * (1.0 - Math.min(1, vBack * 5.0)) - vBack * dBack;
        foldWeight = 0.16 + 0.92 * vBack;
        lz = -railHalfW - 0.012 * vBack + sharpPleat * foldWeight + wrinkle;
      } else if (r <= backRows + saddleRows) {
        const st = (r - backRows) / saddleRows;
        lz = lerp(-railHalfW, railHalfW, st);
        const edgeBevel = 1.0 - 0.22 * Math.pow(Math.abs(st * 2 - 1), 3.0);
        const topFold = 0.009 * triFold(u * 6.5 + 0.16);
        ly = railTopClearY * edgeBevel + topFold;
        foldWeight = 0.15;
      } else {
        const vFront = (r - backRows - saddleRows) / frontRows;
        const dFront = Math.max(0.20, dropFront + hemMod);
        const diagWrinkle =
          0.030 * Math.sin((u - vFront * 0.38) * Math.PI * 4.5) * vFront +
          0.014 * (triFold(u * 9.0 + vFront * 4.5) - 0.5) * vFront;
        ly = railTopClearY * (1.0 - Math.min(1, vFront * 5.0)) - vFront * dFront;
        foldWeight = 0.18 + 0.98 * vFront;
        lz = railHalfW + 0.012 * vFront + sharpPleat * foldWeight + diagWrinkle;
      }

      const lx = lxBase * (1.0 - 0.048 * foldWeight) * edgeGather;
      row.push(toW(lx, ly, lz));
    }
    grid.push(row);
  }

  addSmoothThickClothGrid(
    cloth,
    grid,
    (u, v) => {
      const pleat = clamp(triFold(u * 6.5 + 0.16) * 0.74 + triFold(u * 14.0 + 0.62) * 0.26, 0, 1);
      const grime = 0.5 + 0.5 * Math.sin(u * 13.0 + v * 9.0) * Math.cos(u * 7.0 - v * 6.0);
      let c = pleat > 0.50
        ? mixCol(baseBurlap, pleatCrest, (pleat - 0.50) * 2.0)
        : mixCol(creaseShadow, baseBurlap, pleat * 2.0);
      if (grime > 0.58 || v > 0.82 || v < 0.16) {
        c = mixCol(c, creaseShadow, 0.45);
      }
      const distTop = Math.abs(v - vSaddleCenter);
      const topShade = distTop < 0.14 ? lerp(0.72, 1.0, distTop / 0.14) : 1.0;
      return [c[0] * topShade, c[1] * topShade, c[2] * topShade];
    },
    0.011,
    0.85,
    3.6,
    3.6
  );

  for (const [uTear, stripDrop, swayZ] of [[0.20, 0.22, 0.035], [0.59, 0.26, -0.028], [0.83, 0.20, 0.030]]) {
    const lx0 = (uTear - 0.5) * effWidth * 0.94;
    const topDrop = Math.max(0.20, dropFront + tornHemMod(uTear)) - 0.03;
    const stripG = [];
    for (let sr = 0; sr <= 4; sr++) {
      const sv = sr / 4;
      const halfW = lerp(0.036, 0.009, sv);
      const twist = Math.sin(sv * 2.6) * swayZ;
      const sy = -topDrop - sv * stripDrop;
      stripG.push([
        toW(lx0 - halfW, sy, railHalfW + 0.02 + twist),
        toW(lx0 + halfW, sy, railHalfW + 0.02 - twist * 0.6),
      ]);
    }
    addSmoothThickClothGrid(cloth, stripG, (_, sv) => mixCol(baseBurlap, creaseShadow, sv * 0.72), 0.005, 0.85, 3.6);
  }

  cloth.setLightmap(prevLM);
}

// ============================================================================
// 7. AUTHENTIC 36-DEGREE TILTED OAK LOUVERED CABIN DOOR & SOLID LOWER PANEL
//    (NEW 9th Param `leanTilt = 0` Rigidly Leans Entire Shutter/Door Inward
//     Around Its Bottom Threshold by `leanTilt` Radians — `0.29` ~ 17 deg!)
// ============================================================================
export function addLouveredCabinDoor(
  wood,
  metal,
  hingeX,
  baseY,
  hingeZ,
  width = 0.82,
  height = 2.02,
  openAngleRad = 0,
  leanTilt = 0
) {
  const prevWoodLM = wood.lightmapEnabled;
  const prevMetalLM = metal.lightmapEnabled;

  const stileCol = resolveWoodCol(wood, [0.215, 0.132, 0.070]);
  const railCol = resolveWoodCol(wood, [0.230, 0.142, 0.075]);
  const panelCoreCol = resolveWoodCol(wood, [0.105, 0.064, 0.033]);
  const plankColA = resolveWoodCol(wood, [0.205, 0.126, 0.066]);
  const plankColB = resolveWoodCol(wood, [0.235, 0.146, 0.077]);
  const slatLight = resolveWoodCol(wood, [0.248, 0.154, 0.082]);
  const slatMid = resolveWoodCol(wood, [0.225, 0.140, 0.074]);

  wood.setLightmap(false);
  metal.setLightmap(false);

  const baseXf = makeXform(hingeX, baseY, hingeZ, openAngleRad);
  const cL = Math.cos(leanTilt);
  const sL = Math.sin(leanTilt);
  // Rigid 3D transform: pitch around bottom threshold `ly = 0` toward `+lz` by `leanTilt`, then yaw by `openAngleRad`!
  const toW = (lx, ly, lz) => {
    const ly1 = ly * cL - lz * sL;
    const lz1 = ly * sL + lz * cL;
    return baseXf.toW(lx, ly1, lz1);
  };
  const vecW = (vx, vy, vz) => {
    const vy1 = vy * cL - vz * sL;
    const vz1 = vy * sL + vz * cL;
    return baseXf.vecW(vx, vy1, vz1);
  };

  // Rigidly transformed 6-face box helper (preserves exact vertical wood grain along `sy` AND rigid `leanTilt`!)
  const addDoorBox = (builder, lx, ly, lz, sx, sy, sz, col, uvScale = 1.05) => {
    const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    const faces = [
      [[-hx, -hy,  hz], [ hx, -hy,  hz], [ hx,  hy,  hz], [-hx,  hy,  hz]],
      [[ hx, -hy, -hz], [-hx, -hy, -hz], [-hx,  hy, -hz], [ hx,  hy, -hz]],
      [[ hx, -hy,  hz], [ hx, -hy, -hz], [ hx,  hy, -hz], [ hx,  hy,  hz]],
      [[-hx, -hy, -hz], [-hx, -hy,  hz], [-hx,  hy,  hz], [-hx,  hy, -hz]],
      [[-hx,  hy,  hz], [ hx,  hy,  hz], [ hx,  hy, -hz], [-hx,  hy, -hz]],
      [[-hx, -hy, -hz], [ hx, -hy, -hz], [ hx, -hy,  hz], [-hx, -hy,  hz]],
    ];
    for (const f of faces) {
      builder.addQuadPts(
        toW(lx + f[0][0], ly + f[0][1], lz + f[0][2]),
        toW(lx + f[1][0], ly + f[1][1], lz + f[1][2]),
        toW(lx + f[2][0], ly + f[2][1], lz + f[2][2]),
        toW(lx + f[3][0], ly + f[3][1], lz + f[3][2]),
        col,
        uvScale,
        false,
        false
      );
    }
  };

  const rng = mulberry32(((Math.round(hingeX * 149) ^ Math.round(hingeZ * 263)) >>> 0) + 1936);

  const ironRust = [0.028, 0.020, 0.017];
  const brassTarnish = [0.16, 0.10, 0.045];

  const stileW = 0.088;
  const doorT = 0.046;
  const botY = Math.abs(leanTilt) > 0.01 ? 0.0 : -0.02;
  const fullH = height - botY;
  const midY = (height + botY) * 0.5;

  const lockRailY = 0.96;
  const lockRailH = 0.11;
  const botRailY = 0.06;
  const botRailH = 0.14;
  const topRailH = 0.10;
  const innerW = Math.max(0.18, width - stileW * 2);
  const innerMidX = width * 0.5;
  const upDoor = vecW(0, 1, 0);

  // 1. Vertical Hinge & Latch Stiles
  addDoorBox(wood, stileW * 0.5, midY, 0, stileW + 0.004, fullH, doorT, jitterColor(stileCol, 0.06, rng), 1.05);
  addDoorBox(wood, width - stileW * 0.5, midY, 0, stileW + 0.004, fullH, doorT, jitterColor(stileCol, 0.06, rng), 1.05);

  // 2. Horizontal Top, Lock & Bottom Kick Rails (horizontal grain along rail axis!)
  addBeam(wood, toW(stileW - 0.015, botRailY, 0), toW(width - stileW + 0.015, botRailY, 0), doorT * 0.96, botRailH, railCol, 1.05, upDoor);
  addBeam(wood, toW(stileW - 0.015, lockRailY, 0), toW(width - stileW + 0.015, lockRailY, 0), doorT * 0.96, lockRailH, railCol, 1.05, upDoor);
  addBeam(wood, toW(stileW - 0.015, height - topRailH * 0.5, 0), toW(width - stileW + 0.015, height - topRailH * 0.5, 0), doorT * 0.96, topRailH, railCol, 1.05, upDoor);

  // 3. Solid Light-Tight Lower Tongue-and-Groove Panel + Raised Diagonal Z-Brace
  const panY0 = 0.11;
  const panY1 = lockRailY - lockRailH * 0.5 + 0.01;
  const panH = Math.max(0.1, panY1 - panY0);
  const panMidY = (panY0 + panY1) * 0.5;

  addDoorBox(wood, innerMidX, panMidY, 0, innerW + 0.03, panH + 0.03, 0.028, panelCoreCol, 1.05);

  const plankCount = 7;
  const plankStep = innerW / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const px = stileW + (p + 0.5) * plankStep;
    addDoorBox(
      wood,
      px,
      panMidY,
      0,
      plankStep - 0.005,
      panH + 0.006,
      0.041,
      jitterColor(p % 2 === 0 ? plankColA : plankColB, 0.10, rng),
      1.05 + (p % 3) * 0.08
    );
  }

  for (const sideZ of [-1, 1]) {
    addBeam(
      wood,
      toW(stileW + 0.01, panY0 + 0.015, sideZ * 0.024),
      toW(width - stileW - 0.01, panY1 - 0.015, sideZ * 0.024),
      0.016,
      0.074,
      jitterColor(railCol, 0.07, rng),
      1.05
    );
  }

  // 4. 18 Overlapping 6.5cm Wooden Louver Slats Tilted 36 Degrees Upward Toward Corridor Sun!
  const louvY0 = lockRailY + lockRailH * 0.5 + 0.022;
  const louvY1 = height - topRailH - 0.018;
  const slatCount = 18;
  const tiltRad = 0.63;
  const upHintWorld = vecW(0, Math.cos(tiltRad), -Math.sin(tiltRad));

  const brokenSlatIdx = rng() < 0.50 ? 4 + Math.floor(rng() * 10) : -1;
  for (let s = 0; s < slatCount; s++) {
    const sy = lerp(louvY0, louvY1, s / (slatCount - 1));
    const droop = s === brokenSlatIdx ? -0.016 : (rng() - 0.5) * 0.002;
    const sCol = jitterColor(s % 2 === 0 ? slatLight : slatMid, 0.09, rng);
    addBeam(
      wood,
      toW(stileW - 0.008, sy, 0),
      toW(width - stileW + 0.008, sy + droop, 0),
      0.065,
      0.012,
      sCol,
      1.05,
      upHintWorld
    );
  }

  // 5. Rusted Iron Strap Hinges, Escutcheon Plates & Corroded Lever Handles
  for (const hy of [0.28, height - 0.28]) {
    addCurvedTube(metal, [toW(0.0, hy - 0.055, 0), toW(0.0, hy + 0.055, 0)], 0.012, 7, ironRust, false, true);
    for (const sideZ of [-1, 1]) {
      addDoorBox(metal, 0.065, hy, sideZ * (doorT * 0.5 + 0.003), 0.12, 0.038, 0.006, ironRust, 1.0);
    }
  }

  const handleX = width - stileW * 0.52;
  const handleY = lockRailY + 0.01;
  addBeam(metal, toW(handleX, handleY, -0.055), toW(handleX, handleY, 0.055), 0.012, 0.012, ironRust);
  for (const sideZ of [-1, 1]) {
    addDoorBox(metal, handleX, handleY - 0.015, sideZ * (doorT * 0.5 + 0.004), 0.038, 0.125, 0.007, ironRust, 1.0);
    addCurvedTube(
      metal,
      [
        toW(handleX, handleY, sideZ * 0.035),
        toW(handleX, handleY, sideZ * 0.062),
        toW(handleX - 0.052, handleY - 0.012, sideZ * 0.064),
        toW(handleX - 0.105, handleY - 0.028, sideZ * 0.058),
      ],
      0.009, 6, brassTarnish, false, true
    );
  }
  addDoorBox(metal, innerMidX, height - topRailH * 0.5, doorT * 0.5 + 0.004, 0.085, 0.048, 0.006, [0.22, 0.21, 0.18], 1.0);

  wood.setLightmap(prevWoodLM);
  metal.setLightmap(prevMetalLM);
}

// ============================================================================
// 8. BALCONY GALLERY FLOOR DEBRIS (`C3`!)
//    (Sculpted multi-ridge crumpled `cloth` PBR sack at `(X = 9.15, Z = -4.35)`
//     `[0.68,0.64,0.58]` -> `[0.16,0.14,0.12]` creases + rich layered debris,
//     discarded crumpled clothing, crumbled plaster, splinters & leaves in sun patch!)
// ============================================================================
export function addBalconyFloorDebris(wood, cloth, cardboard, concrete, x0, x1, z0, z1, balcY, seed = 3030) {
  const conc = concrete || cardboard || cloth;
  const builders = [wood, cloth, cardboard, conc].filter(Boolean);
  const savedLM = builders.map((b) => b.lightmapEnabled);

  const slatOak = resolveWoodCol(wood, [0.195, 0.120, 0.064]);
  const slatDark = resolveWoodCol(wood, [0.135, 0.084, 0.044]);

  for (const b of builders) b.setLightmap(false);

  const rawMinX = Math.min(x0, x1);
  const rawMaxX = Math.max(x0, x1);
  const minX = rawMinX + 0.14;
  const maxX = rawMaxX - 0.14;
  const minZ = Math.min(z0, z1) + 0.25;
  const maxZ = Math.max(z0, z1) - 0.25;
  const rng = mulberry32((seed >>> 0) || 3030);

  // Crisp Sculpted Multi-Ridge Crumpled `cloth` PBR Bundle/Sack (`[0.68,0.64,0.58]` -> `[0.16,0.14,0.12]`, sunk `-8mm`!)
  const buildHeroSunlitWhiteSackAndPlaster = (hx, hz, scale = 1.0) => {
    const sRows = 26, sCols = 30;
    const sackG = [];
    const foldW = [];
    for (let r = 0; r <= sRows; r++) {
      const v = r / sRows;
      const row = [];
      const fRow = [];
      for (let c = 0; c <= sCols; c++) {
        const u = c / sCols;
        const dome = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
        const baseCrown = Math.pow(Math.max(0, dome), 0.58) * 0.255;

        // Sharp multi-ridge pinched fabric folds, diagonal twist valleys & gathered knot shoulder!
        const d1 = u * 3.4 + v * 2.1 + 0.15 * Math.sin(v * 5.2);
        const d2 = u * 4.2 - v * 2.9 + 0.28 + 0.12 * Math.cos(u * 4.6);
        const ridgeA = Math.pow(triFold(d1), 1.35) * 0.072 * Math.pow(dome, 0.45);
        const ridgeB = Math.pow(triFold(d2), 1.40) * 0.048 * Math.pow(dome, 0.45);
        const microCrease = (triFold(u * 8.2 + v * 6.4) - 0.5) * 0.018 * dome;
        const tieValley = -0.068 * Math.exp(-Math.pow((u - 0.58) / 0.16, 2) - Math.pow((v - 0.42) / 0.15, 2));
        const knotPeak = 0.056 * Math.exp(-Math.pow((u - 0.34) / 0.18, 2) - Math.pow((v - 0.36) / 0.19, 2));

        const hRaw = (baseCrown + ridgeA + ridgeB + microCrease + tieValley + knotPeak) * scale;
        const hLocal = Math.max(0.0, hRaw);

        // Organic crumpled cloth perimeter outline (NOT a symmetric oval blob!)
        const edgePinchX = 1.0 + 0.13 * Math.sin(v * Math.PI * 2.6 + 0.4) - 0.09 * Math.cos(u * 5.0 + v * 3.0);
        const edgePinchZ = 1.0 - 0.11 * Math.cos(u * Math.PI * 2.4 - 0.3) + 0.08 * Math.sin(v * 4.4);
        row.push([
          hx + (u - 0.5) * 0.54 * scale * edgePinchX,
          balcY - 0.008 + hLocal,
          hz + (v - 0.5) * 0.46 * scale * edgePinchZ,
        ]);
        const crestScore = clamp((ridgeA + ridgeB + Math.max(0, knotPeak + tieValley)) / (0.115 * scale) * 0.58 + (hLocal / (0.31 * scale)) * 0.42, 0, 1);
        fRow.push(crestScore);
      }
      sackG.push(row);
      foldW.push(fRow);
    }

    const sackCrest = [0.68, 0.64, 0.58];
    const sackMid = [0.40, 0.37, 0.33];
    const sackCrease = [0.16, 0.14, 0.12];
    addSmoothThickClothGrid(
      cloth,
      sackG,
      (u, v, r, c) => {
        const w = (foldW[r] && foldW[r][c] !== undefined) ? foldW[r][c] : 0.5;
        const edgeDist = Math.min(Math.min(u, 1 - u), Math.min(v, 1 - v));
        const bottomGrime = clamp(1.0 - edgeDist * 6.5, 0, 0.88);
        let col = w > 0.48
          ? mixCol(sackMid, sackCrest, (w - 0.48) / 0.52)
          : mixCol(sackCrease, sackMid, w / 0.48);
        col = mixCol(col, sackCrease, bottomGrime * 0.85);
        return col;
      },
      0.010,
      0.84,
      4.6, // High-resolution `cloth` weave & normal-map detail!
      4.6
    );

    // Multi-faceted broken lime-plaster chunks sunk `-6mm` beside the crumpled cloth sack
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2 + rng() * 0.35;
      const dist = (0.16 + rng() * 0.28) * scale;
      const sx = (0.048 + rng() * 0.085) * scale;
      const sy = (0.026 + rng() * 0.055) * scale;
      const sz = (0.045 + rng() * 0.080) * scale;
      const pCol = jitterColor(k % 3 === 0 ? [0.76, 0.72, 0.65] : k % 2 === 0 ? [0.58, 0.54, 0.48] : [0.36, 0.33, 0.29], 0.14, rng);
      const cxChunk = clamp(hx + Math.cos(ang) * dist, rawMinX + 0.06, rawMaxX - 0.06);
      addFracturedChunk(conc, cxChunk, balcY - 0.006, hz + Math.sin(ang) * dist, sx, sy, sz, rng() * 6.28, rng, pCol, 1.3);
    }
  };

  // Hero crumpled white-ecru `cloth` sack centered at `(X = 8.92, Z = -4.20)` inside the blazing sunlit balcony floor patch!
  const heroX1 = clamp(8.92, rawMinX + 0.12, rawMaxX - 0.12);
  const heroZ1 = clamp(-4.20, minZ + 0.30, maxZ - 0.30);
  buildHeroSunlitWhiteSackAndPlaster(heroX1, heroZ1, 1.0);

  if (maxZ > 5.0) {
    buildHeroSunlitWhiteSackAndPlaster(lerp(minX, maxX, 0.68), clamp(7.8, minZ + 0.35, maxZ - 0.35), 0.88);
  }

  // Helper to sculpt crumpled discarded clothing / heavy folded garments (`cloth` PBR, sunk `-6mm`!)
  const addCrumpledClothingPile = (gx, gz, gw, gd, gh, rotG, crestCol, troughCol) => {
    const gxf = makeXform(gx, balcY - 0.006, gz, rotG);
    const rows = 12, cols = 14;
    const cg = [];
    const fw = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const row = [];
      const fRow = [];
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const env = Math.pow(Math.sin(u * Math.PI) * Math.sin(v * Math.PI), 0.48);
        const f1 = Math.pow(triFold(u * 3.6 + v * 2.2 + 0.2), 1.3) * 0.62;
        const f2 = Math.pow(triFold(u * 2.4 - v * 3.4 + 0.5), 1.3) * 0.38;
        const hVal = Math.max(0.0, env * gh * (0.28 + 0.92 * (f1 + f2)));
        const warpX = (u - 0.5) * gw + 0.03 * Math.sin(v * 6.0);
        const warpZ = (v - 0.5) * gd + 0.03 * Math.cos(u * 5.5);
        row.push(gxf.toW(warpX, hVal, warpZ));
        fRow.push(clamp(f1 + f2, 0, 1));
      }
      cg.push(row);
      fw.push(fRow);
    }
    addSmoothThickClothGrid(
      cloth,
      cg,
      (_u, _v, r, c) => mixCol(troughCol, crestCol, (fw[r] && fw[r][c] !== undefined) ? fw[r][c] : 0.5),
      0.007,
      0.84,
      4.2,
      4.2
    );
  };

  // Discarded crumpled clothing & dark rag piles right inside the sunlit balcony floor zone (`X = 7.7..9.7, Z = -5.6..-2.2`, `ref3`!)
  const sunGarments = [
    // Left railing-base sunlit clothing & rag cluster (`ref3` `x=32..45%, y=68..82%`!)
    [clamp(7.98, minX, maxX), -4.15, 0.52, 0.68, 0.095, 0.34, [0.22, 0.17, 0.13], [0.055, 0.042, 0.032]],
    [clamp(8.16, minX, maxX), -4.72, 0.42, 0.48, 0.078, -0.52, [0.34, 0.30, 0.25], [0.10, 0.085, 0.070]],
    [clamp(7.92, minX, maxX), -3.48, 0.38, 0.46, 0.068, 0.85, [0.14, 0.15, 0.16], [0.040, 0.042, 0.046]],
    // Mid/far sunlit threshold rags (`ref3` near open Z-brace cabin door!)
    [clamp(8.92, minX, maxX), -5.42, 0.36, 0.34, 0.072, -0.28, [0.46, 0.42, 0.36], [0.14, 0.12, 0.10]],
    [clamp(8.52, minX, maxX), -2.75, 0.40, 0.36, 0.062, 0.62, [0.18, 0.12, 0.08], [0.050, 0.034, 0.022]],
  ];
  for (const [gx, gz, gw, gd, gh, rotG, cHi, cLo] of sunGarments) {
    if (gz > minZ && gz < maxZ) addCrumpledClothingPile(gx, gz, gw, gd, gh, rotG, cHi, cLo);
  }

  // Sample 68% of balcony debris directly inside the hero sunlit floor zone (`X = 7.7..9.7, Z = -5.6..-2.2`)!
  const sampleBalcSpot = (sunZoneRatio, idx, total) => {
    if (idx < total * sunZoneRatio && minZ < -2.2) {
      for (let t = 0; t < 8; t++) {
        const px = clamp(lerp(7.72, 9.68, rng()), minX, maxX);
        const pz = clamp(lerp(-5.65, -2.15, rng()), minZ, maxZ);
        if (Math.hypot(px - heroX1, pz - heroZ1) > 0.28) return [px, pz];
      }
    }
    const px = lerp(minX, maxX, rng());
    const pz = (idx % 2 === 0 && minZ < -2.0) ? clamp(lerp(-10.2, -1.8, rng()), minZ, maxZ) : lerp(minZ, maxZ, rng());
    return [px, pz];
  };

  // 20 Torn Wrinkled Cloth Rags across sunlit floor & gallery (`cloth` PBR, sunk `-4mm`!)
  const ragPairs = [
    [[0.18, 0.12, 0.08], [0.055, 0.036, 0.022]],
    [[0.30, 0.27, 0.22], [0.10, 0.09, 0.075]],
    [[0.11, 0.12, 0.13], [0.032, 0.034, 0.038]],
    [[0.24, 0.18, 0.11], [0.075, 0.055, 0.034]],
  ];
  for (let i = 0; i < 20; i++) {
    const [px, pz] = sampleBalcSpot(0.62, i, 20);
    if (Math.hypot(px - heroX1, pz - heroZ1) < 0.34) continue;
    const [cHi, cLo] = ragPairs[i % ragPairs.length];
    addCrumpledClothingPile(px, pz, 0.20 + rng() * 0.18, 0.18 + rng() * 0.18, 0.028 + rng() * 0.030, rng() * Math.PI * 2, cHi, cLo);
  }

  // 42 Snapped Oak Louver Slats & Splintered Cabin Wood Strips (sunk `-4mm` at `balcY + 0.002m`)
  for (let i = 0; i < 42; i++) {
    const [px, pz] = sampleBalcSpot(0.66, i, 42);
    const ang = rng() * Math.PI * 2;
    const halfL = 0.12 + rng() * 0.24;
    addBeam(
      wood,
      [clamp(px - Math.cos(ang) * halfL, rawMinX + 0.04, rawMaxX - 0.04), balcY + 0.002, pz - Math.sin(ang) * halfL],
      [clamp(px + Math.cos(ang) * halfL, rawMinX + 0.04, rawMaxX - 0.04), balcY + 0.003 + (i % 6 === 0 ? 0.012 : 0), pz + Math.sin(ang) * halfL],
      0.034 + rng() * 0.026,
      0.011,
      jitterColor(i % 2 === 0 ? slatOak : slatDark, 0.16, rng),
      1.15
    );
  }

  // 340 Multi-Scale Irregular Crumbled Plaster Chunks, Spalls & Mortar Grit (sunk `-6mm` into `balcY`!)
  for (let i = 0; i < 340; i++) {
    const [px, pz] = sampleBalcSpot(0.70, i, 340);
    const isChunk = i % 7 === 0;
    const sz = isChunk ? (0.048 + rng() * 0.075) : (0.016 + Math.pow(rng(), 1.55) * 0.048);
    const cCol = jitterColor(
      i % 4 === 0 ? [0.76, 0.71, 0.63] : i % 3 === 1 ? [0.50, 0.46, 0.40] : [0.24, 0.22, 0.19],
      0.20,
      rng
    );
    addFracturedChunk(
      conc,
      px,
      balcY - 0.006,
      pz,
      sz * (0.82 + rng() * 0.65),
      0.006 + sz * (0.34 + rng() * 0.48),
      sz * (0.82 + rng() * 0.62),
      rng() * 6.28,
      rng,
      cCol,
      1.35
    );
  }

  // 135 Fallen Dry Brown/Ochre Leaves across sunlit balcony floor (`ref3`)
  const bLeafA = clothTint([0.070, 0.036, 0.015]);
  const bLeafB = clothTint([0.140, 0.075, 0.024]);
  for (let lf = 0; lf < 135; lf++) {
    const [px, pz] = sampleBalcSpot(0.68, lf, 135);
    addCurledLeaf(cloth, px, balcY - 0.0005, pz, 0.044 + rng() * 0.048, 0.026 + rng() * 0.028, rng() * Math.PI * 2, 0.003, jitterColor(mixCol(bLeafA, bLeafB, rng()), 0.18, rng));
  }

  for (let i = 0; i < builders.length; i++) builders[i].setLightmap(savedLM[i]);
}

// ============================================================================
// 9. OVERHEAD SAGGING BUNTING PENNANTS (HERO FOREGROUND STRAND LOWERED TO
//    Y = 4.90m ACROSS Z = 10.4 -> 8.2 CROSSING WINDOW ARCHES!), LAMPS & CABLES
// ============================================================================
export function addBuntingAndPendantLamps(cloth, metal, emissive, hallW = 22.0, hallL = 42.0, trussYs = 8.2, zPositions = null) {
  const prevClothLM = cloth.lightmapEnabled;
  const prevMetalLM = metal.lightmapEnabled;
  const prevEmissLM = emissive ? emissive.lightmapEnabled : false;
  cloth.setLightmap(false);
  metal.setLightmap(false);
  if (emissive) emissive.setLightmap(false);

  const rng = mulberry32(193808);

  const zs = Array.isArray(zPositions) && zPositions.length >= 2
    ? zPositions
    : [-hallL * 0.38, -hallL * 0.25, -hallL * 0.12, 0.0, hallL * 0.12, hallL * 0.25, hallL * 0.38];

  const getEaveTrussY = (idx = 0) => {
    if (Array.isArray(trussYs) && trussYs.length > 0) {
      if (trussYs.length === zs.length) return trussYs[idx];
      return trussYs[0];
    }
    return typeof trussYs === 'number' ? trussYs : 8.2;
  };
  const getCrownTrussY = (idx = 0) => {
    if (Array.isArray(trussYs) && trussYs.length >= 2 && trussYs.length !== zs.length) {
      return trussYs[1];
    }
    return getEaveTrussY(idx) + 1.35;
  };

  const zMin = Math.min(...zs);
  const zMax = Math.max(...zs);
  const anchorX = hallW * 0.44;

  const flagPalette = [
    clothTint([0.29, 0.044, 0.032]), // Weathered crimson
    clothTint([0.044, 0.150, 0.146]), // Faded slate-teal
    clothTint([0.29, 0.182, 0.055]), // Weathered ochre
    clothTint([0.29, 0.258, 0.205]), // Dusty cream
  ];
  const wireCol = [0.020, 0.018, 0.017];

  const eaveY0 = getEaveTrussY(0);
  // Hero foreground bunting strand lowered another 0.55m: sags down to Y = 4.90m at center across Z = 10.4 -> 8.2!
  const fgAnchorY = 6.41;
  const midAnchorY = eaveY0 - 2.35;
  const farAnchorY = eaveY0 - 1.60;
  const strandDefs = [
    { p0: [-anchorX, fgAnchorY + 0.08, 10.4],  p1: [anchorX, fgAnchorY - 0.08, 8.2],   sag: fgAnchorY - 4.90, flags: 17, wBase: 0.41, hDrop: 0.55 },
    { p0: [anchorX,  midAnchorY + 0.18, 4.1],  p1: [-anchorX, midAnchorY + 0.08, 2.8], sag: 1.34,             flags: 15, wBase: 0.36, hDrop: 0.50 },
    { p0: [-anchorX, farAnchorY + 0.10, -4.6], p1: [anchorX, farAnchorY - 0.04, -2.6], sag: 1.28,             flags: 14, wBase: 0.35, hDrop: 0.48 },
  ];

  let colorCounter = 0;
  for (const st of strandDefs) {
    const spanLen = Math.hypot(st.p1[0] - st.p0[0], st.p1[2] - st.p0[2]) || 20.0;
    const wireSegs = 16;
    const catenaryPt = (t) => [
      lerp(st.p0[0], st.p1[0], t),
      lerp(st.p0[1], st.p1[1], t) - Math.sin(t * Math.PI) * st.sag,
      lerp(st.p0[2], st.p1[2], t),
    ];

    const wirePts = [];
    for (let i = 0; i <= wireSegs; i++) wirePts.push(catenaryPt(i / wireSegs));
    addCurvedTube(metal, wirePts, 0.008, 5, wireCol, false, false);

    const sDir = norm3(sub3(st.p1, st.p0));
    const perpDir = norm3([-sDir[2], 0, sDir[0]]);

    for (let f = 0; f < st.flags; f++) {
      if (rng() < 0.04) continue;
      const tCenter = lerp(0.05, 0.95, f / Math.max(1, st.flags - 1));
      const halfDt = (st.wBase * 0.5 + (rng() - 0.5) * 0.02) / spanLen;
      const flagDrop = st.hDrop + (rng() - 0.3) * 0.08;
      const curl = (rng() - 0.5) * 0.11;
      const sway = (rng() - 0.5) * 0.06;

      const pL = catenaryPt(tCenter - halfDt);
      const pR = catenaryPt(tCenter + halfDt);
      const pTopMid = scale3(add3(pL, pR), 0.5);

      const pGrid = [];
      for (let r = 0; r <= 3; r++) {
        const v = r / 3;
        const taper = 1.0 - v * 0.94;
        const bend = v * v;
        const row = [];
        for (let c = 0; c <= 2; c++) {
          const u = c / 2 - 0.5;
          const baseP = [
            lerp(pTopMid[0], u < 0 ? pL[0] : u > 0 ? pR[0] : pTopMid[0], Math.abs(u) * 2 * taper),
            lerp(pTopMid[1], u < 0 ? pL[1] : u > 0 ? pR[1] : pTopMid[1], Math.abs(u) * 2 * taper) - v * flagDrop,
            lerp(pTopMid[2], u < 0 ? pL[2] : u > 0 ? pR[2] : pTopMid[2], Math.abs(u) * 2 * taper),
          ];
          row.push([
            baseP[0] + perpDir[0] * curl * bend + sDir[0] * sway * bend,
            baseP[1],
            baseP[2] + perpDir[2] * curl * bend + sDir[2] * sway * bend,
          ]);
        }
        pGrid.push(row);
      }

      const baseCol = jitterColor(flagPalette[(colorCounter++) % flagPalette.length], 0.12, rng);
      addSmoothThickClothGrid(cloth, pGrid, (_, v) => mixCol(baseCol, scale3(baseCol, 0.76), v), 0.004, 0.88, 2.2);
    }
  }

  const domeOuter = [0.024, 0.022, 0.021];
  const domeRust = [0.055, 0.026, 0.016];
  const enamelInner = [0.24, 0.22, 0.18];
  const lampX = hallW * 0.285;

  for (let i = 0; i < 8; i++) {
    const side = i < 4 ? -1 : 1;
    const slot = i % 4;
    const lz = lerp(zMin * 0.82, zMax * 0.82, slot / 3);
    const lx = side * lampX;
    const mountY = getEaveTrussY(Math.min(zs.length - 1, slot * 2)) + 0.15;
    const dropLen = 1.45 + (rng() - 0.5) * 0.28;
    const swayX = (rng() - 0.5) * 0.09;
    const swayZ = (rng() - 0.5) * 0.09;

    const pMount = [lx, mountY, lz];
    const pShadeTop = [lx + swayX, mountY - dropLen, lz + swayZ];
    const sx = pShadeTop[0], sy = pShadeTop[1], sz = pShadeTop[2];

    metal.addCylinder(lx, mountY - 0.03, lz, 0.055, 0.065, 0.04, 8, domeRust, 1.0, true, true);
    metal.addTube(pMount, pShadeTop, 0.011, 6, domeOuter);
    metal.addCylinder(sx, sy - 0.11, sz, 0.052, 0.036, 0.12, 10, domeRust, 1.0, true, false);
    metal.addCylinder(sx, sy - 0.16, sz, 0.078, 0.050, 0.055, 10, domeOuter, 1.0, false, false);

    metal.addCylinder(sx, sy - 0.28, sz, 0.23, 0.078, 0.12, 16, domeOuter, 0.9, false, false);
    metal.addCylinder(sx, sy - 0.35, sz, 0.29, 0.23, 0.07, 16, i % 2 === 0 ? domeRust : domeOuter, 0.9, false, false);
    const rimPts = [];
    for (let r = 0; r < 16; r++) {
      const a = (r / 16) * Math.PI * 2;
      rimPts.push([sx + Math.cos(a) * 0.29, sy - 0.35, sz + Math.sin(a) * 0.29]);
    }
    addCurvedTube(metal, rimPts, 0.011, 5, domeRust, true, false);

    for (let r = 0; r < 16; r++) {
      const a0 = (r / 16) * Math.PI * 2;
      const a1 = ((r + 1) / 16) * Math.PI * 2;
      const pTop0 = [sx + Math.cos(a0) * 0.072, sy - 0.165, sz + Math.sin(a0) * 0.072];
      const pTop1 = [sx + Math.cos(a1) * 0.072, sy - 0.165, sz + Math.sin(a1) * 0.072];
      const pBot0 = [sx + Math.cos(a0) * 0.282, sy - 0.348, sz + Math.sin(a0) * 0.282];
      const pBot1 = [sx + Math.cos(a1) * 0.282, sy - 0.348, sz + Math.sin(a1) * 0.282];
      metal.addQuadPts(pBot0, pBot1, pTop1, pTop0, enamelInner, 1.0, false, false);
    }

    for (let g = 0; g < 4; g++) {
      const ga = (g / 4) * Math.PI * 2;
      addCurvedTube(
        metal,
        [
          [sx + Math.cos(ga) * 0.24, sy - 0.34, sz + Math.sin(ga) * 0.24],
          [sx + Math.cos(ga) * 0.15, sy - 0.44, sz + Math.sin(ga) * 0.15],
          [sx, sy - 0.46, sz],
        ],
        0.0045, 4, domeOuter, false, false
      );
    }
    const bulbTarget = emissive || metal;
    const bulbCol = emissive ? [0.18, 0.17, 0.16] : [0.16, 0.16, 0.15];
    bulbTarget.addCylinder(sx, sy - 0.255, sz, 0.044, 0.022, 0.045, 8, bulbCol, 1.0, false, false);
    bulbTarget.addCylinder(sx, sy - 0.305, sz, 0.018, 0.044, 0.050, 8, bulbCol, 1.0, false, true);
  }

  const cableBlack = [0.014, 0.014, 0.016];
  const cableSpots = [
    { cx: -hallW * 0.24, cz: lerp(zMin, zMax, 0.24), y: getCrownTrussY(1) - 0.35, rot: 0.35 },
    { cx:  hallW * 0.23, cz: lerp(zMin, zMax, 0.38), y: getCrownTrussY(2) - 0.40, rot: -0.50 },
    { cx: -hallW * 0.20, cz: lerp(zMin, zMax, 0.66), y: getCrownTrussY(4) - 0.30, rot: 0.72 },
    { cx:  hallW * 0.25, cz: lerp(zMin, zMax, 0.80), y: getCrownTrussY(5) - 0.38, rot: -0.28 },
  ];

  for (const cb of cableSpots) {
    const cR = Math.cos(cb.rot), sR = Math.sin(cb.rot);
    const mapC = (u, dy, w) => [cb.cx + u * cR + w * sR, cb.y + dy, cb.cz - u * sR + w * cR];
    const loopPts = [];
    const totalSteps = 34;
    for (let k = 0; k <= totalSteps; k++) {
      const t = k / totalSteps;
      if (t < 0.76) {
        const ang = (t / 0.76) * Math.PI * 2 * 2.15 + Math.PI * 0.5;
        const rxLoop = 0.42 + 0.06 * Math.sin(t * 9.0);
        const ryLoop = 0.58 + 0.10 * Math.cos(t * 7.0);
        loopPts.push(mapC(Math.cos(ang) * rxLoop, Math.min(0.05, -0.56 + Math.sin(ang) * ryLoop * 0.85), (t - 0.38) * 0.18 + Math.sin(ang * 2) * 0.03));
      } else {
        const tt = (t - 0.76) / 0.24;
        const last = loopPts[loopPts.length - 1];
        loopPts.push([last[0] + cR * 0.04 * Math.sin(tt * 3.2), last[1] - 0.16, last[2] - sR * 0.04 * Math.cos(tt * 2.5)]);
      }
    }
    addCurvedTube(metal, loopPts, 0.0105, 6, cableBlack, false, true);
  }

  cloth.setLightmap(prevClothLM);
  metal.setLightmap(prevMetalLM);
  if (emissive) emissive.setLightmap(prevEmissLM);
}

// ============================================================================
// 10. SQUATTER ROOM HYPER-DENSE PHOTOREALISTIC INTERIOR CLUTTER (`C1`!)
//     (Open Concave Dented Weathered Aluminum Cooking Pot/Wok on `rust` + `iron`
//      with Rolled Lip & Curved Riveted Handle; `cardboard` PBR Shipping Box
//      with Per-Face `0..1` UVs & Water-Stained Base; Grimy Charcoal-Olive Rubber
//      Hose; Dirtied Bucket; Crumpled Clothes Piles & Plastic Bags; Cool-Ivory
//      Crumpled Duvet; Clustered Half-Buried Irregular Masonry — ZERO Confetti!)
// ============================================================================
export function addSquatterRoomClutter(
  wood,
  cloth,
  metal,
  cardboard,
  glass,
  concrete,
  roomCenterX,
  baseY,
  roomCenterZ,
  mattressBuilder = null,
  cardboardBuilder = null,
  rustBuilder = null
) {
  const card = cardboard || wood;
  const cardBoxB = cardboardBuilder || card;
  const rustB = rustBuilder || metal;
  const hasCardTex = !!(cardboardBuilder && cardboardBuilder !== cardboard && cardboardBuilder !== wood);
  const hasRustTex = !!(rustBuilder && rustBuilder !== metal);
  const gls = glass || metal;
  const matTarget = mattressBuilder || cloth;
  const useMattressTex = !!mattressBuilder;
  const useConcTex = isTexturedBuilder(concrete);

  const palletPineLight = resolveWoodCol(wood, [0.165, 0.108, 0.060]);
  const palletPineMid = resolveWoodCol(wood, [0.130, 0.085, 0.046]);
  const palletBlockCol = resolveWoodCol(wood, [0.105, 0.068, 0.037]);
  const stoolPine = resolveWoodCol(wood, [0.138, 0.090, 0.048]);

  const nonMattressBuilders = [];
  for (const b of [wood, cloth, metal, card, cardBoxB, rustB, gls, concrete]) {
    if (b && !nonMattressBuilders.includes(b)) nonMattressBuilders.push(b);
  }
  const savedLM = nonMattressBuilders.map((b) => b.lightmapEnabled);
  for (const b of nonMattressBuilders) b.setLightmap(false);

  const rng = mulberry32(((Math.round(roomCenterX * 83) ^ Math.round(roomCenterZ * 167)) >>> 0) + 9041);
  const cx = roomCenterX;
  const cz = roomCenterZ;

  // Pre-rotation center of the ORB square pillar (`world (-4.92, 22.85)` rotated 180 deg around `(-6.0, 23.0)`)
  const pilCenterX = cx - 1.08;
  const pilCenterZ = cz + 0.15;

  // 8 Flat Dark Dusty Baseboard Grime Drifts Hugging Room Walls & Pillar Base (sunk `-8mm`)
  const grimeColA = useConcTex ? [0.20, 0.19, 0.17] : [0.052, 0.046, 0.039];
  const grimeColB = useConcTex ? [0.15, 0.14, 0.13] : [0.040, 0.035, 0.030];
  const baseboardDrifts = [
    { dx: -1.82, dz: -1.45, rx: 0.95, rz: 0.72, h: 0.040, col: grimeColB },
    { dx:  0.15, dz: -1.78, rx: 1.35, rz: 0.62, h: 0.036, col: grimeColA },
    { dx:  1.45, dz: -1.62, rx: 1.05, rz: 0.68, h: 0.040, col: grimeColB },
    { dx:  1.82, dz: -0.42, rx: 0.68, rz: 1.25, h: 0.036, col: grimeColA },
    { dx:  1.80, dz:  0.95, rx: 0.72, rz: 1.15, h: 0.038, col: grimeColB },
    { dx: -1.85, dz: -0.25, rx: 0.70, rz: 1.18, h: 0.038, col: grimeColB },
    { dx: -1.78, dz:  1.05, rx: 0.78, rz: 1.05, h: 0.042, col: grimeColA },
    { dx: -1.08, dz:  0.15, rx: 0.66, rz: 0.66, h: 0.030, col: grimeColB },
  ];
  for (let d = 0; d < baseboardDrifts.length; d++) {
    const bd = baseboardDrifts[d];
    addSmoothRubbleMound(concrete, cx + bd.dx, baseY - 0.008, cz + bd.dz, bd.rx, bd.rz, bd.h, 430 + d * 31, bd.col, 1.15);
  }

  // Two Stacked Weathered Pine Euro-Pallets (bottom pallet sunk `-6mm` into floor -> zero floating!)
  const bedX = cx - 0.42;
  const bedZ = cz - 0.92;
  const bedRot = 0.07;
  const palletW = 1.24;
  const palletL = 1.96;
  const palletH = 0.148;

  const buildEuroPallet = (px, py, pz, pRot) => {
    const { toW } = makeXform(px, py, pz, pRot);
    for (const lx of [-0.54, 0.0, 0.54]) {
      wood.addBox(...toW(lx, 0.012, 0), 0.11, 0.024, palletL, jitterColor(palletPineMid, 0.10, rng), 0.95, pRot);
    }
    for (const lx of [-0.54, 0.0, 0.54]) {
      for (const lz of [-0.89, 0.0, 0.89]) {
        wood.addBox(...toW(lx, 0.068, lz), 0.115, 0.088, 0.16, jitterColor(palletBlockCol, 0.12, rng), 1.05, pRot);
      }
    }
    for (const lz of [-0.89, 0.0, 0.89]) {
      wood.addBox(...toW(0, 0.124, lz), palletW, 0.024, 0.11, jitterColor(palletPineLight, 0.10, rng), 0.95, pRot);
    }
    for (let s = 0; s < 7; s++) {
      const lz = lerp(-0.91, 0.91, s / 6);
      const col = jitterColor(s === 6 || s % 2 === 0 ? palletPineLight : palletPineMid, 0.11, rng);
      wood.addBox(...toW(0, 0.138, lz), palletW, 0.024, 0.12, col, 0.95, pRot + (rng() - 0.5) * 0.006);
    }
  };

  buildEuroPallet(bedX, baseY - 0.006, bedZ, bedRot);
  buildEuroPallet(bedX + 0.032, baseY - 0.006 + palletH, bedZ - 0.026, bedRot - 0.038);

  // --------------------------------------------------------------------------
  // B. 24x28 Smooth Lumpy Sagged Mattress + Cool-Ivory Crumpled White-Cream Duvet (`C1`!)
  // --------------------------------------------------------------------------
  const matBaseY = baseY - 0.006 + palletH * 2;
  const matXform = makeXform(bedX + 0.015, matBaseY, bedZ - 0.03, bedRot - 0.018);
  const mW = matXform.toW;
  const matCols = 24;
  const matRows = 28;
  const mWidth = 1.12;
  const mLength = 1.82;
  const mThick = 0.205;

  const uShoulder = 0.68;
  const vShoulder = 0.74;

  const mattressGrid = [];
  for (let r = 0; r <= matRows; r++) {
    const v = r / matRows;
    const sv = v * 2 - 1;
    const row = [];
    for (let c = 0; c <= matCols; c++) {
      const u = c / matCols;
      const su = u * 2 - 1;

      const tx = clamp(su / uShoulder, -1, 1);
      const tz = clamp(sv / vShoulder, -1, 1);
      const overX = Math.max(0, (Math.abs(su) - uShoulder) / (1 - uShoulder));
      const overZ = Math.max(0, (Math.abs(sv) - vShoulder) / (1 - vShoulder));
      const sideT = clamp(Math.hypot(overX, overZ), 0, 1);

      const ut = (tx + 1) * 0.5;
      const vt = (tz + 1) * 0.5;
      const edgeDist = Math.min(1 - Math.abs(tx), 1 - Math.abs(tz));
      const softCrown = Math.pow(clamp(edgeDist * 2.4, 0, 1), 0.68);
      const bodyHollow = Math.exp(-Math.pow((ut - 0.48) / 0.36, 2) - Math.pow((vt - 0.46) / 0.40, 2)) * 0.052;
      const lumps =
        0.020 * Math.sin(ut * Math.PI * 3.2 + 0.5) * Math.cos(vt * Math.PI * 2.6 - 0.3) +
        0.014 * Math.sin(ut * 9.5 + vt * 7.2) * (0.4 + 0.6 * softCrown) -
        0.022 * Math.pow(Math.max(0, Math.abs(tz) - 0.65) / 0.35, 1.5) * (0.5 + 0.5 * Math.sin(ut * Math.PI * 3.0));

      const topH = Math.max(0.08, mThick * (0.68 + 0.32 * softCrown) - bodyHollow + lumps);
      const sideBulge = Math.sin(sideT * Math.PI) * (0.036 + 0.014 * Math.sin(ut * 7.0 + vt * 5.0));
      const edgeWaver = 0.022 * Math.sin(vt * 5.5 + 0.8) + 0.016 * Math.cos(ut * 6.2 - 0.4);
      const ly = sideT <= 0.0 ? topH : Math.max(0.002, topH * Math.cos(sideT * Math.PI * 0.5));
      const lx = tx * (mWidth * 0.5 + sideBulge * Math.abs(tx)) + edgeWaver * (1.0 - softCrown);
      const lz = tz * (mLength * 0.5 + sideBulge * Math.abs(tz)) + edgeWaver * 0.6 * (1.0 - softCrown);
      row.push(mW(lx, ly, lz));
    }
    mattressGrid.push(row);
  }

  const matEcru = useMattressTex ? [0.84, 0.80, 0.72] : clothTint([0.32, 0.29, 0.24]);
  const matStain = useMattressTex ? [0.40, 0.34, 0.27] : clothTint([0.13, 0.10, 0.075]);
  const matRimAO = useMattressTex ? [0.50, 0.45, 0.38] : clothTint([0.17, 0.14, 0.11]);

  addSmoothMeshGrid(
    matTarget,
    mattressGrid,
    (u, v) => {
      const su = u * 2 - 1, sv = v * 2 - 1;
      const sideT = clamp(Math.max((Math.abs(su) - uShoulder) / (1 - uShoulder), (Math.abs(sv) - vShoulder) / (1 - vShoulder)), 0, 1);
      const sweatMain = Math.exp(-Math.pow((u - 0.48) / 0.28, 2) - Math.pow((v - 0.44) / 0.30, 2));
      const footStain = Math.exp(-Math.pow((u - 0.38) / 0.26, 2) - Math.pow((v - 0.78) / 0.20, 2));
      const mildew = Math.pow(0.5 + 0.5 * Math.sin(u * 11.0 + 1.1) * Math.cos(v * 9.0 - 0.6), 1.3);
      let c = mixCol(matEcru, matStain, clamp(sweatMain * 0.80 + footStain * 0.70 + mildew * 0.38, 0, 0.90));
      if (sideT > 0.0) c = mixCol(c, matRimAO, sideT * 0.68);
      return c;
    },
    1.0,
    true,
    {
      recordChart: useMattressTex,
      chartW: mWidth + mThick * 2,
      chartH: mLength + mThick * 2,
      uvFn: (u, v) => [
        u * 0.75 + 0.045 * Math.sin(v * 7.5 + u * 3.0),
        v * 0.85 + 0.035 * Math.cos(u * 6.5 - v * 4.0),
        u,
        v,
      ],
    }
  );

  const prevMatTargetLM = matTarget.lightmapEnabled;
  matTarget.setLightmap(false);

  // Crumpled Cool-Ivory White-Cream Duvet (`cloth` PBR, `[0.88, 0.84, 0.78]` crests -> `[0.18, 0.16, 0.14]` valleys!)
  const sheetCrest = [0.88, 0.84, 0.78];
  const sheetMid = [0.46, 0.43, 0.39];
  const sheetTrough = [0.18, 0.16, 0.14];

  const blkRows = 30, blkCols = 32;
  const blkGrid = [];
  const blkFoldNorm = [];
  for (let r = 0; r <= blkRows; r++) {
    const vt = r / blkRows;
    const row = [];
    const fRow = [];
    for (let c = 0; c <= blkCols; c++) {
      const ut = c / blkCols;
      const lx = lerp(-0.50, 0.68, ut) + 0.058 * Math.sin(vt * Math.PI * 2.4) + 0.022 * Math.cos(ut * 7.5);
      const lz = lerp(-0.28, 0.84, vt) + 0.058 * Math.sin(ut * Math.PI * 2.8 - 0.5);

      const leftTuck = clamp(ut / 0.11, 0.32, 1.0);
      const env = (Math.sin(clamp(vt * 1.08, 0, 1) * Math.PI) * 0.78 + 0.22) * leftTuck;

      const d1 = ut * 2.15 + vt * 1.55 + 0.16 * Math.sin(vt * 5.4 - ut * 3.2);
      const d2 = ut * 2.85 - vt * 2.10 + 0.24 + 0.14 * Math.cos(ut * 4.8 + vt * 4.1);
      const d3 = ut * 5.40 + vt * 4.10 + 0.35;

      const ridge1 = Math.pow(triFold(d1), 1.24) * 0.090;
      const ridge2 = Math.pow(triFold(d2), 1.34) * 0.056;
      const crinkle = (triFold(d3) - 0.5) * 0.022;

      const bunchA = 0.038 * Math.exp(-Math.pow((ut - 0.28) / 0.17, 2) - Math.pow((vt - 0.27) / 0.18, 2));
      const bunchB = 0.036 * Math.exp(-Math.pow((ut - 0.66) / 0.18, 2) - Math.pow((vt - 0.40) / 0.20, 2));
      const bunchC = 0.030 * Math.exp(-Math.pow((ut - 0.36) / 0.19, 2) - Math.pow((vt - 0.74) / 0.17, 2));
      const troughDip = 0.036 * Math.exp(-Math.pow((ut - 0.48) / 0.22, 2) - Math.pow((vt - 0.52) / 0.24, 2));

      const fold = Math.max(0.0, (ridge1 + ridge2 + bunchA + bunchB + bunchC - troughDip) * env + crinkle);
      fRow.push(clamp(fold / 0.128, 0.0, 1.0));

      let ly;
      if (lx <= 0.49 && lz <= 0.74) {
        ly = mThick - 0.012 + fold;
      } else {
        const overSide = Math.max(0, (lx - 0.49) / 0.19);
        const overFront = Math.max(0, (lz - 0.74) / 0.14);
        const dropT = clamp(Math.hypot(overSide, overFront), 0, 1);
        const sCurve = dropT * dropT * (3 - 2 * dropT);
        ly = lerp(mThick - 0.008, 0.008, sCurve) + fold * (1.0 - 0.58 * sCurve);
      }
      row.push(mW(lx, ly, lz));
    }
    blkGrid.push(row);
    blkFoldNorm.push(fRow);
  }
  addSmoothThickClothGrid(
    cloth,
    blkGrid,
    (_u, _v, r, c) => {
      const w = (blkFoldNorm[r] && blkFoldNorm[r][c] !== undefined) ? blkFoldNorm[r][c] : 0.5;
      return w > 0.48
        ? mixCol(sheetMid, sheetCrest, clamp((w - 0.48) / 0.52, 0, 1))
        : mixCol(sheetTrough, sheetMid, clamp(w / 0.48, 0, 1));
    },
    0.016,
    0.78,
    3.8,
    3.8
  );

  // Slumped Crooked Stained Pillow (`16x14` smooth!)
  const pilCols = 16, pilRows = 14;
  const pilTop = [], pilBot = [];
  for (let r = 0; r <= pilRows; r++) {
    const v = r / pilRows;
    const tRow = [], bRow = [];
    for (let c = 0; c <= pilCols; c++) {
      const u = c / pilCols;
      const dome = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
      const headDent = Math.exp(-Math.pow((u - 0.48) / 0.28, 2) - Math.pow((v - 0.5) / 0.32, 2)) * 0.044;
      const wrinkle = (0.009 * Math.sin(u * Math.PI * 5.0 + v * 4.0) + 0.005 * Math.cos(u * 11.0 - v * 8.0)) * dome;
      const lx = -0.04 + (u - 0.5) * 0.64 + (v - 0.5) * 0.08;
      const lz = -0.60 + (v - 0.5) * 0.42 - (u - 0.5) * 0.06;
      const baseH = mThick - 0.014;
      tRow.push(mW(lx, baseH + 0.018 + Math.pow(dome, 0.58) * 0.112 - headDent + wrinkle, lz));
      bRow.push(mW(lx, baseH + 0.018 - Math.pow(dome, 0.7) * 0.016, lz));
    }
    pilTop.push(tRow);
    pilBot.push(bRow);
  }
  const pilClean = useMattressTex ? [0.82, 0.78, 0.70] : clothTint([0.32, 0.29, 0.24]);
  const pilStain = useMattressTex ? [0.42, 0.36, 0.28] : clothTint([0.15, 0.12, 0.085]);
  addSmoothMeshGrid(
    matTarget,
    pilTop,
    (u, v) => {
      const dent = Math.exp(-Math.pow((u - 0.48) / 0.30, 2) - Math.pow((v - 0.5) / 0.34, 2));
      return mixCol(pilClean, pilStain, dent * 0.78);
    },
    1.8,
    true
  );
  addSmoothMeshGrid(matTarget, pilBot, pilStain, 1.8, false);
  matTarget.setLightmap(prevMatTargetLM);

  // --------------------------------------------------------------------------
  // C. Matte Rubber Car Tire + Crumpled Dirty Clothes Piles + Torn Charcoal Plastic Bags!
  // --------------------------------------------------------------------------
  {
    const tx = cx - 1.38, ty = baseY - 0.008, tz = cz - 0.98;
    const tiltX = 0.24, rotT = 0.55;
    const segs = 24;
    const rInner = 0.185, rMid = 0.268, rOuter = 0.335, halfW = 0.105;
    const prof = [
      [rInner, -halfW * 0.72],
      [rMid,   -halfW * 1.06],
      [rOuter * 0.97, -halfW * 0.88],
      [rOuter, -halfW * 0.42],
      [rOuter,  halfW * 0.42],
      [rOuter * 0.97,  halfW * 0.88],
      [rMid,    halfW * 1.06],
      [rInner,  halfW * 0.72],
      [rInner, -halfW * 0.72],
    ];
    const cT = Math.cos(tiltX), sT = Math.sin(tiltX);
    const cR = Math.cos(rotT), sR = Math.sin(rotT);
    const liftY = halfW * cT + rOuter * Math.abs(sT);
    const mapTire = (rad, yy, ang) => {
      const lx = Math.cos(ang) * rad;
      const lz0 = Math.sin(ang) * rad;
      const y1 = yy * cT - lz0 * sT;
      const z1 = yy * sT + lz0 * cT;
      return [tx + lx * cR + z1 * sR, ty + liftY + y1, tz - lx * sR + z1 * cR];
    };

    const tireGrid = [];
    for (let p = 0; p < prof.length; p++) {
      const [pr, py] = prof[p];
      const row = [];
      for (let i = 0; i <= segs; i++) {
        const ang = ((i % segs) / segs) * Math.PI * 2;
        const lug = (p >= 2 && p <= 5) ? (1.0 + 0.012 * Math.cos(ang * 14.0)) : 1.0;
        row.push(mapTire(pr * lug, py, ang));
      }
      tireGrid.push(row);
    }
    const tireDark = clothTint([0.013, 0.013, 0.015]);
    const tireGroove = clothTint([0.022, 0.022, 0.024]);
    const tireSide = clothTint([0.028, 0.026, 0.024]);
    addSmoothMeshGrid(
      cloth,
      tireGrid,
      (u, v) => {
        const isTread = v > 0.24 && v < 0.64;
        const groove = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * 14.0);
        return isTread ? mixCol(tireDark, tireGroove, groove) : tireSide;
      },
      2.8,
      true,
      { closedU: true, closedV: true }
    );
  }

  // Torn Dark Charcoal Plastic Trash Bags (`16x22` on `cloth`, sunk `-8mm` + tied/torn neck ears!)
  const addTornPlasticTrashBag = (bx, bz, rxB, ryB, rzB, rotBag = 0.0) => {
    const bagHigh = [0.044, 0.045, 0.050];
    const bagLow = [0.016, 0.017, 0.019];
    const latS = 16, lonS = 22;
    const bagG = [];
    for (let il = 0; il <= latS; il++) {
      const v = il / latS;
      const phi = lerp(0.0, Math.PI * 0.95, v);
      const pinch = 1.0 - 0.62 * Math.exp(-Math.pow((v - 0.16) / 0.065, 2));
      const row = [];
      for (let ic = 0; ic <= lonS; ic++) {
        const th = ((ic % lonS) / lonS) * Math.PI * 2 + rotBag;
        const crinkle = 1.0 + 0.15 * (triFold(th * 1.4 + v * 3.8) - 0.5) + 0.09 * Math.cos(th * 4.0 - v * 5.5);
        const sp = Math.sin(phi) * pinch * crinkle;
        const yRaw = baseY - 0.008 + ryB * (0.82 + Math.cos(phi));
        row.push([
          bx + Math.cos(th) * rxB * sp,
          Math.max(baseY - 0.006, yRaw),
          bz + Math.sin(th) * rzB * sp,
        ]);
      }
      bagG.push(row);
    }
    addSmoothMeshGrid(
      cloth,
      bagG,
      (u, v) => mixCol(bagLow, bagHigh, clamp(triFold(u * 6.0 + v * 4.0) * 0.8 + 0.15, 0, 1)),
      3.2,
      false,
      { closedU: true }
    );
  };
  addTornPlasticTrashBag(cx - 1.18, cz - 1.48, 0.25, 0.16, 0.23, 0.4);
  addTornPlasticTrashBag(bedX + 0.66, bedZ + 0.12, 0.20, 0.13, 0.22, -0.7);
  addTornPlasticTrashBag(cx + 1.56, cz - 1.38, 0.22, 0.14, 0.20, 1.1);

  // Crumpled Dirty Clothes Piles (`cloth` PBR with deep irregular folded waves, dark muted navy/olive/charcoal, sunk `-8mm`!)
  const addDirtyClothesPile = (gx, gz, gw, gd, gh, rotG, crestCol, valleyCol) => {
    const gxf = makeXform(gx, baseY - 0.008, gz, rotG);
    const rows = 14, cols = 16;
    const cg = [];
    const fw = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const row = [];
      const fRow = [];
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const dome = Math.pow(Math.sin(u * Math.PI) * Math.sin(v * Math.PI), 0.46);
        const w1 = Math.pow(triFold(u * 3.2 + v * 2.1 + 0.18), 1.3) * 0.60;
        const w2 = Math.pow(triFold(u * 2.3 - v * 3.1 + 0.42), 1.35) * 0.40;
        const sleeveFold = 0.35 * Math.exp(-Math.pow((u - 0.35) / 0.22, 2) - Math.pow((v - 0.62) / 0.16, 2));
        const hLocal = Math.max(0.0, dome * gh * (0.26 + 0.90 * (w1 + w2) + sleeveFold));
        const lx = (u - 0.5) * gw + 0.036 * Math.sin(v * 5.6 + 0.3);
        const lz = (v - 0.5) * gd + 0.034 * Math.cos(u * 5.2 - 0.4);
        row.push(gxf.toW(lx, hLocal, lz));
        fRow.push(clamp(w1 + w2 + sleeveFold * 0.5, 0, 1));
      }
      cg.push(row);
      fw.push(fRow);
    }
    addSmoothThickClothGrid(
      cloth,
      cg,
      (_u, _v, r, c) => mixCol(valleyCol, crestCol, (fw[r] && fw[r][c] !== undefined) ? fw[r][c] : 0.5),
      0.009,
      0.82,
      4.4,
      4.4
    );
  };
  // Tucked beside bed (`bedX + 0.70`, `bedX - 0.68`) & back-left corner (`cx - 1.05, cz - 1.24`)!
  addDirtyClothesPile(bedX + 0.70, bedZ + 0.44, 0.48, 0.54, 0.105, 0.38, [0.12, 0.14, 0.16], [0.038, 0.044, 0.052]);
  addDirtyClothesPile(bedX + 0.58, bedZ + 0.68, 0.36, 0.38, 0.078, -0.62, [0.16, 0.13, 0.10], [0.048, 0.038, 0.028]);
  addDirtyClothesPile(cx - 0.96, cz - 1.28, 0.52, 0.46, 0.110, 0.74, [0.13, 0.15, 0.11], [0.040, 0.046, 0.034]);
  addDirtyClothesPile(bedX - 0.68, bedZ + 0.42, 0.42, 0.50, 0.088, -0.28, [0.14, 0.13, 0.14], [0.042, 0.040, 0.044]);

  // --------------------------------------------------------------------------
  // D. Space Heater + Retro Radio + Slatted Wooden Milk Crate Beside Bed
  // --------------------------------------------------------------------------
  const heatX = bedX + 0.98;
  const heatZ = bedZ - 0.34;
  const heatRot = -0.14;
  const hxf = makeXform(heatX, baseY - 0.004, heatZ, heatRot);
  const hW = hxf.toW;

  const heaterPaint = [0.028, 0.031, 0.032];
  const heaterRust = [0.068, 0.032, 0.017];
  const heaterBlack = [0.008, 0.008, 0.010];

  for (const fx of [-0.23, 0.23]) {
    addBeam(metal, hW(fx, 0.015, -0.11), hW(fx, 0.015, 0.11), 0.038, 0.030, heaterRust);
    addBeam(metal, hW(fx, 0.03, 0), hW(fx, 0.08, 0), 0.035, 0.05, heaterRust);
  }
  metal.addBox(...hW(0, 0.33, 0), 0.48, 0.48, 0.14, heaterBlack, 0.9, heatRot);
  metal.addBox(...hW(0, 0.575, 0), 0.54, 0.035, 0.175, heaterPaint, 0.9, heatRot);
  metal.addBox(...hW(0, 0.09, 0), 0.54, 0.035, 0.175, heaterRust, 0.9, heatRot);
  metal.addBox(...hW(0, 0.33, -0.075), 0.54, 0.46, 0.025, heaterPaint, 0.9, heatRot);
  metal.addBox(...hW(-0.252, 0.33, 0), 0.036, 0.46, 0.175, heaterPaint, 0.9, heatRot);
  metal.addBox(...hW(0.252, 0.33, 0), 0.036, 0.46, 0.175, heaterPaint, 0.9, heatRot);

  for (let f = 0; f < 9; f++) {
    const fx = lerp(-0.20, 0.20, f / 8);
    metal.addBox(...hW(fx, 0.33, 0.076), 0.022, 0.41, 0.026, f % 3 === 0 ? heaterRust : heaterPaint, 1.0, heatRot);
  }
  for (const gy of [0.20, 0.33, 0.46]) {
    metal.addBox(...hW(0, gy, 0.084), 0.46, 0.016, 0.012, heaterRust, 1.0, heatRot);
  }
  metal.addCylinder(...hW(0.275, 0.46, 0.02), 0.018, 0.018, 0.018, 8, [0.02, 0.02, 0.02], 1.0, true, true);
  addCurvedTube(metal, [hW(-0.15, 0.59, 0), hW(-0.14, 0.625, 0), hW(0.14, 0.625, 0), hW(0.15, 0.59, 0)], 0.008, 6, [0.22, 0.20, 0.18], false, true);

  const crateX = heatX + 0.44, crateZ = heatZ + 0.10;
  const cxf = makeXform(crateX, baseY - 0.005, crateZ, 0.22);
  const cW = cxf.toW;
  for (const sx of [-0.16, 0.16]) {
    for (const sz of [-0.16, 0.16]) {
      wood.addBox(...cW(sx, 0.15, sz), 0.032, 0.30, 0.032, palletBlockCol, 0.95, 0.22);
    }
  }
  for (let sl = 0; sl < 4; sl++) {
    const sy = 0.045 + sl * 0.072;
    wood.addBox(...cW(0, sy, 0.16), 0.34, 0.048, 0.016, palletPineMid, 0.95, 0.22);
    wood.addBox(...cW(0, sy, -0.16), 0.34, 0.048, 0.016, palletPineMid, 0.95, 0.22);
    wood.addBox(...cW(0.16, sy, 0), 0.016, 0.048, 0.34, palletPineMid, 0.95, 0.22);
    wood.addBox(...cW(-0.16, sy, 0), 0.016, 0.048, 0.34, palletPineMid, 0.95, 0.22);
  }
  for (let topS = -2; topS <= 2; topS++) {
    wood.addBox(...cW(0, 0.305, topS * 0.068), 0.34, 0.016, 0.052, palletPineLight, 0.95, 0.22);
  }

  const radBaseY = 0.592;
  metal.addBox(...hW(0.01, radBaseY + 0.085, 0.0), 0.28, 0.17, 0.095, [0.22, 0.19, 0.15], 1.0, heatRot + 0.08);
  metal.addBox(...hW(-0.04, radBaseY + 0.075, 0.048), 0.15, 0.105, 0.010, [0.018, 0.018, 0.020], 1.0, heatRot + 0.08);
  metal.addBox(...hW(0.03, radBaseY + 0.145, 0.048), 0.22, 0.028, 0.010, [0.34, 0.32, 0.25], 1.0, heatRot + 0.08);
  for (const ky of [0.06, 0.10]) {
    const kp = hW(0.095, radBaseY + ky, 0.052);
    metal.addCylinder(kp[0], kp[1], kp[2], 0.014, 0.014, 0.014, 8, [0.32, 0.30, 0.26], 1.0, true, true);
  }
  addCurvedTube(metal, [hW(-0.12, radBaseY + 0.17, 0), hW(-0.12, radBaseY + 0.22, 0), hW(0.13, radBaseY + 0.22, 0), hW(0.13, radBaseY + 0.17, 0)], 0.006, 5, [0.02, 0.02, 0.022], false, true);
  metal.addTube(hW(0.11, radBaseY + 0.17, -0.02), hW(0.24, radBaseY + 0.48, -0.05), 0.003, 4, [0.38, 0.38, 0.38]);

  // --------------------------------------------------------------------------
  // E. WEATHERED CORRUGATED SHIPPING CARDBOARD BOX (`cardboard` PBR, Per-Face
  //    `0..1` UVs Mapping Corrugation, Stencils, Labels & Water Stains, Sunk `-8mm`!)
  // --------------------------------------------------------------------------
  const boxX = cx + 0.06;
  const boxZ = cz + 0.68;
  const boxRot = 0.16;
  const bxf = makeXform(boxX, baseY - 0.008, boxZ, boxRot);
  const bxW = bxf.toW;

  // Calibrated for `cardboard_albedo.webp` (linMean `[0.252, 0.172, 0.106]`) when `cardboard` PBR is passed!
  const cbOuter = hasCardTex ? [0.90, 0.87, 0.82] : [0.27, 0.17, 0.085];
  const cbSunlit = hasCardTex ? [1.02, 0.98, 0.92] : [0.35, 0.22, 0.115];
  const cbInner = hasCardTex ? [0.44, 0.40, 0.36] : [0.12, 0.072, 0.033];
  const cbBaseGrime = hasCardTex ? [0.32, 0.28, 0.23] : [0.09, 0.055, 0.026];

  const bSX = 0.62, bSY = 0.35, bSZ = 0.46, bT = 0.011;

  // Deformed `4x4` double-sided corrugated cardboard panel with explicit `[u0..u1, v0..v1]` texture region!
  const addCardboardPanel = (p00, p10, p11, p01, u0, v0, u1, v1, sagAmp, outerCol, bottomWaterStain = false) => {
    const rows = 4, cols = 4;
    const e1 = sub3(p10, p00);
    const e2 = sub3(p01, p00);
    const nOut = norm3(cross3(e1, e2));
    const frontG = [];
    const backG = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const fRow = [], bRow = [];
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const pBot = [lerp(p00[0], p10[0], u), lerp(p00[1], p10[1], u), lerp(p00[2], p10[2], u)];
        const pTop = [lerp(p01[0], p11[0], u), lerp(p01[1], p11[1], u), lerp(p01[2], p11[2], u)];
        const sag = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * sagAmp + 0.004 * Math.sin(u * 7.5 + v * 5.2);
        const crushY = (v > 0.75) ? -0.010 * Math.sin(u * Math.PI * 2.2 + 0.4) * ((v - 0.75) / 0.25) : 0.0;
        const fp = [
          lerp(pBot[0], pTop[0], v) + nOut[0] * sag,
          lerp(pBot[1], pTop[1], v) + nOut[1] * sag + crushY,
          lerp(pBot[2], pTop[2], v) + nOut[2] * sag,
        ];
        fRow.push(fp);
        bRow.push([fp[0] - nOut[0] * bT, fp[1] - nOut[1] * bT, fp[2] - nOut[2] * bT]);
      }
      frontG.push(fRow);
      backG.push(bRow);
    }
    const uvOpt = {
      uvFn: (u, v) => [lerp(u0, u1, u), lerp(v0, v1, v), u, v],
    };
    addSmoothMeshGrid(
      cardBoxB,
      frontG,
      (u, v) => {
        const stain = bottomWaterStain ? clamp(1.0 - v / (0.28 + 0.12 * Math.sin(u * 5.0)), 0, 1) : 0.0;
        const edgeWear = clamp(1.0 - Math.min(Math.min(u, 1 - u), Math.min(v, 1 - v)) * 10.0, 0, 0.35);
        let c = mixCol(outerCol, cbBaseGrime, Math.max(stain * 0.85, edgeWear * 0.45));
        return c;
      },
      1.0,
      false,
      uvOpt
    );
    addSmoothMeshGrid(cardBoxB, backG, cbInner, 1.0, true, uvOpt);
  };

  // Bottom inner floor sheet
  cardBoxB.addQuadUV(
    bxW(-bSX * 0.5, 0.008, bSZ * 0.5),
    bxW(bSX * 0.5, 0.008, bSZ * 0.5),
    bxW(bSX * 0.5, 0.008, -bSZ * 0.5),
    bxW(-bSX * 0.5, 0.008, -bSZ * 0.5),
    0.15, 0.15, 0.85, 0.85,
    cbInner
  );

  // 4 Slightly buckled/crushed box walls mapped to rich regions of `cardboard_albedo.webp` (FRAGILE stencil, barcode stickers, tape, water stains!)
  // Front (+Z in local = camera-facing after 180-deg rotation is -Z! Wait: camera is at -Z world = +Z pre-rotation!! So +Z IS camera-facing!)
  addCardboardPanel(
    bxW(-bSX * 0.5, 0, bSZ * 0.5), bxW(bSX * 0.5, 0, bSZ * 0.5),
    bxW(bSX * 0.5, bSY, bSZ * 0.5), bxW(-bSX * 0.5, bSY, bSZ * 0.5),
    0.04, 0.06, 0.92, 0.64, -0.012, cbOuter, true
  );
  // Back (-Z in local)
  addCardboardPanel(
    bxW(bSX * 0.5, 0, -bSZ * 0.5), bxW(-bSX * 0.5, 0, -bSZ * 0.5),
    bxW(-bSX * 0.5, bSY, -bSZ * 0.5), bxW(bSX * 0.5, bSY, -bSZ * 0.5),
    0.08, 0.36, 0.94, 0.94, -0.010, cbOuter, true
  );
  // Right (+X in local = left side in camera view!)
  addCardboardPanel(
    bxW(bSX * 0.5, 0, bSZ * 0.5), bxW(bSX * 0.5, 0, -bSZ * 0.5),
    bxW(bSX * 0.5, bSY, -bSZ * 0.5), bxW(bSX * 0.5, bSY, bSZ * 0.5),
    0.18, 0.42, 0.86, 0.92, 0.011, cbSunlit, true
  );
  // Left (-X in local = right sunlit side in camera view!)
  addCardboardPanel(
    bxW(-bSX * 0.5, 0, -bSZ * 0.5), bxW(-bSX * 0.5, 0, bSZ * 0.5),
    bxW(-bSX * 0.5, bSY, bSZ * 0.5), bxW(-bSX * 0.5, bSY, -bSZ * 0.5),
    0.10, 0.12, 0.84, 0.86, 0.010, cbSunlit, true
  );

  // 4 Warped / Dented Open Corrugated Top Flaps with per-flap `0..1` UVs!
  addCardboardPanel(
    bxW(-bSX * 0.5, bSY, bSZ * 0.5), bxW(bSX * 0.5, bSY, bSZ * 0.5),
    bxW(bSX * 0.49, bSY - 0.17, bSZ * 0.5 + 0.17), bxW(-bSX * 0.50, bSY - 0.19, bSZ * 0.5 + 0.18),
    0.08, 0.52, 0.90, 0.94, 0.014, cbSunlit, false
  );
  addCardboardPanel(
    bxW(-bSX * 0.5, bSY, -bSZ * 0.5), bxW(-bSX * 0.5, bSY, bSZ * 0.5),
    bxW(-0.03, bSY + 0.012, bSZ * 0.47), bxW(-0.02, bSY + 0.008, -bSZ * 0.47),
    0.16, 0.10, 0.78, 0.52, -0.012, cbOuter, false
  );
  addCardboardPanel(
    bxW(bSX * 0.5, bSY, -bSZ * 0.5), bxW(-bSX * 0.5, bSY, -bSZ * 0.5),
    bxW(-bSX * 0.48, bSY + 0.022, 0.02), bxW(bSX * 0.48, bSY + 0.016, 0.04),
    0.12, 0.48, 0.88, 0.88, -0.010, cbSunlit, false
  );
  addCardboardPanel(
    bxW(bSX * 0.5, bSY, bSZ * 0.5), bxW(bSX * 0.5, bSY, -bSZ * 0.5),
    bxW(bSX * 0.5 + 0.16, bSY + 0.08, -bSZ * 0.47), bxW(bSX * 0.5 + 0.15, bSY + 0.05, bSZ * 0.48),
    0.20, 0.14, 0.88, 0.60, 0.013, cbSunlit, false
  );

  const addCurledPaper = (px, py, pz, pw, pd, pRot, linCol) => {
    const pxf = makeXform(px, py, pz, pRot);
    const col = clothTint(linCol);
    const g = [];
    for (let r = 0; r <= 4; r++) {
      const row = [];
      for (let c = 0; c <= 5; c++) {
        const u = (c / 5 - 0.5) * pw;
        const v = (r / 4 - 0.5) * pd;
        const curl = 0.008 * Math.pow(c / 5, 2) + 0.003 * Math.sin(r * 1.8 + c);
        row.push(pxf.toW(u, curl, v));
      }
      g.push(row);
    }
    addSmoothThickClothGrid(cloth, g, () => col, 0.0022, 0.88, 3.0);
  };
  addCurledPaper(...bxW(0.06, bSY + 0.024, -0.02), 0.22, 0.28, boxRot + 0.18, [0.40, 0.37, 0.31]);
  addCurledPaper(...bxW(0.13, bSY + 0.030, 0.05), 0.18, 0.24, boxRot - 0.28, [0.36, 0.30, 0.17]);
  addCurledPaper(...bxW(-0.15, 0.006, 0.44), 0.24, 0.28, boxRot + 0.52, [0.32, 0.29, 0.24]);

  const addSprayCan = (sx, sy, sz, capLinCol, labelLinCol) => {
    metal.addCylinder(sx, sy, sz, 0.029, 0.029, 0.012, 12, [0.22, 0.21, 0.19], 1.0, false, true);
    metal.addCylinder(sx, sy + 0.012, sz, 0.028, 0.028, 0.132, 12, [0.14, 0.13, 0.12], 1.0, false, false);
    cloth.addCylinder(sx, sy + 0.028, sz, 0.0288, 0.0288, 0.086, 12, clothTint(labelLinCol), 2.8, false, false);
    metal.addCylinder(sx, sy + 0.144, sz, 0.029, 0.019, 0.020, 12, [0.24, 0.23, 0.21], 1.0, true, false);
    cloth.addCylinder(sx, sy + 0.164, sz, 0.019, 0.018, 0.032, 12, clothTint(capLinCol), 2.8, true, false);
  };
  const boxCanPos = bxW(-0.17, bSY + 0.020, 0.08);
  addSprayCan(boxCanPos[0], boxCanPos[1], boxCanPos[2], [0.26, 0.24, 0.20], [0.18, 0.16, 0.14]);
  addHorizontalCan(metal, ...bxW(-0.44, 0.004, 0.16), 0.021, 0.112, boxRot + 1.15, [0.12, 0.13, 0.13], [0.17, 0.14, 0.11], true);

  const addWaterBottle = (wx, wy, wz) => {
    const petCol = [0.26, 0.29, 0.25];
    const capDusty = clothTint([0.18, 0.18, 0.16]);
    gls.addCylinder(wx, wy, wz, 0.026, 0.027, 0.078, 12, petCol, 1.0, false, true);
    gls.addCylinder(wx, wy + 0.078, wz, 0.027, 0.022, 0.022, 12, petCol, 1.0, false, false);
    gls.addCylinder(wx, wy + 0.100, wz, 0.022, 0.026, 0.046, 12, petCol, 1.0, false, false);
    gls.addCylinder(wx, wy + 0.146, wz, 0.026, 0.011, 0.040, 12, petCol, 1.0, false, false);
    cloth.addCylinder(wx, wy + 0.186, wz, 0.011, 0.011, 0.015, 10, capDusty, 2.2, true, false);
  };
  addWaterBottle(...bxW(0.18, 0.004, -0.38));
  addHorizontalCan(gls, ...bxW(-0.12, 0.004, -0.44), 0.022, 0.155, boxRot + 0.42, [0.22, 0.25, 0.21], null, true);

  // --------------------------------------------------------------------------
  // F. OPEN CONCAVE DENTED WEATHERED ALUMINUM COOKING POT / WOK (`C1`!)
  //    (Shifted to `(cx + 1.08, cz + 0.50)`, outer dented wall on `rust`, matte
  //     charred smoky interior `[0.06,0.06,0.065]` -> `[0.16,0.16,0.17]` on `clutter`,
  //     thin rolled upper lip & curved riveted side handle on `iron`!)
  // --------------------------------------------------------------------------
  const wokX = cx + 1.08;
  const wokZ = cz + 0.50;
  {
    // Tilt open mouth ~12.5 deg (`0.22 rad`) toward pre-rotation `(-0.42, +Y, +0.91)` -> directly faces camera after 180-deg XZ rotation!
    const wokTilt = 0.22;
    const wokYaw = 0.44;
    const cT = Math.cos(wokTilt), sT = Math.sin(wokTilt);
    const cY = Math.cos(wokYaw), sY = Math.sin(wokYaw);
    const mapWok = (lx, ly, lz) => {
      const y1 = ly * cT - lz * sT;
      const z1 = ly * sT + lz * cT;
      return [
        wokX + lx * cY - z1 * sY,
        baseY + 0.018 + y1,
        wokZ + lx * sY + z1 * cY,
      ];
    };

    const wokSegs = 26;
    const dentMod = (a, v) =>
      1.0 +
      (0.048 * Math.sin(a * 3.0 + 0.65) - 0.034 * Math.cos(a * 5.0 - 0.42) + 0.018 * Math.sin(a * 7.0 + 1.2)) *
      Math.pow(v, 0.75);

    // Outer profile (`rust` PBR: bottom center -> dented flared wall -> thick rolled upper lip!)
    const outerProf = [
      [0.002, 0.000],
      [0.072, 0.003],
      [0.128, 0.016],
      [0.172, 0.040],
      [0.206, 0.070],
      [0.230, 0.098],
      [0.242, 0.110],
      [0.246, 0.114],
      [0.234, 0.112],
    ];
    // Inner hollow concave profile (`clutter` matte `rough=0.86`: smoky dark charred aluminum interior!)
    const innerProf = [
      [0.002, 0.009],
      [0.066, 0.012],
      [0.120, 0.024],
      [0.164, 0.047],
      [0.198, 0.076],
      [0.222, 0.102],
      [0.234, 0.112],
    ];

    const outerGrid = outerProf.map(([rad, yy], rIdx) => {
      const v = rIdx / (outerProf.length - 1);
      const row = [];
      for (let c = 0; c <= wokSegs; c++) {
        const a = ((c % wokSegs) / wokSegs) * Math.PI * 2;
        const dm = dentMod(a, v);
        const lipWarp = v > 0.7 ? 0.005 * Math.cos(a * 3.0 - 0.8) : 0.0;
        row.push(mapWok(Math.cos(a) * rad * dm, yy + lipWarp, Math.sin(a) * rad * dm));
      }
      return row;
    });

    const innerGrid = innerProf.map(([rad, yy], rIdx) => {
      const v = rIdx / (innerProf.length - 1);
      const row = [];
      for (let c = 0; c <= wokSegs; c++) {
        const a = ((c % wokSegs) / wokSegs) * Math.PI * 2;
        const dm = dentMod(a, v * 0.92);
        const lipWarp = v > 0.8 ? 0.005 * Math.cos(a * 3.0 - 0.8) : 0.0;
        row.push(mapWok(Math.cos(a) * rad * dm, yy + lipWarp, Math.sin(a) * rad * dm));
      }
      return row;
    });

    // Cool tarnished pewter/soot-aluminum compensation for `rust_metal_albedo.webp` (`[0.140, 0.074, 0.030]`)
    const wokOuterTop = hasRustTex ? [0.72, 0.96, 1.48] : [0.14, 0.14, 0.145];
    const wokOuterSoot = hasRustTex ? [0.22, 0.28, 0.42] : [0.035, 0.035, 0.038];
    addSmoothMeshGrid(
      rustB,
      outerGrid,
      (u, v) => {
        const scorch = 0.5 + 0.5 * Math.sin(u * Math.PI * 6.0 + v * 5.0);
        return mixCol(wokOuterSoot, wokOuterTop, clamp(Math.pow(v, 0.85) * (0.68 + 0.32 * scorch), 0, 1));
      },
      2.6,
      true,
      { closedU: true, uvScaleV: 1.8 }
    );

    // Matte charred smoky soot-aluminum inner bowl on `card` (`clutter`, `rough = 0.86` -> ZERO bright silver sky reflection!)
    const wokInnerChar = [0.06, 0.06, 0.065];
    const wokInnerWall = [0.115, 0.115, 0.122];
    const wokInnerRim = [0.16, 0.16, 0.17];
    const wokRimLip = [0.18, 0.185, 0.195];
    addSmoothMeshGrid(
      card,
      innerGrid,
      (u, v) => {
        const grease = 0.5 + 0.5 * Math.cos(u * Math.PI * 8.0 - v * 6.0);
        if (v > 0.84) return mixCol(wokInnerWall, wokInnerRim, (v - 0.84) / 0.16);
        return mixCol(wokInnerChar, wokInnerWall, clamp(Math.pow(v, 1.25) * (0.65 + 0.35 * grease), 0, 1));
      },
      1.8,
      false,
      { closedU: true }
    );

    // Thin rolled upper aluminum rim torus ring (`iron`) + curved riveted side handle (`iron`)!
    const rimRing = [];
    for (let c = 0; c < wokSegs; c++) {
      const a = (c / wokSegs) * Math.PI * 2;
      const dm = dentMod(a, 1.0);
      const lipWarp = 0.005 * Math.cos(a * 3.0 - 0.8);
      rimRing.push(mapWok(Math.cos(a) * 0.239 * dm, 0.112 + lipWarp, Math.sin(a) * 0.239 * dm));
    }
    addCurvedTube(metal, rimRing, 0.0068, 7, (_, idx) => (idx % 3 === 0 ? [0.10, 0.10, 0.105] : wokRimLip), true, false);

    // Curved Riveted Side Handle sticking out clearly to the side (`hAng = 0.18`)
    const hAng = 0.18;
    const chA = Math.cos(hAng), shA = Math.sin(hAng);
    const dmH = dentMod(hAng, 0.9);
    const mountP = mapWok(chA * 0.224 * dmH, 0.088, shA * 0.224 * dmH);
    metal.addCylinder(mountP[0], mountP[1] - 0.010, mountP[2], 0.022, 0.020, 0.022, 8, [0.09, 0.09, 0.095], 1.0, true, true);
    for (const rOff of [-0.014, 0.014]) {
      const rAng = hAng + rOff * 4.5;
      const rp = mapWok(Math.cos(rAng) * 0.232 * dmH, 0.092, Math.sin(rAng) * 0.232 * dmH);
      metal.addCylinder(rp[0], rp[1] - 0.004, rp[2], 0.0055, 0.0055, 0.008, 6, wokRimLip, 1.0, true, true);
    }
    const handleSpine = [
      mapWok(chA * 0.228 * dmH, 0.094, shA * 0.228 * dmH),
      mapWok(chA * 0.285, 0.124, shA * 0.285),
      mapWok(chA * 0.355, 0.152, shA * 0.355),
      mapWok(chA * 0.415, 0.168, shA * 0.415),
    ];
    for (let s = 0; s < handleSpine.length - 1; s++) {
      addBeam(
        metal,
        handleSpine[s],
        handleSpine[s + 1],
        s === 2 ? 0.032 : 0.026,
        0.008,
        s === 0 ? [0.08, 0.08, 0.085] : [0.15, 0.155, 0.16],
        1.2
      );
    }
    const eyeRing = [];
    for (let k = 0; k < 8; k++) {
      const ea = (k / 8) * Math.PI * 2;
      eyeRing.push(mapWok(chA * (0.426 + Math.cos(ea) * 0.012), 0.170, shA * (0.426 + Math.cos(ea) * 0.012) + Math.sin(ea) * 0.012));
    }
    addCurvedTube(metal, eyeRing, 0.0035, 5, wokRimLip, true, false);
    const earAng = hAng + Math.PI;
    const ceA = Math.cos(earAng), seA = Math.sin(earAng);
    const earLoop = [
      mapWok(ceA * 0.226, 0.092, seA * 0.226 - 0.030),
      mapWok(ceA * 0.268, 0.108, seA * 0.268 - 0.018),
      mapWok(ceA * 0.268, 0.108, seA * 0.268 + 0.018),
      mapWok(ceA * 0.226, 0.092, seA * 0.226 + 0.030),
    ];
    addCurvedTube(metal, earLoop, 0.0055, 6, [0.13, 0.13, 0.135], false, true);
  }

  // 2 Grimy Golden-Tan Hinged Takeout Clamshells Framed Cleanly Beside / Front-Left of Wok (`> 0.42m` clear of wok center!)
  const addBurgerClamshell = (fx, fz, fRot, lidOpenRad, boxTint) => {
    const fxf = makeXform(fx, baseY - 0.003, fz, fRot);
    const fW = fxf.toW;
    const greaseCol = scale3(boxTint, 0.42);
    const rOut = 0.078, hTray = 0.034;

    const trayG = [
      [fW(-rOut, hTray, -rOut), fW(0, hTray, -rOut * 1.02), fW(rOut, hTray, -rOut)],
      [fW(-rOut * 1.02, hTray * 0.45, 0), fW(0, 0.004, 0), fW(rOut * 1.02, hTray * 0.45, 0)],
      [fW(-rOut, hTray, rOut), fW(0, hTray, rOut * 1.02), fW(rOut, hTray, rOut)],
    ];
    addSmoothThickClothGrid(cloth, trayG, (u, v) => (Math.hypot(u - 0.5, v - 0.5) < 0.30 ? greaseCol : boxTint), 0.004, 0.82, 3.0);

    const cL = Math.cos(lidOpenRad), sL = Math.sin(lidOpenRad);
    const lidPt = (lx, ly, dzFromHinge) => {
      const ry = dzFromHinge * sL + ly * cL;
      const rz = -rOut - dzFromHinge * cL + ly * sL;
      return fW(lx, Math.max(0.004, hTray + ry), rz);
    };
    const lidG = [
      [lidPt(-rOut, 0, 0), lidPt(0, 0.004, 0), lidPt(rOut, 0, 0)],
      [lidPt(-rOut, 0.004, rOut), lidPt(0, 0.026, rOut), lidPt(rOut, 0.004, rOut)],
      [lidPt(-rOut, 0, rOut * 2), lidPt(0, 0.004, rOut * 2), lidPt(rOut, 0, rOut * 2)],
    ];
    addSmoothThickClothGrid(cloth, lidG, (u, v) => mixCol(boxTint, greaseCol, 0.25 * (1.0 - Math.sin(u * Math.PI) * Math.sin(v * Math.PI))), 0.004, 0.82, 3.0);
  };
  const clam1X = cx + 0.66, clam1Z = cz + 0.58;
  const clam2X = cx + 0.82, clam2Z = cz + 0.86;
  addBurgerClamshell(clam1X, clam1Z, 0.42, 0.36, [0.54, 0.41, 0.19]);
  addBurgerClamshell(clam2X, clam2Z, 0.85, 0.24, [0.46, 0.35, 0.16]);

  // Low Wooden Step-Stool + Heavily Dirtied / Grime-Streaked Bucket in Right-Wall Shadow (`cx + 1.38, cz - 0.85`)!
  const stX = cx + 1.38, stZ = cz - 0.85;
  const stXf = makeXform(stX, baseY - 0.005, stZ, -0.18);
  const stW = stXf.toW;
  wood.addBox(...stW(0, 0.23, 0), 0.44, 0.028, 0.28, palletPineLight, 0.95, -0.18);
  for (const lx of [-0.17, 0.17]) {
    for (const lz of [-0.10, 0.10]) {
      addBeam(wood, stW(lx * 1.12, 0, lz * 1.12), stW(lx, 0.22, lz), 0.034, 0.034, stoolPine, 0.95);
    }
    addBeam(wood, stW(lx, 0.09, -0.11), stW(lx, 0.09, 0.11), 0.024, 0.028, stoolPine, 0.95);
  }
  {
    const bkPos = stW(-0.02, 0.242, -0.02);
    const bkRows = 10, bkSegs = 18;
    const bkOuterG = [], bkInnerG = [];
    for (let r = 0; r <= bkRows; r++) {
      const v = r / bkRows;
      const rad = lerp(0.104, 0.130, v) + (v > 0.86 ? 0.005 : 0.0);
      const yy = v * 0.205;
      const oRow = [], iRow = [];
      for (let c = 0; c <= bkSegs; c++) {
        const a = ((c % bkSegs) / bkSegs) * Math.PI * 2;
        const dent = 1.0 + 0.022 * Math.sin(a * 3.0 + v * 2.0);
        oRow.push([bkPos[0] + Math.cos(a) * rad * dent, bkPos[1] + yy, bkPos[2] + Math.sin(a) * rad * dent]);
        iRow.push([bkPos[0] + Math.cos(a) * (rad - 0.006) * dent, bkPos[1] + Math.max(0.008, yy), bkPos[2] + Math.sin(a) * (rad - 0.006) * dent]);
      }
      bkOuterG.push(oRow);
      bkInnerG.push(iRow);
    }
    const bkPutty = [0.34, 0.31, 0.26];
    const bkStreak = [0.16, 0.14, 0.11];
    const bkSootBand = [0.075, 0.062, 0.048];
    const bkDirtyRim = [0.12, 0.105, 0.088];
    addSmoothMeshGrid(
      cloth,
      bkOuterG,
      (u, v) => {
        if (v > 0.86) return bkDirtyRim;
        const drip = Math.pow(0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 5.0 + 0.8) * Math.cos(u * Math.PI * 2 * 3.0 - v * 2.5), 1.6);
        const lowBand = clamp(1.0 - v / 0.28, 0, 1);
        let c = mixCol(bkPutty, bkStreak, drip * 0.78);
        c = mixCol(c, bkSootBand, lowBand * 0.88);
        return c;
      },
      3.6,
      true,
      { closedU: true }
    );
    addSmoothMeshGrid(cloth, bkInnerG, [0.065, 0.058, 0.048], 3.2, false, { closedU: true });
    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
      const a = (k / 10) * Math.PI;
      bailPts.push([
        bkPos[0] + Math.cos(a) * 0.136,
        bkPos[1] + 0.185 - Math.sin(a) * 0.095,
        bkPos[2] + Math.sin(a) * 0.105,
      ]);
    }
    addCurvedTube(metal, bailPts, 0.004, 5, [0.05, 0.03, 0.02], false, true);
  }

  // Heavily Desaturated Grimy Dark Charcoal-Olive Weathered Rubber Coiled Hose (`[0.14,0.14,0.12]`, flush `-6mm`!)
  const hoseCenterX = cx - 1.72, hoseCenterZ = cz + 0.60;
  const hoseBaseOlive = [0.14, 0.14, 0.12];
  const hoseMudDark = [0.042, 0.040, 0.033];
  const hoseDustPatch = [0.19, 0.18, 0.14];
  for (let loop = 0; loop < 5; loop++) {
    const coilPts = [];
    const segs = 24;
    const rxC = 0.24 + (loop % 2) * 0.045;
    const rzC = 0.36 - (loop % 2) * 0.032;
    const phase = loop * 0.74;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const kink = 0.012 * Math.sin(a * 3.0 + loop * 1.4);
      const leanUp = Math.max(0, Math.cos(a)) * (0.11 + loop * 0.042);
      coilPts.push([
        hoseCenterX + Math.cos(a + phase) * (rxC + kink) + loop * 0.015,
        baseY - 0.006 + 0.017 + loop * 0.019 + leanUp,
        hoseCenterZ + Math.sin(a + phase) * (rzC - kink),
      ]);
    }
    addCurvedTube(
      cloth,
      coilPts,
      (_, idx) => 0.0175 * (1.0 + 0.04 * Math.sin(idx * 2.2)),
      8,
      (t, _idx, ang, _rIdx, nrm) => {
        const up = nrm ? nrm[1] : 0.0;
        const mud = 0.5 + 0.5 * Math.sin(t * 23.0 + ang * 2.0 + loop * 1.9);
        const underSoot = clamp(0.45 - 0.50 * up, 0, 0.85);
        let c = mud > 0.62 ? mixCol(hoseBaseOlive, hoseDustPatch, (mud - 0.62) * 2.0) : mixCol(hoseMudDark, hoseBaseOlive, mud * 1.6);
        return mixCol(c, hoseMudDark, underSoot);
      },
      true,
      false,
      4.4,
      true
    );
  }
  const hoseTail = [
    [hoseCenterX + 0.16, baseY + 0.011, hoseCenterZ + 0.30],
    [hoseCenterX + 0.28, baseY + 0.011, hoseCenterZ + 0.42],
    [hoseCenterX + 0.42, baseY + 0.011, hoseCenterZ + 0.46],
  ];
  addCurvedTube(cloth, hoseTail, 0.017, 8, hoseMudDark, false, true, 3.6);
  addCurvedTube(metal, [hoseTail[2], [hoseCenterX + 0.46, baseY + 0.012, hoseCenterZ + 0.47]], 0.020, 8, [0.16, 0.13, 0.07], false, true);

  // --------------------------------------------------------------------------
  // G. CLUSTERED BOTTLES, CRUSHED TIN CANS & HALF-BURIED (`-15mm`) IRREGULAR
  //    MULTI-FACETED MASONRY / BRICK / MORTAR CHUNKS (ZERO CONFETTI!)
  // --------------------------------------------------------------------------
  const isClearOfHero = (px, pz) => {
    if (Math.abs(px - bedX) < 0.78 && Math.abs(pz - bedZ) < 1.12) return false;
    if (Math.abs(px - boxX) < 0.46 && Math.abs(pz - boxZ) < 0.40) return false;
    if (Math.hypot(px - wokX, pz - wokZ) < 0.44) return false;
    if (Math.hypot(px - clam1X, pz - clam1Z) < 0.22 || Math.hypot(px - clam2X, pz - clam2Z) < 0.22) return false;
    if (Math.hypot(px - stX, pz - stZ) < 0.32) return false;
    if (Math.abs(px - heatX) < 0.38 && Math.abs(pz - heatZ) < 0.26) return false;
    if (Math.abs(px - pilCenterX) < 0.38 && Math.abs(pz - pilCenterZ) < 0.38) return false;
    return true;
  };

  // Organic litter cluster anchors near wok, clamshells, box, & shadowed stool (`ref4`)!
  const sampleBottleCanCluster = (idx) => {
    const anchors = [
      [wokX - 0.32, wokZ + 0.18, 0.34],  // Around wok & clamshells
      [wokX + 0.14, wokZ - 0.34, 0.30],  // Behind wok
      [boxX + 0.48, boxZ + 0.14, 0.32],  // Between box & wok
      [stX - 0.26,  stZ + 0.28,  0.34],  // Beside shadowed stool
      [bedX + 0.72, bedZ + 0.85, 0.36],  // Foot of pallet bed
      [cx - 0.65,   cz + 0.85,   0.42],  // Near pillar / box shadow
    ];
    const [ax, az, rad] = anchors[idx % anchors.length];
    for (let t = 0; t < 14; t++) {
      const ang = rng() * Math.PI * 2;
      const r = (0.25 + Math.pow(rng(), 0.85) * 0.85) * rad;
      const px = clamp(ax + Math.cos(ang) * r, cx - 1.88, cx + 1.88);
      const pz = clamp(az + Math.sin(ang) * r, cz - 1.88, cz + 1.88);
      if (isClearOfHero(px, pz)) return [px, pz];
    }
    return [cx + 0.58 + rng() * 0.45, cz + 0.20 + rng() * 0.35];
  };

  const tinPalette = [
    [0.14, 0.088, 0.050],
    [0.095, 0.105, 0.080],
    [0.12, 0.13, 0.14],
    [0.19, 0.135, 0.072],
  ];
  const labelPalette = [
    [0.21, 0.18, 0.14],
    [0.18, 0.12, 0.07],
    [0.19, 0.17, 0.13],
    [0.15, 0.10, 0.068],
  ];
  const glassPalette = [
    [0.14, 0.068, 0.022], // Weathered amber glass
    [0.07, 0.12, 0.055],  // Dark olive-green wine/beer glass
    [0.20, 0.23, 0.20],   // Grimy clear glass
  ];

  let uprightBottlesUsed = 0;
  let uprightCansUsed = 0;

  for (let i = 0; i < 36; i++) {
    const [px, pz] = sampleBottleCanCluster(i);
    const rAng = rng() * Math.PI * 2;
    if (i % 3 === 0) {
      const gCol = jitterColor(glassPalette[(i / 3) % glassPalette.length | 0], 0.14, rng);
      const rBot = 0.021 + (i % 2) * 0.002;
      const makeUpright = ((i % 6 === 3) && uprightBottlesUsed < 4);
      if (makeUpright) {
        uprightBottlesUsed++;
        gls.addBottle(px, baseY - 0.003, pz, rBot, 0.114, 0.058, gCol);
        if (uprightBottlesUsed % 2 === 1) {
          cloth.addCylinder(px, baseY + 0.026, pz, rBot * 1.025, rBot * 1.025, 0.044, 10, clothTint([0.20, 0.17, 0.13]), 2.8, false, false);
        }
      } else {
        const cA = Math.cos(rAng), sA = Math.sin(rAng);
        const yB = baseY - 0.003 + rBot;
        addCurvedTube(
          gls,
          [
            [px - cA * 0.078, yB, pz + sA * 0.078],
            [px + cA * 0.022, yB, pz - sA * 0.022],
            [px + cA * 0.052, baseY - 0.002 + rBot * 0.62, pz - sA * 0.052],
            [px + cA * 0.092, baseY - 0.002 + rBot * 0.42, pz - sA * 0.092],
          ],
          (_, idx) => (idx <= 1 ? rBot : idx === 2 ? rBot * 0.46 : rBot * 0.36),
          10,
          gCol,
          false,
          true
        );
        if (i % 9 === 0) {
          addCurvedTube(
            cloth,
            [[px - cA * 0.044, yB, pz + sA * 0.044], [px + cA * 0.006, yB, pz - sA * 0.006]],
            rBot * 1.025, 10, clothTint([0.18, 0.15, 0.11]), false, false, 2.8
          );
        }
      }
    } else {
      const tCol = jitterColor(tinPalette[i % tinPalette.length], 0.14, rng);
      const lLin = jitterColor(labelPalette[(i + 1) % labelPalette.length], 0.12, rng);
      const rCan = (0.029 + (i % 3) * 0.004) * 0.65;
      const hCan = (0.086 + (i % 4) * 0.018) * 0.72;
      const upright = (uprightCansUsed < 4 && (i % 7 === 2));
      if (upright) uprightCansUsed++;
      const dented = (i % 2 === 0) || (rng() < 0.55);
      if (!upright && i % 2 === 1) {
        addHorizontalCan(metal, px, baseY - 0.003, pz, rCan, hCan, rAng, tCol, [0.16, 0.13, 0.10], dented);
      } else {
        addVintageLabeledCan(metal, cloth, px, baseY - 0.003, pz, rCan, hCan, rAng, upright, dented, tCol, lLin);
      }
    }
  }

  // Clustered Masonry / Plaster / Terracotta Brick Rubble Sampler:
  // Concentrates 92% of chunks against the back wall, under/around the pallets, around the ORB pillar base,
  // and along right/left wall baseboards — ZERO uniform confetti across open sunlit concrete!
  const sampleMasonryClusterSpot = (idx) => {
    const zone = idx % 10;
    if (zone <= 2) {
      // Back OMZ wall baseboard & corners (`cz - 1.92 .. cz - 1.32`)
      return [cx + lerp(-1.90, 1.88, rng()), cz - 1.32 - Math.pow(rng(), 0.7) * 0.62];
    }
    if (zone <= 4) {
      // Under & hugging the Euro-pallet bed perimeter (`bedX, bedZ`)
      const side = idx % 4;
      if (side === 0) return [bedX + lerp(-0.68, 0.68, rng()), bedZ + 0.88 + rng() * 0.30];
      if (side === 1) return [bedX + 0.56 + rng() * 0.28, bedZ + lerp(-0.98, 0.96, rng())];
      if (side === 2) return [bedX - 0.56 - rng() * 0.28, bedZ + lerp(-0.96, 0.94, rng())];
      return [bedX + lerp(-0.55, 0.55, rng()), bedZ + lerp(-0.85, 0.85, rng())]; // Under pallet slats!
    }
    if (zone <= 6) {
      // Ringing the ORB square pillar base (`pilCenterX, pilCenterZ`, radius `0.38..0.72m`)
      const a = rng() * Math.PI * 2;
      const dist = 0.39 + Math.pow(rng(), 1.3) * 0.34;
      return [pilCenterX + Math.cos(a) * dist, pilCenterZ + Math.sin(a) * dist];
    }
    if (zone <= 8) {
      // Right-wall & W.C. corner baseboards (`cx + 1.44 .. cx + 1.96`) + left wall (`cx - 1.94 .. -1.48`)
      const rightSide = zone === 7 || rng() < 0.65;
      const px = rightSide ? (cx + 1.44 + Math.pow(rng(), 0.75) * 0.52) : (cx - 1.46 - Math.pow(rng(), 0.75) * 0.48);
      return [px, cz + lerp(-1.85, 1.65, rng())];
    }
    // Tight cluster near box/stool shadow edge (leaving open sunlit floor un-confettied!)
    return [stX - 0.15 + (rng() - 0.5) * 0.55, stZ + (rng() - 0.5) * 0.65];
  };

  // Flush curled dirty papers & broken pallet slats tucked near walls/clusters (sunk `-3mm`)
  for (let i = 0; i < 16; i++) {
    const [px, pz] = i < 7 ? sampleBottleCanCluster(i + 2) : sampleMasonryClusterSpot(i);
    if (!isClearOfHero(px, pz)) continue;
    const pLin = jitterColor(i % 3 === 0 ? [0.20, 0.14, 0.08] : i % 2 === 0 ? [0.28, 0.25, 0.18] : [0.30, 0.28, 0.23], 0.14, rng);
    addCurledPaper(px, baseY + 0.001, pz, 0.11 + rng() * 0.11, 0.14 + rng() * 0.12, rng() * Math.PI * 2, pLin);
  }

  for (let i = 0; i < 12; i++) {
    const [px, pz] = sampleMasonryClusterSpot(i * 3);
    if (!isClearOfHero(px, pz)) continue;
    const ang = rng() * Math.PI * 2;
    const halfL = 0.18 + rng() * 0.26;
    addBeam(wood, [px - Math.cos(ang) * halfL, baseY + 0.005, pz - Math.sin(ang) * halfL], [px + Math.cos(ang) * halfL, baseY + 0.005, pz + Math.sin(ang) * halfL], 0.048 + rng() * 0.042, 0.018, jitterColor(i % 2 === 0 ? palletPineMid : palletBlockCol, 0.15, rng), 1.05);
  }

  const sqLeafCol = clothTint([0.095, 0.048, 0.018]);
  for (let lf = 0; lf < 44; lf++) {
    const [px, pz] = lf < 14 ? sampleBottleCanCluster(lf) : sampleMasonryClusterSpot(lf);
    addCurledLeaf(cloth, px, baseY - 0.0005, pz, 0.046 + rng() * 0.046, 0.028 + rng() * 0.026, rng() * 6.28, 0.003, jitterColor(sqLeafCol, 0.22, rng));
  }

  // 260 Irregular Multi-Faceted Masonry, Terracotta Brick, Dark Grey Mortar & Cracked Concrete Chunks:
  // Vary >3x in size (`0.032m .. 0.142m`) & tone, CLUSTERED near walls/pallets/pillar, HALF-BURIED `-0.015m`!
  const rubConcrete = [0.50, 0.47, 0.42];
  const rubTerracotta = [0.30, 0.135, 0.085];
  const rubDarkMortar = [0.24, 0.23, 0.21];
  const rubSootSpall = [0.15, 0.14, 0.13];

  for (let i = 0; i < 260; i++) {
    const [px, pz] = sampleMasonryClusterSpot(i);
    if (Math.abs(px - pilCenterX) < 0.34 && Math.abs(pz - pilCenterZ) < 0.34) continue;
    if (Math.hypot(px - wokX, pz - wokZ) < 0.34) continue;
    if (Math.abs(px - boxX) < 0.42 && Math.abs(pz - boxZ) < 0.36) continue;

    // 3.8x size variation (`0.034m` mortar spalls up to `0.135m` broken masonry blocks!)
    const sizeTier = i % 9;
    const sz = sizeTier === 0
      ? (0.095 + rng() * 0.045)
      : sizeTier <= 3
        ? (0.056 + rng() * 0.038)
        : (0.030 + rng() * 0.026);
    const pick = i % 6;
    const col = pick === 0 || pick === 3
      ? jitterColor(rubTerracotta, 0.18, rng)
      : pick === 1
        ? jitterColor(rubDarkMortar, 0.16, rng)
        : pick === 2
          ? jitterColor(rubSootSpall, 0.16, rng)
          : jitterColor(rubConcrete, 0.18, rng);

    addFracturedChunk(
      concrete,
      px,
      baseY - 0.015, // Half-buried `-15mm` into concrete floor -> ZERO floating bricks!
      pz,
      sz * (0.78 + rng() * 0.72),
      0.018 + sz * (0.38 + rng() * 0.52),
      sz * (0.78 + rng() * 0.68),
      rng() * 6.28,
      rng,
      col,
      1.35,
      (rng() - 0.5) * 0.22,
      (rng() - 0.5) * 0.22
    );
  }

  for (let i = 0; i < nonMattressBuilders.length; i++) nonMattressBuilders[i].setLightmap(savedLM[i]);
}

// ============================================================================
// 11. POOL BASIN & DECK DEBRIS — FLATTENED CHUNK-CRUSTED RUBBLE PILES
//     (Hero Left-Center Mirror Puddle `x in (-4.8, +0.1), z in (2.2, 10.6)` Kept
//      100% Uncluttered While Rich Sunlit Right/Mid & Deep-End Piles Remain!)
// ============================================================================
export function addPoolBasinDebris(concrete, rubble, wood, metal, poolX0, poolX1, poolZ0, poolZ1, floorYFn, seed = 1337) {
  const rub = rubble || concrete;
  const prevConcLM = concrete.lightmapEnabled;
  const prevRubLM = rub.lightmapEnabled;
  const prevWoodLM = wood.lightmapEnabled;
  const prevMetalLM = metal.lightmapEnabled;

  const plankWet = resolveWoodCol(wood, [0.115, 0.072, 0.039]);
  const plankDry = resolveWoodCol(wood, [0.180, 0.114, 0.060]);
  const plankHeroSun = resolveWoodCol(wood, [0.220, 0.140, 0.074]);

  const minX = Math.min(poolX0, poolX1);
  const maxX = Math.max(poolX0, poolX1);
  const minZ = Math.min(poolZ0, poolZ1);
  const maxZ = Math.max(poolZ0, poolZ1);
  const poolW = Math.max(2.0, maxX - minX);
  const poolL = Math.max(2.0, maxZ - minZ);

  // Keep the hero left-center mirror puddle zone (`x > -4.8 && x < +0.1 && z > 2.2 && z < 10.6`) 100% uncluttered!
  const inMirrorPuddle = (px, pz, pad = 0.0) =>
    px > -4.8 - pad && px < 0.1 + pad && pz > 2.2 - pad && pz < 10.6 + pad;
  const boxOverlapsMirrorPuddle = (px, pz, rx, rz) =>
    px + rx > -4.8 && px - rx < 0.1 && pz + rz > 2.2 && pz - rz < 10.6;

  const getY = (px, pz) => {
    const insideBasin = px > minX + 0.05 && px < maxX - 0.05 && pz > minZ + 0.05 && pz < maxZ - 0.05;
    if (!insideBasin) {
      const onCoping = px >= minX - 0.58 && px <= maxX + 0.58 && pz >= minZ - 0.58 && pz <= maxZ + 0.58;
      if (typeof floorYFn !== 'function' || floorYFn.length === 1) return onCoping ? 0.07 : 0.0;
      const dRes = floorYFn(px, pz);
      const dy = typeof dRes === 'number' && Number.isFinite(dRes) ? dRes : (dRes && typeof dRes.y === 'number' ? dRes.y : 0.0);
      return dy > -0.25 ? dy : (onCoping ? 0.07 : 0.0);
    }
    if (typeof floorYFn !== 'function') return -1.5;
    const res = floorYFn.length === 1 ? floorYFn(pz) : floorYFn(px, pz);
    if (typeof res === 'number' && Number.isFinite(res)) return res;
    if (res && typeof res.y === 'number' && Number.isFinite(res.y)) return res.y;
    return -1.5;
  };

  // Waterlogged darkening helper for blocks sitting in the left/deep standing rainwater puddles
  const wetModCol = (col, px, py) => {
    const inWetZone = py < -1.12 && px < lerp(minX, maxX, 0.62);
    return inWetZone ? [col[0] * 0.44, col[1] * 0.44, col[2] * 0.44] : col;
  };

  const rng = mulberry32((seed >>> 0) || 1337);

  // Rubble cluster centers along sunlit right/mid basin (`x > 0.2`) & deep end (`z < 1.5`), strictly outside mirror puddle!
  // (ZERO smooth `addSmoothRubbleMound` dome/cap geometry emitted -> 100% pure multi-faceted masonry & tile shards!)
  const moundDefs = [
    { fx: 0.14, fz: 0.28, rx: 1.70, rz: 2.05 },
    { fx: 0.84, fz: 0.58, rx: 1.45, rz: 1.85 },
    { fx: 0.52, fz: 0.22, rx: 1.35, rz: 1.50 },
    { fx: 0.76, fz: 0.28, rx: 1.25, rz: 1.45 },
    { fx: 0.78, fz: 0.76, rx: 1.35, rz: 1.55 },
    { fx: 0.75, fz: 0.88, rx: 1.22, rz: 1.30 },
  ];
  const clusterZones = [];
  for (let m = 0; m < moundDefs.length; m++) {
    const md = moundDefs[m];
    const mx = clamp(lerp(minX, maxX, md.fx), minX + md.rx * 0.82, maxX - md.rx * 0.82);
    const mz = clamp(lerp(minZ, maxZ, md.fz), minZ + md.rz * 0.82, maxZ - md.rz * 0.82);
    if (boxOverlapsMirrorPuddle(mx, mz, md.rx * 1.15, md.rz * 1.15)) continue;
    clusterZones.push({ mx, mz, rx: md.rx, rz: md.rz, phase: m * 1.37 });
  }

  concrete.setLightmap(false);
  rub.setLightmap(false);
  wood.setLightmap(false);
  metal.setLightmap(false);

  const ironRust = [0.042, 0.026, 0.019];
  const ironOrange = [0.095, 0.042, 0.020];
  const tileTurq = [0.22, 0.62, 0.68];
  const tileDeepTeal = [0.14, 0.42, 0.48];
  const tilePaleAqua = [0.36, 0.70, 0.74];
  const tileWhite = [0.74, 0.72, 0.66];
  const concSlab = [0.54, 0.51, 0.46];
  const concMud = [0.24, 0.21, 0.18];
  const brickShard = [0.30, 0.14, 0.085];

  for (let m = 0; m < clusterZones.length; m++) {
    const cz = clusterZones[m];
    for (let k = 0; k < 56; k++) {
      const f = Math.pow(rng(), 0.78) * 0.98;
      const ang = rng() * Math.PI * 2;
      const radMod = 1.0 + 0.18 * Math.sin(ang * 2.0 + cz.phase) + 0.12 * Math.cos(ang * 3.0 - cz.phase);
      const px = clamp(cz.mx + Math.cos(ang) * cz.rx * f * radMod, minX + 0.25, maxX - 0.25);
      const pz = clamp(cz.mz + Math.sin(ang) * cz.rz * f * radMod, minZ + 0.25, maxZ - 0.25);
      if (inMirrorPuddle(px, pz, 0.18)) continue;
      const floorY = getY(px, pz);
      const rAng = rng() * Math.PI * 2;
      const tiltX = (rng() - 0.5) * 0.26;
      const tiltZ = (rng() - 0.5) * 0.26;

      if (k % 4 === 0) {
        const rxT = 0.045 + rng() * 0.088;
        const rzT = 0.040 + rng() * 0.080;
        const tCol = wetModCol(jitterColor(k % 8 === 0 ? tileWhite : k % 12 === 4 ? tileTurq : tileDeepTeal, 0.16, rng), px, floorY);
        addBrokenTileShard(concrete, px, floorY - 0.006, pz, rxT, rzT, 0.016, rAng, rng, tCol, 1.3, tiltX * 0.5, tiltZ * 0.5);
      } else {
        const sz = (k < 12 ? 0.12 + rng() * 0.17 : 0.055 + rng() * 0.12);
        const pickC = wetModCol(jitterColor(k % 5 === 1 ? brickShard : k % 3 === 0 ? concSlab : concMud, 0.20, rng), px, floorY);
        const targetB = k % 3 === 2 ? rub : concrete;
        addFracturedChunk(
          targetB,
          px,
          floorY - 0.014 - sz * 0.10, // Half-buried directly into the pool floor — ZERO floating or smooth domes!
          pz,
          sz * (0.82 + rng() * 0.72),
          0.016 + sz * (0.38 + rng() * 0.54),
          sz * (0.82 + rng() * 0.68),
          rAng,
          rng,
          pickC,
          1.25,
          tiltX * 0.45,
          tiltZ * 0.45
        );
      }
    }
  }

  const addDrainGrate = (gx, gz, gRot, tiltX = 0.04) => {
    if (inMirrorPuddle(gx, gz, 0.36)) return;
    const gy = getY(gx, gz) + 0.016;
    const gxf = makeXform(gx, gy, gz, gRot);
    const gW = gxf.toW;
    const gSize = 0.52;
    metal.addBox(...gW(0, 0, gSize * 0.46), gSize, 0.028, 0.044, ironRust, 1.0, gRot, tiltX);
    metal.addBox(...gW(0, 0, -gSize * 0.46), gSize, 0.028, 0.044, ironRust, 1.0, gRot, tiltX);
    metal.addBox(...gW(gSize * 0.46, 0, 0), 0.044, 0.028, gSize, ironRust, 1.0, gRot, tiltX);
    metal.addBox(...gW(-gSize * 0.46, 0, 0), 0.044, 0.028, gSize, ironRust, 1.0, gRot, tiltX);
    for (let b = 0; b < 8; b++) {
      const bz = lerp(-gSize * 0.36, gSize * 0.36, b / 7);
      metal.addBox(...gW(0, 0, bz), gSize - 0.07, 0.022, 0.022, b % 2 === 0 ? ironOrange : ironRust, 1.0, gRot, tiltX);
    }
  };
  addDrainGrate(lerp(minX, maxX, 0.72), lerp(minZ, maxZ, 0.80), 0.28, 0.05);
  addDrainGrate(lerp(minX, maxX, 0.64), lerp(minZ, maxZ, 0.44), -0.45, -0.04);
  addDrainGrate(lerp(minX, maxX, 0.28), lerp(minZ, maxZ, 0.18), 0.62, 0.03);
  addDrainGrate(lerp(minX, maxX, 0.42), lerp(minZ, maxZ, 0.36), -0.82, 0.04);
  addDrainGrate(maxX + 0.95, lerp(minZ, maxZ, 0.52), 0.19, 0.01);
  addDrainGrate(minX - 0.92, lerp(minZ, maxZ, 0.68), -0.34, 0.01);

  {
    const lgX = clamp(2.4, minX + 1.15, maxX - 1.15);
    const lgZ = clamp(2.2, minZ + 1.25, maxZ - 1.25);
    const lgY = getY(lgX, lgZ);
    const lxf = makeXform(lgX, lgY, lgZ, 0.46);
    const sc = 1.22;
    const lW = (lx, ly, lz) => lxf.toW(lx * sc, ly * sc, lz * sc);

    for (const side of [-1, 1]) {
      const sx = side * 0.31;
      const buckle = side < 0 ? -0.11 : 0.0;
      const bedY = 0.34 + buckle * 0.45;
      const railPts = [
        lW(sx, 0.34, 0.82),
        lW(sx, 0.34, 0.18),
        lW(sx, bedY, -0.22),
        lW(sx * 1.04, bedY + 0.26, -0.52),
        lW(sx * 0.96, bedY + 0.52, -0.78),
      ];
      addCurvedTube(metal, railPts, 0.021, 7, side > 0 ? ironOrange : ironRust, false, true);
      addCurvedTube(metal, [lW(sx, 0.02, 0.74), lW(sx * 1.05, 0.18, 0.68), lW(sx, 0.34, 0.66)], 0.018, 6, ironRust, false, true);
      addCurvedTube(metal, [lW(sx + buckle * 0.6, 0.02, -0.26), lW(sx + buckle * 0.3, Math.max(0.08, bedY * 0.5), -0.20), lW(sx, bedY, -0.20)], 0.018, 6, ironOrange, false, true);
      addCurvedTube(metal, [lW(sx, 0.34, 0.14), lW(sx * 1.08, 0.50, 0.10), lW(sx * 1.08, 0.51, -0.34), lW(sx, bedY + 0.16, -0.40)], 0.016, 6, ironRust, false, true);
    }
    metal.addTube(lW(-0.30, 0.81, -0.78), lW(0.30, 0.86, -0.78), 0.020, 7, ironOrange);
    metal.addTube(lW(-0.31, 0.34, 0.82), lW(0.31, 0.34, 0.82), 0.020, 7, ironRust);
    metal.addTube(lW(-0.31, 0.03, 0.74), lW(0.31, 0.03, 0.74), 0.017, 6, ironRust);

    for (let s = 0; s < 9; s++) {
      const t = s / 8;
      if (s === 4) {
        addBeam(wood, lW(-0.30, 0.30, 0.05), lW(0.16, 0.03, 0.08), 0.082, 0.016, plankHeroSun, 0.95);
        continue;
      }
      const lz = lerp(0.72, -0.68, t);
      const isBack = lz < -0.22;
      const bt = isBack ? (-0.22 - lz) / 0.56 : 0;
      const yL = (isBack ? 0.29 + bt * 0.48 : 0.33) - 0.025;
      const yR = (isBack ? 0.34 + bt * 0.50 : 0.34) - 0.020;
      addBeam(wood, lW(-0.30, yL, lz), lW(0.0, (yL + yR) * 0.5 - 0.035, lz), 0.084, 0.016, s % 2 === 0 ? plankHeroSun : plankDry, 0.95);
      addBeam(wood, lW(0.0, (yL + yR) * 0.5 - 0.035, lz), lW(0.30, yR, lz), 0.084, 0.016, s % 2 === 0 ? plankHeroSun : plankDry, 0.95);
    }

    const heroPlanks = [
      [0.85, 3.65, 2.55, 4.75, 0.19, 0.044, 0.04],
      [1.20, 0.65, 3.15, 0.15, 0.17, 0.040, 0.09],
      [0.35, 1.95, 1.65, 3.35, 0.16, 0.038, 0.02],
    ];
    for (const [x0p, z0p, x1p, z1p, pw, ph, liftB] of heroPlanks) {
      const cx0 = clamp(x0p, minX + 0.5, maxX - 0.5), cz0 = clamp(z0p, minZ + 0.5, maxZ - 0.5);
      const cx1 = clamp(x1p, minX + 0.5, maxX - 0.5), cz1 = clamp(z1p, minZ + 0.5, maxZ - 0.5);
      addBeam(wood, [cx0, getY(cx0, cz0) + 0.022, cz0], [cx1, getY(cx1, cz1) + 0.022 + liftB, cz1], pw, ph, plankHeroSun, 0.95);
    }

    const tubX = clamp(3.2, minX + 0.6, maxX - 0.6);
    const tubZ = clamp(5.4, minZ + 0.6, maxZ - 0.6);
    const tubY = getY(tubX, tubZ);
    const tubTilt = 0.24;
    const cTT = Math.cos(tubTilt), sTT = Math.sin(tubTilt);
    const mapEnamelTub = (lx, ly, lz) => [
      tubX + lx,
      tubY + 0.068 + ly * cTT - lz * sTT,
      tubZ + ly * sTT + lz * cTT,
    ];
    const enamelOuter = [0.88, 0.85, 0.78];
    const enamelInner = [0.54, 0.51, 0.45];
    const tubSegs = 20;
    const tubOuterG = [
      [0.01, 0.00],
      [0.22, 0.00],
      [0.26, 0.10],
      [0.31, 0.23],
      [0.33, 0.235],
    ].map(([rad, yy]) =>
      Array.from({ length: tubSegs + 1 }, (_, i) => {
        const a = ((i % tubSegs) / tubSegs) * Math.PI * 2;
        const dent = 1.0 + 0.03 * Math.sin(a * 3.0);
        return mapEnamelTub(Math.cos(a) * rad * dent, yy, Math.sin(a) * rad * dent);
      })
    );
    addSmoothMeshGrid(concrete, tubOuterG, enamelOuter, 1.4, true, { closedU: true });
    addSmoothMeshGrid(concrete, tubOuterG.slice(0, 4), enamelInner, 1.4, false, { closedU: true });
    const rimLoop = Array.from({ length: tubSegs }, (_, i) => {
      const a = (i / tubSegs) * Math.PI * 2;
      return mapEnamelTub(Math.cos(a) * 0.325, 0.235, Math.sin(a) * 0.325);
    });
    addCurvedTube(metal, rimLoop, 0.014, 6, ironRust, true, false);
    for (const hs of [-1, 1]) {
      addCurvedTube(
        metal,
        [mapEnamelTub(hs * 0.30, 0.18, -0.07), mapEnamelTub(hs * 0.37, 0.19, 0.0), mapEnamelTub(hs * 0.30, 0.18, 0.07)],
        0.010, 5, ironRust, false, true
      );
    }

    // Smooth-creased Weathered Canvas Debris Sack at `(X = 1.6, Z = 6.2)` (`addSmoothMeshGrid`, ZERO spiky facets!)
    const skX = clamp(1.6, minX + 0.7, maxX - 0.7);
    const skZ = clamp(6.2, minZ + 0.7, maxZ - 0.7);
    const skY = getY(skX, skZ);
    const skRows = 12, skCols = 16;
    const skGrid = [];
    for (let r = 0; r <= skRows; r++) {
      const v = r / skRows;
      const phi = lerp(0.0, Math.PI * 0.94, v);
      const neckPinch = 1.0 - 0.48 * Math.exp(-Math.pow((v - 0.18) / 0.08, 2));
      const row = [];
      for (let c = 0; c <= skCols; c++) {
        const th = ((c % skCols) / skCols) * Math.PI * 2;
        const fold = 1.0 + 0.15 * Math.sin(th * 3.0 + v * 5.0) + 0.09 * Math.cos(th * 5.0 - v * 4.0);
        const sp = Math.sin(phi) * neckPinch * fold;
        const yRaw = skY + 0.150 * (0.84 + Math.cos(phi));
        row.push([
          skX + Math.cos(th) * 0.34 * sp + v * 0.08,
          Math.max(skY + 0.006, yRaw),
          skZ + Math.sin(th) * 0.26 * sp,
        ]);
      }
      skGrid.push(row);
    }
    addSmoothMeshGrid(
      concrete,
      skGrid,
      (u, v) => mixCol([0.42, 0.36, 0.28], [0.84, 0.76, 0.62], 0.5 + 0.5 * Math.sin(u * Math.PI * 6.0 + v * 7.0)),
      1.6,
      false,
      { closedU: true }
    );

    const ch2X = lerp(minX, maxX, 0.28), ch2Z = lerp(minZ, maxZ, 0.42);
    if (!inMirrorPuddle(ch2X, ch2Z, 0.45)) {
      const ch2Y = getY(ch2X, ch2Z);
      const c2 = makeXform(ch2X, ch2Y, ch2Z, -0.78).toW;
      for (const sx of [-0.24, 0.24]) {
        addCurvedTube(metal, [c2(sx, 0.02, -0.38), c2(sx, 0.38, 0.02), c2(sx, 0.04, 0.44)], 0.015, 6, ironRust, false, true);
        addCurvedTube(metal, [c2(sx, 0.03, 0.26), c2(sx, 0.42, -0.20)], 0.015, 6, ironOrange, false, true);
      }
      for (const sz of [-0.14, 0.0, 0.14]) {
        addBeam(wood, c2(-0.24, 0.24 - sz * 0.4, sz), c2(0.24, 0.24 - sz * 0.4, sz), 0.060, 0.015, plankWet, 0.95);
      }
    }

    // Relocated from left-center mirror puddle onto sunlit right/mid basin (`x > 0.2`)!
    const bk2X = lerp(minX, maxX, 0.71), bk2Z = lerp(minZ, maxZ, 0.66);
    if (!inMirrorPuddle(bk2X, bk2Z, 0.35)) {
      const bk2Y = getY(bk2X, bk2Z);
      addHorizontalCan(metal, bk2X, bk2Y, bk2Z, 0.14, 0.28, 1.15, [0.16, 0.15, 0.14], [0.22, 0.21, 0.19], true);
    }
  }

  for (let rb = 0; rb < 6; rb++) {
    let rx = lerp(minX + 0.85, maxX - 0.85, 0.14 + ((rb * 0.31) % 0.74));
    const rz = lerp(minZ + 1.1, maxZ - 1.1, 0.16 + ((rb * 0.23) % 0.76));
    if (inMirrorPuddle(rx, rz, 0.68)) {
      rx = lerp(0.75, maxX - 0.85, (rb * 0.29) % 1.0);
    }
    if (inMirrorPuddle(rx, rz, 0.68)) continue;
    const ry = getY(rx, rz) - 0.024;
    const rAng = rng() * Math.PI * 2;
    addFracturedChunk(concrete, rx, ry, rz, 0.54 + (rb % 2) * 0.16, 0.24 + (rb % 3) * 0.05, 0.42 + (rb % 2) * 0.14, rAng, rng, wetModCol(concSlab, rx, ry));
    for (let bar = 0; bar < 3; bar++) {
      const ba = rAng + (bar - 1) * 0.28;
      addCurvedTube(
        metal,
        [
          [rx + Math.cos(ba) * 0.18, ry + 0.12, rz + Math.sin(ba) * 0.18],
          [rx + Math.cos(ba) * 0.42, ry + 0.18 + bar * 0.04, rz + Math.sin(ba) * 0.42],
          [rx + Math.cos(ba + 0.25) * 0.62, ry + 0.07 + bar * 0.05, rz + Math.sin(ba + 0.25) * 0.62],
        ],
        0.0085, 5, ironOrange, false, true
      );
    }
  }

  for (let p = 0; p < 34; p++) {
    const inPool = p < 23;
    let px, pz;
    if (inPool) {
      for (let tries = 0; tries < 8; tries++) {
        px = lerp(minX + 0.80, maxX - 0.80, rng());
        pz = lerp(minZ + 0.90, maxZ - 0.90, rng());
        if (!inMirrorPuddle(px, pz, 0.85)) break;
      }
      if (inMirrorPuddle(px, pz, 0.45)) continue;
    } else {
      const band = p % 3;
      if (band === 0) {
        px = minX - 0.75 - rng() * 2.3;
        pz = lerp(minZ - 2.0, maxZ + 2.5, rng());
      } else if (band === 1) {
        px = maxX + 0.75 + rng() * 2.4;
        pz = lerp(minZ - 2.0, maxZ + 2.5, rng());
      } else {
        px = lerp(minX - 2.2, maxX + 2.2, rng());
        pz = maxZ + 0.85 + rng() * 3.2;
      }
    }
    const ang = rng() * Math.PI * 2;
    const halfL = 0.46 + rng() * 0.72;
    const xA = px - Math.cos(ang) * halfL, zA = pz - Math.sin(ang) * halfL;
    const xB = px + Math.cos(ang) * halfL, zB = pz + Math.sin(ang) * halfL;
    if (inPool) {
      if (xA < minX + 0.30 || xA > maxX - 0.30 || xB < minX + 0.30 || xB > maxX - 0.30 || zA < minZ + 0.30 || zA > maxZ - 0.30 || zB < minZ + 0.30 || zB > maxZ - 0.30) {
        continue;
      }
      if (inMirrorPuddle(xA, zA, 0.15) || inMirrorPuddle(xB, zB, 0.15) || inMirrorPuddle((xA + xB) * 0.5, (zA + zB) * 0.5, 0.15)) {
        continue;
      }
    }
    const yA = getY(xA, zA) + 0.014;
    const yB = getY(xB, zB) + 0.014 + (p % 4 === 0 ? 0.045 : 0);
    addBeam(wood, [xA, yA, zA], [xB, yB, zB], 0.095 + rng() * 0.065, 0.022 + rng() * 0.012, jitterColor(inPool ? plankWet : plankDry, 0.16, rng), 0.95);
  }

  const totalScatter = 448;
  for (let i = 0; i < totalScatter; i++) {
    const inPool = i < 290;
    let px, pz;
    if (inPool) {
      for (let tries = 0; tries < 8; tries++) {
        const u = rng();
        const edgeBias = rng() < 0.42 ? (u < 0.5 ? 0.04 + rng() * 0.22 : 0.74 + rng() * 0.22) : 0.05 + u * 0.90;
        px = minX + edgeBias * poolW;
        pz = minZ + (0.03 + rng() * 0.94) * poolL;
        if (!inMirrorPuddle(px, pz, 0.24)) break;
      }
      if (inMirrorPuddle(px, pz, 0.20)) continue;
    } else {
      const band = i % 5;
      if (band === 0) {
        px = minX - (0.55 + rng() * 3.1);
        pz = lerp(minZ - 2.8, maxZ + 4.2, rng());
      } else if (band === 1) {
        px = maxX + (0.55 + rng() * 3.6);
        pz = lerp(minZ - 2.8, maxZ + 4.2, rng());
      } else if (band === 2) {
        px = lerp(minX - 2.8, maxX + 3.2, rng());
        pz = minZ - (0.55 + rng() * 3.2);
      } else {
        px = lerp(minX - 3.2, maxX + 3.6, rng());
        pz = maxZ + (0.62 + rng() * 4.4);
      }
    }

    const py = getY(px, pz);
    const rAng = rng() * Math.PI * 2;
    const kind = i % 6;

    if (kind === 0 || (inPool && kind === 1)) {
      const rxT = 0.036 + Math.pow(rng(), 1.35) * 0.115;
      const rzT = 0.032 + Math.pow(rng(), 1.35) * 0.105;
      const baseTile = wetModCol(i % 7 === 0 ? tileWhite : i % 3 === 0 ? tileTurq : i % 3 === 1 ? tileDeepTeal : tilePaleAqua, px, py);
      addBrokenTileShard(
        concrete,
        px,
        py - 0.006,
        pz,
        rxT,
        rzT,
        0.015,
        rAng,
        rng,
        jitterColor(baseTile, 0.16, rng),
        1.3,
        (rng() - 0.5) * 0.08,
        (rng() - 0.5) * 0.08
      );
    } else if (kind === 5 && i % 18 === 5) {
      const pLen = 0.24 + rng() * 0.42;
      const pA = [px - Math.cos(rAng) * pLen, py + 0.011, pz - Math.sin(rAng) * pLen];
      const pB = [px + Math.cos(rAng) * pLen, py + 0.011, pz + Math.sin(rAng) * pLen];
      if (inPool && (inMirrorPuddle(pA[0], pA[2], 0.12) || inMirrorPuddle(pB[0], pB[2], 0.12))) continue;
      metal.addTube(pA, pB, 0.015, 6, rng() < 0.5 ? ironRust : ironOrange);
    } else if (kind === 4 && !inPool) {
      addCurledLeaf(rub, px, py - 0.0005, pz, 0.055 + rng() * 0.05, 0.032 + rng() * 0.028, rAng, 0.003, jitterColor([0.26, 0.20, 0.13], 0.2, rng));
    } else {
      const sz = 0.042 + Math.pow(rng(), 1.50) * 0.20;
      const targetBuilder = (inPool && kind === 2) ? rub : concrete;
      const sink = (inPool && py < -1.12) ? -0.022 : -0.010;
      const cCol = wetModCol(jitterColor(kind === 3 ? brickShard : kind === 2 ? concMud : concSlab, 0.20, rng), px, py);
      addFracturedChunk(
        targetBuilder,
        px,
        py + sink,
        pz,
        sz * (0.80 + rng() * 0.72),
        0.012 + sz * (0.38 + rng() * 0.52),
        sz * (0.80 + rng() * 0.68),
        rAng,
        rng,
        cCol,
        1.25,
        (rng() - 0.5) * 0.18,
        (rng() - 0.5) * 0.18
      );
    }
  }

  concrete.setLightmap(prevConcLM);
  rub.setLightmap(prevRubLM);
  wood.setLightmap(prevWoodLM);
  metal.setLightmap(prevMetalLM);
}
