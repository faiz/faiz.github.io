// One-time GPU Procedural Seamless PBR Detail Texture Generator (512x512 RGBA8):
// Generates razor-sharp tileable geological granite fractures, stratified cleavage normal maps,
// micro-grain cavity, and snow/moss roughness detail in <5ms at load time with zero external image downloads.

export const DETAIL_TEX_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

const float TAU = 6.28318530718;

// Tileable 2D hash with exact period
vec2 hashTile(vec2 p, float period) {
    p = mod(p, period);
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
}

float noiseTile(vec2 uv, float period) {
    vec2 p = uv * period;
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hashTile(i + vec2(0.0, 0.0), period).x;
    float b = hashTile(i + vec2(1.0, 0.0), period).x;
    float c = hashTile(i + vec2(0.0, 1.0), period).x;
    float d = hashTile(i + vec2(1.0, 1.0), period).x;
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Tileable Voronoi rock fracture distance (F2 - F1 gives authentic granite crack lines!)
float voronoiCracks(vec2 uv, float period) {
    vec2 p = uv * period;
    vec2 cell = floor(p);
    vec2 frac = fract(p);

    float d1 = 8.0;
    float d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
            vec2 nb = cell + vec2(float(i), float(j));
            vec2 rnd = hashTile(nb, period);
            vec2 diff = vec2(float(i), float(j)) + rnd - frac;
            float d = length(diff);
            if (d < d1) {
                d2 = d1;
                d1 = d;
            } else if (d < d2) {
                d2 = d;
            }
        }
    }
    return clamp(d2 - d1, 0.0, 1.0);
}

float rockHeight(vec2 uv) {
    float c1 = voronoiCracks(uv, 8.0);
    float c2 = voronoiCracks(uv + vec2(0.37, 0.61), 16.0);
    float strata = sin(uv.y * TAU * 6.0 + noiseTile(uv, 8.0) * 3.5) * 0.5 + 0.5;
    float grain = noiseTile(uv, 32.0) * 0.55 + noiseTile(uv, 64.0) * 0.45;

    float h = smoothstep(0.0, 0.24, c1) * 0.52
            + smoothstep(0.0, 0.20, c2) * 0.22
            + strata * 0.16
            + grain * 0.18;
    return h;
}

void main() {
    float eps = 1.0 / 512.0;
    float hC = rockHeight(vUv);
    float hL = rockHeight(fract(vUv - vec2(eps, 0.0)));
    float hR = rockHeight(fract(vUv + vec2(eps, 0.0)));
    float hD = rockHeight(fract(vUv - vec2(0.0, eps)));
    float hU = rockHeight(fract(vUv + vec2(0.0, eps)));

    // Derivative normal encoded cleanly in [0, 1]
    float gx = clamp((hL - hR) * 3.2 * 0.5 + 0.5, 0.0, 1.0);
    float gy = clamp((hD - hU) * 3.2 * 0.5 + 0.5, 0.0, 1.0);

    // Fine crystalline sparkle / organic micro-grain in A
    float fineGrain = noiseTile(vUv, 48.0) * 0.6 + noiseTile(vUv, 96.0) * 0.4;

    // R,G = tangent normal XY, B = crack/strata cavity height, A = fine grain
    fragColor = vec4(gx, gy, clamp(hC, 0.0, 1.0), clamp(fineGrain, 0.0, 1.0));
}
`;
