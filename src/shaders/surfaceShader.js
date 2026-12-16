import { GI_COMMON_GLSL } from './giCommon.js';

// Unified GLSL3 PBR Surface Shader for:
// - Tree bark (Fir, Oak, Birch, Vine Maple)
// - Fallen mossy nurse logs
// - Stratified mossy granite boulders & stepping stones
// - Sculpted 3D woodland mushrooms (chanterelles, amanitas, bracket fungi)

export const SURFACE_VERT = /* glsl */ `
out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;

void main() {
  vec4 localPos = vec4(position, 1.0);
  vec3 localNorm = normal;

  #ifdef USE_INSTANCING
    localPos = instanceMatrix * localPos;
    localNorm = mat3(instanceMatrix) * localNorm;
  #endif

  vec4 wp = modelMatrix * localPos;
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNorm);
  vUv = uv;

  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif

  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SURFACE_FRAG = /* glsl */ `
${GI_COMMON_GLSL}

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uOrmMap;
uniform sampler2D uMossAlb;
uniform sampler2D uMossNorm;

uniform float uUseTex;        // 1.0 for textured bark/rock/logs, 0.0 for vertex-colored sculpted mushrooms/fauna
uniform float uMossStrength;  // world-upward moss accumulation factor (0..1)
uniform float uNormalScale;
uniform float uRoughnessBase;
uniform float uSssStrength;   // translucent subsurface glow (mushrooms!)
uniform float uClipWater;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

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
  if (uClipWater > 0.5 && vWorldPos.y < WATER_Y - 0.05) discard;

  vec3 Ngeo = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = vColor;
  vec3 N = Ngeo;
  float ao = 1.0;
  float roughness = uRoughnessBase;

  if (uUseTex > 0.5) {
    vec3 texAlb = texture(uAlbedoMap, vUv).rgb;
    vec3 texNorm = texture(uNormalMap, vUv).rgb;
    vec3 texOrm = texture(uOrmMap, vUv).rgb;

    // For boulders/rocks, vColor.r encodes mossBoost rather than darkening albedo
    float tint = mix(vColor.g, 1.0, 0.35);
    albedo = texAlb * mix(vColor, vec3(tint), step(0.55, uMossStrength) * 0.6);
    ao = texOrm.r;
    roughness = texOrm.g;
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);

    // World-space upward velvet bryophyte moss accumulation on boulders, nurse logs, and gnarled limbs!
    if (uMossStrength > 0.01) {
      float mossNoise = vnoise3(vWorldPos * 1.15) * 0.65 + vnoise3(vWorldPos * 3.4) * 0.35;
      float upFace = smoothstep(0.32, 0.78, Ngeo.y + (mossNoise - 0.45) * 0.55);
      // Damp north/base moss climbing lower bark trunks
      float baseMoss = smoothstep(2.4, -0.2, vWorldPos.y) * smoothstep(0.42, 0.72, mossNoise) * 0.45;
      float mossMask = saturate((upFace + baseMoss) * uMossStrength);
      // Keep moss above water surface
      mossMask *= smoothstep(WATER_Y - 0.02, WATER_Y + 0.28, vWorldPos.y);

      // Compute derivatives uniformly inside uniform uMossStrength branch (never inside per-pixel mossMask if!)
      vec2 mUv = vWorldPos.xz * 0.75 + vWorldPos.y * 0.25;
      vec3 mAlb = texture(uMossAlb, mUv).rgb * mix(0.85, 1.15, mossNoise);
      vec3 mNorm = texture(uMossNorm, mUv).rgb;
      vec3 Nm = perturbNormal(Ngeo, vWorldPos, mUv, mNorm, 0.95);
      albedo = mix(albedo, mAlb, mossMask);
      vec3 nBlend = mix(N, Nm, mossMask * 0.85);
      N = nBlend * inversesqrt(max(dot(nBlend, nBlend), 1e-6));
      roughness = mix(roughness, 0.88, mossMask);
    }
  } else {
    // Organic subtle micro-noise for sculpted 3D mushrooms & fauna
    float n = vnoise3(vWorldPos * 28.0);
    albedo *= mix(0.90, 1.10, n);
  }

  // Wet shoreline darkening & satin water gloss (submerged rock stays diffuse under water!)
  float aboveWater = smoothstep(WATER_Y - 0.04, WATER_Y + 0.04, vWorldPos.y);
  float wet = saturate(1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.34, vWorldPos.y));
  albedo *= mix(1.0, 0.50, wet * 0.85);
  float shoreRough = mix(roughness, 0.28, wet * 0.85);
  roughness = mix(max(roughness, 0.58), shoreRough, aboveWater);
  float f0 = mix(0.005, mix(0.04, 0.055, wet), aboveWater);

  // Direct Sun + Crisp 12-tap Vogel PCF Shadows
  float shadow = sampleSunShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectSunPBR(albedo, N, V, roughness, f0, shadow);

  // Backlit subsurface warmth for mushrooms (chanterelles, amanitas, bracket fungi)
  if (uSssStrength > 0.01 && uGIMode != 2) {
    float wrapNdl = saturate((dot(N, uSunDir) + 0.55) / 1.55);
    float backDot = max(saturate(dot(-V, uSunDir + N * 0.3)), 1e-4);
    float backGlow = pow(backDot, 2.5);
    direct += albedo * uSunColor * (wrapNdl * 0.25 + backGlow * 0.65) * uSssStrength * (0.35 + 0.65 * shadow);
  }

  // C++ Path-Traced 3D L1 SH Multi-Bounce GI!
  vec3 giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.18, N);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.03, 0.04, 0.05)) : (albedo * giIrr * ao);
  float skyApprox = saturate(0.25 + 0.55 * N.y);
  vec3 indirectSpec = evalIndirectSpec(N, V, roughness, f0, giIrr, skyApprox) * ao;
  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);

  vec3 color = direct + indirectDiff + indirectSpec + lantern;
  color = applyForestAtmosphere(color, vWorldPos);
  fragColor = vec4(safeHDR(color, 24.0), 1.0);
}
`;
