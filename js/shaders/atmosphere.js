// Atmospheric Rendering Shaders:
// 1. SKY_CLOUDS_FRAG          - Rayleigh/Mie sky dome + 16-step 3D volumetric clouds with silver linings, sheet lightning & forked bolt
// 2. VOLUMETRIC_GODRAYS_FRAG  - Half-res shadow-mapped 3D volumetric crepuscular light shafts (god rays) & drifting valley mist!
// 3. VOLUMETRIC_UPSAMPLE_FRAG - Depth-aware bilateral upsample & energy-conserving composite onto full-res HDR scene

import { COMMON_GLSL } from './common.js';

export const SKY_CLOUDS_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;

uniform float uOvercast;
uniform float uRain;
uniform float uSnow;
uniform float uCloudCoverage;
uniform float uCloudDarkness;
uniform float uWindStrength;
uniform int uCloudSteps;

uniform vec3 uLightningPos;
uniform float uLightningFlash;
uniform float uLightningSeed;

${COMMON_GLSL}

float sampleCloudMacro(vec3 p, float coverage) {
    vec2 wind = vec2(uTime * (0.65 + uWindStrength * 1.4), uTime * (0.22 + uWindStrength * 0.45));
    vec3 q = p * 0.0046 + vec3(wind.x * 0.08, 0.0, wind.y * 0.08);
    float base = noise3(q) * 0.64 + noise3(q * 2.08 + vec3(11.3, 4.7, 8.1)) * 0.36;
    float hNorm = saturate((p.y - 95.0) / 145.0);
    float heightMask = smoothstep(0.0, 0.18, hNorm) * smoothstep(1.0, 0.40, hNorm);
    float thresh = mix(0.64, 0.24, coverage);
    return smoothstep(thresh, thresh + 0.28, base) * heightMask;
}

float sampleCloudDensity(vec3 p, float coverage) {
    vec2 wind = vec2(uTime * (0.65 + uWindStrength * 1.4), uTime * (0.22 + uWindStrength * 0.45));
    vec3 q = p * 0.0046 + vec3(wind.x * 0.08, 0.0, wind.y * 0.08);

    float base = fbm3(q);
    float detail = noise3(q * 3.15 + vec3(5.2, -2.1, 8.7));
    float shape = base - (1.0 - detail) * 0.22;

    float hNorm = saturate((p.y - 95.0) / 145.0);
    float heightMask = smoothstep(0.0, 0.18, hNorm) * smoothstep(1.0, 0.40, hNorm);

    float thresh = mix(0.65, 0.25, coverage);
    return smoothstep(thresh, thresh + 0.28, shape) * heightMask;
}

vec4 renderVolumetricClouds(vec3 ro, vec3 rd, float dither) {
    if (rd.y < 0.012) return vec4(0.0);

    float tStart = (95.0 - ro.y) / max(rd.y, 0.012);
    float tEnd   = (240.0 - ro.y) / max(rd.y, 0.012);
    if (tEnd <= 0.0 || tStart > 1650.0) return vec4(0.0);
    tStart = max(tStart, 0.0);
    tEnd = min(tEnd, 1850.0);

    int steps = uCloudSteps;
    float dt = (tEnd - tStart) / float(steps);
    float t = tStart + dt * dither;

    float cosTheta = dot(rd, uSunDir);
    float phase = mix(min(hgPhase(cosTheta, 0.66), 0.95), hgPhase(cosTheta, -0.22), 0.34);

    vec3 skyAmbTop = computeSkyRadiance(vec3(0.0, 0.9, 0.0), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyAmbBot = computeSkyRadiance(normalize(vec3(rd.x, 0.08, rd.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);

    float extinctionScale = mix(0.015, 0.028, saturate(uOvercast * 0.6 + uRain * 0.9));
    vec3 cloudAlbedo = mix(vec3(0.95, 0.94, 0.92), vec3(0.42, 0.47, 0.56), uCloudDarkness);

    vec3 accumLight = vec3(0.0);
    float transmittance = 1.0;

    for (int i = 0; i < 20; i++) {
        if (i >= steps) break;
        if (transmittance < 0.025) break;

        vec3 p = ro + rd * t;
        float dens = sampleCloudDensity(p, uCloudCoverage);

        if (dens > 0.002) {
            float lightOD = 0.0;
            vec3 lp = p + uSunDir * 24.0;
            lightOD += sampleCloudMacro(lp, uCloudCoverage) * 24.0 * extinctionScale;
            lp += uSunDir * 52.0;
            lightOD += sampleCloudMacro(lp, uCloudCoverage) * 52.0 * extinctionScale;

            float beer1 = exp(-lightOD);
            float beer2 = exp(-lightOD * 0.28) * 0.52;
            float powder = 1.0 - exp(-dens * dt * extinctionScale * 2.5);
            float sunScatter = max(beer1, beer2) * mix(0.54, 1.0, powder);

            float hNorm = saturate((p.y - 95.0) / 145.0);
            vec3 amb = mix(skyAmbBot * 0.42, skyAmbTop * 1.10, hNorm) * mix(1.0, 0.40, uCloudDarkness);
            vec3 stepLight = uSunColor * sunScatter * (0.36 + phase * 2.2) + amb;

            // Internal thundercloud sheet-lightning glow!
            if (uLightningFlash > 0.005) {
                vec3 cloudAnchor = vec3(uLightningPos.x * 2.8, 125.0, uLightningPos.z * 2.8);
                float dBolt = length(p - cloudAnchor);
                float sheetGlow = exp(-dBolt * 0.0042) * 5.8 * uLightningFlash;
                stepLight += vec3(0.65, 0.84, 1.45) * sheetGlow * (1.0 - hNorm * 0.40);
            }

            stepLight *= cloudAlbedo;

            float sigma = dens * extinctionScale;
            float stepTrans = exp(-sigma * dt);
            accumLight += transmittance * stepLight * (1.0 - stepTrans);
            transmittance *= stepTrans;
        }
        t += dt;
    }

    // Subtle high-altitude golden cirrus streaks above cumulus deck in clear/winter weather
    float cirrusMask = (1.0 - saturate(uOvercast * 0.8 + uRain * 0.95)) * smoothstep(0.05, 0.24, rd.y);
    if (cirrusMask > 0.02) {
        vec2 cUv = rd.xz / max(rd.y, 0.08) * 1.65 + vec2(uTime * 0.008, -uTime * 0.004);
        float streaks = fbm2(cUv * vec2(1.0, 2.8) + fbm2(cUv * 1.4));
        float cAlpha = smoothstep(0.56, 0.86, streaks) * 0.28 * cirrusMask * transmittance;
        vec3 cCol = uSunColor * (0.28 + phase * 0.65) + skyAmbTop * 0.45;
        accumLight += cCol * cAlpha;
        transmittance *= (1.0 - cAlpha);
    }

    float horizonFade = smoothstep(0.012, 0.12, rd.y);
    return vec4(accumLight * horizonFade, (1.0 - transmittance) * horizonFade);
}

// Jagged branching electric lightning bolt arcing from storm deck down to mountain peaks
vec3 renderLightningBolt(vec3 ro, vec3 rd) {
    if (uLightningFlash < 0.015) return vec3(0.0);

    vec3 toBolt = uLightningPos - ro;
    float boltDist = dot(toBolt, rd);
    if (boltDist <= 4.0) return vec3(0.0);

    vec3 closest = ro + rd * boltDist;
    float y = closest.y;
    if (y < 10.0 || y > 96.0) return vec3(0.0);

    float yNorm = (y - 10.0) / 86.0;
    float jX = (noise2(vec2(y * 0.24, uLightningSeed)) - 0.5) * 9.5
             + (noise2(vec2(y * 0.90, uLightningSeed + 7.3)) - 0.5) * 2.5;
    float jZ = (noise2(vec2(y * 0.24, uLightningSeed + 19.1)) - 0.5) * 6.0;

    vec3 boltCenter = vec3(uLightningPos.x + jX * sin(yNorm * PI), y, uLightningPos.z + jZ * sin(yNorm * PI));
    float dMain = length(closest.xz - boltCenter.xz);

    float branchMask = smoothstep(0.74, 0.60, yNorm) * smoothstep(0.14, 0.30, yNorm);
    float branchDir = (fract(uLightningSeed * 1.73) > 0.5) ? 1.0 : -1.0;
    float branchOff = (0.68 - yNorm) * 19.0 * branchDir;
    float bJit = (noise2(vec2(y * 0.55, uLightningSeed + 31.4)) - 0.5) * 2.6;
    float dBranch = length(closest.xz - (boltCenter.xz + vec2(branchOff + bJit, bJit * 0.6)));

    float coreMain = exp(-dMain * 3.2) * 18.0 + exp(-dMain * 0.42) * 2.4;
    float coreBranch = (exp(-dBranch * 3.8) * 8.5 + exp(-dBranch * 0.60) * 0.95) * branchMask;
    float vFade = smoothstep(10.0, 18.0, y) * smoothstep(96.0, 68.0, y);

    vec3 col = mix(vec3(0.58, 0.80, 1.45), vec3(1.25, 1.30, 1.55), saturate(coreMain * 0.14));
    return col * (coreMain + coreBranch) * vFade * uLightningFlash;
}

void main() {
    vec4 ndc = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec4 wp = uInvViewProj * ndc;
    vec3 rd = normalize(wp.xyz / wp.w - uCamPos);

    float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

    vec3 sky = computeSkyRadiance(rd, uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, true);
    vec4 clouds = renderVolumetricClouds(uCamPos, rd, dither);
    vec3 col = sky * (1.0 - clouds.a) + clouds.rgb;
    col += renderLightningBolt(uCamPos, rd);

    fragColor = vec4(clamp(col, vec3(0.0), vec3(60.0)), 1.0);
}
`;

// Half-Resolution Shadow-Mapped 3D Volumetric God Rays & Layered Valley Mist
// Carefully energy-calibrated so golden sunbeams stay crisp, translucent, and NEVER wash out mountains or lake!
export const VOLUMETRIC_GODRAYS_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uDepthTex;
uniform sampler2D uShadowMap;
uniform sampler2D uGIIndirectTex;

uniform mat4 uInvViewProj;
uniform mat4 uLightViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uVolSteps;

uniform float uOvercast;
uniform float uRain;
uniform float uSnow;
uniform float uFogDensity;
uniform float uGodRayStrength;
uniform float uGIBounce;
uniform vec3 uLightningPos;
uniform float uLightningFlash;

${COMMON_GLSL}

void main() {
    float rawDepth = texture(uDepthTex, vUv).r;
    vec4 clipPos = vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
    vec4 worldH = uInvViewProj * clipPos;
    vec3 worldEnd = worldH.xyz / worldH.w;

    vec3 rayVec = worldEnd - uCamPos;
    float sceneDist = length(rayVec);
    vec3 rd = rayVec / max(sceneDist, 1e-4);

    // Cap volumetric march across valley bowl so sky stays crystal clear & god rays focus over lake & peaks
    float marchDist = min(sceneDist, 118.0);
    int steps = uVolSteps;
    float dt = marchDist / float(steps);

    float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float t = dt * (0.2 + 0.8 * dither);

    // Clamped forward Mie phase prevents blinding whiteout when orbiting straight toward the low sun
    float cosTheta = dot(rd, uSunDir);
    float mieForward = min(hgPhase(cosTheta, 0.64), 0.72);
    float miePhase = mix(mieForward, hgPhase(cosTheta, 0.18), 0.35);

    vec3 mistAmbSky = computeSkyRadiance(normalize(vec3(rd.x, 0.22, rd.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 sunTint = mix(vec3(1.0, 0.92, 0.82), vec3(1.18, 0.72, 0.42), exp(-pow((uSunDir.y - 0.12) / 0.18, 2.0)));

    vec3 accumScatter = vec3(0.0);
    float transmittance = 1.0;

    bool sunActive = (uSunDir.y > -0.01 && dot(uSunColor, vec3(1.0)) > 0.01);

    for (int i = 0; i < 28; i++) {
        if (i >= steps) break;
        vec3 p = uCamPos + rd * t;

        // 1. Calibrated altitude-stratified valley mist + gentle atmospheric perspective
        float valleyLayer = exp(-max(p.y + 0.4, 0.0) * 0.16);
        float mistWisps = 0.56 + 0.44 * noise3(vec3(p.x * 0.044 + uTime * 0.038, p.y * 0.14, p.z * 0.044 - uTime * 0.022));

        // Keep optical depth crisp so distant peaks & clouds read with atmospheric depth rather than flat milk
        float baseHaze = 0.00055 + uFogDensity * 0.0024;
        float valleyMist = (0.0014 + uFogDensity * 0.0072 + uOvercast * 0.0048 + uRain * 0.0025) * valleyLayer * mistWisps;
        float sigma = baseHaze + valleyMist;

        // 2. Single-tap 2048x2048 hardware Shadow Map visibility test -> razor-sharp 3D crepuscular rays!
        float sunVis = 0.0;
        if (sunActive) {
            vec4 lClip = uLightViewProj * vec4(p, 1.0);
            vec3 lCoord = lClip.xyz / lClip.w * 0.5 + 0.5;
            if (lCoord.x > 0.005 && lCoord.x < 0.995 && lCoord.y > 0.005 && lCoord.y < 0.995 && lCoord.z > 0.001 && lCoord.z < 0.999) {
                float sDepth = texture(uShadowMap, lCoord.xy).r;
                sunVis = (lCoord.z - 0.0012 <= sDepth) ? 1.0 : 0.0;
            } else {
                sunVis = 1.0;
            }
        }

        // Translucent golden volumetric sun shafts slicing through valley mist
        vec3 sunShaft = uSunColor * sunTint * miePhase * sunVis * (0.42 + uGodRayStrength * 0.92);

        // Indirect valley GI softly coloring mist pockets in shadow
        vec2 gUv = worldToValleyUv(p.xz);
        float inValley = smoothstep(WORLD_HALF, WORLD_HALF - 10.0, max(abs(p.x), abs(p.z)));
        vec3 valleyGI = texture(uGIIndirectTex, clamp(gUv, 0.005, 0.995)).rgb * inValley * uGIBounce * 0.18;

        // Lightning atmospheric volumetric glow during storm flashes
        vec3 boltAir = vec3(0.0);
        if (uLightningFlash > 0.005) {
            float dB2 = dot(uLightningPos - p, uLightningPos - p);
            boltAir = vec3(0.55, 0.74, 1.32) * 380.0 * uLightningFlash / (dB2 + 240.0);
        }

        vec3 stepScatter = (sunShaft + mistAmbSky * 0.28 + valleyGI + boltAir) * sigma;
        float stepTrans = exp(-sigma * dt);
        accumScatter += transmittance * (stepScatter - stepScatter * stepTrans) / max(sigma, 1e-5);
        transmittance *= stepTrans;

        if (transmittance < 0.12) break;
        t += dt;
    }

    // Soft sky-preservation cap so sky/clouds never get bleached by foreground fog
    accumScatter = min(accumScatter, vec3(1.65));
    fragColor = vec4(max(accumScatter, vec3(0.0)), clamp(transmittance, 0.15, 1.0));
}
`;

// Depth-aware bilateral upsample of half-res volumetric god rays + mist onto full-res scene
export const VOLUMETRIC_UPSAMPLE_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform sampler2D uSceneDepthTex;
uniform sampler2D uVolTex;
uniform vec2 uVolTexelSize;

void main() {
    vec3 scene = texture(uSceneTex, vUv).rgb;
    float centerD = texture(uSceneDepthTex, vUv).r;

    // 5-tap depth-weighted bilateral filter eliminates half-res stairstepping along crisp mountain/pine edges
    const vec2 OFF[5] = vec2[5](
        vec2(0.0, 0.0),
        vec2(1.0, 0.0),
        vec2(-1.0, 0.0),
        vec2(0.0, 1.0),
        vec2(0.0, -1.0)
    );

    vec4 volSum = vec4(0.0);
    float wSum = 0.0;
    for (int i = 0; i < 5; i++) {
        vec2 suv = clamp(vUv + OFF[i] * uVolTexelSize, 0.002, 0.998);
        float sd = texture(uSceneDepthTex, suv).r;
        float depthDiff = abs(sd - centerD);
        float w = ((i == 0) ? 2.5 : 1.0) * exp(-depthDiff * 180.0);
        volSum += texture(uVolTex, suv) * w;
        wSum += w;
    }

    vec4 vol = volSum / max(wSum, 1e-4);
    vec3 outCol = scene * vol.a + vol.rgb;
    fragColor = vec4(clamp(outCol, vec3(0.0), vec3(60.0)), 1.0);
}
`;
