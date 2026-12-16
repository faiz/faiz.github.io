// Exports Mall, Club, or London procedural world geometry + emissive area lights + packed UV2 lightmap coords
// into V3 'SYL3' binary and runs our custom C++20 SAH-BVH 4-bounce GI + local crevice AO baker
// -> media/baked/<worldId>/{terrain_gi.bin (640x640 UV2 HDR lightmap + AO), probes_sh.bin (3D L1 SH)}

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { buildPiscineWorldData } from '../src/worlds/piscineLayout.js';
import { buildMallWorldData } from '../src/worlds/mallLayout.js';
import { buildClubWorldData } from '../src/worlds/clubLayout.js';
import { buildLondonWorldData } from '../src/worlds/londonLayout.js';

const BUILDERS = {
  piscine: buildPiscineWorldData,
  mall: buildMallWorldData,
  club: buildClubWorldData,
  london: buildLondonWorldData,
};

const WORLD_LM_RES = {
  piscine: 1024, // 1024x1024 per-surface UV2 HDR lightmap + ray-traced crevice AO (~10-12 tex/m!)
  mall: 640,
  club: 640,
  london: 640,
};
const SCRATCH_DIR = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6eae2cac-7b39-4693-b557-9f5545ec4125/scratch/bake_previews';

async function bakeWorld(id) {
  const buildFn = BUILDERS[id];
  if (!buildFn) throw new Error(`Unknown world: ${id}`);
  const lightmapRes = WORLD_LM_RES[id] || 640;

  const t0 = Date.now();
  const data = buildFn(lightmapRes);
  const env = data.bakeEnv;

  const triChunks = [];
  let totalTris = 0;

  for (const bucket of data.meshes) {
    if (bucket.dynamicSpinPos || bucket.decal || bucket.skyline) continue;
    const { positions, indices, colors, lmUvs } = bucket.arrays;
    const nTris = indices.length / 3;
    if (!nTris) continue;

    // RawTriV3 = 80 bytes: v0,v1,v2 (36) + albedo (12) + trans (4) + flags (4) + lmUv0,1,2 (24)
    const buf = Buffer.allocUnsafe(nTris * 80);
    let off = 0;
    const baseAlb = bucket.bakeAlbedo || [0.30, 0.30, 0.30];
    const trans = bucket.transmittance || 0.0;
    const flags = (bucket.foliage ? 1 : 0) | (bucket.isFloor ? 2 : 0) | (bucket.emissive ? 4 : 0);

    for (let t = 0; t < nTris; t++) {
      const vi0 = indices[t * 3];
      const vi1 = indices[t * 3 + 1];
      const vi2 = indices[t * 3 + 2];
      const i0 = vi0 * 3, i1 = vi1 * 3, i2 = vi2 * 3;

      buf.writeFloatLE(positions[i0], off);
      buf.writeFloatLE(positions[i0 + 1], off + 4);
      buf.writeFloatLE(positions[i0 + 2], off + 8);
      buf.writeFloatLE(positions[i1], off + 12);
      buf.writeFloatLE(positions[i1 + 1], off + 16);
      buf.writeFloatLE(positions[i1 + 2], off + 20);
      buf.writeFloatLE(positions[i2], off + 24);
      buf.writeFloatLE(positions[i2 + 1], off + 28);
      buf.writeFloatLE(positions[i2 + 2], off + 32);

      let ar, ag, ab;
      if (bucket.emissive && colors) {
        ar = colors[i0]; ag = colors[i0 + 1]; ab = colors[i0 + 2];
      } else if (colors) {
        ar = baseAlb[0] * colors[i0];
        ag = baseAlb[1] * colors[i0 + 1];
        ab = baseAlb[2] * colors[i0 + 2];
      } else {
        ar = baseAlb[0]; ag = baseAlb[1]; ab = baseAlb[2];
      }

      buf.writeFloatLE(ar, off + 36);
      buf.writeFloatLE(ag, off + 40);
      buf.writeFloatLE(ab, off + 44);
      buf.writeFloatLE(trans, off + 48);
      buf.writeUInt32LE(flags, off + 52);

      if (lmUvs) {
        buf.writeFloatLE(lmUvs[vi0 * 2], off + 56);
        buf.writeFloatLE(lmUvs[vi0 * 2 + 1], off + 60);
        buf.writeFloatLE(lmUvs[vi1 * 2], off + 64);
        buf.writeFloatLE(lmUvs[vi1 * 2 + 1], off + 68);
        buf.writeFloatLE(lmUvs[vi2 * 2], off + 72);
        buf.writeFloatLE(lmUvs[vi2 * 2 + 1], off + 76);
      } else {
        buf.writeFloatLE(-1, off + 56);
        buf.writeFloatLE(-1, off + 60);
        buf.writeFloatLE(-1, off + 64);
        buf.writeFloatLE(-1, off + 68);
        buf.writeFloatLE(-1, off + 72);
        buf.writeFloatLE(-1, off + 76);
      }
      off += 80;
    }
    triChunks.push(buf);
    totalTris += nTris;
  }

  // Write V3 'SYL3' 160-byte header matching gi_baker.cpp
  const header = Buffer.alloc(160);
  let h = 0;
  const wU32 = (v) => { header.writeUInt32LE(v >>> 0, h); h += 4; };
  const wF32 = (v) => { header.writeFloatLE(v, h); h += 4; };
  const wV3 = (a) => { wF32(a[0]); wF32(a[1]); wF32(a[2]); };

  wU32(0x53594c33); // 'SYL3'
  wU32(totalTris);
  wU32(lightmapRes);
  wU32(env.probeDims[0]);
  wU32(env.probeDims[1]);
  wU32(env.probeDims[2]);
  wF32(env.worldSize);
  wF32(env.waterY);
  wV3(env.sunDir);
  wV3(env.sunColor);
  wV3(env.skyZenith);
  wV3(env.skyHorizon);
  wV3(env.skyMie);
  wF32(env.skyScale);
  wV3(env.probeMin);
  wV3(env.probeMax);
  wV3(env.previewCam);
  wV3(env.previewLook);
  wF32(env.floorClearance);
  wU32(env.sppFloor);
  wU32(env.sppProbe);
  wU32(env.envFlags);

  if (h !== 160) throw new Error(`Header mismatch: wrote ${h} bytes, expected 160`);

  const sceneBinPath = path.resolve(`baker/scene_${id}.bin`);
  const outDir = path.resolve(`media/baked/${id}`);
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });

  fs.writeFileSync(sceneBinPath, Buffer.concat([header, ...triChunks]));
  const stats = data.lmStats || {};
  console.log(`\n=== [${id}] Exported ${totalTris.toLocaleString()} tris | ${stats.packedCharts || 0} UV2 charts @ ${(stats.texelsPerMeter || 0).toFixed(1)} tex/m (${Date.now() - t0}ms) ===`);

  execFileSync(path.resolve('baker/gi_baker'), [sceneBinPath, outDir], { stdio: 'inherit' });

  // Convert C++ path-traced verification PPM -> PNG for visual inspection!
  const ppmBuf = fs.readFileSync(path.resolve('baker/preview_gi.ppm'));
  const hdrEnd = ppmBuf.indexOf(0x0a, ppmBuf.indexOf(0x0a, ppmBuf.indexOf(0x0a) + 1) + 1) + 1;
  const rawRgb = ppmBuf.subarray(hdrEnd);
  await sharp(rawRgb, { raw: { width: 480, height: 270, channels: 3 } })
    .png()
    .toFile(path.join(SCRATCH_DIR, `preview_${id}.png`));
  console.log(`✓ Saved path-traced preview -> ${path.join(SCRATCH_DIR, `preview_${id}.png`)}`);

  fs.unlinkSync(sceneBinPath);
}

async function main() {
  const targets = process.argv.slice(2);
  const list = targets.length ? targets : ['mall', 'club', 'london'];
  for (const id of list) {
    await bakeWorld(id);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
