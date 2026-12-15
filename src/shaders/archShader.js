// High-Realism Mobile-Safe Architectural PBR Shader (strictly 10 fragment samplers <= 16 WebGL2 mobile cap!):
// - Per-surface C++20 4-bounce UV2 HDR lightmap + ray-traced local crevice AO (aLmUv.x >= 0)
// - Seamless fallback to 3D L1 SH probe volume for micro-clutter props (aLmUv.x < 0)
// - Multi-scale procedural weathering: anti-tiling breakup, rising damp / floor-line grime,
//   vertical rain-drip & soot streaks, wet puddle specular roughness, metallic GGX + clearcoat Fresnel!

export const ARCH_VERT = /* glsl */ `
in vec2 aLmUv;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec2 vLmUv;
out vec3 vColor;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vLmUv = aLmUv;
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

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;      // 0: Full C++ GI + Direct, 1: Direct Only, 2: GI Only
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

// 10 fragment samplers total (4 SH 3D + 2 UV2 lightmap/bent + 1 shadow + 3 PBR maps = 10 <= 16!)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;

uniform sampler2D uTerrainGI;   // V3 UV2 Atlas: RGB = 4-bounce HDR GI, A = ray-traced local crevice AO!
uniform sampler2D uTerrainBent; // V3 UV2 Atlas: RGB = bent normal, A = sky visibility!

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
uniform float uWeathering;   // 0..1 procedural rising damp, vertical leak drips & grime breakup
uniform float uClubSparkle;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec2 vLmUv;
in vec3 vColor;

out vec4 fragColor;

const float PI = 3.14159265359;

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

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise3(p);
    p = p * 2.07 + vec3(13.1, 7.7, 5.3);
    a *= 0.45;
  }
  return v;
}

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.22) * uGIBoost;
}

float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.065, 0.018, ndl) + uSunDir * 0.025;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    return 0.0;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float shadow = 0.0;
  float depthBias = mix(0.00048, 0.00014, ndl);
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * 1.85) * uShadowTexelSize;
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
  vec3 nm = vec3((mapN.xy * 2.0 - 1.0) * scale, max(mapN.z * 2.0 - 1.0, 0.14));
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

  float r = clamp(roughness, 0.05, 1.0);
  float a = r * r;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 110.0);

  float k = (r + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(6.0));
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  return (kD * albedo / PI * uSunColor + min(spec * uSunColor, vec3(6.0))) * NdotL * shadow;
}

vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 26.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.75, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.07 * dist + 0.035 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float spec = pow(max(dot(N, H), 1e-4), mix(56.0, 6.0, roughness)) * (1.0 - roughness) * 0.30;
  vec3 lampCol = vec3(1.0, 0.84, 0.58) * 8.5 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

vec3 applyAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);
  float effectiveDist = max(dist - 4.5, 0.0);
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.56);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58 + 0.08 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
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
    // Multi-scale anti-tiling macro modulation eliminates artificial repeating wallpaper/brick patterns!
    float macro1 = fbm3(vWorldPos * 0.24);
    float macro2 = vnoise3(vWorldPos * 1.15 + vec3(4.2, 1.7, 9.3));
    float toneVar = mix(0.76, 1.18, macro1) * mix(0.92, 1.08, macro2);
    albedo = texAlb * vColor * toneVar;
    ao = mix(0.32, 1.0, texOrm.r * texOrm.r);
    roughness = clamp(mix(texOrm.g, uRoughnessBase, 0.20) + (macro2 - 0.5) * 0.14, 0.06, 0.99);
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n1 = fbm3(vWorldPos * 2.2);
    float n2 = vnoise3(vWorldPos * 11.5);
    albedo *= mix(0.78, 1.15, n1) * mix(0.92, 1.08, n2);
    roughness = clamp(roughness + (n1 - 0.5) * 0.20, 0.06, 0.98);
  }

  // =========================================================================
  // PROCEDURAL DERELICT WEATHERING: Rising Damp, Floor-Line Grime & Rain Streaks
  // =========================================================================
  if (uWeathering > 0.01) {
    float isVert = 1.0 - abs(Ngeo.y);
    // 1. Rising damp & floor-line grime (dark soot/dirt hugging baseboards, curbs & mezzanine edges!)
    float localFloorH = min(abs(vWorldPos.y), abs(vWorldPos.y - 4.4));
    float dampNoise = fbm3(vWorldPos * 1.6);
    float risingDamp = smoothstep(0.95, 0.0, localFloorH + dampNoise * 0.45) * isVert;
    // 2. Vertical rain-drip & rust leak streaks flowing downward on walls/columns!
    float streak = fbm3(vec3(vWorldPos.x * 2.4, vWorldPos.y * 0.24, vWorldPos.z * 2.4));
    float dripMask = smoothstep(0.56, 0.88, streak) * isVert;
    // 3. Patchy dust / soot stains on floors & walls
    float grimePatch = smoothstep(0.42, 0.85, fbm3(vWorldPos * 0.48 + vec3(7.1)));

    float dirt = clamp((risingDamp * 0.55 + dripMask * 0.36 + grimePatch * 0.22) * uWeathering, 0.0, 0.72);
    vec3 grimeTint = vec3(0.06, 0.055, 0.05);
    albedo = mix(albedo, albedo * 0.32 + grimeTint * 0.12, dirt);
    roughness = mix(roughness, 0.94, grimePatch * uWeathering * 0.35);
    roughness = mix(roughness, 0.48, risingDamp * uWeathering * 0.45);
  }

  // Sharp procedural wet puddle depressions on floors, curbs, and rain-slick cobbles!
  if (uWetEdge > 0.01) {
    float pNoise = fbm3(vec3(vWorldPos.x * 0.28, 0.5, vWorldPos.z * 0.28) + vec3(2.3, 0.0, 5.1));
    float micro = vnoise3(vWorldPos * 1.8);
    float upFace = smoothstep(0.55, 0.92, Ngeo.y);
    float lowBand = smoothstep(0.85, -0.05, vWorldPos.y);
    float wetPatch = smoothstep(0.44, 0.72, pNoise + (micro - 0.5) * 0.14) * max(upFace * lowBand, smoothstep(0.45, 0.0, vWorldPos.y) * 0.55);
    float w = wetPatch * uWetEdge;
    albedo *= mix(1.0, 0.40, w);
    roughness = mix(roughness, 0.07, w * w);
    // Calm water film smooths micro-normal bumps inside standing wet patches!
    N = normalize(mix(N, Ngeo, w * 0.65));
  }

  float shadow = sampleShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectPBR(albedo, N, V, roughness, metalness, shadow);

  // =========================================================================
  // C++20 4-BOUNCE GI: Per-Surface 640x640 UV2 Lightmap + Ray-Traced Local AO!
  // =========================================================================
  vec3 giIrr;
  float bakedAO = 1.0;
  float skyVis = saturate(0.22 + 0.55 * N.y);

  if (vLmUv.x >= 0.0) {
    vec4 lm = texture(uTerrainGI, vLmUv);
    vec4 bn = texture(uTerrainBent, vLmUv);
    vec3 bRaw = bn.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
    vec3 bDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
    // Micro-normal directional modulation against C++ ray-traced bent normal!
    float dirMod = mix(0.68, 1.28, saturate(dot(N, bDir) * 0.5 + 0.5));
    giIrr = max(lm.rgb, vec3(0.0)) * dirMod * uGIBoost;
    bakedAO = clamp(lm.a, 0.14, 1.0);
    skyVis = bn.a;
  } else {
    giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.12, N);
  }

  float totalAO = ao * mix(0.30, 1.0, bakedAO);
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1)
    ? (albedo * vec3(0.015, 0.018, 0.022) * totalAO)
    : (kD * albedo * giIrr * totalAO);

  // Specular IBL: crisp wet / metallic / velvet-sheen reflection of baked SH environment + sky!
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  vec3 F = F0 + (max(vec3(1.0 - roughness), F0) - F0) * (omv * omv * omv * omv * omv);
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.35, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  vec3 envRefl = mix(probeRefl * 1.45, ambSky, skyVis * (1.0 - roughness * 0.65) * 0.52);
  vec3 indirectSpec = (uGIMode == 1)
    ? vec3(0.0)
    : min(envRefl * F * mix(0.62, 1.45, metalness) * (1.0 - roughness * 0.72) * totalAO, vec3(5.0));

  // Subtle orbiting faceted mirror-ball sparkles sweeping across Club Velour walls & booths!
  vec3 discoSparkle = vec3(0.0);
  if (uClubSparkle > 0.5 && uGIMode != 1) {
    vec3 fromBall = vWorldPos - vec3(0.0, 4.45, 0.0);
    float bDist = length(fromBall);
    if (bDist > 0.8 && bDist < 17.5) {
      vec3 bd = fromBall / bDist;
      float az = atan(bd.z, bd.x) + uTime * 0.22;
      float el = asin(clamp(bd.y, -1.0, 1.0));
      float gx = fract(az * 8.0 / PI) - 0.5;
      float gy = fract(el * 7.0 / PI) - 0.5;
      float spot = exp(-(gx * gx + gy * gy) * 165.0) * saturate(dot(N, -bd));
      float atten = 1.0 / (1.0 + 0.025 * bDist * bDist);
      vec3 tint = mix(vec3(1.0, 0.55, 0.84), vec3(1.0, 0.82, 0.55), fract(floor(az * 8.0 / PI) * 0.37));
      discoSparkle = albedo * tint * spot * atten * 2.2 * bakedAO;
    }
  }

  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);
  vec3 color = direct + indirectDiff + indirectSpec + discoSparkle + lantern;
  color = applyAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`;
