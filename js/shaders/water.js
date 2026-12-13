// Cinema-Grade Physically Based Alpine Lake Water Shader:
// - Mirror-crisp Planar Reflection FBO distorted by multi-octave capillary/wind waves & expanding concentric raindrop ripples
// - True Depth-Buffer Underwater Refraction showing submerged granite boulders & lakebed pebbles
// - Physical Beer-Lambert glacial turquoise/emerald absorption + animated Voronoi sunlight caustics
// - Schlick Fresnel, GGX sun & lightning specular sparkle, shoreline foam meniscus, and translucent Winter Dusk shelf-ice!

import { COMMON_GLSL } from './common.js';

export const WATER_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in float aBedHeight;

uniform mat4 uViewProj;
uniform mat4 uReflViewProj;
uniform mat4 uLightViewProj;

out vec3 vWorldPos;
out float vBedHeight;
out vec4 vClipPos;
out vec4 vReflClipPos;
out vec3 vShadowCoord;

void main() {
    vWorldPos = aPos;
    vBedHeight = aBedHeight;

    vec4 clip = uViewProj * vec4(aPos, 1.0);
    vClipPos = clip;
    vReflClipPos = uReflViewProj * vec4(aPos, 1.0);

    vec4 lightClip = uLightViewProj * vec4(aPos, 1.0);
    vShadowCoord = lightClip.xyz / lightClip.w * 0.5 + 0.5;

    gl_Position = clip;
}
`;

export const WATER_FRAG = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in float vBedHeight;
in vec4 vClipPos;
in vec4 vReflClipPos;
in vec3 vShadowCoord;

out vec4 fragColor;

uniform sampler2D uReflTex;
uniform sampler2D uOpaqueColorTex;
uniform sampler2D uOpaqueDepthTex;
uniform sampler2D uShadowMap;
uniform sampler2D uDetailTex;
uniform sampler2D uGIIndirectTex;

uniform vec3 uCamPos;
uniform float uNear;
uniform float uFar;
uniform float uTime;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uOvercast;
uniform float uRain;
uniform float uSnow;
uniform float uFogDensity;
uniform float uWindStrength;
uniform float uGIBounce;
uniform vec3 uLightningPos;
uniform float uLightningFlash;

${COMMON_GLSL}

float linearizeDepth(float d) {
    float z = d * 2.0 - 1.0;
    return (2.0 * uNear * uFar) / max(uFar + uNear - z * (uFar - uNear), 1e-4);
}

// Expanding concentric raindrop ripples across the lake surface during Rainstorm
vec2 computeRainRipples(vec2 p, float t, float rainAmount) {
    if (rainAmount < 0.02) return vec2(0.0);
    vec2 totalGrad = vec2(0.0);

    for (int layer = 0; layer < 2; layer++) {
        float scale = (layer == 0) ? 1.45 : 2.25;
        vec2 gp = p * scale + vec2(float(layer) * 19.3, float(layer) * 7.1);
        vec2 cell = floor(gp);
        vec2 frac = fract(gp);

        for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
                vec2 nb = cell + vec2(float(i), float(j));
                vec2 rnd = hash22(nb + float(layer) * 41.7);
                float period = 0.72 + rnd.x * 0.68;
                float age = fract(t / period + rnd.y);

                vec2 center = vec2(float(i), float(j)) + 0.16 + 0.68 * rnd;
                vec2 d = frac - center;
                float r = length(d);

                float maxR = 0.84 * age;
                float ring = r - maxR;
                float env = exp(-ring * ring * 92.0) * (1.0 - age) * (1.0 - age) * smoothstep(0.0, 0.06, age);
                float slope = -sin(ring * 34.0) * env;
                totalGrad += (d / max(r, 0.001)) * slope;
            }
        }
    }
    return totalGrad * 0.22 * rainAmount;
}

// Fast, crisp multi-layer capillary + wind wave normal sampled from our procedural detail texture
vec3 computeWaterNormal(vec2 p, float dist) {
    float t = uTime;
    float waveAmp = mix(0.032, 0.095, saturate(uWindStrength * 0.65 + uRain * 0.68));
    float distFade = 1.0 / (1.0 + dist * 0.028);

    vec2 n1 = texture(uDetailTex, p * 0.085 + vec2(t * 0.022, -t * 0.015)).rg * 2.0 - 1.0;
    vec2 n2 = texture(uDetailTex, p * 0.195 + vec2(-t * 0.034, t * 0.026)).rg * 2.0 - 1.0;
    vec2 n3 = texture(uDetailTex, p * 0.420 + vec2(t * 0.055, t * 0.042)).rg * 2.0 - 1.0;

    vec2 grad = (n1 * 0.50 + n2 * 0.34 + n3 * 0.16 * smoothstep(45.0, 5.0, dist)) * waveAmp * distFade;

    if (dist < 42.0 && uRain > 0.02) {
        grad += computeRainRipples(p, t, uRain) * smoothstep(42.0, 4.0, dist);
    }
    return normalize(vec3(-grad.x, 1.0, -grad.y));
}

void main() {
    vec2 screenUv = (vClipPos.xy / vClipPos.w) * 0.5 + 0.5;
    vec2 reflUv   = (vReflClipPos.xy / vReflClipPos.w) * 0.5 + 0.5;

    float waterLinDepth = linearizeDepth(gl_FragCoord.z);
    float rawSceneDepth = linearizeDepth(texture(uOpaqueDepthTex, screenUv).r);
    float rayDepth = max(0.0, rawSceneDepth - waterLinDepth);

    // Discard water cleanly where terrain rises above y = 0
    if (rayDepth <= 0.001) discard;

    vec3 V = normalize(uCamPos - vWorldPos);
    float dist = length(uCamPos - vWorldPos);
    vec3 N = computeWaterNormal(vWorldPos.xz, dist);

    // 1. Snell Refracted Underwater Scene (boulders, gravel & lakebed visible beneath surface!)
    float refrScale = clamp(rayDepth * 0.018, 0.003, 0.038) * (1.0 / (1.0 + dist * 0.03));
    vec2 refrUv = clamp(screenUv + N.xz * refrScale, 0.002, 0.998);
    float refrSceneDepth = linearizeDepth(texture(uOpaqueDepthTex, refrUv).r);
    // Avoid pulling above-water foreground shoreline pixels into underwater refraction
    if (refrSceneDepth < waterLinDepth) {
        refrUv = screenUv;
        refrSceneDepth = rawSceneDepth;
    }
    float trueDepth = max(0.01, refrSceneDepth - waterLinDepth);
    float vertDepth = max(0.01, -vBedHeight);

    vec3 underCol = texture(uOpaqueColorTex, refrUv).rgb;

    // Soft shadow on water surface
    float sunVis = (uSunDir.y > 0.005) ? sampleShadowPCF(uShadowMap, vShadowCoord, 0.0012, gl_FragCoord.xy) : 0.0;

    // Physical Beer-Lambert glacial turquoise-emerald mineral absorption
    vec3 absorption = exp(-trueDepth * vec3(0.46, 0.15, 0.11));
    vec3 deepWaterCol = mix(
        vec3(0.014, 0.088, 0.118),
        vec3(0.022, 0.040, 0.062),
        saturate(uOvercast * 0.55 + uRain * 0.85)
    );
    vec2 gUv = worldToValleyUv(vWorldPos.xz);
    vec3 lakeGI = texture(uGIIndirectTex, clamp(gUv, 0.005, 0.995)).rgb * uGIBounce;
    deepWaterCol *= (0.38 + dot(uSunColor, vec3(0.22)) * sunVis + dot(lakeGI, vec3(0.28)) + uLightningFlash * 1.4);

    // Add shimmering refracted caustics visible in clear turquoise shallows
    float caust = computeCaustics(vWorldPos.xz + N.xz * 0.35, uTime) * exp(-trueDepth * 0.42) * sunVis;
    underCol += uSunColor * caust * 0.38 * absorption;

    vec3 refracted = mix(deepWaterCol, underCol, absorption);

    // 2. Crisp Perspective-Accurate Planar Reflection distorted by wave normals & rain ripples
    vec2 distReflUv = clamp(reflUv + N.xz * vec2(0.055, 0.095), 0.003, 0.997);
    vec3 reflected = texture(uReflTex, distReflUv).rgb;

    // Physical Schlick Fresnel (F0 = 0.02 for pure alpine water)
    float cosV = max(dot(N, V), 0.0);
    float fresnel = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
    // Smooth shoreline water edge feather so water meets pebbles seamlessly
    float edgeFade = smoothstep(0.0, 0.18, trueDepth);

    // 3. Crisp GGX Solar & Storm Lightning Specular Glints across capillary ripples
    vec3 H = normalize(uSunDir + V);
    float waterRough = mix(0.032, 0.115, saturate(uRain * 0.78 + uWindStrength * 0.35));
    float sunSpec = ggxDistribution(max(dot(N, H), 0.0), waterRough) * fresnel * sunVis * 0.42;
    vec3 sunGlint = uSunColor * min(sunSpec, 18.0);

    vec3 boltGlint = vec3(0.0);
    if (uLightningFlash > 0.008) {
        vec3 Lb = normalize(uLightningPos - vWorldPos);
        vec3 Hb = normalize(Lb + V);
        float bSpec = ggxDistribution(max(dot(N, Hb), 0.0), 0.13) * fresnel;
        boltGlint = vec3(0.70, 0.88, 1.45) * min(bSpec * 4.0, 14.0) * uLightningFlash;
    }

    vec3 color = mix(refracted, reflected, saturate(fresnel * 0.96 + 0.04)) + sunGlint + boltGlint;

    // 4. Delicate shoreline wave meniscus & froth where water laps pebbles
    float foamNoise = noise2(vWorldPos.xz * 2.8 + vec2(uTime * 0.25, -uTime * 0.18));
    float foam = smoothstep(0.28, 0.02, vertDepth) * smoothstep(0.36, 0.74, foamNoise) * (0.35 + uWindStrength * 0.50);
    vec3 foamCol = (uSunColor * sunVis * 0.38 + lakeGI * 0.45 + vec3(0.28, 0.34, 0.40)) * 0.72;
    color = mix(color, foamCol, saturate(foam * 0.55));

    // 5. Winter Dusk Crystalline Frosted Shelf-Ice rim hugging shallow coves & the rocky islet!
    if (uSnow > 0.12 && vertDepth < 1.15) {
        float icePattern = fbm2(vWorldPos.xz * 0.65 + vec2(3.1, 8.7));
        float iceMask = smoothstep(0.95 * uSnow, 0.12, vertDepth + (icePattern - 0.5) * 0.52) * smoothstep(0.12, 0.65, uSnow);
        vec4 iceDetail = texture(uDetailTex, vWorldPos.xz * 0.85);
        vec3 iceBase = vec3(0.72, 0.80, 0.90) * (uSunColor * sunVis * 0.28 + lakeGI * 0.45 + vec3(0.16, 0.24, 0.38));
        vec3 iceLit = mix(iceBase, reflected * 0.88 + vec3(0.12, 0.18, 0.28), 0.36 + 0.22 * iceDetail.b);
        color = mix(color, iceLit, iceMask * 0.88);
    }

    // Soft feather blend right at 0-depth shoreline contact
    color = mix(underCol, color, edgeFade);

    fragColor = vec4(clamp(color, vec3(0.0), vec3(60.0)), 1.0);
}
`;
