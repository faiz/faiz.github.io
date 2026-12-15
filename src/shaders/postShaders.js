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

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(max(1.0 - up, 1e-4), 3.0);
  vec3 sky = mix(uSkyZenith, uSkyHorizon, horiz);

  float sunCos = max(1e-4, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.15 + pow(sunCos, 44.0) * 2.9;
  sky += uSkyMie * mie;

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

  fragColor = vec4(sky * uSkyScale, 1.0);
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
  float maxDist = min(length(rayVec), 42.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // Strong anisotropic forward scatter + subtle side-scatter so diagonal skylight/arch shafts pop even at 60-90 deg!
  float phase = mix(hgPhase(cosTheta, 0.76) * 1.15, hgPhase(cosTheta, 0.18) * 1.45, 0.24);

  float jitter = ign(gl_FragCoord.xy + fract(uTime * 7.13) * 17.0);
  int steps = max(uSteps, 10);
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
      lit = (proj.z - 0.00045 <= mapDepth) ? 1.0 : 0.0;
    }

    if (lit > 0.01) {
      float heightFog = exp(-max(p.y + 0.1, 0.0) * 0.12);
      float wisp = 0.45 + 0.80 * noise3(p * 0.26 + vec3(uTime * 0.035, -uTime * 0.018, uTime * 0.025));
      float density = (0.0055 + 0.0105 * heightFog) * wisp;
      scatter += transmittance * density * stepLen * lit;
      transmittance *= exp(-density * stepLen * 0.42);
    }
  }

  scatter = min(scatter, 0.92);
  vec3 shaftCol = uSunColor * uVolColor * scatter * phase * uIntensity;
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
  float soft = smoothstep(uThreshold * 0.75, uThreshold * 1.55, l);
  return min(c, vec3(7.0)) * soft * 0.48;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.85;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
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
  // Filmic punchy contrast: deep velvety chiaroscuro shadows + blazing warm sunlit highlights!
  val = pow(val, vec3(1.16 + contrastBoost * 0.14));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.22);

  // Subtle photographic shadow cool-slate / highlight warm-amber split-tone (Afterlight cinema look!)
  float shMask = pow(clamp(1.0 - luma * 2.2, 0.0, 1.0), 1.6);
  float hiMask = pow(clamp((luma - 0.35) * 1.5, 0.0, 1.0), 1.4);
  val *= mix(vec3(1.0), vec3(0.92, 0.97, 1.06), shMask * 0.42 * contrastBoost);
  val *= mix(vec3(1.0), vec3(1.04, 1.01, 0.95), hiMask * 0.30 * contrastBoost);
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

  vec2 caOff = centered * r2 * 0.0016 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, vUv + caOff).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, vUv - caOff).b;
  hdr = sanitizeHDR(hdr);

  // Apply real-time depth-reconstructed GTAO + Screen-Space Sun Contact Shadows!
  // Luminance-aware: deepens shadowed crevices & contact points dramatically without dimming glowing neon/sky!
  vec3 ssaoSample = texture(tSSAO, vUv).rgb;
  float gtao = clamp(ssaoSample.r, 0.15, 1.0);
  float contactSh = clamp(ssaoSample.g, 0.30, 1.0);
  float linZ = ssaoSample.b;
  if (linZ < 75.0 && uSSAOStrength > 0.01) {
    float hdrLum = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
    // Protect blazing HDR emissives / specular hotspots from AO darkening
    float emProtect = smoothstep(1.2, 4.2, hdrLum);
    float occFactor = mix(1.0, gtao, uSSAOStrength * (1.0 - emProtect * 0.82));
    float csFactor = mix(1.0, contactSh, uSSAOStrength * 0.78 * (1.0 - emProtect * 0.65));
    // Colored multi-bounce AO prevents muddy grey-black occlusion by saturating deep shadows slightly!
    vec3 colAO = mix(hdr * 0.55 + vec3(0.002), vec3(1.0), occFactor);
    hdr *= mix(vec3(occFactor), colAO, 0.35) * csFactor;
  }

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * 0.28;

  vec3 ldr = agxTonemap(hdr * uExposure, uContrastBoost);

  float vig = 1.0 - smoothstep(0.16, 0.78, r2) * (0.28 + 0.18 * uBodyCamLens);
  ldr *= vig;

  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * 0.024 * uBodyCamLens;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;
