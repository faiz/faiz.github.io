// Real-Time Multi-Bounce GPU Radiosity Global Illumination Shaders (128x128 RGBA16F):
// 0. GI_PROPS_FRAG  - One-time precomputation of macro normals & 16-direction horizon Sky Visibility
// 1. GI_DIRECT_FRAG - Per-frame Bounce-0 radiance injection (sun + terrain shadow march + sky + lightning + turquoise/gold lake bounce!)
// 2. GI_BOUNCE_FRAG - True 2-bounce diffuse form-factor radiosity gather across valley cliffs & basins with terrain occlusion
// 3. GI_BLUR_FRAG   - Edge-preserving bilateral smooth for noise-free valley irradiance

import { COMMON_GLSL } from './common.js';

export const GI_PROPS_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uValleyAtlas;

${COMMON_GLSL}

float sampleTopH(vec2 uv) {
    vec4 t = texture(uValleyAtlas, clamp(uv, 0.002, 0.998));
    return max(t.r + t.g * 0.85, 0.0);
}

void main() {
    vec2 p = valleyUvToWorld(vUv);
    vec4 center = texture(uValleyAtlas, vUv);
    float h = max(center.r + center.g * 0.85, 0.0);

    float stepUv = 1.25 * INV_WORLD_SIZE;
    float hL = sampleTopH(vUv - vec2(stepUv, 0.0));
    float hR = sampleTopH(vUv + vec2(stepUv, 0.0));
    float hD = sampleTopH(vUv - vec2(0.0, stepUv));
    float hU = sampleTopH(vUv + vec2(0.0, stepUv));
    vec3 N = normalize(vec3(hL - hR, 2.5, hD - hU));

    if (center.r < -0.02 && center.g < 0.05) {
        N = vec3(0.0, 1.0, 0.0);
    }

    // 16-direction horizon-marched Sky Visibility (cosine-weighted unobstructed sky fraction)
    float skyVis = 0.0;
    const int NUM_DIRS = 16;
    for (int i = 0; i < NUM_DIRS; i++) {
        float ang = (float(i) + 0.5) * (2.0 * PI / float(NUM_DIRS));
        vec2 dir = vec2(cos(ang), sin(ang));
        float maxSin = 0.0;

        float dist = 1.8;
        for (int s = 0; s < 9; s++) {
            vec2 sp = p + dir * dist;
            vec2 suv = worldToValleyUv(sp);
            if (suv.x < 0.002 || suv.x > 0.998 || suv.y < 0.002 || suv.y > 0.998) break;
            float dh = sampleTopH(suv) - h;
            if (dh > 0.0) {
                maxSin = max(maxSin, dh / sqrt(dh * dh + dist * dist));
            }
            dist *= 1.44;
        }
        skyVis += max(0.0, 1.0 - maxSin * maxSin);
    }
    skyVis = clamp(skyVis / float(NUM_DIRS), 0.16, 1.0);
    skyVis *= mix(1.0, 0.72, smoothstep(0.3, 2.5, center.g));

    fragColor = vec4(N.x, N.z, skyVis, h);
}
`;

export const GI_DIRECT_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uValleyAtlas;
uniform sampler2D uGIProps;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uOvercast;
uniform float uRain;
uniform float uSnow;
uniform float uWetness;
uniform vec3 uLightningPos;
uniform float uLightningFlash;

${COMMON_GLSL}

float sampleTopH(vec2 worldXZ) {
    vec2 uv = worldToValleyUv(worldXZ);
    if (uv.x < 0.002 || uv.x > 0.998 || uv.y < 0.002 || uv.y > 0.998) return 14.0;
    vec4 t = texture(uValleyAtlas, uv);
    return max(t.r + t.g * 0.85, 0.0);
}

float traceGIShadow(vec3 ro, vec3 rd) {
    if (rd.y < 0.01) return 0.0;
    float t = 1.4;
    float res = 1.0;
    for (int i = 0; i < 20; i++) {
        vec3 p = ro + rd * t;
        if (p.y > 46.0) break;
        float h = sampleTopH(p.xz);
        float d = p.y - h;
        if (d < 0.0) return 0.0;
        res = min(res, 5.0 * d / t);
        t += max(1.1, d * 0.58 + t * 0.05);
        if (t > 130.0) break;
    }
    return saturate(res);
}

void main() {
    vec2 p = valleyUvToWorld(vUv);
    vec4 geo = texture(uValleyAtlas, vUv);
    vec4 props = texture(uGIProps, vUv);

    float bareH = geo.r;
    float treeH = geo.g;
    float rockMask = geo.b;
    float meadowMask = geo.a;

    float ny = sqrt(max(0.01, 1.0 - props.r * props.r - props.g * props.g));
    vec3 N = normalize(vec3(props.r, ny, props.g));
    float skyVis = props.b;
    float topH = props.a;
    vec3 worldPos = vec3(p.x, topH + 0.15, p.y);

    bool isLake = (bareH < -0.02 && treeH < 0.05);

    // 1. Direct Sun irradiance with shadow marching
    float sunVis = traceGIShadow(worldPos, uSunDir);
    float ndl = max(dot(N, uSunDir), 0.0);
    vec3 E_sun = uSunColor * ndl * sunVis;

    // 2. Sky hemisphere irradiance
    vec3 skyUp = computeSkyRadiance(vec3(0.0, 0.92, 0.0), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyHorizSun = computeSkyRadiance(normalize(vec3(uSunDir.x, 0.24, uSunDir.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyHorizOpp = computeSkyRadiance(normalize(vec3(-uSunDir.x, 0.24, -uSunDir.z)), uSunDir, uSunColor, uOvercast, uRain, uSnow, uLightningPos, uLightningFlash, false);
    vec3 skyIrr = (skyUp * 0.45 + skyHorizSun * 0.35 + skyHorizOpp * 0.20) * PI * skyVis * (0.55 + 0.45 * N.y);

    // 3. Dynamic Lightning Bolt direct illumination
    vec3 E_bolt = vec3(0.0);
    if (uLightningFlash > 0.005) {
        vec3 toBolt = uLightningPos - worldPos;
        float dist2 = dot(toBolt, toBolt);
        vec3 boltDir = normalize(toBolt);
        float boltNdl = max(dot(N, boltDir), 0.0);
        vec3 midP = mix(worldPos, uLightningPos, 0.40);
        float midOcc = smoothstep(-2.5, 3.5, midP.y - sampleTopH(midP.xz));
        vec3 boltCol = vec3(0.70, 0.86, 1.40) * 3200.0 * uLightningFlash;
        E_bolt = boltCol * (boltNdl * 0.85 + 0.15) * midOcc / (dist2 + 120.0);
    }

    // 4. Bounce-0 outgoing surface radiance
    vec3 L0;
    if (isLake) {
        // Turquoise glacial water + golden/sky Fresnel bounce up onto surrounding cliffs & overhanging pines!
        vec3 waterTurquoise = vec3(0.10, 0.40, 0.44);
        vec3 waterReflSky = mix(skyUp, skyHorizSun, 0.55) * 0.58;
        vec3 waterReflSun = uSunColor * sunVis * 0.48 * smoothstep(0.0, 0.25, uSunDir.y);
        L0 = (E_sun + skyIrr + E_bolt) * waterTurquoise * INV_PI + waterReflSky + waterReflSun + E_bolt * 0.25;
    } else {
        vec3 albedo = evaluateTerrainAlbedo(bareH, N, rockMask, meadowMask, treeH, uWetness, uSnow, p);
        L0 = (E_sun + skyIrr * 0.65 + E_bolt) * albedo * INV_PI;
    }

    fragColor = vec4(clamp(L0, vec3(0.0), vec3(42.0)), sunVis);
}
`;

export const GI_BOUNCE_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uValleyAtlas;
uniform sampler2D uGIProps;
uniform sampler2D uDirectTex;
uniform sampler2D uPrevIndirectTex;
uniform int uPass;
uniform float uWetness;
uniform float uSnow;

${COMMON_GLSL}

vec3 sampleEmitterRadiance(vec2 qUv, vec2 qWorld) {
    if (uPass == 0) {
        return texture(uDirectTex, qUv).rgb;
    } else {
        vec3 prevIrr = texture(uPrevIndirectTex, qUv).rgb;
        vec4 geo = texture(uValleyAtlas, qUv);
        vec4 props = texture(uGIProps, qUv);
        float ny = sqrt(max(0.01, 1.0 - props.r * props.r - props.g * props.g));
        vec3 NQ = normalize(vec3(props.r, ny, props.g));
        bool isLake = (geo.r < -0.02 && geo.g < 0.05);
        vec3 rho = isLake
            ? vec3(0.14, 0.38, 0.42)
            : evaluateTerrainAlbedo(geo.r, NQ, geo.b, geo.a, geo.g, uWetness, uSnow, qWorld);
        return prevIrr * rho * INV_PI;
    }
}

void main() {
    vec2 p = valleyUvToWorld(vUv);
    vec4 propsP = texture(uGIProps, vUv);
    float nyP = sqrt(max(0.01, 1.0 - propsP.r * propsP.r - propsP.g * propsP.g));
    vec3 NP = normalize(vec3(propsP.r, nyP, propsP.g));
    vec3 posP = vec3(p.x, propsP.a + 0.15, p.y);

    // 3 concentric rings x 8 golden-angle azimuths = 24 radiosity gather paths
    const float RADII[3] = float[3](4.5, 14.5, 34.0);
    const float WEIGHTS[3] = float[3](0.95, 1.38, 1.90);
    const int DIRS = 8;

    float rotOffset = hash12(floor(vUv * 128.0)) * (2.0 * PI / float(DIRS));
    vec3 E_indirect = vec3(0.0);
    float totalWeight = 0.0;

    for (int rIdx = 0; rIdx < 3; rIdx++) {
        float radius = RADII[rIdx];
        float ringW = WEIGHTS[rIdx];
        float phase = rotOffset + float(rIdx) * 0.41;

        for (int dIdx = 0; dIdx < DIRS; dIdx++) {
            float ang = phase + float(dIdx) * (2.0 * PI / float(DIRS));
            vec2 qWorld = p + vec2(cos(ang), sin(ang)) * radius;
            vec2 qUv = worldToValleyUv(qWorld);
            if (qUv.x < 0.01 || qUv.x > 0.99 || qUv.y < 0.01 || qUv.y > 0.99) continue;

            vec4 propsQ = texture(uGIProps, qUv);
            float nyQ = sqrt(max(0.01, 1.0 - propsQ.r * propsQ.r - propsQ.g * propsQ.g));
            vec3 NQ = normalize(vec3(propsQ.r, nyQ, propsQ.g));
            vec3 posQ = vec3(qWorld.x, propsQ.a + 0.15, qWorld.y);

            vec3 delta = posQ - posP;
            float dist = length(delta);
            if (dist < 0.5) continue;
            vec3 D = delta / dist;

            // Terrain ridge occlusion check
            float midH = texture(uGIProps, mix(vUv, qUv, 0.5)).a;
            float vis = smoothstep(-2.4, 1.2, mix(posP.y, posQ.y, 0.5) - midH);
            if (vis < 0.02) continue;

            float cosRecv = saturate(dot(NP, D) * 0.85 + 0.15);
            float cosEmit = saturate(dot(NQ, -D) * 0.78 + 0.22);
            float distAtten = 1.0 / (1.0 + 0.0038 * dist * dist);

            E_indirect += sampleEmitterRadiance(qUv, qWorld) * (cosRecv * cosEmit * distAtten * vis * ringW);
            totalWeight += ringW;
        }
    }

    float normScale = (totalWeight > 0.001) ? (PI * 3.1 / totalWeight) : 0.0;
    E_indirect *= normScale;

    if (uPass == 1) {
        vec3 bounce1 = texture(uPrevIndirectTex, vUv).rgb;
        E_indirect = bounce1 + E_indirect * 1.18;
    }

    fragColor = vec4(clamp(E_indirect, vec3(0.0), vec3(28.0)), 1.0);
}
`;

export const GI_BLUR_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uGITex;
uniform sampler2D uGIProps;
uniform vec2 uTexelSize;

void main() {
    float centerH = texture(uGIProps, vUv).a;
    vec3 sum = vec3(0.0);
    float wSum = 0.0;

    for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
            vec2 uv = clamp(vUv + vec2(float(i), float(j)) * uTexelSize, 0.003, 0.997);
            float h = texture(uGIProps, uv).a;
            float sw = (i == 0 && j == 0) ? 4.0 : ((i == 0 || j == 0) ? 2.0 : 1.0);
            float rw = exp(-abs(h - centerH) * 0.26);
            float w = sw * rw;
            sum += texture(uGITex, uv).rgb * w;
            wSum += w;
        }
    }

    fragColor = vec4(sum / max(wSum, 0.001), 1.0);
}
`;
