// GPU-Instanced 3D Atmospheric Particles (Hardware Depth-Tested):
// - Golden Hour: Backlit golden dust/pollen motes drifting lazily through volumetric light shafts
// - Rainstorm: Sleek motion-stretched diagonal rain streaks catching sky & lightning flashes
// - Winter Dusk: Glowing tumbling bokeh snowflakes lit by rose-amber twilight & cool azure sky

export const PARTICLES_VERT = `#version 300 es
precision highp float;

uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamForward;
uniform float uTime;

uniform float uRain;
uniform float uSnow;
uniform float uMotes; // Golden-hour suspended sunlit dust motes!
uniform float uWindStrength;

out vec2 vQuadUv;
out float vMode; // 0 = rain, 1 = snow, 2 = golden dust motes
out float vSeed;
out float vAlpha;

float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
}

vec3 hash31(float p) {
    vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xxy + p3.yzz) * p3.zyx);
}

void main() {
    float id = float(gl_InstanceID);
    vec3 rnd = hash31(id + 1.0);
    vSeed = rnd.x;

    float wRain = uRain;
    float wSnow = uSnow;
    float wMote = uMotes * 0.35; // gentle sparse floating motes
    float totalW = wRain + wSnow + wMote;
    if (totalW < 0.01) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vAlpha = 0.0;
        return;
    }

    float pick = rnd.z * totalW;
    int mode = 0;
    float intensity = wRain;
    if (pick < wRain) {
        mode = 0;
        intensity = wRain;
    } else if (pick < wRain + wSnow) {
        mode = 1;
        intensity = wSnow;
    } else {
        mode = 2;
        intensity = uMotes * 0.28;
    }
    vMode = float(mode);

    float activeThresh = hash11(id * 0.731 + 17.3);
    if (activeThresh > clamp(intensity, 0.0, 1.0)) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vAlpha = 0.0;
        return;
    }

    float boxSize = (mode == 0) ? 28.0 : ((mode == 1) ? 34.0 : 24.0);
    float boxHeight = (mode == 0) ? 22.0 : ((mode == 1) ? 20.0 : 12.0);

    vec3 vel;
    if (mode == 0) {
        vel = vec3(3.6 * (0.4 + uWindStrength), -(19.0 + rnd.y * 7.5), 1.6 * (0.4 + uWindStrength));
    } else if (mode == 1) {
        vel = vec3(1.4 * (0.4 + uWindStrength), -(1.35 + rnd.y * 0.85), 0.8 * (0.4 + uWindStrength));
    } else {
        vel = vec3(0.28, 0.06 * (rnd.y - 0.4), -0.18);
    }

    vec3 moved = rnd * vec3(boxSize, boxHeight, boxSize) + vel * uTime;
    if (mode == 1) {
        float phase = uTime * (1.2 + rnd.x * 1.4) + id * 0.37;
        moved.x += sin(phase) * 0.65;
        moved.z += cos(phase * 0.83 + rnd.y * 6.28) * 0.65;
    } else if (mode == 2) {
        float phase = uTime * (0.45 + rnd.x * 0.6) + id * 0.71;
        moved.x += sin(phase) * 0.8;
        moved.y += cos(phase * 0.7) * 0.45;
        moved.z += sin(phase * 0.6 + 1.5) * 0.8;
    }

    vec3 anchor = uCamPos + uCamForward * (boxSize * 0.30);
    vec3 rel = mod(moved - anchor, vec3(boxSize, boxHeight, boxSize)) - vec3(boxSize, boxHeight, boxSize) * 0.5;
    vec3 worldPos = anchor + rel;

    float edgeFade = smoothstep(0.5, 0.30, abs(rel.x) / boxSize)
                   * smoothstep(0.5, 0.30, abs(rel.y) / boxHeight)
                   * smoothstep(0.5, 0.30, abs(rel.z) / boxSize);
    float aboveWater = smoothstep(-0.1, 0.65, worldPos.y);

    vec3 toP = worldPos - uCamPos;
    float camZ = dot(toP, uCamForward);
    if (camZ < 1.0 || camZ > boxSize * 0.95) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vAlpha = 0.0;
        return;
    }

    const vec2 CORNERS[6] = vec2[6](
        vec2(-1.0, -1.0), vec2( 1.0, -1.0), vec2( 1.0,  1.0),
        vec2(-1.0, -1.0), vec2( 1.0,  1.0), vec2(-1.0,  1.0)
    );
    vec2 corner = CORNERS[gl_VertexID];
    vQuadUv = corner;

    vec3 offset;
    if (mode == 0) {
        // Motion-blurred rain streak
        vec3 velDir = normalize(vel);
        vec3 streakUp = normalize(velDir - uCamForward * dot(velDir, uCamForward) + vec3(1e-5));
        vec3 streakRight = normalize(cross(uCamForward, streakUp));
        float width = 0.009 + rnd.x * 0.007;
        float halfLen = 0.24 + rnd.y * 0.24;
        offset = streakRight * (corner.x * width) + streakUp * (corner.y * halfLen);
    } else if (mode == 1) {
        // Soft bokeh snowflake
        float rad = (0.024 + rnd.x * 0.036) * (1.0 + smoothstep(8.0, 1.5, camZ) * 0.5);
        offset = (uCamRight * corner.x + uCamUp * corner.y) * rad;
    } else {
        // Delicate floating golden sunlit dust mote
        float rad = (0.015 + rnd.x * 0.022) * (1.0 + smoothstep(6.0, 1.5, camZ) * 0.4);
        offset = (uCamRight * corner.x + uCamUp * corner.y) * rad;
    }

    gl_Position = uViewProj * vec4(worldPos + offset, 1.0);

    float twinkle = (mode == 2) ? (0.45 + 0.55 * sin(uTime * 1.9 + id * 2.17)) : 1.0;
    vAlpha = edgeFade * aboveWater * smoothstep(1.0, 2.8, camZ) * smoothstep(0.0, 0.22, intensity) * twinkle;
}
`;

export const PARTICLES_FRAG = `#version 300 es
precision highp float;

in vec2 vQuadUv;
in float vMode;
in float vSeed;
in float vAlpha;

out vec4 fragColor;

uniform vec3 uSunColor;
uniform vec3 uSkyTint;
uniform float uLightningFlash;

void main() {
    if (vAlpha <= 0.002) discard;

    float shape = 0.0;
    vec3 color = vec3(0.0);

    if (vMode > 1.5) {
        // Golden sunlit dust mote
        float r = length(vQuadUv);
        if (r > 1.0) discard;
        shape = pow(1.0 - r * r, 2.8) * (0.42 + 0.35 * vSeed);
        color = uSunColor * 0.72 + vec3(0.65, 0.45, 0.22) * 0.28;
    } else if (vMode > 0.5) {
        // Soft bokeh winter snowflake
        float r = length(vQuadUv);
        if (r > 1.0) discard;
        shape = pow(1.0 - r * r, 2.2) * (0.50 + 0.35 * vSeed);
        vec3 snowLight = uSkyTint * 0.90 + uSunColor * 0.34 + vec3(0.75, 0.88, 1.35) * uLightningFlash * 1.4;
        color = max(snowLight, vec3(0.20, 0.26, 0.38));
    } else {
        // Tapered diagonal rain streak
        float rx = abs(vQuadUv.x);
        float ry = abs(vQuadUv.y);
        if (rx > 1.0 || ry > 1.0) discard;
        float core = exp(-rx * rx * 5.0) * (1.0 - ry * ry);
        shape = core * (0.22 + 0.16 * vSeed);
        vec3 rainLight = uSkyTint * 0.75 + uSunColor * 0.25 + vec3(0.78, 0.92, 1.48) * (uLightningFlash * 3.0);
        color = max(rainLight, vec3(0.18, 0.22, 0.28));
    }

    float a = clamp(shape * vAlpha, 0.0, 0.85);
    fragColor = vec4(color * a, a);
}
`;
