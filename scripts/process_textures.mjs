import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR =
  '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6eae2cac-7b39-4693-b557-9f5545ec4125';
const OUT_DIR = path.resolve('media/textures');
fs.mkdirSync(OUT_DIR, { recursive: true });

function findLatest(prefix) {
  const files = fs
    .readdirSync(ARTIFACT_DIR)
    .filter((f) => f.startsWith(prefix + '_') && /\.(png|jpe?g|webp)$/i.test(f))
    .sort();
  if (!files.length) throw new Error(`Missing generated image for prefix: ${prefix}`);
  return path.join(ARTIFACT_DIR, files[files.length - 1]);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// Seamless wrap index
function idx(x, y, w, h) {
  const wx = ((x % w) + w) % w;
  const hy = ((y % h) + h) % h;
  return hy * w + wx;
}

// Box blur on Float32Array (toroidal wrap)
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

async function processSurfacePBR(cfg) {
  const srcPath = findLatest(cfg.prefix);
  const size = cfg.size || 1024;
  const mapSize = cfg.mapSize || 512;

  // 1. High-res albedo WebP (also ensure subtle seamless edge blend via 4% mirror/wrap? No, our images are already seamless, keep razor sharp!)
  await sharp(srcPath)
    .resize(size, size, { kernel: 'lanczos3' })
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(OUT_DIR, `${cfg.name}_albedo.webp`));

  // 2. Compute heightfield at mapSize for normal + ORM
  const { data } = await sharp(srcPath)
    .resize(mapSize, mapSize, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const n = mapSize * mapSize;
  const lum = new Float32Array(n);
  let mean = 0;
  for (let i = 0; i < n; i++) {
    const r = data[i * 3] / 255;
    const g = data[i * 3 + 1] / 255;
    const b = data[i * 3 + 2] / 255;
    // Slight warmth/moss weighting for natural relief
    const l = 0.299 * r + 0.587 * g + 0.114 * b;
    lum[i] = l;
    mean += l;
  }
  mean /= n;

  // Multi-scale heightfield: fine detail + medium + macro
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

  // Sobel normal map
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
      let ny = -dy * strength; // OpenGL Y+ up convention in Three.js (tangent Y flips cleanly)
      let nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      normalBuf[i * 3] = clamp(Math.round((nx * 0.5 + 0.5) * 255), 0, 255);
      normalBuf[i * 3 + 1] = clamp(Math.round((ny * 0.5 + 0.5) * 255), 0, 255);
      normalBuf[i * 3 + 2] = clamp(Math.round((nz * 0.5 + 0.5) * 255), 0, 255);

      // R: Micro-AO (crevices darker), G: Roughness, B: Height
      const cavity = clamp(0.45 + 0.55 * (lum[i] / Math.max(mean, 0.12)), 0.25, 1.0);
      const ao = clamp(0.62 + 0.38 * height[i] * cavity, 0.2, 1.0);
      const roughVar = (1.0 - height[i]) * 0.5 + (0.5 - lum[i]) * 0.3;
      const rough = clamp(cfg.roughMin + (cfg.roughMax - cfg.roughMin) * clamp(0.5 + roughVar, 0, 1), 0.08, 0.99);

      ormBuf[i * 3] = Math.round(ao * 255);
      ormBuf[i * 3 + 1] = Math.round(rough * 255);
      ormBuf[i * 3 + 2] = Math.round(height[i] * 255);
    }
  }

  await sharp(normalBuf, { raw: { width: mapSize, height: mapSize, channels: 3 } })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(OUT_DIR, `${cfg.name}_normal.webp`));

  await sharp(ormBuf, { raw: { width: mapSize, height: mapSize, channels: 3 } })
    .webp({ quality: 86, effort: 5 })
    .toFile(path.join(OUT_DIR, `${cfg.name}_orm.webp`));

  console.log(`✓ Surface PBR: ${cfg.name} (${size}px albedo, ${mapSize}px normal+orm)`);
}

// Color dilation into alpha==0 pixels so mipmaps never bleed dark black halos
function dilateColors(rgba, w, h, iterations = 14) {
  let valid = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    valid[i] = rgba[i * 4 + 3] > 28 ? 1 : 0;
  }
  const offsets = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [1, -1], [-1, 1], [1, 1],
  ];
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
            sr += copy[ni * 4];
            sg += copy[ni * 4 + 1];
            sb += copy[ni * 4 + 2];
            cnt++;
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

async function processAlphaCard(cfg) {
  const srcPath = findLatest(cfg.prefix);
  const size = cfg.size || 768;

  const { data } = await sharp(srcPath)
    .resize(size, size, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = size, h = size;
  const rgba = new Uint8Array(w * h * 4);

  if (cfg.mode === 'flood_black') {
    // Flood-fill exterior black from border so dark interior butterfly markings stay 100% opaque!
    const isBg = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const thr = cfg.bgThreshold ?? 22;

    const tryPush = (x, y) => {
      const i = y * w + x;
      if (isBg[i]) return;
      const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
      if (Math.max(r, g, b) <= thr) {
        isBg[i] = 1;
        queue[qt++] = i;
      }
    };

    for (let x = 0; x < w; x++) { tryPush(x, 0); tryPush(x, h - 1); }
    for (let y = 0; y < h; y++) { tryPush(0, y); tryPush(w - 1, y); }

    while (qh < qt) {
      const cur = queue[qh++];
      const cx = cur % w;
      const cy = (cur - cx) / w;
      if (cx > 0) tryPush(cx - 1, cy);
      if (cx + 1 < w) tryPush(cx + 1, cy);
      if (cy > 0) tryPush(cx, cy - 1);
      if (cy + 1 < h) tryPush(cx, cy + 1);
    }

    // Soften 1px fringe around flood boundary
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
        rgba[i * 4] = r;
        rgba[i * 4 + 1] = g;
        rgba[i * 4 + 2] = b;
        if (isBg[i]) {
          rgba[i * 4 + 3] = 0;
        } else {
          // Check if adjacent to background for anti-aliased alpha
          let bgNeighbors = 0;
          if (x > 0 && isBg[i - 1]) bgNeighbors++;
          if (x + 1 < w && isBg[i + 1]) bgNeighbors++;
          if (y > 0 && isBg[i - w]) bgNeighbors++;
          if (y + 1 < h && isBg[i + w]) bgNeighbors++;
          if (bgNeighbors > 0) {
            const m = Math.max(r, g, b);
            const a = clamp((m - thr * 0.5) / 28.0, 0.25, 1.0);
            rgba[i * 4 + 3] = Math.round(a * 255);
          } else {
            rgba[i * 4 + 3] = 255;
          }
        }
      }
    }
  } else {
    // Key out pure pitch-black background cleanly while preserving dark twigs & stems!
    const low = cfg.low ?? 10;
    const high = cfg.high ?? 30;
    for (let i = 0; i < w * h; i++) {
      const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const chroma = maxC - minC;
      // Score combines value + chromaticity (green leaves/twigs have chroma or brightness > pure black)
      const signal = maxC + chroma * 0.65;
      const a = clamp((signal - low) / (high - low), 0, 1);
      // Slight un-premultiply on partial edge pixels so edges aren't darkened by black background
      const invA = a > 0.12 && a < 0.98 ? Math.min(1.0 / a, 2.2) : 1.0;
      rgba[i * 4] = clamp(Math.round(r * invA), 0, 255);
      rgba[i * 4 + 1] = clamp(Math.round(g * invA), 0, 255);
      rgba[i * 4 + 2] = clamp(Math.round(b * invA), 0, 255);
      rgba[i * 4 + 3] = Math.round(a * 255);
    }
  }

  // Zero out 1px border (except bottom for grounded plants or top for hanging moss) to guarantee zero clamp streaks
  for (let x = 0; x < w; x++) {
    if (!cfg.keepTopEdge) rgba[x * 4 + 3] = 0;
    if (!cfg.keepBottomEdge) rgba[((h - 1) * w + x) * 4 + 3] = 0;
  }
  for (let y = 0; y < h; y++) {
    rgba[(y * w) * 4 + 3] = 0;
    rgba[(y * w + (w - 1)) * 4 + 3] = 0;
  }

  // Dilate leaf/petal RGB colors into transparent pixels for clean mipmaps
  dilateColors(rgba, w, h, 14);

  await sharp(Buffer.from(rgba), { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 88, alphaQuality: 95, effort: 5 })
    .toFile(path.join(OUT_DIR, `${cfg.name}.webp`));

  console.log(`✓ Botanical card: ${cfg.name}.webp (${size}px RGBA, dilated)`);
}

async function main() {
  const surfaces = [
    { prefix: 'forest_floor_duff', name: 'duff', size: 1024, mapSize: 512, normalStrength: 3.4, roughMin: 0.72, roughMax: 0.94 },
    { prefix: 'velvet_forest_moss', name: 'moss', size: 1024, mapSize: 512, normalStrength: 3.8, roughMin: 0.80, roughMax: 0.96 },
    { prefix: 'bark_douglas_fir', name: 'bark_fir', size: 1024, mapSize: 512, normalStrength: 4.5, roughMin: 0.76, roughMax: 0.96 },
    { prefix: 'bark_ancient_oak', name: 'bark_oak', size: 1024, mapSize: 512, normalStrength: 4.2, roughMin: 0.74, roughMax: 0.95 },
    { prefix: 'bark_silver_birch', name: 'bark_birch', size: 1024, mapSize: 512, normalStrength: 2.8, roughMin: 0.50, roughMax: 0.78 },
    { prefix: 'rock_mossy_granite', name: 'rock', size: 1024, mapSize: 512, normalStrength: 4.0, roughMin: 0.55, roughMax: 0.88 },
    { prefix: 'stream_pebbles', name: 'pebbles', size: 1024, mapSize: 512, normalStrength: 3.6, roughMin: 0.18, roughMax: 0.45 },
  ];

  const cards = [
    { prefix: 'foliage_sword_fern', name: 'card_fern', size: 768, low: 10, high: 32, keepBottomEdge: true },
    { prefix: 'foliage_broadleaf_branch', name: 'card_broadleaf', size: 768, low: 10, high: 32, keepBottomEdge: true },
    { prefix: 'foliage_conifer_bough', name: 'card_conifer', size: 768, low: 10, high: 30, keepBottomEdge: true },
    { prefix: 'foliage_birch_branch', name: 'card_birch', size: 768, low: 10, high: 30, keepBottomEdge: true },
    { prefix: 'flora_wildflower_cluster', name: 'card_wildflowers', size: 768, low: 12, high: 34, keepBottomEdge: true },
    { prefix: 'flora_meadow_grass', name: 'card_grass', size: 768, low: 10, high: 30, keepBottomEdge: true },
    { prefix: 'foliage_hanging_moss', name: 'card_hanging_moss', size: 768, low: 10, high: 32, keepTopEdge: true },
    { prefix: 'fauna_butterfly_wing', name: 'card_butterfly', size: 512, mode: 'flood_black', bgThreshold: 22 },
  ];

  for (const s of surfaces) await processSurfacePBR(s);
  for (const c of cards) await processAlphaCard(c);

  const files = fs.readdirSync(OUT_DIR);
  const totalBytes = files.reduce((acc, f) => acc + fs.statSync(path.join(OUT_DIR, f)).size, 0);
  console.log(`\nTotal textures: ${files.length} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
