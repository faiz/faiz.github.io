// Mobile-Safe Planar Reflective Surface Shader (strictly 7 fragment samplers!):
// Powers:
// - Meridian Galleria sunken rainwater fountain & skylight leak puddle
// - Club Velour glossy Nero Marquina black marble mirror dancefloor (uMirrorMode > 0.5)
// - London 1940 rain-slicked cobblestone puddles mirroring ruined Gothic arches & dawn sky

export const REFLECT_VERT = /* glsl */ `
in float aDepth;
in vec2 aFlow;

out vec3 vWorldPos;
out vec4 vClipPos;
out float vDepth;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vDepth = aDepth;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`;

export const REFLECT_FRAG = /* glsl */ `
precision highp float;
precision highp sampler3D;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;
uniform float uGIBoost;
uniform vec3 uCamPos;

uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;

uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform sampler2D uTerrainBent;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform sampler2D uPlanarRefl;

uniform float uMirrorMode;    // 0.0 = rainwater pool/puddle, 1.0 = polished black marble floor mirror
uniform float uReflStrength;  // 0.55..0.92
uniform vec3 uWaterTint;      // deep puddle/fountain/marble tint

in vec3 vWorldPos;
in vec4 vClipPos;
in float vDepth;

out vec4 fragColor;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.25) * uGIBoost;
}

vec3 calmRippleNormal(vec2 p, float t) {
  float n1 = vnoise3(vec3(p * 2.4, t * 0.22));
  float n2 = vnoise3(vec3(p * 2.4 + vec2(0.14, 0.0), t * 0.22));
  float n3 = vnoise3(vec3(p * 2.4 + vec2(0.0, 0.14), t * 0.22));
  vec2 d = vec2(n2 - n1, n3 - n1) * 0.055;
  // Concentric occasional gentle skylight rain-drop ring near center of Mall fountain
  float r = length(p);
  float ring = sin(r * 11.0 - t * 3.8) * exp(-r * 0.85) * 0.008;
  d += (r > 0.01 ? (p / r) * ring : vec2(0.0));
  return normalize(vec3(-d.x, 1.0, -d.y));
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  // Subtle tile-vein roughness modulation on Club Velour polished black marble mirror floor
  float distort = (uMirrorMode > 0.5) ? 0.008 : 0.045;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.1, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.1, 4.7)) - 0.5) * 0.18
    : N.xz;

  vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  reflUv = clamp(reflUv, 0.004, 0.996);

  vec3 rawRefl = texture(uPlanarRefl, reflUv).rgb;
  vec3 planarRefl = vec3(
    (isnan(rawRefl.x) || isinf(rawRefl.x)) ? 0.04 : max(rawRefl.x, 0.0),
    (isnan(rawRefl.y) || isinf(rawRefl.y)) ? 0.04 : max(rawRefl.y, 0.0),
    (isnan(rawRefl.z) || isinf(rawRefl.z)) ? 0.04 : max(rawRefl.z, 0.0)
  );
  // Soft HDR compression keeps vibrant neon/arch reflections rich without blinding blowouts
  planarRefl = planarRefl / (vec3(1.0) + planarRefl * 0.35);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 baseCol = uWaterTint * (0.45 + gi * 1.15);

  vec3 surfCol;
  float opacity;
  if (uMirrorMode > 0.5) {
    // Polished Nero Marquina black marble overlay: translucent mirror sheen letting dark gold-veined marble show through!
    float sheen = clamp(0.18 + schlick * 0.72, 0.18, 0.78) * uReflStrength;
    // Soft glossy marble-vein variation
    float vein = smoothstep(0.25, 0.85, vnoise3(vec3(vWorldPos.xz * 1.35, 3.1)));
    surfCol = planarRefl * (0.85 + 0.25 * vein);
    opacity = sheen * mix(0.68, 1.0, vein);
  } else {
    float fresnel = clamp(schlick * 1.15, 0.08, 0.90);
    // Gentle sunlit sparkle on London puddles / Mall fountain
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? pow(ndh, 520.0) * 0.16 : 0.0;
    vec3 glint = uSunColor * spec * (uGIMode == 2 ? 0.0 : 1.0);
    surfCol = mix(baseCol, planarRefl * uReflStrength, fresnel) + glint;
    float edgeFade = smoothstep(0.008, 0.11, vDepth);
    opacity = edgeFade * clamp(mix(0.32, 0.90, fresnel), 0.0, 0.92);
  }

  // Match world aerial perspective
  if (uGIMode != 1) {
    vec3 viewVec = vWorldPos - uCamPos;
    float dist = length(viewVec);
    vec3 dir = viewVec / max(dist, 0.001);
    float fogAmount = clamp(1.0 - exp(-max(dist - 3.5, 0.0) * uFogDensity), 0.0, 0.72);
    float sunAlign = max(dot(dir, uSunDir), 0.0);
    vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.65);
    surfCol = mix(surfCol, fogCol, fogAmount);
  }

  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(12.0)), opacity);
}
`;
