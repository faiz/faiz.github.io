import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR =
  '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6eae2cac-7b39-4693-b557-9f5545ec4125';

function findLatest(prefix) {
  const files = fs
    .readdirSync(ARTIFACT_DIR)
    .filter((f) => f.startsWith(prefix + '_') && /\.(png|jpe?g|webp)$/i.test(f))
    .sort();
  if (!files.length) throw new Error(`Missing generated image for prefix: ${prefix}`);
  return path.join(ARTIFACT_DIR, files[files.length - 1]);
}

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const idx = (x, y, w, h) => (((y % h) + h) % h) * w + (((x % w) + w) % w);

function blurWrap(src, w, h, radius) {
  const tmp = new Float32Array(w * h);
  const dst = new Float32Array(w * h);
  const span = radius * 2 + 1;
  for (let y = 0; y < h; y++) {
    let sum = 0;
    for (let dx = -radius; dx <= radius; dx++) sum += src[idx(dx, y, w, h)];
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = sum / span;
      sum += src[idx(x + radius + 1, y, w, h)] - src[idx(x - radius, y, w, h)];
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let dy = -radius; dy <= radius; dy++) sum += tmp[idx(x, dy, w, h)];
    for (let y = 0; y < h; y++) {
      dst[y * w + x] = sum / span;
      sum += tmp[idx(x, y + radius + 1, w, h)] - tmp[idx(x, y - radius, w, h)];
    }
  }
  return dst;
}

async function processSurfacePBR(outDir, cfg) {
  fs.mkdirSync(outDir, { recursive: true });
  const srcPath = findLatest(cfg.prefix);
  const size = cfg.size || 768;
  const mapSize = cfg.mapSize || 512;

  await sharp(srcPath)
    .resize(size, size, { kernel: 'lanczos3' })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}_albedo.webp`));

  const { data } = await sharp(srcPath)
    .resize(mapSize, mapSize, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const n = mapSize * mapSize;
  const lum = new Float32Array(n);
  let mean = 0;
  for (let i = 0; i < n; i++) {
    const l = (0.299 * data[i * 3] + 0.587 * data[i * 3 + 1] + 0.114 * data[i * 3 + 2]) / 255;
    lum[i] = l;
    mean += l;
  }
  mean /= n;

  const blur3 = blurWrap(lum, mapSize, mapSize, 2);
  const blur9 = blurWrap(lum, mapSize, mapSize, 6);
  const blur24 = blurWrap(lum, mapSize, mapSize, 16);

  const height = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const fine = lum[i] - blur3[i];
    const med = blur3[i] - blur9[i];
    const macro = blur9[i] - blur24[i];
    height[i] = clamp(0.5 + fine * 1.45 + med * 1.15 + macro * 0.85, 0, 1);
  }

  const normalBuf = Buffer.alloc(n * 3);
  const ormBuf = Buffer.alloc(n * 3);
  const strength = cfg.normalStrength ?? 3.2;

  for (let y = 0; y < mapSize; y++) {
    for (let x = 0; x < mapSize; x++) {
      const i = y * mapSize + x;
      const tl = height[idx(x - 1, y - 1, mapSize, mapSize)];
      const t = height[idx(x, y - 1, mapSize, mapSize)];
      const tr = height[idx(x + 1, y - 1, mapSize, mapSize)];
      const l = height[idx(x - 1, y, mapSize, mapSize)];
      const r = height[idx(x + 1, y, mapSize, mapSize)];
      const bl = height[idx(x - 1, y + 1, mapSize, mapSize)];
      const b = height[idx(x, y + 1, mapSize, mapSize)];
      const br = height[idx(x + 1, y + 1, mapSize, mapSize)];

      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);

      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invLen; ny *= invLen; nz *= invLen;

      normalBuf[i * 3] = clamp(Math.round((nx * 0.5 + 0.5) * 255), 0, 255);
      normalBuf[i * 3 + 1] = clamp(Math.round((ny * 0.5 + 0.5) * 255), 0, 255);
      normalBuf[i * 3 + 2] = clamp(Math.round((nz * 0.5 + 0.5) * 255), 0, 255);

      const cavity = clamp(0.45 + 0.55 * (lum[i] / Math.max(mean, 0.08)), 0.22, 1.0);
      const ao = clamp(0.60 + 0.40 * height[i] * cavity, 0.2, 1.0);
      const roughVar = (1.0 - height[i]) * 0.5 + (0.5 - lum[i]) * 0.25;
      const rough = clamp(cfg.roughMin + (cfg.roughMax - cfg.roughMin) * clamp(0.5 + roughVar, 0, 1), 0.08, 0.99);

      ormBuf[i * 3] = Math.round(ao * 255);
      ormBuf[i * 3 + 1] = Math.round(rough * 255);
      ormBuf[i * 3 + 2] = Math.round(height[i] * 255);
    }
  }

  await sharp(normalBuf, { raw: { width: mapSize, height: mapSize, channels: 3 } })
    .webp({ quality: 88, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}_normal.webp`));

  await sharp(ormBuf, { raw: { width: mapSize, height: mapSize, channels: 3 } })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}_orm.webp`));

  console.log(`✓ PBR ${path.relative(process.cwd(), outDir)}/${cfg.name}`);
}

function dilateColors(rgba, w, h, iterations = 14) {
  let valid = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) valid[i] = rgba[i * 4 + 3] > 28 ? 1 : 0;
  const offsets = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (let it = 0; it < iterations; it++) {
    const nextValid = new Uint8Array(valid);
    const copy = new Uint8Array(rgba);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (valid[i]) continue;
        let sr = 0, sg = 0, sb = 0, cnt = 0;
        for (const [ox, oy] of offsets) {
          const nx = x + ox, ny = y + oy;
          if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
          const ni = ny * w + nx;
          if (valid[ni]) {
            sr += copy[ni * 4]; sg += copy[ni * 4 + 1]; sb += copy[ni * 4 + 2]; cnt++;
          }
        }
        if (cnt > 0) {
          rgba[i * 4] = Math.round(sr / cnt);
          rgba[i * 4 + 1] = Math.round(sg / cnt);
          rgba[i * 4 + 2] = Math.round(sb / cnt);
          nextValid[i] = 1;
        }
      }
    }
    valid = nextValid;
  }
}

async function processAlphaCard(outDir, cfg) {
  fs.mkdirSync(outDir, { recursive: true });
  const srcPath = findLatest(cfg.prefix);
  const size = cfg.size || 768;
  const { data } = await sharp(srcPath)
    .resize(size, size, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = size, h = size;
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const maxC = Math.max(r, g, b);
    const alpha = clamp(Math.round(((maxC - 16) / 30) * 255), 0, 255);
    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = alpha;
  }
  dilateColors(rgba, w, h, 14);
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 88, alphaQuality: 92, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}.webp`));
  console.log(`✓ Card ${path.relative(process.cwd(), outDir)}/${cfg.name}.webp`);
}

async function processWhiteKeyDecal(outDir, cfg) {
  fs.mkdirSync(outDir, { recursive: true });
  const srcPath = findLatest(cfg.prefix);
  const size = cfg.size || 1024;
  const { data } = await sharp(srcPath)
    .resize(size, size, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = size, h = size;
  const rgba = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const sat = maxC - minC;
    // White pixels (high minC AND low saturation) become transparent; colored spray & dark outlines stay opaque!
    const distFromWhite = Math.max(255 - minC, sat * 1.4);
    const alpha = clamp(Math.round(((distFromWhite - 14) / 48) * 255), 0, 255);
    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = alpha;
  }
  dilateColors(rgba, w, h, 12);
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 88, alphaQuality: 92, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}.webp`));
  console.log(`✓ White-Key Decal ${path.relative(process.cwd(), outDir)}/${cfg.name}.webp`);
}

async function processFlatTexture(outDir, cfg) {
  fs.mkdirSync(outDir, { recursive: true });
  const srcPath = findLatest(cfg.prefix);
  const w = cfg.width || 1024;
  const h = cfg.height || 1024;
  await sharp(srcPath)
    .resize(w, h, { kernel: 'lanczos3' })
    .webp({ quality: cfg.quality || 86, effort: 5 })
    .toFile(path.join(outDir, `${cfg.name}.webp`));
  console.log(`✓ Flat ${path.relative(process.cwd(), outDir)}/${cfg.name}.webp`);
}

async function main() {
  const mallDir = path.resolve('media/textures/mall');
  await processSurfacePBR(mallDir, { prefix: 'mall_cracked_terrazzo', name: 'terrazzo', roughMin: 0.20, roughMax: 0.72, normalStrength: 3.4 });
  await processSurfacePBR(mallDir, { prefix: 'mall_gritty_plaster', name: 'plaster', roughMin: 0.72, roughMax: 0.96, normalStrength: 4.4 });
  await processSurfacePBR(mallDir, { prefix: 'mall_metal_shutter', name: 'shutter', roughMin: 0.34, roughMax: 0.68, normalStrength: 4.2 });
  await processSurfacePBR(mallDir, { prefix: 'mall_travertine_concrete', name: 'concrete', roughMin: 0.62, roughMax: 0.92, normalStrength: 3.6 });
  await processSurfacePBR(mallDir, { prefix: 'mall_ceiling_tile', name: 'ceiling', roughMin: 0.80, roughMax: 0.98, normalStrength: 3.8 });
  await processAlphaCard(mallDir, { prefix: 'mall_palm_frond', name: 'card_palm', size: 768 });
  await processAlphaCard(mallDir, { prefix: 'mall_ivy_vines', name: 'card_ivy', size: 768 });
  await processWhiteKeyDecal(mallDir, { prefix: 'mall_graffiti_sheet', name: 'decal_graffiti', size: 1024 });
  await processFlatTexture(mallDir, { prefix: 'mall_vintage_signs', name: 'signs', width: 1024, height: 1024, quality: 88 });

  const clubDir = path.resolve('media/textures/club');
  await processSurfacePBR(clubDir, { prefix: 'club_black_marble', name: 'marble', roughMin: 0.08, roughMax: 0.28, normalStrength: 1.6 });
  await processSurfacePBR(clubDir, { prefix: 'club_tufted_velvet', name: 'velvet', roughMin: 0.74, roughMax: 0.95, normalStrength: 4.5 });
  await processSurfacePBR(clubDir, { prefix: 'club_fluted_walnut', name: 'walnut', roughMin: 0.36, roughMax: 0.70, normalStrength: 4.6 });
  await processSurfacePBR(clubDir, { prefix: 'club_deco_carpet', name: 'carpet', roughMin: 0.80, roughMax: 0.96, normalStrength: 2.8 });
  await processSurfacePBR(clubDir, { prefix: 'club_deco_mural', name: 'deco_mural', roughMin: 0.22, roughMax: 0.78, normalStrength: 4.2 });
  await processFlatTexture(clubDir, { prefix: 'club_amber_onyx', name: 'onyx', width: 1024, height: 576, quality: 88 });
  await processFlatTexture(clubDir, { prefix: 'club_neon_script', name: 'neon_script', width: 1024, height: 576, quality: 88 });

  const londonDir = path.resolve('media/textures/london');
  await processSurfacePBR(londonDir, { prefix: 'london_wet_cobbles', name: 'cobbles', roughMin: 0.16, roughMax: 0.68, normalStrength: 4.5 });
  await processSurfacePBR(londonDir, { prefix: 'london_soot_brick', name: 'brick', roughMin: 0.74, roughMax: 0.96, normalStrength: 4.6 });
  await processSurfacePBR(londonDir, { prefix: 'london_brick_rubble', name: 'rubble', roughMin: 0.78, roughMax: 0.96, normalStrength: 4.8 });
  await processSurfacePBR(londonDir, { prefix: 'london_burlap_sandbag', name: 'sandbag', roughMin: 0.84, roughMax: 0.98, normalStrength: 4.8 });
  await processSurfacePBR(londonDir, { prefix: 'london_limestone_church', name: 'limestone', roughMin: 0.70, roughMax: 0.94, normalStrength: 4.6 });
  await processSurfacePBR(londonDir, { prefix: 'london_wallpaper_ruin', name: 'wallpaper', roughMin: 0.76, roughMax: 0.96, normalStrength: 4.4 });
  await processFlatTexture(londonDir, { prefix: 'london_vintage_signs', name: 'signs', width: 1024, height: 1024, quality: 88 });
  await processFlatTexture(londonDir, { prefix: 'london_blitz_skyline', name: 'skyline', width: 1280, height: 720, quality: 86 });

  console.log('✓ All realistic PBR surfaces, decals, signage, onyx & skyline processed!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
