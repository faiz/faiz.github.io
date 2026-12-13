// Shared deterministic terrain, stream, trail, vista, and biome math.
// Imported identically by both Node.js scene exporter (for C++ GI baker) and live Three.js runtime.

export const WORLD_SIZE = 96.0;
export const WORLD_HALF = WORLD_SIZE * 0.5;
export const PLAY_RADIUS = 37.5;
export const WATER_Y = -0.35;

// Golden-hour sun (~24° elevation) streaming diagonally from West-Northwest through cathedral trunks & canopy breaks
const _sx = -0.71, _sy = 0.42, _sz = -0.56;
const _sl = Math.hypot(_sx, _sy, _sz);
export const SUN_DIR = [_sx / _sl, _sy / _sl, _sz / _sl];

export function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function noise2(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uz);
}

export function fbm2(x, z, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise2(x * freq + i * 19.3, z * freq - i * 11.7);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

// Winding crystal forest creek flowing from NW cascade (-15, -24) -> Emerald Pool (-10, -10) -> Crossing (-1.5, 4) -> SE exit (8, 36)
export function streamCenterX(z) {
  return (
    -4.5 +
    0.42 * z +
    4.2 * Math.sin(z * 0.085 + 0.55) +
    1.5 * Math.cos(z * 0.17 - 0.8)
  );
}

export function streamHalfWidth(z) {
  // Widens gracefully into the Emerald Pool around z = -10
  const poolExpand = 3.8 * Math.exp(-Math.pow((z + 10.5) / 6.2, 2));
  const crossingNarrow = -0.35 * Math.exp(-Math.pow((z - 4.5) / 4.0, 2));
  return 2.15 + poolExpand + crossingNarrow + 0.35 * Math.sin(z * 0.23);
}

export function getPoolInfluence(x, z) {
  const dx = (x + 10.2) / 6.8;
  const dz = (z + 10.5) / 6.4;
  const d2 = dx * dx + dz * dz;
  return Math.exp(-d2 * 1.35);
}

// Natural looped mossy walking trail connecting all 6 named vistas
export const TRAIL_WAYPOINTS = [
  [5.5, 19.0],
  [5.2, 13.0],
  [3.8, 7.0],
  [-1.5, 4.5], // Moss Creek Crossing (stepping stones)
  [-9.5, 6.2],
  [-15.5, 6.0], // Fern Hollow
  [-17.0, -1.5],
  [-12.0, -4.5],
  [-4.5, -4.2], // Emerald Pool Overlook
  [1.5, -10.5],
  [7.0, -17.0], // Grandmother Root Arch
  [14.5, -12.0],
  [16.5, -2.5], // Silver Birch Glade
  [14.0, 7.5],
  [9.5, 14.5],
  [5.5, 19.0],
];

function distToSegment(px, pz, ax, az, bx, bz) {
  const abx = bx - ax;
  const abz = bz - az;
  const len2 = abx * abx + abz * abz;
  const t = len2 > 1e-6 ? clamp(((px - ax) * abx + (pz - az) * abz) / len2, 0, 1) : 0;
  const cx = ax + abx * t;
  const cz = az + abz * t;
  return Math.hypot(px - cx, pz - cz);
}

export function getTrailDistance(x, z) {
  let minD = 999;
  for (let i = 0; i < TRAIL_WAYPOINTS.length - 1; i++) {
    const a = TRAIL_WAYPOINTS[i];
    const b = TRAIL_WAYPOINTS[i + 1];
    const d = distToSegment(x, z, a[0], a[1], b[0], b[1]);
    if (d < minD) minD = d;
  }
  return minD;
}

// Strategic sunlit canopy breaks (glades) so golden shafts carve dramatic light pools
export const CANOPY_OPENINGS = [
  { x: 1.0, z: 9.0, r: 7.5 },    // Cathedral Grove sunbeam landing & creek approach
  { x: -3.0, z: 2.0, r: 6.8 },   // Moss Creek Crossing & nurse log spotlight
  { x: -10.5, z: -10.5, r: 9.5 }, // Emerald Pool open sky reflection window
  { x: 14.5, z: -3.5, r: 10.5 },  // Silver Birch Glade sunlit wildflower clearing
  { x: -11.5, z: 5.5, r: 4.5 },   // Tight shaft piercing into Fern Hollow
  { x: 5.0, z: -15.5, r: 6.5 },   // Grandmother Root Arch sunlit vista
];

export function getCanopyOpenness(x, z) {
  let open = 0;
  for (const g of CANOPY_OPENINGS) {
    const d = Math.hypot(x - g.x, z - g.z);
    open = Math.max(open, 1.0 - smoothstep(g.r * 0.35, g.r * 1.15, d));
  }
  return open;
}

// Cascade cliff rise upstream of the Emerald Pool around (-13.5, -20.5)
export function getCascadeRise(x, z) {
  const upstream = smoothstep(-16.2, -21.5, z);
  const lateral = Math.exp(-Math.pow((x + 13.5) / 11.5, 2));
  return upstream * lateral * 2.55;
}

export function getTerrainHeight(x, z) {
  // Base organic undulating forest floor
  const macro = (fbm2(x * 0.032 + 3.1, z * 0.032 - 2.4, 4) - 0.5) * 3.4;
  const med = (fbm2(x * 0.095 - 7.3, z * 0.095 + 5.2, 3) - 0.5) * 0.85;
  const micro = (noise2(x * 0.35 + 1.1, z * 0.35 - 4.7) - 0.5) * 0.16;

  // Gently sloped valley — higher on North/East/West ridges, lower along stream corridor
  let h = 0.72 + macro + med + micro;

  // Gentle overlook rise toward Grandmother Root Arch (NE) and Birch Glade (E)
  h += smoothstep(6.0, 26.0, x) * 1.45;
  h += smoothstep(-6.0, -26.0, z) * 1.75;
  // Fern Hollow cozy sunken basin around (-15, 6)
  const fernDist = Math.hypot(x + 15.0, z - 6.0);
  h -= 0.75 * (1.0 - smoothstep(2.0, 12.0, fernDist));

  // Silver Birch Glade gently flattened sunlit meadow shelf
  const birchDist = Math.hypot(x - 14.5, z + 3.0);
  const birchFlat = 1.0 - smoothstep(3.0, 11.0, birchDist);
  h = lerp(h, 1.55 + med * 0.35, birchFlat * 0.65);

  // Outer forested valley amphitheater rim (higher on backdrop E/S/N, gently open on sunward WNW flank so golden light pours in!)
  const rad = Math.hypot(x, z);
  const rim = smoothstep(30.0, 47.0, rad);
  const sunFlank = rad > 1.0 ? clamp((x * SUN_DIR[0] + z * SUN_DIR[2]) / rad, 0, 1) : 0;
  const rimHeight = lerp(9.5, 1.8, smoothstep(0.2, 0.85, sunFlank));
  h += rim * rim * rimHeight;

  // Cascade ledge feeding the Emerald Pool from the NW
  h += getCascadeRise(x, z);

  // Carve winding crystal woodland brook (shallow natural gentle mossy banks, deepening gracefully into Emerald Pool!)
  const sx = streamCenterX(z);
  const sw = streamHalfWidth(z);
  const sDist = Math.abs(x - sx);
  const poolInf = getPoolInfluence(x, z);

  const belowCascade = 1.0 - smoothstep(-16.8, -19.8, z);

  // Broad gentle valley flood-terrace so banks slope smoothly down to the water (~0.18..0.42m above WATER_Y)
  const bankFlank = (1.0 - smoothstep(sw * 0.65, sw * 2.85, sDist)) * belowCascade;
  const innerBed = (1.0 - smoothstep(sw * 0.25, sw * 1.18, sDist)) * belowCascade;
  const bedDepth = lerp(-0.72, -1.28, clamp(poolInf * 1.35, 0, 1));
  const bankH = lerp(h, 0.14 + med * 0.22 + micro * 0.4, bankFlank * 0.78);
  h = lerp(bankH, bedDepth + micro * 0.35, innerBed);

  // Smooth rounded Emerald Pool basin
  const poolBedMask = smoothstep(0.24, 0.72, poolInf) * belowCascade;
  h = lerp(h, -1.24 + micro * 0.3, poolBedMask * 0.85);

  // Gentle trail smoothing outside water so walking feels organic yet never snaggy
  const tDist = getTrailDistance(x, z);
  const onDryLand = smoothstep(WATER_Y + 0.08, WATER_Y + 0.45, h);
  const trailFlatten = (1.0 - smoothstep(0.8, 2.3, tDist)) * onDryLand;
  h -= trailFlatten * 0.07;

  return h;
}

export function getTerrainNormal(x, z) {
  const eps = 0.22;
  const hL = getTerrainHeight(x - eps, z);
  const hR = getTerrainHeight(x + eps, z);
  const hD = getTerrainHeight(x, z - eps);
  const hU = getTerrainHeight(x, z + eps);
  const nx = hL - hR;
  const ny = 2.0 * eps;
  const nz = hD - hU;
  const inv = 1.0 / Math.hypot(nx, ny, nz);
  return [nx * inv, ny * inv, nz * inv];
}

// Material blending weights used identically by shader & C++ GI baker (for accurate bounce albedo!)
export function getTerrainMaterials(x, z, h = null, ny = null) {
  if (h === null) h = getTerrainHeight(x, z);
  if (ny === null) ny = getTerrainNormal(x, z)[1];

  const sx = streamCenterX(z);
  const sw = streamHalfWidth(z);
  const sDist = Math.abs(x - sx);
  const n1 = fbm2(x * 0.14 + 4.2, z * 0.14 - 8.1, 3);
  const n2 = fbm2(x * 0.31 - 3.7, z * 0.31 + 2.9, 2);
  const tDist = getTrailDistance(x, z);

  // Stream pebbles strictly in submerged creek bed and low wet waterline (not plastered high up dry banks!)
  const pebbleW = clamp(
    smoothstep(WATER_Y + 0.14, WATER_Y - 0.12, h),
    0,
    1
  );

  // Exposed stratified granite on steep slopes and near cascade
  const slope = 1.0 - ny;
  const rockW = clamp(
    smoothstep(0.18, 0.38, slope + (n2 - 0.5) * 0.08) +
      getCascadeRise(x, z) * 0.48,
    0,
    1
  );

  // Lush velvet moss thrives in shaded moist areas, creek banks, Fern Hollow, and slopes
  const open = getCanopyOpenness(x, z);
  const bankMoisture = Math.exp(-Math.pow(Math.max(0, sDist - sw) / 5.5, 2));
  const fernMoisture = 1.0 - smoothstep(3.0, 14.0, Math.hypot(x + 15.0, z - 6.0));
  const trailClear = smoothstep(0.55, 1.75, tDist);
  const mossRaw = clamp(
    (0.36 + bankMoisture * 0.52 + fernMoisture * 0.55 + (1.0 - open) * 0.24 + (n1 - 0.44) * 0.72) *
      trailClear,
    0,
    1
  );
  const mossW = smoothstep(0.36, 0.68, mossRaw) * (1.0 - pebbleW) * (1.0 - rockW * 0.72);

  // Forest duff (damp dark soil + fallen pine needles + bronze oak leaves) covers trails & drier ground
  const duffW = clamp(1.0 - pebbleW - rockW * 0.85 - mossW, 0, 1);

  // Wetness near water surface (darkens albedo and lowers roughness)
  const wetness = clamp(smoothstep(WATER_Y + 0.38, WATER_Y + 0.02, h), 0, 1);

  const sum = duffW + mossW + pebbleW + rockW + 1e-5;
  return {
    duff: duffW / sum,
    moss: mossW / sum,
    pebbles: pebbleW / sum,
    rock: rockW / sum,
    wetness,
    trail: (1.0 - trailClear) * (1.0 - pebbleW),
  };
}

// 6 Curated Walkable Vistas / Starting Points (carefully framed on dry mossy trails with cathedral sightlines!)
export const VISTAS = [
  {
    id: 'cathedral',
    name: 'Cathedral Grove',
    subtitle: 'Towering mossy firs, sunbeams, and sunlit fern trail',
    pos: [7.6, 13.8],
    lookAt: [-3.5, 2.2, 0.5],
  },
  {
    id: 'crossing',
    name: 'Moss Creek Crossing',
    subtitle: 'Stepping stones, mossy nurse log, and clear mirrored brook',
    pos: [4.8, 6.4],
    lookAt: [-5.5, 1.2, -2.5],
  },
  {
    id: 'pool',
    name: 'Emerald Pool & Cascade',
    subtitle: 'Mirrored canopy basin, mossy granite cascade, and submerged pebbles',
    pos: [-3.4, -3.6],
    lookAt: [-12.5, 1.2, -14.8],
  },
  {
    id: 'fernhollow',
    name: 'Fern Hollow',
    subtitle: 'Deep emerald bounce light, sword ferns, and woodland fungi',
    pos: [-15.2, 6.8],
    lookAt: [-4.5, 1.4, 4.2],
  },
  {
    id: 'birchglade',
    name: 'Silver Birch Glade',
    subtitle: 'Sun-drenched wildflowers, white birch bark, and swallowtail butterflies',
    pos: [16.2, -0.8],
    lookAt: [4.5, 1.8, -7.2],
  },
  {
    id: 'rootarch',
    name: 'Grandmother Overlook',
    subtitle: 'Ancient buttressed beech overlooking the misty golden valley',
    pos: [7.2, -16.2],
    lookAt: [-5.5, 1.4, 0.5],
  },
];
