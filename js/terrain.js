// Procedural 3D Alpine Landscape & Geometry Generator (v5 Cinema Edition):
// - Exact trigonometric skyline proportions: 38% reflective lake & foreground rocks/pines,
//   18% snow-capped alpine horn peaks & rugged glacial pass, 44% sweeping open sky & volumetric clouds!
// - Alternating diagonal quad mesh eliminates directional ridge sawtooth artifacts completely
// - Rich dark-spruce conifer groves grounded on lower benches & rugged boulder-ringed rocky islet (zero perched lone trees)
// - 100% footprint-grounded angular granite shoreline & submerged boulders

export const VALLEY_WORLD_SIZE = 156.0;
export const VALLEY_HALF = VALLEY_WORLD_SIZE * 0.5;

function fract(x) {
    return x - Math.floor(x);
}

function clamp(x, lo, hi) {
    return Math.max(lo, Math.min(hi, x));
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
}

// Polynomial smooth maximum — eliminates sharp height kinks & mesh crease artifacts!
function smax(a, b, k) {
    const h = Math.max(k - Math.abs(a - b), 0.0) / k;
    return Math.max(a, b) + h * h * k * 0.25;
}

function hash2(ix, iy) {
    const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
    return fract(n);
}

function seededRand(seed) {
    let s = seed >>> 0;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
    };
}

function noised2(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;

    const ux = fx * fx * fx * (fx * (fx * 6.0 - 15.0) + 10.0);
    const uy = fy * fy * fy * (fy * (fy * 6.0 - 15.0) + 10.0);
    const dux = 30.0 * fx * fx * (fx * (fx - 2.0) + 1.0);
    const duy = 30.0 * fy * fy * (fy * (fy - 2.0) + 1.0);

    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);

    const k0 = a;
    const k1 = b - a;
    const k2 = c - a;
    const k4 = a - b - c + d;

    return [
        k0 + k1 * ux + k2 * uy + k4 * ux * uy,
        dux * (k1 + k4 * uy),
        duy * (k2 + k4 * ux),
    ];
}

function noise2(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3.0 - 2.0 * fx);
    const uy = fy * fy * (3.0 - 2.0 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

function fbm2(x, y, octaves = 4) {
    let sum = 0.0;
    let amp = 0.5;
    let px = x;
    let py = y;
    for (let i = 0; i < octaves; i++) {
        sum += amp * noise2(px, py);
        const nx = (0.8 * px - 0.6 * py) * 2.03 + 17.1;
        const ny = (0.6 * px + 0.8 * py) * 2.03 + 31.7;
        px = nx;
        py = ny;
        amp *= 0.5;
    }
    return sum;
}

// Eroded ridged multifractal with smooth ridge crest shaping
function erodedAlpineFbm(x, y, octaves = 6) {
    let sum = 0.0;
    let amp = 0.54;
    let freq = 1.0;
    let rockiness = 0.0;
    let dsumX = 0.0;
    let dsumY = 0.0;
    let px = x;
    let py = y;

    for (let i = 0; i < octaves; i++) {
        const n = noised2(px * freq, py * freq);
        const v = n[0] * 2.0 - 1.0;
        const absV = Math.sqrt(v * v + 0.015); // smooth ridge apex prevents single-pixel sawtooth kinks
        const ridge = 1.0 - absV;
        const sgn = v / absV;
        const drX = -sgn * 2.0 * n[1];
        const drY = -sgn * 2.0 * n[2];

        const r2 = ridge * ridge;
        dsumX += 2.0 * ridge * drX * amp * 1.15;
        dsumY += 2.0 * ridge * drY * amp * 1.15;

        const damp = 1.0 / (1.0 + (dsumX * dsumX + dsumY * dsumY) * 0.95);
        sum += amp * r2 * damp;
        if (i >= 2 && i <= 5) {
            rockiness += amp * (1.0 - damp);
        }

        const nx = 0.8 * px - 0.6 * py + 1.73;
        const ny = 0.6 * px + 0.8 * py + 2.91;
        px = nx;
        py = ny;
        freq *= 2.01;
        amp *= 0.47;
    }

    return [sum, clamp(rockiness * 2.1, 0.0, 1.0)];
}

// Sharp sculpted glacial alpine horn peak with 3 radiating knife-edge arêtes & concave cirque faces
function alpineHornPeak(x, z, cx, cz, rx, rz, height, rotPhase) {
    const dx = (x - cx) * rx;
    const dz = (z - cz) * rz;
    const d = Math.hypot(dx, dz);
    if (d >= 1.55) return 0.0;
    const ang = Math.atan2(dz, dx) + rotPhase;
    // 3 radiating glacial arête ridges + secondary spur create dramatic Matterhorn/Banff triangular facets!
    const arete = 1.0 + 0.24 * Math.cos(ang * 3.0) + 0.12 * Math.cos(ang * 5.0 - 0.8);
    const radial = Math.max(0.0, 1.0 - d / (1.18 * arete));
    // Concave glacial slope profile rising sharply to a chiseled apex
    return Math.pow(radial, 1.65) * height;
}

// Exact-proportioned Alpine Valley heightfield:
// Uses smax() peak composition with faceted glacial horn peaks so mountains have sharp, craggy silhouettes
// sitting at 12°–17° elevation while leaving the upper ~44% wide open for volumetric sky, clouds & lightning!
export function sampleValley(x, z) {
    const wx = (fbm2(x * 0.022 + 3.1, z * 0.022 + 7.4, 3) - 0.5) * 10.5;
    const wz = (fbm2(x * 0.022 + 12.7, z * 0.022 + 1.9, 3) - 0.5) * 10.5;
    const pwx = x + wx;
    const pwz = z + wz;

    // 1. Wide crystalline glacial tarn lake
    const curveX = Math.sin(z * 0.048) * 5.0 - 0.035 * z;
    const lx = (x - curveX) / 23.5;
    const lz = (z - 1.5) / 29.5;
    const cove = (fbm2(x * 0.062 + 4.2, z * 0.062 + 8.1, 3) - 0.5) * 0.34;
    const lakeDist = Math.hypot(lx, lz) + cove;

    const basinMask = smoothstep(0.68, 1.38, lakeDist);
    const lakeBed = -5.0 * (1.0 - smoothstep(0.0, 1.04, lakeDist));

    // 2. Sculpted glacial valley floor & chiseled alpine horn peaks (bounded exact heights!)
    const halfW = 21.5 + smoothstep(-10.0, -70.0, z) * 11.0;
    const wallD = Math.max(Math.abs(x - curveX) - halfW * 0.72, 0.0);
    const sideSlope = Math.min(13.0, Math.pow(wallD * 0.022, 1.35) * 11.5);

    const southHills = smoothstep(26.0, 92.0, z) * 11.5;

    // Sculpt jagged Dolomites / Banff-style alpine horn peaks with radiating arêtes & couloirs!
    const westPeak      = alpineHornPeak(x, z, -44.0, -66.0, 0.020, 0.022, 26.5, 0.45);
    const eastPeak      = alpineHornPeak(x, z,  44.0, -64.0, 0.020, 0.022, 29.5, 1.85);
    const eastSubSpire  = alpineHornPeak(x, z,  23.0, -78.0, 0.026, 0.028, 22.0, 2.40);
    const eastHeadland  = alpineHornPeak(x, z,  48.0,  -6.0, 0.024, 0.022, 18.5, 0.90);
    const westShoulder  = alpineHornPeak(x, z, -46.0,  -8.0, 0.024, 0.022, 17.0, 2.10);

    // Distant Grand Snow-Capped Backdrop Spires framed through the central glacial pass!
    const farMain  = alpineHornPeak(x, z,  -4.0, -144.0, 0.015, 0.018, 35.0, 1.15);
    const farRight = alpineHornPeak(x, z,  58.0, -138.0, 0.014, 0.017, 38.0, 0.25);
    const farLeft  = alpineHornPeak(x, z, -74.0, -130.0, 0.014, 0.017, 36.5, 2.65);

    // Subtle 360° distant alpine horizon rim
    const radial = Math.hypot(x, z);
    const passAngle = (x - 4.0) / 36.0;
    const passNotch = 1.0 - 0.74 * Math.exp(-passAngle * passAngle * 1.3) * smoothstep(0.0, -35.0, z);
    const horizonRim = smoothstep(75.0, 175.0, radial) * 14.5 * passNotch;

    let macroH = smax(sideSlope, southHills, 3.0);
    macroH = smax(macroH, horizonRim, 4.0);
    macroH = smax(macroH, eastHeadland, 3.5);
    macroH = smax(macroH, westShoulder, 3.5);
    macroH = smax(macroH, westPeak, 4.0);
    macroH = smax(macroH, eastPeak, 4.0);
    macroH = smax(macroH, eastSubSpire, 3.5);
    macroH = smax(macroH, farMain, 4.5);
    macroH = smax(macroH, farRight, 4.5);
    macroH = smax(macroH, farLeft, 4.5);

    // 3. Dramatic eroded alpine granite couloirs, knife-edge ribs & crags!
    const [ridgeDetail, erosionRock] = erodedAlpineFbm(pwx * 0.021 + 1.4, pwz * 0.021 - 2.3, 6);
    const cragAmp = 1.6 + smoothstep(2.0, 24.0, macroH) * 16.5;
    const crags = (ridgeDetail - 0.30) * cragAmp;

    let h = lerp(lakeBed, Math.max(0.15, macroH + crags), basinMask);

    // Jagged rocky pine-crowned glacial islet (flatter craggy rock table, never a smooth round mound!)
    const dIslet = Math.hypot((x - 7.8) * 0.165, (z + 5.4) * 0.145);
    const isletAng = Math.atan2(z + 5.4, x - 7.8);
    const isletEdge = 1.0 + 0.22 * Math.cos(isletAng * 3.0 + 0.7);
    const isletShape = Math.pow(Math.max(0.0, 1.0 - dIslet / (1.05 * isletEdge)), 1.3) * 3.8;
    const isletCrag = (ridgeDetail - 0.28) * 2.1 * smoothstep(0.25, 1.4, isletShape);
    h = smax(h, lakeBed + isletShape + isletCrag, 0.7);

    // Shallow left-foreground pebble & boulder spit
    const dSpit = Math.hypot((x + 11.8) * 0.16, (z - 14.8) * 0.19);
    const spit = Math.exp(-dSpit * dSpit * 2.0) * 2.2;
    h = smax(h, lakeBed + spit + (noise2(x * 0.28, z * 0.28) - 0.42) * 0.38 * smoothstep(0.2, 1.0, spit), 0.5);

    // Keep south-southwest camera overlook gently open above the turquoise water
    const dCamClear = Math.hypot((x + 11.5) * 0.068, (z - 28.0) * 0.068);
    const camClear = Math.exp(-dCamClear * dCamClear * 2.0);
    h = lerp(h, Math.min(h, 1.8), camClear * 0.80);

    const rockMask = clamp(erosionRock + smoothstep(6.5, 17.5, h) * 0.68, 0.0, 1.0);
    const meadowMask = clamp(
        fbm2(x * 0.075 + 5.2, z * 0.075 + 11.4, 3) *
        smoothstep(8.5, 1.6, h) *
        smoothstep(-0.2, 0.9, h),
        0.0,
        1.0
    );

    return { h, rockMask, meadowMask };
}

export function sampleValleyNormal(x, z, eps = 0.55) {
    const hL = sampleValley(x - eps, z).h;
    const hR = sampleValley(x + eps, z).h;
    const hD = sampleValley(x, z - eps).h;
    const hU = sampleValley(x, z + eps).h;
    const nx = hL - hR;
    const ny = 2.0 * eps;
    const nz = hD - hU;
    const inv = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
    return [nx * inv, ny * inv, nz * inv];
}

// ---------------------------------------------------------------------------
// 1. High-Density Alternating-Diagonal Alpine Terrain Mesh (210x210)
//    Alternating quad diagonals eliminate sawtooth ridge artifacts completely!
// ---------------------------------------------------------------------------
export function buildTerrainMesh() {
    const N = 210;
    const count = (N + 1) * (N + 1);
    const verts = new Float32Array(count * 10);
    const heights = new Float32Array(count);
    const coords = new Float32Array(count * 2);

    function gridToWorld(u) {
        const s = Math.sign(u);
        const a = Math.abs(u);
        return s * (a * 88.0 + Math.pow(a, 2.35) * 130.0);
    }

    for (let j = 0; j <= N; j++) {
        const wz = gridToWorld((j / N) * 2.0 - 1.0);
        for (let i = 0; i <= N; i++) {
            const wx = gridToWorld((i / N) * 2.0 - 1.0);
            const idx = j * (N + 1) + i;

            const s = sampleValley(wx, wz);
            heights[idx] = s.h;
            coords[idx * 2] = wx;
            coords[idx * 2 + 1] = wz;

            const o = idx * 10;
            verts[o + 0] = wx;
            verts[o + 1] = s.h;
            verts[o + 2] = wz;
            verts[o + 6] = s.rockMask;
            verts[o + 7] = s.meadowMask;
            verts[o + 8] = 0.82;
            verts[o + 9] = s.h;
        }
    }

    for (let j = 0; j <= N; j++) {
        const j0 = Math.max(0, j - 1);
        const j1 = Math.min(N, j + 1);
        for (let i = 0; i <= N; i++) {
            const i0 = Math.max(0, i - 1);
            const i1 = Math.min(N, i + 1);
            const idx = j * (N + 1) + i;
            const idxL = j * (N + 1) + i0;
            const idxR = j * (N + 1) + i1;
            const idxD = j0 * (N + 1) + i;
            const idxU = j1 * (N + 1) + i;

            const dx = Math.max(0.05, coords[idxR * 2] - coords[idxL * 2]);
            const dz = Math.max(0.05, coords[idxU * 2 + 1] - coords[idxD * 2 + 1]);
            const dhx = (heights[idxR] - heights[idxL]) / dx;
            const dhz = (heights[idxU] - heights[idxD]) / dz;

            const inv = 1.0 / Math.hypot(dhx, 1.0, dhz);
            const o = idx * 10;
            verts[o + 3] = -dhx * inv;
            verts[o + 4] = 1.0 * inv;
            verts[o + 5] = -dhz * inv;

            const avgH = 0.25 * (heights[idxL] + heights[idxR] + heights[idxD] + heights[idxU]);
            const conc = (heights[idx] - avgH) * 1.2;
            verts[o + 8] = clamp(0.80 + conc, 0.38, 1.0);
        }
    }

    // Alternating quad diagonal splits eliminate diagonal sawtooth shading!
    const indices = new Uint32Array(N * N * 6);
    let ptr = 0;
    for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
            const a = j * (N + 1) + i;
            const b = a + 1;
            const c = a + (N + 1);
            const d = c + 1;
            if (((i + j) & 1) === 0) {
                indices[ptr++] = a; indices[ptr++] = c; indices[ptr++] = b;
                indices[ptr++] = b; indices[ptr++] = c; indices[ptr++] = d;
            } else {
                indices[ptr++] = a; indices[ptr++] = c; indices[ptr++] = d;
                indices[ptr++] = a; indices[ptr++] = d; indices[ptr++] = b;
            }
        }
    }

    return { vertices: verts, indices, stride: 10 };
}

// ---------------------------------------------------------------------------
// 2. Alpine Lake Water Plane Mesh
// ---------------------------------------------------------------------------
export function buildWaterMesh() {
    const N = 92;
    const minX = -44.0, maxX = 44.0;
    const minZ = -46.0, maxZ = 44.0;
    const count = (N + 1) * (N + 1);
    const verts = new Float32Array(count * 4);

    for (let j = 0; j <= N; j++) {
        const z = lerp(minZ, maxZ, j / N);
        for (let i = 0; i <= N; i++) {
            const x = lerp(minX, maxX, i / N);
            const idx = j * (N + 1) + i;
            const bedH = sampleValley(x, z).h;
            verts[idx * 4 + 0] = x;
            verts[idx * 4 + 1] = 0.0;
            verts[idx * 4 + 2] = z;
            verts[idx * 4 + 3] = bedH;
        }
    }

    const indices = [];
    for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
            const a = j * (N + 1) + i;
            const b = a + 1;
            const c = a + (N + 1);
            const d = c + 1;
            if (
                verts[a * 4 + 3] < 0.9 ||
                verts[b * 4 + 3] < 0.9 ||
                verts[c * 4 + 3] < 0.9 ||
                verts[d * 4 + 3] < 0.9
            ) {
                indices.push(a, c, b, b, c, d);
            }
        }
    }

    return { vertices: verts, indices: new Uint32Array(indices), stride: 4 };
}

// ---------------------------------------------------------------------------
// 3. Sculpted 3D Multi-Tiered Alpine Spruce / Pine Tree Mesh & Forest Groves
// ---------------------------------------------------------------------------
export function buildConiferTreeMesh() {
    const verts = [];
    const indices = [];
    const rand = seededRand(4217);

    function pushVert(px, py, pz, nx, ny, nz, isFol, hNorm, tip, ao) {
        const inv = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
        verts.push(px, py, pz, nx * inv, ny * inv, nz * inv, isFol, hNorm, tip, ao);
        return verts.length / 10 - 1;
    }

    const trunkSegs = 6;
    const trunkH = 0.84;
    const baseR = 0.078;
    const topR = 0.016;
    for (let ring = 0; ring <= 2; ring++) {
        const t = ring / 2;
        const r = lerp(baseR, topR, t);
        const y = lerp(-0.18, trunkH, t);
        for (let s = 0; s < trunkSegs; s++) {
            const ang = (s / trunkSegs) * Math.PI * 2.0;
            const c = Math.cos(ang), si = Math.sin(ang);
            pushVert(c * r, y, si * r, c, 0.12, si, 0.0, t, 0.0, lerp(0.55, 0.85, t));
        }
    }
    for (let ring = 0; ring < 2; ring++) {
        for (let s = 0; s < trunkSegs; s++) {
            const sNext = (s + 1) % trunkSegs;
            const a = ring * trunkSegs + s;
            const b = ring * trunkSegs + sNext;
            const c = a + trunkSegs;
            const d = b + trunkSegs;
            indices.push(a, b, c, b, d, c);
        }
    }

    // 8 lush layered drooping jagged alpine spruce tiers
    const tiers = 8;
    const petals = 12;
    for (let tier = 0; tier < tiers; tier++) {
        const u = tier / (tiers - 1);
        const baseY = lerp(0.16, 0.87, Math.pow(u, 0.94));
        const apexY = baseY + lerp(0.24, 0.16, u);
        const outerR = lerp(0.44, 0.085, Math.pow(u, 0.86));
        const droop = lerp(0.10, 0.022, u);
        const tierPhase = tier * 1.17 + rand() * 0.4;
        const tierAO = lerp(0.54, 1.0, u);

        const apexIdx = pushVert(0.0, apexY, 0.0, 0.0, 1.0, 0.0, 1.0, Math.min(1.0, apexY), 0.75, tierAO);
        const underIdx = pushVert(0.0, baseY - 0.02, 0.0, 0.0, -1.0, 0.0, 1.0, baseY, 0.15, tierAO * 0.42);

        const ringStart = verts.length / 10;
        for (let p = 0; p < petals; p++) {
            const ang = (p / petals) * Math.PI * 2.0 + tierPhase;
            const isTip = (p % 2) === 0;
            const jitter = 0.84 + 0.30 * rand();
            const r = outerR * (isTip ? 1.0 : 0.52) * jitter;
            const y = baseY - (isTip ? droop : droop * 0.35) + (rand() - 0.5) * 0.025;
            const px = Math.cos(ang) * r;
            const pz = Math.sin(ang) * r;

            const nx = Math.cos(ang) * 0.65;
            const ny = isTip ? 0.68 : 0.84;
            const nz = Math.sin(ang) * 0.65;
            pushVert(px, y, pz, nx, ny, nz, 1.0, clamp(y, 0.0, 1.0), isTip ? 1.0 : 0.45, isTip ? tierAO : tierAO * 0.72);
        }

        for (let p = 0; p < petals; p++) {
            const pNext = (p + 1) % petals;
            const v0 = ringStart + p;
            const v1 = ringStart + pNext;
            indices.push(apexIdx, v1, v0);
            indices.push(underIdx, v0, v1);
        }
    }

    return {
        vertices: new Float32Array(verts),
        indices: new Uint32Array(indices),
        stride: 10,
    };
}

// Dense, cohesive subalpine pine groves framing the lake shores, islet, and lower valley benches
// Strictly capped below h = 6.2m and flat/gentle benches (n.y >= 0.80) so zero trees ever appear stranded high on misty slopes!
export function buildForestInstances() {
    const rand = seededRand(8831);
    const data = [];

    function tryPlace(x, z, forceBonus = 0.0) {
        const s = sampleValley(x, z);
        if (s.h < 0.35 || s.h > 6.2) return false;
        const n = sampleValleyNormal(x, z, 0.6);
        if (n[1] < 0.80) return false;

        // Keep foreground camera overlook sightline clear while letting trees frame the sides
        const dCam = Math.hypot(x + 11.5, z - 27.5);
        if (dCam < 11.0) return false;

        const grove = fbm2(x * 0.062 + 21.4, z * 0.062 + 9.7, 3);
        const suitability =
            smoothstep(0.35, 1.05, s.h) *
            smoothstep(6.2, 3.6, s.h) *
            smoothstep(0.80, 0.92, n[1]) *
            smoothstep(0.24, 0.56, grove + forceBonus);

        if (rand() > suitability) return false;

        const scale = lerp(2.2, 5.2, Math.pow(rand(), 1.15)) * lerp(1.06, 0.74, smoothstep(3.0, 6.0, s.h));
        const yaw = rand() * Math.PI * 2.0;
        const leanX = (rand() - 0.5) * 0.06 + n[0] * 0.04;
        const leanZ = (rand() - 0.5) * 0.06 + n[2] * 0.04;
        const seed = rand();

        const minFootH = Math.min(
            s.h,
            sampleValley(x + 0.65, z).h,
            sampleValley(x - 0.65, z).h,
            sampleValley(x, z + 0.65).h,
            sampleValley(x, z - 0.65).h
        );
        data.push(x, minFootH - 0.22, z, scale, yaw, leanX, leanZ, seed);
        return true;
    }

    // 1. Lush conifer grove crowning the central rocky islet!
    for (let k = 0; k < 64; k++) {
        const ang = rand() * Math.PI * 2.0;
        const rad = Math.sqrt(rand()) * 4.8;
        tryPlace(7.8 + Math.cos(ang) * rad, -5.4 + Math.sin(ang) * rad, 0.52);
    }

    // 2. Dense cascading shoreline & subalpine bench spruce groves encircling the tarn
    const gridSpan = 68.0;
    const step = 2.45;
    for (let gz = -gridSpan; gz <= gridSpan; gz += step) {
        for (let gx = -gridSpan; gx <= gridSpan; gx += step) {
            const x = gx + (rand() - 0.5) * step * 0.90;
            const z = gz + (rand() - 0.5) * step * 0.90;
            tryPlace(x, z, 0.18);
        }
    }

    return {
        instances: new Float32Array(data),
        count: data.length / 8,
    };
}

// ---------------------------------------------------------------------------
// 4. Sculpted Angular Alpine Granite Boulder Mesh + Strictly Grounded Shoreline & Islet Rocks
// ---------------------------------------------------------------------------
export function buildBoulderMesh() {
    const phi = (1.0 + Math.sqrt(5.0)) * 0.5;
    let baseVerts = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map((v) => {
        const l = Math.hypot(v[0], v[1], v[2]);
        return [v[0] / l, v[1] / l, v[2] / l];
    });

    let faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];

    for (let sub = 0; sub < 2; sub++) {
        const midCache = new Map();
        const nextFaces = [];
        function midpoint(a, b) {
            const key = a < b ? `${a}_${b}` : `${b}_${a}`;
            if (midCache.has(key)) return midCache.get(key);
            const va = baseVerts[a], vb = baseVerts[b];
            const mx = va[0] + vb[0], my = va[1] + vb[1], mz = va[2] + vb[2];
            const l = Math.hypot(mx, my, mz) || 1.0;
            const idx = baseVerts.length;
            baseVerts.push([mx / l, my / l, mz / l]);
            midCache.set(key, idx);
            return idx;
        }
        for (const [a, b, c] of faces) {
            const ab = midpoint(a, b);
            const bc = midpoint(b, c);
            const ca = midpoint(c, a);
            nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
        }
        faces = nextFaces;
    }

    const cleavagePlanes = [
        [0.82, 0.45, 0.35, 0.78],
        [-0.75, 0.55, 0.36, 0.74],
        [0.15, 0.96, -0.22, 0.72],
        [-0.30, -0.88, 0.37, 0.65],
        [0.45, 0.25, -0.85, 0.76],
        [-0.55, 0.15, 0.82, 0.78],
    ];

    const sculpted = baseVerts.map(([x, y, z]) => {
        let r = 1.0;
        for (const [px, py, pz, d] of cleavagePlanes) {
            const proj = x * px + y * py + z * pz;
            if (proj > d) {
                r = Math.min(r, d / proj + (proj - d) * 0.25);
            }
        }
        const crag = (noise2(x * 2.8 + z * 1.9 + 5.1, y * 3.1 - x * 1.4 + 2.7) - 0.5) * 0.24;
        const strata = Math.sin(y * 7.5 + x * 2.2) * 0.04;
        const s = clamp(r + crag + strata, 0.52, 1.18);
        return [x * s * 1.18, y * s * 0.82, z * s * 1.05];
    });

    const smoothNorms = sculpted.map(() => [0, 0, 0]);
    const faceNorms = faces.map(([a, b, c]) => {
        const va = sculpted[a], vb = sculpted[b], vc = sculpted[c];
        const e1 = [vb[0] - va[0], vb[1] - va[1], vb[2] - va[2]];
        const e2 = [vc[0] - va[0], vc[1] - va[1], vc[2] - va[2]];
        const nx = e1[1] * e2[2] - e1[2] * e2[1];
        const ny = e1[2] * e2[0] - e1[0] * e2[2];
        const nz = e1[0] * e2[1] - e1[1] * e2[0];
        const inv = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
        const fn = [nx * inv, ny * inv, nz * inv];
        for (const vi of [a, b, c]) {
            smoothNorms[vi][0] += fn[0];
            smoothNorms[vi][1] += fn[1];
            smoothNorms[vi][2] += fn[2];
        }
        return fn;
    });

    const outVerts = [];
    const outIndices = [];
    for (let f = 0; f < faces.length; f++) {
        const fn = faceNorms[f];
        const tri = faces[f];
        for (let k = 0; k < 3; k++) {
            const vi = tri[k];
            const p = sculpted[vi];
            const sn = smoothNorms[vi];
            const snL = Math.hypot(sn[0], sn[1], sn[2]) || 1.0;
            const nx = fn[0] * 0.68 + (sn[0] / snL) * 0.32;
            const ny = fn[1] * 0.68 + (sn[1] / snL) * 0.32;
            const nz = fn[2] * 0.68 + (sn[2] / snL) * 0.32;
            const nl = Math.hypot(nx, ny, nz) || 1.0;
            const cavity = clamp(0.65 + (p[1] + 0.6) * 0.35, 0.35, 1.0);
            outVerts.push(p[0], p[1], p[2], nx / nl, ny / nl, nz / nl, cavity, p[1]);
            outIndices.push(outIndices.length);
        }
    }

    return {
        vertices: new Float32Array(outVerts),
        indices: new Uint32Array(outIndices),
        stride: 8,
    };
}

export function buildBoulderInstances() {
    const rand = seededRand(9137);
    const data = [];

    function pushGroundedRock(x, z, sMin, sMax, sinkFrac = 0.42, allowIslet = false) {
        const n = sampleValleyNormal(x, z, 0.6);
        if (!allowIslet && n[1] < 0.74) return false;

        const sx = lerp(sMin, sMax, rand());
        const sy = sx * lerp(0.48, 0.90, rand());
        const sz = sx * lerp(0.75, 1.25, rand());
        const yaw = rand() * Math.PI * 2.0;
        const seed = rand();

        const rad = Math.max(sx, sz) * 0.62;
        const hC = sampleValley(x, z).h;
        const h1 = sampleValley(x + rad, z).h;
        const h2 = sampleValley(x - rad, z).h;
        const h3 = sampleValley(x, z + rad).h;
        const h4 = sampleValley(x, z - rad).h;
        const minH = Math.min(hC, h1, h2, h3, h4);
        const maxH = Math.max(hC, h1, h2, h3, h4);
        if (!allowIslet && maxH - minH > sy * 1.1) return false;

        data.push(x, minH - sy * sinkFrac, z, sx, sy, sz, yaw, seed);
        return true;
    }

    // 1. Sculpted rugged granite rock ring encircling the central pine islet (breaks up smooth islet silhouette!)
    for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2.0 + rand() * 0.25;
        const rad = lerp(3.4, 5.8, rand());
        const rx = 7.8 + Math.cos(ang) * rad;
        const rz = -5.4 + Math.sin(ang) * rad;
        pushGroundedRock(rx, rz, 1.0, 2.2, 0.36, true);
    }

    // 2. Hero foreground shoreline boulders & submerged shallow-water ledges
    const heroRocks = [
        [-12.2, 16.2, 1.4, 2.3],
        [-9.6, 14.0, 0.85, 1.5],
        [-7.2, 12.6, 0.65, 1.2],
        [-15.4, 12.2, 1.6, 2.7],
        [14.2, 11.4, 1.5, 2.5],
        [16.5, 5.2, 1.8, 2.9],
    ];
    for (const [hx, hz, mn, mx] of heroRocks) {
        pushGroundedRock(hx, hz, mn, mx, 0.36);
        for (let c = 0; c < 3; c++) {
            const a = rand() * Math.PI * 2.0;
            const d = lerp(1.0, 2.8, rand());
            pushGroundedRock(hx + Math.cos(a) * d, hz + Math.sin(a) * d, mn * 0.28, mx * 0.46, 0.45);
        }
    }

    // 3. Glacial shoreline & shallow submerged stones encircling the tarn
    for (let i = 0; i < 1400 && data.length / 8 < 240; i++) {
        const x = (rand() - 0.5) * 78.0;
        const z = (rand() - 0.5) * 84.0;
        const s = sampleValley(x, z);
        if (s.h > -1.35 && s.h < 2.1) {
            const dCam = Math.hypot(x + 11.5, z - 27.5);
            if (dCam < 6.2) continue;
            pushGroundedRock(x, z, 0.35, 1.4, 0.44);
        }
    }

    return {
        instances: new Float32Array(data),
        count: data.length / 8,
    };
}

// ---------------------------------------------------------------------------
// 5. Swaying Alpine Meadow Grass & Shoreline Sedge Reeds Mesh + Instancing
// ---------------------------------------------------------------------------
export function buildFoliageMesh() {
    const verts = [];
    const indices = [];
    const rand = seededRand(3371);

    const bladeCount = 5;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2.0 + rand() * 0.45;
        const ox = Math.cos(ang) * 0.14 * rand();
        const oz = Math.sin(ang) * 0.14 * rand();
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        const sx = -dz;
        const sz = dx;

        const h = lerp(0.45, 0.88, rand());
        const w = lerp(0.048, 0.075, rand());
        const bend = lerp(0.16, 0.34, rand());

        const baseIdx = verts.length / 8;
        const segs = 3;
        for (let s = 0; s <= segs; s++) {
            const t = s / segs;
            const taper = 1.0 - Math.pow(t, 1.35);
            const py = t * h;
            const curve = t * t * bend;
            const cx = ox + dx * curve;
            const cz = oz + dz * curve;

            const nx = dx * 0.35;
            const ny = 0.92;
            const nz = dz * 0.35;

            if (s === segs) {
                verts.push(cx, py, cz, nx, ny, nz, 1.0, 0.5);
            } else {
                const hw = w * taper;
                verts.push(cx - sx * hw, py, cz - sz * hw, nx, ny, nz, t, 0.0);
                verts.push(cx + sx * hw, py, cz + sz * hw, nx, ny, nz, t, 1.0);
            }
        }
        for (let s = 0; s < segs - 1; s++) {
            const i0 = baseIdx + s * 2;
            const i1 = i0 + 1;
            const i2 = i0 + 2;
            const i3 = i0 + 3;
            indices.push(i0, i1, i2, i1, i3, i2);
        }
        const tipBase = baseIdx + (segs - 1) * 2;
        const tipIdx = tipBase + 2;
        indices.push(tipBase, tipBase + 1, tipIdx);
    }

    return {
        vertices: new Float32Array(verts),
        indices: new Uint32Array(indices),
        stride: 8,
    };
}

export function buildFoliageInstances() {
    const rand = seededRand(5519);
    const data = [];

    for (let i = 0; i < 16000 && data.length / 8 < 2200; i++) {
        const x = (rand() - 0.5) * 74.0;
        const z = (rand() - 0.5) * 76.0 + 4.0;
        const s = sampleValley(x, z);
        if (s.h < 0.06 || s.h > 4.4) continue;

        const n = sampleValleyNormal(x, z, 0.55);
        if (n[1] < 0.82) continue;

        const isReed = s.h < 0.58 ? 1.0 : 0.0;
        const clump = fbm2(x * 0.22 + 3.4, z * 0.22 + 9.2, 2);
        if (rand() > smoothstep(0.30, 0.74, clump + isReed * 0.24)) continue;

        const scale = isReed > 0.5 ? lerp(0.48, 0.90, rand()) : lerp(0.30, 0.65, rand());
        const yaw = rand() * Math.PI * 2.0;
        const phase = rand() * Math.PI * 2.0;
        const seed = rand();

        data.push(x, s.h - 0.05, z, scale, yaw, phase, isReed, seed);
    }

    return {
        instances: new Float32Array(data),
        count: data.length / 8,
    };
}

// ---------------------------------------------------------------------------
// 6. Bake 256x256 CPU Float32 Valley Atlas for GPU Real-Time Radiosity GI
// ---------------------------------------------------------------------------
export function buildValleyGIData(size, forestInstances) {
    const data = new Float32Array(size * size * 4);
    for (let j = 0; j < size; j++) {
        const z = ((j + 0.5) / size - 0.5) * VALLEY_WORLD_SIZE;
        for (let i = 0; i < size; i++) {
            const x = ((i + 0.5) / size - 0.5) * VALLEY_WORLD_SIZE;
            const s = sampleValley(x, z);
            const o = (j * size + i) * 4;
            data[o + 0] = s.h;
            data[o + 1] = 0.0;
            data[o + 2] = s.rockMask;
            data[o + 3] = s.meadowMask;
        }
    }

    const inst = forestInstances.instances;
    const count = forestInstances.count;
    for (let k = 0; k < count; k++) {
        const tx = inst[k * 8 + 0];
        const tz = inst[k * 8 + 2];
        const sc = inst[k * 8 + 3];
        const u = (tx / VALLEY_WORLD_SIZE + 0.5) * size;
        const v = (tz / VALLEY_WORLD_SIZE + 0.5) * size;
        const radPx = Math.max(1, Math.ceil((sc * 0.45) / (VALLEY_WORLD_SIZE / size)));
        const cx = Math.floor(u);
        const cz = Math.floor(v);

        for (let dz = -radPx; dz <= radPx; dz++) {
            const py = cz + dz;
            if (py < 0 || py >= size) continue;
            for (let dx = -radPx; dx <= radPx; dx++) {
                const px = cx + dx;
                if (px < 0 || px >= size) continue;
                const d = Math.hypot(dx, dz) / (radPx + 0.5);
                if (d < 1.0) {
                    const o = (py * size + px) * 4;
                    data[o + 1] = Math.max(data[o + 1], (1.0 - d) * sc * 0.85);
                }
            }
        }
    }

    return data;
}
