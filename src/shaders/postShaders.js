// Full-Screen HDR Post-Processing Shaders (GLSL3):
// 1. Sky Dome Pass (physical Rayleigh+Mie golden-hour sky + blazing sun disc)
// 2. Real-Time Ray-Marched Volumetric God Rays Pass (shadow-map sampled sunbeams + creek mist + floating haze!)
// 3. Separable HDR Bloom Threshold & Dual-Filter Blur
// 4. Final AgX Filmic HDR Tonemapping + Auto-Exposure + Subtle Body-Cam Optical Finishing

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
in vec3 vDir;
out vec4 fragColor;

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(1.0 - up, 3.2);
  vec3 zenith = vec3(0.20, 0.44, 0.90);
  vec3 horizonCol = vec3(1.42, 0.88, 0.46);
  vec3 sky = mix(zenith, horizonCol, horiz);

  float sunCos = max(0.0, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.25 + pow(sunCos, 42.0) * 2.8;
  sky += vec3(1.0, 0.66, 0.28) * mie;

  // Soft sunlit cirrus wisps high above the forest canopy
  if (dir.y > 0.04) {
    vec2 cloudUv = dir.xz / (dir.y + 0.18) * 1.4;
    float w = sin(cloudUv.x * 2.1 + cos(cloudUv.y * 1.7)) * 0.5 + 0.5;
    float w2 = sin(cloudUv.x * 4.7 - cloudUv.y * 3.8) * 0.5 + 0.5;
    float cirrus = smoothstep(0.52, 0.88, w * 0.65 + w2 * 0.35) * smoothstep(0.04, 0.25, dir.y) * 0.28;
    vec3 cloudCol = mix(vec3(0.95, 0.85, 0.78), vec3(1.65, 1.15, 0.62), pow(sunCos, 3.0));
    sky = mix(sky, cloudCol, cirrus);
  }

  float sunDisc = smoothstep(0.9984, 0.9995, sunCos);
  sky += vec3(20.0, 13.0, 5.8) * sunDisc;

  fragColor = vec4(sky * 0.95, 1.0);
}
`;

// Real-Time Ray-Marched Volumetric God Rays (sampling real 4096x4096 dappled canopy shadow map!)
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

// Henyey-Greenstein anisotropic forward scattering phase function (blazing god rays!)
float hgPhase(float cosTheta, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.001), 1.5));
}

void main() {
  float rawDepth = texture(tDepth, vUv).r;

  // Reconstruct world-space ray & endpoint
  vec4 ndc = vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec4 viewPos = uInvProj * ndc;
  viewPos /= viewPos.w;
  vec3 worldEnd = (uInvView * viewPos).xyz;

  vec3 rayVec = worldEnd - uCamPos;
  float maxDist = min(length(rayVec), 44.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // Crisp sculpted golden shafts (tight forward Mie scattering without grey milk!)
  float phase = mix(hgPhase(cosTheta, 0.80) * 1.15, hgPhase(cosTheta, 0.22), 0.14);

  float jitter = ign(gl_FragCoord.xy + fract(uTime * 7.13) * 17.0);
  int steps = max(uSteps, 8);
  float stepLen = maxDist / float(steps);

  float scatter = 0.0;
  float transmittance = 1.0;

  for (int i = 0; i < 40; i++) {
    if (i >= steps) break;
    float t = (float(i) + jitter) * stepLen;
    vec3 p = uCamPos + rayDir * t;

    vec4 sc = uShadowMatrix * vec4(p, 1.0);
    vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
    float lit = 0.0;
    if (proj.x > 0.002 && proj.x < 0.998 && proj.y > 0.002 && proj.y < 0.998 && proj.z < 0.999) {
      float mapDepth = texture(uShadowMap, proj.xy).r;
      lit = (proj.z - 0.0005 <= mapDepth) ? 1.0 : 0.0;
    }

    if (lit > 0.01) {
      float heightFog = exp(-max(p.y + 0.2, 0.0) * 0.15);
      float wisp = 0.55 + 0.65 * noise3(p * 0.22 + vec3(uTime * 0.04, -uTime * 0.015, uTime * 0.03));
      float density = (0.0045 + 0.0095 * heightFog) * wisp;
      scatter += transmittance * density * stepLen * lit;
      transmittance *= exp(-density * stepLen * 0.45);
    }
  }

  // Clamp peak volumetric energy so sunbeams glow rich honey-gold without blowing out white!
  scatter = min(scatter, 0.85);
  vec3 shaftCol = uSunColor * vec3(1.12, 0.78, 0.36) * scatter * phase * uIntensity;
  fragColor = vec4(shaftCol, 1.0);
}
`;

// Separable bilateral-like soft blur for half-res volumetric shafts & HDR bloom
export const BLUR_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tInput;
uniform vec2 uDirection; // (1/w, 0) or (0, 1/h)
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
  float soft = smoothstep(uThreshold * 0.80, uThreshold * 1.6, l);
  return min(c, vec3(6.0)) * soft * 0.42;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.65;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
}
`;

// Final HDR Composite + AgX Punchy Filmic Tonemapping + Subtle Body-Cam Optical Finishing
export const COMPOSITE_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tVolumetric;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uTime;
uniform float uBodyCamLens; // 0..1 subtle organic optical lens character (vignette, grain, whisper CA)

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

vec3 agxTonemap(vec3 val) {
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

  // Cinematic AgX "Punchy" grade: deeper velvety shadows + rich living emerald & golden saturation!
  val = clamp(val, 0.0, 1.0);
  val = pow(val, vec3(1.18));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.24);
  return clamp(val, 0.0, 1.0);
}

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 centered = vUv - 0.5;
  float r2 = dot(centered, centered);

  vec2 caOff = centered * r2 * 0.0014 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, vUv + caOff).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, vUv - caOff).b;
  hdr = sanitizeHDR(hdr);

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * 0.22;

  vec3 ldr = agxTonemap(hdr * uExposure);

  float vig = 1.0 - smoothstep(0.18, 0.80, r2) * (0.26 + 0.14 * uBodyCamLens);
  ldr *= vig;

  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * 0.020 * uBodyCamLens;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;
