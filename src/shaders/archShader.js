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

// Razor-sharp contact-hardening PCF: tight 1.05-texel kernel + 4-tap blocker search so thin
// 3-4 cm window mullions, louver slats & balcony rail bars cast crisp inky shadows (no peter-panning),
// while only far-away occluders (roof trusses 5-10 m up) widen into a soft physical sun penumbra.
float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.026, 0.012, ndl) + uSunDir * 0.008;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    return 0.0;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float depthBias = max(0.00045 * (1.0 - ndl), 0.00018);

  // 1. Blocker search (4 rotated taps @ 2.2 texels) -> average occluder distance in metres
  float blockerSum = 0.0;
  float blockerCnt = 0.0;
  for (int i = 0; i < 4; i++) {
    float th = float(i) * 1.5707963 + 0.7853982;
    vec2 off = rot * vec2(cos(th), sin(th)) * 2.2 * uShadowTexelSize;
    float d = texture(uShadowMap, proj.xy + off).r;
    if (d < proj.z - depthBias) {
      blockerSum += proj.z - d;
      blockerCnt += 1.0;
    }
  }
  // Ortho sun camera: near 1.0, far 128.0 -> depth delta * 127 = metres between receiver & blocker
  float blockerDist = blockerCnt > 0.0 ? (blockerSum / blockerCnt) * 127.0 : 0.0;
  float radius = 1.05 * clamp(0.62 + blockerDist * 0.24, 0.62, 2.1);

  // 2. Tight Vogel-disc PCF
  float shadow = 0.0;
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * radius) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  shadow /= float(SAMPLES);
  // Inky edge contrast: compress the dithered PCF ramp into a crisp photographic terminator
  return smoothstep(0.06, 0.94, shadow);
}

// Mikkelsen surface-gradient bump from a procedural height field (screen-space derivatives, 0 samplers)
vec3 bumpFromHeight(vec3 N, vec3 pos, float h) {
  vec3 dpdx = dFdx(pos);
  vec3 dpdy = dFdy(pos);
  float dhx = dFdx(h);
  float dhy = dFdy(h);
  vec3 r1 = cross(dpdy, N);
  vec3 r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  if (abs(det) < 1e-10) return N;
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2) / abs(det);
  vec3 res = N - grad;
  float l2 = dot(res, res);
  return l2 > 1e-8 ? res * inversesqrt(l2) : N;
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

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(3.2));
  // Matte fabrics / burlap / plaster (rough >= 0.88): no grazing white specular rim at all
  spec *= 1.0 - smoothstep(0.84, 0.95, roughness);
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  vec3 directDiff = kD * albedo / PI * uSunColor * NdotL * shadow;
  // Soft shoulder on sunlit matte walls (rough > 0.6): plaster & OMZ spray paint peak ~0.85 display
  // with full texture detail instead of clipping to a flat white wedge.
  directDiff = mix(directDiff, directDiff / (vec3(1.0) + directDiff * 0.16), smoothstep(0.55, 0.65, roughness));
  return directDiff + min(spec * uSunColor, vec3(3.2)) * NdotL * shadow;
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
  // Capped at 0.45: distant air thickens a little but blacks never lift to mud
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.45);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58 + 0.08 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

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
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
    em = applyAtmosphere(em, vWorldPos);
    fragColor = vec4(safeHDR(em, 24.0), 1.0);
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
    float toneVar = mix(0.72, 1.20, macro1) * mix(0.90, 1.08, macro2);
    albedo = texAlb * vColor * toneVar;
    // Deeper cavity response from the ORM occlusion channel (mortar joints, tile grout, wood grain)
    ao = mix(0.24, 1.0, texOrm.r * texOrm.r);
    roughness = clamp(mix(texOrm.g, uRoughnessBase, 0.20) + (macro2 - 0.5) * 0.16, 0.06, 0.99);
    // Stronger micro-relief contrast so raking sun rakes across brick, plaster & concrete grit
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n1 = fbm3(vWorldPos * 2.2);
    float n2 = vnoise3(vWorldPos * 11.5);
    albedo *= mix(0.74, 1.16, n1) * mix(0.90, 1.08, n2);
    roughness = clamp(roughness + (n1 - 0.5) * 0.22, 0.06, 0.98);
    // Procedural micro-relief (pitted plaster / cast-iron / cardboard fibre) via surface-gradient bump
    float microH = n2 * 0.0012 + n1 * 0.0008;
    N = bumpFromHeight(N, vWorldPos, microH * (0.55 + uWeathering * 0.75));
  }

  // =========================================================================
  // PROCEDURAL DERELICT WEATHERING: Rising Damp, Waterlines, Dual-Scale Grime,
  // Peeling-Paint Edges & Rain/Soot Streaks
  // =========================================================================
  float isVert = 1.0 - abs(Ngeo.y);
  float crevGrime = 0.0;
  if (uWeathering > 0.01) {
    // 1. Rising damp & floor-line grime (dark soot/dirt hugging baseboards, curbs, pool walls & mezzanine edges!)
    // Upper floor level: Piscine balcony (sunken-water world) 3.85 m, Mall/London/Club mezzanines 4.4 m
    float balcY = uWaterY < -0.2 ? 3.85 : 4.4;
    float localFloorH = min(abs(vWorldPos.y), abs(vWorldPos.y - balcY));
    float dampNoise = fbm3(vWorldPos * 1.6);
    float risingDamp = smoothstep(1.05, 0.0, localFloorH + dampNoise * 0.50) * isVert;
    // 1b. Sharp dark tide/waterline band left by evaporated standing water
    float tideH = 0.42 + (dampNoise - 0.5) * 0.30;
    float tideD = (localFloorH - tideH) * 16.0;
    float tideLine = exp(-tideD * tideD) * isVert * smoothstep(0.30, 0.65, dampNoise + 0.15);
    // 2. Vertical rain-drip & rust leak streaks flowing downward on walls/columns!
    float streak = fbm3(vec3(vWorldPos.x * 2.4, vWorldPos.y * 0.24, vWorldPos.z * 2.4));
    float dripMask = smoothstep(0.54, 0.86, streak) * isVert;
    // 3. Dual-scale grime: broad soot/dust stains + fine speckled dirt breakup
    float grimeBroad = smoothstep(0.42, 0.85, fbm3(vWorldPos * 0.48 + vec3(7.1)));
    float grimeFine = smoothstep(0.50, 0.88, vnoise3(vWorldPos * 6.3 + vec3(3.7, 1.1, 8.9)));
    float grimePatch = clamp(grimeBroad + grimeFine * 0.45 * (0.4 + grimeBroad), 0.0, 1.0);
    // 4. Peeling paint / spalled plaster: dark crisp contour line + exposed warm under-layer inside
    float peelN = fbm3(vWorldPos * 1.9 + vec3(11.3, 2.9, 5.7));
    float peelEdge = (1.0 - smoothstep(0.0, 0.035, abs(peelN - 0.58))) * isVert;
    float peelIn = smoothstep(0.58, 0.62, peelN) * isVert;

    float dirt = clamp((risingDamp * 0.60 + dripMask * 0.38 + grimePatch * 0.26 + tideLine * 0.55 + peelEdge * 0.42) * uWeathering, 0.0, 0.80);
    vec3 grimeTint = vec3(0.060, 0.052, 0.042);
    albedo = mix(albedo, albedo * mix(vec3(0.94, 0.90, 0.82), vec3(1.0), 0.5) * 0.85, peelIn * uWeathering * 0.45);
    albedo = mix(albedo, albedo * 0.28 + grimeTint * 0.10, dirt);
    roughness = mix(roughness, 0.95, grimePatch * uWeathering * 0.38);
    roughness = mix(roughness, 0.42, risingDamp * uWeathering * 0.50);
    crevGrime = (risingDamp * 0.5 + grimeFine * 0.25) * uWeathering;

    // 5. Macro world-space variation: large damp patches, vertical seepage streaks & baseboard grime
    //    gradient so big flat walls/floors never show uniform texture tiling (0 extra samplers).
    if (uWeathering > 0.1) {
      float macroDamp = vnoise3(vWorldPos * 0.18) * 0.6 + vnoise3(vWorldPos * 0.48 + vec3(3.1, 7.7, 1.9)) * 0.4;
      albedo *= mix(0.78, 1.08, macroDamp);
      roughness = clamp(roughness + (macroDamp - 0.5) * 0.24, 0.05, 0.99);
      if (abs(Ngeo.y) < 0.45) {
        float seep = vnoise3(vec3(vWorldPos.x * 0.65, vWorldPos.y * 0.12, vWorldPos.z * 0.65));
        albedo *= mix(1.0, 0.80, smoothstep(0.45, 0.85, seep) * uWeathering);
      }
      if (uWeathering > 0.4 && roughness > 0.5) {
        float grimeBand = mix(0.74, 1.0, smoothstep(0.0, 0.95, localFloorH));
        albedo *= mix(1.0, grimeBand, smoothstep(0.4, 0.7, uWeathering));
      }
    }
  }

  // Patchy glossy wet floor sheen: standing rainwater films on floors, pool tiles & rain-slick cobbles!
  float wetMask = 0.0;
  if (uWetEdge > 0.01) {
    float pNoise = fbm3(vec3(vWorldPos.x * 0.28, 0.5, vWorldPos.z * 0.28) + vec3(2.3, 0.0, 5.1));
    float micro = vnoise3(vWorldPos * 1.8);
    float speck = vnoise3(vWorldPos * 7.5 + vec3(1.3, 0.0, 6.1));
    float upFace = smoothstep(0.55, 0.92, Ngeo.y);
    float lowBand = smoothstep(0.85, -0.05, vWorldPos.y);
    float field = pNoise + (micro - 0.5) * 0.16 + (speck - 0.5) * 0.05;
    float wetPatch = smoothstep(0.46, 0.60, field) * max(upFace * lowBand, smoothstep(0.45, 0.0, vWorldPos.y) * 0.55);
    // Damp halo around each wet patch (darker, rougher soaked concrete band)
    float dampHalo = smoothstep(0.36, 0.48, field) * (1.0 - smoothstep(0.46, 0.60, field)) * upFace * lowBand;
    float w = wetPatch * uWetEdge;
    wetMask = w;
    albedo *= mix(1.0, 0.34, w) * mix(1.0, 0.70, dampHalo * uWetEdge);
    roughness = mix(roughness, 0.05, w * w);
    roughness = mix(roughness, max(roughness * 0.70, 0.30), dampHalo * uWetEdge);
    // Calm water film smooths micro-normal bumps inside standing wet patches!
    N = normalize(mix(N, Ngeo, w * 0.92));

    // Dark glossy wet tile under & around SUNKEN standing water (Piscine basin, waterY < -0.2 m):
    // wider organic noise-feathered shoreline across West/center/deep-end puddle beds (& submerged rubble bases)
    // so reflections always sit inside a broad dark-wet sheet while the East sunlit tile strip stays crisp.
    if (uWaterY < -0.2) {
      float shoreN = vnoise3(vWorldPos * 0.85 + vec3(2.1, 0.0, 5.3)) * 0.62 + vnoise3(vWorldPos * 3.4) * 0.38;
      float shoreTop = uWaterY + 0.32 + (shoreN - 0.5) * 0.22;
      float basinPool = max(
        smoothstep(3.9, -0.1, vWorldPos.x + (shoreN - 0.5) * 2.2),
        smoothstep(2.4, -3.4, vWorldPos.z + (shoreN - 0.5) * 2.0)
      );
      // v9: wider soft feather (shoreTop -> waterY - 0.06) and darker soaked tile (0.22x albedo)
      float wetZone = smoothstep(shoreTop, uWaterY - 0.06, vWorldPos.y)
                    * basinPool * mix(0.80, 1.0, upFace) * saturate(uWetEdge * 1.35 + 0.25);
      albedo *= mix(1.0, 0.22, wetZone);
      roughness = mix(roughness, 0.05, wetZone);
      N = normalize(mix(N, Ngeo, wetZone * 0.88));
      wetMask = max(wetMask, wetZone);
    }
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
    float dirMod = mix(0.62, 1.30, saturate(dot(N, bDir) * 0.5 + 0.5));
    giIrr = max(lm.rgb, vec3(0.0)) * dirMod * uGIBoost;
    bakedAO = clamp(lm.a, 0.14, 1.0);
    skyVis = saturate(bn.a);
  } else {
    giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.12, N);
  }

  // Bounced-light saturation + split GI tint.
  float giL = dot(giIrr, vec3(0.2126, 0.7152, 0.0722));
  float warmMask = smoothstep(0.03, 0.55, giL);
  giIrr = max(mix(vec3(giL), giIrr, 1.0 + 0.20 * warmMask), vec3(0.0));
  vec3 giTint = mix(vec3(0.93, 0.98, 1.06), vec3(1.02, 1.00, 0.96), warmMask);
  if (uWeathering > 0.25) {
    // v9: the old warm umber multiplier on DARK GI washed every shadow sepia-yellow -> removed.
    // Weathered rooms: deep dark GI (giL < 0.14) goes cool slate-teal, and only brighter bounce
    // (giL > 0.24) turns warm amber -> cool shadows vs warm sunlit bounce.
    float wAmt = smoothstep(0.25, 0.55, uWeathering);
    vec3 splitTint = mix(vec3(0.84, 0.98, 1.28), vec3(1.06, 0.98, 0.86), smoothstep(0.14, 0.24, giL));
    giTint = mix(giTint, splitTint, wAmt);
  }
  giIrr *= giTint;

  // Shadowed burlap / cloth folds (fabric only: uRoughnessBase >= 0.93, i.e. cloth / sandbag = 0.94;
  // 0.90 plaster, ceiling vault, timber & rubble untouched). v9: lift cut way back so the drape stays
  // dark moody burnt-umber; only a faint N.V-wrapped bounce keeps fold relief from going to void.
  float clothMask = smoothstep(0.925, 0.935, uRoughnessBase);
  if (clothMask > 0.0) {
    float lowGI = 1.0 - smoothstep(0.035, 0.32, giL);
    float foldWrap = mix(0.38, 1.22, saturate(dot(N, V) * 0.80 + 0.12 + 0.18 * (0.5 - 0.5 * N.y)));
    giIrr += clothMask * lowGI * foldWrap * vec3(0.062, 0.048, 0.036) * uGIBoost;
  }

  // v10 crevice AO (eased from v9 1.55/0.08): corners, under-balcony corridors & vaulted trusses drop into authentic near-black
  float crevAO = pow(bakedAO, 1.30);
  float totalAO = ao * mix(0.14, 1.0, crevAO) * (1.0 - crevGrime * 0.18 * (1.0 - crevAO));
  // Cloth keeps fold AO for depth, floored at 0.24 (deep creases dark umber, not void)
  totalAO = mix(totalAO, max(totalAO, 0.24), clothMask * 0.75);
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1)
    ? (albedo * vec3(0.015, 0.018, 0.022) * totalAO)
    : (kD * albedo * giIrr * totalAO);

  // Specular IBL: ZERO pale sky-fog sheen on rough plaster/concrete/wood; only glossy wet tiles,
  // brass/chrome pool ladders & puddle films reflect the baked SH environment + sky.
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  float omv5 = omv * omv * omv * omv * omv;
  float gloss = saturate(1.0 - roughness);
  // Grazing Fresnel clamped on matte surfaces (rough > 0.85) -> no bright fold-top rim on cloth
  float matteKill = 1.0 - smoothstep(0.84, 0.95, roughness);
  vec3 F = F0 + (max(vec3(gloss), F0) - F0) * omv5 * matteKill;
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.35, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  float skyW = skyVis * pow(gloss, 2.5);
  vec3 envRefl = mix(probeRefl * 1.45, ambSky, skyW * 0.60) * pow(gloss, 3.0);
  // Rough surfaces (roughness > 0.45) get no environment sheen at all: kills floor speckle & grey wash
  envRefl *= 1.0 - smoothstep(0.45, 0.70, roughness);
  // Specular occlusion: no reflections leaking out of dark crevices
  float specOcc = saturate(pow(NdotV + totalAO, exp2(-16.0 * roughness - 1.0)) - 1.0 + totalAO);
  // Sharp glossy grazing rim on weathered chrome/brass ladders & wet ceramic tiles
  // Strictly truly-shiny surfaces only (chrome/brass ladders, standing water) - never dark rubber/iron edges
  float rimMask = smoothstep(0.68, 0.92, gloss) * max(metalness * 0.7, wetMask);
  vec3 rimSpec = probeRefl * (omv5 * 2.4) * rimMask * matteKill;
  vec3 indirectSpec = (uGIMode == 1)
    ? vec3(0.0)
    : min((envRefl * F * mix(0.62, 1.45, metalness) + rimSpec) * specOcc, vec3(5.0));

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
  // Zero-NaN guarantee: any NaN/Inf channel collapses to black before hitting the HalfFloat target
  color = vec3(
    (isnan(color.x) || isinf(color.x)) ? 0.0 : color.x,
    (isnan(color.y) || isinf(color.y)) ? 0.0 : color.y,
    (isnan(color.z) || isinf(color.z)) ? 0.0 : color.z
  );
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`;
