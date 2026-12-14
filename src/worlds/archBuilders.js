// Shared Deterministic Architectural & Prop Mesh Builder (Pure JS — shared by WebGL2 runtime & C++20 GI baker!)
// Generates crisp normals, world-scaled seamless UVs, vertex colors, and AABB/cylinder colliders.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);
export const lerp = (a, b, t) => a + (b - a) * t;

export class ArchMeshBuilder {
  constructor() {
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.colors = [];
    this.indices = [];
    this.vCount = 0;
  }

  addVertex(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) {
    this.positions.push(x, y, z);
    this.normals.push(nx, ny, nz);
    this.uvs.push(u, v);
    this.colors.push(r, g, b);
    return this.vCount++;
  }

  addTri(a, b, c) {
    this.indices.push(a, b, c);
  }

  addQuadPts(p0, p1, p2, p3, col = [1, 1, 1], uvScale = 0.5, flip = false) {
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    if (flip) { nx = -nx; ny = -ny; nz = -nz; }

    const uLen = Math.hypot(ux, uy, uz) * uvScale;
    const vLen = Math.hypot(vx, vy, vz) * uvScale;
    const [r, g, b] = col;
    const i0 = this.addVertex(p0[0], p0[1], p0[2], nx, ny, nz, 0, 0, r, g, b);
    const i1 = this.addVertex(p1[0], p1[1], p1[2], nx, ny, nz, uLen, 0, r, g, b);
    const i2 = this.addVertex(p2[0], p2[1], p2[2], nx, ny, nz, uLen, vLen, r, g, b);
    const i3 = this.addVertex(p3[0], p3[1], p3[2], nx, ny, nz, 0, vLen, r, g, b);
    if (!flip) {
      this.addTri(i0, i1, i2);
      this.addTri(i0, i2, i3);
    } else {
      this.addTri(i0, i2, i1);
      this.addTri(i0, i3, i2);
    }
  }

  // Oriented 3D box with clean world-scaled face UVs
  addBox(cx, cy, cz, sx, sy, sz, col = [1, 1, 1], uvScale = 0.45, rotY = 0, rotX = 0, rotZ = 0) {
    const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const cX = Math.cos(rotX), sX = Math.sin(rotX);
    const cZ = Math.cos(rotZ), sZ = Math.sin(rotZ);

    const xform = (x, y, z) => {
      // Z -> X -> Y Euler
      let x1 = x * cZ - y * sZ;
      let y1 = x * sZ + y * cZ;
      let z1 = z;
      let y2 = y1 * cX - z1 * sX;
      let z2 = y1 * sX + z1 * cX;
      let x2 = x1;
      let x3 = x2 * cY + z2 * sY;
      let z3 = -x2 * sY + z2 * cY;
      return [cx + x3, cy + y2, cz + z3];
    };

    const faces = [
      // +Z front
      [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]],
      // -Z back
      [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]],
      // +X right
      [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]],
      // -X left
      [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]],
      // +Y top
      [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]],
      // -Y bottom
      [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]],
    ];

    for (const f of faces) {
      this.addQuadPts(
        xform(...f[0]),
        xform(...f[1]),
        xform(...f[2]),
        xform(...f[3]),
        col,
        uvScale
      );
    }
  }

  // Vertical cylinder / frustum
  addCylinder(cx, botY, cz, rBot, rTop, h, segs = 16, col = [1, 1, 1], uvScale = 0.5, capTop = true, capBot = false) {
    const [r, g, b] = col;
    const base = this.vCount;
    const slope = (rBot - rTop) / Math.max(h, 1e-4);
    const nLen = Math.hypot(1, slope);
    const circ = 2 * Math.PI * (0.5 * (rBot + rTop));

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = t * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = ca / nLen, ny = slope / nLen, nz = sa / nLen;
      this.addVertex(cx + ca * rBot, botY, cz + sa * rBot, nx, ny, nz, t * circ * uvScale, 0, r, g, b);
      this.addVertex(cx + ca * rTop, botY + h, cz + sa * rTop, nx, ny, nz, t * circ * uvScale, h * uvScale, r, g, b);
    }
    for (let i = 0; i < segs; i++) {
      const a = base + i * 2;
      this.addTri(a, a + 1, a + 2);
      this.addTri(a + 2, a + 1, a + 3);
    }

    if (capTop && rTop > 1e-4) {
      const cIdx = this.addVertex(cx, botY + h, cz, 0, 1, 0, 0.5, 0.5, r, g, b);
      const ring = this.vCount;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        this.addVertex(cx + ca * rTop, botY + h, cz + sa * rTop, 0, 1, 0, 0.5 + ca * rTop * uvScale, 0.5 + sa * rTop * uvScale, r, g, b);
      }
      for (let i = 0; i < segs; i++) this.addTri(cIdx, ring + i + 1, ring + i);
    }
    if (capBot && rBot > 1e-4) {
      const cIdx = this.addVertex(cx, botY, cz, 0, -1, 0, 0.5, 0.5, r, g, b);
      const ring = this.vCount;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        this.addVertex(cx + ca * rBot, botY, cz + sa * rBot, 0, -1, 0, 0.5 + ca * rBot * uvScale, 0.5 + sa * rBot * uvScale, r, g, b);
      }
      for (let i = 0; i < segs; i++) this.addTri(cIdx, ring + i, ring + i + 1);
    }
  }

  // Arbitrary 3D tube between p0 and p1 (neon tubes, handrails, rafters, structural struts!)
  addTube(p0, p1, radius, segs = 8, col = [1, 1, 1], uvScale = 0.8) {
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-5) return;
    const ax = dx / len, ay = dy / len, az = dz / len;
    const up = Math.abs(ay) < 0.92 ? [0, 1, 0] : [1, 0, 0];
    let rx = ay * up[2] - az * up[1];
    let ry = az * up[0] - ax * up[2];
    let rz = ax * up[1] - ay * up[0];
    const rLen = Math.hypot(rx, ry, rz) || 1;
    rx /= rLen; ry /= rLen; rz /= rLen;
    const bx = ay * rz - az * ry;
    const by = az * rx - ax * rz;
    const bz = ax * ry - ay * rx;

    const [cr, cg, cb] = col;
    const base = this.vCount;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = t * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = rx * ca + bx * sa;
      const ny = ry * ca + by * sa;
      const nz = rz * ca + bz * sa;
      this.addVertex(p0[0] + nx * radius, p0[1] + ny * radius, p0[2] + nz * radius, nx, ny, nz, t, 0, cr, cg, cb);
      this.addVertex(p1[0] + nx * radius, p1[1] + ny * radius, p1[2] + nz * radius, nx, ny, nz, t, len * uvScale, cr, cg, cb);
    }
    for (let i = 0; i < segs; i++) {
      const a = base + i * 2;
      this.addTri(a, a + 2, a + 1);
      this.addTri(a + 2, a + 3, a + 1);
    }
  }

  // Arched portal wall (round or Gothic pointed arch opening pierced cleanly through wall!)
  addArchWall(cx, botY, cz, totalW, totalH, depth, archW, springY, archRise, rotY = 0, col = [1, 1, 1], uvScale = 0.38, pointed = false, segs = 12) {
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, botY + ly, cz - lx * sY + lz * cY];

    const halfW = totalW * 0.5;
    const halfA = Math.min(archW * 0.5, halfW - 0.15);
    const hz = depth * 0.5;

    // Left & right solid jamb piers up to totalH
    const pierW = halfW - halfA;
    if (pierW > 0.05) {
      this.addBox(...toW(-(halfA + pierW * 0.5), totalH * 0.5, 0), pierW, totalH, depth, col, uvScale, rotY);
      this.addBox(...toW(halfA + pierW * 0.5, totalH * 0.5, 0), pierW, totalH, depth, col, uvScale, rotY);
    }

    // Arch spandrel segments from -halfA to +halfA above the arch curve up to totalH
    const curvePt = (t) => {
      // t in [0..1] across opening from left (-halfA) to right (+halfA)
      const x = lerp(-halfA, halfA, t);
      const u = Math.abs(t * 2 - 1); // 0 at center apex, 1 at side spring
      let y;
      if (pointed) {
        // Pointed Gothic lancet arch
        y = springY + archRise * Math.pow(1.0 - u * u, 0.65) * (1.0 - 0.18 * u);
      } else {
        // Semicircular / elliptical Roman arch
        y = springY + archRise * Math.sqrt(Math.max(0, 1.0 - u * u));
      }
      return [x, Math.min(y, totalH - 0.08)];
    };

    for (let i = 0; i < segs; i++) {
      const [x0, y0] = curvePt(i / segs);
      const [x1, y1] = curvePt((i + 1) / segs);
      // Front face (+hz)
      this.addQuadPts(toW(x0, y0, hz), toW(x1, y1, hz), toW(x1, totalH, hz), toW(x0, totalH, hz), col, uvScale);
      // Back face (-hz)
      this.addQuadPts(toW(x1, y1, -hz), toW(x0, y0, -hz), toW(x0, totalH, -hz), toW(x1, totalH, -hz), col, uvScale);
      // Underside arch intrados soffit
      this.addQuadPts(toW(x0, y0, -hz), toW(x1, y1, -hz), toW(x1, y1, hz), toW(x0, y0, hz), col, uvScale);
      // Top cap
      this.addQuadPts(toW(x0, totalH, hz), toW(x1, totalH, hz), toW(x1, totalH, -hz), toW(x0, totalH, -hz), col, uvScale);
    }
  }

  // Curved tufted banquette booth (arc from startAng to endAng around cx, cz)
  addCurvedBanquette(cx, botY, cz, rIn, rOut, seatH, backH, startAng, endAng, segs = 16, col = [1, 1, 1], uvScale = 0.85) {
    const backThick = 0.24;
    const rBackIn = rOut - backThick;

    for (let i = 0; i < segs; i++) {
      const a0 = lerp(startAng, endAng, i / segs);
      const a1 = lerp(startAng, endAng, (i + 1) / segs);
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);

      const p = (r, y, c, s) => [cx + c * r, botY + y, cz + s * r];

      // Seat front inner face
      this.addQuadPts(p(rIn, 0, c1, s1), p(rIn, 0, c0, s0), p(rIn, seatH, c0, s0), p(rIn, seatH, c1, s1), col, uvScale);
      // Seat top cushion
      this.addQuadPts(p(rIn, seatH, c1, s1), p(rIn, seatH, c0, s0), p(rBackIn, seatH, c0, s0), p(rBackIn, seatH, c1, s1), col, uvScale);
      // Backrest inner tufted face
      this.addQuadPts(p(rBackIn, seatH, c1, s1), p(rBackIn, seatH, c0, s0), p(rBackIn, backH, c0, s0), p(rBackIn, backH, c1, s1), col, uvScale);
      // Backrest top rail
      this.addQuadPts(p(rBackIn, backH, c1, s1), p(rBackIn, backH, c0, s0), p(rOut, backH, c0, s0), p(rOut, backH, c1, s1), col, uvScale);
      // Outer shell back
      this.addQuadPts(p(rOut, 0, c0, s0), p(rOut, 0, c1, s1), p(rOut, backH, c1, s1), p(rOut, backH, c0, s0), col, uvScale);
    }

    // End caps
    for (const [ang, flip] of [[startAng, false], [endAng, true]]) {
      const c = Math.cos(ang), s = Math.sin(ang);
      const p = (r, y) => [cx + c * r, botY + y, cz + s * r];
      this.addQuadPts(p(rIn, 0), p(rOut, 0), p(rOut, seatH), p(rIn, seatH), col, uvScale, flip);
      this.addQuadPts(p(rBackIn, seatH), p(rOut, seatH), p(rOut, backH), p(rBackIn, backH), col, uvScale, flip);
    }
  }

  // Sculpted pleated velvet drape curtain between (x0, z0) and (x1, z1)
  addDrapedCurtain(x0, z0, x1, z1, topY, botY, folds = 9, amp = 0.085, col = [1, 1, 1], uvScale = 0.7) {
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len, nz = dx / len;
    const segsX = folds * 4;
    const segsY = 6;
    const [cr, cg, cb] = col;

    const pt = (u, v) => {
      // Slightly gathered flare near bottom
      const wave = Math.sin(u * folds * Math.PI * 2) * amp * (0.65 + 0.55 * v);
      const x = lerp(x0, x1, u) + nx * wave;
      const z = lerp(z0, z1, u) + nz * wave;
      const y = lerp(topY, botY, v);
      return [x, y, z];
    };

    const h = Math.abs(topY - botY);
    for (let iy = 0; iy < segsY; iy++) {
      const v0 = iy / segsY, v1 = (iy + 1) / segsY;
      for (let ix = 0; ix < segsX; ix++) {
        const u0 = ix / segsX, u1 = (ix + 1) / segsX;
        const p00 = pt(u0, v0), p10 = pt(u1, v0), p11 = pt(u1, v1), p01 = pt(u0, v1);
        // Front & back so curtains are solid from both sides
        this.addQuadPts(p01, p11, p10, p00, [cr, cg, cb], uvScale);
        this.addQuadPts(p11, p01, p00, p10, [cr * 0.92, cg * 0.92, cb * 0.92], uvScale);
      }
    }
  }

  // Faceted sphere (for mirror ball / frosted glass globes!)
  addFacetedSphere(cx, cy, cz, radius, latSegs = 12, lonSegs = 20, col = [1, 1, 1]) {
    const pt = (lat, lon) => {
      const phi = (lat / latSegs) * Math.PI;
      const theta = (lon / lonSegs) * Math.PI * 2;
      const sp = Math.sin(phi);
      return [
        cx + radius * sp * Math.cos(theta),
        cy + radius * Math.cos(phi),
        cz + radius * sp * Math.sin(theta),
      ];
    };
    for (let iy = 0; iy < latSegs; iy++) {
      for (let ix = 0; ix < lonSegs; ix++) {
        const p00 = pt(iy, ix), p10 = pt(iy, ix + 1), p11 = pt(iy + 1, ix + 1), p01 = pt(iy + 1, ix);
        if (iy === 0) {
          this.addQuadPts(p00, p01, p11, p00, col, 1.0);
        } else if (iy === latSegs - 1) {
          this.addQuadPts(p00, p01, p10, p00, col, 1.0);
        } else {
          this.addQuadPts(p01, p11, p10, p00, col, 1.0);
        }
      }
    }
  }

  // Organic displaced mound (for London Blitz brick rubble embankments!)
  addRubbleMound(cx, baseY, cz, rx, rz, height, seed = 1, col = [1, 1, 1], uvScale = 0.55) {
    const rings = 5, segs = 14;
    const rng = mulberry32(seed);
    const ringPts = [];
    for (let ir = 0; ir <= rings; ir++) {
      const f = ir / rings;
      const pts = [];
      for (let is = 0; is < segs; is++) {
        const ang = (is / segs) * Math.PI * 2;
        const jit = ir === 0 ? 0 : (0.82 + 0.34 * Math.sin(ang * 3 + seed) * Math.cos(ang * 2 - seed * 0.7) + (rng() - 0.5) * 0.18);
        const rad = f * jit;
        const x = cx + Math.cos(ang) * rx * rad;
        const z = cz + Math.sin(ang) * rz * rad;
        const profile = Math.pow(Math.max(0, 1 - f * f), 1.35);
        const y = baseY + height * profile * (ir === rings ? 0 : 0.88 + 0.24 * rng());
        pts.push([x, y, z]);
      }
      ringPts.push(pts);
    }
    for (let ir = 0; ir < rings; ir++) {
      for (let is = 0; is < segs; is++) {
        const is2 = (is + 1) % segs;
        this.addQuadPts(ringPts[ir + 1][is], ringPts[ir + 1][is2], ringPts[ir][is2], ringPts[ir][is], col, uvScale);
      }
    }
  }

  toArrays() {
    return {
      positions: new Float32Array(this.positions),
      normals: new Float32Array(this.normals),
      uvs: new Float32Array(this.uvs),
      colors: new Float32Array(this.colors),
      indices: new Uint32Array(this.indices),
    };
  }
}

// Generic AABB + cylinder collision resolver with vertical [minY, maxY] support (enables multi-level balconies!)
export function resolveArchCollisions(x, z, y, playerR, boxColliders, cylColliders, bounds) {
  let nx = clamp(x, bounds.minX + playerR, bounds.maxX - playerR);
  let nz = clamp(z, bounds.minZ + playerR, bounds.maxZ - playerR);
  const footY = y + 0.18;
  const headY = y + 1.65;

  for (let iter = 0; iter < 3; iter++) {
    for (const b of boxColliders) {
      if (headY < b.minY || footY > b.maxY) continue;
      const cx = clamp(nx, b.x0, b.x1);
      const cz = clamp(nz, b.z0, b.z1);
      const dx = nx - cx;
      const dz = nz - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < playerR * playerR) {
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = playerR - d;
          nx += (dx / d) * push;
          nz += (dz / d) * push;
        } else {
          // Inside box: push out to nearest face
          const dl = nx - b.x0, dr = b.x1 - nx, db = nz - b.z0, df = b.z1 - nz;
          const m = Math.min(dl, dr, db, df);
          if (m === dl) nx = b.x0 - playerR;
          else if (m === dr) nx = b.x1 + playerR;
          else if (m === db) nz = b.z0 - playerR;
          else nz = b.z1 + playerR;
        }
      }
    }
    for (const c of cylColliders) {
      if (headY < c.minY || footY > c.maxY) continue;
      const dx = nx - c.x;
      const dz = nz - c.z;
      const minD = c.r + playerR;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD && d2 > 1e-8) {
        const d = Math.sqrt(d2);
        const push = minD - d;
        nx += (dx / d) * push;
        nz += (dz / d) * push;
      }
    }
  }
  return { x: nx, z: nz };
}
