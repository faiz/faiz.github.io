// Club Velour — Hyper-Detailed Empty After-Hours Velvet, Marble & Onyx Lounge (Shared by WebGL2 & C++20 UV2 GI Baker!)
// Purely architectural after-hours cinema (empty, moody, zero people/explicit props):
// - Deep honed Nero Marquina black marble mirror dancefloor with Art Deco brass border inlays
// - Stepped coffered fluted-walnut ceiling with concealed neon coves, recessed mirror-ball dome & 4 Art Deco chandeliers
// - Hero Backlit Veined Honey-Amber Onyx Bar Wall with 58 sculpted glass bottles, overhead hanging stemware & curved-back velvet barstools
// - Curved tufted crimson velvet banquettes with bolster cushions, candle votives, champagne buckets & wine glasses
// - Draped pleated crimson velvet private cabanas with gold-leaf Art Deco sunburst wall reliefs & brass sconces
// - Sculptural DJ stage with twin turntables, glowing LED mixer, speaker stacks, velvet-rope stanchions & cursive 'Club Velour' neon!

import { ArchMeshBuilder, mulberry32, clamp, resolveArchCollisions, packWorldLightmapUVs } from './archBuilders.js';

export const CLUB_VISTAS = [
  {
    id: 'dancefloor',
    name: 'The Velvet Floor',
    subtitle: 'Honed black marble mirroring the amber onyx bar, chandeliers, and mirror ball',
    pos: [0.0, 10.2],
    startY: 0.0,
    lookAt: [0.0, 2.3, -12.0],
  },
  {
    id: 'bar',
    name: 'Amber Onyx Bar',
    subtitle: 'Backlit veined onyx glowing behind sculpted liquor bottles and hanging stemware',
    pos: [-5.6, -9.4],
    startY: 0.0,
    lookAt: [3.2, 2.0, -14.8],
  },
  {
    id: 'alcoves',
    name: 'Crimson Alcoves',
    subtitle: 'Tufted velvet banquettes, brass votives, and draped arched Art Deco cabanas',
    pos: [-4.4, 2.4],
    startY: 0.0,
    lookAt: [-12.6, 1.8, -3.5],
  },
  {
    id: 'cabana',
    name: 'Private Cabana',
    subtitle: 'Inside a gold-leaf Art Deco velvet sanctuary gazing across the empty reflections',
    pos: [13.5, -0.4],
    startY: 0.34,
    lookAt: [-2.0, 2.0, -0.4],
  },
  {
    id: 'djstage',
    name: 'DJ Stage',
    subtitle: 'From the vinyl console beneath the rose-magenta Club Velour neon script',
    pos: [0.0, 13.8],
    startY: 0.68,
    lookAt: [0.0, 2.5, -8.0],
  },
];

export function buildClubWorldData(atlasRes = 640) {
  const marble = new ArchMeshBuilder(true);
  const velvet = new ArchMeshBuilder(true);
  const walnut = new ArchMeshBuilder(true);
  const carpet = new ArchMeshBuilder(true);
  const decoMural = new ArchMeshBuilder(true);
  const brass = new ArchMeshBuilder(false);      // Fine polished brass moldings, chandeliers, barstools, stemware
  const bottle = new ArchMeshBuilder(false);     // Glossy sculpted glass liquor bottles & wine glasses
  const emissive = new ArchMeshBuilder(false);   // Neon tubes, chandelier globes, votives, bar bake emitter
  const mirrorball = new ArchMeshBuilder(false); // Dynamic spinning faceted mirror ball
  const onyxPanel = new ArchMeshBuilder(false);  // Textured backlit honey-amber alabaster onyx slab
  const neonSign = new ArchMeshBuilder(false);   // Textured hand-bent cursive 'Club Velour' neon

  const boxColliders = [];
  const cylColliders = [];
  const addBoxCol = (cx, cz, sx, sz, minY = 0, maxY = 8) => {
    boxColliders.push({ x0: cx - sx * 0.5, x1: cx + sx * 0.5, z0: cz - sz * 0.5, z1: cz + sz * 0.5, minY, maxY });
  };

  const H = 5.4;
  const TIER_Y = 0.34;
  const STAGE_Y = 0.68;
  const WATER_Y = 0.014;
  const rng = mulberry32(4207);

  const brassGold = [0.76, 0.54, 0.16];
  const darkBrass = [0.42, 0.28, 0.09];
  const darkMetal = [0.025, 0.024, 0.028];
  const crimsonVel = [0.96, 0.44, 0.48];
  const deepVel = [0.78, 0.34, 0.38];
  const neonRose = [22.0, 4.4, 13.5];
  const neonViolet = [12.5, 3.8, 22.0];
  const neonAmber = [22.0, 12.2, 4.2];

  // =========================================================================
  // 1. HONED NERO MARQUINA BLACK MARBLE FLOOR + ART DECO BRASS BORDER INLAYS
  // =========================================================================
  marble.addBox(0, -0.15, 0, 15.4, 0.30, 29.0, [0.32, 0.30, 0.34], 0.36);

  // Geometric Art Deco brass inlay lines embedded flush in the obsidian dancefloor!
  for (const [bx, bz, sw, sl] of [
    [0, -11.4, 12.6, 0.08], [0, 10.0, 12.6, 0.08],
    [-6.3, -0.7, 0.08, 21.4], [6.3, -0.7, 0.08, 21.4],
    [0, -9.8, 9.8, 0.045], [0, 8.4, 9.8, 0.045],
    [-4.9, -0.7, 0.045, 18.2], [4.9, -0.7, 0.045, 18.2],
  ]) {
    brass.addBox(bx, 0.008, bz, sw, 0.012, sl, brassGold, 1.0);
  }

  // Raised East & West Art-Deco Carpeted VIP Terraces (y = 0.34m) with marble risers & warm LED under-nosings
  for (const side of [-1, 1]) {
    carpet.addBox(side * 12.2, TIER_Y - 0.17, 0, 9.6, 0.34, 34.4, [0.76, 0.68, 0.72], 0.56);
    marble.addBox(side * 7.36, TIER_Y * 0.5, 0, 0.24, TIER_Y, 24.4, [0.30, 0.28, 0.32], 0.5);
    brass.addBox(side * 7.22, TIER_Y - 0.02, 0, 0.06, 0.045, 24.4, brassGold, 0.8);
    emissive.addTube([side * 7.21, TIER_Y - 0.075, -12.0], [side * 7.21, TIER_Y - 0.075, 12.0], 0.018, 6, [11.0, 3.6, 7.0]);
  }

  // =========================================================================
  // 2. ENCLOSURE WALLS, DEEP COFFERED WALNUT CEILING & ART DECO CHANDELIERS
  // =========================================================================
  walnut.addBox(-17.0, H * 0.5, 0, 0.6, H + 0.6, 36.4, [0.44, 0.34, 0.28], 0.42);
  walnut.addBox(17.0, H * 0.5, 0, 0.6, H + 0.6, 36.4, [0.44, 0.34, 0.28], 0.42);
  walnut.addBox(0, H * 0.5, -18.0, 34.6, H + 0.6, 0.6, [0.44, 0.34, 0.28], 0.42);
  walnut.addBox(0, H * 0.5, 18.0, 34.6, H + 0.6, 0.6, [0.44, 0.34, 0.28], 0.42);
  // Baseboard brass trim around outer walls
  brass.addBox(0, 0.14, -17.65, 34.0, 0.24, 0.06, darkBrass, 0.8);
  brass.addBox(0, 0.14, 17.65, 34.0, 0.24, 0.06, darkBrass, 0.8);

  // Main upper ceiling slab + deep stepped coffered ceiling beams framing the central dancefloor!
  walnut.addBox(0, H + 0.15, 0, 34.6, 0.30, 36.4, [0.36, 0.28, 0.24], 0.38);

  // Dropped perimeter walnut soffits creating a sumptuous stepped coffer cavity over the dancefloor!
  walnut.addBox(-11.8, H - 0.38, 0, 10.6, 0.76, 35.6, [0.42, 0.33, 0.27], 0.40);
  walnut.addBox(11.8, H - 0.38, 0, 10.6, 0.76, 35.6, [0.42, 0.33, 0.27], 0.40);
  walnut.addBox(0, H - 0.38, -14.2, 13.4, 0.76, 7.6, [0.42, 0.33, 0.27], 0.40);
  walnut.addBox(0, H - 0.38, 14.4, 13.4, 0.76, 7.2, [0.42, 0.33, 0.27], 0.40);

  // Sculpted transverse coffer ribs + brushed brass edge trim across dancefloor ceiling!
  for (const rz of [-6.0, -1.0, 4.0, 8.8]) {
    walnut.addBox(0, H - 0.24, rz, 13.2, 0.44, 0.38, [0.38, 0.30, 0.25], 0.5);
    brass.addBox(0, H - 0.47, rz, 13.2, 0.04, 0.42, brassGold, 0.8);
  }
  // Brass inner coffer cornice molding + concealed magenta/violet neon cove light tubes!
  brass.addBox(-6.52, H - 0.74, 0.2, 0.12, 0.08, 21.4, brassGold, 0.8);
  brass.addBox(6.52, H - 0.74, 0.2, 0.12, 0.08, 21.4, brassGold, 0.8);
  brass.addBox(0, H - 0.74, -10.45, 13.1, 0.08, 0.12, brassGold, 0.8);
  brass.addBox(0, H - 0.74, 10.85, 13.1, 0.08, 0.12, brassGold, 0.8);

  emissive.addTube([-6.35, H - 0.60, -10.2], [-6.35, H - 0.60, 10.6], 0.046, 6, neonRose);
  emissive.addTube([6.35, H - 0.60, -10.2], [6.35, H - 0.60, 10.6], 0.046, 6, neonRose);
  emissive.addTube([-6.35, H - 0.60, -10.2], [6.35, H - 0.60, -10.2], 0.046, 6, neonViolet);
  emissive.addTube([-6.35, H - 0.60, 10.6], [6.35, H - 0.60, 10.6], 0.046, 6, neonViolet);

  // Recessed circular brass mirror-ball dome + spinning faceted chrome mirror ball!
  brass.addCylinder(0, H - 0.22, 0, 1.35, 1.15, 0.20, 20, darkBrass, 0.8, true);
  emissive.addTube([-0.9, H - 0.18, -0.9], [0.9, H - 0.18, -0.9], 0.025, 6, neonRose);
  emissive.addTube([-0.9, H - 0.18, 0.9], [0.9, H - 0.18, 0.9], 0.025, 6, neonViolet);
  brass.addCylinder(0, 4.45, 0, 0.032, 0.032, 0.95, 8, brassGold, 1.0);
  mirrorball.addFacetedSphere(0, 0, 0, 0.56, 14, 24, [0.96, 0.94, 1.0]);

  // 4 Sculptural Art Deco Tiered Brass & Frosted-Glass Chandeliers framing the dancefloor!
  const addChandelier = (cx, cz) => {
    const topY = H - 0.15;
    brass.addCylinder(cx, topY - 0.85, cz, 0.025, 0.025, 0.85, 8, brassGold);
    brass.addCylinder(cx, topY - 0.92, cz, 0.62, 0.62, 0.06, 16, brassGold, 0.8, true);
    brass.addCylinder(cx, topY - 1.24, cz, 0.42, 0.42, 0.05, 14, brassGold, 0.8, true);
    // Ring of glowing warm-amber frosted Art Deco glass rods & globes!
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const gx = cx + Math.cos(a) * 0.54, gz = cz + Math.sin(a) * 0.54;
      brass.addTube([gx, topY - 0.92, gz], [gx, topY - 1.15, gz], 0.012, 4, brassGold);
      emissive.addCylinder(gx, topY - 1.30, gz, 0.042, 0.042, 0.24, 6, [13.5, 8.4, 3.6], 1.0, true);
    }
    emissive.addFacetedSphere(cx, topY - 1.44, cz, 0.12, 6, 10, [14.5, 9.2, 4.2]);
  };
  addChandelier(-4.0, -5.8);
  addChandelier(4.0, -5.8);
  addChandelier(-4.0, 5.2);
  addChandelier(4.0, 5.2);

  // 4 Sculptural Fluted Walnut Columns with Stepped Black Marble Plinths, Brass Collars & Glass Sconces!
  for (const [cx, cz] of [[-6.55, -8.8], [6.55, -8.8], [-6.55, 8.8], [6.55, 8.8]]) {
    marble.addBox(cx, 0.24, cz, 1.12, 0.48, 1.12, [0.24, 0.22, 0.26], 0.6);
    brass.addBox(cx, 0.51, cz, 1.18, 0.06, 1.18, brassGold, 0.8);
    walnut.addCylinder(cx, 0.54, cz, 0.44, 0.42, H - 1.28, 16, [0.54, 0.42, 0.34], 0.55);
    brass.addCylinder(cx, H - 0.78, cz, 0.46, 0.56, 0.18, 16, brassGold, 0.7, true);
    // Art Deco fluted brass & warm-amber glass sconces on inner faces of each column
    const inX = cx < 0 ? cx + 0.47 : cx - 0.47;
    brass.addBox(inX, 1.72, cz, 0.10, 0.08, 0.18, brassGold);
    brass.addBox(inX, 3.32, cz, 0.10, 0.08, 0.18, brassGold);
    emissive.addBox(inX, 2.52, cz, 0.07, 1.50, 0.10, neonAmber);
    cylColliders.push({ x: cx, z: cz, r: 0.62, minY: 0, maxY: H });
  }

  // =========================================================================
  // 3. HERO BACKLIT HONEY-AMBER ONYX COCKTAIL BAR (North End, z = -12.6 .. -17.4)
  // =========================================================================
  const barZ = -13.3;
  // Curved/stepped fluted walnut bar front + polished black marble counter + brass kick-rail & armrest!
  walnut.addBox(0, 0.52, barZ, 11.4, 1.04, 0.96, [0.46, 0.34, 0.26], 0.55);
  // Decorative vertical brass fluting ribs along bar apron
  for (let bx = -5.4; bx <= 5.4; bx += 0.45) {
    brass.addBox(bx, 0.52, barZ + 0.49, 0.032, 0.96, 0.03, darkBrass);
  }
  marble.addBox(0, 1.09, barZ + 0.12, 11.9, 0.11, 1.26, [0.34, 0.31, 0.36], 0.55);
  brass.addTube([-5.85, 0.22, barZ + 0.68], [5.85, 0.22, barZ + 0.68], 0.026, 8, brassGold);
  for (let fx = -5.2; fx <= 5.2; fx += 1.73) {
    brass.addTube([fx, 0.22, barZ + 0.48], [fx, 0.22, barZ + 0.68], 0.018, 6, brassGold);
    brass.addTube([fx, 0.0, barZ + 0.68], [fx, 0.22, barZ + 0.68], 0.018, 6, brassGold);
  }
  emissive.addTube([-5.75, 1.01, barZ + 0.62], [5.75, 1.01, barZ + 0.62], 0.020, 6, neonAmber);
  addBoxCol(0, barZ - 0.8, 12.2, 3.0, 0, 3.0);

  // Backlit Veined Honey-Amber Onyx Wall (z = -17.15) + Subtle Warm C++ GI Area Emitter!
  // Visual slab: rich photographic veined alabaster onyx (`onyxPanel`), framed in brushed brass!
  brass.addBox(0, 2.25, -17.28, 10.2, 2.75, 0.16, darkBrass, 0.5);
  onyxPanel.addQuadUV(
    [-4.95, 0.96, -17.16],
    [4.95, 0.96, -17.16],
    [4.95, 3.52, -17.16],
    [-4.95, 3.52, -17.16],
    0, 0, 1, 1,
    [1.0, 0.92, 0.80]
  );
  // Warm amber C++ GI strip emitter recessed right behind the onyx frame (bounces rich golden light across bar & floor!)
  emissive.addBox(0, 2.24, -17.22, 9.6, 2.35, 0.03, [8.5, 4.6, 1.4]);
  // Lower bar back-cabinet walnut sideboard
  walnut.addBox(0, 0.48, -16.85, 10.6, 0.96, 0.82, [0.38, 0.28, 0.22], 0.5);
  marble.addBox(0, 0.98, -16.82, 10.8, 0.06, 0.88, [0.30, 0.28, 0.32], 0.5);

  // 3 Floating Brass Liquor Shelves + 58 Multi-Part Sculpted Glass Liquor Bottles (varied shapes & amber/emerald/ruby tints!)
  const bottleColors = [
    [0.18, 0.06, 0.015], // Aged bourbon amber
    [0.03, 0.12, 0.045], // Emerald botanical gin
    [0.16, 0.018, 0.03], // Ruby aperitif
    [0.06, 0.04, 0.025], // Dark rum / scotch
    [0.24, 0.14, 0.035], // Golden chartreuse / cognac
    [0.10, 0.12, 0.14],  // Crystal vodka decanter
  ];
  for (let tier = 0; tier < 3; tier++) {
    const sy = 1.32 + tier * 0.68;
    brass.addBox(0, sy, -16.72, 9.6, 0.042, 0.44, brassGold, 0.9);
    // Vertical brass shelf support rods
    for (const rx of [-4.4, -1.5, 1.5, 4.4]) {
      brass.addTube([rx, 0.98, -16.54], [rx, 3.60, -16.54], 0.015, 6, darkBrass);
    }
    const count = 19;
    for (let b = 0; b < count; b++) {
      const bx = -4.50 + b * 0.50 + (rng() - 0.5) * 0.10;
      const bz = -16.68 + (rng() - 0.5) * 0.16;
      const r = 0.038 + rng() * 0.018;
      const bH = 0.16 + rng() * 0.11;
      const nH = 0.07 + rng() * 0.07;
      const bCol = bottleColors[(b + tier * 2) % bottleColors.length];
      bottle.addBottle(bx, sy + 0.022, bz, r, bH, nH, bCol);
      // Tiny brass cap on bottle top
      brass.addCylinder(bx, sy + 0.022 + bH + 0.055 + nH, bz, r * 0.34, r * 0.34, 0.022, 6, brassGold);
    }
  }

  // Sculptural Suspended Overhead Brass Bar Canopy + Hanging Upside-Down Martini/Wine Stemware!
  walnut.addBox(0, 3.92, barZ - 0.15, 12.2, 0.44, 1.85, [0.40, 0.30, 0.24], 0.45);
  brass.addBox(0, 3.69, barZ - 0.15, 12.3, 0.045, 1.90, brassGold);
  emissive.addTube([-5.8, 3.67, barZ + 0.68], [5.8, 3.67, barZ + 0.68], 0.026, 6, neonAmber);
  // Hanging brass wine-glass rails & 22 suspended stemware silhouettes beneath the bar canopy!
  for (let gx = -4.6; gx <= 4.6; gx += 0.44) {
    brass.addTube([gx, 3.68, barZ - 0.55], [gx, 3.45, barZ - 0.55], 0.008, 4, brassGold);
    // Upside-down martini glass stem & flared crystal cone
    bottle.addCylinder(gx, 3.30, barZ - 0.55, 0.055, 0.008, 0.10, 8, [0.42, 0.44, 0.48]);
    bottle.addCylinder(gx, 3.40, barZ - 0.55, 0.008, 0.008, 0.07, 6, [0.42, 0.44, 0.48]);
  }

  // Bar-top after-hours cocktail storytelling props (brass shaker, champagne bucket, wine glasses, candles!)
  for (const [px, pz] of [[-3.4, barZ + 0.18], [-0.4, barZ + 0.22], [2.8, barZ + 0.15], [4.4, barZ + 0.20]]) {
    // Brass votive candle on bar
    brass.addCylinder(px, 1.15, pz, 0.048, 0.042, 0.07, 8, brassGold, 1.0, true);
    emissive.addCylinder(px, 1.22, pz, 0.024, 0.024, 0.06, 6, [14.0, 7.6, 2.2], 1.0, true);
    // Crystal wine glass beside it
    bottle.addCylinder(px + 0.24, 1.15, pz - 0.08, 0.036, 0.008, 0.012, 8, [0.38, 0.40, 0.44], 1.0, true);
    bottle.addCylinder(px + 0.24, 1.16, pz - 0.08, 0.007, 0.007, 0.10, 6, [0.38, 0.40, 0.44]);
    bottle.addCylinder(px + 0.24, 1.26, pz - 0.08, 0.012, 0.042, 0.09, 8, [0.28, 0.06, 0.08]);
  }
  // Brushed brass cocktail shaker & ice bucket at center of bar
  brass.addCylinder(-1.4, 1.15, barZ - 0.10, 0.042, 0.036, 0.21, 10, brassGold, 1.0, true);
  brass.addCylinder(1.2, 1.15, barZ - 0.08, 0.10, 0.125, 0.22, 12, brassGold, 1.0, true);
  bottle.addBottle(1.2, 1.24, barZ - 0.08, 0.042, 0.18, 0.11, [0.04, 0.13, 0.05]);

  // 7 Sculpted Luxury Mid-Century Brass & Crimson Velvet Barstools (with curved velvet backrests & footrest rings!)
  for (let i = 0; i < 7; i++) {
    const sx = -4.5 + i * 1.5;
    const sz = barZ + 1.22 + (i % 2 === 0 ? 0.04 : -0.03);
    const stoolRot = (i % 3 - 1) * 0.16; // Slightly swiveled like guests just left!
    // Weighted brass pedestal base, slender fluted column, brass footring
    brass.addCylinder(sx, 0, sz, 0.24, 0.22, 0.035, 14, brassGold, 0.8, true);
    brass.addCylinder(sx, 0.035, sz, 0.042, 0.034, 0.72, 10, brassGold, 0.8);
    // Footrest ring at y = 0.28
    for (let r = 0; r < 10; r++) {
      const a0 = (r / 10) * Math.PI * 2, a1 = ((r + 1) / 10) * Math.PI * 2;
      brass.addTube([sx + Math.cos(a0) * 0.20, 0.28, sz + Math.sin(a0) * 0.20], [sx + Math.cos(a1) * 0.20, 0.28, sz + Math.sin(a1) * 0.20], 0.012, 4, brassGold);
    }
    // Plush tufted crimson velvet seat cushion + brass underside bezel
    brass.addCylinder(sx, 0.73, sz, 0.235, 0.235, 0.03, 14, brassGold, 0.8, true);
    velvet.addCylinder(sx, 0.76, sz, 0.23, 0.225, 0.10, 14, crimsonVel, 1.0, true);
    // Curved velvet low backrest supported by twin brass struts!
    const cR = Math.cos(stoolRot), sR = Math.sin(stoolRot);
    const bOffX = sR * 0.21, bOffZ = cR * 0.21;
    brass.addTube([sx + bOffX - cR * 0.12, 0.76, sz + bOffZ + sR * 0.12], [sx + bOffX - cR * 0.12, 1.06, sz + bOffZ + sR * 0.12], 0.014, 5, brassGold);
    brass.addTube([sx + bOffX + cR * 0.12, 0.76, sz + bOffZ - sR * 0.12], [sx + bOffX + cR * 0.12, 1.06, sz + bOffZ - sR * 0.12], 0.014, 5, brassGold);
    velvet.addBox(sx + bOffX, 1.04, sz + bOffZ, 0.42, 0.22, 0.08, crimsonVel, 1.0, stoolRot);
    cylColliders.push({ x: sx, z: sz, r: 0.34, minY: 0, maxY: 1.2 });
  }

  // Flanking Gold-Leaf Art Deco Sunburst Wall Reliefs beside the Onyx Bar!
  for (const sx of [-7.6, 7.6]) {
    brass.addBox(sx, 2.35, -17.64, 2.68, 2.68, 0.10, darkBrass);
    decoMural.addQuadUV([sx - 1.24, 1.11, -17.56], [sx + 1.24, 1.11, -17.56], [sx + 1.24, 3.59, -17.56], [sx - 1.24, 3.59, -17.56], 0, 0, 1, 1, [0.95, 0.90, 0.82]);
  }

  // =========================================================================
  // 4. CURVED TUFTED VELVET BANQUETTES, DRAPED CABANAS & ART DECO RELIEFS
  // =========================================================================
  const cabanaZ = [-7.8, -0.4, 7.0];
  for (const side of [-1, 1]) {
    const faceSign = -side;
    const archX = side * 11.8;

    // VIP Terrace Overhead Neon Cove Strip
    emissive.addTube([side * 9.5, H - 0.84, -10.8], [side * 9.5, H - 0.84, 10.4], 0.036, 6, neonRose);

    // Velvet-rope brass stanchions flanking terrace steps!
    for (const sz of [-11.8, -10.0, 10.0, 11.8]) {
      const sx = side * 7.55;
      brass.addCylinder(sx, TIER_Y, sz, 0.15, 0.13, 0.04, 10, brassGold, 1.0, true);
      brass.addCylinder(sx, TIER_Y + 0.04, sz, 0.026, 0.026, 0.88, 8, brassGold);
      brass.addFacetedSphere(sx, TIER_Y + 0.95, sz, 0.045, 6, 8, brassGold);
    }
    // Draped crimson velvet rope between south stanchions
    velvet.addTube([side * 7.55, TIER_Y + 0.84, 10.0], [side * 7.55, TIER_Y + 0.62, 10.9], 0.025, 6, crimsonVel);
    velvet.addTube([side * 7.55, TIER_Y + 0.62, 10.9], [side * 7.55, TIER_Y + 0.84, 11.8], 0.025, 6, crimsonVel);

    for (let ci = 0; ci < cabanaZ.length; ci++) {
      const cz = cabanaZ[ci];

      // Fluted walnut arched cabana partition wall + brass arch trim!
      walnut.addArchWall(archX, TIER_Y, cz, 7.2, H - TIER_Y - 0.72, 0.56, 3.7, 2.35, 1.25, Math.PI * 0.5, [0.54, 0.42, 0.34], 0.45, false, 14);
      walnut.addBox(side * 14.4, (H + TIER_Y) * 0.5, cz - 3.6, 5.2, H - TIER_Y, 0.42, [0.46, 0.35, 0.28], 0.45);
      addBoxCol(side * 14.4, cz - 3.6, 5.2, 0.55, 0, H);
      addBoxCol(archX, cz - 2.75, 0.65, 1.75, 0, H);
      addBoxCol(archX, cz + 2.75, 0.65, 1.75, 0, H);

      // Heavy sculpted pleated crimson velvet curtains framing the arched entrance!
      velvet.addDrapedCurtain(archX + faceSign * 0.36, cz - 2.02, archX + faceSign * 0.36, cz - 1.05, H - 0.95, TIER_Y + 0.02, 7, 0.075, crimsonVel, 0.85);
      velvet.addDrapedCurtain(archX + faceSign * 0.36, cz + 1.05, archX + faceSign * 0.36, cz + 2.02, H - 0.95, TIER_Y + 0.02, 7, 0.075, crimsonVel, 0.85);
      // Gold brass curtain tie-back rings
      brass.addBox(archX + faceSign * 0.40, TIER_Y + 1.42, cz - 1.56, 0.14, 0.06, 0.44, brassGold);
      brass.addBox(archX + faceSign * 0.40, TIER_Y + 1.42, cz + 1.56, 0.14, 0.06, 0.44, brassGold);

      // Inside Private Cabana: plush tufted crimson daybed + bolster pillows + gold-leaf Art Deco relief + warm wall sconces!
      const bedX = side * 15.1;
      walnut.addBox(bedX, TIER_Y + 0.10, cz, 2.30, 0.20, 3.90, [0.36, 0.26, 0.20], 0.6);
      velvet.addBox(bedX, TIER_Y + 0.34, cz, 2.15, 0.32, 3.70, crimsonVel, 0.85);
      velvet.addBox(side * 16.2, TIER_Y + 0.96, cz, 0.46, 0.96, 3.80, deepVel, 0.85);
      // Velvet cylindrical bolster pillows on each end of the daybed
      velvet.addCylinder(bedX + faceSign * 0.12, TIER_Y + 0.50, cz - 1.45, 0.15, 0.15, 0.68, 10, [0.68, 0.08, 0.12], 1.0, true);
      velvet.addCylinder(bedX + faceSign * 0.12, TIER_Y + 0.50, cz + 1.45, 0.15, 0.15, 0.68, 10, [0.68, 0.08, 0.12], 1.0, true);
      // Framed Art Deco gold-leaf sunburst wall mural inside EVERY cabana!
      const artX = side * 16.64;
      brass.addBox(artX, TIER_Y + 2.28, cz, 0.08, 1.88, 2.38, darkBrass);
      if (side === -1) {
        decoMural.addQuadUV([artX + 0.06, TIER_Y + 1.40, cz + 1.12], [artX + 0.06, TIER_Y + 1.40, cz - 1.12], [artX + 0.06, TIER_Y + 3.16, cz - 1.12], [artX + 0.06, TIER_Y + 3.16, cz + 1.12], 0, 0, 1, 1, [0.95, 0.90, 0.82]);
      } else {
        decoMural.addQuadUV([artX - 0.06, TIER_Y + 1.40, cz - 1.12], [artX - 0.06, TIER_Y + 1.40, cz + 1.12], [artX - 0.06, TIER_Y + 3.16, cz + 1.12], [artX - 0.06, TIER_Y + 3.16, cz - 1.12], 0, 0, 1, 1, [0.95, 0.90, 0.82]);
      }
      // Subtle rose-amber indirect valance glow inside cabana
      emissive.addTube([side * 16.52, TIER_Y + 3.45, cz - 1.45], [side * 16.52, TIER_Y + 3.45, cz + 1.45], 0.030, 6, ci === 1 ? neonAmber : neonRose);
      addBoxCol(bedX, cz, 2.35, 3.85, 0, 1.6);

      // Front VIP Terrace Curved Diamond-Tufted Crimson Banquette + Marble Cocktail Table + Candle & Champagne Bucket!
      const boothX = side * 9.45;
      const startAng = side === -1 ? Math.PI * 0.42 : -Math.PI * 0.58;
      const endAng = side === -1 ? Math.PI * 1.58 : Math.PI * 0.58;
      velvet.addCurvedBanquette(boothX, TIER_Y, cz, 1.12, 1.88, 0.48, 1.24, startAng, endAng, 16, crimsonVel, 0.95);
      // Decorative velvet throw cushions tucked inside the curved banquette
      velvet.addBox(boothX + side * 1.40, TIER_Y + 0.64, cz - 0.58, 0.24, 0.34, 0.34, [0.30, 0.03, 0.08], 1.0, 0.4, 0.2, 0.15 * side);
      velvet.addBox(boothX + side * 1.40, TIER_Y + 0.64, cz + 0.58, 0.24, 0.34, 0.34, [0.30, 0.03, 0.08], 1.0, -0.35, -0.18, 0.15 * side);

      // Cocktail table: weighted brass base, slender stem, honed black marble top with brass bezel!
      const tblX = boothX + faceSign * 0.22;
      brass.addCylinder(tblX, TIER_Y, cz, 0.30, 0.09, 0.60, 14, brassGold, 0.8, true);
      brass.addCylinder(tblX, TIER_Y + 0.58, cz, 0.68, 0.68, 0.032, 16, brassGold, 0.8, true);
      marble.addCylinder(tblX, TIER_Y + 0.60, cz, 0.65, 0.65, 0.035, 16, [0.34, 0.32, 0.36], 0.8, true);
      // Brass-rimmed glowing votive candle + chilled champagne bucket + twin wine glasses!
      brass.addCylinder(tblX, TIER_Y + 0.635, cz, 0.052, 0.044, 0.08, 10, brassGold, 1.0, true);
      emissive.addCylinder(tblX, TIER_Y + 0.70, cz, 0.028, 0.028, 0.075, 8, [14.0, 7.6, 2.2], 1.0, true);
      brass.addCylinder(tblX + faceSign * 0.26, TIER_Y + 0.635, cz - 0.22, 0.085, 0.11, 0.19, 10, brassGold, 1.0, true);
      bottle.addBottle(tblX + faceSign * 0.26, TIER_Y + 0.71, cz - 0.22, 0.038, 0.15, 0.09, [0.04, 0.13, 0.05]);
      bottle.addCylinder(tblX - faceSign * 0.22, TIER_Y + 0.635, cz + 0.24, 0.034, 0.008, 0.012, 8, [0.40, 0.42, 0.46], 1.0, true);
      bottle.addCylinder(tblX - faceSign * 0.22, TIER_Y + 0.645, cz + 0.24, 0.007, 0.007, 0.095, 6, [0.40, 0.42, 0.46]);
      bottle.addCylinder(tblX - faceSign * 0.22, TIER_Y + 0.74, cz + 0.24, 0.012, 0.038, 0.08, 8, [0.26, 0.05, 0.07]);
      cylColliders.push({ x: tblX, z: cz, r: 0.72, minY: 0, maxY: 1.4 });
    }
  }

  // =========================================================================
  // 5. ELEVATED DJ STAGE, VINYL CONSOLE, SPEAKERS & CURSIVE 'CLUB VELOUR' NEON!
  // =========================================================================
  const stZ = 14.4;
  carpet.addBox(0, STAGE_Y - 0.34, stZ, 12.6, STAGE_Y, 6.4, [0.76, 0.68, 0.72], 0.55);
  marble.addBox(0, STAGE_Y * 0.25, stZ - 3.45, 5.2, STAGE_Y * 0.5, 0.68, [0.32, 0.30, 0.34], 0.5);
  brass.addBox(0, STAGE_Y - 0.02, stZ - 3.16, 12.6, 0.045, 0.08, brassGold);
  emissive.addTube([-6.2, STAGE_Y - 0.08, stZ - 3.18], [6.2, STAGE_Y - 0.08, stZ - 3.18], 0.022, 6, neonViolet);

  // Sculptural fluted walnut & brass DJ console booth
  walnut.addBox(0, STAGE_Y + 0.58, stZ - 1.35, 3.8, 1.16, 1.02, [0.46, 0.34, 0.26], 0.55);
  marble.addBox(0, STAGE_Y + 1.18, stZ - 1.35, 3.96, 0.07, 1.12, [0.28, 0.26, 0.30], 0.6);
  brass.addBox(0, STAGE_Y + 0.58, stZ - 1.88, 3.84, 0.05, 0.05, brassGold);
  emissive.addBox(0, STAGE_Y + 0.84, stZ - 1.88, 2.8, 0.05, 0.04, neonRose);

  // Twin vinyl turntables (platters, brass tonearms, vinyl records) + glowing central LED mixer!
  for (const dx of [-0.95, 0.95]) {
    brass.addBox(dx, STAGE_Y + 1.24, stZ - 1.35, 0.54, 0.06, 0.44, darkMetal);
    brass.addCylinder(dx - 0.04, STAGE_Y + 1.27, stZ - 1.35, 0.17, 0.17, 0.025, 16, darkMetal, 1.0, true);
    brass.addCylinder(dx - 0.04, STAGE_Y + 1.296, stZ - 1.35, 0.048, 0.048, 0.008, 10, [0.65, 0.12, 0.16], 1.0, true);
    brass.addTube([dx + 0.18, STAGE_Y + 1.30, stZ - 1.50], [dx + 0.09, STAGE_Y + 1.31, stZ - 1.24], 0.008, 5, brassGold);
  }
  brass.addBox(0, STAGE_Y + 1.25, stZ - 1.35, 0.68, 0.07, 0.48, darkMetal);
  emissive.addBox(-0.14, STAGE_Y + 1.295, stZ - 1.35, 0.06, 0.015, 0.28, [3.0, 12.0, 10.5]);
  emissive.addBox(0.0, STAGE_Y + 1.295, stZ - 1.35, 0.06, 0.015, 0.28, neonRose);
  emissive.addBox(0.14, STAGE_Y + 1.295, stZ - 1.35, 0.06, 0.015, 0.28, neonAmber);

  // Twin Matte-Black Club Monitor Speaker Stacks with Brass Woofer Rings flanking DJ booth!
  for (const sx of [-3.4, 3.4]) {
    walnut.addBox(sx, STAGE_Y + 0.85, stZ - 1.15, 1.05, 1.70, 0.85, [0.16, 0.14, 0.15], 0.6, sx < 0 ? 0.22 : -0.22);
    const rot = sx < 0 ? 0.22 : -0.22;
    const fx = sx - Math.sin(rot) * 0.44, fz = stZ - 1.15 - Math.cos(rot) * 0.44;
    brass.addBox(fx, STAGE_Y + 0.56, fz, 0.56, 0.56, 0.04, darkBrass, 1.0, rot);
    brass.addBox(fx, STAGE_Y + 1.24, fz, 0.44, 0.44, 0.04, brassGold, 1.0, rot);
    addBoxCol(sx, stZ - 1.15, 1.15, 0.95, 0, 3.0);
  }
  addBoxCol(0, stZ - 1.35, 4.0, 1.25, 0, 2.5);

  // Back DJ Stage Wall: Framed Art Deco Gold-Leaf Reliefs + Glowing Hand-Bent Cursive 'Club Velour' Neon Sign!
  for (const ax of [-4.6, 4.6]) {
    brass.addBox(ax, STAGE_Y + 2.15, 17.64, 2.55, 2.55, 0.10, darkBrass);
    decoMural.addQuadUV([ax + 1.18, STAGE_Y + 0.98, 17.56], [ax - 1.18, STAGE_Y + 0.98, 17.56], [ax - 1.18, STAGE_Y + 3.32, 17.56], [ax + 1.18, STAGE_Y + 3.32, 17.56], 0, 0, 1, 1, [0.95, 0.90, 0.82]);
  }
  // Iconic Glowing Rose-Magenta Cursive 'Club Velour' Neon Script centered behind DJ booth (facing -Z toward dancefloor!)
  neonSign.addQuadUV(
    [2.85, STAGE_Y + 1.35, 17.48],
    [-2.85, STAGE_Y + 1.35, 17.48],
    [-2.85, STAGE_Y + 3.55, 17.48],
    [2.85, STAGE_Y + 3.55, 17.48],
    0, 0, 1, 1,
    [1.0, 0.95, 0.98]
  );
  // Subtle emissive tubes behind neon script so it casts true rose-pink C++ multi-bounce GI onto DJ stage & floor!
  emissive.addTube([-2.3, STAGE_Y + 2.45, 17.56], [2.3, STAGE_Y + 2.45, 17.56], 0.055, 6, neonRose);

  // =========================================================================
  // 6. PLANAR BLACK MARBLE MIRROR, NAVIGATION & UV2 PACKING
  // =========================================================================
  const waterGeo = buildClubMarbleMirror(WATER_Y);
  const bounds = { minX: -16.2, maxX: 16.2, minZ: -17.0, maxZ: 17.0 };

  function getGroundInfo(x, z) {
    if (Math.abs(x) >= 7.25) return { y: TIER_Y, surface: 'carpet' };
    if (z >= 11.2 && Math.abs(x) <= 6.3) return { y: STAGE_Y, surface: 'carpet' };
    if (z >= 10.6 && z < 11.2 && Math.abs(x) <= 2.6) return { y: STAGE_Y * 0.5, surface: 'marble' };
    return { y: 0.0, surface: 'marble' };
  }

  function floorGridFn() {
    return { y: 0.0, nx: 0, ny: 1, nz: 0 };
  }

  const meshes = [
    { key: 'marble', arrays: marble.toArrays(), material: 'marble', bakeAlbedo: [0.10, 0.09, 0.11], castShadow: true, isFloor: true },
    { key: 'velvet', arrays: velvet.toArrays(), material: 'velvet', bakeAlbedo: [0.34, 0.05, 0.07], castShadow: true },
    { key: 'walnut', arrays: walnut.toArrays(), material: 'walnut', bakeAlbedo: [0.18, 0.11, 0.08], castShadow: true },
    { key: 'carpet', arrays: carpet.toArrays(), material: 'carpet', bakeAlbedo: [0.22, 0.07, 0.10], castShadow: true, isFloor: true },
    { key: 'deco_mural', arrays: decoMural.toArrays(), material: 'deco_mural', bakeAlbedo: [0.28, 0.20, 0.10], castShadow: false },
    { key: 'brass', arrays: brass.toArrays(), material: 'brass', bakeAlbedo: [0.55, 0.38, 0.14], castShadow: true, lightmap: false },
    { key: 'bottle', arrays: bottle.toArrays(), material: 'bottle', bakeAlbedo: [0.16, 0.12, 0.08], castShadow: false, lightmap: false },
    { key: 'emissive', arrays: emissive.toArrays(), material: 'emissive', bakeAlbedo: [12.0, 5.0, 8.0], emissive: true, castShadow: false, lightmap: false },
    { key: 'mirrorball', arrays: mirrorball.toArrays(), material: 'mirrorball', bakeAlbedo: [0.85, 0.85, 0.90], castShadow: false, dynamicSpinPos: [0, 4.45, 0], lightmap: false },
    { key: 'onyxPanel', arrays: onyxPanel.toArrays(), emissiveTex: 'onyx', gain: 2.35, blackKey: false, lightmap: false },
    { key: 'neonSign', arrays: neonSign.toArrays(), emissiveTex: 'neon_script', gain: 4.8, blackKey: true, lightmap: false },
  ];

  const lmStats = packWorldLightmapUVs(meshes, atlasRes);

  return {
    id: 'club',
    worldSize: 40.0,
    waterY: WATER_Y,
    waterGeo,
    isMirrorFloor: true,
    vistas: CLUB_VISTAS,
    meshes,
    lmStats,
    navigation: {
      bounds,
      getGroundInfo,
      collide: (x, z, y, r) => resolveArchCollisions(x, z, y, r, boxColliders, cylColliders, bounds),
    },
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
      probeDims: [24, 8, 24],
      previewCam: [0.0, 1.65, 10.2],
      previewLook: [0.0, 2.3, -12.0],
      floorClearance: 0.04,
      sppFloor: 56,
      sppProbe: 72,
      envFlags: 1,
    },
    skyConfig: {
      sunDir: [0.16, 0.95, -0.26],
      sunColor: [1.15, 0.52, 0.85],
      skyZenith: [0.015, 0.008, 0.022],
      skyHorizon: [0.032, 0.012, 0.032],
      skyMie: [0.045, 0.015, 0.040],
      sunDiscColor: [0.0, 0.0, 0.0],
      skyScale: 0.16,
      fogCool: [0.010, 0.004, 0.016],
      fogWarm: [0.040, 0.014, 0.026],
      fogDensity: 0.0024,
      shadowExtent: 18.0,
      shadowFocusDist: 4.0,
      volumetricColor: [0.85, 0.30, 0.56],
      volumetricIntensity: 0.08,
      ssaoStrength: 0.90,
      contrastBoost: 0.88,
      exposureBase: 0.94,
      indoorClubLights: true,
    },
    floorGridFn,
  };
}

function buildClubMarbleMirror(y) {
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
