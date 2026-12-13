import { TERRAIN_GI_COMMON_GLSL } from './giCommon.js';

// Mobile-safe 4-Material Photorealistic Forest Floor Shader:
// Strictly 13 fragment texture units total (<= 16 WebGL2 mobile/iOS Metal limit!):
//   3 GI/shadow samplers (uTerrainGI, uTerrainBent, uShadowMap)
// + 4 albedos (uDuffAlb, uMossAlb, uPebbleAlb, uRockAlb)
// + 4 normals (uDuffNorm, uMossNorm, uPebbleNorm, uRockNorm)
// + 2 ORM maps (uDuffOrm, uMossOrm); pebble & rock micro-AO/roughness/height derived cleanly from albedo+normal!

export const TERRAIN_VERT = /* glsl */ `
in vec4 aWeights;   // duff, moss, pebbles, rock
in vec2 aWetTrail;  // wetness, trail

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec4 vWeights;
out vec2 vWetTrail;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vWeights = aWeights;
  vWetTrail = aWetTrail;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const TERRAIN_FRAG = /* glsl */ `
${TERRAIN_GI_COMMON_GLSL}

uniform sampler2D uDuffAlb, uDuffNorm, uDuffOrm;
uniform sampler2D uMossAlb, uMossNorm, uMossOrm;
uniform sampler2D uPebbleAlb, uPebbleNorm;
uniform sampler2D uRockAlb, uRockNorm;
uniform float uClipWater;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec4 vWeights;
in vec2 vWetTrail;

out vec4 fragColor;

float causticPattern(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minD = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = fract(sin(vec2(dot(i + nb, vec2(127.1, 311.7)), dot(i + nb, vec2(269.5, 183.3)))) * 43758.5453);
      vec2 pt = nb + 0.5 + 0.42 * sin(t * 1.35 + 6.2831 * rnd) - f;
      minD = min(minD, dot(pt, pt));
    }
  }
  return pow(saturate(minD * 1.45), 2.4);
}

void sampleMatOrm(sampler2D tAlb, sampler2D tNorm, sampler2D tOrm, vec2 uv, float macroMix,
                  out vec3 alb, out vec3 nrm, out vec3 orm) {
  vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (uv * 0.43) + vec2(0.37, 0.61);
  alb = mix(texture(tAlb, uv).rgb, texture(tAlb, uvB).rgb, macroMix * 0.32);
  nrm = normalize(mix(texture(tNorm, uv).rgb, texture(tNorm, uvB).rgb, macroMix * 0.25));
  orm = mix(texture(tOrm, uv).rgb, texture(tOrm, uvB).rgb, macroMix * 0.28);
}

void sampleMatDerived(sampler2D tAlb, sampler2D tNorm, vec2 uv, float macroMix, float roughMin, float roughMax,
                      out vec3 alb, out vec3 nrm, out vec3 orm) {
  vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (uv * 0.43) + vec2(0.37, 0.61);
  alb = mix(texture(tAlb, uv).rgb, texture(tAlb, uvB).rgb, macroMix * 0.32);
  nrm = normalize(mix(texture(tNorm, uv).rgb, texture(tNorm, uvB).rgb, macroMix * 0.25));
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  float h = clamp(0.25 + lum * 1.45, 0.0, 1.0);
  float ao = clamp(0.62 + 0.38 * h, 0.35, 1.0);
  float rgh = mix(roughMax, roughMin, h);
  orm = vec3(ao, rgh, h);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < WATER_Y - 0.04) discard;

  vec3 Ngeo = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  vec2 wp = vWorldPos.xz;

  float macroNoise = vnoise3(vec3(wp * 0.12, 1.7));
  float microVar = vnoise3(vec3(wp * 0.42, 4.3));

  vec3 duffAlb, duffN, duffO;
  vec3 mossAlb, mossN, mossO;
  vec3 pebAlb, pebN, pebO;
  vec3 rockAlb, rockN, rockO;

  sampleMatOrm(uDuffAlb, uDuffNorm, uDuffOrm, wp * 0.42, macroNoise, duffAlb, duffN, duffO);
  sampleMatOrm(uMossAlb, uMossNorm, uMossOrm, wp * 0.52, macroNoise, mossAlb, mossN, mossO);
  sampleMatDerived(uPebbleAlb, uPebbleNorm, wp * 0.58, macroNoise, 0.18, 0.46, pebAlb, pebN, pebO);
  sampleMatDerived(uRockAlb, uRockNorm, wp * 0.28, macroNoise, 0.56, 0.88, rockAlb, rockN, rockO);

  vec4 w = vWeights;
  float depth = 0.24;
  float hDuff = duffO.b + w.x;
  float hMoss = mossO.b + w.y;
  float hPeb  = pebO.b + w.z;
  float hRock = rockO.b + w.w;
  float hMax = max(max(hDuff, hMoss), max(hPeb, hRock)) - depth;
  vec4 bw = max(vec4(hDuff, hMoss, hPeb, hRock) - hMax, 0.0) * step(0.001, w);
  bw /= max(bw.x + bw.y + bw.z + bw.w, 1e-5);

  vec3 albedo = duffAlb * bw.x + mossAlb * bw.y + pebAlb * bw.z + rockAlb * bw.w;
  vec3 mapN   = normalize(duffN * bw.x + mossN * bw.y + pebN * bw.z + rockN * bw.w);
  vec3 orm    = duffO * bw.x + mossO * bw.y + pebO * bw.z + rockO * bw.w;

  float colorTint = mix(0.84, 1.16, macroNoise * 0.65 + microVar * 0.35);
  albedo *= vec3(colorTint, mix(colorTint, colorTint * 1.04, bw.y), colorTint * 0.96);
  albedo = mix(albedo, albedo * vec3(0.86, 0.81, 0.74), vWetTrail.y * 0.45);

  float ao = orm.r;
  float roughness = orm.g;

  float aboveWater = smoothstep(WATER_Y - 0.04, WATER_Y + 0.04, vWorldPos.y);
  float wet = saturate(vWetTrail.x + (1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.36, vWorldPos.y)) * 0.75);
  albedo *= mix(1.0, 0.48, wet * 0.85);
  // Damp shoreline stones have a satin sheen (r>=0.28); submerged stones under water match water IOR (no fake chrome mirror!)
  float shoreRough = mix(roughness, 0.28, wet * 0.85);
  roughness = mix(max(roughness, 0.60), shoreRough, aboveWater);
  float f0 = mix(0.004, mix(0.035, 0.05, wet), aboveWater);

  vec3 N = perturbNormal(Ngeo, vWorldPos, wp * 0.46, mapN, mix(0.95, 0.55, wet));

  float shadow = sampleSunShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectSunPBR(albedo, N, V, roughness, f0, shadow);

  if (vWorldPos.y < WATER_Y + 0.02 && uGIMode != 2) {
    float subDepth = WATER_Y - vWorldPos.y;
    vec2 cUv = wp * 1.55 + vec2(uTime * 0.18, -uTime * 0.32);
    float c1 = causticPattern(cUv, uTime);
    float c2 = causticPattern(cUv * 1.38 - vec2(uTime * 0.24, uTime * 0.16), uTime * 1.15);
    float caustics = (c1 + c2) * 0.65 * shadow * exp(-subDepth * 1.4) * smoothstep(0.0, 0.12, subDepth);
    direct += albedo * uSunColor * vec3(0.95, 1.12, 0.85) * caustics * 1.15;
  }

  float skyVis = 1.0, softSunHint = 0.5;
  vec3 giIrr = sampleTerrainGI(wp, N, skyVis, softSunHint);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.03, 0.04, 0.05)) : (albedo * giIrr * ao);
  vec3 indirectSpec = evalIndirectSpec(N, V, roughness, f0, giIrr, skyVis) * ao * mix(0.08, 1.0, aboveWater);
  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);

  vec3 color = direct + indirectDiff + indirectSpec + lantern;

  if (vWorldPos.y < WATER_Y) {
    float d = WATER_Y - vWorldPos.y;
    vec3 absorb = exp(-d * vec3(0.62, 0.24, 0.30));
    color *= absorb;
  }

  color = applyForestAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`;
