// London 1940 — Morning After the Blitz (Shared by WebGL2 Runtime & C++20 GI Baker!)
// Somber, historically evocative post-air-raid London streetscape & shattered Victorian Gothic church ruin at smoky sunrise:
// - Rain-slicked granite cobblestone avenue with bomb-crater & gutter rainwater mirror puddles
// - Bombed-out Victorian soot-brick rowhouses with shattered arched windows, jagged collapsed rooflines & charred rafters
// - Roofless St. Jude's Victorian Gothic Church Ruin with 3 soaring pointed lancet arches framing blazing dawn god rays!
// - Burlap sandbag bunkers, intact iconic red K6 cast-iron telephone kiosk, leaning Victorian streetlamps, walkable brick rubble rises
// - Smoldering hearth embers emitting real warm amber-red C++ multi-bounce GI contrasting with cool slate dawn sky bounce!

import { ArchMeshBuilder, mulberry32, clamp, lerp, resolveArchCollisions } from './archBuilders.js';

export const LONDON_VISTAS = [
  {
    id: 'aldwych',
    name: 'Aldwych Street',
    subtitle: 'Rain-slicked cobbles and shattered Victorian brick facades toward the smoky sunrise',
    pos: [0.4, 19.5],
    startY: 0.0,
    lookAt: [-0.4, 3.8, -16.0],
  },
  {
    id: 'church',
    name: "St. Jude's Ruin",
    subtitle: 'Dawn sunbeams pouring through three roofless Victorian Gothic lancet arches',
    pos: [-1.2, -9.8],
    startY: 0.0,
    lookAt: [0.0, 5.2, -23.5],
  },
  {
    id: 'kiosk',
    name: 'The Red Kiosk',
    subtitle: 'An intact K6 telephone box and sandbag bunker beside a rainwater mirror puddle',
    pos: [3.2, 11.2],
    startY: 0.0,
    lookAt: [-5.6, 1.8, 5.2],
  },
  {
    id: 'hearth',
    name: 'Ember Hearth',
    subtitle: 'Smoldering charred timber casting warm amber GI across soot-blackened masonry',
    pos: [1.8, -1.0],
    startY: 0.0,
    lookAt: [8.8, 1.5, -5.8],
  },
  {
    id: 'rubble',
    name: 'High Rubble Rise',
    subtitle: 'Atop the fallen brick embankment overlooking the quiet morning street',
    pos: [-6.8, -1.8],
    startY: 1.55,
    lookAt: [2.5, 2.8, 12.0],
  },
];

// Iconic British K6 Red Cast-Iron Telephone Kiosk (designed 1935 by Sir Giles Gilbert Scott!)
function addK6PhoneBox(rediron, stone, glass, cx, baseY, cz, rotY = 0) {
  const cY = Math.cos(rotY), sY = Math.sin(rotY);
  const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, baseY + ly, cz - lx * sY + lz * cY];

  // Concrete plinth base
  stone.addBox(...toW(0, 0.06, 0), 1.06, 0.12, 1.06, [0.22, 0.21, 0.20], 0.8, rotY);
  // 4 corner crimson iron mullions + lower kickplate panels (true linear British Post Office Red!)
  const kCol = [0.46, 0.012, 0.012];
  for (const sx of [-0.42, 0.42]) {
    for (const sz of [-0.42, 0.42]) {
      rediron.addBox(...toW(sx, 1.18, sz), 0.11, 2.12, 0.11, kCol, 0.8, rotY);
    }
  }
  // Lower solid iron base skirt + upper "TELEPHONE" transom crown
  rediron.addBox(...toW(0, 0.34, 0), 0.92, 0.46, 0.92, kCol, 0.8, rotY);
  rediron.addBox(...toW(0, 2.14, 0), 0.96, 0.28, 0.96, kCol, 0.8, rotY);
  // Iconic shallow domed K6 cast-iron roof cap
  rediron.addBox(...toW(0, 2.34, 0), 0.88, 0.16, 0.88, kCol, 0.8, rotY);
  rediron.addBox(...toW(0, 2.45, 0), 0.66, 0.10, 0.66, kCol, 0.8, rotY);
  // Subtle recessed cream window mullions grid
  for (let row = 0; row < 3; row++) {
    const ry = 0.85 + row * 0.38;
    stone.addBox(...toW(0, ry, 0), 0.88, 0.03, 0.88, [0.45, 0.42, 0.36], 1.0, rotY);
  }
  // Inner dark shadow glass core
  glass.addBox(...toW(0, 1.28, 0), 0.78, 1.48, 0.78, [0.05, 0.06, 0.06], 0.9, rotY);
}

// Victorian Cast-Iron London Streetlamp (true linear pitch-black cast iron!)
function addStreetLamp(iron, stone, cx, baseY, cz, tiltZ = 0) {
  const topX = cx + Math.sin(tiltZ) * 4.4;
  const topY = baseY + Math.cos(tiltZ) * 4.4;
  const blk = [0.022, 0.024, 0.028];
  iron.addCylinder(cx, baseY, cz, 0.18, 0.11, 1.15, 8, blk, 0.8, true);
  iron.addTube([cx, baseY + 1.0, cz], [topX, topY, cz], 0.055, 8, blk);
  // Crossbar ladder rest + lantern cage
  iron.addTube([topX - 0.35, topY - 0.35, cz], [topX + 0.35, topY - 0.35, cz], 0.024, 6, blk);
  iron.addCylinder(topX, topY, cz, 0.16, 0.22, 0.42, 6, blk, 1.0, false);
  iron.addCylinder(topX, topY + 0.42, cz, 0.26, 0.03, 0.24, 6, blk, 1.0, true);
  stone.addCylinder(topX, topY + 0.04, cz, 0.12, 0.16, 0.34, 6, [0.36, 0.35, 0.32], 1.0, true);
}

export function buildLondonWorldData() {
  const cobbles = new ArchMeshBuilder();
  const brick = new ArchMeshBuilder();
  const rubble = new ArchMeshBuilder();
  const sandbag = new ArchMeshBuilder();
  const stone = new ArchMeshBuilder();   // Portland limestone lintels, church tracery, pavement curbs
  const timber = new ArchMeshBuilder();  // Charred roof rafters, floor joists, barricade sawhorses
  const rediron = new ArchMeshBuilder(); // Iconic K6 red telephone box, bollards, black cast-iron streetlamps
  const emissive = new ArchMeshBuilder();// Glowing smoldering embers in collapsed hearth!

  const boxColliders = [];
  const cylColliders = [];
  const rubbleHills = []; // Walkable rubble mounds!
  const addBoxCol = (cx, cz, sx, sz, minY = 0, maxY = 16) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const WATER_Y = 0.018; // Rainwater puddles pooled across the cobblestone road & bomb crater!

  // =========================================================================
  // 1. RAIN-SLICKED COBBLESTONE STREET + RAISED GRANITE PAVEMENT CURBS
  // =========================================================================
  cobbles.addBox(0, -0.15, 0, 56, 0.30, 66, [0.92, 0.90, 0.92], 0.46);

  // Raised East & West Victorian stone pavements (x < -5.8 and x > +5.8)
  stone.addBox(-11.5, 0.07, 4.0, 11.4, 0.14, 52.0, [0.64, 0.62, 0.60], 0.42);
  stone.addBox(11.5, 0.07, 4.0, 11.4, 0.14, 52.0, [0.64, 0.62, 0.60], 0.42);

  // =========================================================================
  // 2. ST. JUDE'S VICTORIAN GOTHIC CHURCH RUIN (North end, z = -15..-26)
  // =========================================================================
  // Monumental roofless Gothic nave framing the low golden-amber dawn sunrise!
  // Grand North Apse Wall at z = -24.5 with THREE towering pointed Gothic lancet arch windows!
  stone.addArchWall(-4.6, 0, -24.5, 4.6, 13.0, 1.0, 2.7, 1.6, 6.2, 0, [0.68, 0.64, 0.60], 0.32, true, 14);
  stone.addArchWall(0.0, 0, -24.5, 5.2, 14.4, 1.0, 3.2, 1.8, 7.6, 0, [0.70, 0.66, 0.62], 0.32, true, 14);
  stone.addArchWall(4.6, 0, -24.5, 4.6, 13.0, 1.0, 2.7, 1.6, 6.2, 0, [0.68, 0.64, 0.60], 0.32, true, 14);
  // Jagged broken gable battlements atop the church apse
  stone.addBox(-7.4, 6.2, -24.5, 1.4, 12.4, 1.3, [0.62, 0.59, 0.56], 0.35);
  stone.addBox(7.4, 5.4, -24.5, 1.4, 10.8, 1.3, [0.62, 0.59, 0.56], 0.35);
  addBoxCol(0, -24.5, 16.5, 1.5, 0, 15);

  // West & East ruined church side nave arcades (z = -24..-14, pierced with pointed arches!)
  for (const side of [-1, 1]) {
    const wx = side * 7.6;
    stone.addArchWall(wx, 0, -21.2, 5.6, 10.2, 0.9, 3.2, 1.5, 4.8, Math.PI * 0.5, [0.64, 0.60, 0.57], 0.34, true, 12);
    stone.addArchWall(wx, 0, -15.8, 5.4, 8.2, 0.9, 3.0, 1.4, 4.0, Math.PI * 0.5, [0.60, 0.56, 0.54], 0.34, true, 12);
    addBoxCol(wx, -18.5, 1.2, 11.5, 0, 12);
  }
  // Broken fallen stone lintel & charred church roof truss beams resting diagonally across the nave!
  timber.addTube([-7.4, 8.6, -21.0], [1.2, 1.4, -22.2], 0.16, 6, [0.026, 0.020, 0.015]);
  timber.addTube([7.4, 7.2, -16.8], [0.8, 0.25, -18.4], 0.15, 6, [0.022, 0.017, 0.013]);
  timber.addTube([-7.2, 7.6, -15.5], [-2.5, 8.8, -15.5], 0.14, 6, [0.028, 0.021, 0.016]);
  // Church altar stone plinth & scattered masonry blocks inside nave
  stone.addBox(0, 0.45, -22.4, 3.4, 0.90, 1.25, [0.66, 0.63, 0.58], 0.5);
  addBoxCol(0, -22.4, 3.5, 1.35, 0, 2.0);

  // =========================================================================
  // 3. BOMBED-OUT VICTORIAN BRICK ROWHOUSES (East & West Street Canyon!)
  // =========================================================================
  const rngLon = mulberry32(1940);

  // Build 4 distinct damaged Victorian rowhouse bays on BOTH West (x=-9.4) and East (x=+9.4)
  const baySpecs = [
    // [zCenter, widthZ, storiesLeft, storiesRight, collapsedCenter]
    [-9.5, 8.2, 3, 2, true],
    [-1.0, 8.4, 2, 3, false],
    [7.6,  8.4, 3, 3, true],
    [16.4, 8.8, 3, 2, false],
  ];

  for (const side of [-1, 1]) {
    const fx = side * 9.4;
    const backX = side * 16.5;

    for (let bi = 0; bi < baySpecs.length; bi++) {
      const [bz, bw, stA, stB, hasGap] = baySpecs[bi];
      const maxH = Math.max(stA, stB) * 3.45;
      const baseWallCol = [0.84 - bi * 0.03, 0.78 - bi * 0.03, 0.74 - bi * 0.02];

      // Party divider walls extending back into the roofless bombed shell!
      brick.addBox(side * 13.0, maxH * 0.44, bz - bw * 0.5, 7.2, maxH * 0.88, 0.52, [0.76, 0.70, 0.66], 0.42);
      brick.addBox(side * 13.0, maxH * 0.40, bz + bw * 0.5, 7.2, maxH * 0.80, 0.52, [0.74, 0.68, 0.65], 0.42);
      // Rear bombed shell wall
      brick.addBox(backX, maxH * 0.36, bz, 0.65, maxH * 0.72, bw, [0.72, 0.66, 0.62], 0.42);

      // Street-facing Victorian brick facade with recessed arched windows & jagged bomb damage!
      const isEmberHouse = (side === 1 && bi === 0); // East bay 0 (z = -9.5..-5.4) is blown open exposing ember hearth!
      const isCollapsedCorner = (side === -1 && bi === 1); // West bay 1 blown out behind walkable rubble rise!

      if (isEmberHouse || isCollapsedCorner) {
        // Blown-open ground & upper shell: standing jagged brick corner piers only!
        brick.addBox(fx, 3.6, bz - bw * 0.38, 0.75, 7.2, 2.1, baseWallCol, 0.42);
        brick.addBox(fx, 2.4, bz + bw * 0.38, 0.75, 4.8, 2.0, baseWallCol, 0.42);
        // Exposed charred floor joists & collapsed roof beams sticking out dramatically!
        for (let j = 0; j < 6; j++) {
          const jz = bz - 2.6 + j * 1.05;
          const jLen = 2.6 + rngLon() * 3.0;
          timber.addTube([fx, 3.55, jz], [fx + side * jLen, 3.55 - rngLon() * 0.9, jz + (rngLon() - 0.5) * 0.5], 0.10, 6, [0.024, 0.018, 0.014]);
          if (j % 2 === 0) {
            timber.addTube([fx + side * 0.4, 6.4, jz], [fx + side * 4.8, 4.8 + rngLon() * 1.4, jz], 0.11, 6, [0.020, 0.015, 0.012]);
          }
        }
        // Keep collision along the outer perimeter of the ruin shell
        addBoxCol(fx + side * 2.2, bz, 4.5, bw, 0, 12);
      } else {
        // Multi-story Victorian street facade with pierced arched ground doorway + upper tall windows!
        // Ground story shopfront / doorway arches
        brick.addArchWall(fx, 0.0, bz - bw * 0.24, bw * 0.48, 3.6, 0.72, 2.2, 2.1, 0.85, Math.PI * 0.5, baseWallCol, 0.42, false, 10);
        brick.addArchWall(fx, 0.0, bz + bw * 0.24, bw * 0.48, 3.6, 0.72, 2.2, 2.1, 0.85, Math.PI * 0.5, baseWallCol, 0.42, false, 10);
        // Portland limestone string-course cornice band between floors
        stone.addBox(fx - side * 0.08, 3.62, bz, 0.88, 0.24, bw + 0.1, [0.72, 0.69, 0.64], 0.55);

        // Second story (y = 3.7 .. 7.1) with twin shattered Victorian arched windows
        brick.addArchWall(fx, 3.7, bz - bw * 0.24, bw * 0.48, 3.4, 0.68, 1.55, 1.9, 0.65, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        brick.addArchWall(fx, 3.7, bz + bw * 0.24, bw * 0.48, 3.4, 0.68, 1.55, 1.9, 0.65, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        stone.addBox(fx - side * 0.08, 7.12, bz, 0.86, 0.22, bw + 0.08, [0.68, 0.65, 0.60], 0.55);

        // Third story (partially bombed jagged parapet + exposed broken roof rafters silhouetted against dawn sky!)
        if (stA >= 3) {
          brick.addArchWall(fx, 7.2, bz - bw * 0.24, bw * 0.48, 3.2, 0.62, 1.45, 1.7, 0.6, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        }
        if (stB >= 3 && !hasGap) {
          brick.addArchWall(fx, 7.2, bz + bw * 0.24, bw * 0.48, 2.8, 0.62, 1.45, 1.5, 0.55, Math.PI * 0.5, baseWallCol, 0.42, false, 8);
        }
        // Exposed broken roof rafters projecting above jagged brick walls
        for (let r = 0; r < 5; r++) {
          const rz = bz - bw * 0.38 + r * (bw * 0.19);
          const ry = 7.3 + (r % 2 === 0 ? 2.6 : 1.1);
          timber.addTube([fx, ry, rz], [fx + side * 4.5, ry + 1.8 - rngLon() * 1.2, rz + (rngLon() - 0.5) * 0.4], 0.09, 6, [0.022, 0.017, 0.013]);
        }
        addBoxCol(fx, bz, 1.2, bw, 0, 14);
      }
    }
  }

  // South distant rubble street barricade closing the avenue softly at z = +25
  rubble.addRubbleMound(0, 0, 26.2, 9.5, 4.2, 2.3, 1941, [0.85, 0.80, 0.78], 0.5);
  brick.addArchWall(-6.5, 0, 26.5, 9.0, 9.2, 0.9, 3.0, 2.5, 1.2, 0, [0.76, 0.70, 0.66], 0.4);
  brick.addArchWall(6.5, 0, 26.5, 9.0, 8.0, 0.9, 3.0, 2.2, 1.1, 0, [0.74, 0.68, 0.64], 0.4);

  // =========================================================================
  // 4. WALKABLE BRICK RUBBLE EMBANKMENTS & SCATTERED FALLEN MASONRY
  // =========================================================================
  const mounds = [
    // Large walkable brick rubble rise on West side (Vista 5 stands on top!)
    { cx: -6.8, cz: -1.8, rx: 4.4, rz: 4.6, h: 1.65, seed: 101, walkable: true },
    // East rubble spill outside blown-open ember house
    { cx: 6.9, cz: -8.6, rx: 3.4, rz: 3.6, h: 1.25, seed: 202, walkable: true },
    // Rubble piles near church entrance & street corners
    { cx: -5.8, cz: -13.2, rx: 3.2, rz: 3.0, h: 1.15, seed: 303, walkable: true },
    { cx: 5.8, cz: 4.4, rx: 2.9, rz: 3.2, h: 1.05, seed: 404, walkable: true },
    { cx: -6.4, cz: 13.8, rx: 3.2, rz: 2.8, h: 0.95, seed: 505, walkable: true },
  ];
  for (const m of mounds) {
    rubble.addRubbleMound(m.cx, 0, m.cz, m.rx, m.rz, m.h, m.seed, [0.92, 0.88, 0.85], 0.52);
    rubbleHills.push(m);
  }
  // Scattered individual broken bricks, slate chunks & fallen charred beams along curbs
  for (let i = 0; i < 36; i++) {
    const sx = (rngLon() < 0.5 ? -1 : 1) * (3.8 + rngLon() * 4.2);
    const sz = -18 + rngLon() * 38;
    const bh = 0.12 + rngLon() * 0.24;
    rubble.addBox(sx, bh * 0.5, sz, 0.28 + rngLon() * 0.35, bh, 0.22 + rngLon() * 0.32, [0.85, 0.80, 0.76], 0.9, rngLon() * 3.14);
  }

  // =========================================================================
  // 5. SMOLDERING EMBER HEARTH (Real C++ Warm Orange-Red GI Emitter!)
  // =========================================================================
  const emberX = 8.4, emberZ = -6.0;
  rubble.addRubbleMound(emberX, 0, emberZ, 2.6, 2.4, 0.85, 777, [0.18, 0.15, 0.14], 0.6);
  // Nestled glowing orange-red coal bed & smoldering charred beams inside rubble
  emissive.addBox(emberX - 0.55, 0.26, emberZ + 0.2, 1.35, 0.20, 1.20, [11.5, 2.1, 0.32], 0.8, 0.35);
  emissive.addTube([emberX - 1.0, 0.36, emberZ - 0.25], [emberX + 0.05, 0.28, emberZ + 0.65], 0.07, 6, [13.5, 3.0, 0.45]);
  timber.addTube([emberX - 1.25, 0.58, emberZ + 0.75], [emberX + 0.55, 0.24, emberZ - 0.55], 0.12, 6, [0.022, 0.016, 0.013]);
  timber.addTube([emberX - 0.95, 0.24, emberZ - 0.55], [emberX + 0.35, 0.52, emberZ + 0.55], 0.10, 6, [0.020, 0.015, 0.012]);
  cylColliders.push({ x: emberX - 0.4, z: emberZ, r: 1.65, minY: 0, maxY: 2.5 });

  // =========================================================================
  // 6. ICONIC 1940 LONDON STREET DETAILS (K6 RED PHONE BOX, SANDBAGS, LAMPS)
  // =========================================================================
  // Intact crimson K6 telephone kiosk at (-5.6, 5.4) — striking focal point against soot & mist!
  addK6PhoneBox(rediron, stone, cobbles, -5.6, 0.14, 5.4, 0.18);
  addBoxCol(-5.6, 5.4, 1.18, 1.18, 0, 2.8);

  // Stacked WWII Burlap Sandbag Bunkers guarding cellar entrances & corners
  const bunkers = [
    [-7.3, 8.4, 1.35, 1.15, 3.8, 0.04],
    [7.2, 10.6, 1.35, 1.20, 4.2, -0.06],
    [7.2, -1.8, 1.40, 1.05, 3.4, 0.08],
    [-4.8, -19.2, 2.8, 0.95, 1.2, 0.12],
  ];
  for (const [bx, bz, sx, sy, sz, rot] of bunkers) {
    sandbag.addBox(bx, sy * 0.5, bz, sx, sy, sz, [0.76, 0.72, 0.66], 0.72, rot);
    sandbag.addBox(bx, sy + 0.22, bz, sx * 0.84, 0.44, sz * 0.92, [0.72, 0.68, 0.62], 0.72, rot);
    addBoxCol(bx, bz, sx + 0.1, sz + 0.1, 0, sy + 0.8);
  }

  // Victorian Cast-Iron Streetlamps (one slightly tilted by blast concussion!)
  const lamps = [
    [-5.8, 14.5, 0.0],
    [5.8, 13.8, -0.14], // Blast-tilted!
    [-5.8, -6.4, 0.07],
    [5.8, 0.8, 0.0],
  ];
  for (const [lx, lz, tilt] of lamps) {
    addStreetLamp(rediron, stone, lx, 0.14, lz, tilt);
    cylColliders.push({ x: lx, z: lz, r: 0.24, minY: 0, maxY: 5 });
  }

  // Cast-iron pavement bollards & weathered timber air-raid street barricade sawhorse (true linear dark values!)
  for (const [bx, bz] of [[-5.7, 2.4], [-5.7, 9.8], [5.7, 6.2], [5.7, -4.5]]) {
    rediron.addCylinder(bx, 0.14, bz, 0.12, 0.09, 0.92, 8, [0.022, 0.024, 0.028], 1.0, true);
    cylColliders.push({ x: bx, z: bz, r: 0.18, minY: 0, maxY: 1.2 });
  }
  // Wooden road-closed sawhorse barricade near (-2.2, 13.4)
  timber.addBox(-2.2, 0.82, 13.4, 2.4, 0.18, 0.09, [0.14, 0.10, 0.06], 0.8, 0.28);
  timber.addBox(-2.2, 0.52, 13.4, 2.2, 0.12, 0.07, [0.22, 0.18, 0.13], 0.8, 0.28);
  timber.addTube([-3.1, 0, 13.0], [-2.9, 0.9, 13.15], 0.045, 6, [0.08, 0.06, 0.04]);
  timber.addTube([-1.3, 0, 13.8], [-1.5, 0.9, 13.65], 0.045, 6, [0.08, 0.06, 0.04]);

  // =========================================================================
  // 7. RAINWATER MIRROR PUDDLES ON COBBLESTONES (Planar Reflections!)
  // =========================================================================
  const waterGeo = buildLondonPuddles(WATER_Y);

  // =========================================================================
  // 8. NAVIGATION (Smooth ground height over pavement curbs & walkable rubble rises!)
  // =========================================================================
  const bounds = { minX: -8.6, maxX: 8.6, minZ: -23.0, maxZ: 23.0 };

  function getGroundInfo(x, z) {
    let y = Math.abs(x) >= 5.75 && z > -14.0 ? 0.14 : 0.0;
    let surface = Math.abs(x) >= 5.75 ? 'stone' : 'cobble';

    // Check walkable rubble mounds
    for (const m of rubbleHills) {
      const dx = (x - m.cx) / m.rx;
      const dz = (z - m.cz) / m.rz;
      const r2 = dx * dx + dz * dz;
      if (r2 < 1.0) {
        const mh = m.h * Math.pow(1.0 - r2, 1.35);
        if (mh > y) {
          y = mh;
          surface = 'gravel';
        }
      }
    }

    // Check shallow cobblestone rainwater puddles for splashing footsteps!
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

  return {
    id: 'london',
    worldSize: 64.0,
    waterY: WATER_Y,
    waterGeo,
    vistas: LONDON_VISTAS,
    meshes: [
      { key: 'cobbles', arrays: cobbles.toArrays(), material: 'cobbles', bakeAlbedo: [0.16, 0.16, 0.17], castShadow: true, isFloor: true },
      { key: 'brick', arrays: brick.toArrays(), material: 'brick', bakeAlbedo: [0.24, 0.14, 0.11], castShadow: true },
      { key: 'rubble', arrays: rubble.toArrays(), material: 'rubble', bakeAlbedo: [0.26, 0.21, 0.18], castShadow: true, isFloor: true },
      { key: 'sandbag', arrays: sandbag.toArrays(), material: 'sandbag', bakeAlbedo: [0.34, 0.29, 0.22], castShadow: true },
      { key: 'stone', arrays: stone.toArrays(), material: 'stone', bakeAlbedo: [0.36, 0.34, 0.31], castShadow: true },
      { key: 'timber', arrays: timber.toArrays(), material: 'timber', bakeAlbedo: [0.05, 0.04, 0.035], castShadow: true },
      { key: 'rediron', arrays: rediron.toArrays(), material: 'rediron', bakeAlbedo: [0.38, 0.10, 0.09], castShadow: true },
      { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [15.0, 4.5, 1.2], emissive: true, castShadow: false },
    ],
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
    // Low smoky amber dawn sun pouring straight through St. Jude's 3 pointed Gothic arches!
    bakeEnv: {
      worldSize: 64.0,
      waterY: WATER_Y,
      sunDir: [0.06, 0.28, -0.958],
      sunColor: [18.5, 9.6, 4.0],
      skyZenith: [0.22, 0.32, 0.48],
      skyHorizon: [1.38, 0.72, 0.36],
      skyMie: [1.15, 0.58, 0.22],
      skyScale: 1.05,
      probeMin: [-14.0, 0.3, -25.0],
      probeMax: [14.0, 13.5, 25.0],
      probeDims: [30, 12, 34],
      previewCam: [0.4, 1.65, 19.5],
      previewLook: [-0.4, 3.8, -16.0],
      floorClearance: 0.10,
      sppFloor: 48,
      sppProbe: 84,
      envFlags: 0,
    },
    skyConfig: {
      sunDir: [0.06, 0.28, -0.958],
      sunColor: [12.5, 6.4, 2.6],
      skyZenith: [0.12, 0.19, 0.34],
      skyHorizon: [1.18, 0.56, 0.26],
      skyMie: [1.05, 0.50, 0.18],
      sunDiscColor: [14.0, 7.2, 2.8],
      skyScale: 0.88,
      fogCool: [0.048, 0.058, 0.078],
      fogWarm: [0.54, 0.28, 0.12],
      fogDensity: 0.0044,
      shadowExtent: 28.0,
      shadowFocusDist: 12.0,
      volumetricColor: [1.12, 0.58, 0.24],
      volumetricIntensity: 0.34,
      exposureBase: 0.84,
    },
    floorGridFn,
  };
}

function buildLondonPuddles(y) {
  // 3 organic mirror-still rainwater puddles across the rain-slicked granite cobbles!
  const puddleDefs = [
    { cx: 0.6, cz: 7.8, rx: 3.3, rz: 4.6, seed: 1.1 },
    { cx: -1.2, cz: -4.8, rx: 3.1, rz: 4.2, seed: 2.7 },
    { cx: 0.4, cz: -15.8, rx: 2.5, rz: 3.0, seed: 4.3 },
  ];
  const positions = [];
  const depths = [];
  const flows = [];
  const indices = [];

  for (const pd of puddleDefs) {
    const base = positions.length / 3;
    positions.push(pd.cx, y, pd.cz);
    depths.push(0.24);
    flows.push(0, 0);
    const segs = 22;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const wob = 0.84 + 0.16 * Math.sin(a * 3 + pd.seed) + 0.10 * Math.cos(a * 5 - pd.seed);
      positions.push(pd.cx + Math.cos(a) * pd.rx * wob, y, pd.cz + Math.sin(a) * pd.rz * wob);
      depths.push(0.008);
      flows.push(0, 0);
    }
    for (let i = 1; i <= segs; i++) {
      indices.push(base, base + i + 1, base + i);
    }
  }
  return {
    positions: new Float32Array(positions),
    depths: new Float32Array(depths),
    flows: new Float32Array(flows),
    indices: new Uint32Array(indices),
  };
}
