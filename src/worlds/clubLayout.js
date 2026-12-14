// Club Velour — Empty After-Hours Private Velvet & Neon Lounge (Shared by WebGL2 Runtime & C++20 GI Baker!)
// Purely architectural after-hours atmosphere (empty, moody, zero people/explicit props):
// - Sunken polished Nero Marquina black marble dancefloor with real-time planar mirror reflections
// - Raised Art-Deco carpeted VIP terraces with curved diamond-tufted crimson velvet banquettes
// - Arched fluted-walnut private cabanas framed with sculpted pleated burgundy drapes & velvet daybeds
// - Sweeping backlit amber cocktail bar with glowing glass bottle tiers & brass barstools
// - Elevated walnut DJ stage with violet/magenta cove lighting & slowly spinning faceted mirror ball
// - 100% illuminated by C++ 4-bounce path-traced emissive neon tubes, bar backlights & amber votives!

import { ArchMeshBuilder, mulberry32, clamp, lerp, resolveArchCollisions } from './archBuilders.js';

export const CLUB_VISTAS = [
  {
    id: 'dancefloor',
    name: 'The Velvet Floor',
    subtitle: 'Polished black marble mirroring crimson arches, amber bar glow, and the mirror ball',
    pos: [0.0, 10.2],
    startY: 0.0,
    lookAt: [0.0, 2.3, -12.0],
  },
  {
    id: 'bar',
    name: 'Amber Bar',
    subtitle: 'Empty after-hours marble counter lined with backlit amber glass tiers',
    pos: [-5.8, -9.6],
    startY: 0.0,
    lookAt: [3.2, 2.0, -14.8],
  },
  {
    id: 'alcoves',
    name: 'Crimson Alcoves',
    subtitle: 'Curved diamond-tufted velvet banquettes beneath magenta neon coves',
    pos: [-4.5, 2.5],
    startY: 0.0,
    lookAt: [-12.8, 1.8, -3.5],
  },
  {
    id: 'cabana',
    name: 'Private Cabana',
    subtitle: 'Inside a draped velvet sanctuary gazing across the empty reflections',
    pos: [12.4, -3.8],
    startY: 0.34,
    lookAt: [-2.0, 2.2, -1.5],
  },
  {
    id: 'djstage',
    name: 'DJ Stage',
    subtitle: 'From the fluted walnut console overlooking the silent neon lounge',
    pos: [0.0, 13.8],
    startY: 0.68,
    lookAt: [0.0, 2.6, -8.0],
  },
];

export function buildClubWorldData() {
  const marble = new ArchMeshBuilder();
  const velvet = new ArchMeshBuilder();
  const walnut = new ArchMeshBuilder();
  const carpet = new ArchMeshBuilder();
  const brass = new ArchMeshBuilder();
  const emissive = new ArchMeshBuilder();
  const mirrorball = new ArchMeshBuilder();

  const boxColliders = [];
  const cylColliders = [];
  const addBoxCol = (cx, cz, sx, sz, minY = 0, maxY = 6) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const W = 34; // X: -17 .. +17
  const L = 36; // Z: -18 .. +18
  const CEIL_Y = 5.4;
  const TERRACE_Y = 0.34;
  const WATER_Y = 0.012; // Planar reflection plane hugging the polished black marble dancefloor!

  // =========================================================================
  // 1. POLISHED BLACK MARBLE FLOOR + RAISED ART-DECO CARPET VIP TERRACES
  // =========================================================================
  marble.addBox(0, -0.15, 0, W, 0.30, L, [0.42, 0.40, 0.44], 0.42);

  // Raised East & West VIP Lounge Terraces (x <= -7.2 and x >= +7.2, z in [-11.5..+11.5])
  carpet.addBox(-12.1, TERRACE_Y * 0.5, 0.0, 9.8, TERRACE_Y, 23.0, [0.95, 0.90, 0.92], 0.52);
  carpet.addBox(12.1, TERRACE_Y * 0.5, 0.0, 9.8, TERRACE_Y, 23.0, [0.95, 0.90, 0.92], 0.52);
  // Subtle brass step nosing strips + recessed warm LED step-under-glow along terrace edges!
  for (const side of [-1, 1]) {
    const edgeX = side * 7.2;
    brass.addBox(edgeX, TERRACE_Y - 0.02, 0, 0.12, 0.04, 23.0, [0.85, 0.68, 0.36], 0.8);
    brass.addBox(edgeX - side * 0.36, TERRACE_Y * 0.48, 0, 0.34, 0.17, 23.0, [0.22, 0.18, 0.20], 0.8);
    // Soft glowing magenta-amber strip tucked beneath terrace lip
    emissive.addTube([edgeX - side * 0.04, TERRACE_Y - 0.06, -11.0], [edgeX - side * 0.04, TERRACE_Y - 0.06, 11.0], 0.028, 6, [12.0, 2.2, 6.2]);
  }

  // =========================================================================
  // 2. ENCLOSING ARCHITECTURAL SHELL (COFFERED CEILING + RECESSED DOME + WALLS)
  // =========================================================================
  // Outer fluted walnut walls around all 4 sides
  walnut.addBox(-17.2, CEIL_Y * 0.5, 0, 0.5, CEIL_Y + 0.4, L + 0.8, [0.90, 0.86, 0.84], 0.40);
  walnut.addBox(17.2, CEIL_Y * 0.5, 0, 0.5, CEIL_Y + 0.4, L + 0.8, [0.90, 0.86, 0.84], 0.40);
  walnut.addBox(0, CEIL_Y * 0.5, -18.2, W + 0.8, CEIL_Y + 0.4, 0.5, [0.90, 0.86, 0.84], 0.40);
  walnut.addBox(0, CEIL_Y * 0.5, 18.2, W + 0.8, CEIL_Y + 0.4, 0.5, [0.90, 0.86, 0.84], 0.40);

  // Coffered Dark Ceiling (outer ring at y=5.4m, central recessed dome bay at y=6.25m)
  walnut.addBox(-11.5, CEIL_Y + 0.2, 0, 11.4, 0.4, L, [0.35, 0.30, 0.32], 0.35);
  walnut.addBox(11.5, CEIL_Y + 0.2, 0, 11.4, 0.4, L, [0.35, 0.30, 0.32], 0.35);
  walnut.addBox(0, CEIL_Y + 0.2, -12.0, 12.2, 0.4, 12.4, [0.35, 0.30, 0.32], 0.35);
  walnut.addBox(0, CEIL_Y + 0.2, 12.0, 12.2, 0.4, 12.4, [0.35, 0.30, 0.32], 0.35);
  // Central recessed coffer cap at y=6.25m + vertical cove fascia walls
  walnut.addBox(0, 6.35, 0, 12.4, 0.3, 12.4, [0.28, 0.24, 0.28], 0.35);
  walnut.addBox(-5.9, 5.85, 0, 0.3, 0.95, 12.2, [0.42, 0.34, 0.36], 0.4);
  walnut.addBox(5.9, 5.85, 0, 0.3, 0.95, 12.2, [0.42, 0.34, 0.36], 0.4);
  walnut.addBox(0, 5.85, -5.9, 12.2, 0.95, 0.3, [0.42, 0.34, 0.36], 0.4);
  walnut.addBox(0, 5.85, 5.9, 12.2, 0.95, 0.3, [0.42, 0.34, 0.36], 0.4);

  // Iconic Glowing Central Ceiling Neon Cove Ring (warm rose-magenta + ultraviolet-indigo twin perimeter!)
  const coveY = 5.56;
  emissive.addTube([-5.55, coveY, -5.55], [5.55, coveY, -5.55], 0.065, 6, [15.5, 2.6, 8.2]);
  emissive.addTube([5.55, coveY, -5.55], [5.55, coveY, 5.55], 0.065, 6, [15.5, 2.6, 8.2]);
  emissive.addTube([5.55, coveY, 5.55], [-5.55, coveY, 5.55], 0.065, 6, [5.5, 3.6, 16.5]);
  emissive.addTube([-5.55, coveY, 5.55], [-5.55, coveY, -5.55], 0.065, 6, [15.5, 2.6, 8.2]);

  // Overhead warm ceiling wash strips above East & West VIP lounges
  for (const side of [-1, 1]) {
    const cx = side * 11.4;
    emissive.addTube([cx, CEIL_Y - 0.08, -9.5], [cx, CEIL_Y - 0.08, 9.5], 0.055, 6, [14.0, 4.2, 6.8]);
    // Fluted structural columns framing the dancefloor corners
    for (const cz of [-6.4, 6.4]) {
      walnut.addCylinder(side * 6.5, 0, cz, 0.44, 0.44, CEIL_Y, 14, [0.92, 0.88, 0.84], 0.55, false);
      brass.addCylinder(side * 6.5, 0, cz, 0.50, 0.50, 0.26, 14, [0.85, 0.68, 0.36], 0.6, true);
      brass.addCylinder(side * 6.5, CEIL_Y - 0.24, cz, 0.50, 0.50, 0.24, 14, [0.85, 0.68, 0.36], 0.6, true);
      // Vertical amber sconce bar inlaid on inner face of each column
      emissive.addTube([side * 6.02, 1.4, cz], [side * 6.02, 4.0, cz], 0.04, 6, [15.0, 8.2, 2.8]);
      cylColliders.push({ x: side * 6.5, z: cz, r: 0.52, minY: 0, maxY: 6 });
    }
  }

  // =========================================================================
  // 3. GRAND ILLUMINATED COCKTAIL BAR (North wall, z = -14.2 .. -17.5)
  // =========================================================================
  // Curved marble-topped walnut bar counter
  walnut.addBox(0, 0.54, -13.6, 12.2, 1.08, 0.92, [0.92, 0.88, 0.84], 0.5);
  marble.addBox(0, 1.11, -13.6, 12.6, 0.08, 1.18, [0.95, 0.92, 0.90], 0.6);
  brass.addTube([-6.0, 0.22, -13.02], [6.0, 0.22, -13.02], 0.028, 6, [0.88, 0.72, 0.38]);
  // Warm glowing amber under-bar LED strip (reflects straight across the black marble floor!)
  emissive.addTube([-5.8, 1.02, -13.06], [5.8, 1.02, -13.06], 0.042, 6, [16.5, 9.2, 2.6]);
  addBoxCol(0, -13.6, 12.6, 1.25, 0, 2.5);

  // 7 Brass & Crimson Velvet Barstools
  for (let i = -3; i <= 3; i++) {
    const sx = i * 1.65;
    const sz = -12.35;
    brass.addCylinder(sx, 0, sz, 0.22, 0.04, 0.72, 10, [0.85, 0.68, 0.36], 0.8, true);
    velvet.addCylinder(sx, 0.72, sz, 0.24, 0.25, 0.12, 12, [0.96, 0.88, 0.90], 1.2, true);
    cylColliders.push({ x: sx, z: sz, r: 0.30, minY: 0, maxY: 1.2 });
  }

  // Backlit 3-Tier Amber Bottle Wall along North wall (z = -17.3)
  walnut.addBox(0, 0.45, -17.2, 12.6, 0.90, 0.85, [0.86, 0.82, 0.80], 0.45);
  // Glowing golden amber frosted glass backdrop panel behind bottles (HUGE warm GI contributor!)
  emissive.addBox(0, 2.45, -17.78, 10.6, 2.95, 0.08, [13.5, 7.6, 2.4], 0.4);
  // Horizontal brass bottle shelves + 36 colorful glass bottles catching specular highlights!
  const rngBar = mulberry32(7711);
  for (let tier = 0; tier < 3; tier++) {
    const sy = 1.25 + tier * 0.78;
    brass.addBox(0, sy, -17.42, 10.6, 0.05, 0.42, [0.88, 0.70, 0.36], 0.8);
    for (let b = 0; b < 13; b++) {
      const bx = -4.8 + b * 0.80 + (rngBar() - 0.5) * 0.14;
      const bh = 0.28 + rngBar() * 0.18;
      const br = 0.048 + rngBar() * 0.022;
      const bottleCols = [
        [0.16, 0.48, 0.22], // emerald glass
        [0.72, 0.36, 0.10], // amber whiskey
        [0.58, 0.14, 0.24], // ruby liqueur
        [0.24, 0.28, 0.56], // sapphire gin
      ];
      const bc = bottleCols[Math.floor(rngBar() * bottleCols.length)];
      brass.addCylinder(bx, sy + 0.03, -17.38, br, br * 0.92, bh * 0.65, 8, bc, 1.0, true);
      brass.addCylinder(bx, sy + 0.03 + bh * 0.65, -17.38, br * 0.36, br * 0.32, bh * 0.35, 8, bc, 1.0, true);
    }
  }
  // Overhead floating brass bar canopy soffit
  walnut.addBox(0, 4.15, -13.6, 12.6, 0.32, 1.5, [0.76, 0.72, 0.70], 0.45);
  emissive.addTube([-5.8, 3.96, -13.6], [5.8, 3.96, -13.6], 0.045, 6, [16.0, 9.8, 3.5]);

  // =========================================================================
  // 4. CURVED TUFTED VELVET VIP BOOTHS & ARCHED PRIVATE CABANA SANCTUARIES
  // =========================================================================
  // Two VIP Booths + Two Recessed Private Cabanas per side (East & West terraces!)
  const boothZs = [-3.8, 3.8];
  for (const side of [-1, 1]) {
    // Arched fluted-walnut partition arcade dividing the VIP terrace into recessed private sanctuaries at x = side * 11.2
    for (const bz of boothZs) {
      // Curved semi-circular diamond-tufted crimson banquette facing the dancefloor
      const bx = side * 9.8;
      const startAng = side < 0 ? Math.PI * 0.55 : -Math.PI * 0.45;
      const endAng = side < 0 ? Math.PI * 1.45 : Math.PI * 0.45;
      velvet.addCurvedBanquette(bx, TERRACE_Y, bz, 1.45, 2.25, 0.46, 1.18, startAng, endAng, 14, [0.98, 0.90, 0.92], 0.9);
      // Dark glossy round marble cocktail table at center of booth + warm glowing frosted amber votive lamp!
      brass.addCylinder(bx - side * 0.15, TERRACE_Y, bz, 0.28, 0.06, 0.56, 10, [0.85, 0.68, 0.36], 0.8, true);
      marble.addCylinder(bx - side * 0.15, TERRACE_Y + 0.56, bz, 0.72, 0.72, 0.05, 14, [0.95, 0.95, 0.98], 0.8, true);
      emissive.addCylinder(bx - side * 0.15, TERRACE_Y + 0.61, bz, 0.065, 0.055, 0.22, 8, [16.5, 9.6, 3.2], 1.0, true);
      cylColliders.push({ x: bx - side * 0.15, z: bz, r: 0.78, minY: TERRACE_Y, maxY: 2.0 });
      cylColliders.push({ x: bx + side * 1.65, z: bz, r: 0.75, minY: TERRACE_Y, maxY: 2.0 });
    }

    // Recessed Arched Private Velvet Cabana Alcoves along the far outer wall (x = side * 14.5, z = -3.8 and +3.8)
    walnut.addArchWall(side * 12.6, TERRACE_Y, -3.8, 6.8, CEIL_Y - TERRACE_Y, 0.45, 3.6, 2.5, 1.45, Math.PI * 0.5, [0.86, 0.82, 0.80], 0.45, false, 12);
    walnut.addArchWall(side * 12.6, TERRACE_Y, 3.8, 6.8, CEIL_Y - TERRACE_Y, 0.45, 3.6, 2.5, 1.45, Math.PI * 0.5, [0.86, 0.82, 0.80], 0.45, false, 12);

    // Divider wall between the two cabanas (z = 0, x = side * 14.8)
    velvet.addBox(side * 14.8, TERRACE_Y + 2.4, 0.0, 4.4, 4.8, 0.36, [0.90, 0.82, 0.86], 0.6);
    addBoxCol(side * 14.8, 0.0, 4.4, 0.45, 0, 5.5);

    // Sculpted Pleated Crimson Velvet Curtains framing each cabana archway + Plush Velvet Daybeds inside!
    for (const cz of boothZs) {
      // Draped curtains parted cleanly to left & right of arch opening
      velvet.addDrapedCurtain(side * 12.32, cz - 1.95, side * 12.32, cz - 1.05, CEIL_Y - 0.15, TERRACE_Y + 0.02, 5, 0.09, [0.84, 0.16, 0.24], 0.7);
      velvet.addDrapedCurtain(side * 12.32, cz + 1.05, side * 12.32, cz + 1.95, CEIL_Y - 0.15, TERRACE_Y + 0.02, 5, 0.09, [0.84, 0.16, 0.24], 0.7);

      // Tufted crimson wall headboard & circular plush velvet lounge daybed inside the sanctuary alcove
      const bedX = side * 15.1;
      velvet.addBox(side * 16.75, TERRACE_Y + 1.85, cz, 0.24, 3.7, 5.2, [0.96, 0.88, 0.90], 0.75);
      velvet.addCylinder(bedX, TERRACE_Y, cz, 1.38, 1.42, 0.46, 18, [0.94, 0.84, 0.88], 0.85, true);
      // Soft decorative bolster pillows on daybed
      velvet.addCylinder(bedX + side * 0.72, TERRACE_Y + 0.46, cz - 0.45, 0.22, 0.22, 0.58, 10, [0.64, 0.18, 0.34], 1.0, true);
      velvet.addCylinder(bedX + side * 0.72, TERRACE_Y + 0.46, cz + 0.45, 0.22, 0.22, 0.58, 10, [0.64, 0.18, 0.34], 1.0, true);
      cylColliders.push({ x: bedX, z: cz, r: 1.45, minY: TERRACE_Y, maxY: 2.0 });

      // Intimate glowing magenta/rose recessed cove neon tube along the cabana back wall!
      const isWarm = (side < 0 && cz < 0) || (side > 0 && cz > 0);
      const nCol = isWarm ? [15.0, 2.8, 7.6] : [6.5, 3.2, 16.0];
      emissive.addTube([side * 16.52, TERRACE_Y + 3.85, cz - 2.2], [side * 16.52, TERRACE_Y + 3.85, cz + 2.2], 0.055, 6, nCol);
      // Partition pier colliders leaving wide 2.8m arched entrance open so player can walk inside!
      addBoxCol(side * 12.6, cz - 2.65, 0.55, 1.5, 0, 5.5);
      addBoxCol(side * 12.6, cz + 2.65, 0.55, 1.5, 0, 5.5);
    }
  }

  // =========================================================================
  // 5. ELEVATED FLUTED-WALNUT DJ BOOTH & STAGE DAIS (South wall, z = +12.5..+17)
  // =========================================================================
  const STAGE_Y = 0.68;
  carpet.addBox(0, STAGE_Y * 0.5, 14.8, 11.4, STAGE_Y, 6.2, [0.92, 0.86, 0.90], 0.5);
  brass.addBox(0, STAGE_Y - 0.02, 11.72, 11.4, 0.05, 0.10, [0.85, 0.68, 0.36], 0.8);
  // Central DJ console desk facing the dancefloor
  walnut.addBox(0, STAGE_Y + 0.58, 12.6, 3.6, 1.16, 0.92, [0.94, 0.90, 0.86], 0.55);
  marble.addBox(0, STAGE_Y + 1.18, 12.6, 3.7, 0.06, 1.02, [0.92, 0.92, 0.96], 0.6);
  // Twin glowing violet/magenta neon accent stripes on DJ console front + acoustic backdrop wall!
  emissive.addTube([-1.65, STAGE_Y + 0.96, 12.10], [1.65, STAGE_Y + 0.96, 12.10], 0.04, 6, [6.5, 3.6, 17.0]);
  emissive.addTube([-1.65, STAGE_Y + 0.25, 12.10], [1.65, STAGE_Y + 0.25, 12.10], 0.035, 6, [15.5, 2.4, 8.0]);
  addBoxCol(0, 12.6, 3.7, 1.05, STAGE_Y, STAGE_Y + 2.2);

  // Twin Matte-Black Acoustic Line-Array Speaker Towers flanking DJ stage
  for (const sx of [-4.4, 4.4]) {
    walnut.addBox(sx, STAGE_Y + 1.45, 13.8, 1.05, 2.9, 0.95, [0.16, 0.15, 0.18], 0.6);
    brass.addCylinder(sx, STAGE_Y + 0.8, 13.30, 0.34, 0.34, 0.06, 14, [0.35, 0.30, 0.28], 1.0, true);
    addBoxCol(sx, 13.8, 1.1, 1.0, STAGE_Y, STAGE_Y + 3.2);
  }

  // Geometric Art-Deco neon light sculpture on South wall behind DJ booth!
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.15;
    const h = 3.2 - Math.abs(i) * 0.42;
    const nCol = (Math.abs(i) % 2 === 0) ? [16.0, 2.8, 8.8] : [5.8, 3.8, 16.5];
    emissive.addTube([x, STAGE_Y + 0.55, 17.65], [x, STAGE_Y + 0.55 + h, 17.65], 0.048, 6, nCol);
  }

  // =========================================================================
  // 6. SUSPENDED ROTATING FACETED MIRROR BALL AT CENTER (0, 4.55, 0)
  // =========================================================================
  brass.addCylinder(0, 4.95, 0, 0.03, 0.03, 1.35, 8, [0.75, 0.72, 0.68], 1.0);
  // Built around local origin (0,0,0) so runtime can spin it smoothly around Y!
  mirrorball.addFacetedSphere(0, 0, 0, 0.52, 12, 22, [0.98, 0.96, 1.0]);

  // =========================================================================
  // 7. POLISHED BLACK MARBLE PLANAR REFLECTION SURFACE OVER DANCEFLOOR
  // =========================================================================
  const waterGeo = buildClubMarbleMirror(WATER_Y);

  // =========================================================================
  // 8. NAVIGATION (Smooth step transitions onto VIP terraces & DJ stage!)
  // =========================================================================
  const bounds = { minX: -16.2, maxX: 16.2, minZ: -16.5, maxZ: 16.6 };

  function getGroundInfo(x, z) {
    // DJ stage dais at South end (z >= 11.7, |x| <= 5.7)
    if (z >= 11.6 && Math.abs(x) <= 5.7) {
      return { y: STAGE_Y, surface: 'carpet' };
    }
    // East & West raised VIP terraces
    if (Math.abs(x) >= 7.1 && Math.abs(z) <= 11.5) {
      return { y: TERRACE_Y, surface: 'carpet' };
    }
    return { y: 0.0, surface: 'marble' };
  }

  function floorGridFn(x, z) {
    const g = getGroundInfo(x, z);
    return { y: g.y, nx: 0, ny: 1, nz: 0 };
  }

  return {
    id: 'club',
    worldSize: 40.0,
    waterY: WATER_Y,
    waterGeo,
    isMirrorFloor: true,
    mirrorBallPos: [0, 4.55, 0],
    vistas: CLUB_VISTAS,
    meshes: [
      { key: 'marble', arrays: marble.toArrays(), material: 'marble', bakeAlbedo: [0.16, 0.15, 0.17], castShadow: true, isFloor: true },
      { key: 'velvet', arrays: velvet.toArrays(), material: 'velvet', bakeAlbedo: [0.32, 0.06, 0.10], castShadow: true },
      { key: 'walnut', arrays: walnut.toArrays(), material: 'walnut', bakeAlbedo: [0.22, 0.15, 0.11], castShadow: true },
      { key: 'carpet', arrays: carpet.toArrays(), material: 'carpet', bakeAlbedo: [0.20, 0.14, 0.18], castShadow: true, isFloor: true },
      { key: 'brass', arrays: brass.toArrays(), material: 'brass', bakeAlbedo: [0.55, 0.44, 0.24], castShadow: true },
      { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [14.0, 4.5, 8.0], emissive: true, castShadow: false },
      { key: 'mirrorball', arrays: mirrorball.toArrays(), material: 'mirrorball', bakeAlbedo: [0.85, 0.85, 0.90], castShadow: false, dynamicSpinPos: [0, 4.55, 0] },
    ],
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
    // 100% pure indoor multi-bounce emissive neon & amber GI (zero sun, zero outdoor sky!)
    bakeEnv: {
      worldSize: 40.0,
      waterY: WATER_Y,
      sunDir: [0.0, 1.0, 0.0],
      sunColor: [0.0, 0.0, 0.0],
      skyZenith: [0.0, 0.0, 0.0],
      skyHorizon: [0.0, 0.0, 0.0],
      skyMie: [0.0, 0.0, 0.0],
      skyScale: 0.0,
      probeMin: [-16.6, 0.4, -17.4],
      probeMax: [16.6, 5.2, 17.4],
      probeDims: [32, 10, 32],
      previewCam: [0.0, 1.65, 10.2],
      previewLook: [0.0, 2.3, -12.0],
      floorClearance: 0.08,
      sppFloor: 56,
      sppProbe: 96,
      envFlags: 1, // Indoor!
    },
    // Real-time local warm-rose downlight for crisp shadows + deep obsidian after-hours mood
    skyConfig: {
      sunDir: [0.18, 0.94, -0.28],
      sunColor: [1.35, 0.58, 0.95],
      skyZenith: [0.02, 0.01, 0.03],
      skyHorizon: [0.04, 0.015, 0.04],
      skyMie: [0.06, 0.02, 0.05],
      sunDiscColor: [0.0, 0.0, 0.0],
      skyScale: 0.20,
      fogCool: [0.014, 0.005, 0.020],
      fogWarm: [0.048, 0.014, 0.032],
      fogDensity: 0.0032,
      shadowExtent: 18.0,
      shadowFocusDist: 4.0,
      volumetricColor: [0.85, 0.28, 0.56],
      volumetricIntensity: 0.10,
      exposureBase: 0.92,
      indoorClubLights: true,
    },
    floorGridFn,
  };
}

function buildClubMarbleMirror(y) {
  // Covers the entire sunken black marble dancefloor & bar approach (X: -7.1..+7.1, Z: -13.1..+11.6)
  const positions = new Float32Array([
    -7.1, y, -13.1,
     7.1, y, -13.1,
     7.1, y,  11.6,
    -7.1, y,  11.6,
  ]);
  const depths = new Float32Array([0.45, 0.45, 0.45, 0.45]);
  const flows = new Float32Array([0, 0, 0, 0, 0, 0, 0, 0]);
  const indices = new Uint32Array([0, 2, 1, 0, 3, 2]);
  return { positions, depths, flows, indices };
}
