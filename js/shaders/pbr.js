// Custom GLSL 300 es Physically Based Rendering + Real-Time Multi-Bounce GI Shaders
// Covers: Sculpted Alpine Terrain, Instanced 3D Multi-Tiered Conifers, Instanced Angular Granite Boulders,
// Instanced Swaying Meadow Grass & Reeds, and 2048x2048 Hardware Shadow Depth Passes.

import { COMMON_GLSL } from './common.js';

// Shared PBR + Multi-Bounce GI + Atmospheric Fog lighting function used across all 3D geometry
const SHARED_SHADING_GLSL = `
uniform sampler2D uDetailTex;
uniform sampler2D uShadowMap;
uniform sampler2D uGIProps;
uniform sampler2D uGIIndirectTex;

uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;

uniform float uOvercast;
uniform float uRain;
uniform float uSnow;
uniform float uWetness;
uniform float uFogDensity;
uniform float uGIBounce;
uniform float uClipSign; // 0 = normal, +1 = clip below y=uClipHeight (for planar lake reflection)

uniform vec3 uLightningPos;
uniform float uLightningFlash;

// Triplanar detail sample from procedural 512x512 granite fracture/strata texture
vec4 sampleTriplanarDetail(vec3 wp, vec3 N, float scale) {
    vec3 w = pow(abs(N), vec3(4.0));
    w /= max(w.x + w.y + w.z, 1e-4);
    vec4 sx = texture(uDetailTex, wp.zy * scale);
    vec4 sy = texture(uDetailTex, wp.xz * scale);
    vec4 sz = texture(uDetailTex, wp.xy * scale);
    return sx * w.x + sy * w.y + sz * w.z;
}

// Perturb geometric normal with triplanar detail normal slopes
vec3 applyTriplanarBump(vec3 wp, vec3 N, float scale, float strength) {
    vec3 w = pow(abs(N), vec3(4.0));
    w /= max(w.x + w.y + w.z, 1e-4);

    vec2 tx = texture(uDetailTex, wp.zy * scale).rg * 2.0 - 1.0;
    vec2 ty = texture(uDetailTex, wp.xz * scale).rg * 2.0 - 1.0;
    vec2 tz = texture(uDetailTex, wp.xy * scale).rg * 2.0 - 1.0;

    vec3 bumpX = vec3(0.0, tx.y, tx.x);
    vec3 bumpY = vec3(ty.x, 0.0, ty.y);
    vec3 bumpZ = vec3(tz.x, tz.y, 0.0);

    vec3 perturb = bumpX * w.x + bumpY * w.y + bumpZ * w.z;
    return normalize(N + perturb * strength);
}

// Unified PBR + Soft Shadow + Real-Time Multi-Bounce GI + Underwater Caustics + Aerial Haze
vec3 evaluatePBRWithGI(
    vec3 wp,
    vec3 N,
    vec3 shadowCoord,
    vec3 albedo,
    float rough,
    float F0,
    float localAO,
    float wet,
    float snowMask,
    float sssMask,
    vec3 sssTint
) {
    vec3 V = normalize(uCamPos - wp);
    float dist = length(uCamPos - wp);
    float ndv = max(dot(N, V), 0.001);
    float ndl = max(dot(N, uSunDir), 0.0);

    // 1. Hardware 2048x2048 PCF Soft Shadow
    float sunVis = 0.0;
    if (uSunDir.y > 0.004 && dot(uSunColor, vec3(1.0)) > 0.004) {
        float slopeBias = max(0.00055, 0.0024 * (1.0 - ndl));
        sunVis = sampleShadowPCF(uShadowMap, shadowCoord, slopeBias, gl_FragCoord.xy);
        // Subtle moving cloud-shadow dappling across the valley
        float cloudDapple = noise2(wp.xz * 0.018 + vec2(uTime * 0.035, uTime * 0.015));
        float dappleMod = mix(1.0, smoothstep(0.28, 0.72, cloudDapple), saturate(uOvercast * 0.35 + (1.0 - uOvercast) * 0.25));
        sunVis *= mix(0.65, 1.0, dappleMod);
    }

    // Cook-Torrance GGX direct sun BRDF
    vec3 H = normalize(uSunDir + V);
    float ndh = max(dot(N, H), 0.0);
    float vdh = max(dot(V, H), 0.0);

    vec3 F = vec3(F0) + (1.0 - vec3(F0)) * pow(1.0 - vdh, 5.0);
    float D = ggxDistribution(ndh, rough);
    float G = smithGeometry(ndv, max(ndl, 0.001), rough);
    vec3 specBRDF = (D * G * F) / max(4.0 * ndv * ndl, 0.001);
    vec3 kD = vec3(1.0) - F;

    vec3 directSun = (kD * albedo * INV_PI + specBRDF) * uSunColor * ndl * sunVis;

    // Underwater refracted sunlight caustics on submerged rocks & shallow lakebed!
    if (wp.y < 0.02 && sunVis > 0.02) {
        float subDepth = max(0.0, -wp.y);
        float caust = computeCaustics(wp.xz, uTime) * exp(-subDepth * 0.45) * smoothstep(0.02, -0.10, wp.y);
        directSun += albedo * uSunColor * caust * 0.85 * sunVis * max(N.y, 0.15);
    }

    // Delicate foreground snow crystal micro-sparkles in sunlight (clamped close to camera)
    if (snowMask > 0.30 && dist < 24.0 && sunVis > 0.15) {
        vec3 sparkCell = floor(wp * 13.0);
        vec3 sparkN = normalize(vec3(
            hash13(sparkCell) - 0.5,
            0.55 + hash13(sparkCell + 7.1) * 0.6,
            hash13(sparkCell + 13.7) - 0.5
        ));
        float glint = pow(max(dot(sparkN, H), 0.0), 190.0);
        directSun += uSunColor * glint * 1.65 * snowMask * sunVis * smoothstep(24.0, 4.0, dist);
    }

    // Backlit Subsurface Scattering (pine foliage translucency, meadow grass glow, snow wrap)
    vec3 sss = vec3(0.0);
    if (sssMask > 0.01 && sunVis > 0.01) {
        float backLit = pow(saturate(dot(V, -uSunDir + N * 0.35)), 3.0);
        float wrap = saturate((dot(N, uSunDir) + 0.45) / 1.45);
        sss += sssTint * uSunColor * (backLit * 0.95 + wrap * 0.20) * sssMask * sunVis;
    }
    if (snowMask > 0.15) {
        float snowWrap = max(0.0, saturate((dot(N, uSunDir) + 0.40) / 1.40) - ndl);
        sss += vec3(0.30, 0.50, 0.78) * uSunColor * snowWrap * 0.24 * snowMask * sunVis;
    }

    // 2. Horizon-Weighted Sky Dome Hemisphere GI
    vec2 gUv = worldToValleyUv(wp.xz);
    float inAtlas = smoothstep(WORLD_HALF, WORLD_HALF - 8.0, max(abs(wp.x), abs(wp.z)));
    float skyVis = mix(0.78, texture(uGIProps, clamp(gUv, 0.004, 0.996)).b, inAtlas);
    float ao = saturate(skyVis * localAO);

    vec3 skyNormalDir = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.52));
    vec3 skyDiff = computeSkyRadiance(skyNormalDir, uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyZen  = computeSkyRadiance(vec3(0.0, 0.95, 0.0), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyGI = mix(skyZen, skyDiff, 0.65) * albedo * (0.40 + 0.60 * saturate(N.y * 0.5 + 0.5)) * ao;

    // Sky environment specular reflection (makes rain-soaked granite boulders & cliff walls glisten!)
    vec3 R = reflect(-V, N);
    vec3 skySpec = computeSkyRadiance(normalize(vec3(R.x, max(R.y, 0.05), R.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 Fenv = vec3(F0) + (max(vec3(1.0 - rough), vec3(F0)) - vec3(F0)) * pow(1.0 - ndv, 5.0);
    vec3 envSpec = skySpec * Fenv * (1.0 - rough * 0.76) * ao * (0.65 + wet * 1.55);

    // 3. REAL-TIME MULTI-BOUNCE RADIOSITY GLOBAL ILLUMINATION!
    vec3 indirectIrr = texture(uGIIndirectTex, clamp(gUv, 0.005, 0.995)).rgb;
    vec3 distantFallback = (uSunColor * 0.16 + skyZen * 0.36) * mix(vec3(0.55, 0.43, 0.30), vec3(0.60, 0.72, 0.90), snowMask);
    indirectIrr = mix(distantFallback, indirectIrr, inAtlas);

    // Upward-bouncing shoreline water shimmer onto underside of overhanging rocks & pine boughs!
    float nearWater = smoothstep(5.5, 0.0, max(wp.y, 0.0)) * smoothstep(28.0, 8.0, length(wp.xz));
    vec3 waterUpBounce = vec3(0.14, 0.36, 0.42) * (dot(uSunColor, vec3(0.28)) + 0.25) * nearWater * saturate(-N.y * 0.5 + 0.55);

    // Directional bounce emphasis: cliff walls and shadowed undersides visibly glow with cross-valley bounce
    float dirBoost = mix(0.78, 1.32, 1.0 - abs(N.y) * 0.45);
    vec3 multiBounceGI = (indirectIrr * dirBoost + waterUpBounce) * albedo * INV_PI * uGIBounce * (0.52 + 0.48 * localAO);
    multiBounceGI *= mix(1.0, 1.28, snowMask);

    // 4. Direct Dynamic Storm Lightning Illumination
    vec3 lightningDirect = vec3(0.0);
    if (uLightningFlash > 0.005) {
        vec3 toBolt = uLightningPos - wp;
        float dist2 = dot(toBolt, toBolt);
        vec3 Lbolt = normalize(toBolt);
        float bNdl = max(dot(N, Lbolt), 0.0);
        vec3 Hb = normalize(Lbolt + V);
        float bSpec = ggxDistribution(max(dot(N, Hb), 0.0), rough) * (0.04 + wet * 0.50);
        vec3 boltRad = vec3(0.72, 0.88, 1.42) * 3400.0 * uLightningFlash / (dist2 + 115.0);
        lightningDirect = (albedo * INV_PI * (bNdl * 0.88 + 0.12) + vec3(bSpec) * bNdl * 0.25) * boltRad;
    }

    // Deep twilight moonlight floor
    vec3 moonFill = vec3(0.010, 0.018, 0.036) * albedo * ao;

    vec3 col = directSun + sss + skyGI + envSpec + multiBounceGI + lightningDirect + moonFill;

    // 5. Distant Rayleigh/Mie Aerial Perspective (especially visible in reflection pass & far peaks >90m)
    float aerialStart = (uClipSign > 0.5) ? 0.0038 : 0.0014;
    float farFog = 1.0 - exp(-dist * (aerialStart + uFogDensity * ((uClipSign > 0.5) ? 0.010 : 0.0028)));
    vec3 viewDir = normalize(wp - uCamPos);
    vec3 hazeCol = computeSkyRadiance(normalize(vec3(viewDir.x, max(viewDir.y, 0.07), viewDir.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    col = mix(col, hazeCol, saturate(farFog * 0.88));

    return clamp(col, vec3(0.0), vec3(60.0));
}
`;

// =============================================================================
// 1. SCULPTED ALPINE VALLEY TERRAIN SHADER
// =============================================================================
export const TERRAIN_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aMasks; // rock, meadow, creviceAO, height

uniform mat4 uViewProj;
uniform mat4 uLightViewProj;

out vec3 vWorldPos;
out vec3 vNormal;
out vec4 vMasks;
out vec3 vShadowCoord;

void main() {
    vWorldPos = aPos;
    vNormal = aNormal;
    vMasks = aMasks;

    vec4 lightClip = uLightViewProj * vec4(aPos, 1.0);
    vShadowCoord = lightClip.xyz / lightClip.w * 0.5 + 0.5;

    gl_Position = uViewProj * vec4(aPos, 1.0);
}
`;

export const TERRAIN_FRAG = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec4 vMasks;
in vec3 vShadowCoord;

out vec4 fragColor;

${COMMON_GLSL}
${SHARED_SHADING_GLSL}

void main() {
    if (uClipSign > 0.5 && vWorldPos.y < -0.05) discard;

    vec3 geomN = normalize(vNormal);
    float rockMask = vMasks.x;
    float meadowMask = vMasks.y;
    float creviceAO = vMasks.z;

    // Domain-warped triplanar sample eliminates repetitive tile grids on broad granite mountain walls
    vec3 triW = pow(abs(geomN), vec3(4.0));
    triW /= max(triW.x + triW.y + triW.z, 1e-4);
    float macroWarp = (noise2(vWorldPos.xz * 0.055) - 0.5) * 4.5;
    vec3 wpWarp = vWorldPos + vec3(macroWarp, macroWarp * 0.45, -macroWarp * 0.8);
    vec4 sx = texture(uDetailTex, wpWarp.zy * 0.11);
    vec4 sy = texture(uDetailTex, wpWarp.xz * 0.11);
    vec4 sz = texture(uDetailTex, wpWarp.xy * 0.11);
    vec4 detail = sx * triW.x + sy * triW.y + sz * triW.z;

    float snowMask = evaluateSnowMask(vWorldPos.y, geomN, 0.0, uSnow, vWorldPos.xz);

    // Stronger geological rock bump on exposed cliffs, softer silky bump on snowfields
    float bumpStrength = mix(0.42, 0.12, snowMask) * mix(0.45, 1.05, rockMask);
    vec2 tx = sx.rg * 2.0 - 1.0;
    vec2 ty = sy.rg * 2.0 - 1.0;
    vec2 tz = sz.rg * 2.0 - 1.0;
    vec3 perturb = vec3(0.0, tx.y, tx.x) * triW.x + vec3(ty.x, 0.0, ty.y) * triW.y + vec3(tz.x, tz.y, 0.0) * triW.z;
    vec3 N = normalize(geomN + perturb * bumpStrength);

    vec3 albedo = evaluateTerrainAlbedo(vWorldPos.y, N, rockMask, meadowMask, 0.0, uWetness, uSnow, vWorldPos.xz);
    float cavityMod = mix(0.76, 1.14, detail.b * 0.65 + detail.a * 0.35);
    albedo *= mix(cavityMod, 1.0, snowMask * 0.72);

    // Wet rain runoff streaks glistening down steep cliffs!
    float shoreWet = smoothstep(0.62, -0.05, vWorldPos.y) * (1.0 - snowMask * 0.85);
    float runoff = smoothstep(0.42, 0.78, noise2(vec2(vWorldPos.x * 0.85, vWorldPos.z * 0.85))) * (1.0 - geomN.y);
    float wet = saturate(max(uWetness * (0.78 + runoff * 0.42) * (1.0 - snowMask * 0.90), shoreWet));

    float rough = mix(0.86, 0.60, rockMask);
    rough = mix(rough, 0.40, snowMask);
    rough = mix(rough, 0.12, wet);
    float F0 = mix(0.032, 0.072, wet);

    vec3 col = evaluatePBRWithGI(
        vWorldPos, N, vShadowCoord,
        albedo, rough, F0,
        creviceAO * mix(0.78, 1.0, detail.b),
        wet, snowMask, 0.0, vec3(0.0)
    );

    fragColor = vec4(col, 1.0);
}
`;

// =============================================================================
// 2. INSTANCED 3D MULTI-TIERED ALPINE CONIFER / SPRUCE SHADER
// =============================================================================
export const TREE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aMeta;      // isFoliage, heightNorm, tipMask, ao
layout(location = 3) in vec4 aInstPosSc; // x, y, z, scale
layout(location = 4) in vec4 aInstRot;   // yaw, leanX, leanZ, seed

uniform mat4 uViewProj;
uniform mat4 uLightViewProj;
uniform float uTime;
uniform float uWindStrength;

out vec3 vWorldPos;
out vec3 vNormal;
out vec4 vMeta;
out float vSeed;
out vec3 vShadowCoord;

void main() {
    float yaw = aInstRot.x;
    float c = cos(yaw);
    float s = sin(yaw);

    vec3 p = aPos;
    vec3 n = aNormal;

    // Rotate tree around Y
    vec3 rp = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
    vec3 rn = vec3(n.x * c - n.z * s, n.y, n.x * s + n.z * c);

    // Subtle organic trunk lean
    rp.x += rp.y * aInstRot.y;
    rp.z += rp.y * aInstRot.z;

    // Responsive alpine wind sway (stronger near treetop & outer bough tips!)
    float phase = uTime * (1.25 + uWindStrength * 2.1) + aInstPosSc.x * 0.28 + aInstPosSc.z * 0.22 + aInstRot.w * 6.28;
    float swayAmp = (0.015 + uWindStrength * 0.055) * aMeta.y * aMeta.y * (0.65 + 0.35 * aMeta.z);
    rp.x += sin(phase) * swayAmp + sin(phase * 2.3) * swayAmp * 0.25;
    rp.z += cos(phase * 0.87) * swayAmp * 0.72;

    vec3 worldPos = aInstPosSc.xyz + rp * aInstPosSc.w;
    vWorldPos = worldPos;
    vNormal = normalize(rn);
    vMeta = aMeta;
    vSeed = aInstRot.w;

    vec4 lightClip = uLightViewProj * vec4(worldPos, 1.0);
    vShadowCoord = lightClip.xyz / lightClip.w * 0.5 + 0.5;

    gl_Position = uViewProj * vec4(worldPos, 1.0);
}
`;

export const TREE_FRAG = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec4 vMeta;
in float vSeed;
in vec3 vShadowCoord;

out vec4 fragColor;

${COMMON_GLSL}
${SHARED_SHADING_GLSL}

void main() {
    if (uClipSign > 0.5 && vWorldPos.y < -0.05) discard;

    bool isFoliage = vMeta.x > 0.5;
    float hNorm = vMeta.y;
    float tipMask = vMeta.z;
    float vertAO = vMeta.w;

    vec3 N = normalize(vNormal);
    vec4 detail = sampleTriplanarDetail(vWorldPos, N, 1.35);

    vec3 albedo;
    float rough;
    float snowMask = 0.0;
    float sssMask = 0.0;
    vec3 sssTint = vec3(0.14, 0.24, 0.06);

    if (isFoliage) {
        // Authentic boreal alpine spruce needles: deep pine interior -> rich dark emerald & blue-spruce boughs
        vec3 deepPine = vec3(0.014, 0.036, 0.022);
        vec3 warmSpruce = vec3(0.042, 0.092, 0.044);
        vec3 blueSpruce = vec3(0.026, 0.066, 0.054);
        vec3 baseFol = mix(warmSpruce, blueSpruce, vSeed * 0.65);
        albedo = mix(deepPine, baseFol, 0.30 + 0.70 * tipMask * (0.50 + 0.50 * hNorm));
        albedo *= mix(0.75, 1.18, detail.a);

        // Organic needle micro-normal perturbation
        N = applyTriplanarBump(vWorldPos, N, 1.65, 0.38);

        // 3D directional winter snow caps resting on upward-facing pine bough tiers!
        float boughSnow = smoothstep(0.24, 0.72, N.y + (detail.b - 0.45) * 0.28)
                        * smoothstep(0.18, 0.85, tipMask + hNorm * 0.35)
                        * uSnow;
        // High-altitude frost dusting
        float highFrost = smoothstep(8.5, 13.0, vWorldPos.y) * smoothstep(0.45, 0.82, N.y) * 0.55;
        snowMask = saturate(max(boughSnow, highFrost));

        albedo = mix(albedo, vec3(0.84, 0.88, 0.94), snowMask);
        rough = mix(0.84, 0.46, snowMask);
        sssMask = (1.0 - snowMask * 0.75) * (0.30 + 0.70 * tipMask);
    } else {
        // Rugged furrowed spruce bark
        vec3 barkDark = vec3(0.095, 0.068, 0.050);
        vec3 barkWarm = vec3(0.185, 0.132, 0.095);
        albedo = mix(barkDark, barkWarm, detail.b * 0.75 + vSeed * 0.25);
        N = applyTriplanarBump(vWorldPos, N, 1.4, 0.52);
        rough = 0.88;
    }

    float wet = uWetness * (1.0 - snowMask * 0.9);
    albedo *= mix(1.0, 0.58, wet);
    rough = mix(rough, 0.22, wet);
    float F0 = mix(0.028, 0.058, wet);

    vec3 col = evaluatePBRWithGI(
        vWorldPos, N, vShadowCoord,
        albedo, rough, F0,
        vertAO * mix(0.80, 1.0, detail.b),
        wet, snowMask, sssMask, sssTint
    );

    fragColor = vec4(col, 1.0);
}
`;

// =============================================================================
// 3. INSTANCED SCULPTED ANGULAR GRANITE BOULDER SHADER
// =============================================================================
export const BOULDER_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aMeta;      // cavityAO, strataCoord
layout(location = 3) in vec4 aInstPosSx; // x, y, z, scaleX
layout(location = 4) in vec4 aInstSySzY; // scaleY, scaleZ, yaw, seed

uniform mat4 uViewProj;
uniform mat4 uLightViewProj;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vMeta;
out float vSeed;
out vec3 vShadowCoord;

void main() {
    float yaw = aInstSySzY.z;
    float c = cos(yaw);
    float s = sin(yaw);

    vec3 sp = vec3(aPos.x * aInstPosSx.w, aPos.y * aInstSySzY.x, aPos.z * aInstSySzY.y);
    vec3 rp = vec3(sp.x * c - sp.z * s, sp.y, sp.x * s + sp.z * c);

    // Inverse-scale normal cleanly for non-uniform rock proportions
    vec3 sn = normalize(vec3(aNormal.x / aInstPosSx.w, aNormal.y / aInstSySzY.x, aNormal.z / aInstSySzY.y));
    vec3 rn = normalize(vec3(sn.x * c - sn.z * s, sn.y, sn.x * s + sn.z * c));

    vec3 worldPos = aInstPosSx.xyz + rp;
    vWorldPos = worldPos;
    vNormal = rn;
    vMeta = aMeta;
    vSeed = aInstSySzY.w;

    vec4 lightClip = uLightViewProj * vec4(worldPos, 1.0);
    vShadowCoord = lightClip.xyz / lightClip.w * 0.5 + 0.5;

    gl_Position = uViewProj * vec4(worldPos, 1.0);
}
`;

export const BOULDER_FRAG = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vMeta;
in float vSeed;
in vec3 vShadowCoord;

out vec4 fragColor;

${COMMON_GLSL}
${SHARED_SHADING_GLSL}

void main() {
    if (uClipSign > 0.5 && vWorldPos.y < -0.05) discard;

    vec3 geomN = normalize(vNormal);
    vec4 detail = sampleTriplanarDetail(vWorldPos, geomN, 0.55);
    vec3 N = applyTriplanarBump(vWorldPos, geomN, 0.62, 0.55);

    // Rich granite variations: cool alpine slate, warm sunlit feldspar, mossy tops & lichen
    vec3 darkSlate = vec3(0.15, 0.155, 0.165);
    vec3 warmGranite = vec3(0.37, 0.32, 0.26);
    vec3 paleQuartz = vec3(0.47, 0.43, 0.37);
    vec3 albedo = mix(darkSlate, warmGranite, detail.b * 0.65 + vSeed * 0.35);
    albedo = mix(albedo, paleQuartz, smoothstep(0.62, 0.92, detail.a) * 0.35);

    // Velvet alpine moss clinging to damp upward ledges above the waterline
    float mossMask = smoothstep(0.55, 0.85, N.y)
                   * smoothstep(0.25, 0.95, vWorldPos.y)
                   * smoothstep(7.5, 2.5, vWorldPos.y)
                   * smoothstep(0.32, 0.72, noise2(vWorldPos.xz * 0.75 + vSeed * 11.0));
    albedo = mix(albedo, vec3(0.11, 0.19, 0.085), mossMask * 0.78);

    // Crisp winter snow caps settling on upward-facing boulder slabs!
    float snowMask = smoothstep(0.36, 0.76, N.y + (detail.b - 0.5) * 0.22)
                   * smoothstep(-0.02, 0.35, vWorldPos.y)
                   * uSnow;
    albedo = mix(albedo, vec3(0.84, 0.88, 0.94), snowMask);

    // Dramatic dark wet waterline band near lake surface + glistening rain wetness
    float shoreWet = smoothstep(0.58, -0.05, vWorldPos.y) * (1.0 - snowMask * 0.85);
    float wet = saturate(max(uWetness * (1.0 - snowMask * 0.92), shoreWet));
    albedo *= mix(1.0, 0.46, wet);

    float rough = mix(0.68, 0.42, snowMask);
    rough = mix(rough, 0.11, wet);
    float F0 = mix(0.04, 0.075, wet);

    vec3 col = evaluatePBRWithGI(
        vWorldPos, N, vShadowCoord,
        albedo, rough, F0,
        vMeta.x * mix(0.75, 1.0, detail.b),
        wet, snowMask, 0.0, vec3(0.0)
    );

    fragColor = vec4(col, 1.0);
}
`;

// =============================================================================
// 4. INSTANCED SWAYING MEADOW GRASS & SHORELINE REEDS SHADER
// =============================================================================
export const FOLIAGE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aMeta;      // bladeHeightNorm, bladeSide
layout(location = 3) in vec4 aInstPosSc; // x, y, z, scale
layout(location = 4) in vec4 aInstMeta;  // yaw, phase, isReed, seed

uniform mat4 uViewProj;
uniform mat4 uLightViewProj;
uniform float uTime;
uniform float uWindStrength;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vMeta;
out vec2 vInstExtra; // isReed, seed
out vec3 vShadowCoord;

void main() {
    float yaw = aInstMeta.x;
    float c = cos(yaw);
    float s = sin(yaw);

    vec3 rp = vec3(aPos.x * c - aPos.z * s, aPos.y, aPos.x * s + aPos.z * c);
    vec3 rn = vec3(aNormal.x * c - aNormal.z * s, aNormal.y, aNormal.x * s + aNormal.z * c);

    // Flowing wind gust waves across alpine meadows & shoreline reeds
    float gust = sin(uTime * (2.2 + uWindStrength * 2.8) + aInstPosSc.x * 0.42 + aInstPosSc.z * 0.35 + aInstMeta.y);
    float bend = aMeta.x * aMeta.x * (0.06 + uWindStrength * 0.22);
    rp.x += gust * bend;
    rp.z += cos(uTime * 1.6 + aInstMeta.y) * bend * 0.5;

    vec3 worldPos = aInstPosSc.xyz + rp * aInstPosSc.w;
    vWorldPos = worldPos;
    vNormal = normalize(rn);
    vMeta = aMeta;
    vInstExtra = aInstMeta.zw;

    vec4 lightClip = uLightViewProj * vec4(worldPos, 1.0);
    vShadowCoord = lightClip.xyz / lightClip.w * 0.5 + 0.5;

    gl_Position = uViewProj * vec4(worldPos, 1.0);
}
`;

export const FOLIAGE_FRAG = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vMeta;
in vec2 vInstExtra;
in vec3 vShadowCoord;

out vec4 fragColor;

${COMMON_GLSL}
${SHARED_SHADING_GLSL}

void main() {
    if (uClipSign > 0.5 && vWorldPos.y < -0.02) discard;

    float h = vMeta.x;
    float isReed = vInstExtra.x;
    float seed = vInstExtra.y;

    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;
    // Bias grass normal gently upward so blades catch cohesive meadow GI without harsh polygon seams
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.55));

    vec3 rootCol = vec3(0.028, 0.052, 0.022);
    vec3 tipGrass = mix(vec3(0.095, 0.16, 0.055), vec3(0.20, 0.17, 0.068), seed * 0.7);
    vec3 tipReed = mix(vec3(0.14, 0.15, 0.075), vec3(0.24, 0.19, 0.095), seed);
    vec3 albedo = mix(rootCol, mix(tipGrass, tipReed, isReed), smoothstep(0.0, 0.88, h));

    // Delicate winter hoarfrost coating blade tips in Winter Dusk
    float frost = uSnow * smoothstep(0.32, 0.96, h * 0.85 + seed * 0.25);
    albedo = mix(albedo, vec3(0.76, 0.82, 0.90), frost * 0.76);

    float wet = uWetness * (1.0 - frost * 0.85);
    albedo *= mix(1.0, 0.56, wet);

    vec3 col = evaluatePBRWithGI(
        vWorldPos, N, vShadowCoord,
        albedo, mix(0.78, 0.26, wet), 0.028,
        mix(0.45, 0.92, h),
        wet, frost * 0.55,
        0.55 * (1.0 - frost * 0.5) * h,
        mix(vec3(0.20, 0.28, 0.08), vec3(0.30, 0.24, 0.09), isReed)
    );

    fragColor = vec4(col, 1.0);
}
`;

// =============================================================================
// 5. FAST HARDWARE DEPTH SHADOW MAP SHADERS (Terrain, Trees, Boulders)
// =============================================================================
export const SHADOW_TERRAIN_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
uniform mat4 uLightViewProj;
void main() {
    gl_Position = uLightViewProj * vec4(aPos, 1.0);
}
`;

export const SHADOW_TREE_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 2) in vec4 aMeta;
layout(location = 3) in vec4 aInstPosSc;
layout(location = 4) in vec4 aInstRot;
uniform mat4 uLightViewProj;
uniform float uTime;
uniform float uWindStrength;
void main() {
    float c = cos(aInstRot.x), s = sin(aInstRot.x);
    vec3 rp = vec3(aPos.x * c - aPos.z * s, aPos.y, aPos.x * s + aPos.z * c);
    rp.x += rp.y * aInstRot.y;
    rp.z += rp.y * aInstRot.z;
    float phase = uTime * (1.25 + uWindStrength * 2.1) + aInstPosSc.x * 0.28 + aInstPosSc.z * 0.22 + aInstRot.w * 6.28;
    float sway = (0.015 + uWindStrength * 0.055) * aMeta.y * aMeta.y;
    rp.x += sin(phase) * sway;
    vec3 wp = aInstPosSc.xyz + rp * aInstPosSc.w;
    gl_Position = uLightViewProj * vec4(wp, 1.0);
}
`;

export const SHADOW_BOULDER_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 3) in vec4 aInstPosSx;
layout(location = 4) in vec4 aInstSySzY;
uniform mat4 uLightViewProj;
void main() {
    float c = cos(aInstSySzY.z), s = sin(aInstSySzY.z);
    vec3 sp = vec3(aPos.x * aInstPosSx.w, aPos.y * aInstSySzY.x, aPos.z * aInstSySzY.y);
    vec3 rp = vec3(sp.x * c - sp.z * s, sp.y, sp.x * s + sp.z * c);
    vec3 wp = aInstPosSx.xyz + rp;
    gl_Position = uLightViewProj * vec4(wp, 1.0);
}
`;

export const SHADOW_FRAG = `#version 300 es
precision highp float;
void main() {
    // Hardware depth attachment written automatically
}
`;
