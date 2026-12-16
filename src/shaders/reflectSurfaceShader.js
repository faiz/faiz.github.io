// Photorealistic Mobile-Safe Planar Reflective Surface Shader (strictly 7 fragment samplers!):
// - Meridian Galleria, London 1940 & Piscine: pitch-dark black-oil rainwater puddles with jagged mud rims,
//   micro-ripples and blazing HDR planar reflections of arched windows / broken skylights!
// - Club Velour: deep obsidian Nero Marquina black marble mirror floor with micro-veined specular clarity!

export const REFLECT_VERT = /* glsl */ `
in float aDepth;
in vec2 aFlow;

uniform mat4 uReflVP; // planar-reflection camera view-projection (projective texture lookup)

out vec3 vWorldPos;
out vec4 vClipPos;
out vec4 vReflClip;
out float vDepth;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vDepth = aDepth;
  vClipPos = projectionMatrix * viewMatrix * wp;
  vReflClip = uReflVP * wp;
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
in vec4 vReflClip;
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
  // Broad gentle liquid undulation + medium ripples + fine roof-drip micro-ripples
  float w0 = vnoise3(vec3(p * 1.15, t * 0.12 + 1.7));
  float w1 = vnoise3(vec3(p * 1.15 + vec2(0.18, 0.0), t * 0.12 + 1.7));
  float w2 = vnoise3(vec3(p * 1.15 + vec2(0.0, 0.18), t * 0.12 + 1.7));
  vec2 d = vec2(w1 - w0, w2 - w0) * 0.018;
  float n1 = vnoise3(vec3(p * 2.8, t * 0.18));
  float n2 = vnoise3(vec3(p * 2.8 + vec2(0.12, 0.0), t * 0.18));
  float n3 = vnoise3(vec3(p * 2.8 + vec2(0.0, 0.12), t * 0.18));
  d += vec2(n2 - n1, n3 - n1) * 0.022;
  float m1 = vnoise3(vec3(p * 9.5, t * 0.55 + 3.1));
  float m2 = vnoise3(vec3(p * 9.5 + vec2(0.05, 0.0), t * 0.55 + 3.1));
  float m3 = vnoise3(vec3(p * 9.5 + vec2(0.0, 0.05), t * 0.55 + 3.1));
  d += vec2(m2 - m1, m3 - m1) * 0.010;
  return normalize(vec3(-d.x, 1.0, -d.y));
}

vec3 reflTap(vec2 uv, float shoulder) {
  vec3 r = texture(uPlanarRefl, clamp(uv, 0.002, 0.998)).rgb;
  vec3 s = vec3(
    (isnan(r.x) || isinf(r.x)) ? 0.02 : clamp(r.x, 0.0, 64.0),
    (isnan(r.y) || isinf(r.y)) ? 0.02 : clamp(r.y, 0.0, 64.0),
    (isnan(r.z) || isinf(r.z)) ? 0.02 : clamp(r.z, 0.0, 64.0)
  );
  // HDR shoulder applied PER TAP before averaging: a single 28.0 sky texel can no longer dominate
  // the filter and clip into hard white stair-stepped blocks -> silky soft-edged window streaks.
  return s / (vec3(1.0) + s * shoulder);
}

// 9-tap continuous anisotropic micro-roughness filter (same sampler, 0 extra samplers):
// 5 overlapping vertical taps + 4 diagonal taps stretch reflections into soft vertical water streaks
// without skipping texels (zero ghost banding and zero diagonal stair-steps).
vec3 sampleReflSoft(vec2 uv, vec2 stepUv, float shoulder) {
  vec3 c = reflTap(uv, shoulder) * 4.0;
  c += (reflTap(uv + vec2(0.0, stepUv.y), shoulder) + reflTap(uv - vec2(0.0, stepUv.y), shoulder)) * 2.5;
  c += (reflTap(uv + vec2(0.0, stepUv.y * 2.0), shoulder) + reflTap(uv - vec2(0.0, stepUv.y * 2.0), shoulder)) * 1.25;
  c += (reflTap(uv + stepUv, shoulder) + reflTap(uv - stepUv, shoulder)
      + reflTap(uv + vec2(stepUv.x, -stepUv.y), shoulder) + reflTap(uv + vec2(-stepUv.x, stepUv.y), shoulder)) * 1.125;
  return c * (1.0 / 16.0);
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  // v9: spatially varying puddle micro-roughness (0.05 glassy .. 0.30 murky) from multi-octave world noise.
  float roughN = vnoise3(vec3(vWorldPos.xz * 0.42, 6.1)) * 0.55
               + vnoise3(vec3(vWorldPos.xz * 1.30, 2.9)) * 0.30
               + vnoise3(vec3(vWorldPos.xz * 4.10, 8.3)) * 0.15;
  float puddleRough = mix(0.05, 0.30, smoothstep(0.30, 0.72, roughN));
  float roughT = (puddleRough - 0.05) / 0.25;

  // Organic liquid ripple UV offset (N.xz, scaled up in rougher patches) + slow low-frequency domain warp
  // + fine capillary octave in murky patches, so straight reflected window borders warp & break up.
  float distort = (uMirrorMode > 0.5) ? 0.0025 : 0.55 * mix(1.0, 2.4, roughT);
  vec2 lowWarp = vec2(vnoise3(vec3(vWorldPos.xz * 0.95, uTime * 0.04 + 2.3)) - 0.5,
                      vnoise3(vec3(vWorldPos.xz * 0.95 + 7.1, uTime * 0.04 + 5.9)) - 0.5) * 0.0060;
  vec2 capWarp = vec2(vnoise3(vec3(vWorldPos.xz * 21.0, uTime * 0.85 + 1.1)) - 0.5,
                      vnoise3(vec3(vWorldPos.xz * 21.0 + 3.7, uTime * 0.85 + 4.4)) - 0.5) * 0.040 * roughT;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.5, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.5, 4.7)) - 0.5) * 0.14
    : N.xz + lowWarp / 0.55 + capWarp;

  // Exact projective lookup: project the surface point through the mirrored reflection camera.
  // Fallback to the legacy screen-flip mapping only if uReflVP was never supplied (w == 0).
  vec2 reflUv;
  if (abs(vReflClip.w) > 1e-5) {
    reflUv = vReflClip.xy / vReflClip.w * 0.5 + 0.5 + tileGrad * distort;
  } else {
    vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
    reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  }
  reflUv = clamp(reflUv, 0.004, 0.996);
  // Clamp total ripple displacement: 0.005 UV in glassy patches up to 0.014 UV in murky rough patches
  float maxDisp = (uMirrorMode > 0.5) ? 0.0042 : mix(0.005, 0.014, roughT);
  vec2 baseUv = (abs(vReflClip.w) > 1e-5) ? vReflClip.xy / vReflClip.w * 0.5 + 0.5 : reflUv;
  reflUv = (abs(vReflClip.w) > 1e-5) ? clamp(baseUv + clamp(reflUv - baseUv, vec2(-maxDisp), vec2(maxDisp)), 0.004, 0.996) : reflUv;

  // Organic shoreline depth (shared by the reflection blur radius and the puddle mask)
  float shoreNoise = vnoise3(vec3(vWorldPos.xz * 0.85, 1.7)) * 0.55
                   + vnoise3(vec3(vWorldPos.xz * 2.6, 4.3)) * 0.30
                   + vnoise3(vec3(vWorldPos.xz * 7.8, 8.9)) * 0.15;
  float isShallow = smoothstep(0.26, 0.12, vDepth);
  float effDepth = vDepth - isShallow * (shoreNoise - 0.36) * 0.16;

  // Soft micro-roughness reflection using exact RT texel size
  vec2 rtTexel = 1.0 / vec2(textureSize(uPlanarRefl, 0));
  // v9: puddle blur radius follows roughness (1.4 .. 4.0 texels) + extra in very shallow film; a per-pixel
  // hash jitter of the step decorrelates the 9 taps so wide radii read as murky scatter, never ghost copies.
  float tapJit = 0.80 + 0.40 * hash31(vec3(gl_FragCoord.xy, 3.7));
  float blurScale = (uMirrorMode > 0.5)
    ? 0.85
    : mix(1.4, 4.0, roughT) * mix(1.35, 1.0, smoothstep(0.015, 0.20, effDepth)) * tapJit;
  vec2 reflStep = (uMirrorMode > 0.5)
    ? rtTexel * blurScale
    : vec2(rtTexel.x * 1.15, rtTexel.y * 1.65) * blurScale;
  // Softer per-tap shoulder (1.55) for puddles: reflected windows read as murky water, not white cutouts
  vec3 planarRefl = sampleReflSoft(reflUv, reflStep, (uMirrorMode > 0.5) ? 0.14 : 1.55);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));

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
    // v8: pitch-black wet-oil water body (contrasts ~20:1 against sunlit right-basin tiles!)
    vec3 baseCol = vec3(0.0008, 0.0014, 0.0018) * (0.55 + min(gi, vec3(2.5)) * 0.22);
    float rl = dot(planarRefl, vec3(0.2126, 0.7152, 0.0722));
    // Reflection-border band: mid-luminance transition between a bright reflected window and dark wall.
    // Scum/silt islands cluster here so the reflected frame loses its straight rectangular outline.
    float edgeBand = smoothstep(0.03, 0.16, rl) * (1.0 - smoothstep(0.32, 0.78, rl));
    // Floating surface scum / silt / leaf specks breaking up the reflection
    vec3 swp = vec3(vWorldPos.xz, 0.37).xzy;
    float scumN = vnoise3(swp * 1.6) * 0.50 + vnoise3(swp * 6.2 + vec3(4.1, 0.0, 2.7)) * 0.35
                + vnoise3(swp * 17.0 + vec3(1.9, 0.0, 6.3)) * 0.15;
    float scumMask = smoothstep(0.58 - 0.17 * edgeBand, 0.80 - 0.12 * edgeBand, scumN);
    // Organic jagged shoreline (3-octave contour computed above); deep basins keep a solid edge
    if (effDepth <= 0.004) discard;

    float fresnel = clamp(0.04 + schlick * 0.92, 0.04, 0.95);
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? (pow(ndh, 900.0) * 0.45 + pow(ndh, 180.0) * 0.03) : 0.0;
    vec3 glint = min(uSunColor * spec, vec3(10.0)) * (uGIMode == 2 ? 0.0 : 1.0);

    // v9: true Schlick Fresnel (F0 = 0.02 water) x turbidity x scum x wide shoreline fade.
    float physF = 0.02 + 0.98 * pow(omv, 5.0);
    float depthFade = smoothstep(0.026, 0.19, effDepth);
    float reflWeight = clamp(physF * 0.82 + 0.09 * smoothstep(0.22, 0.85, omv), 0.06, 0.72)
                     * (1.0 - scumMask * 0.88) * depthFade * mix(1.0, 0.82, roughT);
    // Noise-jittered key threshold: the window/wall cut-off line in the reflection meanders organically.
    float keyJit = (vnoise3(vec3(vWorldPos.xz * 3.4, 9.7)) - 0.5) * 0.12;
    // v9: dark walls 0.08 (inky), bright windows only 0.56 and tinted murky cool-slate -> reflected windows
    // read as dim water reflections instead of white paper cut-outs / decal strips.
    vec3 reflKeyed = planarRefl * mix(0.08, 0.56, smoothstep(0.08 + keyJit, 0.46 + keyJit, rl)) * vec3(0.84, 0.92, 0.96);
    vec3 waterCol = mix(baseCol, reflKeyed * uReflStrength, reflWeight) + glint * (1.0 - scumMask) * depthFade;
    vec3 scumCol = vec3(0.0034, 0.0031, 0.0026) * (0.55 + min(gi, vec3(2.5)) * 0.20);
    waterCol = mix(waterCol, scumCol, scumMask * 0.82);

    // Pitch-dark wet mud / grime rim hugging the shoreline (no milky grey fringe!)
    float mudRim = 1.0 - smoothstep(0.004, 0.030, effDepth);
    vec3 mudCol = vec3(0.010, 0.008, 0.006) * (1.0 + min(gi, vec3(4.0)) * 0.25);
    surfCol = mix(waterCol, mudCol + glint * 0.25, mudRim * 0.35);

    // Shallow edges turn smoothly transparent (wet cracked tile shows through); deep pockets = obsidian
    float bodyOp = mix(0.46, 0.86, smoothstep(0.012, 0.14, effDepth));
    bodyOp = max(bodyOp, scumMask * 0.85);
    // v9: wider, noise-feathered transparency ramp (0.004 .. ~0.10 m) -> no hard outline / dark disc edge
    float edgeFeather = smoothstep(0.004, 0.10, effDepth + (shoreNoise - 0.5) * 0.035);
    opacity = edgeFeather * clamp(mix(bodyOp, 0.94, pow(fresnel, 0.85)), 0.0, 0.94);
    // Soft damp-darkened fringe (smooth onset, not a step) so the puddle edge melts irregularly into the tile
    opacity = max(opacity, mudRim * 0.32 * smoothstep(0.004, 0.014, effDepth));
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

  surfCol = vec3(
    (isnan(surfCol.x) || isinf(surfCol.x)) ? 0.0 : surfCol.x,
    (isnan(surfCol.y) || isinf(surfCol.y)) ? 0.0 : surfCol.y,
    (isnan(surfCol.z) || isinf(surfCol.z)) ? 0.0 : surfCol.z
  );
  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(16.0)), clamp(opacity, 0.0, 1.0));
}
`;
