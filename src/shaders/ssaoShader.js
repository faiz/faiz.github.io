// Real-Time Screen-Space Ground-Truth Ambient Occlusion (GTAO) + Contact Shadows (GLSL3)
// Reconstructs view-space positions & edge-clean face normals directly from hdrRT.depthTexture:
// - 4-direction multi-radius horizon AO: 0.25 m micro-crevice + 0.95 m room-corner (grounds every can, box, slat!)
// - 8-step screen-space sun contact shadow raymarch (razor-sharp shadows on window mullions & clutter!)
// - Separable depth-aware bilateral blur (silky smooth crevices with zero silhouette halos!)
// Strictly 1 fragment sampler per pass -> 100% mobile & iOS Safari WebGL2 compliant.

export const SSAO_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D tDepth;
uniform mat4 uProj;
uniform mat4 uInvProj;
uniform vec2 uTexelSize;
uniform vec3 uSunDirView;
uniform float uHasSun;
uniform float uTime;

in vec2 vUv;
out vec4 fragColor;

const float PI = 3.14159265359;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec3 viewPosFromDepth(vec2 uv, float depth) {
  vec4 ndc = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vec4 vp = uInvProj * ndc;
  return vp.xyz / max(abs(vp.w), 1e-6) * sign(vp.w);
}

vec3 reconstructNormal(vec2 uv, vec3 P) {
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);
  float dL = texture(tDepth, uv - dx).r;
  float dR = texture(tDepth, uv + dx).r;
  float dD = texture(tDepth, uv - dy).r;
  float dU = texture(tDepth, uv + dy).r;

  vec3 PL = viewPosFromDepth(uv - dx, dL);
  vec3 PR = viewPosFromDepth(uv + dx, dR);
  vec3 PD = viewPosFromDepth(uv - dy, dD);
  vec3 PU = viewPosFromDepth(uv + dy, dU);

  vec3 dPx = (abs(PR.z - P.z) < abs(P.z - PL.z)) ? (PR - P) : (P - PL);
  vec3 dPy = (abs(PU.z - P.z) < abs(P.z - PD.z)) ? (PU - P) : (P - PD);
  vec3 N = cross(dPx, dPy);
  float len2 = dot(N, N);
  return len2 > 1e-10 ? N * inversesqrt(len2) : vec3(0.0, 0.0, 1.0);
}

void main() {
  float depth = texture(tDepth, vUv).r;
  if (depth >= 0.9994) {
    fragColor = vec4(1.0, 1.0, 100.0, 1.0);
    return;
  }

  vec3 P = viewPosFromDepth(vUv, depth);
  float linZ = max(-P.z, 0.05);
  vec3 N = reconstructNormal(vUv, P);
  vec3 V = normalize(-P);

  // Multi-radius GTAO: tight 0.25 m micro-crevice horizon (cans, boxes, bricks, slats, rail feet)
  // + medium 0.95 m room-corner / pillar-base horizon, both scaled smoothly into screen space.
  float projScale = uProj[1][1] * 0.5;
  float aspect = uTexelSize.x / max(uTexelSize.y, 1e-6);
  float microRadius = 0.16; // v9: tighter micro horizon -> bricks, bags, boxes & bottles lock into the floor
  float medRadius = mix(0.95, 1.12, clamp(linZ / 16.0, 0.0, 1.0));
  float microScreen = clamp((microRadius * projScale) / linZ, 0.0035, 0.045);
  float medScreen = clamp((medRadius * projScale) / linZ, 0.008, 0.085);

  float noise = ign(gl_FragCoord.xy);
  float baseAngle = noise * PI * 0.5;
  float stepJitter = fract(noise * 7.31);

  float occMicro = 0.0;
  float occMed = 0.0;
  const int DIRS = 4;
  const int MICRO_STEPS = 2;
  const int MED_STEPS = 4;

  for (int d = 0; d < DIRS; d++) {
    float ang = baseAngle + (float(d) / float(DIRS)) * PI;
    vec2 dir = vec2(cos(ang) * aspect, sin(ang));

    float hMicroP = 0.0, hMicroN = 0.0;
    float hMedP = 0.0, hMedN = 0.0;

    for (int s = 0; s < MICRO_STEPS + MED_STEPS; s++) {
      bool isMicro = s < MICRO_STEPS;
      float fi = isMicro ? float(s) : float(s - MICRO_STEPS);
      float cnt = isMicro ? float(MICRO_STEPS) : float(MED_STEPS);
      float frac = (fi + 0.35 + 0.55 * stepJitter) / cnt;
      float rad = isMicro ? microScreen : medScreen;
      float wR = isMicro ? microRadius : medRadius;
      vec2 off = dir * (rad * frac * frac);

      for (int sgn = 0; sgn < 2; sgn++) {
        vec2 uvS = sgn == 0 ? vUv + off : vUv - off;
        if (uvS.x <= 0.002 || uvS.x >= 0.998 || uvS.y <= 0.002 || uvS.y >= 0.998) continue;
        float dS = texture(tDepth, uvS).r;
        if (dS >= 0.9994) continue;
        vec3 diff = viewPosFromDepth(uvS, dS) - P;
        float dist = sqrt(max(dot(diff, diff), 1e-6));
        float falloff = clamp(1.0 - dist / (wR * 1.35), 0.0, 1.0);
        float h = max(dot(N, diff / dist) - (isMicro ? 0.10 : 0.14), 0.0) * falloff * falloff;
        if (isMicro) {
          if (sgn == 0) hMicroP = max(hMicroP, h); else hMicroN = max(hMicroN, h);
        } else {
          if (sgn == 0) hMedP = max(hMedP, h); else hMedN = max(hMedN, h);
        }
      }
    }
    occMicro += 0.5 * (hMicroP + hMicroN);
    occMed += 0.5 * (hMedP + hMedN);
  }

  occMicro /= float(DIRS);
  occMed /= float(DIRS);
  float aoMed = clamp(1.0 - occMed * 1.70, 0.18, 1.0);
  float aoMicro = clamp(1.0 - occMicro * 2.25, 0.16, 1.0);
  float ao = clamp(pow(aoMed, 1.18) * aoMicro, 0.08, 1.0);

  // Sharp 8-step Screen-Space Sun Contact Shadows (0.03 m .. 0.85 m along the sun ray)
  float contactShadow = 1.0;
  if (uHasSun > 0.5 && linZ < 24.0 && dot(N, uSunDirView) > 0.04) {
    float marchDist = mix(0.30, 0.72, clamp(linZ / 18.0, 0.0, 1.0));
    float thickness = mix(0.05, 0.22, clamp(linZ / 20.0, 0.0, 1.0));
    float hitShadow = 0.0;
    const int CS_STEPS = 8;
    for (int i = 1; i <= CS_STEPS; i++) {
      float fi = (float(i) - 0.35 + 0.5 * stepJitter) / float(CS_STEPS);
      float t = fi * fi * marchDist + 0.008; // quadratic: dense near the contact point
      vec3 sampleP = P + uSunDirView * t;
      vec4 clip = uProj * vec4(sampleP, 1.0);
      vec2 suv = (clip.xy / max(clip.w, 1e-5)) * 0.5 + 0.5;
      if (suv.x < 0.003 || suv.x > 0.997 || suv.y < 0.003 || suv.y > 0.997) break;
      float sd = texture(tDepth, suv).r;
      if (sd >= 0.9994) continue;
      vec3 sceneP = viewPosFromDepth(suv, sd);
      float dz = sceneP.z - sampleP.z; // Positive means scene surface is closer to camera than ray -> occluded!
      if (dz > 0.012 && dz < thickness) {
        float fade = 1.0 - float(i) / float(CS_STEPS + 2);
        hitShadow = max(hitShadow, fade);
      }
    }
    contactShadow = mix(1.0, 0.14, hitShadow * smoothstep(24.0, 14.0, linZ));
  }

  fragColor = vec4(ao, contactShadow, linZ, 1.0);
}
`;

export const SSAO_BLUR_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D tInput;
uniform vec2 uDirection; // (1/w, 0) or (0, 1/h)

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 center = texture(tInput, vUv);
  float cZ = center.b;
  if (cZ > 80.0) {
    fragColor = vec4(1.0, 1.0, cZ, 1.0);
    return;
  }

  const float wSpat[5] = float[](0.26, 0.22, 0.15, 0.09, 0.045);
  vec2 sum = center.rg * wSpat[0];
  float wSum = wSpat[0];
  float depthSigma = max(0.10, cZ * 0.06);

  // Wider 9-tap bilateral wipes out IGN salt-and-pepper noise while keeping silhouettes halo-free
  for (int i = 1; i <= 4; i++) {
    vec2 off = uDirection * float(i) * 1.35;
    vec4 s1 = texture(tInput, vUv + off);
    vec4 s2 = texture(tInput, vUv - off);
    float w1 = wSpat[i] * exp(-abs(s1.b - cZ) / depthSigma);
    float w2 = wSpat[i] * exp(-abs(s2.b - cZ) / depthSigma);
    sum += s1.rg * w1 + s2.rg * w2;
    wSum += w1 + w2;
  }

  fragColor = vec4(sum / max(wSum, 1e-4), cZ, 1.0);
}
`;
