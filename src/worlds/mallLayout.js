// Meridian Galleria — Hyper-Detailed Abandoned 1990s Shopping Mall (Shared by WebGL2 Runtime & C++20 UV2 GI Baker!)
// Dramatic Afterlight-style chiaroscuro lighting:
// - Mostly enclosed vaulted steel-and-concrete roof with 4 jagged collapsed skylight breaches & iron mullion grids
// - Golden-hour 27-deg sun slicing diagonally through skylight ribs & mezzanine balusters into a shadowy dusty interior
// - Unified planar mirror plane (WATER_Y = 0.025): rain-filled octagonal fountain + 5 organic concourse leak puddles!
// - Water-stained hanging drop-ceiling grids, HVAC ducts, dangling fluorescent troughs, pried-open shuttered shops
// - Real weathered 1990s storefront signs, spray-paint graffiti tags, cascading ivy vines, shopping carts & debris!

import { ArchMeshBuilder, mulberry32, clamp, lerp, resolveArchCollisions, packWorldLightmapUVs } from './archBuilders.js';

export const MALL_VISTAS = [
  {
    id: 'atrium',
    name: 'Grand Atrium',
    subtitle: 'Golden sunbeams slicing through broken skylight ribs onto puddles and the fountain',
    pos: [0.0, 17.5],
    startY: 0.0,
    lookAt: [0.0, 3.8, -10.0],
  },
  {
    id: 'fountain',
    name: 'Skylight Puddles',
    subtitle: 'Dark standing rainwater mirroring shattered mullions, cascading ivy, and palms',
    pos: [6.4, 5.2],
    startY: 0.0,
    lookAt: [-3.2, 2.8, -7.0],
  },
  {
    id: 'escalators',
    name: 'Frozen Escalators',
    subtitle: 'Stopped steel treads beneath the rusted Meridian Galleria marquee',
    pos: [-4.6, -5.2],
    startY: 0.0,
    lookAt: [0.4, 4.6, -19.5],
  },
  {
    id: 'mezzanine',
    name: 'Mezzanine Overlook',
    subtitle: 'Second-floor gallery with striped balustrade shadows and trailing ivy',
    pos: [-11.4, 10.6],
    startY: 4.6,
    lookAt: [2.5, 2.2, -8.5],
  },
  {
    id: 'arcade',
    name: 'Shuttered Arcade',
    subtitle: 'Water-stained drop ceilings, graffiti shutters, and buzzing 90s coral neon',
    pos: [14.8, 6.2],
    startY: 0.0,
    lookAt: [14.2, 2.2, -13.0],
  },
];

// Build curved botanical palm fronds for abandoned atrium planters
function addPalmCluster(mb, cx, baseY, cz, seed, scale = 1.0) {
  const rng = mulberry32(seed);
  const fronds = 10 + Math.floor(rng() * 4);
  for (let i = 0; i < fronds; i++) {
    const ang = (i / fronds) * Math.PI * 2 + (rng() - 0.5) * 0.45;
    const len = (1.65 + rng() * 0.95) * scale;
    const width = (0.68 + rng() * 0.28) * scale;
    const rise = (1.15 + rng() * 0.95) * scale;
    const droop = 0.55 + rng() * 0.45;

    const ca = Math.cos(ang), sa = Math.sin(ang);
    const sx = -sa, sz = ca;
    const col = [0.72 + rng() * 0.22, 0.82 + rng() * 0.16, 0.66 + rng() * 0.18];

    const segs = 4;
    for (let s = 0; s < segs; s++) {
      const t0 = s / segs, t1 = (s + 1) / segs;
      const r0 = t0 * len, r1 = t1 * len;
      const y0 = baseY + Math.sin(t0 * Math.PI * 0.72) * rise - t0 * t0 * droop * scale * 0.55;
      const y1 = baseY + Math.sin(t1 * Math.PI * 0.72) * rise - t1 * t1 * droop * scale * 0.55;
      const w0 = width * 0.5 * (0.25 + 0.75 * Math.sin(t0 * Math.PI));
      const w1 = width * 0.5 * (0.25 + 0.75 * Math.sin(t1 * Math.PI));

      const p00 = [cx + ca * r0 - sx * w0, y0, cz + sa * r0 - sz * w0];
      const p10 = [cx + ca * r0 + sx * w0, y0, cz + sa * r0 + sz * w0];
      const p11 = [cx + ca * r1 + sx * w1, y1, cz + sa * r1 + sz * w1];
      const p01 = [cx + ca * r1 - sx * w1, y1, cz + sa * r1 - sz * w1];

      const nx = -ca * 0.2, ny = 0.95, nz = -sa * 0.2;
      const i0 = mb.addVertex(p00[0], p00[1], p00[2], nx, ny, nz, 0.05, t0, col[0], col[1], col[2]);
      const i1 = mb.addVertex(p10[0], p10[1], p10[2], nx, ny, nz, 0.95, t0, col[0], col[1], col[2]);
      const i2 = mb.addVertex(p11[0], p11[1], p11[2], nx, ny, nz, 0.95, t1, col[0], col[1], col[2]);
      const i3 = mb.addVertex(p01[0], p01[1], p01[2], nx, ny, nz, 0.05, t1, col[0], col[1], col[2]);
      mb.addTri(i0, i1, i2);
      mb.addTri(i0, i2, i3);
    }
  }
}

// Hanging cascading English ivy curtain card (dripping down from broken skylight & mezzanine!)
function addIvyCurtain(mb, cx, topY, cz, width, dropH, rotY, col = [0.76, 0.84, 0.68]) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const hw = width * 0.5;
  const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, topY + ly, cz - lx * sY + lz * cY];
  const segs = 3;
  for (let s = 0; s < segs; s++) {
    const v0 = s / segs, v1 = (s + 1) / segs;
    const sway0 = Math.sin(v0 * 2.4) * 0.10;
    const sway1 = Math.sin(v1 * 2.4) * 0.10;
    const y0 = -v0 * dropH, y1 = -v1 * dropH;
    // Flip V: v=1 at top of ivy card (thick dense top), v=0 at bottom (trailing vine tips!)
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

export function buildMallWorldData(atlasRes = 640) {
  const terrazzo = new ArchMeshBuilder(true);
  const plaster = new ArchMeshBuilder(true);
  const shutter = new ArchMeshBuilder(true);
  const concrete = new ArchMeshBuilder(true);
  const ceiling = new ArchMeshBuilder(true); // Water-stained drop-ceiling acoustic grid tiles!
  const accent = new ArchMeshBuilder(false); // Rusted steel struts, railings, mullions, clutter metal (SH + GTAO!)
  const emissive = new ArchMeshBuilder(false);
  const palms = new ArchMeshBuilder(false);
  const ivy = new ArchMeshBuilder(false);
  const signs = new ArchMeshBuilder(false);
  const graffiti = new ArchMeshBuilder(false);

  const boxColliders = [];
  const cylColliders = [];
  const addWallCollider = (cx, cz, sx, sz, minY = 0, maxY = 16) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const W = 40; // X: -20 .. +20
  const L = 56; // Z: -28 .. +28
  const MEZZ_Y = 4.6;
  const ROOF_BASE = 10.6;
  const WATER_Y = 0.025; // Unified mirror plane: sunken octagonal fountain + 5 concourse rainwater leak puddles!

  const rng = mulberry32(1994);

  // =========================================================================
  // 1. CRACKED TERRAZZO CONCOURSE FLOOR (Recessed octagon basin cutout at center)
  // =========================================================================
  // Build concourse floor around the recessed central fountain (fR = 4.2m) so fountain basin drops to y = -0.26!
  const fR = 4.25;
  terrazzo.addBox(-12.0, -0.15, 0, 16.0, 0.3, L, [0.76, 0.74, 0.70], 0.34);
  terrazzo.addBox(12.0, -0.15, 0, 16.0, 0.3, L, [0.76, 0.74, 0.70], 0.34);
  terrazzo.addBox(0, -0.15, -16.0, 8.2, 0.3, 24.0, [0.76, 0.74, 0.70], 0.34);
  terrazzo.addBox(0, -0.15, 16.0, 8.2, 0.3, 24.0, [0.76, 0.74, 0.70], 0.34);
  // Corner floor patches filling neatly around the octagonal fountain rim
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      terrazzo.addBox(sx * 3.55, -0.15, sz * 3.55, 2.2, 0.3, 2.2, [0.76, 0.74, 0.70], 0.34);
    }
  }
  // Dark sunken fountain floor basin (y = -0.26 -> water depth 0.285m under WATER_Y = 0.025!)
  concrete.addBox(0, -0.34, 0, fR * 2.1, 0.16, fR * 2.1, [0.20, 0.22, 0.21], 0.5);

  // Faded teal & coral 1990s terrazzo floor accent runner borders
  accent.addBox(-9.5, 0.008, 0, 0.32, 0.015, 42.0, [0.07, 0.24, 0.23], 0.5);
  accent.addBox(9.5, 0.008, 0, 0.32, 0.015, 42.0, [0.07, 0.24, 0.23], 0.5);
  accent.addBox(-8.9, 0.008, 0, 0.14, 0.015, 41.0, [0.32, 0.11, 0.10], 0.5);
  accent.addBox(8.9, 0.008, 0, 0.14, 0.015, 41.0, [0.32, 0.11, 0.10], 0.5);

  // =========================================================================
  // 2. SUNKEN OCTAGONAL TRAVERTINE FOUNTAIN (with broken tiles & moss grime)
  // =========================================================================
  const fSegs = 8;
  for (let i = 0; i < fSegs; i++) {
    const a0 = (i / fSegs) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((i + 1) / fSegs) * Math.PI * 2 + Math.PI / 8;
    const mx = (Math.cos(a0) + Math.cos(a1)) * 0.5 * fR;
    const mz = (Math.sin(a0) + Math.sin(a1)) * 0.5 * fR;
    const sideLen = 2 * fR * Math.sin(Math.PI / fSegs) + 0.14;
    const rot = Math.atan2(Math.cos(a1) - Math.cos(a0), Math.sin(a1) - Math.sin(a0)) + Math.PI * 0.5;
    // Stepped double-molded fountain coping rim (with one weathered chipped gap on panel 2!)
    const rimH = i === 2 ? 0.44 : 0.60;
    concrete.addBox(mx, rimH * 0.5 - 0.10, mz, sideLen, rimH + 0.16, 0.52, [0.62, 0.60, 0.55], 0.55, rot);
    concrete.addBox(mx, rimH - 0.01, mz, sideLen + 0.04, 0.08, 0.62, [0.68, 0.65, 0.59], 0.6, rot);
  }
  // Stepped dry central stone fountain pedestal + corroded copper nozzle pipes
  concrete.addCylinder(0, -0.25, 0, 1.55, 1.32, 0.68, 8, [0.54, 0.52, 0.48], 0.55, true);
  concrete.addCylinder(0, 0.43, 0, 0.96, 0.72, 0.82, 8, [0.58, 0.55, 0.50], 0.55, true);
  concrete.addCylinder(0, 1.25, 0, 0.44, 0.30, 0.58, 8, [0.50, 0.48, 0.44], 0.6, true);
  accent.addCylinder(0, 1.83, 0, 0.06, 0.04, 0.42, 8, [0.05, 0.18, 0.15], 1.0, true);
  cylColliders.push({ x: 0, z: 0, r: fR + 0.30, minY: 0, maxY: 1.5 });

  // =========================================================================
  // 3. SECOND-STORY MEZZANINE, WATER-STAINED DROP CEILINGS & BALUSTRADE GRIDS
  // =========================================================================
  // West & East mezzanine slabs (floor = cracked terrazzo, underside = water-stained acoustic ceiling grid!)
  terrazzo.addBox(-15.0, MEZZ_Y - 0.12, 0, 10.0, 0.24, L, [0.74, 0.72, 0.68], 0.34);
  terrazzo.addBox(15.0, MEZZ_Y - 0.12, 0, 10.0, 0.24, L, [0.74, 0.72, 0.68], 0.34);
  ceiling.addBox(-15.0, MEZZ_Y - 0.36, 0, 9.8, 0.16, L - 0.4, [0.76, 0.74, 0.70], 0.42);
  ceiling.addBox(15.0, MEZZ_Y - 0.36, 0, 9.8, 0.16, L - 0.4, [0.76, 0.74, 0.70], 0.42);

  // North & South connecting mezzanine bridges
  terrazzo.addBox(0, MEZZ_Y - 0.12, -23.5, 20.0, 0.24, 9.0, [0.74, 0.72, 0.68], 0.34);
  terrazzo.addBox(0, MEZZ_Y - 0.12, 23.5, 20.0, 0.24, 9.0, [0.74, 0.72, 0.68], 0.34);
  ceiling.addBox(0, MEZZ_Y - 0.36, -23.5, 19.6, 0.16, 8.6, [0.76, 0.74, 0.70], 0.42);
  ceiling.addBox(0, MEZZ_Y - 0.36, 23.5, 19.6, 0.16, 8.6, [0.76, 0.74, 0.70], 0.42);

  // Mezzanine balcony parapet fascia + peeling plaster apron + teal steel trim
  plaster.addBox(-10.1, MEZZ_Y + 0.10, 0, 0.34, 0.88, 38.4, [0.74, 0.66, 0.58], 0.38);
  plaster.addBox(10.1, MEZZ_Y + 0.10, 0, 0.34, 0.88, 38.4, [0.74, 0.66, 0.58], 0.38);
  plaster.addBox(0, MEZZ_Y + 0.10, -19.1, 20.4, 0.88, 0.34, [0.74, 0.66, 0.58], 0.38);
  plaster.addBox(0, MEZZ_Y + 0.10, 19.1, 20.4, 0.88, 0.34, [0.74, 0.66, 0.58], 0.38);
  accent.addBox(-9.92, MEZZ_Y - 0.24, 0, 0.08, 0.18, 38.4, [0.06, 0.24, 0.23], 0.5);
  accent.addBox(9.92, MEZZ_Y - 0.24, 0, 0.08, 0.18, 38.4, [0.06, 0.24, 0.23], 0.5);
  accent.addBox(0, MEZZ_Y - 0.24, -18.92, 20.4, 0.18, 0.08, [0.06, 0.24, 0.23], 0.5);
  accent.addBox(0, MEZZ_Y - 0.24, 18.92, 20.4, 0.18, 0.08, [0.06, 0.24, 0.23], 0.5);

  // Dense multi-bar industrial steel mezzanine balustrades (casts Afterlight-style striped floor shadows!)
  const railTop = MEZZ_Y + 1.08;
  const railMid = MEZZ_Y + 0.72;
  const tealRail = [0.06, 0.20, 0.20];
  const darkIron = [0.035, 0.038, 0.042];
  for (const side of [-1, 1]) {
    const rx = side * 10.05;
    accent.addTube([rx, railTop, -19.0], [rx, railTop, 19.0], 0.042, 8, tealRail);
    accent.addTube([rx, railMid, -19.0], [rx, railMid, 19.0], 0.024, 6, darkIron);
    for (let z = -19.0; z <= 19.0; z += 0.65) {
      // Skip a couple broken/bent balusters for derelict realism!
      const bent = (Math.abs(z - 4.4) < 0.8 && side === -1) ? 0.18 : 0.0;
      accent.addTube([rx, MEZZ_Y + 0.44, z], [rx + bent, railTop, z], 0.016, 6, darkIron);
    }
    addWallCollider(rx, 0, 0.45, 38.2, MEZZ_Y, MEZZ_Y + 1.8);
  }
  // North balcony rails (leaving open gap for twin escalators x in [-2.6..+2.6])
  for (const [x0, x1] of [[-10.0, -2.55], [2.55, 10.0]]) {
    accent.addTube([x0, railTop, -19.05], [x1, railTop, -19.05], 0.042, 8, tealRail);
    accent.addTube([x0, railMid, -19.05], [x1, railMid, -19.05], 0.024, 6, darkIron);
    for (let x = x0; x <= x1; x += 0.65) {
      accent.addTube([x, MEZZ_Y + 0.44, -19.05], [x, railTop, -19.05], 0.016, 6, darkIron);
    }
    addWallCollider((x0 + x1) * 0.5, -19.05, Math.abs(x1 - x0), 0.45, MEZZ_Y, MEZZ_Y + 1.8);
  }
  accent.addTube([-10.0, railTop, 19.05], [10.0, railTop, 19.05], 0.042, 8, tealRail);
  accent.addTube([-10.0, railMid, 19.05], [10.0, railMid, 19.05], 0.024, 6, darkIron);
  for (let x = -10.0; x <= 10.0; x += 0.65) {
    accent.addTube([x, MEZZ_Y + 0.44, 19.05], [x, railTop, 19.05], 0.016, 6, darkIron);
  }
  addWallCollider(0, 19.05, 20.0, 0.45, MEZZ_Y, MEZZ_Y + 1.8);

  // =========================================================================
  // 4. MOLDED TWO-STORY TRAVERTINE COLUMNS, EXPOSED HVAC & HANGING FIXTURES
  // =========================================================================
  const colZ = [-19.0, -11.4, -3.8, 3.8, 11.4, 19.0];
  for (const sx of [-1, 1]) {
    for (const cz of colZ) {
      const cx = sx * 10.05;
      concrete.addMoldedColumn(cx, 0, cz, 0.50, ROOF_BASE, [0.68, 0.66, 0.61], [0.54, 0.52, 0.48], 10, 0.52);
      accent.addCylinder(cx, MEZZ_Y - 0.16, cz, 0.60, 0.60, 0.30, 10, [0.06, 0.22, 0.21], 0.6, true);
      cylColliders.push({ x: cx, z: cz, r: 0.62, minY: 0, maxY: ROOF_BASE });
    }
  }

  // Exposed galvanized HVAC ductwork & conduit pipes running under the dark mezzanine overhangs!
  for (const side of [-1, 1]) {
    const ductX = side * 12.2;
    accent.addBox(ductX, MEZZ_Y - 0.66, 0, 0.72, 0.42, 48.0, [0.16, 0.17, 0.18], 0.6);
    for (let z = -20; z <= 20; z += 4.0) {
      accent.addTube([ductX - 0.32, MEZZ_Y - 0.42, z], [ductX - 0.32, MEZZ_Y - 0.85, z], 0.015, 4, darkIron);
      accent.addTube([ductX + 0.32, MEZZ_Y - 0.42, z], [ductX + 0.32, MEZZ_Y - 0.85, z], 0.015, 4, darkIron);
    }
    // Broken sagging drop-ceiling tiles dangling crookedly under arcade!
    for (const dz of [-14.0, -2.5, 9.5]) {
      ceiling.addBox(side * 14.4, MEZZ_Y - 0.55, dz, 1.25, 0.05, 1.25, [0.65, 0.62, 0.58], 0.8, 0.18 * side, 0.48, -0.35 * side);
    }
    // Dangling broken fluorescent light troughs (one hanging crooked by a single chain!)
    for (const fz of [-15.0, -5.0, 5.0, 15.0]) {
      const crooked = (fz === -5.0 && side === 1) || (fz === 5.0 && side === -1);
      const lx = side * 15.6;
      if (crooked) {
        accent.addBox(lx, MEZZ_Y - 1.15, fz, 0.28, 0.09, 1.9, [0.22, 0.23, 0.24], 0.8, 0.15, 0.38, 0.12);
        accent.addTube([lx, MEZZ_Y - 0.35, fz - 0.85], [lx, MEZZ_Y - 0.82, fz - 0.85], 0.012, 4, darkIron);
      } else {
        accent.addBox(lx, MEZZ_Y - 0.52, fz, 0.28, 0.09, 1.9, [0.20, 0.21, 0.22], 0.8);
      }
    }
  }

  // =========================================================================
  // 5. ENCLOSED VAULTED CONCRETE ROOF + 4 COLLAPSED SKYLIGHT BREACHES & MULLIONS!
  // (This is THE key Afterlight move: enclosed dark roof + sharp skylight holes = 50:1 chiaroscuro!)
  // =========================================================================
  // Solid outer aisle ceilings above mezzanine
  ceiling.addBox(-15.0, ROOF_BASE + 0.18, 0, 10.2, 0.36, L, [0.68, 0.66, 0.62], 0.35);
  ceiling.addBox(15.0, ROOF_BASE + 0.18, 0, 10.2, 0.36, L, [0.68, 0.66, 0.62], 0.35);
  // Solid North & South atrium end ceilings (creates deep dramatic shadow ends!)
  concrete.addBox(0, ROOF_BASE + 0.18, -23.5, 20.4, 0.36, 9.2, [0.56, 0.54, 0.50], 0.35);
  concrete.addBox(0, ROOF_BASE + 0.18, 23.5, 20.4, 0.36, 9.2, [0.56, 0.54, 0.50], 0.35);

  // Barrel-vaulted atrium roof: MOSTLY ENCLOSED concrete/steel roof shell with 4 dramatic jagged skylight breaches!
  // Sun comes from [0.58, 0.45, -0.68] (East-North-High) -> slicing beams diagonally down onto West/Center/South!
  const archSpan = 20.0;
  const archRise = 3.85;
  const zBays = [-19.0, -13.5, -8.0, -2.5, 3.0, 8.5, 14.0, 19.0];
  const archSegs = 12;

  // Heavy structural steel barrel-vault ribs + diagonal web cross-bracing
  for (let zi = 0; zi < zBays.length; zi++) {
    const z = zBays[zi];
    for (let s = 0; s < archSegs; s++) {
      const t0 = s / archSegs, t1 = (s + 1) / archSegs;
      const a0 = lerp(Math.PI, 0, t0), a1 = lerp(Math.PI, 0, t1);
      const p0 = [Math.cos(a0) * (archSpan * 0.5), ROOF_BASE + Math.sin(a0) * archRise, z];
      const p1 = [Math.cos(a1) * (archSpan * 0.5), ROOF_BASE + Math.sin(a1) * archRise, z];
      const p0in = [Math.cos(a0) * (archSpan * 0.5 - 0.55), ROOF_BASE + Math.sin(a0) * (archRise - 0.48), z];
      const p1in = [Math.cos(a1) * (archSpan * 0.5 - 0.55), ROOF_BASE + Math.sin(a1) * (archRise - 0.48), z];
      accent.addTube(p0, p1, 0.10, 6, darkIron);
      accent.addTube(p0in, p1in, 0.065, 6, [0.06, 0.16, 0.16]);
      accent.addTube(p0, p1in, 0.032, 4, darkIron); // Diagonal truss webbing!
    }
  }

  // Solid vaulted roof bays EXCEPT specific dramatic broken skylight apertures!
  // Each bay (zi = 0..6) has 12 angular segments (s = 0 West .. 11 East).
  // Open skylight breaches let blazing shafts pour through East/Top-Center ribs onto the dark atrium!
  for (let zi = 0; zi < zBays.length - 1; zi++) {
    const z0 = zBays[zi], z1 = zBays[zi + 1];
    const zMid = (z0 + z1) * 0.5;
    for (let s = 0; s < archSegs; s++) {
      // Carve 4 dramatic collapsed skylight holes along the sunny upper-east & crown vault!
      const isOpenBreach =
        (zi === 1 && s >= 6 && s <= 9) ||  // North-East breach hitting escalators & fountain!
        (zi === 2 && s >= 5 && s <= 9) ||  // Center breach pouring god-rays onto fountain & puddles!
        (zi === 3 && s >= 6 && s <= 10) || // Mid-South breach hitting palms & puddles!
        (zi === 4 && s >= 5 && s <= 8) ||  // South breach hitting foreground terrazzo & benches!
        (zi === 5 && s >= 7 && s <= 9);    // Far south breach!

      const a0 = lerp(Math.PI, 0, s / archSegs);
      const a1 = lerp(Math.PI, 0, (s + 1) / archSegs);
      const p0 = [Math.cos(a0) * (archSpan * 0.5), ROOF_BASE + Math.sin(a0) * archRise, z0];
      const p1 = [Math.cos(a1) * (archSpan * 0.5), ROOF_BASE + Math.sin(a1) * archRise, z0];
      const p2 = [Math.cos(a1) * (archSpan * 0.5), ROOF_BASE + Math.sin(a1) * archRise, z1];
      const p3 = [Math.cos(a0) * (archSpan * 0.5), ROOF_BASE + Math.sin(a0) * archRise, z1];

      if (!isOpenBreach) {
        // Solid roof coffer panel (blocks sun -> creates deep dark interior contrast!)
        concrete.addQuadPts(p0, p1, p2, p3, [0.46, 0.44, 0.41], 0.35);
        concrete.addQuadPts(p1, p0, p3, p2, [0.42, 0.40, 0.37], 0.35);
      } else {
        // Broken steel skylight muntin grid across open breach -> slices sunlight into RAZOR-SHARP geometric shafts!
        const m0 = [(p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, z0];
        const m1 = [(p2[0] + p3[0]) * 0.5, (p2[1] + p3[1]) * 0.5, z1];
        accent.addTube(m0, m1, 0.042, 5, darkIron);
        for (let k = 1; k <= 2; k++) {
          const zk = lerp(z0, z1, k / 3);
          const q0 = [p0[0], p0[1], zk];
          const q1 = [p1[0], p1[1], zk];
          // Randomly leave one snapped dangling skylight bar for decay realism!
          if ((zi + s + k) % 5 === 0) {
            accent.addTube(q0, [(q0[0] + q1[0]) * 0.5, q0[1] - 0.85, zk + 0.25], 0.04, 5, darkIron);
          } else {
            accent.addTube(q0, q1, 0.042, 5, darkIron);
          }
        }
      }
    }
    // Longitudinal purlins
    for (const sp of [0.22, 0.40, 0.58, 0.78]) {
      const a = lerp(Math.PI, 0, sp);
      const px = Math.cos(a) * (archSpan * 0.5);
      const py = ROOF_BASE + Math.sin(a) * archRise;
      accent.addTube([px, py, z0], [px, py, z1], 0.055, 6, darkIron);
    }
    // Broken diagonal dangling roof cable / pipe on center breach
    if (zi === 2) {
      accent.addTube([2.2, ROOF_BASE + 3.4, zMid], [1.4, ROOF_BASE - 1.2, zMid + 0.6], 0.025, 5, darkIron);
    }
  }
  // North & South vaulted gable tympanum walls (with broken industrial clerestory mullion windows!)
  plaster.addBox(0, ROOF_BASE + 1.9, -19.2, 20.2, 3.8, 0.45, [0.58, 0.52, 0.46], 0.35);
  plaster.addBox(0, ROOF_BASE + 1.9, 19.2, 20.2, 3.8, 0.45, [0.58, 0.52, 0.46], 0.35);

  // =========================================================================
  // 6. SHUTTERED STOREFRONTS, PRIED-OPEN DARK SHOPS, 90s SIGNAGE & GRAFFITI!
  // =========================================================================
  const shopBays = [-20.0, -12.0, -4.0, 4.0, 12.0, 20.0];
  const signQuads = [
    [0.02, 0.52, 0.48, 0.98], // 0: MERIDIAN GALLERIA
    [0.52, 0.52, 0.98, 0.98], // 1: SOUNDWAVE RECORDS
    [0.02, 0.02, 0.48, 0.48], // 2: STARLIGHT ARCADE
    [0.52, 0.02, 0.98, 0.48], // 3: DIRECTORY LEVEL 1 & 2
  ];
  const addSignPanel = (cx, cy, cz, w, h, rotY, qIdx) => {
    const [u0, v0, u1, v1] = signQuads[qIdx];
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const hw = w * 0.5, hh = h * 0.5;
    const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, cy + ly, cz - lx * sY + lz * cY];
    signs.addQuadUV(p(-hw, -hh, 0), p(hw, -hh, 0), p(hw, hh, 0), p(-hw, hh, 0), u0, v0, u1, v1, [0.95, 0.93, 0.90]);
  };
  const addGraffitiTag = (cx, cy, cz, w, h, rotY, gx, gy, gw, gh) => {
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const hw = w * 0.5, hh = h * 0.5;
    const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, cy + ly, cz - lx * sY + lz * cY];
    graffiti.addQuadUV(p(-hw, -hh, 0), p(hw, -hh, 0), p(hw, hh, 0), p(-hw, hh, 0), gx, gy, gx + gw, gy + gh, [0.88, 0.86, 0.84]);
  };

  for (const side of [-1, 1]) {
    const wallX = side * 19.6;
    const inDir = -side;
    const faceRot = side === -1 ? Math.PI * 0.5 : -Math.PI * 0.5;

    // Back dark enclosure walls behind pried-open shops
    concrete.addBox(side * 22.8, 5.4, 0, 0.5, 11.2, L, [0.22, 0.21, 0.20], 0.4);
    addWallCollider(wallX + side * 0.3, 0, 1.2, L, 0, 12);

    for (let bi = 0; bi < shopBays.length; bi++) {
      const bz = shopBays[bi];
      for (const floorIdx of [0, 1]) {
        const fy = floorIdx === 0 ? 0.0 : MEZZ_Y;
        const fh = floorIdx === 0 ? 4.3 : 5.4;

        // Peeling plaster demising piers & upper fascia bulkhead
        plaster.addBox(wallX, fy + fh * 0.5, bz - 3.65, 0.72, fh, 0.75, [0.76, 0.68, 0.60], 0.42);
        plaster.addBox(wallX, fy + fh * 0.5, bz + 3.65, 0.72, fh, 0.75, [0.76, 0.68, 0.60], 0.42);
        plaster.addBox(wallX, fy + fh - 0.62, bz, 0.68, 1.24, 6.6, [0.72, 0.64, 0.57], 0.42);

        // Corrugated steel roll-down shutters at varied ragged heights!
        const isPriedOpen = (floorIdx === 0 && ((side === 1 && (bi === 1 || bi === 3)) || (side === -1 && bi === 2)));
        const shutterH = isPriedOpen ? 1.55 : (floorIdx === 0 ? 3.15 : 3.45);
        shutter.addBox(wallX + side * 0.14, fy + fh - 1.22 - shutterH * 0.5, bz, 0.18, shutterH, 6.5, [0.60, 0.63, 0.66], 0.58);

        // Pried-open dark shop interior: overturned metal shelves & scattered boxes visible in shadow!
        if (isPriedOpen) {
          terrazzo.addBox(wallX + side * 1.6, fy - 0.14, bz, 3.2, 0.28, 6.6, [0.42, 0.40, 0.38], 0.4);
          accent.addBox(wallX + side * 1.4, fy + 0.55, bz - 1.2, 0.55, 1.4, 2.2, [0.14, 0.15, 0.16], 0.8, 0.22, 0, 0.42 * side);
          concrete.addBox(wallX + side * 1.1, fy + 0.25, bz + 1.3, 0.65, 0.50, 0.58, [0.36, 0.28, 0.20], 1.0, 0.35);
          // Cracked glass display storefront mullions beside open shutter!
          accent.addWindowMullionGrid(wallX + inDir * 0.18, fy, bz + 2.4, 1.55, 3.0, 0.04, 2, 3, faceRot, darkIron, 400 + bi * 13);
        }

        // Authentic weathered 1990s retro store fascia signage mounted over storefronts!
        if (floorIdx === 0 && side === 1 && bi === 2) {
          addSignPanel(wallX + inDir * 0.38, fy + fh - 0.60, bz, 3.8, 1.18, faceRot, 1); // SOUNDWAVE RECORDS
        } else if (floorIdx === 0 && side === 1 && bi === 3) {
          addSignPanel(wallX + inDir * 0.38, fy + fh - 0.60, bz, 3.8, 1.18, faceRot, 2); // STARLIGHT ARCADE
        } else if (floorIdx === 0 && side === -1 && bi === 1) {
          addSignPanel(wallX + inDir * 0.38, fy + fh - 0.60, bz, 3.8, 1.18, faceRot, 2); // STARLIGHT ARCADE
        } else if (floorIdx === 0 && side === -1 && bi === 3) {
          addSignPanel(wallX + inDir * 0.38, fy + fh - 0.60, bz, 3.8, 1.18, faceRot, 1); // SOUNDWAVE RECORDS
        } else {
          const signCol = (bi + floorIdx) % 2 === 0 ? [0.06, 0.24, 0.23] : [0.34, 0.12, 0.11];
          accent.addBox(wallX + inDir * 0.34, fy + fh - 0.58, bz, 0.14, 0.68, 4.4, signCol, 0.6);
        }

        // Dim flickering 90s pastel neon tubes in dark under-mezzanine alcoves (C++ multi-bounce GI emitters!)
        if (floorIdx === 0 && ((side === 1 && (bi === 1 || bi === 3)) || (side === -1 && (bi === 2 || bi === 4)))) {
          const isCoral = (side === 1 && bi === 3) || (side === -1 && bi === 4);
          const nCol = isCoral ? [14.0, 4.4, 4.0] : [3.2, 12.5, 11.5];
          emissive.addTube([wallX + inDir * 0.45, fy + fh - 0.55, bz - 1.9], [wallX + inDir * 0.45, fy + fh - 0.55, bz + 1.9], 0.042, 6, nCol);
          emissive.addTube([wallX + inDir * 0.45, fy + fh - 0.72, bz - 1.5], [wallX + inDir * 0.45, fy + fh - 0.72, bz + 1.5], 0.032, 6, nCol);
        }

        // Authentic raw urban graffiti tags painted directly onto shutters & piers!
        if (floorIdx === 0 && !isPriedOpen && (bi === 1 || bi === 2 || bi === 4)) {
          const tags = [
            [0.02, 0.76, 0.38, 0.22],
            [0.30, 0.40, 0.40, 0.20],
            [0.62, 0.56, 0.36, 0.22],
            [0.02, 0.22, 0.34, 0.20],
            [0.60, 0.20, 0.36, 0.20],
            [0.02, 0.02, 0.38, 0.20],
          ];
          const [gx, gy, gw, gh] = tags[(bi + (side > 0 ? 3 : 0)) % tags.length];
          addGraffitiTag(wallX + inDir * 0.06, 1.55, bz + (rng() - 0.5) * 1.4, 3.0, 1.55, faceRot, gx, gy, gw, gh);
        }
      }
    }
  }

  // North & South back concourse walls (widened to seal outer shop corners cleanly!)
  plaster.addBox(0, 5.4, -27.7, W + 7.0, 11.4, 0.7, [0.70, 0.62, 0.55], 0.38);
  plaster.addBox(0, 5.4, 27.7, W + 7.0, 11.4, 0.7, [0.70, 0.62, 0.55], 0.38);
  addWallCollider(0, -27.7, W, 1.2, 0, 12);
  addWallCollider(0, 27.7, W, 1.2, 0, 12);

  // Hero 'MERIDIAN GALLERIA' faded marquee mounted prominently over the North escalators!
  concrete.addBox(0, 8.35, -19.05, 7.6, 3.25, 0.22, [0.36, 0.34, 0.32], 0.5);
  addSignPanel(0, 8.35, -18.88, 7.2, 3.0, 0, 0);
  emissive.addTube([-3.5, 9.95, -18.80], [3.5, 9.95, -18.80], 0.048, 6, [11.5, 4.4, 4.0]);
  emissive.addTube([-3.4, 6.75, -18.80], [3.4, 6.75, -18.80], 0.044, 6, [3.0, 11.5, 11.0]);

  // Additional graffiti tags on lower column plinths, north wall & mezzanine walls!
  addGraffitiTag(-6.5, 1.45, -27.25, 3.2, 1.55, 0, 0.30, 0.40, 0.40, 0.20);
  addGraffitiTag(6.8, 1.40, -27.25, 2.8, 1.45, 0, 0.62, 0.56, 0.36, 0.22);
  addGraffitiTag(-9.90, MEZZ_Y + 0.10, 4.0, 2.6, 0.80, Math.PI * 0.5, 0.02, 0.76, 0.38, 0.22);
  addGraffitiTag(9.90, MEZZ_Y + 0.10, -6.5, 2.6, 0.80, -Math.PI * 0.5, 0.02, 0.02, 0.38, 0.20);

  // =========================================================================
  // 7. WALKABLE TWIN FROZEN ESCALATORS (Ground y=0 -> Mezzanine y=4.6m)
  // =========================================================================
  const escZ0 = -9.6;
  const escZ1 = -19.2;
  const escSteps = 26;
  const escSpanZ = escZ0 - escZ1;
  const slopeAng = Math.atan2(MEZZ_Y, escSpanZ);
  const escLen = Math.hypot(escSpanZ, MEZZ_Y);

  for (const ex of [-1.45, 1.45]) {
    for (let s = 0; s < escSteps; s++) {
      const t = (s + 0.5) / escSteps;
      const sy = t * MEZZ_Y;
      const sz = lerp(escZ0, escZ1, t);
      shutter.addBox(ex, sy - 0.14, sz, 1.62, 0.28, (escSpanZ / escSteps) + 0.06, [0.46, 0.48, 0.50], 0.9);
    }
    const midY = MEZZ_Y * 0.5 + 0.36;
    const midZ = (escZ0 + escZ1) * 0.5;
    for (const side of [-0.90, 0.90]) {
      accent.addBox(ex + side, midY, midZ, 0.14, 0.96, escLen + 0.4, [0.22, 0.24, 0.26], 0.6, 0, slopeAng, 0);
      accent.addTube([ex + side, 0.96, escZ0], [ex + side, MEZZ_Y + 0.96, escZ1], 0.055, 8, [0.02, 0.022, 0.025]);
    }
    accent.addBox(ex, MEZZ_Y * 0.5 - 0.42, midZ, 1.85, 0.38, escLen + 0.3, [0.16, 0.17, 0.19], 0.6, 0, slopeAng, 0);
  }
  addWallCollider(-2.55, (escZ0 + escZ1) * 0.5, 0.42, escSpanZ, 0, MEZZ_Y + 1.2);
  addWallCollider(2.55, (escZ0 + escZ1) * 0.5, 0.42, escSpanZ, 0, MEZZ_Y + 1.2);
  addWallCollider(0.0, (escZ0 + escZ1) * 0.5, 0.72, escSpanZ, 0, MEZZ_Y + 1.2);

  // =========================================================================
  // 8. OVERGROWN PALM PLANTERS & CASCADING IVY VINES (Botanical Reclamation!)
  // =========================================================================
  const planterCoords = [[-6.8, 7.8, 101], [6.8, 7.8, 202], [-6.8, -7.8, 303], [6.8, -7.8, 404]];
  for (const [px, pz, seed] of planterCoords) {
    concrete.addCylinder(px, 0, pz, 1.85, 1.94, 0.68, 12, [0.58, 0.56, 0.52], 0.55, true);
    concrete.addCylinder(px, 0.66, pz, 1.66, 1.66, 0.06, 12, [0.10, 0.075, 0.055], 0.8, true);
    concrete.addCylinder(px, 0.66, pz, 0.18, 0.13, 0.52, 8, [0.14, 0.095, 0.06], 1.2, true);
    addPalmCluster(palms, px, 1.05, pz, seed, 1.18);
    cylColliders.push({ x: px, z: pz, r: 2.02, minY: 0, maxY: 2.0 });
  }
  // Wild volunteer fern/palm shoots erupting out of cracked terrazzo joints near the fountain!
  addPalmCluster(palms, -3.9, 0.0, 3.6, 511, 0.52);
  addPalmCluster(palms, 4.3, 0.0, -3.2, 512, 0.46);
  addPalmCluster(palms, -8.6, 0.0, -1.8, 513, 0.44);

  // Cascading English ivy curtains spilling down from mezzanine railings & broken skylight ribs!
  const ivySpots = [
    [-9.82, MEZZ_Y + 0.95, 7.8, 2.2, 2.8, Math.PI * 0.5],
    [-9.82, MEZZ_Y + 0.95, 0.8, 2.5, 3.4, Math.PI * 0.5],
    [-9.82, MEZZ_Y + 0.95, -6.4, 2.1, 2.6, Math.PI * 0.5],
    [9.82, MEZZ_Y + 0.95, 5.2, 2.4, 3.1, -Math.PI * 0.5],
    [9.82, MEZZ_Y + 0.95, -4.2, 2.2, 2.9, -Math.PI * 0.5],
    [9.82, MEZZ_Y + 0.95, -13.5, 2.3, 2.5, -Math.PI * 0.5],
    [-5.8, MEZZ_Y + 0.95, -18.85, 2.4, 3.0, 0],
    [6.2, MEZZ_Y + 0.95, -18.85, 2.2, 2.7, 0],
    // Trailing down from the collapsed skylight ribs overhead!
    [3.8, ROOF_BASE + 2.2, -5.2, 2.0, 3.2, 0.4],
    [-1.8, ROOF_BASE + 2.8, 0.2, 1.9, 3.0, -0.5],
    [4.4, ROOF_BASE + 1.8, 5.8, 2.2, 3.3, 0.2],
  ];
  for (const [ix, iy, iz, iw, ih, ir] of ivySpots) {
    addIvyCurtain(ivy, ix, iy, iz, iw, ih, ir);
  }

  // =========================================================================
  // 9. DENSE GROUND-LEVEL STORYTELLING CLUTTER & DERELICT PROPS!
  // =========================================================================
  // Upright & overturned mall benches (wood slats over cast concrete!)
  const benchCoords = [
    [-7.2, 0.0, Math.PI * 0.5, false],
    [7.2, 0.0, Math.PI * 0.5, false],
    [0.0, 11.8, 0.08, false],
    [-5.2, 6.2, 0.42, true], // Overturned bench lying on its side in midground!
  ];
  for (const [bx, bz, rot, tipped] of benchCoords) {
    if (tipped) {
      concrete.addBox(bx, 0.34, bz, 2.2, 0.42, 0.68, [0.58, 0.55, 0.50], 0.6, rot, 1.25, 0.05);
      accent.addBox(bx + 0.12, 0.38, bz + 0.14, 2.25, 0.08, 0.72, [0.16, 0.08, 0.04], 0.8, rot, 1.25, 0.05);
    } else {
      concrete.addBox(bx, 0.22, bz, 2.3, 0.44, 0.72, [0.62, 0.59, 0.54], 0.6, rot);
      for (let sl = -2; sl <= 2; sl++) {
        const off = sl * 0.14;
        const ox = Math.sin(rot) * off, oz = Math.cos(rot) * off;
        accent.addBox(bx + ox, 0.47, bz + oz, 2.35, 0.06, 0.10, [0.16, 0.08, 0.04], 0.8, rot);
      }
    }
    if (Math.abs(rot) > 0.7) addWallCollider(bx, bz, 0.8, 2.4, 0, 1.0);
    else addWallCollider(bx, bz, 2.4, 0.8, 0, 1.0);
  }

  // Cracked backlit Directory Kiosk near South atrium (with real 'DIRECTORY - LEVEL 1 & 2' sign!)
  concrete.addBox(-4.6, 0.98, 14.8, 1.48, 1.96, 0.46, [0.52, 0.50, 0.46], 0.5, 0.24);
  accent.addBox(-4.6, 1.98, 14.8, 1.56, 0.08, 0.52, tealRail, 0.5, 0.24);
  addSignPanel(-4.6 + Math.sin(0.24) * 0.25, 1.18, 14.8 + Math.cos(0.24) * 0.25, 1.26, 1.26, 0.24, 3);
  addWallCollider(-4.6, 14.8, 1.55, 0.75, 0, 2.2);

  // Rusted shopping cart resting crookedly near the fountain edge!
  const addShoppingCart = (cx, cz, rot, tipped = false) => {
    const cY = Math.cos(rot), sY = Math.sin(rot);
    const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, ly, cz - lx * sY + lz * cY];
    const steel = [0.22, 0.23, 0.24];
    const rust = [0.16, 0.08, 0.04];
    if (tipped) {
      // Tipped on side
      accent.addBox(cx, 0.34, cz, 0.92, 0.58, 0.55, steel, 0.8, rot, 0, 1.45);
      accent.addTube(p(-0.42, 0.14, -0.26), p(0.45, 0.18, -0.26), 0.02, 5, rust);
      accent.addTube(p(-0.42, 0.58, -0.26), p(0.45, 0.56, -0.26), 0.02, 5, rust);
    } else {
      // Basket wire frame rails + wheels + coral handle
      for (const h of [0.46, 0.72, 0.94]) {
        accent.addTube(p(-0.32, h, -0.45), p(0.32, h, -0.45), 0.014, 5, steel);
        accent.addTube(p(-0.32, h, 0.45), p(0.32, h, 0.45), 0.014, 5, steel);
        accent.addTube(p(-0.32, h, -0.45), p(-0.32, h, 0.45), 0.014, 5, steel);
        accent.addTube(p(0.32, h, -0.45), p(0.32, h, 0.45), 0.014, 5, steel);
      }
      for (const lx of [-0.30, 0.30]) {
        for (const lz of [-0.42, 0.42]) {
          accent.addTube(p(lx, 0.06, lz), p(lx, 0.94, lz), 0.016, 5, rust);
          accent.addCylinder(...p(lx, 0.0, lz), 0.055, 0.055, 0.04, 8, darkIron);
        }
      }
      accent.addTube(p(-0.34, 1.02, 0.50), p(0.34, 1.02, 0.50), 0.025, 6, [0.42, 0.10, 0.08]);
    }
    cylColliders.push({ x: cx, z: cz, r: 0.65, minY: 0, maxY: 1.2 });
  };
  addShoppingCart(3.4, 6.2, 0.65, false);
  addShoppingCart(-5.2, -1.8, -0.9, true);

  // Scattered fallen water-stained ceiling tiles, crushed cardboard boxes, tipped trash bins, wooden pallets & rubble!
  const debrisSpots = [
    [-2.4, 8.2], [2.8, 10.4], [-3.8, 3.2], [5.4, 2.2], [-1.2, -6.2],
    [4.6, -5.8], [12.4, 2.5], [13.2, -6.8], [-13.4, 5.2], [-12.8, -8.5],
    [1.8, 15.2], [-7.5, 13.8], [8.2, 11.4], [-6.2, -14.2], [6.4, -13.6],
  ];
  for (let i = 0; i < debrisSpots.length; i++) {
    const [dx, dz] = debrisSpots[i];
    const ang = rng() * Math.PI * 2;
    // Fallen broken ceiling tile slab
    ceiling.addBox(dx, 0.022, dz, 0.62 + rng() * 0.45, 0.035, 0.58 + rng() * 0.45, [0.58, 0.55, 0.50], 0.9, ang, 0.03, 0.02);
    // Crumpled cardboard box or concrete chunk beside it
    if (i % 2 === 0) {
      concrete.addBox(dx + 0.52, 0.16, dz - 0.35, 0.52, 0.32, 0.44, [0.32, 0.22, 0.13], 1.1, ang + 0.6);
    } else {
      concrete.addBox(dx - 0.45, 0.10, dz + 0.32, 0.34, 0.18, 0.28, [0.46, 0.44, 0.40], 1.2, ang + 1.1);
    }
    // Scattered tin cans / bottles / timber splinters
    for (let k = 0; k < 3; k++) {
      const ox = dx + (rng() - 0.5) * 1.8;
      const oz = dz + (rng() - 0.5) * 1.8;
      accent.addCylinder(ox, 0.0, oz, 0.035, 0.035, 0.12, 6, k === 0 ? [0.42, 0.06, 0.05] : [0.22, 0.24, 0.26]);
    }
  }

  // Tipped steel mall trash bins & leaning plywood sheets
  for (const [tx, tz, rot] of [[8.8, 8.8, 0.5], [-8.8, -4.2, -0.8], [12.5, 11.5, 1.2]]) {
    accent.addCylinder(tx, 0.0, tz, 0.28, 0.30, 0.82, 10, [0.10, 0.16, 0.16], 0.9, true);
    accent.addCylinder(tx + 0.45, 0.22, tz + 0.25, 0.22, 0.22, 0.06, 10, darkIron, 0.9, true);
  }
  // Leaning wooden pallets & splintered plywood boards against columns!
  concrete.addBox(-9.15, 0.72, 3.55, 0.12, 1.45, 1.15, [0.24, 0.17, 0.10], 0.8, 0.12, 0, -0.22);
  concrete.addBox(9.18, 0.65, -3.50, 0.12, 1.32, 1.25, [0.22, 0.16, 0.09], 0.8, -0.18, 0, 0.24);

  // Retro Food Court tables & tipped chairs at South end (z = 21..25)
  const fcTables = [[-5.0, 21.8], [0.0, 22.8], [5.0, 21.8], [-3.2, 25.0], [3.2, 25.0]];
  for (const [tx, tz] of fcTables) {
    accent.addCylinder(tx, 0, tz, 0.32, 0.07, 0.74, 8, tealRail, 0.8, true);
    plaster.addCylinder(tx, 0.74, tz, 0.68, 0.68, 0.06, 12, [0.68, 0.64, 0.58], 0.8, true);
    cylColliders.push({ x: tx, z: tz, r: 0.75, minY: 0, maxY: 1.4 });
    for (let c = 0; c < 3; c++) {
      const a = c * 2.15 + tx * 0.3;
      const cx = tx + Math.cos(a) * 0.96;
      const cz = tz + Math.sin(a) * 0.96;
      const tipped = c === 2 && tx < 0;
      if (tipped) {
        accent.addBox(cx, 0.22, cz, 0.42, 0.06, 0.42, [0.36, 0.10, 0.09], 0.9, a, 1.3, 0.2);
      } else {
        accent.addBox(cx, 0.44, cz, 0.42, 0.06, 0.42, [0.38, 0.11, 0.10], 0.9, a);
        accent.addBox(cx + Math.cos(a) * 0.18, 0.68, cz + Math.sin(a) * 0.18, 0.06, 0.48, 0.42, [0.38, 0.11, 0.10], 0.9, a);
        accent.addCylinder(cx, 0, cz, 0.035, 0.035, 0.44, 6, darkIron);
      }
    }
  }

  // =========================================================================
  // 10. UNIFIED RAINWATER PLANAR MIRROR: FOUNTAIN POOL + 5 CONCOURSE PUDDLES!
  // =========================================================================
  const waterGeo = buildMallWaterGeometry(fR - 0.16, WATER_Y);

  // =========================================================================
  // 11. MULTI-LEVEL WALKABLE NAVIGATION & UV2 LIGHTMAP PACKING
  // =========================================================================
  const bounds = { minX: -18.5, maxX: 18.5, minZ: -26.5, maxZ: 26.5 };

  function getGroundInfo(x, z, curY = 0) {
    const onLeftEsc = x >= -2.35 && x <= -0.55 && z >= escZ1 - 0.5 && z <= escZ0 + 0.5;
    const onRightEsc = x >= 0.55 && x <= 2.35 && z >= escZ1 - 0.5 && z <= escZ0 + 0.5;
    if (onLeftEsc || onRightEsc) {
      const t = clamp((escZ0 - z) / (escZ0 - escZ1), 0, 1);
      return { y: lerp(0.0, MEZZ_Y, t), surface: 'metal' };
    }
    const inMezzZone = Math.abs(x) >= 9.6 || Math.abs(z) >= 18.8;
    if (curY > 2.6 && inMezzZone) return { y: MEZZ_Y, surface: 'tile' };
    return { y: 0.0, surface: 'tile' };
  }

  function floorGridFn(x, z) {
    return { y: 0.0, nx: 0, ny: 1, nz: 0 };
  }

  const meshes = [
    { key: 'terrazzo', arrays: terrazzo.toArrays(), material: 'terrazzo', bakeAlbedo: [0.38, 0.35, 0.30], castShadow: true, isFloor: true },
    { key: 'plaster', arrays: plaster.toArrays(), material: 'plaster', bakeAlbedo: [0.40, 0.33, 0.28], castShadow: true },
    { key: 'shutter', arrays: shutter.toArrays(), material: 'shutter', bakeAlbedo: [0.28, 0.30, 0.32], castShadow: true },
    { key: 'concrete', arrays: concrete.toArrays(), material: 'concrete', bakeAlbedo: [0.32, 0.30, 0.27], castShadow: true },
    { key: 'ceiling', arrays: ceiling.toArrays(), material: 'ceiling', bakeAlbedo: [0.36, 0.34, 0.30], castShadow: true },
    { key: 'accent', arrays: accent.toArrays(), material: 'accent', bakeAlbedo: [0.16, 0.22, 0.22], castShadow: true, lightmap: false },
    { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [12.0, 6.0, 5.5], emissive: true, castShadow: false, lightmap: false },
    { key: 'palms', arrays: palms.toArrays(), material: 'palm', foliageCard: 'card_palm', bakeAlbedo: [0.09, 0.20, 0.07], foliage: true, transmittance: 0.56, castShadow: true, lightmap: false },
    { key: 'ivy', arrays: ivy.toArrays(), material: 'ivy', foliageCard: 'card_ivy', bakeAlbedo: [0.06, 0.16, 0.05], foliage: true, transmittance: 0.44, castShadow: true, lightmap: false },
    { key: 'signs', arrays: signs.toArrays(), decal: true, decalTex: 'signs', decalTransparent: false, roughness: 0.36, lightmap: false },
    { key: 'graffiti', arrays: graffiti.toArrays(), decal: true, decalTex: 'decal_graffiti', decalTransparent: true, opacity: 0.90, roughness: 0.72, lightmap: false },
  ];

  const lmStats = packWorldLightmapUVs(meshes, atlasRes);

  return {
    id: 'mall',
    worldSize: 64.0,
    waterY: WATER_Y,
    waterGeo,
    vistas: MALL_VISTAS,
    meshes,
    lmStats,
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
    // Dramatic golden-hour 27-deg sun piercing the 4 collapsed skylight breaches into deep dusty mall shadows!
    bakeEnv: {
      worldSize: 64.0,
      waterY: WATER_Y,
      sunDir: [0.58, 0.45, -0.68],
      sunColor: [24.0, 15.2, 7.6],
      skyZenith: [0.18, 0.36, 0.74],
      skyHorizon: [1.15, 0.78, 0.44],
      skyMie: [1.0, 0.68, 0.32],
      skyScale: 0.88,
      probeMin: [-20.0, 0.4, -27.5],
      probeMax: [20.0, 11.2, 27.5],
      probeDims: [24, 10, 26],
      previewCam: [0.0, 1.65, 17.5],
      previewLook: [0.0, 3.8, -10.0],
      floorClearance: 0.04,
      sppFloor: 48,
      sppProbe: 64,
      envFlags: 1,
    },
    skyConfig: {
      sunDir: [0.58, 0.45, -0.68],
      sunColor: [18.5, 11.4, 5.4],
      skyZenith: [0.16, 0.36, 0.78],
      skyHorizon: [1.28, 0.84, 0.46],
      skyMie: [1.1, 0.72, 0.34],
      sunDiscColor: [16.0, 10.5, 5.0],
      skyScale: 0.96,
      fogCool: [0.022, 0.032, 0.040], // Deep cool slate-indigo interior shadows!
      fogWarm: [0.55, 0.36, 0.16],   // Golden sunlit dust bloom!
      fogDensity: 0.0022,
      shadowExtent: 25.0,
      shadowFocusDist: 10.0,
      volumetricColor: [1.15, 0.80, 0.40],
      volumetricIntensity: 0.34,     // Crisp Afterlight shafts slicing through the dark skylight breaches!
      ssaoStrength: 0.94,
      contrastBoost: 0.92,
      exposureBase: 0.92,
    },
    floorGridFn,
  };
}

function buildMallWaterGeometry(fountainRadius, y) {
  const positions = [];
  const depths = [];
  const flows = [];
  const indices = [];
  let vBase = 0;

  // 1. Deep dark mirror water inside the sunken octagonal fountain
  const segs = 24;
  positions.push(0, y, 0);
  depths.push(0.32);
  flows.push(0, 0);
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    positions.push(Math.cos(a) * fountainRadius, y, Math.sin(a) * fountainRadius);
    depths.push(0.28);
    flows.push(0, 0);
  }
  for (let i = 1; i <= segs; i++) indices.push(vBase, vBase + i + 1, vBase + i);
  vBase += segs + 2;

  // 2. Five organic standing rainwater leak puddles across the concourse floor beneath broken skylight bays!
  const puddles = [
    [-2.8, 8.6, 3.2, 2.5],
    [3.6, 9.8, 2.8, 2.1],
    [-4.2, -4.8, 2.6, 2.2],
    [2.8, -6.6, 2.9, 2.1],
    [-1.8, 12.6, 2.6, 1.9],
  ];
  for (const [cx, cz, rx, rz] of puddles) {
    const rings = 4, pSegs = 22;
    const cIdx = vBase++;
    positions.push(cx, y, cz);
    depths.push(0.14);
    flows.push(0, 0);
    for (let r = 1; r <= rings; r++) {
      const f = r / rings;
      const d = (1.0 - f) * 0.14;
      for (let i = 0; i < pSegs; i++) {
        const a = (i / pSegs) * Math.PI * 2;
        const wobble = 0.78 + 0.28 * Math.sin(a * 3 + cx) * Math.cos(a * 2 - cz);
        positions.push(cx + Math.cos(a) * rx * f * wobble, y, cz + Math.sin(a) * rz * f * wobble);
        depths.push(d);
        flows.push(0, 0);
      }
    }
    for (let i = 0; i < pSegs; i++) {
      const i2 = (i + 1) % pSegs;
      indices.push(cIdx, cIdx + 1 + i2, cIdx + 1 + i);
    }
    for (let r = 1; r < rings; r++) {
      const r0 = cIdx + 1 + (r - 1) * pSegs;
      const r1 = cIdx + 1 + r * pSegs;
      for (let i = 0; i < pSegs; i++) {
        const i2 = (i + 1) % pSegs;
        indices.push(r0 + i, r0 + i2, r1 + i2);
        indices.push(r0 + i, r1 + i2, r1 + i);
      }
    }
    vBase += rings * pSegs;
  }

  return {
    positions: new Float32Array(positions),
    depths: new Float32Array(depths),
    flows: new Float32Array(flows),
    indices: new Uint32Array(indices),
  };
}
