// Shared GLSL library for Sylva:
// - C++ path-traced 3D L1 Spherical Harmonics multi-bounce GI sampling (guarded so terrain stays <= 13 samplers on mobile!)
// - C++ path-traced 512x512 terrain HDR lightmap + bent-normal sampling
// - 12-tap Vogel-disk PCF sun shadow map sampling
// - Physical golden-hour Rayleigh+Mie sky & height-layered forest aerial perspective
// - Cook-Torrance GGX PBR BRDF + handheld warm lantern cone

export function buildGICommonGLSL({ useProbes = true, useTerrainGI = false } = {}) {
  return /* glsl */ `
precision highp float;
${useProbes ? 'precision highp sampler3D;' : ''}

const float PI = 3.14159265359;
const float WORLD_SIZE = 96.0;
const float WATER_Y = -0.35;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;       // 0 = Full PBR + C++ GI, 1 = Direct Sun Only, 2 = C++ GI Bounce Only
uniform float uGIBoost;    // 1.0 default
uniform float uFlashlight; // 0.0 or 1.0
uniform vec3 uCamPos;
uniform vec3 uCamDir;

${useProbes ? `
// C++ Path-Traced 3D L1 SH Irradiance Probe Volume (36x14x36)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
` : ''}

${useTerrainGI ? `
// C++ Path-Traced 512x512 Terrain HDR Irradiance Lightmap
uniform sampler2D uTerrainGI;
` : ''}

// C++ Path-Traced Bent Normal + Soft Sun Transmittance (shared across all materials)
uniform sampler2D uTerrainBent;

// Real-time High-Res Sun Shadow Map (dappled leaves + trunks)
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec2 uShadowTexelSize;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float interleavedGradientNoise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

// Physical Golden-Hour Sky Dome (matched to C++ GI baker)
vec3 evalGoldenSky(vec3 dir) {
  float up = saturate(dir.y);
  float horiz = pow(max(1.0 - up, 1e-4), 3.2);
  vec3 zenith = vec3(0.22, 0.46, 0.92);
  vec3 horizonCol = vec3(1.38, 0.88, 0.46);
  vec3 sky = mix(zenith, horizonCol, horiz);
  float sunCos = max(1e-4, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.18 + pow(sunCos, 42.0) * 2.6;
  sky += vec3(1.0, 0.66, 0.28) * mie;
  float sunDisc = smoothstep(0.9982, 0.9994, sunCos);
  sky += vec3(14.0, 9.5, 4.5) * sunDisc;
  return sky * 0.94;
}

${useProbes ? `
// Sample C++ path-traced 3D L1 Spherical Harmonics multi-bounce GI
vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / (uProbeMax - uProbeMin), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.22) * uGIBoost;
}
` : ''}

${useTerrainGI ? `
// Sample C++ path-traced 512x512 Terrain HDR Irradiance + Directional Bent Normal
vec3 sampleTerrainGI(vec2 worldXZ, vec3 N, out float skyVis, out float softSunHint) {
  vec2 uv = clamp(worldXZ / WORLD_SIZE + 0.5, 0.002, 0.998);
  vec4 giSample = texture(uTerrainGI, uv);
  vec4 bentSample = texture(uTerrainBent, uv);
  skyVis = giSample.a;
  softSunHint = bentSample.a;
  vec3 bRaw = bentSample.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
  vec3 bentDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
  float dirMod = mix(0.76, 1.24, saturate(dot(N, bentDir) * 0.5 + 0.5));
  return max(giSample.rgb, vec3(0.0)) * dirMod * uGIBoost;
}
` : ''}

// 12-tap Vogel-disk PCF sun shadow map with normal-offset bias & golden-angle noise rotation
float sampleSunShadow(vec3 worldPos, vec3 N) {
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.085, 0.025, ndl) + uSunDir * 0.04;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    vec2 uv = clamp(worldPos.xz / WORLD_SIZE + 0.5, 0.002, 0.998);
    return texture(uTerrainBent, uv).a;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float radius = 2.35;
  float shadow = 0.0;
  float depthBias = mix(0.00055, 0.00018, ndl);

  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * radius) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  float sm = shadow / float(SAMPLES);

  vec2 edgeD = min(proj.xy, 1.0 - proj.xy);
  float edgeFade = smoothstep(0.0, 0.06, min(edgeD.x, edgeD.y));
  vec2 uv = clamp(worldPos.xz / WORLD_SIZE + 0.5, 0.002, 0.998);
  float bakedHint = texture(uTerrainBent, uv).a;
  return mix(bakedHint, sm, edgeFade);
}

// Cook-Torrance GGX Direct Sun BRDF (clamped for FP16/mobile HDR safety)
vec3 evalDirectSunPBR(vec3 albedo, vec3 N, vec3 V, float roughness, float f0Val, float shadow) {
  if (uGIMode == 2) return vec3(0.0);
  float NdotL = max(dot(N, uSunDir), 0.0);
  if (NdotL <= 0.0001 || shadow <= 0.0001) return vec3(0.0);

  vec3 hRaw = uSunDir + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = saturate(dot(V, H));

  float rClamped = clamp(roughness, 0.08, 1.0);
  float a = rClamped * rClamped;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 80.0);

  float k = (rClamped + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = vec3(f0Val);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(4.0));
  vec3 kD = (vec3(1.0) - F);
  vec3 diffTerm = (kD * albedo / PI) * uSunColor;
  vec3 specTerm = min(spec * uSunColor, vec3(4.5));
  return (diffTerm + specTerm) * NdotL * shadow;
}

// Physical Indirect Specular IBL (ambient sky sheen without unshadowed sun-disc duplication!)
vec3 evalIndirectSpec(vec3 N, vec3 V, float roughness, float f0Val, vec3 giIrr, float skyVis) {
  if (uGIMode == 1) return vec3(0.0);
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  float fres = omv * omv * omv * omv * omv;
  vec3 F = vec3(f0Val) + (max(vec3(1.0 - roughness), vec3(f0Val)) - vec3(f0Val)) * fres;
  vec3 reflDir = vec3(R.x, max(R.y, 0.04), R.z);
  reflDir *= inversesqrt(max(dot(reflDir, reflDir), 1e-6));
  float up = saturate(reflDir.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambientSky = mix(vec3(0.22, 0.44, 0.84), vec3(1.05, 0.72, 0.40), horiz);
  vec3 skyRefl = mix(giIrr * 1.10, ambientSky, skyVis * (1.0 - roughness * 0.72));
  return min(skyRefl * F * (1.0 - roughness * 0.80) * 0.48, vec3(2.2));
}

// Warm handheld forest lantern / trail flashlight (toggle with F or lantern button)
vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 22.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.76, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.09 * dist + 0.045 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float ndh = max(dot(N, H), 1e-4);
  float spec = pow(ndh, mix(48.0, 6.0, roughness)) * (1.0 - roughness) * 0.25;
  vec3 lampCol = vec3(1.0, 0.80, 0.52) * 7.5 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

// Height-layered Golden-Hour Forest Aerial Perspective
vec3 applyForestAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);

  float effectiveDist = max(dist - 5.5, 0.0);
  float avgY = 0.5 * (uCamPos.y + worldPos.y);
  float heightDensity = exp(-max(avgY - WATER_Y, 0.0) * 0.22);
  float fogAmount = 1.0 - exp(-effectiveDist * (0.0038 + 0.0046 * heightDensity));
  fogAmount = clamp(fogAmount, 0.0, 0.68);

  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 coolForestMist = vec3(0.055, 0.115, 0.105);
  vec3 warmSunMist = vec3(0.72, 0.46, 0.21);
  vec3 fogColor = mix(coolForestMist, warmSunMist, (sunAlign * sunAlign * sunAlign) * 0.72 + 0.12 * smoothstep(0.0, 0.45, V.y));

  ${useProbes
    ? `vec3 probeTint = sampleProbeGI(mix(uCamPos, worldPos, 0.5), vec3(0.0, 1.0, 0.0));`
    : `vec2 midUv = clamp(mix(uCamPos.xz, worldPos.xz, 0.5) / WORLD_SIZE + 0.5, 0.002, 0.998);
       vec3 probeTint = texture(uTerrainGI, midUv).rgb * uGIBoost;`}
  fogColor *= mix(0.65, 1.15, clamp(probeTint.g * 1.2, 0.0, 1.0));

  return mix(color, fogColor, fogAmount);
}

// NaN-proof tangent-space normal perturbation from screen-space derivatives
vec3 perturbNormal(vec3 N, vec3 pos, vec2 uv, vec3 mapN, float scale) {
  vec3 Nn = N * inversesqrt(max(dot(N, N), 1e-8));
  vec3 q0 = dFdx(pos);
  vec3 q1 = dFdy(pos);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);

  vec3 Sraw = q0 * st1.t - q1 * st0.t;
  vec3 Sproj = Sraw - Nn * dot(Nn, Sraw);
  float sLen2 = dot(Sproj, Sproj);
  vec3 S;
  if (sLen2 > 1e-10) {
    S = Sproj * inversesqrt(sLen2);
  } else {
    vec3 upRef = abs(Nn.y) < 0.98 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    S = normalize(cross(upRef, Nn));
  }
  vec3 T = cross(Nn, S);
  vec3 nm = vec3((mapN.xy * 2.0 - 1.0) * scale, max(mapN.z * 2.0 - 1.0, 0.15));
  vec3 res = S * nm.x + T * nm.y + Nn * nm.z;
  return res * inversesqrt(max(dot(res, res), 1e-8));
}
`;
}

// Backwards-compatible default for probe-based shaders (surface, foliage, water): strictly <= 11 samplers!
export const GI_COMMON_GLSL = buildGICommonGLSL({ useProbes: true, useTerrainGI: false });
export const TERRAIN_GI_COMMON_GLSL = buildGICommonGLSL({ useProbes: false, useTerrainGI: true });
