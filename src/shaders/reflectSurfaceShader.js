// Photorealistic Mobile-Safe Planar Reflective Surface Shader (strictly 7 fragment samplers!):
// - Meridian Galleria & London 1940: dark high-contrast organic ragged rainwater puddles mirroring broken skylights/arches!
// - Club Velour: deep obsidian Nero Marquina black marble mirror floor with micro-veined specular clarity!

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
uniform float uReflStrength;  // 0.72..0.95
uniform vec3 uWaterTint;      // deep dark puddle/fountain/marble tint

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
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.22) * uGIBoost;
}

vec3 calmRippleNormal(vec2 p, float t) {
  float n1 = vnoise3(vec3(p * 2.6, t * 0.18));
  float n2 = vnoise3(vec3(p * 2.6 + vec2(0.12, 0.0), t * 0.18));
  float n3 = vnoise3(vec3(p * 2.6 + vec2(0.0, 0.12), t * 0.18));
  vec2 d = vec2(n2 - n1, n3 - n1) * 0.028; // Ultra-still mirror-like rainwater puddle!
  float r = length(p);
  float ring = sin(r * 13.0 - t * 3.6) * exp(-r * 0.95) * 0.006;
  d += (r > 0.01 ? (p / r) * ring : vec2(0.0));
  return normalize(vec3(-d.x, 1.0, -d.y));
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  float distort = (uMirrorMode > 0.5) ? 0.005 : 0.022;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.5, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.5, 4.7)) - 0.5) * 0.14
    : N.xz;

  vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  reflUv = clamp(reflUv, 0.004, 0.996);

  vec3 rawRefl = texture(uPlanarRefl, reflUv).rgb;
  vec3 planarRefl = vec3(
    (isnan(rawRefl.x) || isinf(rawRefl.x)) ? 0.02 : max(rawRefl.x, 0.0),
    (isnan(rawRefl.y) || isinf(rawRefl.y)) ? 0.02 : max(rawRefl.y, 0.0),
    (isnan(rawRefl.z) || isinf(rawRefl.z)) ? 0.02 : max(rawRefl.z, 0.0)
  );
  // Crisp high-dynamic-range reflection preserves bright broken skylight & neon reflections!
  planarRefl = planarRefl / (vec3(1.0) + planarRefl * 0.20);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 baseCol = uWaterTint * (0.16 + gi * 0.35);

  vec3 surfCol;
  float opacity;
  if (uMirrorMode > 0.5) {
    // Deep honed Nero Marquina black marble mirror: rich obsidian reflections with subtle stone grain!
    float sheen = clamp(0.14 + schlick * 0.64, 0.14, 0.72) * uReflStrength;
    float vein = smoothstep(0.22, 0.85, vnoise3(vec3(vWorldPos.xz * 1.4, 3.1)));
    // Darken low-luminance areas so reflection deepens the obsidian floor instead of washing it grey!
    surfCol = mix(vec3(0.006, 0.004, 0.008), planarRefl * (0.90 + 0.22 * vein), 0.92);
    opacity = sheen * mix(0.62, 0.96, vein);
  } else {
    // Organic ragged rainwater puddle shoreline (like Afterlight's standing concrete/cobble pools!)
    float shoreNoise = vnoise3(vec3(vWorldPos.xz * 0.85, 1.7)) * 0.65
                     + vnoise3(vec3(vWorldPos.xz * 2.6, 4.3)) * 0.35;
    // Deep fountain basins (vDepth > 0.25) keep full solid edge; shallow puddles get jagged organic contours!
    float isShallow = smoothstep(0.26, 0.12, vDepth);
    float effDepth = vDepth - isShallow * (shoreNoise - 0.36) * 0.14;
    if (effDepth <= 0.004) discard;

    float fresnel = clamp(0.04 + schlick * 0.92, 0.04, 0.95);
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? pow(ndh, 720.0) * 0.35 : 0.0;
    vec3 glint = uSunColor * spec * (uGIMode == 2 ? 0.0 : 1.0);

    // Physical clear-dark rainwater: looking steeply down reveals dark wet stones underneath;
    // looking across at grazing angles turns into a crisp dark mirror of broken skylights & Gothic arches!
    float wetRim = smoothstep(0.004, 0.055, effDepth);
    float reflMix = clamp(fresnel * 1.45, 0.10, 0.96);
    surfCol = mix(baseCol * 0.35, mix(baseCol * 0.55, planarRefl * uReflStrength, reflMix) + glint, wetRim);
    // Deep fountain basin stays richer; shallow street/mall puddles stay glassy dark-transparent at steep angles!
    float baseOp = mix(0.26, 0.52, smoothstep(0.08, 0.28, vDepth));
    opacity = smoothstep(0.004, 0.036, effDepth) * clamp(mix(baseOp, 0.94, pow(fresnel, 0.85)), 0.0, 0.96);
  }

  if (uGIMode != 1) {
    vec3 viewVec = vWorldPos - uCamPos;
    float dist = length(viewVec);
    vec3 dir = viewVec / max(dist, 0.001);
    float fogAmount = clamp(1.0 - exp(-max(dist - 4.5, 0.0) * uFogDensity), 0.0, 0.56);
    float sunAlign = max(dot(dir, uSunDir), 0.0);
    vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58);
    surfCol = mix(surfCol, fogCol, fogAmount);
  }

  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(16.0)), opacity);
}
`;
