// Cinema-Grade Post-Processing Pipeline Shaders:
// 1. BLOOM_PREFILTER_FRAG - Soft-knee HDR bright extraction
// 2. BLOOM_DOWN_FRAG      - 13-tap Karis/Jimenez energy-preserving downsample
// 3. BLOOM_UP_FRAG        - 9-tap tent upsample & accumulation
// 4. COMPOSITE_FRAG       - HDR Scene + Optical Bloom + Subtle Solar Starburst Glare + Exposure + ACES Filmic Tone Mapping + Film-Gate Vignette + Dither

export const BLOOM_PREFILTER_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uHdrTex;
uniform float uThreshold;
uniform float uSoftKnee;

void main() {
    vec3 c = texture(uHdrTex, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float knee = uThreshold * uSoftKnee + 1e-4;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = (soft * soft) / (4.0 * knee);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);

    vec3 bloom = min(c * contrib, vec3(14.0));
    fragColor = vec4(max(bloom, vec3(0.0)), 1.0);
}
`;

export const BLOOM_DOWN_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSrcTex;
uniform vec2 uTexelSize;

void main() {
    vec2 ts = uTexelSize;
    vec3 a = texture(uSrcTex, vUv + ts * vec2(-2.0,  2.0)).rgb;
    vec3 b = texture(uSrcTex, vUv + ts * vec2( 0.0,  2.0)).rgb;
    vec3 c = texture(uSrcTex, vUv + ts * vec2( 2.0,  2.0)).rgb;

    vec3 d = texture(uSrcTex, vUv + ts * vec2(-2.0,  0.0)).rgb;
    vec3 e = texture(uSrcTex, vUv).rgb;
    vec3 f = texture(uSrcTex, vUv + ts * vec2( 2.0,  0.0)).rgb;

    vec3 g = texture(uSrcTex, vUv + ts * vec2(-2.0, -2.0)).rgb;
    vec3 h = texture(uSrcTex, vUv + ts * vec2( 0.0, -2.0)).rgb;
    vec3 i = texture(uSrcTex, vUv + ts * vec2( 2.0, -2.0)).rgb;

    vec3 j = texture(uSrcTex, vUv + ts * vec2(-1.0,  1.0)).rgb;
    vec3 k = texture(uSrcTex, vUv + ts * vec2( 1.0,  1.0)).rgb;
    vec3 l = texture(uSrcTex, vUv + ts * vec2(-1.0, -1.0)).rgb;
    vec3 m = texture(uSrcTex, vUv + ts * vec2( 1.0, -1.0)).rgb;

    vec3 res = e * 0.125;
    res += (a + c + g + i) * 0.03125;
    res += (b + d + f + h) * 0.0625;
    res += (j + k + l + m) * 0.125;

    fragColor = vec4(max(res, vec3(0.0)), 1.0);
}
`;

export const BLOOM_UP_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSrcTex;
uniform sampler2D uBaseTex;
uniform vec2 uTexelSize;
uniform float uRadius;

void main() {
    vec2 ts = uTexelSize * uRadius;
    vec3 sum = texture(uSrcTex, vUv + vec2(-ts.x,  ts.y)).rgb * 1.0;
    sum += texture(uSrcTex, vUv + vec2(  0.0,  ts.y)).rgb * 2.0;
    sum += texture(uSrcTex, vUv + vec2( ts.x,  ts.y)).rgb * 1.0;
    sum += texture(uSrcTex, vUv + vec2(-ts.x,   0.0)).rgb * 2.0;
    sum += texture(uSrcTex, vUv).rgb * 4.0;
    sum += texture(uSrcTex, vUv + vec2( ts.x,   0.0)).rgb * 2.0;
    sum += texture(uSrcTex, vUv + vec2(-ts.x, -ts.y)).rgb * 1.0;
    sum += texture(uSrcTex, vUv + vec2(  0.0, -ts.y)).rgb * 2.0;
    sum += texture(uSrcTex, vUv + vec2( ts.x, -ts.y)).rgb * 1.0;
    sum /= 16.0;

    vec3 base = texture(uBaseTex, vUv).rgb;
    fragColor = vec4(base + sum * 0.85, 1.0);
}
`;

export const COMPOSITE_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uHdrTex;
uniform sampler2D uBloomTex;
uniform sampler2D uDepthTex;
uniform float uExposure;
uniform float uBloomIntensity;
uniform vec2 uResolution;
uniform vec2 uSunScreenUv;
uniform float uSunScreenVis;
uniform vec3 uSunColor;

// Fitted ACES RRT + ODT Filmic Tone Mapping (Stephen Hill / Baking Lab)
const mat3 ACESInputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777
);

const mat3 ACESOutputMat = mat3(
     1.60475, -0.10208, -0.00327,
    -0.53108,  1.10813, -0.07276,
    -0.07367, -0.00605,  1.07602
);

vec3 rrtAndOdtFit(vec3 v) {
    vec3 a = v * (v + 0.0245786) - 0.000090537;
    vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
    return a / b;
}

vec3 acesFitted(vec3 color) {
    color = ACESInputMat * color;
    color = rrtAndOdtFit(color);
    color = ACESOutputMat * color;
    return clamp(color, 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
}

// Tasteful optical 6-blade lens starburst & subtle anamorphic streak when sun is visible above ridges
vec3 computeSolarFlare(vec2 uv, vec2 sunUv, float aspect) {
    if (uSunScreenVis <= 0.01) return vec3(0.0);

    // Check sky visibility directly at the solar disk in depth buffer (occluded cleanly behind peaks!)
    float sunOcc = 0.0;
    vec2 ts = 1.0 / uResolution * 4.0;
    sunOcc += step(0.999, texture(uDepthTex, clamp(sunUv, 0.002, 0.998)).r);
    sunOcc += step(0.999, texture(uDepthTex, clamp(sunUv + vec2(ts.x, 0.0), 0.002, 0.998)).r);
    sunOcc += step(0.999, texture(uDepthTex, clamp(sunUv - vec2(ts.x, 0.0), 0.002, 0.998)).r);
    sunOcc += step(0.999, texture(uDepthTex, clamp(sunUv + vec2(0.0, ts.y), 0.002, 0.998)).r);
    sunOcc += step(0.999, texture(uDepthTex, clamp(sunUv - vec2(0.0, ts.y), 0.002, 0.998)).r);
    sunOcc *= 0.20;
    if (sunOcc <= 0.01) return vec3(0.0);

    vec2 delta = (uv - sunUv) * vec2(aspect, 1.0);
    float d = length(delta);
    float ang = atan(delta.y, delta.x);

    // 6-point optical diffraction starburst + soft warm halo + whisper-thin horizontal streak
    float rays = pow(abs(cos(ang * 3.0 + 0.25)), 22.0) * exp(-d * 6.0);
    float streak = exp(-abs(delta.y) * 64.0) * exp(-abs(delta.x) * 3.6) * 0.26;
    float halo = exp(-d * 4.5) * 0.12;

    return uSunColor * (rays * 0.16 + streak * 0.12 + halo) * sunOcc * uSunScreenVis;
}

void main() {
    vec3 hdr = texture(uHdrTex, vUv).rgb;
    vec3 bloom = texture(uBloomTex, vUv).rgb;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    hdr += bloom * uBloomIntensity;
    hdr += computeSolarFlare(vUv, uSunScreenUv, aspect);

    // Photographic exposure (2^EV)
    hdr *= exp2(uExposure);

    // Subtle film-gate natural optical vignette
    vec2 c = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(c * vec2(0.84, 0.94), c * vec2(0.84, 0.94)) * 0.16;
    hdr *= clamp(vig, 0.68, 1.0);

    // ACES Filmic Tone Mapping
    vec3 mapped = acesFitted(max(hdr, vec3(0.0)));

    // Subtle filmic micro-contrast polish
    mapped = mix(mapped, mapped * mapped * (3.0 - 2.0 * mapped), 0.11);

    vec3 srgb = linearToSrgb(clamp(mapped, 0.0, 1.0));

    // Triangular-PDF dithering prevents any 8-bit twilight sky banding
    vec2 p = gl_FragCoord.xy;
    float d1 = fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    float d2 = fract(52.9829189 * fract(dot(p + vec2(17.0, 31.0), vec2(0.06711056, 0.00583715))));
    srgb += (d1 - d2) / 255.0;

    fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`;
