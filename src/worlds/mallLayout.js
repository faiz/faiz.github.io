// Meridian Galleria — Abandoned 1990s Shopping Mall World Layout (Shared by WebGL2 Runtime & C++20 GI Baker!)
// Features:
// - 2-story sunlit grand atrium (44m x 60m, 14.5m vaulted steel-and-glass skylight with broken bays!)
// - Sunken octagonal travertine fountain at center with rain-pooled planar reflection mirror
// - Twin walkable frozen escalators connecting Ground Concourse (y=0) to Upper Mezzanine (y=4.6m)!
// - Shuttered corrugated-metal storefronts, faded pastel teal/coral bulkheads, dim flickering 90s neon signs
// - Concrete atrium planters bursting with overgrown Kentia palms & trailing ferns, benches, kiosks, food-court tables

import { ArchMeshBuilder, mulberry32, clamp, lerp, resolveArchCollisions } from './archBuilders.js';

export const MALL_VISTAS = [
  {
    id: 'atrium',
    name: 'Grand Atrium',
    subtitle: 'Vaulted skylight shafts over cracked terrazzo and the rain-filled fountain',
    pos: [0.0, 17.5],
    startY: 0.0,
    lookAt: [0.0, 4.2, -10.0],
  },
  {
    id: 'fountain',
    name: 'Sunken Fountain',
    subtitle: 'Still rainwater mirroring the broken steel skylight and overgrown palms',
    pos: [6.8, 4.8],
    startY: 0.0,
    lookAt: [-2.5, 3.6, -6.5],
  },
  {
    id: 'escalators',
    name: 'Frozen Escalators',
    subtitle: 'Stopped steel treads rising toward the sunlit mezzanine balcony',
    pos: [-4.2, -5.5],
    startY: 0.0,
    lookAt: [0.5, 4.8, -19.5],
  },
  {
    id: 'mezzanine',
    name: 'Mezzanine Overlook',
    subtitle: 'Second-floor gallery gazing down across the silent two-tier concourse',
    pos: [-11.5, 11.0],
    startY: 4.6,
    lookAt: [2.0, 2.2, -8.0],
  },
  {
    id: 'arcade',
    name: 'Shuttered Arcade',
    subtitle: 'Deep bounce light beneath the overhang with a humming 90s coral neon tube',
    pos: [15.5, 6.0],
    startY: 0.0,
    lookAt: [14.5, 2.3, -12.0],
  },
];

// Build curved botanical palm fronds for abandoned atrium planters
function addPalmCluster(mb, cx, baseY, cz, seed, scale = 1.0) {
  const rng = mulberry32(seed);
  const fronds = 9 + Math.floor(rng() * 4);
  for (let i = 0; i < fronds; i++) {
    const ang = (i / fronds) * Math.PI * 2 + (rng() - 0.5) * 0.4;
    const len = (1.65 + rng() * 0.95) * scale;
    const width = (0.68 + rng() * 0.28) * scale;
    const rise = (1.15 + rng() * 0.95) * scale;
    const droop = 0.55 + rng() * 0.45;

    const ca = Math.cos(ang), sa = Math.sin(ang);
    const sx = -sa, sz = ca;
    const col = [0.78 + rng() * 0.22, 0.86 + rng() * 0.16, 0.74 + rng() * 0.18];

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

export function buildMallWorldData() {
  const terrazzo = new ArchMeshBuilder();
  const plaster = new ArchMeshBuilder();
  const shutter = new ArchMeshBuilder();
  const concrete = new ArchMeshBuilder();
  const accent = new ArchMeshBuilder(); // Teal/coral 90s rails, skylight trusses, escalator frames, signage trim
  const emissive = new ArchMeshBuilder(); // Dim humming 90s neon tubes & exit signs (real C++ GI emitters!)
  const palms = new ArchMeshBuilder();

  const boxColliders = [];
  const cylColliders = [];
  const addWallCollider = (cx, cz, sx, sz, minY = 0, maxY = 16) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const W = 40; // X: -20 .. +20
  const L = 56; // Z: -28 .. +28
  const MEZZ_Y = 4.6;
  const ROOF_BASE = 10.6;
  const WATER_Y = 0.16; // Shallow rainwater pooled inside the sunken fountain & skylight drip basin

  // =========================================================================
  // 1. GROUND CONCOURSE TERRAZZO FLOOR (with sunken fountain basin cutout)
  // =========================================================================
  // Main floor tiles outside the central fountain (0, 0)
  terrazzo.addBox(0, -0.15, 0, W, 0.3, L, [0.96, 0.94, 0.90], 0.34);

  // Subtle decorative 90s seafoam-teal & coral terrazzo runner borders along concourse
  accent.addBox(-8.2, 0.008, 0, 0.38, 0.016, 46, [0.22, 0.56, 0.54], 0.5);
  accent.addBox(8.2, 0.008, 0, 0.38, 0.016, 46, [0.22, 0.56, 0.54], 0.5);
  accent.addBox(-7.6, 0.008, 0, 0.16, 0.016, 46, [0.80, 0.42, 0.38], 0.5);
  accent.addBox(7.6, 0.008, 0, 0.16, 0.016, 46, [0.80, 0.42, 0.38], 0.5);

  // =========================================================================
  // 2. SUNKEN OCTAGONAL CENTRAL FOUNTAIN (x=0, z=0) WITH RAINWATER POOL
  // =========================================================================
  const fR = 4.2;
  // Outer travertine seating rim (8-sided)
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const mx = (Math.cos(a0) + Math.cos(a1)) * 0.5 * fR;
    const mz = (Math.sin(a0) + Math.sin(a1)) * 0.5 * fR;
    const segLen = 2 * fR * Math.sin(Math.PI / 8) + 0.18;
    const rotY = Math.atan2(Math.sin(a1) - Math.sin(a0), Math.cos(a1) - Math.cos(a0));
    concrete.addBox(mx, 0.30, mz, segLen, 0.60, 0.58, [0.94, 0.91, 0.85], 0.55, -rotY);
  }
  // Fountain basin floor & center tiered pedestal (dry stone nozzle with shallow rainwater below!)
  concrete.addCylinder(0, 0.02, 0, fR - 0.15, fR - 0.15, 0.08, 16, [0.58, 0.64, 0.63], 0.5, true);
  concrete.addCylinder(0, 0.08, 0, 1.55, 1.35, 0.52, 12, [0.88, 0.85, 0.78], 0.55, true);
  concrete.addCylinder(0, 0.60, 0, 0.88, 0.62, 0.72, 12, [0.90, 0.87, 0.80], 0.6, true);
  concrete.addCylinder(0, 1.32, 0, 0.22, 0.16, 0.45, 10, [0.68, 0.65, 0.58], 0.6, true);
  cylColliders.push({ x: 0, z: 0, r: fR + 0.25, minY: 0, maxY: 2.2 });

  // =========================================================================
  // 3. UPPER MEZZANINE GALLERY RING (y = 4.6m) + COLUMNS + RAILINGS
  // =========================================================================
  // Side galleries: West (-20..-9.8), East (+9.8..+20), North (-28..-19), South (+19..+28)
  const slabThick = 0.55;
  terrazzo.addBox(-14.9, MEZZ_Y - slabThick * 0.5, 0, 10.2, slabThick, L, [0.94, 0.91, 0.87], 0.34);
  terrazzo.addBox(14.9, MEZZ_Y - slabThick * 0.5, 0, 10.2, slabThick, L, [0.94, 0.91, 0.87], 0.34);
  terrazzo.addBox(0, MEZZ_Y - slabThick * 0.5, -23.5, 20.0, slabThick, 9.0, [0.94, 0.91, 0.87], 0.34);
  terrazzo.addBox(0, MEZZ_Y - slabThick * 0.5, 23.5, 20.0, slabThick, 9.0, [0.94, 0.91, 0.87], 0.34);

  // Fascia bands along mezzanine atrium opening (warm peach plaster + 90s teal stripe!)
  plaster.addBox(-9.8, MEZZ_Y - 0.12, 0, 0.42, 0.92, 38.4, [0.96, 0.90, 0.84], 0.35);
  plaster.addBox(9.8, MEZZ_Y - 0.12, 0, 0.42, 0.92, 38.4, [0.96, 0.90, 0.84], 0.35);
  plaster.addBox(0, MEZZ_Y - 0.12, -19.0, 20.0, 0.92, 0.42, [0.96, 0.90, 0.84], 0.35);
  plaster.addBox(0, MEZZ_Y - 0.12, 19.0, 20.0, 0.92, 0.42, [0.96, 0.90, 0.84], 0.35);

  accent.addBox(-9.56, MEZZ_Y - 0.25, 0, 0.08, 0.16, 38.4, [0.18, 0.58, 0.56], 0.5);
  accent.addBox(9.56, MEZZ_Y - 0.25, 0, 0.08, 0.16, 38.4, [0.18, 0.58, 0.56], 0.5);
  accent.addBox(0, MEZZ_Y - 0.25, -18.76, 19.6, 0.16, 0.08, [0.18, 0.58, 0.56], 0.5);
  accent.addBox(0, MEZZ_Y - 0.25, 18.76, 19.6, 0.16, 0.08, [0.18, 0.58, 0.56], 0.5);

  // Mezzanine tubular teal/brass safety railings + colliders (leaving gap at North escalator landing x=-3.6..+3.6!)
  const addRailRun = (x0, z0, x1, z1) => {
    const railH = MEZZ_Y + 1.05;
    accent.addTube([x0, railH, z0], [x1, railH, z1], 0.045, 8, [0.20, 0.55, 0.54]);
    accent.addTube([x0, MEZZ_Y + 0.55, z0], [x1, MEZZ_Y + 0.55, z1], 0.025, 6, [0.76, 0.66, 0.44]);
    const len = Math.hypot(x1 - x0, z1 - z0);
    const posts = Math.max(2, Math.round(len / 2.6));
    for (let i = 0; i <= posts; i++) {
      const t = i / posts;
      accent.addCylinder(lerp(x0, x1, t), MEZZ_Y, lerp(z0, z1, t), 0.032, 0.032, 1.05, 6, [0.22, 0.52, 0.52]);
    }
    // Rail collider on mezzanine floor only!
    const minX = Math.min(x0, x1) - 0.18, maxX = Math.max(x0, x1) + 0.18;
    const minZ = Math.min(z0, z1) - 0.18, maxZ = Math.max(z0, z1) + 0.18;
    boxColliders.push({ x0: minX, x1: maxX, z0: minZ, z1: maxZ, minY: MEZZ_Y - 0.2, maxY: MEZZ_Y + 2.5 });
  };
  addRailRun(-9.7, -18.9, -9.7, 18.9);
  addRailRun(9.7, -18.9, 9.7, 18.9);
  addRailRun(-9.7, 18.9, 9.7, 18.9);
  // North gallery rail split around the twin escalator landing (-3.2..+3.2)
  addRailRun(-9.7, -18.9, -3.3, -18.9);
  addRailRun(3.3, -18.9, 9.7, -18.9);

  // Structural Atrium Columns supporting mezzanine & skylight arches
  const colZs = [-18.6, -11.2, -3.8, 3.8, 11.2, 18.6];
  for (const cz of colZs) {
    for (const cx of [-9.9, 9.9]) {
      concrete.addCylinder(cx, 0, cz, 0.46, 0.44, ROOF_BASE + 0.2, 12, [0.90, 0.88, 0.84], 0.45, false);
      accent.addCylinder(cx, 0, cz, 0.52, 0.52, 0.35, 12, [0.20, 0.52, 0.50], 0.5, true);
      accent.addCylinder(cx, MEZZ_Y, cz, 0.50, 0.50, 0.22, 12, [0.20, 0.52, 0.50], 0.5, true);
      cylColliders.push({ x: cx, z: cz, r: 0.52, minY: 0, maxY: 12 });
    }
  }

  // =========================================================================
  // 4. WALKABLE TWIN FROZEN ESCALATORS (Z = -10.5 -> -19.0, Y = 0 -> 4.6m!)
  // =========================================================================
  // Left escalator centered at x=-1.45, right escalator centered at x=+1.45
  const escZ0 = -10.2, escZ1 = -19.0;
  for (const ex of [-1.45, 1.45]) {
    const steps = 22;
    const escW = 1.65;
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps, t1 = (s + 1) / steps;
      const zMid = lerp(escZ0, escZ1, (t0 + t1) * 0.5);
      const yTop = lerp(0.0, MEZZ_Y, t1);
      const stepD = Math.abs(escZ1 - escZ0) / steps + 0.04;
      shutter.addBox(ex, yTop - 0.14, zMid, escW, 0.28, stepD, [0.52, 0.55, 0.58], 0.9);
    }
    // Diagonal side steel truss housings + rubber black handrails
    const slopeAng = Math.atan2(MEZZ_Y, Math.abs(escZ1 - escZ0));
    const slopeLen = Math.hypot(MEZZ_Y, escZ1 - escZ0) + 0.6;
    const midZ = (escZ0 + escZ1) * 0.5;
    const midY = MEZZ_Y * 0.5;
    for (const side of [-1, 1]) {
      const sx = ex + side * (escW * 0.5 + 0.14);
      concrete.addBox(sx, midY + 0.22, midZ, 0.24, 1.15, slopeLen, [0.68, 0.70, 0.72], 0.4, 0, slopeAng, 0);
      accent.addTube([sx, 0.95, escZ0 + 0.2], [sx, MEZZ_Y + 0.95, escZ1 - 0.1], 0.06, 8, [0.03, 0.032, 0.036]);
      // Side balustrade collider along escalator
      addWallCollider(sx, midZ, 0.28, Math.abs(escZ1 - escZ0), 0, MEZZ_Y + 1.4);
    }
    // Under-escalator solid soffit enclosure (prevents walking underneath stairs)
    concrete.addBox(ex, MEZZ_Y * 0.34, escZ1 + 1.8, escW + 0.5, MEZZ_Y * 0.68, 3.6, [0.80, 0.78, 0.74], 0.4);
    addWallCollider(ex, escZ1 + 1.8, escW + 0.5, 3.6, 0, MEZZ_Y - 1.2);
  }

  // =========================================================================
  // 5. PERIMETER WALLS, SHUTTERED STOREFRONTS & 90s PASTEL NEON SIGNAGE
  // =========================================================================
  // Outer perimeter walls (both stories, full height up to ROOF_BASE)
  plaster.addBox(-20.2, ROOF_BASE * 0.5, 0, 0.6, ROOF_BASE + 0.4, L + 0.8, [0.92, 0.87, 0.82], 0.32);
  plaster.addBox(20.2, ROOF_BASE * 0.5, 0, 0.6, ROOF_BASE + 0.4, L + 0.8, [0.92, 0.87, 0.82], 0.32);
  plaster.addBox(0, ROOF_BASE * 0.5, -28.2, W + 0.8, ROOF_BASE + 0.4, 0.6, [0.92, 0.87, 0.82], 0.32);
  plaster.addBox(0, ROOF_BASE * 0.5, 28.2, W + 0.8, ROOF_BASE + 0.4, 0.6, [0.92, 0.87, 0.82], 0.32);

  // Solid side roof ceilings above the East/West/North/South mezzanine galleries (leaves central X:-10..+10, Z:-19..+19 OPEN for the glass skylight!)
  plaster.addBox(-15.0, ROOF_BASE + 0.2, 0, 10.6, 0.45, L, [0.86, 0.84, 0.80], 0.3);
  plaster.addBox(15.0, ROOF_BASE + 0.2, 0, 10.6, 0.45, L, [0.86, 0.84, 0.80], 0.3);
  plaster.addBox(0, ROOF_BASE + 0.2, -23.5, 20.6, 0.45, 9.4, [0.86, 0.84, 0.80], 0.3);
  plaster.addBox(0, ROOF_BASE + 0.2, 23.5, 20.6, 0.45, 9.4, [0.86, 0.84, 0.80], 0.3);

  // Storefront bays along West (x = -19.2) and East (x = +19.2) walls on BOTH Ground (y=0) and Mezzanine (y=4.6)
  const shopZs = [-21, -13, -5, 3, 11, 19];
  const signColors = [
    [0.24, 0.72, 0.70], // 90s seafoam teal
    [0.92, 0.46, 0.42], // 90s salmon coral
    [0.90, 0.74, 0.34], // faded ochre gold
    [0.54, 0.48, 0.78], // dusty lavender
  ];
  const rngShop = mulberry32(9090);

  for (let floor = 0; floor < 2; floor++) {
    const fy = floor * MEZZ_Y;
    for (const side of [-1, 1]) {
      const wx = side * 19.3;
      shopZs.forEach((sz, idx) => {
        const sCol = signColors[(idx + floor * 2 + (side > 0 ? 1 : 0)) % signColors.length];
        // Recessed storefront frame piers & bulkhead signboard
        plaster.addBox(wx - side * 0.25, fy + 3.65, sz, 0.55, 1.25, 6.8, [0.95, 0.90, 0.85], 0.38);
        accent.addBox(wx - side * 0.55, fy + 3.65, sz, 0.14, 0.62, 5.4, sCol, 0.5);
        plaster.addBox(wx - side * 0.25, fy + 1.6, sz - 3.3, 0.55, 3.2, 0.65, [0.88, 0.85, 0.80], 0.4);
        plaster.addBox(wx - side * 0.25, fy + 1.6, sz + 3.3, 0.55, 3.2, 0.65, [0.88, 0.85, 0.80], 0.4);

        // Corrugated rolling security shutter (a few left half-open revealing dark empty shop recess!)
        const halfOpen = (floor === 0 && idx === 2 && side === 1) || (floor === 0 && idx === 4 && side === -1);
        const shutH = halfOpen ? 1.55 : 3.05;
        const shutY = fy + 3.05 - shutH * 0.5;
        shutter.addBox(wx + side * 0.08, shutY, sz, 0.16, shutH, 6.0, [0.84, 0.86, 0.88], 0.55);

        // A few surviving faintly humming 90s neon tubes under the dark arcade overhangs!
        const hasLiveNeon =
          (floor === 0 && side === 1 && (idx === 1 || idx === 3)) ||
          (floor === 0 && side === -1 && idx === 2) ||
          (floor === 1 && side === 1 && idx === 4);
        if (hasLiveNeon) {
          const isCoral = (idx % 2 === 1);
          const eCol = isCoral ? [14.0, 4.2, 3.6] : [3.2, 12.5, 11.5];
          const nx = wx - side * 0.68;
          emissive.addTube([nx, fy + 3.65, sz - 2.1], [nx, fy + 3.65, sz + 2.1], 0.055, 6, eCol);
          emissive.addTube([nx, fy + 3.45, sz - 1.6], [nx, fy + 3.45, sz + 1.6], 0.04, 6, eCol);
        }
      });
      // Prevent walking through storefronts
      addWallCollider(wx - side * 0.1, 0, 1.0, L, fy, fy + 4.4);
    }
  }

  // North grand feature wall behind upper mezzanine (giant arched clerestory window letting sun pour in!)
  plaster.addArchWall(0, MEZZ_Y, -27.4, 24.0, 6.4, 0.8, 12.5, 0.6, 5.2, 0, [0.94, 0.89, 0.83], 0.35, false, 14);
  // South grand entrance glass vestibule wall (arched entrance portal)
  plaster.addArchWall(0, 0, 27.4, 24.0, ROOF_BASE, 0.8, 11.0, 3.8, 5.4, 0, [0.94, 0.89, 0.83], 0.35, false, 14);
  // Warm glowing vintage "GALLERIA" neon bar on North mezzanine bulkhead
  emissive.addTube([-4.4, MEZZ_Y + 4.5, -18.6], [4.4, MEZZ_Y + 4.5, -18.6], 0.065, 6, [13.5, 5.0, 4.2]);
  emissive.addTube([-3.8, MEZZ_Y + 4.25, -18.6], [3.8, MEZZ_Y + 4.25, -18.6], 0.05, 6, [3.0, 11.5, 11.0]);

  // =========================================================================
  // 6. BROKEN BARREL-VAULT STEEL SKYLIGHT (X: -10..+10, Z: -19..+19, Y: 10.6..14.6)
  // =========================================================================
  const archSpan = 10.0;
  const archRise = 3.8;
  const ribSegs = 14;
  // Transverse curved steel space-frame trusses every 3.8m (casts iconic vaulted shadows across the mall!)
  for (let z = -19.0; z <= 19.01; z += 3.8) {
    for (let i = 0; i < ribSegs; i++) {
      const a0 = (i / ribSegs) * Math.PI;
      const a1 = ((i + 1) / ribSegs) * Math.PI;
      const p0 = [-Math.cos(a0) * archSpan, ROOF_BASE + Math.sin(a0) * archRise, z];
      const p1 = [-Math.cos(a1) * archSpan, ROOF_BASE + Math.sin(a1) * archRise, z];
      accent.addTube(p0, p1, 0.13, 6, [0.84, 0.86, 0.88]);
      // Inner lower chord of space truss
      const q0 = [-Math.cos(a0) * (archSpan - 0.55), ROOF_BASE + Math.sin(a0) * (archRise - 0.55), z];
      const q1 = [-Math.cos(a1) * (archSpan - 0.55), ROOF_BASE + Math.sin(a1) * (archRise - 0.55), z];
      accent.addTube(q0, q1, 0.075, 6, [0.22, 0.50, 0.50]);
      if (i % 2 === 0) accent.addTube(p0, q1, 0.045, 5, [0.68, 0.72, 0.74]);
    }
  }
  // Longitudinal steel purlins running the length of the barrel vault
  for (let i = 1; i < ribSegs; i += 2) {
    const a = (i / ribSegs) * Math.PI;
    const px = -Math.cos(a) * archSpan;
    const py = ROOF_BASE + Math.sin(a) * archRise;
    accent.addTube([px, py, -19.0], [px, py, 19.0], 0.085, 6, [0.78, 0.81, 0.83]);
  }
  // Intact weathered skylight ceiling louvers on outer edges (center bays broken/open to sky for crisp sun shafts!)
  for (let bz = -17.1; bz <= 17.1; bz += 3.8) {
    const broken = Math.abs(bz) < 9.5 || rngShop() < 0.45;
    if (!broken) {
      for (const side of [-1, 1]) {
        const x = side * 7.8;
        plaster.addBox(x, ROOF_BASE + 1.85, bz, 3.6, 0.12, 3.55, [0.82, 0.84, 0.82], 0.4, 0, 0, -side * 0.48);
      }
    }
  }

  // =========================================================================
  // 7. OVERGROWN ATRIUM PLANTERS, MALL BENCHES, KIOSK & FOOD COURT TABLES
  // =========================================================================
  const planterCoords = [
    [-6.2, -7.2], [6.2, -7.2],
    [-6.2, 7.6],  [6.2, 7.6],
    [-6.5, 15.8], [6.5, 15.8],
    [-12.8, 13.5], [12.8, -13.5], // Upstairs mezzanine planters too!
  ];
  planterCoords.forEach(([px, pz], idx) => {
    const isUp = idx >= 6;
    const py = isUp ? MEZZ_Y : 0.0;
    const r = isUp ? 1.05 : 1.45;
    concrete.addCylinder(px, py, pz, r, r + 0.08, 0.72, 10, [0.82, 0.78, 0.74], 0.55, true);
    // Dark soil bed + grounded fibrous palm stem crown
    concrete.addCylinder(px, py + 0.66, pz, r - 0.14, r - 0.14, 0.08, 10, [0.06, 0.045, 0.032], 0.8, true);
    concrete.addCylinder(px, py + 0.66, pz, 0.16, 0.10, 0.58, 8, [0.09, 0.065, 0.042], 1.0, true);
    addPalmCluster(palms, px, py + 0.92, pz, 400 + idx * 37, isUp ? 0.85 : 1.18);
    cylColliders.push({ x: px, z: pz, r: r + 0.12, minY: py, maxY: py + 2.5 });
  });

  // 1990s slatted benches & cylindrical concrete bins along concourse
  const benchCoords = [
    [-7.4, 0.0, Math.PI * 0.5],
    [7.4, 0.0, Math.PI * 0.5],
    [-7.4, 11.8, Math.PI * 0.5],
    [7.4, 11.8, Math.PI * 0.5],
    [0.0, 12.2, 0.0],
  ];
  for (const [bx, bz, rot] of benchCoords) {
    concrete.addBox(bx, 0.22, bz, 2.3, 0.44, 0.72, [0.80, 0.76, 0.70], 0.6, rot);
    accent.addBox(bx, 0.47, bz, 2.35, 0.08, 0.76, [0.22, 0.11, 0.06], 0.8, rot);
    if (Math.abs(rot) > 0.5) addWallCollider(bx, bz, 0.8, 2.4, 0, 1.0);
    else addWallCollider(bx, bz, 2.4, 0.8, 0, 1.0);
  }

  // Retro Food Court round tables & chairs at South end (z = 21..25)
  const fcTables = [[-5.0, 21.8], [0.0, 22.8], [5.0, 21.8], [-3.2, 25.0], [3.2, 25.0]];
  for (const [tx, tz] of fcTables) {
    accent.addCylinder(tx, 0, tz, 0.34, 0.08, 0.74, 8, [0.06, 0.24, 0.24], 0.8, true);
    plaster.addCylinder(tx, 0.74, tz, 0.68, 0.68, 0.06, 12, [0.88, 0.84, 0.78], 0.8, true);
    cylColliders.push({ x: tx, z: tz, r: 0.75, minY: 0, maxY: 1.4 });
    // 3 scattered chairs (one slightly askew for lived-in abandoned storytelling!)
    for (let c = 0; c < 3; c++) {
      const a = c * 2.15 + tx * 0.3;
      const cx = tx + Math.cos(a) * 0.95;
      const cz = tz + Math.sin(a) * 0.95;
      accent.addBox(cx, 0.44, cz, 0.42, 0.06, 0.42, [0.58, 0.18, 0.16], 0.9, a);
      accent.addBox(cx + Math.cos(a) * 0.18, 0.68, cz + Math.sin(a) * 0.18, 0.06, 0.48, 0.42, [0.58, 0.18, 0.16], 0.9, a);
      accent.addCylinder(cx, 0, cz, 0.04, 0.04, 0.44, 6, [0.12, 0.13, 0.15]);
    }
  }

  // Abandoned central directory kiosk near South atrium
  concrete.addBox(-4.6, 0.95, 14.5, 1.4, 1.9, 0.42, [0.76, 0.74, 0.70], 0.5, 0.25);
  emissive.addBox(-4.6, 1.25, 14.5, 1.15, 0.95, 0.45, [5.5, 7.2, 6.8], 0.5, 0.25);
  addWallCollider(-4.6, 14.5, 1.5, 0.7, 0, 2.2);

  // =========================================================================
  // 8. RAINWATER REFLECTION POOL (inside sunken fountain + skylight leak puddle!)
  // =========================================================================
  const waterGeo = buildMallWaterGeometry(fR - 0.22, WATER_Y);

  // =========================================================================
  // 9. MULTI-LEVEL WALKABLE NAVIGATION (Ground + Frozen Escalators + Mezzanine!)
  // =========================================================================
  const bounds = { minX: -18.5, maxX: 18.5, minZ: -26.5, maxZ: 26.5 };

  function getGroundInfo(x, z, curY = 0) {
    // Check if player is on either walkable escalator ramp (x in [-2.35..-0.55] or [0.55..2.35], z in [-19.2..-9.8])
    const onLeftEsc = x >= -2.35 && x <= -0.55 && z >= escZ1 - 0.5 && z <= escZ0 + 0.5;
    const onRightEsc = x >= 0.55 && x <= 2.35 && z >= escZ1 - 0.5 && z <= escZ0 + 0.5;
    if (onLeftEsc || onRightEsc) {
      const t = clamp((escZ0 - z) / (escZ0 - escZ1), 0, 1);
      const y = lerp(0.0, MEZZ_Y, t);
      return { y, surface: 'metal' };
    }

    // Check if player is on the upper mezzanine gallery (only when already above y=2.6m)
    const inMezzZone = Math.abs(x) >= 9.6 || Math.abs(z) >= 18.8;
    if (curY > 2.6 && inMezzZone) {
      return { y: MEZZ_Y, surface: 'tile' };
    }

    return { y: 0.0, surface: 'tile' };
  }

  function floorGridFn(x, z) {
    // Floor lightmap samples the ground concourse (and gently lifts on fountain rim)
    const r = Math.hypot(x, z);
    if (r < fR - 0.3) return { y: 0.12, nx: 0, ny: 1, nz: 0 };
    return { y: 0.0, nx: 0, ny: 1, nz: 0 };
  }

  return {
    id: 'mall',
    worldSize: 64.0,
    waterY: WATER_Y,
    waterGeo,
    vistas: MALL_VISTAS,
    meshes: [
      { key: 'terrazzo', arrays: terrazzo.toArrays(), material: 'terrazzo', bakeAlbedo: [0.46, 0.43, 0.37], castShadow: true, isFloor: true },
      { key: 'plaster', arrays: plaster.toArrays(), material: 'plaster', bakeAlbedo: [0.52, 0.43, 0.36], castShadow: true },
      { key: 'shutter', arrays: shutter.toArrays(), material: 'shutter', bakeAlbedo: [0.36, 0.38, 0.40], castShadow: true },
      { key: 'concrete', arrays: concrete.toArrays(), material: 'concrete', bakeAlbedo: [0.42, 0.40, 0.36], castShadow: true },
      { key: 'accent', arrays: accent.toArrays(), material: 'accent', bakeAlbedo: [0.24, 0.38, 0.38], castShadow: true },
      { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [10.0, 6.0, 5.5], emissive: true, castShadow: false },
      { key: 'palms', arrays: palms.toArrays(), material: 'palm', bakeAlbedo: [0.10, 0.22, 0.08], foliage: true, transmittance: 0.56, castShadow: true },
    ],
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
    // Sun pouring diagonally through the broken barrel-vault glass skylight!
    bakeEnv: {
      worldSize: 64.0,
      waterY: WATER_Y,
      sunDir: [0.44, 0.62, -0.65],
      sunColor: [18.5, 13.5, 8.2],
      skyZenith: [0.32, 0.54, 0.92],
      skyHorizon: [1.35, 1.02, 0.72],
      skyMie: [1.0, 0.76, 0.44],
      skyScale: 1.15,
      probeMin: [-20.0, 0.4, -27.5],
      probeMax: [20.0, 11.2, 27.5],
      probeDims: [32, 12, 32],
      previewCam: [0.0, 1.65, 17.5],
      previewLook: [0.0, 4.2, -10.0],
      floorClearance: 0.08,
      sppFloor: 48,
      sppProbe: 84,
      envFlags: 1, // Indoor multi-level: keep probes at exact Z/Y layers!
    },
    skyConfig: {
      sunDir: [0.44, 0.62, -0.65],
      sunColor: [12.5, 9.0, 5.2],
      skyZenith: [0.22, 0.46, 0.88],
      skyHorizon: [1.26, 0.92, 0.60],
      skyMie: [1.0, 0.72, 0.40],
      sunDiscColor: [13.0, 9.4, 5.2],
      skyScale: 0.92,
      fogCool: [0.055, 0.075, 0.082],
      fogWarm: [0.48, 0.36, 0.22],
      fogDensity: 0.0024,
      shadowExtent: 26.0,
      shadowFocusDist: 10.0,
      volumetricColor: [1.06, 0.82, 0.50],
      volumetricIntensity: 0.30,
      exposureBase: 0.78,
    },
    floorGridFn,
  };
}

function buildMallWaterGeometry(radius, y) {
  const segs = 24;
  const positions = [0, y, 0];
  const depths = [0.42];
  const flows = [0, 0];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    positions.push(Math.cos(a) * radius, y, Math.sin(a) * radius);
    depths.push(0.28);
    flows.push(0, 0);
  }
  for (let i = 1; i <= segs; i++) {
    indices.push(0, i + 1, i);
  }
  // Plus a thin leaking-skylight rainwater puddle on the terrazzo floor near (-2.2, 8.2)
  const pBase = positions.length / 3;
  const px = -1.8, pz = 7.8;
  positions.push(px, 0.015, pz);
  depths.push(0.14);
  flows.push(0, 0);
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const rad = 2.1 + 0.45 * Math.sin(a * 3 + 0.7) + 0.25 * Math.cos(a * 2);
    positions.push(px + Math.cos(a) * rad, 0.015, pz + Math.sin(a) * rad * 0.75);
    depths.push(0.01);
    flows.push(0, 0);
  }
  for (let i = 1; i <= 18; i++) {
    indices.push(pBase, pBase + i + 1, pBase + i);
  }

  return {
    positions: new Float32Array(positions),
    depths: new Float32Array(depths),
    flows: new Float32Array(flows),
    indices: new Uint32Array(indices),
  };
}
