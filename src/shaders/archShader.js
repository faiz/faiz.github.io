// Mobile-Safe Architectural & Interior PBR + C++ Multi-Bounce GI Shader (strictly <= 10 samplers!)
// Powers Meridian Galleria (Mall), Club Velour (Empty Lounge), and London 1940 (Blitz Dawn):
// - 4-bounce C++ 3D L1 SH probes + 384x384 HDR floor lightmap blend
// - Real-time 12-tap Vogel-disk PCF sun/club shadows
// - Cook-Torrance GGX metallic/dielectric PBR (supports velvet, terrazzo, brick, brass, marble, mirror ball)
// - HDR Emissive mode for glowing neon tubes, backlit amber bar shelves, flickering signs & smoldering embers
// - Subtle drifting mirror-ball light specks when uClubSparkle > 0.5!

export const ARCH_VERT = /* glsl */ `
out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ARCH_FRAG = /* glsl */ `
precision highp float;
precision highp sampler3D;

const float PI = 3.14159265359;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;       // 0 = Full PBR + C++ GI, 1 = Direct Only, 2 = C++ GI Bounce Only
uniform float uGIBoost;
uniform float uFlashlight;
uniform vec3 uCamPos;
uniform vec3 uCamDir;

uniform float uWorldSize;
uniform float uWaterY;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;

// Strictly 10 fragment samplers total (6 full units under 16-sampler mobile/iOS WebGL2 limit!):
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;

uniform sampler2D uTerrainGI;
uniform sampler2D uTerrainBent;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec2 uShadowTexelSize;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uOrmMap;

uniform float uUseTex;
uniform float uNormalScale;
uniform float uRoughnessBase;
uniform float uMetalness;
uniform float uUseFloorLM;
uniform float uEmissive;
uniform float uEmissiveGain;
uniform float uClipWater;
uniform float uWetEdge;
uniform float uClubSparkle;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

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
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.25) * uGIBoost;
}

float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.07, 0.02, ndl) + uSunDir * 0.03;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    vec2 uv = clamp(worldPos.xz / uWorldSize + 0.5, 0.002, 0.998);
    return texture(uTerrainBent, uv).a;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float shadow = 0.0;
  float depthBias = mix(0.00055, 0.00018, ndl);
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * 2.2) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  return shadow / float(SAMPLES);
}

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

vec3 evalDirectPBR(vec3 albedo, vec3 N, vec3 V, float roughness, float metalness, float shadow) {
  if (uGIMode == 2) return vec3(0.0);
  float NdotL = max(dot(N, uSunDir), 0.0);
  if (NdotL <= 0.0001 || shadow <= 0.0001) return vec3(0.0);

  vec3 hRaw = uSunDir + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = saturate(dot(V, H));

  float r = clamp(roughness, 0.08, 1.0);
  float a = r * r;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 80.0);

  float k = (r + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(4.5));
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  return (kD * albedo / PI * uSunColor + min(spec * uSunColor, vec3(4.5))) * NdotL * shadow;
}

vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 24.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.75, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.08 * dist + 0.038 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float spec = pow(max(dot(N, H), 1e-4), mix(48.0, 6.0, roughness)) * (1.0 - roughness) * 0.25;
  vec3 lampCol = vec3(1.0, 0.84, 0.58) * 8.0 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

vec3 applyAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);
  float effectiveDist = max(dist - 3.5, 0.0);
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.72);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.65 + 0.12 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  // Emissive HDR light fixtures (neon tubes, backlit bar wall, flickering mall signs, London embers!)
  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
    // Gentle subtle shimmer for London embers or club neon warmth
    em = applyAtmosphere(em, vWorldPos);
    fragColor = vec4(clamp(em, vec3(0.0), vec3(24.0)), 1.0);
    return;
  }

  vec3 Ngeo = normalize(vNormal);
  if (!gl_FrontFacing) Ngeo = -Ngeo;
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = vColor;
  vec3 N = Ngeo;
  float ao = 1.0;
  float roughness = uRoughnessBase;
  float metalness = uMetalness;

  if (uUseTex > 0.5) {
    vec3 texAlb = texture(uAlbedoMap, vUv).rgb;
    vec3 texNorm = texture(uNormalMap, vUv).rgb;
    vec3 texOrm = texture(uOrmMap, vUv).rgb;
    float macro = vnoise3(vWorldPos * 0.22);
    albedo = texAlb * vColor * mix(0.90, 1.10, macro);
    ao = texOrm.r;
    roughness = mix(texOrm.g, uRoughnessBase, 0.22);
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n = vnoise3(vWorldPos * 12.0);
    albedo *= mix(0.92, 1.08, n);
  }

  // Subtle damp rain sheen on London cobbles / Mall fountain wet rim
  if (uWetEdge > 0.01) {
    float wetPatch = smoothstep(0.32, 0.75, vnoise3(vWorldPos * 0.35 + vec3(2.1))) * smoothstep(0.6, -0.05, vWorldPos.y);
    float w = wetPatch * uWetEdge;
    albedo *= mix(1.0, 0.62, w);
    roughness = mix(roughness, 0.22, w);
  }

  float shadow = sampleShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectPBR(albedo, N, V, roughness, metalness, shadow);

  // Hybrid C++ 4-Bounce GI: sharp floor HDR lightmap on ground plane + 3D L1 SH volume everywhere else!
  vec3 probeGI = sampleProbeGI(vWorldPos + Ngeo * 0.16, N);
  vec3 giIrr = probeGI;
  float skyVis = saturate(0.25 + 0.55 * N.y);
  if (uUseFloorLM > 0.5 && vWorldPos.y < 1.85) {
    vec2 luv = clamp(vWorldPos.xz / uWorldSize + 0.5, 0.003, 0.997);
    vec4 fl = texture(uTerrainGI, luv);
    vec4 bn = texture(uTerrainBent, luv);
    vec3 bRaw = bn.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
    vec3 bDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
    float dirMod = mix(0.78, 1.22, saturate(dot(N, bDir) * 0.5 + 0.5));
    vec3 floorGI = max(fl.rgb, vec3(0.0)) * dirMod * uGIBoost;
    float blend = smoothstep(1.85, 0.65, vWorldPos.y) * smoothstep(0.35, 0.85, Ngeo.y);
    giIrr = mix(probeGI, floorGI, blend * 0.82);
    skyVis = mix(skyVis, fl.a, blend);
  }

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.025, 0.028, 0.032)) : (kD * albedo * giIrr * ao);

  // Indirect Specular IBL (reflects directional SH probe color on metals/marble/mirror ball + soft sky!)
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  vec3 F = F0 + (max(vec3(1.0 - roughness), F0) - F0) * (omv * omv * omv * omv * omv);
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.4, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  vec3 envRefl = mix(probeRefl * 1.35, ambSky, skyVis * (1.0 - roughness * 0.65) * 0.45);
  vec3 indirectSpec = (uGIMode == 1) ? vec3(0.0) : min(envRefl * F * mix(0.55, 1.35, metalness) * (1.0 - roughness * 0.72) * ao, vec3(4.5));

  // Subtle orbiting faceted mirror-ball sparkles sweeping across Club Velour walls & booths!
  vec3 discoSparkle = vec3(0.0);
  if (uClubSparkle > 0.5 && uGIMode != 1) {
    vec3 fromBall = vWorldPos - vec3(0.0, 4.55, 0.0);
    float bDist = length(fromBall);
    if (bDist > 0.8 && bDist < 17.5) {
      vec3 bd = fromBall / bDist;
      float az = atan(bd.z, bd.x) + uTime * 0.22;
      float el = asin(clamp(bd.y, -1.0, 1.0));
      float gx = fract(az * 7.5 / PI) - 0.5;
      float gy = fract(el * 6.5 / PI) - 0.5;
      float spot = exp(-(gx * gx + gy * gy) * 140.0) * saturate(dot(N, -bd));
      float atten = 1.0 / (1.0 + 0.025 * bDist * bDist);
      vec3 tint = mix(vec3(1.0, 0.52, 0.82), vec3(0.68, 0.78, 1.0), fract(floor(az * 7.5 / PI) * 0.37));
      discoSparkle = albedo * tint * spot * atten * 2.4;
    }
  }

  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);
  vec3 color = direct + indirectDiff + indirectSpec + discoSparkle + lantern;
  color = applyAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`;
