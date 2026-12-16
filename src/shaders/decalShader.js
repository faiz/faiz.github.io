// Photographic Decal, Signage, Backlit Onyx, Glowing Script Neon & Atmospheric Skyline Shaders (GLSL3)
// Strictly <= 7 fragment samplers per program -> 100% mobile WebGL2 / iOS Safari compliant!

export const DECAL_VERT = /* glsl */ `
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

// Lit Photographic Decals (graffiti tags, weathered 90s mall signs, 1940 London ARP enamel signs!)
// Uses 6 samplers: uMap, uProbeSH0/X/Y/Z, uShadowMap
export const DECAL_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uMap;
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform sampler2D uShadowMap;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform mat4 uShadowMatrix;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCamPos;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;
uniform float uGIBoost;
uniform float uWaterY;
uniform float uClipWater;
uniform float uAlphaCutoff;
uniform float uOpacity;
uniform float uRoughness;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

const float PI = 3.14159265359;

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.25) * uGIBoost;
}

float sampleShadowSimple(vec3 wp, vec3 N) {
  if (uSunColor.x + uSunColor.y + uSunColor.z < 0.01) return 0.0;
  vec4 sc = uShadowMatrix * vec4(wp + N * 0.04, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) return 0.5;
  return (proj.z - 0.0005 <= texture(uShadowMap, proj.xy).r) ? 1.0 : 0.0;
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
  vec4 tex = texture(uMap, vUv);
  float alpha = tex.a * uOpacity;
  if (alpha < uAlphaCutoff) discard;

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = tex.rgb * vColor;
  float sh = sampleShadowSimple(vWorldPos, N);
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 direct = (albedo / PI) * uSunColor * ndl * sh;

  // Enamel / glossy paint specular glint on vintage signs!
  if (ndl > 0.001 && sh > 0.01) {
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), mix(48.0, 8.0, uRoughness)) * (1.0 - uRoughness) * 0.35;
    direct += uSunColor * spec * ndl * sh;
  }

  vec3 gi = max(sampleProbeGI(vWorldPos + N * 0.14, N), vec3(0.055));
  vec3 col = direct + albedo * gi;

  vec3 viewVec = vWorldPos - uCamPos;
  float dist = length(viewVec);
  vec3 Vdir = viewVec / max(dist, 0.001);
  float fogAmt = clamp(1.0 - exp(-max(dist - 4.0, 0.0) * uFogDensity), 0.0, 0.65);
  float sunAlign = max(dot(Vdir, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, pow(sunAlign, 3.0) * 0.55);
  col = mix(col, fogCol, fogAmt);

  fragColor = vec4(safeHDR(col, 18.0), safeA(alpha));
}
`;

// Textured HDR Emissive Shader (Club backlit veined amber onyx slab + additive rose-magenta cursive neon!)
// Uses 1 sampler: uMap
export const EMISSIVE_TEX_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uMap;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;
uniform float uWaterY;
uniform float uClipWater;
uniform float uGain;
uniform float uBlackKey; // > 0.5 keys black background to transparent for cursive neon script!

in vec3 vWorldPos;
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
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec3 tex = texture(uMap, vUv).rgb;
  float alpha = 1.0;
  if (uBlackKey > 0.5) {
    float mx = max(tex.r, max(tex.g, tex.b));
    alpha = smoothstep(0.03, 0.20, mx);
    if (alpha < 0.02) discard;
  }
  vec3 em = tex * vColor * uGain;
  float dist = length(vWorldPos - uCamPos);
  float fogAmt = clamp(1.0 - exp(-max(dist - 5.0, 0.0) * uFogDensity * 0.65), 0.0, 0.48);
  em = mix(em, uFogCool * 0.5, fogAmt);
  fragColor = vec4(safeHDR(em, 20.0), safeA(alpha));
}
`;

// Panoramic Distant Cityscape Backdrop (1940 London St. Paul's Cathedral & Blitz Smoke Silhouette!)
// Smoothly fades top into physical dawn sky dome so there is NEVER a hard horizon edge or empty void!
export const SKYLINE_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uMap;
uniform float uGain;
uniform float uWaterY;
uniform float uClipWater;

in vec3 vWorldPos;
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
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec3 tex = texture(uMap, vUv).rgb;
  // Soft alpha feather at top edge so smoky skyline blends seamlessly into physical Rayleigh/Mie sky!
  float topFade = smoothstep(0.99, 0.68, vUv.y);
  float botFade = smoothstep(0.0, 0.06, vUv.y);
  float alpha = topFade * botFade;
  if (alpha < 0.01) discard;
  fragColor = vec4(safeHDR(tex * vColor * uGain, 24.0), safeA(alpha));
}
`;
