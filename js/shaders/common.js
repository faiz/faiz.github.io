// Shared GLSL 300 es library: noise, atmospheric scattering, solar irradiance,
// PBR terrain albedo/snow/wetness physics, GGX microfacet BRDF, and shadow sampling

export const FULLSCREEN_VERT = `#version 300 es
precision highp float;

out vec2 vUv;

void main() {
    vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = pos;
    gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

export const SKY_FULLSCREEN_VERT = `#version 300 es
precision highp float;

out vec2 vUv;

void main() {
    vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = pos;
    // Far-plane z=1.0 enables hardware early-Z rejection for all pixels occluded by mountains, cliffs & trees!
    gl_Position = vec4(pos * 2.0 - 1.0, 1.0, 1.0);
}
`;

export const COMMON_GLSL = `
const float PI = 3.14159265359;
const float INV_PI = 0.31830988618;
const float WORLD_SIZE = 156.0;
const float WORLD_HALF = 78.0;
const float INV_WORLD_SIZE = 1.0 / 156.0;

float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec2 saturate(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }

float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
}

float hash13(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
}

float noise2(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash13(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}

const mat2 M2 = mat2(0.80, -0.60, 0.60, 0.80);

float fbm2(vec2 p) {
    float f = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
        f += a * noise2(p);
        p = M2 * p * 2.03 + vec2(17.1, 31.7);
        a *= 0.5;
    }
    return f;
}

float fbm3(vec3 p) {
    float f = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
        f += a * noise3(p);
        p = p * 2.05 + vec3(13.7, 29.3, 7.1);
        a *= 0.5;
    }
    return f;
}

vec2 worldToValleyUv(vec2 xz) {
    return xz * INV_WORLD_SIZE + 0.5;
}

vec2 valleyUvToWorld(vec2 uv) {
    return (uv - 0.5) * WORLD_SIZE;
}

// Henyey-Greenstein phase function
float hgPhase(float cosTheta, float g) {
    float g2 = g * g;
    return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.001), 1.5));
}

// GGX Microfacet Specular BRDF
float ggxDistribution(float ndh, float rough) {
    float a = rough * rough;
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    return a2 / max(PI * denom * denom, 0.0001);
}

float smithGeometry(float ndv, float ndl, float rough) {
    float k = (rough + 1.0);
    k = (k * k) * 0.125;
    float gv = ndv / (ndv * (1.0 - k) + k);
    float gl = ndl / (ndl * (1.0 - k) + k);
    return gv * gl;
}

// Physically inspired Rayleigh + Mie atmosphere with Golden Hour, Twilight Belt of Venus,
// Overcast Pearl Diffusion, Storm Indigo, Starfield, and Lightning Cloud Glow
vec3 computeSkyRadiance(
    vec3 rd,
    vec3 sunDir,
    vec3 sunColor,
    float overcast,
    float rain,
    float snow,
    vec3 lightningPos,
    float lightningFlash,
    bool includeSunDisk
) {
    float up = saturate(rd.y);
    float sunY = sunDir.y;
    float sunDot = dot(rd, sunDir);

    float dayFactor = smoothstep(-0.04, 0.28, sunY);
    float goldenFactor = exp(-pow((sunY - 0.11) / 0.16, 2.0));
    float twilightFactor = exp(-pow((sunY + 0.02) / 0.13, 2.0));
    float nightFactor = smoothstep(0.03, -0.14, sunY);

    vec3 zenithDay   = vec3(0.09, 0.27, 0.68);
    vec3 zenithGold  = vec3(0.08, 0.19, 0.46);
    vec3 zenithTwil  = vec3(0.030, 0.060, 0.175);
    vec3 zenithNight = vec3(0.008, 0.014, 0.036);

    vec3 horizonDay   = vec3(0.54, 0.73, 0.94);
    vec3 horizonGold  = vec3(1.32, 0.66, 0.29);
    vec3 horizonTwil  = vec3(0.62, 0.28, 0.30);
    vec3 horizonNight = vec3(0.025, 0.040, 0.075);

    vec3 zenith = mix(zenithNight, zenithDay, dayFactor);
    zenith = mix(zenith, zenithGold, goldenFactor * 0.62);
    zenith = mix(zenith, zenithTwil, twilightFactor * 0.68);

    vec3 horizon = mix(horizonNight, horizonDay, dayFactor);
    horizon = mix(horizon, horizonGold, goldenFactor * 0.88);
    horizon = mix(horizon, horizonTwil, twilightFactor * 0.78);

    // Winter Dusk: deep sapphire zenith + luminous rose-amber horizon
    zenith  = mix(zenith,  vec3(0.048, 0.11, 0.28), snow * 0.58);
    horizon = mix(horizon, vec3(0.92, 0.46, 0.34),  snow * (0.45 + 0.45 * goldenFactor + 0.45 * twilightFactor));

    // Overcast & Rainstorm sky deck shifts
    float cloudDesat = saturate(overcast * 0.86 + rain * 0.96);
    float skyBright = mix(0.22, 1.0, dayFactor + goldenFactor * 0.55);
    vec3 overcastZenith  = mix(vec3(0.30, 0.36, 0.42), vec3(0.065, 0.088, 0.132), rain) * skyBright;
    vec3 overcastHorizon = mix(vec3(0.58, 0.63, 0.68), vec3(0.15, 0.19, 0.25), rain) * skyBright;

    zenith  = mix(zenith,  overcastZenith,  cloudDesat * 0.84);
    horizon = mix(horizon, overcastHorizon, cloudDesat * 0.86);

    // Rayleigh horizon brightening curve
    float horizonCurve = pow(1.0 - up, 3.1);
    vec3 sky = mix(zenith, horizon, horizonCurve);

    // Anti-solar Belt of Venus (soft rose-magenta alpenglow band during golden hour / winter dusk)
    float antiSun = saturate(-sunDot * 0.5 + 0.5);
    float venusBand = exp(-pow((up - 0.11) / 0.11, 2.0)) * antiSun * (goldenFactor * 0.48 + twilightFactor * 0.85 + snow * 0.55) * (1.0 - cloudDesat * 0.85);
    sky += vec3(0.38, 0.15, 0.24) * venusBand;

    // Mie forward scattering aureole & warm golden horizon wash (clamped for photographic HDR dynamic range)
    float mieWide = min(hgPhase(sunDot, 0.56), 0.95) * 1.15;
    float mieTight = min(hgPhase(sunDot, 0.85), 2.4) * 0.28;
    float clearSky = 1.0 - saturate(overcast * 0.78 + rain * 0.92);
    float horizonSunGlow = exp(-up * 5.2) * pow(saturate(sunDot * 0.5 + 0.5), 3.2);

    vec3 mieTint = mix(vec3(1.0, 0.90, 0.76), vec3(1.25, 0.52, 0.20), saturate(goldenFactor + twilightFactor * 0.85));
    sky += sunColor * (mieWide * 0.18 + mieTight * 0.14 + horizonSunGlow * 0.28) * mieTint * clearSky;

    // Crisp limb-darkened solar disk
    if (includeSunDisk && clearSky > 0.08 && sunY > -0.04) {
        float sunDisk = smoothstep(0.99930, 0.99982, sunDot);
        float sunHalo = pow(saturate(sunDot), 340.0) * 0.85;
        sky += sunColor * (sunDisk * 12.0 + sunHalo * 1.4) * clearSky * smoothstep(-0.04, 0.03, sunY);
    }

    // Subtle crisp stars at dusk / twilight / night
    float starVis = saturate((nightFactor * 0.95 + twilightFactor * 0.42 + snow * 0.25 * smoothstep(0.16, 0.0, sunY)) * (1.0 - cloudDesat) * smoothstep(0.08, 0.42, up));
    if (starVis > 0.02) {
        vec3 starGrid = floor(rd * 260.0);
        float h = hash13(starGrid);
        if (h > 0.9964) {
            float b = smoothstep(0.9964, 1.0, h);
            vec3 starCol = mix(vec3(0.75, 0.86, 1.0), vec3(1.0, 0.88, 0.72), hash13(starGrid + 19.3));
            sky += starCol * b * b * 1.8 * starVis;
        }
    }

    // Dynamic storm lightning atmospheric scatter
    if (lightningFlash > 0.005) {
        vec3 lDir = normalize(lightningPos);
        float lDot = saturate(dot(rd, lDir));
        float glow = (pow(lDot, 5.0) * 1.15 + pow(lDot, 24.0) * 2.3 + 0.14) * lightningFlash;
        sky += vec3(0.55, 0.74, 1.22) * glow * smoothstep(-0.08, 0.35, rd.y);
    }

    return max(sky, vec3(0.0));
}

// Compute terrain snow coverage factor consistently across GI solver & primary PBR shaders
float evaluateSnowMask(float h, vec3 normal, float treeH, float snowAmount, vec2 worldXZ) {
    float organic = fbm2(worldXZ * 0.10 + vec2(3.7, 9.2));
    float fine = noise2(worldXZ * 1.45);

    // Perpetual glacial snowfields settling in couloirs & benches while steep granite cliff faces stay dramatically exposed!
    float naturalLine = 11.0 + organic * 5.6 - normal.y * 3.8;
    float alpineSnow = smoothstep(naturalLine - 2.2, naturalLine + 3.2, h)
                     * smoothstep(0.56, 0.84, normal.y + (organic - 0.45) * 0.26);

    // Dynamic Winter Dusk blanket sweeping down to shoreline & pine boughs while still revealing dramatic steep granite crags
    float winterLine = mix(12.0, -0.15, snowAmount);
    float winterSlope = mix(0.68, 0.44, snowAmount);
    float winterSnow = smoothstep(winterLine - 1.8, winterLine + 2.4, h + organic * 2.2)
                     * smoothstep(winterSlope, winterSlope + 0.30, normal.y + (fine - 0.5) * 0.22)
                     * snowAmount;

    float treeMask = smoothstep(0.18, 0.55, treeH);
    float treeFrost = treeMask * snowAmount * smoothstep(0.30, 0.82, normal.y + 0.25) * (0.58 + 0.42 * fine);
    return saturate(max(alpineSnow, max(winterSnow, treeFrost)));
}

// Compute physically grounded diffuse albedo for terrain, granite cliffs, alpine meadows, and snow
vec3 evaluateTerrainAlbedo(
    float h,
    vec3 normal,
    float rockMask,
    float meadowMask,
    float treeH,
    float wetness,
    float snowAmount,
    vec2 worldXZ
) {
    float micro = noise2(worldXZ * 0.32);
    float strata = sin(h * 2.4 + noise2(worldXZ * 0.14) * 4.5) * 0.5 + 0.5;
    float fine = noise2(worldXZ * 1.85);

    // Rich warm-ochre & slate-granite cliff palette (produces vivid warm golden-hour GI bounce!)
    vec3 graniteDark = vec3(0.13, 0.13, 0.135);
    vec3 graniteWarm = vec3(0.38, 0.31, 0.24);
    vec3 graniteOchre = vec3(0.49, 0.38, 0.27);
    vec3 rockCol = mix(graniteDark, graniteWarm, strata * 0.62 + micro * 0.38);
    rockCol = mix(rockCol, graniteOchre, smoothstep(0.38, 0.85, rockMask) * (0.42 + 0.42 * fine));

    // Shoreline gravel, glacial silt & smooth wet river pebbles
    vec3 pebbleCol = mix(vec3(0.22, 0.21, 0.18), vec3(0.36, 0.33, 0.28), fine);
    float shoreMask = smoothstep(1.5, -0.35, h);
    rockCol = mix(rockCol, pebbleCol, shoreMask * 0.72);

    // Subalpine moss, emerald heather & golden highland grass
    vec3 grassDeep = vec3(0.11, 0.21, 0.085);
    vec3 grassWarm = vec3(0.27, 0.24, 0.105);
    vec3 mossCol   = vec3(0.085, 0.165, 0.075);
    vec3 meadowCol = mix(grassDeep, grassWarm, smoothstep(0.32, 0.82, micro));
    meadowCol = mix(meadowCol, mossCol, smoothstep(0.50, 0.92, meadowMask));

    float slopeGrass = smoothstep(0.60, 0.85, normal.y) * smoothstep(13.8, 3.8, h) * smoothstep(-0.08, 0.85, h);
    vec3 baseCol = mix(rockCol, meadowCol, slopeGrass * (1.0 - rockMask * 0.52));

    // Pine forest proxy (used inside GI radiosity atlas)
    float treeMask = smoothstep(0.18, 0.55, treeH);
    if (treeMask > 0.01) {
        vec3 pineCol = mix(vec3(0.048, 0.105, 0.062), vec3(0.095, 0.175, 0.088), micro * 0.6 + fine * 0.4);
        baseCol = mix(baseCol, pineCol, treeMask);
    }

    // Snow & winter frost accumulation
    float snowMask = evaluateSnowMask(h, normal, treeH, snowAmount, worldXZ);
    vec3 snowCol = vec3(0.84, 0.88, 0.94);
    baseCol = mix(baseCol, snowCol, snowMask);

    // Wet porous darkening (rainstorm + shoreline capillary damp band)
    float shoreWet = smoothstep(0.62, -0.05, h) * (1.0 - snowMask * 0.85);
    float wet = saturate(max(wetness * (1.0 - snowMask * 0.9), shoreWet));
    baseCol *= mix(1.0, 0.50, wet);

    return baseCol;
}

// Dual-layer animated refracted sunlight caustics for submerged lakebed & boulders
float computeCaustics(vec2 p, float t) {
    vec2 p1 = p * 1.45 + vec2(t * 0.34, -t * 0.21);
    vec2 p2 = M2 * p * 1.95 + vec2(-t * 0.26, t * 0.38);
    float w1 = abs(noise2(p1) * 2.0 - 1.0);
    float w2 = abs(noise2(p2) * 2.0 - 1.0);
    return saturate(pow(1.0 - min(w1, w2), 5.0) * 1.55);
}

// 9-tap Vogel-disk rotated PCF soft shadow sampling from 2048x2048 hardware depth shadow map
float sampleShadowPCF(sampler2D shadowMap, vec3 shadowCoord, float bias, vec2 screenPos) {
    if (shadowCoord.x < 0.005 || shadowCoord.x > 0.995 ||
        shadowCoord.y < 0.005 || shadowCoord.y > 0.995 ||
        shadowCoord.z < 0.001 || shadowCoord.z > 0.999) {
        return 1.0;
    }

    float angle = hash12(screenPos) * 6.2831853;
    float s = sin(angle);
    float c = cos(angle);
    mat2 rot = mat2(c, -s, s, c);

    const vec2 DISK[9] = vec2[9](
        vec2(0.0, 0.0),
        vec2(0.32, 0.14),
        vec2(-0.18, 0.39),
        vec2(-0.46, -0.19),
        vec2(0.24, -0.52),
        vec2(0.68, 0.06),
        vec2(0.18, 0.74),
        vec2(-0.66, 0.44),
        vec2(-0.42, -0.72)
    );

    vec2 texel = 1.0 / vec2(textureSize(shadowMap, 0));
    float radius = 2.15;
    float lit = 0.0;
    float refZ = shadowCoord.z - bias;

    for (int i = 0; i < 9; i++) {
        vec2 off = (rot * DISK[i]) * texel * radius;
        float depth = texture(shadowMap, shadowCoord.xy + off).r;
        lit += (refZ <= depth) ? 1.0 : 0.0;
    }
    return lit / 9.0;
}
`;
