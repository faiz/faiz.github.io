// London 1940 — Hyper-Detailed Morning After the Blitz (Shared by WebGL2 Runtime & C++20 UV2 GI Baker!)
// Somber, reverent, historically evocative post-air-raid London streetscape & Gothic church ruin at smoky sunrise:
// - Full 360-deg smoky Blitz London skyline backdrop (St. Paul's Cathedral dome rising through dawn smoke plumes!)
// - St. Jude's roofless Victorian Gothic Portland limestone church ruin with lancet stone tracery, buttresses & fallen pews
// - Bombed Victorian soot-brick rowhouses with broken Georgian sash window mullions, stone lintels, chimney pots,
//   drainpipes, wrought-iron railings & exposed upstairs rooms with torn 1930s floral wallpaper!
// - Sculpted Sir Giles Gilbert Scott K6 red telephone box (domed crown + 6x3 Georgian window grids!)
// - Authentic 1940 enamel signs (A.R.P. Shelter, Chemist, Aldwych Tea Rooms, Unexploded Bomb Danger), Anderson shelter ribs,
//   downed sagging telegraph cables, overturned wooden handcart, canvas fire hose & organic smoldering ember coal bed!

import { ArchMeshBuilder, mulberry32, clamp, lerp, resolveArchCollisions, packWorldLightmapUVs } from './archBuilders.js';

export const LONDON_VISTAS = [
  {
    id: 'aldwych',
    name: 'Aldwych Street',
    subtitle: 'Wet granite cobbles, broken Victorian facades, and St. Jude\'s framed against smoky St. Paul\'s',
    pos: [0.4, 19.5],
    startY: 0.0,
    lookAt: [-0.4, 3.6, -16.0],
  },
  {
    id: 'church',
    name: "St. Jude's Ruin",
    subtitle: 'Smoky golden sunrise pouring through roofless Gothic limestone lancet arches',
    pos: [-1.2, -9.8],
    startY: 0.0,
    lookAt: [0.0, 5.0, -23.5],
  },
  {
    id: 'kiosk',
    name: 'The Red Kiosk',
    subtitle: 'An intact K6 telephone box, A.R.P. sandbag shelter, and rainwater puddle',
    pos: [3.2, 11.2],
    startY: 0.0,
    lookAt: [-5.6, 1.8, 5.2],
  },
  {
    id: 'hearth',
    name: 'Ember Hearth',
    subtitle: 'Smoldering charred timber and glowing coals warming soot-blackened Victorian masonry',
    pos: [1.8, -1.0],
    startY: 0.0,
    lookAt: [8.8, 1.4, -5.8],
  },
  {
    id: 'rubble',
    name: 'High Rubble Rise',
    subtitle: 'Atop the fallen brick embankment overlooking the quiet dawn streetscape',
    pos: [-6.8, -1.8],
    startY: 1.55,
    lookAt: [2.5, 2.8, 12.0],
  },
];

// Sculpted Iconic British K6 Red Cast-Iron Telephone Kiosk (Sir Giles Gilbert Scott, 1935!)
function addK6PhoneBox(rediron, limestone, timber, emissive, cx, baseY, cz, rotY = 0) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY];
  const kCol = [0.44, 0.011, 0.011]; // Authentic linear Royal Mail / Post Office crimson red!
  const darkInt = [0.014, 0.015, 0.018];

  // Weathered concrete plinth base
  limestone.addBox(...toW(0, 0.06, 0), 1.08, 0.12, 1.08, [0.34, 0.33, 0.31], 0.8, rotY);
  // Dark shadowed interior core + rear solid cast-iron back panel + interior telephone shelf
  timber.addBox(...toW(0, 1.15, 0), 0.72, 2.02, 0.72, darkInt, 1.0, rotY);
  rediron.addBox(...toW(0, 1.16, -0.45), 0.94, 2.12, 0.08, kCol, 0.8, rotY);
  // 4 corner fluted crimson iron corner posts + lower solid kickplates
  for (const sx of [-0.43, 0.43]) {
    for (const sz of [-0.43, 0.43]) {
      rediron.addBox(...toW(sx, 1.18, sz), 0.11, 2.14, 0.11, kCol, 0.8, rotY);
    }
  }
  rediron.addBox(...toW(0, 0.28, 0.44), 0.86, 0.36, 0.07, kCol, 0.8, rotY);
  rediron.addBox(...toW(-0.44, 0.28, 0), 0.07, 0.36, 0.86, kCol, 0.8, rotY);
  rediron.addBox(...toW(0.44, 0.28, 0), 0.07, 0.36, 0.86, kCol, 0.8, rotY);

  // Authentic 3x6 Georgian cast-iron window muntin grids on front & both sides!
  rediron.addWindowMullionGrid(...toW(0, 0.46, 0.45), 0.78, 1.56, 0.024, 3, 6, rotY, kCol, 0);
  rediron.addWindowMullionGrid(...toW(-0.45, 0.46, 0), 0.78, 1.56, 0.024, 3, 6, rotY + Math.PI * 0.5, kCol, 0);
  rediron.addWindowMullionGrid(...toW(0.45, 0.46, 0), 0.78, 1.56, 0.024, 3, 6, rotY - Math.PI * 0.5, kCol, 0);

  // Upper transom cornice + subtle glowing cream 'TELEPHONE' glass panels + sculpted stepped domed crown!
  rediron.addBox(...toW(0, 2.18, 0), 0.98, 0.24, 0.98, kCol, 0.8, rotY);
  emissive.addBox(...toW(0, 2.18, 0.495), 0.66, 0.11, 0.02, [2.8, 2.5, 1.9], 0.8, rotY);
  emissive.addBox(...toW(0.495, 2.18, 0), 0.02, 0.11, 0.66, [2.8, 2.5, 1.9], 0.8, rotY);
  rediron.addBox(...toW(0, 2.34, 0), 1.04, 0.09, 1.04, kCol, 0.8, rotY);
  rediron.addBox(...toW(0, 2.44, 0), 0.92, 0.13, 0.92, kCol, 0.8, rotY);
  rediron.addBox(...toW(0, 2.54, 0), 0.74, 0.10, 0.74, kCol, 0.8, rotY);
  rediron.addBox(...toW(0, 2.61, 0), 0.52, 0.06, 0.52, kCol, 0.8, rotY);
}

// Leaning Fluted Victorian Cast-Iron Streetlamp with Hexagonal Lantern Cage!
function addVictorianLamp(iron, emissive, x, z, tiltX = 0.06, tiltZ = 0.08, lit = false) {
  const lampCol = [0.020, 0.022, 0.025];
  const baseH = 0.95;
  iron.addCylinder(x, 0, z, 0.16, 0.10, baseH, 8, lampCol, 0.8, true);
  iron.addCylinder(x, baseH, z, 0.13, 0.08, 0.18, 8, lampCol, 0.8, true);
  const top = [x + tiltX * 3.8, 4.35, z + tiltZ * 3.8];
  iron.addTube([x, baseH, z], top, 0.055, 8, lampCol);
  // Iconic Victorian ladder rest cross-bar
  const crossY = 3.58;
  const cx = x + tiltX * 2.95, cz = z + tiltZ * 2.95;
  iron.addTube([cx - 0.36, crossY, cz], [cx + 0.36, crossY, cz], 0.022, 6, lampCol);
  // Sculpted hexagonal lantern cage + finial spire!
  iron.addCylinder(top[0], top[1] - 0.06, top[2], 0.10, 0.18, 0.10, 6, lampCol, 0.8, true);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    iron.addTube(
      [top[0] + Math.cos(a) * 0.17, top[1] + 0.04, top[2] + Math.sin(a) * 0.17],
      [top[0] + Math.cos(a) * 0.24, top[1] + 0.44, top[2] + Math.sin(a) * 0.24],
      0.012, 4, lampCol
    );
  }
  iron.addCylinder(top[0], top[1] + 0.44, top[2], 0.26, 0.04, 0.24, 6, lampCol, 0.8, true);
  if (lit) {
    emissive.addFacetedSphere(top[0], top[1] + 0.22, top[2], 0.08, 6, 8, [9.5, 5.2, 1.8]);
  }
  return top;
}

// Sagging Catenary Downed Telegraph Cable between two 3D anchor points!
function addSaggingCable(iron, p0, p1, sag = 0.65, segs = 10) {
  const col = [0.015, 0.016, 0.018];
  let prev = p0;
  for (let i = 1; i <= segs; i++) {
    const t = i / segs;
    const drop = Math.sin(t * Math.PI) * sag;
    const cur = [lerp(p0[0], p1[0], t), lerp(p0[1], p1[1], t) - drop, lerp(p0[2], p1[2], t)];
    iron.addTube(prev, cur, 0.012, 4, col);
    prev = cur;
  }
}

export function buildLondonWorldData(atlasRes = 640) {
  const cobbles = new ArchMeshBuilder(true);
  const brick = new ArchMeshBuilder(true);
  const limestone = new ArchMeshBuilder(true);   // Soot-blackened Gothic Portland limestone for St. Jude's & trims!
  const wallpaper = new ArchMeshBuilder(true);   // Torn scorched 1930s British floral wallpaper inside bombed rooms!
  const rubble = new ArchMeshBuilder(true);
  const sandbag = new ArchMeshBuilder(true);
  const timber = new ArchMeshBuilder(false);     // Charred rafters, broken pews, window mullions, handcart
  const rediron = new ArchMeshBuilder(false);    // K6 phone box, streetlamps, iron railings, corrugated Anderson shelter
  const emissive = new ArchMeshBuilder(false);   // Smoldering coal embers & K6 header
  const signs = new ArchMeshBuilder(false);      // Authentic 1940 British enamel & Victorian shopfront signs!
  const skyline = new ArchMeshBuilder(false);    // 360-deg smoky St. Paul's Blitz dawn skyline panorama!

  const boxColliders = [];
  const cylColliders = [];
  const rubbleHills = [];
  const addBoxCol = (cx, cz, sx, sz, minY = 0, maxY = 16) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const WATER_Y = 0.018;
  const rngLon = mulberry32(1940);
  const darkOak = [0.022, 0.017, 0.013];
  const ironDark = [0.020, 0.022, 0.026];

  // =========================================================================
  // 1. 360-DEG SMOKY 1940 BLITZ LONDON SKYLINE PANORAMA (St. Paul's & Bombed Terraces!)
  // Placed at R = 52m so St. Paul's dome rises right behind St. Jude's Gothic arches — ZERO horizon void!
  // =========================================================================
  {
    const R = 52.0;
    const segs = 36;
    const botY = -2.5;
    const topY = 26.0;
    // Align u = 0.5 (St. Paul's Cathedral dome!) straight North (-Z, angle = -PI/2)
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const a0 = -Math.PI * 0.5 + (t0 - 0.5) * Math.PI * 2;
      const a1 = -Math.PI * 0.5 + (t1 - 0.5) * Math.PI * 2;
      const p0 = [Math.cos(a0) * R, botY, Math.sin(a0) * R];
      const p1 = [Math.cos(a1) * R, botY, Math.sin(a1) * R];
      const p2 = [Math.cos(a1) * R, topY, Math.sin(a1) * R];
      const p3 = [Math.cos(a0) * R, topY, Math.sin(a0) * R];
      // Repeat panorama cleanly 2x around full 360° while centering St. Paul's directly North (-Z)!
      const u0 = t0 * 2.0 - 0.5;
      const u1 = t1 * 2.0 - 0.5;
      skyline.addQuadUV(p0, p1, p2, p3, u0, 0.0, u1, 1.0, [0.95, 0.88, 0.80]);
    }
  }

  // =========================================================================
  // 2. RAIN-SLICKED GRANITE COBBLESTONE STREET & PORTLAND STONE PAVEMENTS
  // =========================================================================
  cobbles.addBox(0, -0.15, 4.0, 38.0, 0.30, 60.0, [0.78, 0.78, 0.82], 0.44);
  // Raised East & West Victorian York-stone pavements with granite curbstones!
  limestone.addBox(-11.5, 0.07, 4.0, 11.4, 0.14, 54.0, [0.62, 0.60, 0.58], 0.44);
  limestone.addBox(11.5, 0.07, 4.0, 11.4, 0.14, 54.0, [0.62, 0.60, 0.58], 0.44);
  // Distinct weathered curbstone edge strips
  limestone.addBox(-5.82, 0.08, 4.0, 0.26, 0.16, 52.0, [0.54, 0.52, 0.50], 0.7);
  limestone.addBox(5.82, 0.08, 4.0, 0.26, 0.16, 52.0, [0.54, 0.52, 0.50], 0.7);

  // =========================================================================
  // 3. ST. JUDE'S VICTORIAN GOTHIC PORTLAND LIMESTONE CHURCH RUIN (North, z = -15..-26)
  // =========================================================================
  // Grand North Apse Wall at z = -24.5 with THREE soaring pointed lancet arches & stepped stone buttresses!
  limestone.addArchWall(-4.6, 0, -24.5, 4.6, 13.0, 1.05, 2.7, 1.6, 6.2, 0, [0.76, 0.73, 0.68], 0.34, true, 14);
  limestone.addArchWall(0.0, 0, -24.5, 5.2, 14.6, 1.05, 3.2, 1.8, 7.6, 0, [0.78, 0.75, 0.70], 0.34, true, 14);
  limestone.addArchWall(4.6, 0, -24.5, 4.6, 13.0, 1.05, 2.7, 1.6, 6.2, 0, [0.76, 0.73, 0.68], 0.34, true, 14);

  // Stepped Gothic stone buttresses flanking the lancets (adds monumental depth & sharp shadows!)
  for (const bx of [-7.4, -2.55, 2.55, 7.4]) {
    limestone.addBox(bx, 2.8, -24.4, 0.95, 5.6, 1.85, [0.68, 0.65, 0.60], 0.38);
    limestone.addBox(bx, 7.4, -24.45, 0.78, 4.6, 1.55, [0.68, 0.65, 0.60], 0.38);
    if (Math.abs(bx) > 5.0) {
      limestone.addBox(bx, 11.2, -24.5, 1.25, 3.4, 1.35, [0.64, 0.61, 0.57], 0.38);
    }
  }
  // Broken Gothic limestone window tracery mullions inside the three pointed lancet windows!
  timber.addWindowMullionGrid(-4.6, 1.5, -24.5, 2.45, 5.2, 0.055, 2, 4, 0, [0.16, 0.15, 0.14], 701);
  timber.addWindowMullionGrid(0.0, 1.7, -24.5, 2.95, 6.4, 0.06, 3, 5, 0, [0.16, 0.15, 0.14], 702);
  timber.addWindowMullionGrid(4.6, 1.5, -24.5, 2.45, 5.2, 0.055, 2, 4, 0, [0.16, 0.15, 0.14], 703);
  addBoxCol(0, -24.5, 16.5, 1.6, 0, 15);

  // West & East ruined church limestone nave arcades (pierced with pointed arches + molded piers!)
  for (const side of [-1, 1]) {
    const wx = side * 7.6;
    limestone.addArchWall(wx, 0, -21.2, 5.6, 10.4, 0.95, 3.2, 1.5, 4.8, Math.PI * 0.5, [0.72, 0.69, 0.65], 0.36, true, 12);
    limestone.addArchWall(wx, 0, -15.8, 5.4, 8.4, 0.95, 3.0, 1.4, 4.0, Math.PI * 0.5, [0.68, 0.65, 0.62], 0.36, true, 12);
    limestone.addMoldedColumn(wx - side * 0.35, 0, -18.5, 0.36, 7.6, [0.66, 0.63, 0.59], [0.58, 0.55, 0.52], 8);
    addBoxCol(wx, -18.5, 1.3, 11.5, 0, 12);
  }
  // Collapsed dark charred oak church hammerbeam roof trusses + splintered rafters!
  timber.addTube([-7.4, 8.8, -21.0], [1.4, 1.1, -22.2], 0.16, 6, darkOak);
  timber.addTube([7.4, 7.4, -16.8], [0.6, 0.22, -18.4], 0.15, 6, darkOak);
  timber.addTube([-7.2, 7.6, -15.5], [-2.2, 9.0, -15.5], 0.14, 6, darkOak);
  timber.addTube([7.2, 8.4, -20.5], [3.6, 9.6, -21.2], 0.13, 6, darkOak);

  // Stepped Gothic limestone altar + fallen wooden church pews askew inside the nave!
  limestone.addBox(0, 0.16, -22.3, 4.6, 0.32, 2.2, [0.62, 0.59, 0.54], 0.5);
  limestone.addBox(0, 0.64, -22.5, 3.2, 0.84, 1.15, [0.70, 0.67, 0.62], 0.5);
  addBoxCol(0, -22.4, 3.6, 1.6, 0, 2.0);

  // Overturned & intact charred oak church pews inside St. Jude's nave
  for (const [px, pz, rot, tipped] of [[-3.6, -19.2, 0.12, false], [-3.8, -16.8, -0.25, true], [3.8, -19.8, -0.18, false]]) {
    const pCol = [0.055, 0.036, 0.022];
    if (tipped) {
      timber.addBox(px, 0.28, pz, 2.6, 0.10, 0.45, pCol, 0.8, rot, 1.1, 0.1);
      timber.addBox(px, 0.54, pz + 0.2, 2.6, 0.48, 0.08, pCol, 0.8, rot, 1.1, 0.1);
    } else {
      timber.addBox(px, 0.44, pz, 2.7, 0.08, 0.44, pCol, 0.8, rot);
      timber.addBox(px, 0.78, pz + 0.18, 2.7, 0.58, 0.08, pCol, 0.8, rot);
      timber.addBox(px - 1.25, 0.44, pz, 0.10, 0.88, 0.48, pCol, 0.8, rot);
      timber.addBox(px + 1.25, 0.44, pz, 0.10, 0.88, 0.48, pCol, 0.8, rot);
    }
  }

  // =========================================================================
  // 4. BOMBED-OUT VICTORIAN BRICK ROWHOUSES, BROKEN SASH WINDOWS & TORN WALLPAPER!
  // =========================================================================
  const baySpecs = [
    [-9.5, 8.2, 3, 2, true],
    [-1.0, 8.4, 2, 3, false],
    [7.6,  8.4, 3, 3, true],
    [16.4, 8.8, 3, 2, false],
  ];

  // Helper for authentic 1940s 2x2 enamel & shopfront signage!
  const lonSignQuads = [
    [0.02, 0.52, 0.48, 0.98], // 0: A.R.P. AIR RAID SHELTER ->
    [0.52, 0.52, 0.98, 0.98], // 1: H. CLARKE & SONS - CHEMIST
    [0.02, 0.02, 0.48, 0.48], // 2: ALDWYCH TEA ROOMS - EST. 1898
    [0.52, 0.02, 0.98, 0.48], // 3: DANGER - UNEXPLODED BOMB
  ];
  const addLonSign = (cx, cy, cz, w, h, rotY, qIdx) => {
    const [u0, v0, u1, v1] = lonSignQuads[qIdx];
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const hw = w * 0.5, hh = h * 0.5;
    const p = (lx, ly, lz) => [cx + lx * cY + lz * sY, cy + ly, cz - lx * sY + lz * cY];
    signs.addQuadUV(p(-hw, -hh, 0), p(hw, -hh, 0), p(hw, hh, 0), p(-hw, hh, 0), u0, v0, u1, v1, [0.92, 0.90, 0.86]);
  };

  for (const side of [-1, 1]) {
    const fx = side * 9.4;
    const backX = side * 16.5;
    const faceRot = side === -1 ? Math.PI * 0.5 : -Math.PI * 0.5;

    for (let bi = 0; bi < baySpecs.length; bi++) {
      const [bz, bw, stA, stB, hasGap] = baySpecs[bi];
      const maxH = Math.max(stA, stB) * 3.45;
      const baseWallCol = [0.78 - bi * 0.03, 0.72 - bi * 0.03, 0.68 - bi * 0.02];

      // Party divider walls & blown-out interior rooms lined with TORN 1930s FLORAL WALLPAPER!
      brick.addBox(side * 13.0, maxH * 0.44, bz - bw * 0.5, 7.2, maxH * 0.88, 0.52, [0.68, 0.62, 0.58], 0.42);
      brick.addBox(side * 13.0, maxH * 0.40, bz + bw * 0.5, 7.2, maxH * 0.80, 0.52, [0.66, 0.60, 0.56], 0.42);
      brick.addBox(backX, maxH * 0.36, bz, 0.65, maxH * 0.72, bw, [0.64, 0.58, 0.54], 0.42);

      // Torn scorched Victorian wallpaper on interior walls visible through blasted bays & broken windows!
      wallpaper.addBox(backX - side * 0.36, 4.8, bz, 0.08, 4.6, bw - 0.6, [0.82, 0.78, 0.74], 0.42);
      wallpaper.addBox(side * 12.6, 5.2, bz - bw * 0.5 + 0.30, 6.2, 3.2, 0.08, [0.80, 0.76, 0.72], 0.42);

      // Tall Victorian Brick Chimney Stacks & Terracotta Chimney Pots rising above rooflines!
      const chY = maxH * 0.86;
      brick.addBox(side * 12.6, chY + 1.1, bz - bw * 0.48, 1.15, 2.2, 0.82, [0.66, 0.58, 0.54], 0.5);
      limestone.addBox(side * 12.6, chY + 2.25, bz - bw * 0.48, 1.28, 0.16, 0.95, [0.62, 0.59, 0.55], 0.6);
      for (const po of [-0.30, 0.0, 0.30]) {
        brick.addCylinder(side * 12.6 + po, chY + 2.33, bz - bw * 0.48, 0.11, 0.09, 0.52, 8, [0.46, 0.22, 0.14], 0.9, true);
      }

      // Cast-iron Victorian vertical rainwater drainpipe & hopper head along bay joints!
      const pipeX = fx - side * 0.40;
      rediron.addTube([pipeX, 0.15, bz - bw * 0.48], [pipeX, maxH * 0.72, bz - bw * 0.48], 0.052, 6, ironDark);
      rediron.addBox(pipeX, maxH * 0.72, bz - bw * 0.48, 0.22, 0.24, 0.24, ironDark);

      const isEmberHouse = (side === 1 && bi === 0);
      const isCollapsedCorner = (side === -1 && bi === 1);

      if (isEmberHouse || isCollapsedCorner) {
        brick.addBox(fx, 3.6, bz - bw * 0.38, 0.75, 7.2, 2.1, baseWallCol, 0.42);
        brick.addBox(fx, 2.4, bz + bw * 0.38, 0.75, 4.8, 2.0, baseWallCol, 0.42);
        // Exposed upstairs torn wallpaper & dangling charred floor joists + iron bedframe silhouette!
        wallpaper.addBox(side * 12.8, 4.9, bz + bw * 0.5 - 0.30, 5.8, 3.0, 0.08, [0.80, 0.76, 0.72], 0.42);
        for (let j = 0; j < 7; j++) {
          const jz = bz - 2.8 + j * 0.95;
          const jLen = 2.6 + rngLon() * 3.2;
          timber.addTube([fx, 3.55, jz], [fx + side * jLen, 3.55 - rngLon() * 1.1, jz + (rngLon() - 0.5) * 0.5], 0.10, 6, darkOak);
          if (j % 2 === 0) {
            timber.addTube([fx + side * 0.4, 6.4, jz], [fx + side * 4.8, 4.8 + rngLon() * 1.4, jz], 0.11, 6, darkOak);
          }
        }
        // Rusted iron Victorian bed headboard tilted on exposed 2nd floor ledge!
        if (isCollapsedCorner) {
          rediron.addBox(fx + side * 1.8, 4.25, bz + 1.2, 1.35, 1.10, 0.06, ironDark, 1.0, 0.3, 0.18, 0.14);
        }
        addBoxCol(fx + side * 2.2, bz, 4.5, bw, 0, 12);
      } else {
        // Multi-story Victorian brick facade with arched shopfronts, stone cornices & BROKEN GEORGIAN SASH MULLIONS!
        brick.addArchWall(fx, 0.0, bz - bw * 0.24, bw * 0.48, 3.6, 0.74, 2.2, 2.1, 0.85, Math.PI * 0.5, baseWallCol, 0.42, false, 10);
        brick.addArchWall(fx, 0.0, bz + bw * 0.24, bw * 0.48, 3.6, 0.74, 2.2, 2.1, 0.85, Math.PI * 0.5, baseWallCol, 0.42, false, 10);
        // Protruding Portland limestone string-course cornice & window sills!
        limestone.addBox(fx - side * 0.10, 3.62, bz, 0.94, 0.28, bw + 0.12, [0.70, 0.67, 0.62], 0.55);

        brick.addArchWall(fx, 3.7, bz - bw * 0.24, bw * 0.48, 3.4, 0.70, 1.55, 1.9, 0.65, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        brick.addArchWall(fx, 3.7, bz + bw * 0.24, bw * 0.48, 3.4, 0.70, 1.55, 1.9, 0.65, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        limestone.addBox(fx - side * 0.10, 7.12, bz, 0.92, 0.24, bw + 0.10, [0.66, 0.63, 0.58], 0.55);

        // Shattered Georgian sash wooden/iron muntin grids inside EVERY 2nd-floor & ground window!
        timber.addWindowMullionGrid(fx, 3.85, bz - bw * 0.24, 1.48, 2.35, 0.036, 3, 4, faceRot, darkOak, 800 + bi * 17 + (side > 0 ? 50 : 0));
        timber.addWindowMullionGrid(fx, 3.85, bz + bw * 0.24, 1.48, 2.35, 0.036, 3, 4, faceRot, darkOak, 811 + bi * 19 + (side > 0 ? 50 : 0));
        timber.addWindowMullionGrid(fx, 0.2, bz - bw * 0.24, 2.12, 2.55, 0.040, 3, 4, faceRot, darkOak, 823 + bi * 23);

        // Third story jagged parapet + broken rafters silhouetted against golden dawn sky!
        if (stA >= 3) {
          brick.addArchWall(fx, 7.2, bz - bw * 0.24, bw * 0.48, 3.2, 0.64, 1.45, 1.7, 0.6, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
          timber.addWindowMullionGrid(fx, 7.35, bz - bw * 0.24, 1.38, 2.1, 0.032, 2, 3, faceRot, darkOak, 850 + bi * 11);
        }
        if (stB >= 3 && !hasGap) {
          brick.addArchWall(fx, 7.2, bz + bw * 0.24, bw * 0.48, 2.8, 0.64, 1.45, 1.5, 0.55, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        }
        for (let r = 0; r < 5; r++) {
          const rz = bz - bw * 0.38 + r * (bw * 0.19);
          const ry = 7.3 + (r % 2 === 0 ? 2.6 : 1.1);
          timber.addTube([fx, ry, rz], [fx + side * 4.5, ry + 1.8 - rngLon() * 1.2, rz + (rngLon() - 0.5) * 0.4], 0.09, 6, darkOak);
        }

        // Authentic Vintage 1940 London Shopfront Fascia Signs mounted prominently on sunlit stone cornice!
        if (side === -1 && bi === 2) {
          addLonSign(fx + 0.56, 3.55, bz, 3.8, 1.05, faceRot, 1); // H. CLARKE & SONS - CHEMIST
        } else if (side === 1 && bi === 2) {
          addLonSign(fx - 0.56, 3.55, bz, 3.6, 1.05, faceRot, 2); // ALDWYCH TEA ROOMS - EST. 1898
        } else if (side === -1 && bi === 3) {
          addLonSign(fx + 0.52, 2.95, bz - 1.5, 1.35, 1.25, faceRot, 0); // A.R.P. AIR RAID SHELTER ->
        }

        // Wrought-iron Victorian spearhead railings along pavement frontages!
        const railX = fx - side * 1.05;
        rediron.addTube([railX, 0.16, bz - bw * 0.44], [railX, 0.16, bz + bw * 0.44], 0.022, 6, ironDark);
        rediron.addTube([railX, 1.04, bz - bw * 0.44], [railX, 1.04, bz + bw * 0.44], 0.024, 6, ironDark);
        for (let rz = bz - bw * 0.42; rz <= bz + bw * 0.42; rz += 0.28) {
          const bent = ((Math.round(rz * 3) + bi) % 11 === 0) ? 0.14 : 0.0;
          rediron.addTube([railX, 0.14, rz], [railX + bent, 1.12, rz], 0.012, 4, ironDark);
        }

        addBoxCol(fx, bz, 1.3, bw, 0, 14);
      }
    }
  }

  // South distant bombed barricade closing the avenue softly at z = +26
  rubble.addRubbleMound(0, 0, 26.2, 9.5, 4.2, 2.3, 1941, [0.80, 0.75, 0.72], 0.5);
  brick.addArchWall(-6.5, 0, 26.5, 9.0, 9.2, 0.9, 3.0, 2.5, 1.2, 0, [0.70, 0.64, 0.60], 0.4);
  brick.addArchWall(6.5, 0, 26.5, 9.0, 8.0, 0.9, 3.0, 2.2, 1.1, 0, [0.68, 0.62, 0.58], 0.4);

  // =========================================================================
  // 5. WALKABLE BRICK RUBBLE EMBANKMENTS & SCATTERED FALLEN MASONRY / SLATES
  // =========================================================================
  const mounds = [
    { cx: -6.8, cz: -1.8, rx: 4.4, rz: 4.6, h: 1.65, seed: 101, walkable: true },
    { cx: 6.9, cz: -8.6, rx: 3.4, rz: 3.6, h: 1.25, seed: 202, walkable: true },
    { cx: -5.8, cz: -13.2, rx: 3.2, rz: 3.0, h: 1.15, seed: 303, walkable: true },
    { cx: 5.8, cz: 4.4, rx: 2.9, rz: 3.2, h: 1.05, seed: 404, walkable: true },
    { cx: -6.4, cz: 13.8, rx: 3.2, rz: 2.8, h: 0.95, seed: 505, walkable: true },
  ];
  for (const m of mounds) {
    rubble.addRubbleMound(m.cx, 0, m.cz, m.rx, m.rz, m.h, m.seed, [0.86, 0.82, 0.78], 0.54);
    rubbleHills.push(m);
  }
  // Scattered broken bricks, shattered dark Welsh roof slates & fallen charred timber splinters!
  for (let i = 0; i < 58; i++) {
    const sx = (rngLon() < 0.5 ? -1 : 1) * (3.2 + rngLon() * 4.8);
    const sz = -20 + rngLon() * 40;
    if (i % 3 === 0) {
      // Flat broken dark Welsh slate tile
      timber.addBox(sx, 0.025, sz, 0.34 + rngLon() * 0.25, 0.03, 0.24 + rngLon() * 0.22, [0.055, 0.06, 0.072], 1.0, rngLon() * 3.14);
    } else {
      const bh = 0.10 + rngLon() * 0.22;
      rubble.addBox(sx, bh * 0.5, sz, 0.24 + rngLon() * 0.34, bh, 0.20 + rngLon() * 0.30, [0.78, 0.73, 0.68], 0.9, rngLon() * 3.14);
    }
  }

  // =========================================================================
  // 6. SANDBAG A.R.P. BUNKERS, CORRUGATED ANDERSON SHELTER, K6 KIOSK & STREET CLUTTER!
  // =========================================================================
  const addSandbagWall = (cx, cz, len, height, rotY = 0) => {
    sandbag.addBox(cx, height * 0.5 + 0.14, cz, len, height, 0.82, [0.84, 0.78, 0.66], 0.95, rotY);
    sandbag.addBox(cx, height + 0.26, cz, len * 0.88, 0.24, 0.62, [0.80, 0.74, 0.62], 0.95, rotY);
    if (Math.abs(rotY) > 0.7) addBoxCol(cx, cz, 0.95, len, 0, height + 0.6);
    else addBoxCol(cx, cz, len, 0.95, 0, height + 0.6);
  };
  addSandbagWall(-6.5, 8.6, 3.8, 1.15, Math.PI * 0.5);
  addSandbagWall(6.8, -4.6, 3.6, 1.15, Math.PI * 0.5);
  addSandbagWall(6.5, 11.4, 3.4, 1.05, Math.PI * 0.5);
  addSandbagWall(-4.2, -20.5, 2.6, 0.95, 0.18);

  // Corrugated Galvanized Steel Anderson Shelter Roof Panel propped beside East sandbag bunker!
  rediron.addCorrugatedSheet(7.4, 0.82, 11.4, 2.2, 1.65, 10, 0.035, [0.16, 0.17, 0.18], Math.PI * 0.5, 0.38, 0.0);
  // A.R.P. Air Raid Shelter enamel sign mounted prominently right above West sandbag bunker!
  addLonSign(-6.05, 1.62, 8.6, 0.82, 0.82, Math.PI * 0.5, 0);

  // Sculpted Intact Iconic Red K6 Telephone Box on West Pavement (x = -5.6, z = 5.2)!
  addK6PhoneBox(rediron, limestone, timber, emissive, -5.6, 0.14, 5.2, Math.PI * 0.44);
  addBoxCol(-5.6, 5.2, 1.18, 1.18, 0, 2.8);

  // Leaning Victorian Fluted Cast-Iron Streetlamps + Downed Sagging Telegraph Cables!
  const l1 = addVictorianLamp(rediron, emissive, -5.6, 13.8, 0.06, -0.05, false);
  const l2 = addVictorianLamp(rediron, emissive, 5.6, 15.2, -0.10, 0.06, true);
  const l3 = addVictorianLamp(rediron, emissive, 5.6, 1.6, 0.07, 0.04, false);
  const l4 = addVictorianLamp(rediron, emissive, -5.6, -7.8, 0.14, -0.08, false);
  const l5 = addVictorianLamp(rediron, emissive, 5.6, -13.4, -0.08, 0.09, false);
  for (const [lx, lz] of [[-5.6, 13.8], [5.6, 15.2], [5.6, 1.6], [-5.6, -7.8], [5.6, -13.4]]) {
    cylColliders.push({ x: lx, z: lz, r: 0.28, minY: 0, maxY: 4.5 });
  }
  // Dramatic sagging downed telegraph cables swooping across Aldwych Street!
  addSaggingCable(rediron, [l1[0], l1[1] - 0.1, l1[2]], [l2[0], l2[1] - 0.1, l2[2]], 1.35, 12);
  addSaggingCable(rediron, [-8.9, 6.8, 7.6], [8.9, 6.4, 3.2], 1.65, 14);
  addSaggingCable(rediron, [l3[0], l3[1] - 0.1, l3[2]], [l4[0], l4[1] - 0.1, l4[2]], 1.95, 14);
  // One snapped telegraph cable dangling all the way down onto the cobblestone street!
  addSaggingCable(rediron, [8.9, 5.2, -4.5], [4.2, 0.04, -3.2], 0.95, 10);

  // Cast-iron Victorian street bollards along the curbs
  for (const [bx, bz] of [[-5.5, 9.5], [-5.5, 2.2], [5.5, 8.2], [5.5, -6.2]]) {
    rediron.addCylinder(bx, 0.14, bz, 0.11, 0.085, 0.92, 8, ironDark, 0.8, true);
    rediron.addFacetedSphere(bx, 1.09, bz, 0.095, 6, 8, ironDark);
  }

  // Timber WWII Street Barricade Sawhorse with authentic 'DANGER - UNEXPLODED BOMB' enamel sign!
  timber.addBox(-2.2, 0.72, 13.0, 2.5, 0.14, 0.08, [0.16, 0.11, 0.06], 0.8, 0.24);
  timber.addBox(-2.2, 0.44, 13.0, 2.4, 0.12, 0.08, [0.14, 0.095, 0.055], 0.8, 0.24);
  timber.addTube([-3.1, 0.0, 12.7], [-2.9, 0.92, 13.2], 0.05, 6, darkOak);
  timber.addTube([-1.3, 0.0, 12.8], [-1.5, 0.92, 13.3], 0.05, 6, darkOak);
  addLonSign(-2.15, 0.62, 13.08, 0.84, 0.84, 0.24, 3); // DANGER - UNEXPLODED BOMB
  addBoxCol(-2.2, 13.0, 2.5, 0.65, 0, 1.2);

  // Overturned Victorian Wooden Street Handcart & Spilled Wooden Crates on East curb!
  {
    const hx = 4.4, hz = 6.8;
    const cartWood = [0.12, 0.08, 0.045];
    timber.addBox(hx, 0.36, hz, 1.45, 0.10, 0.88, cartWood, 0.8, -0.55, 0.42, 0.15);
    timber.addBox(hx + 0.1, 0.56, hz + 0.32, 1.45, 0.34, 0.06, cartWood, 0.8, -0.55, 0.42, 0.15);
    timber.addTube([hx - 0.5, 0.22, hz - 0.3], [hx - 1.5, 0.08, hz - 0.9], 0.04, 6, cartWood);
    timber.addTube([hx - 0.3, 0.28, hz + 0.2], [hx - 1.3, 0.12, hz - 0.4], 0.04, 6, cartWood);
    // Wooden spoked wheel leaning against cart
    rediron.addCylinder(hx + 0.62, 0.36, hz - 0.28, 0.38, 0.38, 0.06, 12, ironDark, 1.0, true);
    // Spilled smashed wooden crates beside it
    timber.addBox(hx - 0.9, 0.22, hz + 0.85, 0.52, 0.44, 0.46, [0.18, 0.12, 0.065], 0.9, 0.4);
    timber.addBox(hx - 0.3, 0.16, hz + 1.18, 0.44, 0.32, 0.38, [0.15, 0.10, 0.055], 0.9, -0.7);
    addBoxCol(hx, hz, 1.7, 1.4, 0, 1.2);
  }

  // Coiled Canvas Fire-Brigade Hose snaking across the wet cobbles toward the glowing ember hearth!
  {
    const hoseCol = [0.24, 0.20, 0.14];
    const hPts = [
      [5.3, 0.05, -2.5], [4.1, 0.04, -3.6], [3.6, 0.04, -5.2], [4.4, 0.04, -6.5], [5.8, 0.05, -7.2],
    ];
    for (let i = 0; i < hPts.length - 1; i++) {
      timber.addTube(hPts[i], hPts[i + 1], 0.048, 6, hoseCol);
    }
    // Brass fire-hose nozzle resting on cobbles
    rediron.addTube([5.8, 0.05, -7.2], [6.2, 0.07, -7.4], 0.036, 6, [0.55, 0.38, 0.12]);
  }

  // =========================================================================
  // 7. ORGANIC SMOLDERING RUBBLE COAL HEARTH (Blown-out East rowhouse bay, x=7.4, z=-7.4)
  // Real dark ash pit + 16 jagged glowing orange-red coals under crossed charred beams (NO flat bright box!)
  // =========================================================================
  const hx = 6.75, hz = -6.75;
  rubble.addRubbleMound(hx, 0.0, hz, 1.55, 1.55, 0.46, 777, [0.22, 0.18, 0.15], 0.8);
  // 18 jagged irregular glowing orange-red coal chunks nestled atop the dark ash rubble pit!
  for (let c = 0; c < 18; c++) {
    const a = (c / 18) * Math.PI * 2 + rngLon() * 0.4;
    const rad = 0.12 + rngLon() * 0.68;
    const cx = hx + Math.cos(a) * rad;
    const cz = hz + Math.sin(a) * rad;
    const cy = 0.28 + (1.0 - rad) * 0.24;
    const hot = 0.72 + rngLon() * 0.75;
    emissive.addBox(cx, cy, cz, 0.18 + rngLon() * 0.16, 0.10 + rngLon() * 0.08, 0.16 + rngLon() * 0.16, [9.2 * hot, 1.45 * hot, 0.16 * hot], 1.0, rngLon() * 3.14, rngLon() * 0.6, rngLon() * 0.6);
  }
  // Crossed dark charred timber rafters smoldering over the glowing coal pit!
  timber.addTube([hx - 1.35, 0.22, hz - 0.65], [hx + 1.25, 0.84, hz + 0.55], 0.11, 6, darkOak);
  timber.addTube([hx + 1.10, 0.26, hz - 0.85], [hx - 1.15, 0.88, hz + 0.85], 0.10, 6, darkOak);
  timber.addTube([hx - 0.75, 0.28, hz + 0.95], [hx + 0.85, 0.68, hz - 0.75], 0.09, 6, darkOak);

  // =========================================================================
  // 8. RAINWATER COBBLESTONE MIRROR PUDDLES, NAVIGATION & UV2 PACKING
  // =========================================================================
  const waterGeo = buildLondonPuddles(WATER_Y);
  const bounds = { minX: -10.5, maxX: 10.5, minZ: -23.4, maxZ: 23.0 };

  function getGroundInfo(x, z) {
    let y = 0.0;
    let surface = 'stone';
    if (Math.abs(x) > 5.8 && z > -15.5) y = 0.14;
    for (const m of rubbleHills) {
      const dx = (x - m.cx) / m.rx;
      const dz = (z - m.cz) / m.rz;
      const r2 = dx * dx + dz * dz;
      if (r2 < 1.0) {
        const mh = m.h * Math.pow(1.0 - r2, 1.35);
        if (mh > y) { y = mh; surface = 'gravel'; }
      }
    }
    if (y < 0.05) {
      const inPuddle =
        Math.hypot((x - 0.6) / 3.4, (z - 7.8) / 4.8) < 1.0 ||
        Math.hypot((x + 1.2) / 3.2, (z + 4.8) / 4.4) < 1.0 ||
        Math.hypot((x - 0.4) / 2.6, (z + 15.8) / 3.2) < 1.0;
      if (inPuddle) surface = 'water';
    }
    return { y, surface };
  }

  function floorGridFn(x, z) {
    const g = getGroundInfo(x, z);
    return { y: g.y, nx: 0, ny: 1, nz: 0 };
  }

  const meshes = [
    { key: 'cobbles', arrays: cobbles.toArrays(), material: 'cobbles', bakeAlbedo: [0.14, 0.14, 0.16], castShadow: true, isFloor: true },
    { key: 'brick', arrays: brick.toArrays(), material: 'brick', bakeAlbedo: [0.22, 0.12, 0.09], castShadow: true },
    { key: 'limestone', arrays: limestone.toArrays(), material: 'limestone', bakeAlbedo: [0.28, 0.26, 0.23], castShadow: true },
    { key: 'wallpaper', arrays: wallpaper.toArrays(), material: 'wallpaper', bakeAlbedo: [0.30, 0.26, 0.22], castShadow: false },
    { key: 'rubble', arrays: rubble.toArrays(), material: 'rubble', bakeAlbedo: [0.24, 0.19, 0.16], castShadow: true, isFloor: true },
    { key: 'sandbag', arrays: sandbag.toArrays(), material: 'sandbag', bakeAlbedo: [0.30, 0.25, 0.18], castShadow: true },
    { key: 'timber', arrays: timber.toArrays(), material: 'timber', bakeAlbedo: [0.03, 0.025, 0.02], castShadow: true, lightmap: false },
    { key: 'rediron', arrays: rediron.toArrays(), material: 'rediron', bakeAlbedo: [0.22, 0.06, 0.05], castShadow: true, lightmap: false },
    { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [12.0, 2.2, 0.3], emissive: true, castShadow: false, lightmap: false },
    { key: 'signs', arrays: signs.toArrays(), decal: true, decalTex: 'signs', decalTransparent: false, roughness: 0.32, lightmap: false },
    { key: 'skyline', arrays: skyline.toArrays(), skyline: true, skylineTex: 'skyline', gain: 1.18, lightmap: false },
  ];

  const lmStats = packWorldLightmapUVs(meshes, atlasRes);

  return {
    id: 'london',
    worldSize: 64.0,
    waterY: WATER_Y,
    waterGeo,
    vistas: LONDON_VISTAS,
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
      sunDir: [0.10, 0.24, -0.965],
      sunColor: [24.0, 11.4, 4.2],
      skyZenith: [0.14, 0.22, 0.38],
      skyHorizon: [1.12, 0.56, 0.24],
      skyMie: [1.15, 0.56, 0.20],
      skyScale: 0.85,
      probeMin: [-14.0, 0.3, -25.0],
      probeMax: [14.0, 13.5, 25.0],
      probeDims: [24, 10, 28],
      previewCam: [0.4, 1.65, 19.5],
      previewLook: [-0.4, 3.6, -16.0],
      floorClearance: 0.06,
      sppFloor: 48,
      sppProbe: 64,
      envFlags: 1,
    },
    skyConfig: {
      sunDir: [0.10, 0.24, -0.965],
      sunColor: [18.0, 8.4, 3.0],
      skyZenith: [0.09, 0.15, 0.28],
      skyHorizon: [1.08, 0.48, 0.20],
      skyMie: [1.05, 0.46, 0.16],
      sunDiscColor: [16.0, 7.8, 2.8],
      skyScale: 0.86,
      fogCool: [0.020, 0.028, 0.044], // Deep damp London morning slate shadows (NO beige washout!)
      fogWarm: [0.44, 0.20, 0.08],
      fogDensity: 0.0022,
      shadowExtent: 28.0,
      shadowFocusDist: 12.0,
      volumetricColor: [1.18, 0.58, 0.22],
      volumetricIntensity: 0.30,
      ssaoStrength: 0.94,
      contrastBoost: 0.92,
      exposureBase: 0.86,
    },
    floorGridFn,
  };
}

function buildLondonPuddles(y) {
  const puddleDefs = [
    { cx: 0.6, cz: 7.8, rx: 3.4, rz: 4.8, seed: 1.1 },
    { cx: -1.2, cz: -4.8, rx: 3.2, rz: 4.4, seed: 2.7 },
    { cx: 0.4, cz: -15.8, rx: 2.6, rz: 3.2, seed: 4.3 },
    { cx: -0.6, cz: 15.2, rx: 2.5, rz: 2.8, seed: 5.9 },
  ];
  const positions = [];
  const depths = [];
  const flows = [];
  const indices = [];

  for (const pd of puddleDefs) {
    const base = positions.length / 3;
    const rings = 4, segs = 24;
    positions.push(pd.cx, y, pd.cz);
    depths.push(0.15);
    flows.push(0, 0);
    for (let r = 1; r <= rings; r++) {
      const f = r / rings;
      const d = (1.0 - f) * 0.15;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const wob = 0.78 + 0.18 * Math.sin(a * 3 + pd.seed) + 0.12 * Math.cos(a * 5 - pd.seed);
        positions.push(pd.cx + Math.cos(a) * pd.rx * f * wob, y, pd.cz + Math.sin(a) * pd.rz * f * wob);
        depths.push(d);
        flows.push(0, 0);
      }
    }
    for (let i = 0; i < segs; i++) {
      const i2 = (i + 1) % segs;
      indices.push(base, base + 1 + i2, base + 1 + i);
    }
    for (let r = 1; r < rings; r++) {
      const r0 = base + 1 + (r - 1) * segs;
      const r1 = base + 1 + r * segs;
      for (let i = 0; i < segs; i++) {
        const i2 = (i + 1) % segs;
        indices.push(r0 + i, r0 + i2, r1 + i2);
        indices.push(r0 + i, r1 + i2, r1 + i);
      }
    }
  }
  return {
    positions: new Float32Array(positions),
    depths: new Float32Array(depths),
    flows: new Float32Array(flows),
    indices: new Uint32Array(indices),
  };
}
