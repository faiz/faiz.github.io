// Exports the exact shared procedural forest scene geometry + material albedos
// into baker/scene.bin for the custom C++20 SAH-BVH multi-bounce GI path tracer.

import fs from 'node:fs';
import path from 'node:path';
import {
  WORLD_SIZE,
  SUN_DIR,
  WATER_Y,
  getTerrainHeight,
  getTerrainNormal,
  getTerrainMaterials,
} from '../src/world/terrainMath.js';
import { buildForestLayout } from '../src/world/forestLayout.js';
import {
  MeshBuilder,
  buildTerrainGeometry,
  appendTreeToBuilders,
  appendLogToBuilder,
  appendBoulderToBuilder,
  buildFernRosetteTemplate,
} from '../src/world/geometryBuilders.js';

const OUT_PATH = path.resolve('baker/scene.bin');
const LIGHTMAP_RES = 512;

// Physically-based linear diffuse albedos for bounce light accuracy
const ALBEDO = {
  duff: [0.11, 0.072, 0.038],
  moss: [0.055, 0.195, 0.032],
  pebbles: [0.16, 0.145, 0.125],
  rock: [0.15, 0.155, 0.16],
  bark_fir: [0.155, 0.082, 0.046],
  bark_oak: [0.14, 0.145, 0.10],
  bark_birch: [0.56, 0.53, 0.47],
  bark_maple: [0.13, 0.125, 0.095],
  foliage_fir: [0.055, 0.18, 0.038],
  foliage_oak: [0.088, 0.245, 0.042],
  foliage_birch: [0.145, 0.295, 0.055],
  foliage_maple: [0.125, 0.285, 0.045],
  fern: [0.075, 0.24, 0.038],
};

function main() {
  const t0 = Date.now();
  const layout = buildForestLayout();

  // Accumulate flat triangle list: each entry = { v0, v1, v2, albedo, transmittance, flags }
  // Store in typed chunk arrays to stay lean and super fast
  const triChunks = [];
  let totalTris = 0;

  function pushMeshTriangles(arrays, albedoFn, transmittance = 0, flags = 0) {
    const { positions, indices, colors } = arrays;
    const nTris = indices.length / 3;
    const buf = Buffer.allocUnsafe(nTris * 56);
    let off = 0;
    for (let t = 0; t < nTris; t++) {
      const i0 = indices[t * 3] * 3;
      const i1 = indices[t * 3 + 1] * 3;
      const i2 = indices[t * 3 + 2] * 3;

      const x0 = positions[i0], y0 = positions[i0 + 1], z0 = positions[i0 + 2];
      const x1 = positions[i1], y1 = positions[i1 + 1], z1 = positions[i1 + 2];
      const x2 = positions[i2], y2 = positions[i2 + 1], z2 = positions[i2 + 2];

      const alb = albedoFn(x0, y0, z0, x1, y1, z1, x2, y2, z2, colors ? colors[i0] : 1);

      buf.writeFloatLE(x0, off); buf.writeFloatLE(y0, off + 4); buf.writeFloatLE(z0, off + 8);
      buf.writeFloatLE(x1, off + 12); buf.writeFloatLE(y1, off + 16); buf.writeFloatLE(z1, off + 20);
      buf.writeFloatLE(x2, off + 24); buf.writeFloatLE(y2, off + 28); buf.writeFloatLE(z2, off + 32);
      buf.writeFloatLE(alb[0], off + 36); buf.writeFloatLE(alb[1], off + 40); buf.writeFloatLE(alb[2], off + 44);
      buf.writeFloatLE(transmittance, off + 48);
      buf.writeUInt32LE(flags, off + 52);
      off += 56;
    }
    triChunks.push(buf);
    totalTris += nTris;
  }

  // 1. Terrain mesh (144x144 for BVH ray intersection — super fast & exact!)
  const terrain = buildTerrainGeometry(144);
  pushMeshTriangles(
    terrain,
    (x0, y0, z0, x1, y1, z1, x2, y2, z2) => {
      const cx = (x0 + x1 + x2) / 3;
      const cz = (z0 + z1 + z2) / 3;
      const m = getTerrainMaterials(cx, cz);
      const wetDark = 1.0 - m.wetness * 0.42;
      return [
        (m.duff * ALBEDO.duff[0] + m.moss * ALBEDO.moss[0] + m.pebbles * ALBEDO.pebbles[0] + m.rock * ALBEDO.rock[0]) * wetDark,
        (m.duff * ALBEDO.duff[1] + m.moss * ALBEDO.moss[1] + m.pebbles * ALBEDO.pebbles[1] + m.rock * ALBEDO.rock[1]) * wetDark,
        (m.duff * ALBEDO.duff[2] + m.moss * ALBEDO.moss[2] + m.pebbles * ALBEDO.pebbles[2] + m.rock * ALBEDO.rock[2]) * wetDark,
      ];
    },
    0.0,
    2 // flag bit 1 = terrain
  );

  // 2. All Trees (trunks, root buttresses, branches + volumetric canopy foliage cards!)
  const barkBySpecies = { fir: new MeshBuilder(), oak: new MeshBuilder(), birch: new MeshBuilder(), maple: new MeshBuilder() };
  const folBySpecies = { fir: new MeshBuilder(), oak: new MeshBuilder(), birch: new MeshBuilder(), maple: new MeshBuilder() };

  for (const tree of layout.trees) {
    appendTreeToBuilders(tree, barkBySpecies[tree.species], folBySpecies[tree.species], 1);
  }

  for (const sp of ['fir', 'oak', 'birch', 'maple']) {
    const ba = barkBySpecies[sp].toArrays();
    const bAlb = ALBEDO[`bark_${sp}`];
    pushMeshTriangles(ba, () => bAlb, 0.0, 0);

    const fa = folBySpecies[sp].toArrays();
    const fAlb = ALBEDO[`foliage_${sp}`];
    // Real botanical cards (conifer/broadleaf/birch) have ~55-70% open sky between leaves & needles!
    const trans = sp === 'birch' ? 0.74 : sp === 'maple' ? 0.68 : sp === 'oak' ? 0.64 : 0.58;
    pushMeshTriangles(fa, () => fAlb, trans, 1); // flag bit 0 = foliage
  }

  // 3. Fallen Nurse Logs (mossy top blend!)
  const logMB = new MeshBuilder();
  for (const log of layout.logs) appendLogToBuilder(log, logMB);
  pushMeshTriangles(logMB.toArrays(), () => [0.10, 0.15, 0.045], 0.0, 0);

  // 4. Mossy Boulders & Stepping Stones
  const rockMB = new MeshBuilder();
  for (const b of layout.boulders) appendBoulderToBuilder(b, rockMB, false);
  for (const s of layout.steppingStones) appendBoulderToBuilder(s, rockMB, true);
  pushMeshTriangles(rockMB.toArrays(), () => [0.12, 0.16, 0.09], 0.0, 0);

  // 5. Major Sword Fern Rosettes (coarse 5-frond bounce contributors for lush emerald floor bounce!)
  const fernTemplate = buildFernRosetteTemplate(5);
  const fernMB = new MeshBuilder();
  for (let i = 0; i < layout.ferns.length; i += 2) {
    const f = layout.ferns[i];
    const cosY = Math.cos(f.rotY), sinY = Math.sin(f.rotY);
    const base = fernMB.vCount;
    const p = fernTemplate.positions;
    const n = fernTemplate.normals;
    const u = fernTemplate.uvs;
    for (let v = 0; v < p.length / 3; v++) {
      const lx = p[v * 3] * f.scale, ly = p[v * 3 + 1] * f.scale, lz = p[v * 3 + 2] * f.scale;
      fernMB.addVertex(
        f.x + lx * cosY - lz * sinY,
        f.y + ly,
        f.z + lx * sinY + lz * cosY,
        n[v * 3], n[v * 3 + 1], n[v * 3 + 2],
        u[v * 2], u[v * 2 + 1]
      );
    }
    for (let k = 0; k < fernTemplate.indices.length; k += 3) {
      fernMB.addTri(
        base + fernTemplate.indices[k],
        base + fernTemplate.indices[k + 1],
        base + fernTemplate.indices[k + 2]
      );
    }
  }
  pushMeshTriangles(fernMB.toArrays(), () => ALBEDO.fern, 0.55, 1);

  // 6. Exact 512x512 terrain bake sample table (pos[3], norm[3] per texel)
  const lmGrid = Buffer.allocUnsafe(LIGHTMAP_RES * LIGHTMAP_RES * 24);
  let lmOff = 0;
  for (let iz = 0; iz < LIGHTMAP_RES; iz++) {
    const vz = (iz + 0.5) / LIGHTMAP_RES;
    const z = (vz - 0.5) * WORLD_SIZE;
    for (let ix = 0; ix < LIGHTMAP_RES; ix++) {
      const vx = (ix + 0.5) / LIGHTMAP_RES;
      const x = (vx - 0.5) * WORLD_SIZE;
      const y = getTerrainHeight(x, z);
      const n = getTerrainNormal(x, z);
      lmGrid.writeFloatLE(x, lmOff);
      lmGrid.writeFloatLE(y, lmOff + 4);
      lmGrid.writeFloatLE(z, lmOff + 8);
      lmGrid.writeFloatLE(n[0], lmOff + 12);
      lmGrid.writeFloatLE(n[1], lmOff + 16);
      lmGrid.writeFloatLE(n[2], lmOff + 20);
      lmOff += 24;
    }
  }

  // Write binary file: 48-byte header + triangles + terrain lightmap sample grid
  const header = Buffer.alloc(48);
  header.writeUInt32LE(0x53594c56, 0); // 'SYLV'
  header.writeUInt32LE(totalTris, 4);
  header.writeFloatLE(WORLD_SIZE, 8);
  header.writeFloatLE(SUN_DIR[0], 12);
  header.writeFloatLE(SUN_DIR[1], 16);
  header.writeFloatLE(SUN_DIR[2], 20);
  header.writeFloatLE(WATER_Y, 24);
  header.writeUInt32LE(LIGHTMAP_RES, 28);

  const out = Buffer.concat([header, ...triChunks, lmGrid]);
  fs.writeFileSync(OUT_PATH, out);
  console.log(
    `✓ Exported ${totalTris.toLocaleString()} triangles + ${LIGHTMAP_RES}x${LIGHTMAP_RES} terrain bake grid -> ${OUT_PATH} (${(out.length / 1024 / 1024).toFixed(2)} MB) in ${Date.now() - t0}ms`
  );
  console.log(
    `  Scene inventory: ${layout.trees.length} trees, ${layout.logs.length} logs, ${layout.boulders.length} boulders, ${layout.ferns.length} ferns, ${layout.wildflowers.length} wildflower clusters, ${layout.grasses.length} sedge clumps, ${layout.mushrooms.length} mushrooms, ${layout.hangingMoss.length} lichen curtains`
  );
}

main();
