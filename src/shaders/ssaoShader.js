// Real-Time Screen-Space Ground-Truth Ambient Occlusion (GTAO) + Contact Shadows (GLSL3)
// Reconstructs view-space positions & edge-clean face normals directly from hdrRT.depthTexture:
// - 4-direction x 4-step horizon ambient occlusion (grounds every brick, plinth, bench, curb, bottle!)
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

  // World-space AO radius scaled smoothly to screen space (grounds crevices from 0.05m .. 1.05m!)
  float worldRadius = mix(0.62, 1.15, clamp(linZ / 16.0, 0.0, 1.0));
  float projScale = uProj[1][1] * 0.5;
  float screenRadius = clamp((worldRadius * projScale) / linZ, 0.008, 0.085);
  float aspect = uTexelSize.x / max(uTexelSize.y, 1e-6);

  float noise = ign(gl_FragCoord.xy);
  float baseAngle = noise * PI * 0.5;
  float stepJitter = fract(noise * 7.31);

  float occ = 0.0;
  const int DIRS = 4;
  const int STEPS = 4;

  for (int d = 0; d < DIRS; d++) {
    float ang = baseAngle + (float(d) / float(DIRS)) * PI;
    vec2 dir = vec2(cos(ang) * aspect, sin(ang));

    float maxHPos = 0.0;
    float maxHNeg = 0.0;

    for (int s = 0; s < STEPS; s++) {
      float frac = (float(s) + 0.35 + 0.55 * stepJitter) / float(STEPS);
      vec2 off = dir * (screenRadius * frac * frac);

      // Positive slice direction
      vec2 uvP = vUv + off;
      if (uvP.x > 0.002 && uvP.x < 0.998 && uvP.y > 0.002 && uvP.y < 0.998) {
        float dP = texture(tDepth, uvP).r;
        if (dP < 0.9994) {
          vec3 diff = viewPosFromDepth(uvP, dP) - P;
          float dist2 = dot(diff, diff);
          float dist = sqrt(max(dist2, 1e-6));
          float falloff = clamp(1.0 - dist / (worldRadius * 1.35), 0.0, 1.0);
          float h = max(dot(N, diff / dist) - 0.14, 0.0) * falloff * falloff;
          maxHPos = max(maxHPos, h);
        }
      }

      // Negative slice direction
      vec2 uvN = vUv - off;
      if (uvN.x > 0.002 && uvN.x < 0.998 && uvN.y > 0.002 && uvN.y < 0.998) {
        float dN = texture(tDepth, uvN).r;
        if (dN < 0.9994) {
          vec3 diff = viewPosFromDepth(uvN, dN) - P;
          float dist2 = dot(diff, diff);
          float dist = sqrt(max(dist2, 1e-6));
          float falloff = clamp(1.0 - dist / (worldRadius * 1.35), 0.0, 1.0);
          float h = max(dot(N, diff / dist) - 0.14, 0.0) * falloff * falloff;
          maxHNeg = max(maxHNeg, h);
        }
      }
    }
    occ += 0.5 * (maxHPos + maxHNeg);
  }

  occ /= float(DIRS);
  float ao = clamp(1.0 - occ * 1.75, 0.18, 1.0);
  ao = pow(ao, 1.18);

  // Short-Range Screen-Space Sun Contact Shadows (0.04m .. 0.85m along sun ray!)
  float contactShadow = 1.0;
  if (uHasSun > 0.5 && linZ < 24.0 && dot(N, uSunDirView) > 0.04) {
    float marchDist = mix(0.45, 0.90, clamp(linZ / 18.0, 0.0, 1.0));
    float thickness = mix(0.06, 0.24, clamp(linZ / 20.0, 0.0, 1.0));
    float hitShadow = 0.0;
    const int CS_STEPS = 7;
    for (int i = 1; i <= CS_STEPS; i++) {
      float t = ((float(i) - 0.3 + 0.5 * stepJitter) / float(CS_STEPS)) * marchDist;
      vec3 sampleP = P + uSunDirView * t;
      vec4 clip = uProj * vec4(sampleP, 1.0);
      vec2 suv = (clip.xy / max(clip.w, 1e-5)) * 0.5 + 0.5;
      if (suv.x < 0.003 || suv.x > 0.997 || suv.y < 0.003 || suv.y > 0.997) break;
      float sd = texture(tDepth, suv).r;
      if (sd >= 0.9994) continue;
      vec3 sceneP = viewPosFromDepth(suv, sd);
      float dz = sceneP.z - sampleP.z; // Positive means scene surface is closer to camera than ray -> occluded!
      if (dz > 0.018 && dz < thickness) {
        float fade = 1.0 - float(i) / float(CS_STEPS + 1);
        hitShadow = max(hitShadow, fade);
      }
    }
    contactShadow = mix(1.0, 0.42, hitShadow * smoothstep(24.0, 14.0, linZ));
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

  const float wSpat[4] = float[](0.30, 0.24, 0.14, 0.07);
  vec2 sum = center.rg * wSpat[0];
  float wSum = wSpat[0];
  float depthSigma = max(0.06, cZ * 0.045);

  for (int i = 1; i <= 3; i++) {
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
