// Full-Screen HDR Post-Processing Shaders (GLSL3):
// 1. Sky Dome Pass (physical Rayleigh+Mie sky + blazing sun disc + atmospheric clouds)
// 2. Real-Time Ray-Marched Volumetric God Rays Pass (shadow-map sampled sunbeams + dusty shafts)
// 3. Separable HDR Bloom Threshold & Dual-Filter Blur
// 4. Final AgX Filmic HDR Composite + Real-Time GTAO & Contact Shadows + Cool/Warm Split-Grade + Body-Cam Lens

export const FULLSCREEN_VERT = /* glsl */ `
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const SKY_VERT = /* glsl */ `
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`;

export const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyMie;
uniform vec3 uSunDiscColor;
uniform float uSkyScale;
in vec3 vDir;
out vec4 fragColor;

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(max(1.0 - up, 1e-4), 3.0);
  vec3 sky = mix(uSkyZenith, uSkyHorizon, horiz);

  float sunCos = max(1e-4, dot(dir, uSunDir));
  // Intense golden-white forward Mie glow so sun-facing arched windows blaze
  float mie = pow(sunCos, 3.0) * 1.65 + pow(sunCos, 16.0) * 3.8 + pow(sunCos, 44.0) * 2.9;
  sky += uSkyMie * mie;
  // Below the horizon fade to dark earth: nothing under the horizon ever bleeds cream-white
  if (dir.y < 0.0) {
    sky = mix(sky, mix(uSkyHorizon * 0.14, vec3(0.015, 0.014, 0.016), smoothstep(0.0, -0.14, dir.y)), smoothstep(0.0, -0.04, dir.y));
  }

  if (dir.y > 0.03) {
    vec2 cloudUv = dir.xz / (dir.y + 0.16) * 1.5;
    float w = sin(cloudUv.x * 2.2 + cos(cloudUv.y * 1.8)) * 0.5 + 0.5;
    float w2 = sin(cloudUv.x * 5.1 - cloudUv.y * 4.1) * 0.5 + 0.5;
    float cirrus = smoothstep(0.48, 0.88, w * 0.62 + w2 * 0.38) * smoothstep(0.03, 0.24, dir.y) * 0.34;
    vec3 cloudCol = mix(uSkyHorizon * 0.58, uSkyHorizon * 1.24, pow(sunCos, 3.0));
    sky = mix(sky, cloudCol, cirrus);
  }

  float sunDisc = smoothstep(0.9983, 0.9994, sunCos);
  sky += uSunDiscColor * sunDisc;

  fragColor = vec4(safeHDR(sky * uSkyScale, 24.0), 1.0);
}
`;

// Real-Time Ray-Marched Volumetric God Rays (sampling high-res shadow map for crisp window/skylight/arch beams!)
export const VOLUMETRIC_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D tDepth;
uniform sampler2D uShadowMap;
uniform mat4 uInvProj;
uniform mat4 uInvView;
uniform mat4 uShadowMatrix;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uVolColor;
uniform float uTime;
uniform int uSteps;
uniform float uIntensity;

in vec2 vUv;
out vec4 fragColor;

const float PI = 3.14159265359;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float hash3(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float hgPhase(float cosTheta, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.001), 1.5));
}

void main() {
  if (uIntensity <= 0.001) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  float rawDepth = texture(tDepth, vUv).r;
  vec4 ndc = vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec4 viewPos = uInvProj * ndc;
  viewPos /= viewPos.w;
  vec3 worldEnd = (uInvView * viewPos).xyz;

  vec3 rayVec = worldEnd - uCamPos;
  float maxDist = min(length(rayVec), 34.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // v9: near-pure forward Mie (HG g = 0.78, peak clamped <= 0.78) with only a 3% isotropic share:
  // shafts stay directional with genuinely DARK gaps between the window piers (no uniform haze sheet).
  float phase = mix(min(hgPhase(cosTheta, 0.78), 0.78) * 1.05, hgPhase(cosTheta, 0.18) * 0.75, 0.03);

  // Static low-discrepancy jitter (no frame flicker); the separable blur reconstructs it smoothly
  float jitter = ign(gl_FragCoord.xy);
  float jitter2 = ign(gl_FragCoord.yx * 1.37 + 11.0);
  int steps = clamp(uSteps, 10, 48);
  // Per-pixel stepLen jitter decorrelates banding so thin mullion gaps carve individual light streaks
  float stepScale = 0.94 + 0.12 * jitter2;
  float invSteps = 1.0 / float(steps);

  float scatter = 0.0;
  float transmittance = 1.0;

  for (int i = 0; i < 48; i++) {
    if (i >= steps) break;
    // Mildly front-loaded distribution (x^1.35): denser samples near the camera where shafts read sharpest
    float x = clamp((float(i) + jitter) * invSteps * stepScale, 0.0, 1.0);
    float t = maxDist * pow(x, 1.35);
    float stepLen = maxDist * 1.35 * pow(max(x, 0.02), 0.35) * invSteps * stepScale;
    vec3 p = uCamPos + rayDir * t;

    vec4 sc = uShadowMatrix * vec4(p, 1.0);
    vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
    float lit = 0.0;
    if (proj.x > 0.002 && proj.x < 0.998 && proj.y > 0.002 && proj.y < 0.998 && proj.z < 0.999) {
      float mapDepth = texture(uShadowMap, proj.xy).r;
      lit = (proj.z - 0.00025 <= mapDepth) ? 1.0 : 0.0;
    }

    // Strict 0.0 scatter in shadow: dark corners stay pitch-crisp, only sunlit air glows golden
    if (lit > 0.5) {
      // Sharp upward decay + ceiling cut-off: the dark timber vault & trusses never glow beige
      float heightFog = exp(-max(p.y - 1.0, 0.0) * 0.28);
      float ceilFade = 1.0 - smoothstep(8.2, 11.4, p.y);
      // v9: near-camera clarity pushed to 3.2..8.8 m -> no blurry near-camera wedge at frame edges
      // (balcony left edge), near basin water stays pitch dark; mid/far shafts carry the look.
      float nearFade = smoothstep(3.2, 8.8, t);
      // Floor-hugging dusty mist (pool basin & concrete floors), ~0.55x
      float floorMist = exp(-max(p.y + 0.35, 0.0) * 1.15) * 0.36;
      // 3D turbulent dusty air wisps (2 octaves, slowly drifting)
      vec3 wp = p * 0.26 + vec3(uTime * 0.035, -uTime * 0.018, uTime * 0.025);
      float turb = noise3(wp) * 0.65 + noise3(wp * 2.7 + vec3(5.1, 1.3, 7.7)) * 0.35;
      float wisp = 0.24 + 1.10 * smoothstep(0.18, 0.86, turb);
      // Broad, gentle vertical gradient instead of a world-Y step: low sunken-basin air is thinner
      // (0.32x at -1.8 m) and ramps continuously to full density by 3.6 m -> no horizontal fog shelf.
      float lowAtten = mix(0.32, 1.0, smoothstep(-1.8, 3.6, p.y));
      // v9: base density ~0.55x of v8 (no uniform fog sheet); v10: x1.28 so separated shafts pop
      float density = 1.28 * (0.00028 + 0.0029 * heightFog + 0.0026 * floorMist) * wisp * ceilFade * nearFade * lowAtten;
      scatter += transmittance * density * stepLen;
      transmittance *= exp(-density * stepLen * 0.42);
    }
  }

  scatter = min(scatter, 0.44);
  vec3 shaftCol = uSunColor * uVolColor * scatter * phase * uIntensity;
  shaftCol = vec3(
    (isnan(shaftCol.x) || isinf(shaftCol.x)) ? 0.0 : clamp(shaftCol.x, 0.0, 24.0),
    (isnan(shaftCol.y) || isinf(shaftCol.y)) ? 0.0 : clamp(shaftCol.y, 0.0, 24.0),
    (isnan(shaftCol.z) || isinf(shaftCol.z)) ? 0.0 : clamp(shaftCol.z, 0.0, 24.0)
  );
  fragColor = vec4(shaftCol, 1.0);
}
`;

// Separable soft blur for half-res volumetric shafts & HDR bloom
export const BLUR_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tInput;
uniform vec2 uDirection;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

vec3 sanitizeHDR(vec3 c) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 24.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 24.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 24.0)
  );
}

vec3 thresh(vec3 raw) {
  vec3 c = sanitizeHDR(raw);
  if (uThreshold <= 0.0) return c;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // Soft quadratic knee: sunlit arched windows & roof holes bloom smoothly into adjacent dark mullions
  float soft = smoothstep(uThreshold * 0.70, uThreshold * 1.60, l);
  // Karis-style luminance weighting tames single-pixel specular fireflies (no sparkly bloom flicker)
  float karis = 1.0 / (1.0 + max(l - uThreshold * 2.5, 0.0) * 0.12);
  return min(c, vec3(7.0)) * soft * karis * 0.50;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.15;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
}
`;

// Physically-based mip-pyramid bloom (Jimenez / COD:AW style):
// BLOOM_DOWN_FRAG: 13-tap energy-conserving downsample; first pass applies a smooth quadratic-knee
//                  threshold + Karis partial averaging (kills firefly sparkle bloom). 1 sampler.
// BLOOM_UP_FRAG:   9-tap tent upsample of the coarser level, added onto the finer level. 2 samplers.
export const BLOOM_DOWN_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tInput;
uniform vec2 uTexel;      // source texel size
uniform float uThreshold; // > 0 only on the first (prefilter) pass

in vec2 vUv;
out vec4 fragColor;

const vec3 LW = vec3(0.2126, 0.7152, 0.0722);

vec3 tap(vec2 o) {
  vec3 c = texture(tInput, vUv + o * uTexel).rgb;
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 24.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 24.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 24.0)
  );
}

vec3 prefilter(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float knee = uThreshold * 0.5;
  float rq = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
  rq = rq * rq / (4.0 * knee + 1e-5);
  float w = max(rq, br - uThreshold) / max(br, 1e-5);
  return c * w;
}

void main() {
  vec3 a = tap(vec2(-2.0, -2.0)), b = tap(vec2(0.0, -2.0)), c = tap(vec2(2.0, -2.0));
  vec3 d = tap(vec2(-1.0, -1.0)), e = tap(vec2(1.0, -1.0));
  vec3 f = tap(vec2(-2.0, 0.0)), g = tap(vec2(0.0, 0.0)), h = tap(vec2(2.0, 0.0));
  vec3 i = tap(vec2(-1.0, 1.0)), j = tap(vec2(1.0, 1.0));
  vec3 k = tap(vec2(-2.0, 2.0)), l = tap(vec2(0.0, 2.0)), m = tap(vec2(2.0, 2.0));

  vec3 g0 = (d + e + i + j) * 0.25;
  vec3 g1 = (a + b + f + g) * 0.25;
  vec3 g2 = (b + c + g + h) * 0.25;
  vec3 g3 = (f + g + k + l) * 0.25;
  vec3 g4 = (g + h + l + m) * 0.25;

  vec3 result;
  if (uThreshold > 0.0) {
    g0 = prefilter(g0); g1 = prefilter(g1); g2 = prefilter(g2); g3 = prefilter(g3); g4 = prefilter(g4);
    // Karis partial average: each group weighted by 1/(1+luma) -> no single-pixel firefly blooms
    float w0 = 0.5   / (1.0 + dot(g0, LW));
    float w1 = 0.125 / (1.0 + dot(g1, LW));
    float w2 = 0.125 / (1.0 + dot(g2, LW));
    float w3 = 0.125 / (1.0 + dot(g3, LW));
    float w4 = 0.125 / (1.0 + dot(g4, LW));
    result = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / max(w0 + w1 + w2 + w3 + w4, 1e-5);
  } else {
    result = g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125;
  }
  fragColor = vec4(result, 1.0);
}
`;

export const BLOOM_UP_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tInput;  // coarser level (already accumulated)
uniform sampler2D tBase;   // finer level (downsample chain)
uniform vec2 uTexel;       // coarser-level texel size
uniform float uRadius;     // tent radius in coarse texels
uniform float uUpWeight;   // energy-normalised blend weight of the upsampled coarse contribution

in vec2 vUv;
out vec4 fragColor;

vec3 tap(vec2 o) {
  return max(texture(tInput, vUv + o * uTexel * uRadius).rgb, vec3(0.0));
}

void main() {
  vec3 up = tap(vec2(0.0)) * 4.0
          + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0
          + (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0)));
  up *= 1.0 / 16.0;
  vec3 base = max(texture(tBase, vUv).rgb, vec3(0.0));
  // Energy-normalised: U0 = .5 L0 + .25 L1 + .125 L2 + .125 L3 -> smooth exponential tail, 1x energy
  vec3 outC = mix(base, up, uUpWeight);
  outC = vec3(
    (isnan(outC.x) || isinf(outC.x)) ? 0.0 : min(outC.x, 64.0),
    (isnan(outC.y) || isinf(outC.y)) ? 0.0 : min(outC.y, 64.0),
    (isnan(outC.z) || isinf(outC.z)) ? 0.0 : min(outC.z, 64.0)
  );
  fragColor = vec4(outC, 1.0);
}
`;

// Final HDR Composite + GTAO & Contact Shadows + AgX Filmic Punchy Grade + Body-Cam Optical Finishing
// Strictly 4 fragment samplers (tScene, tVolumetric, tBloom, tSSAO)!
export const COMPOSITE_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tVolumetric;
uniform sampler2D tBloom;
uniform sampler2D tSSAO;
uniform float uExposure;
uniform float uTime;
uniform float uBodyCamLens;
uniform float uSSAOStrength;
uniform float uContrastBoost;

in vec2 vUv;
out vec4 fragColor;

vec3 sanitizeHDR(vec3 c) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 32.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 32.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 32.0)
  );
}

vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return + 15.5 * x4 * x2
         - 40.14 * x4 * x
         + 31.96 * x4
         - 6.868 * x2 * x
         + 0.4298 * x2
         + 0.1191 * x
         - 0.00232;
}

vec3 agxTonemap(vec3 val, float contrastBoost) {
  const mat3 agx_mat = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104
  );
  const mat3 agx_mat_inv = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116
  );
  const float min_ev = -12.47393;
  const float max_ev = 4.026069;

  val = max(val, vec3(1e-6));
  val = agx_mat * val;
  val = clamp(log2(val), min_ev, max_ev);
  val = (val - min_ev) / (max_ev - min_ev);
  val = agxDefaultContrastApprox(val);
  val = agx_mat_inv * val;

  val = clamp(val, 0.0, 1.0);
  float cb1 = clamp(contrastBoost, 0.0, 1.0);
  // v10 black-point toe crush (soft, kink-free): ~(val - 0.003) for mids, quadratic roll to 0 below ~0.004
  // so deep shadows land near sRGB 5..12 instead of lifted sepia grey. Pure black stays exactly 0.
  const float TOE = 0.0030;
  vec3 crushed = (val * val) / (val + vec3(TOE)) * (1.0 + TOE);
  val = mix(val, crushed, cb1);
  // Steeper filmic contrast
  val = pow(val, vec3(1.13 + contrastBoost * 0.10));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.20);

  // Neutral-cool white balance (~ -300 K) over the shadow..midtone range: kills the global sepia cast
  float midMask = 1.0 - smoothstep(0.30, 0.75, luma);
  val *= mix(vec3(1.0), vec3(0.95, 0.98, 1.05), midMask * cb1);
  // Complementary split-tone: shadows (luma < 0.35) cool teal-slate/blue (R -0.025, B +0.020 relative,
  // purely multiplicative -> black is never lifted); sunlit highlights (luma > 0.38) fiery warm orange-amber.
  float shMask = 1.0 - smoothstep(0.04, 0.35, luma);
  float deepMask = 1.0 - smoothstep(0.0, 0.06, luma);
  val *= mix(vec3(1.0), vec3(0.975, 1.0, 1.020), shMask * cb1);
  val *= mix(vec3(1.0), vec3(0.90, 0.98, 1.10), deepMask * 0.45 * cb1);
  float hiWarm = smoothstep(0.38, 0.85, luma) * cb1;
  val *= mix(vec3(1.0), vec3(1.08, 0.98, 0.86), hiWarm);
  return clamp(val, 0.0, 1.0);
}

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Luminance-only unsharp detail in a compressed (Reinhard) domain: halo-free on HDR edges
vec3 microSharpen(vec3 hdr, vec2 uv, vec2 texel, float amount) {
  const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
  float lc = dot(hdr, LW);
  float ln = dot(sanitizeHDR(texture(tScene, uv + vec2(texel.x, 0.0)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv - vec2(texel.x, 0.0)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv + vec2(0.0, texel.y)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv - vec2(0.0, texel.y)).rgb), LW);
  ln *= 0.25;
  float cc = lc / (1.0 + lc);
  float cn = ln / (1.0 + ln);
  float cs = clamp(cc + amount * (cc - cn), 0.0, 0.995);
  float ls = cs / (1.0 - cs);
  float ratio = clamp(ls / max(lc, 1e-5), 0.85, 1.18);
  return lc > 1e-5 ? hdr * ratio : hdr;
}

void main() {
  vec2 centered = vUv - 0.5;
  float r2 = dot(centered, centered);

  // Whisper chromatic aberration only at the extreme corners of the body-cam lens
  // 0 across the central 50% of the frame, <= ~0.9 px at the extreme corners
  float caMask = smoothstep(0.0625, 0.50, r2);
  vec2 caOff = centered * caMask * 0.0021 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, clamp(vUv + caOff, vec2(0.001), vec2(0.999))).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, clamp(vUv - caOff, vec2(0.001), vec2(0.999))).b;
  hdr = sanitizeHDR(hdr);

  // Crisp photographic micro-contrast (4-tap luminance unsharp) right before AgX: concrete grit & brick
  vec2 texel = 1.0 / vec2(textureSize(tScene, 0));
  hdr = microSharpen(hdr, vUv, texel, 0.06);

  // Apply real-time depth-reconstructed GTAO + Screen-Space Sun Contact Shadows!
  // Luminance-aware: deepens shadowed crevices & contact points dramatically without dimming glowing neon/sky!
  vec3 ssaoSample = texture(tSSAO, vUv).rgb;
  float gtao = clamp(ssaoSample.r, 0.08, 1.0);
  float contactSh = clamp(ssaoSample.g, 0.14, 1.0);
  float linZ = ssaoSample.b;
  if (linZ < 75.0 && uSSAOStrength > 0.01) {
    float hdrLum = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
    // Protect blazing HDR emissives / specular hotspots from AO darkening
    float emProtect = smoothstep(1.2, 4.2, hdrLum);
    float occFactor = mix(1.0, gtao, uSSAOStrength * (1.0 - emProtect * 0.82));
    // v9: contact shadows mostly ignore emissive protection -> sunlit floor debris still locks to the floor
    float csFactor = mix(1.0, contactSh, min(uSSAOStrength * 0.95, 1.0) * (1.0 - emProtect * 0.25));
    // Colored multi-bounce AO prevents muddy grey-black occlusion by saturating deep shadows slightly!
    vec3 colAO = mix(hdr * 0.55 + vec3(0.002), vec3(1.0), occFactor);
    hdr *= mix(vec3(occFactor), colAO, 0.35) * csFactor;
  }

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  // Mip-pyramid bloom (4 levels, energy-conserving upsample): smooth exponential falloff around only the
  // hottest sun-blasted window pixels, subtle warm-ivory lens glare, zero hard-edged halo rings.
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * vec3(1.04, 0.98, 0.90) * 0.14;

  vec3 ldr = agxTonemap(hdr * uExposure, uContrastBoost);

  // Organic body-cam vignette: aspect-aware ellipse with slow optical breathing irregularity
  vec2 vc = centered * vec2(1.0, 0.86);
  float vr2 = dot(vc, vc);
  float wobble = 1.0 + 0.06 * sin(atan(vc.y, vc.x) * 3.0 + 1.7) * smoothstep(0.08, 0.30, vr2);
  float vig = 1.0 - smoothstep(0.12, 0.78, vr2 * wobble) * (0.414 + 0.253 * uBodyCamLens);
  ldr *= vig;

  // Fine photographic film grain, strongest in midtones (invisible in clipped highlights & crushed blacks)
  float gl = dot(ldr, vec3(0.2126, 0.7152, 0.0722));
  float grainAmp = 0.005 * uBodyCamLens * (0.35 + 2.6 * gl * (1.0 - gl));
  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * grainAmp;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;
