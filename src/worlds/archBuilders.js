// Shared Deterministic Architectural & Prop Mesh Builder (Pure JS — shared by WebGL2 runtime & C++20 GI baker!)
// Generates crisp normals, world-scaled seamless UVs, per-surface UV2 lightmap charts, vertex colors,
// rich architectural details (molded columns, broken window muntin grids, corrugated metal, sculpted bottles),
// and height-aware AABB/cylinder colliders.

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
  constructor(lightmapEnabled = true) {
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.colors = [];
    this.indices = [];
    this.vCount = 0;
    this.lightmapEnabled = lightmapEnabled;
    // Chart records for automatic non-overlapping UV2 atlas packing:
    // Each chart: { startV, count, w, h, lu: Float32Array|number[], lv: Float32Array|number[] }
    this.charts = [];
  }

  setLightmap(enabled) {
    this.lightmapEnabled = !!enabled;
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

  _recordQuadChart(startV, uWorld, vWorld) {
    if (!this.lightmapEnabled) return;
    if (uWorld * vWorld < 0.045 || uWorld < 0.06 || vWorld < 0.06) return;
    this.charts.push({
      startV,
      count: 4,
      w: uWorld,
      h: vWorld,
      lu: [0, 1, 1, 0],
      lv: [0, 0, 1, 1],
    });
  }

  addQuadPts(p0, p1, p2, p3, col = [1, 1, 1], uvScale = 0.5, flip = false, recordChart = true) {
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    if (flip) { nx = -nx; ny = -ny; nz = -nz; }

    const uWorld = Math.hypot(ux, uy, uz);
    const vWorld = Math.hypot(vx, vy, vz);
    const uLen = uWorld * uvScale;
    const vLen = vWorld * uvScale;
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
    if (recordChart) this._recordQuadChart(i0, uWorld, vWorld);
  }

  // Quad with explicit [u0..u1, v0..v1] sub-rectangle mapping (for signage atlases, graffiti decals, murals, onyx!)
  addQuadUV(p0, p1, p2, p3, u0 = 0, v0 = 0, u1 = 1, v1 = 1, col = [1, 1, 1], flip = false) {
    const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    const vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    if (flip) { nx = -nx; ny = -ny; nz = -nz; }

    const uWorld = Math.hypot(ux, uy, uz);
    const vWorld = Math.hypot(vx, vy, vz);
    const [r, g, b] = col;
    // Note: Three.js Texture flipY = true by default -> v=1 is top of image, v=0 is bottom!
    const i0 = this.addVertex(p0[0], p0[1], p0[2], nx, ny, nz, u0, v0, r, g, b);
    const i1 = this.addVertex(p1[0], p1[1], p1[2], nx, ny, nz, u1, v0, r, g, b);
    const i2 = this.addVertex(p2[0], p2[1], p2[2], nx, ny, nz, u1, v1, r, g, b);
    const i3 = this.addVertex(p3[0], p3[1], p3[2], nx, ny, nz, u0, v1, r, g, b);
    if (!flip) {
      this.addTri(i0, i1, i2);
      this.addTri(i0, i2, i3);
    } else {
      this.addTri(i0, i2, i1);
      this.addTri(i0, i3, i2);
    }
    this._recordQuadChart(i0, uWorld, vWorld);
  }

  // Oriented 3D box with clean world-scaled face UVs and automatic UV2 face charts
  addBox(cx, cy, cz, sx, sy, sz, col = [1, 1, 1], uvScale = 0.45, rotY = 0, rotX = 0, rotZ = 0) {
    const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const cX = Math.cos(rotX), sX = Math.sin(rotX);
    const cZ = Math.cos(rotZ), sZ = Math.sin(rotZ);

    const xform = (x, y, z) => {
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
      [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]],
      [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]],
      [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]],
      [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]],
      [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]],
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

  // Vertical cylinder / frustum with single continuous sleeve UV2 chart
  addCylinder(cx, botY, cz, rBot, rTop, h, segs = 16, col = [1, 1, 1], uvScale = 0.5, capTop = true, capBot = false) {
    const [r, g, b] = col;
    const base = this.vCount;
    const slope = (rBot - rTop) / Math.max(h, 1e-4);
    const nLen = Math.hypot(1, slope);
    const circ = 2 * Math.PI * (0.5 * (rBot + rTop));
    const lu = [];
    const lv = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = t * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = ca / nLen, ny = slope / nLen, nz = sa / nLen;
      this.addVertex(cx + ca * rBot, botY, cz + sa * rBot, nx, ny, nz, t * circ * uvScale, 0, r, g, b);
      this.addVertex(cx + ca * rTop, botY + h, cz + sa * rTop, nx, ny, nz, t * circ * uvScale, h * uvScale, r, g, b);
      lu.push(t, t);
      lv.push(0, 1);
    }
    for (let i = 0; i < segs; i++) {
      const a = base + i * 2;
      this.addTri(a, a + 1, a + 2);
      this.addTri(a + 2, a + 1, a + 3);
    }
    if (this.lightmapEnabled && circ * h >= 0.08) {
      this.charts.push({ startV: base, count: (segs + 1) * 2, w: circ, h, lu, lv });
    }

    if (capTop && rTop > 1e-4) {
      const capStart = this.vCount;
      const cIdx = this.addVertex(cx, botY + h, cz, 0, 1, 0, 0.5, 0.5, r, g, b);
      const ring = this.vCount;
      const clu = [0.5], clv = [0.5];
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        this.addVertex(cx + ca * rTop, botY + h, cz + sa * rTop, 0, 1, 0, 0.5 + ca * rTop * uvScale, 0.5 + sa * rTop * uvScale, r, g, b);
        clu.push(0.5 + ca * 0.5);
        clv.push(0.5 + sa * 0.5);
      }
      for (let i = 0; i < segs; i++) this.addTri(cIdx, ring + i + 1, ring + i);
      if (this.lightmapEnabled && rTop * rTop * 3.14 >= 0.08) {
        this.charts.push({ startV: capStart, count: segs + 2, w: rTop * 2, h: rTop * 2, lu: clu, lv: clv });
      }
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

  // Molded architectural column (stepped square plinth + base torus + chamfered/fluted shaft + molded capital!)
  addMoldedColumn(cx, botY, cz, radius, h, col = [1, 1, 1], plinthCol = null, segs = 12, uvScale = 0.55) {
    const pCol = plinthCol || col;
    const plW = radius * 2.55;
    // Lower square plinth + bevel step
    this.addBox(cx, botY + 0.16, cz, plW, 0.32, plW, pCol, uvScale);
    this.addBox(cx, botY + 0.40, cz, plW * 0.88, 0.16, plW * 0.88, pCol, uvScale);
    // Molded collar ring
    this.addCylinder(cx, botY + 0.48, cz, radius * 1.15, radius * 1.03, 0.14, segs, pCol, uvScale, true, false);
    // Main column shaft
    const shaftH = Math.max(0.4, h - 1.12);
    this.addCylinder(cx, botY + 0.62, cz, radius, radius * 0.96, shaftH, segs, col, uvScale, false, false);
    // Capital necking + stepped abacus
    const capY = botY + 0.62 + shaftH;
    this.addCylinder(cx, capY, cz, radius * 0.98, radius * 1.24, 0.24, segs, pCol, uvScale, true, false);
    this.addBox(cx, capY + 0.37, cz, plW * 1.05, 0.26, plW * 1.05, pCol, uvScale);
  }

  // Arbitrary 3D tube between p0 and p1 (neon tubes, handrails, rafters, structural struts, hanging conduits!)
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

  // Intricate industrial/Georgian iron/wood window muntin grid with optional jagged broken bars!
  // Casts RAZOR-SHARP cross-bar shadows across interior floors & walls!
  addWindowMullionGrid(cx, botY, cz, w, h, barThick = 0.045, cols = 4, rows = 4, rotY = 0, col = [0.05, 0.05, 0.055], brokenSeed = 0) {
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, botY + ly, cz - lx * sY + lz * cY];
    const rng = brokenSeed ? mulberry32(brokenSeed) : null;
    const prevLM = this.lightmapEnabled;
    this.lightmapEnabled = false; // Thin mullions stay ultra-crisp in shadow map & SH probes without eating atlas!

    // Outer perimeter frame
    this.addBox(...toW(-w * 0.5, h * 0.5, 0), barThick * 1.5, h, barThick * 1.8, col, 1.0, rotY);
    this.addBox(...toW(w * 0.5, h * 0.5, 0), barThick * 1.5, h, barThick * 1.8, col, 1.0, rotY);
    this.addBox(...toW(0, barThick * 0.75, 0), w, barThick * 1.5, barThick * 1.8, col, 1.0, rotY);
    this.addBox(...toW(0, h - barThick * 0.75, 0), w, barThick * 1.5, barThick * 1.8, col, 1.0, rotY);

    // Interior vertical muntins
    for (let c = 1; c < cols; c++) {
      const lx = -w * 0.5 + (c / cols) * w;
      if (rng && rng() < 0.22) {
        // Snapped crooked half-bar!
        const stubH = h * (0.28 + rng() * 0.35);
        this.addBox(...toW(lx, stubH * 0.5, 0), barThick, stubH, barThick * 1.1, col, 1.0, rotY, (rng() - 0.5) * 0.14, (rng() - 0.5) * 0.14);
      } else {
        this.addBox(...toW(lx, h * 0.5, 0), barThick, h, barThick * 1.1, col, 1.0, rotY);
      }
    }
    // Interior horizontal muntins
    for (let r = 1; r < rows; r++) {
      const ly = (r / rows) * h;
      if (rng && rng() < 0.25) {
        const stubW = w * (0.30 + rng() * 0.35);
        const side = rng() < 0.5 ? -1 : 1;
        this.addBox(...toW(side * (w * 0.5 - stubW * 0.5), ly, 0), stubW, barThick, barThick * 1.1, col, 1.0, rotY, 0, (rng() - 0.5) * 0.10);
      } else {
        this.addBox(...toW(0, ly, 0), w, barThick, barThick * 1.1, col, 1.0, rotY);
      }
    }
    this.lightmapEnabled = prevLM;
  }

  // Corrugated steel sheet (shuttered doors, WWII Anderson shelters, broken roofing!)
  addCorrugatedSheet(cx, cy, cz, w, h, waves = 12, amp = 0.032, col = [0.22, 0.23, 0.24], rotY = 0, rotX = 0, rotZ = 0) {
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const cX = Math.cos(rotX), sX = Math.sin(rotX);
    const cZ = Math.cos(rotZ), sZ = Math.sin(rotZ);
    const xform = (x, y, z) => {
      let x1 = x * cZ - y * sZ, y1 = x * sZ + y * cZ, z1 = z;
      let y2 = y1 * cX - z1 * sX, z2 = y1 * sX + z1 * cX, x2 = x1;
      return [cx + x2 * cY + z2 * sY, cy + y2, cz - x2 * sY + z2 * cY];
    };
    const segs = waves * 3;
    const prevLM = this.lightmapEnabled;
    this.lightmapEnabled = false;
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const x0 = (t0 - 0.5) * w, x1 = (t1 - 0.5) * w;
      const z0 = Math.sin(t0 * waves * Math.PI * 2) * amp;
      const z1 = Math.sin(t1 * waves * Math.PI * 2) * amp;
      const p00 = xform(x0, -h * 0.5, z0);
      const p10 = xform(x1, -h * 0.5, z1);
      const p11 = xform(x1, h * 0.5, z1);
      const p01 = xform(x0, h * 0.5, z0);
      this.addQuadPts(p00, p10, p11, p01, col, 0.8, false, false);
      this.addQuadPts(p10, p00, p01, p11, col, 0.8, false, false);
    }
    this.lightmapEnabled = prevLM;
  }

  // Sculpted liquor bottle (for Club Velour 3-tier backlit onyx bar!)
  addBottle(cx, botY, cz, r = 0.044, bodyH = 0.20, neckH = 0.11, col = [0.14, 0.05, 0.02]) {
    const prevLM = this.lightmapEnabled;
    this.lightmapEnabled = false;
    this.addCylinder(cx, botY, cz, r, r * 0.98, bodyH, 8, col, 1.0, false, false);
    this.addCylinder(cx, botY + bodyH, cz, r * 0.98, r * 0.34, 0.055, 8, col, 1.0, false, false);
    this.addCylinder(cx, botY + bodyH + 0.055, cz, r * 0.34, r * 0.32, neckH, 8, col, 1.0, true, false);
    this.lightmapEnabled = prevLM;
  }

  // Arched portal wall with continuous spandrel UV2 chart (round or Gothic pointed arch!)
  addArchWall(cx, botY, cz, totalW, totalH, depth, archW, springY, archRise, rotY = 0, col = [1, 1, 1], uvScale = 0.38, pointed = false, segs = 12) {
    const cY = Math.cos(rotY), sY = Math.sin(rotY);
    const toW = (lx, ly, lz) => [cx + lx * cY + lz * sY, botY + ly, cz - lx * sY + lz * cY];

    const halfW = totalW * 0.5;
    const halfA = Math.min(archW * 0.5, halfW - 0.15);
    const hz = depth * 0.5;

    const pierW = halfW - halfA;
    if (pierW > 0.05) {
      this.addBox(...toW(-(halfA + pierW * 0.5), totalH * 0.5, 0), pierW, totalH, depth, col, uvScale, rotY);
      this.addBox(...toW(halfA + pierW * 0.5, totalH * 0.5, 0), pierW, totalH, depth, col, uvScale, rotY);
    }

    const curvePt = (t) => {
      const x = lerp(-halfA, halfA, t);
      const u = Math.abs(t * 2 - 1);
      const y = pointed
        ? springY + archRise * Math.pow(1.0 - u * u, 0.65) * (1.0 - 0.18 * u)
        : springY + archRise * Math.sqrt(Math.max(0, 1.0 - u * u));
      return [x, Math.min(y, totalH - 0.08)];
    };

    const spanH = Math.max(0.3, totalH - springY);
    const spanW = halfA * 2;
    const frontStart = this.vCount;
    const fLu = [], fLv = [];
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const [x0, y0] = curvePt(t0);
      const [x1, y1] = curvePt(t1);
      this.addQuadPts(toW(x0, y0, hz), toW(x1, y1, hz), toW(x1, totalH, hz), toW(x0, totalH, hz), col, uvScale, false, false);
      const v0 = clamp((y0 - springY) / spanH, 0, 1);
      const v1 = clamp((y1 - springY) / spanH, 0, 1);
      fLu.push(t0, t1, t1, t0);
      fLv.push(v0, v1, 1, 1);
    }
    if (this.lightmapEnabled && spanW * spanH >= 0.08) {
      this.charts.push({ startV: frontStart, count: segs * 4, w: spanW, h: spanH, lu: fLu, lv: fLv });
    }

    const backStart = this.vCount;
    const bLu = [], bLv = [];
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const [x0, y0] = curvePt(t0);
      const [x1, y1] = curvePt(t1);
      this.addQuadPts(toW(x1, y1, -hz), toW(x0, y0, -hz), toW(x0, totalH, -hz), toW(x1, totalH, -hz), col, uvScale, false, false);
      const v0 = clamp((y0 - springY) / spanH, 0, 1);
      const v1 = clamp((y1 - springY) / spanH, 0, 1);
      bLu.push(1 - t1, 1 - t0, 1 - t0, 1 - t1);
      bLv.push(v1, v0, 1, 1);
    }
    if (this.lightmapEnabled && spanW * spanH >= 0.08) {
      this.charts.push({ startV: backStart, count: segs * 4, w: spanW, h: spanH, lu: bLu, lv: bLv });
    }

    // Intrados soffit (continuous strip chart!) & top cap
    const sofStart = this.vCount;
    const sLu = [], sLv = [];
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const [x0, y0] = curvePt(t0);
      const [x1, y1] = curvePt(t1);
      this.addQuadPts(toW(x0, y0, -hz), toW(x1, y1, -hz), toW(x1, y1, hz), toW(x0, y0, hz), col, uvScale, false, false);
      sLu.push(t0, t1, t1, t0);
      sLv.push(0, 0, 1, 1);
    }
    if (this.lightmapEnabled && spanW * depth >= 0.08) {
      this.charts.push({ startV: sofStart, count: segs * 4, w: spanW * 1.4, h: depth, lu: sLu, lv: sLv });
    }
    for (let i = 0; i < segs; i++) {
      const [x0] = curvePt(i / segs);
      const [x1] = curvePt((i + 1) / segs);
      this.addQuadPts(toW(x0, totalH, hz), toW(x1, totalH, hz), toW(x1, totalH, -hz), toW(x0, totalH, -hz), col, uvScale, false, false);
    }
  }

  // Curved tufted banquette booth with continuous UV2 strips
  addCurvedBanquette(cx, botY, cz, rIn, rOut, seatH, backH, startAng, endAng, segs = 16, col = [1, 1, 1], uvScale = 0.85) {
    const backThick = 0.24;
    const rBackIn = rOut - backThick;
    const arcLen = Math.abs(endAng - startAng) * (0.5 * (rIn + rOut));

    const addStrip = (fn, hWorld) => {
      const startV = this.vCount;
      const lu = [], lv = [];
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs;
        const a0 = lerp(startAng, endAng, t0), a1 = lerp(startAng, endAng, t1);
        fn(Math.cos(a0), Math.sin(a0), Math.cos(a1), Math.sin(a1));
        lu.push(t1, t0, t0, t1);
        lv.push(0, 0, 1, 1);
      }
      if (this.lightmapEnabled && arcLen * hWorld >= 0.08) {
        this.charts.push({ startV, count: segs * 4, w: arcLen, h: hWorld, lu, lv });
      }
    };
    const p = (r, y, c, s) => [cx + c * r, botY + y, cz + s * r];

    addStrip((c0, s0, c1, s1) => this.addQuadPts(p(rIn, 0, c1, s1), p(rIn, 0, c0, s0), p(rIn, seatH, c0, s0), p(rIn, seatH, c1, s1), col, uvScale, false, false), seatH);
    addStrip((c0, s0, c1, s1) => this.addQuadPts(p(rIn, seatH, c1, s1), p(rIn, seatH, c0, s0), p(rBackIn, seatH, c0, s0), p(rBackIn, seatH, c1, s1), col, uvScale, false, false), rBackIn - rIn);
    addStrip((c0, s0, c1, s1) => this.addQuadPts(p(rBackIn, seatH, c1, s1), p(rBackIn, seatH, c0, s0), p(rBackIn, backH, c0, s0), p(rBackIn, backH, c1, s1), col, uvScale, false, false), backH - seatH);
    addStrip((c0, s0, c1, s1) => this.addQuadPts(p(rBackIn, backH, c1, s1), p(rBackIn, backH, c0, s0), p(rOut, backH, c0, s0), p(rOut, backH, c1, s1), col, uvScale, false, false), backThick);
    addStrip((c0, s0, c1, s1) => this.addQuadPts(p(rOut, 0, c0, s0), p(rOut, 0, c1, s1), p(rOut, backH, c1, s1), p(rOut, backH, c0, s0), col, uvScale, false, false), backH);

    for (const [ang, flip] of [[startAng, false], [endAng, true]]) {
      const c = Math.cos(ang), s = Math.sin(ang);
      const pe = (r, y) => [cx + c * r, botY + y, cz + s * r];
      this.addQuadPts(pe(rIn, 0), pe(rOut, 0), pe(rOut, seatH), pe(rIn, seatH), col, uvScale, flip);
      this.addQuadPts(pe(rBackIn, seatH), pe(rOut, seatH), pe(rOut, backH), pe(rBackIn, backH), col, uvScale, flip);
    }
  }

  // Sculpted pleated velvet drape curtain with smooth single UV2 chart per face
  addDrapedCurtain(x0, z0, x1, z1, topY, botY, folds = 9, amp = 0.085, col = [1, 1, 1], uvScale = 0.7) {
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len, nz = dx / len;
    const segsX = folds * 4;
    const segsY = 6;
    const [cr, cg, cb] = col;

    const pt = (u, v) => {
      const wave = Math.sin(u * folds * Math.PI * 2) * amp * (0.65 + 0.55 * v);
      return [lerp(x0, x1, u) + nx * wave, lerp(topY, botY, v), lerp(z0, z1, u) + nz * wave];
    };

    const h = Math.abs(topY - botY);
    const fStart = this.vCount;
    const fLu = [], fLv = [];
    for (let iy = 0; iy < segsY; iy++) {
      const v0 = iy / segsY, v1 = (iy + 1) / segsY;
      for (let ix = 0; ix < segsX; ix++) {
        const u0 = ix / segsX, u1 = (ix + 1) / segsX;
        const p00 = pt(u0, v0), p10 = pt(u1, v0), p11 = pt(u1, v1), p01 = pt(u0, v1);
        this.addQuadPts(p01, p11, p10, p00, [cr, cg, cb], uvScale, false, false);
        fLu.push(u0, u1, u1, u0);
        fLv.push(v1, v1, v0, v0);
      }
    }
    if (this.lightmapEnabled && len * h >= 0.08) {
      this.charts.push({ startV: fStart, count: segsX * segsY * 4, w: len, h, lu: fLu, lv: fLv });
    }
    const bStart = this.vCount;
    const bLu = [], bLv = [];
    for (let iy = 0; iy < segsY; iy++) {
      const v0 = iy / segsY, v1 = (iy + 1) / segsY;
      for (let ix = 0; ix < segsX; ix++) {
        const u0 = ix / segsX, u1 = (ix + 1) / segsX;
        const p00 = pt(u0, v0), p10 = pt(u1, v0), p11 = pt(u1, v1), p01 = pt(u0, v1);
        this.addQuadPts(p11, p01, p00, p10, [cr * 0.92, cg * 0.92, cb * 0.92], uvScale, false, false);
        bLu.push(1 - u1, 1 - u0, 1 - u0, 1 - u1);
        bLv.push(v1, v1, v0, v0);
      }
    }
    if (this.lightmapEnabled && len * h >= 0.08) {
      this.charts.push({ startV: bStart, count: segsX * segsY * 4, w: len, h, lu: bLu, lv: bLv });
    }
  }

  // Faceted sphere (mirror ball / glass chandelier globes)
  addFacetedSphere(cx, cy, cz, radius, latSegs = 12, lonSegs = 20, col = [1, 1, 1]) {
    const prevLM = this.lightmapEnabled;
    this.lightmapEnabled = false;
    const pt = (lat, lon) => {
      const phi = (lat / latSegs) * Math.PI;
      const theta = (lon / lonSegs) * Math.PI * 2;
      const sp = Math.sin(phi);
      return [cx + radius * sp * Math.cos(theta), cy + radius * Math.cos(phi), cz + radius * sp * Math.sin(theta)];
    };
    for (let iy = 0; iy < latSegs; iy++) {
      for (let ix = 0; ix < lonSegs; ix++) {
        const p00 = pt(iy, ix), p10 = pt(iy, ix + 1), p11 = pt(iy + 1, ix + 1), p01 = pt(iy + 1, ix);
        if (iy === 0) this.addQuadPts(p00, p01, p11, p00, col, 1.0, false, false);
        else if (iy === latSegs - 1) this.addQuadPts(p00, p01, p10, p00, col, 1.0, false, false);
        else this.addQuadPts(p01, p11, p10, p00, col, 1.0, false, false);
      }
    }
    this.lightmapEnabled = prevLM;
  }

  // Smooth organic displaced silt/rubble mound with averaged per-vertex normals & continuous top-projected UV2 chart!
  addRubbleMound(cx, baseY, cz, rx, rz, height, seed = 1, col = [1, 1, 1], uvScale = 0.55) {
    const rings = 9, segs = 28;
    const rng = mulberry32(seed);
    const grid = [];
    const uvGrid = [];
    for (let ir = 0; ir <= rings; ir++) {
      const f = ir / rings;
      const pts = [], uvs = [];
      for (let is = 0; is < segs; is++) {
        const ang = (is / segs) * Math.PI * 2;
        const jit = ir === 0 ? 0 : (
          0.84
          + 0.22 * Math.sin(ang * 3 + seed) * Math.cos(ang * 2 - seed * 0.7)
          + 0.09 * Math.sin(ang * 5 - seed * 1.3)
          + (rng() - 0.5) * 0.06
        );
        const rad = f * jit;
        const dx = Math.cos(ang) * rx * rad;
        const dz = Math.sin(ang) * rz * rad;
        const profile = Math.pow(Math.max(0, 1 - f * f), 1.45);
        const lump = 1.0 + 0.12 * Math.sin(dx * 2.4 + seed) * Math.cos(dz * 2.7 - seed);
        const y = baseY + height * profile * (ir === rings ? 0 : lump * (0.94 + 0.12 * rng()));
        pts.push([cx + dx, y, cz + dz]);
        uvs.push([clamp(0.5 + dx / (rx * 2.5), 0.02, 0.98), clamp(0.5 + dz / (rz * 2.5), 0.02, 0.98)]);
      }
      grid.push(pts);
      uvGrid.push(uvs);
    }

    // Emit shared indexed vertices & accumulate smooth area-weighted vertex normals!
    const startV = this.vCount;
    const rowStride = segs;
    const totalV = (rings + 1) * segs;
    const nAcc = new Float32Array(totalV * 3);
    const lu = [], lv = [];
    const [cr, cg, cb] = col;

    for (let ir = 0; ir <= rings; ir++) {
      for (let is = 0; is < segs; is++) {
        const p = grid[ir][is];
        const uv = uvGrid[ir][is];
        this.addVertex(p[0], p[1], p[2], 0, 1, 0, (p[0] - cx) * uvScale, (p[2] - cz) * uvScale, cr, cg, cb);
        lu.push(uv[0]);
        lv.push(uv[1]);
      }
    }

    const accumTri = (ia, ib, ic) => {
      const pa = (startV + ia) * 3, pb = (startV + ib) * 3, pc = (startV + ic) * 3;
      const ux = this.positions[pb] - this.positions[pa];
      const uy = this.positions[pb + 1] - this.positions[pa + 1];
      const uz = this.positions[pb + 2] - this.positions[pa + 2];
      const vx = this.positions[pc] - this.positions[pa];
      const vy = this.positions[pc + 1] - this.positions[pa + 1];
      const vz = this.positions[pc + 2] - this.positions[pa + 2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      for (const k of [ia, ib, ic]) {
        nAcc[k * 3] += nx; nAcc[k * 3 + 1] += ny; nAcc[k * 3 + 2] += nz;
      }
      this.addTri(startV + ia, startV + ib, startV + ic);
    };

    for (let ir = 0; ir < rings; ir++) {
      for (let is = 0; is < segs; is++) {
        const is2 = (is + 1) % segs;
        const a = ir * rowStride + is;
        const b = ir * rowStride + is2;
        const c = (ir + 1) * rowStride + is2;
        const d = (ir + 1) * rowStride + is;
        accumTri(a, b, c);
        accumTri(a, c, d);
      }
    }

    for (let k = 0; k < totalV; k++) {
      const nx = nAcc[k * 3], ny = nAcc[k * 3 + 1], nz = nAcc[k * 3 + 2];
      const len = Math.hypot(nx, ny, nz) || 1;
      const vi = (startV + k) * 3;
      this.normals[vi] = nx / len;
      this.normals[vi + 1] = ny / len;
      this.normals[vi + 2] = nz / len;
    }

    if (this.lightmapEnabled) {
      this.charts.push({ startV, count: totalV, w: rx * 2.2, h: rz * 2.2, lu, lv });
    }
  }

  toArrays() {
    return {
      positions: new Float32Array(this.positions),
      normals: new Float32Array(this.normals),
      uvs: new Float32Array(this.uvs),
      colors: new Float32Array(this.colors),
      indices: new Uint32Array(this.indices),
      charts: this.charts,
    };
  }
}

// Deterministic Skyline Shelf 2D UV2 Lightmap Atlas Packer!
// Assigns every hero architectural chart non-overlapping texel-center-inset UV2 coordinates
// in [0, 1]^2 with 2-texel padding gutters so C++ 4-bounce GI never bleeds across seams!
export function packWorldLightmapUVs(meshes, atlasRes = 640) {
  const allCharts = [];
  for (const bucket of meshes) {
    const vCount = bucket.arrays.positions.length / 3;
    const lmUvs = new Float32Array(vCount * 2);
    lmUvs.fill(-1.0); // Sentinel: fall back to 3D L1 SH probes if not lightmapped
    bucket.arrays.lmUvs = lmUvs;

    const useLM = bucket.lightmap !== false && !bucket.foliage && !bucket.emissive && !bucket.dynamicSpinPos && !bucket.decal && !bucket.skyline;
    if (!useLM || !bucket.arrays.charts?.length) continue;

    for (const ch of bucket.arrays.charts) {
      allCharts.push({ bucket, ch, area: ch.w * ch.h });
    }
  }
  if (!allCharts.length) return { packedCharts: 0, texelsPerMeter: 0 };

  // Sort tallest / largest charts first for high shelf-packing efficiency
  const pad = 2;
  const tryPack = (tpm) => {
    const items = allCharts.map((entry, idx) => {
      let pw = Math.max(4, Math.min(atlasRes - pad * 2, Math.ceil(entry.ch.w * tpm)));
      let ph = Math.max(4, Math.min(atlasRes - pad * 2, Math.ceil(entry.ch.h * tpm)));
      let rot = false;
      if (ph > pw) {
        // Rotate wide-side horizontal to pack shelves tightly!
        const tmp = pw; pw = ph; ph = tmp;
        rot = true;
      }
      return { idx, pw, ph, rot };
    });
    items.sort((a, b) => (b.ph - a.ph) || (b.pw - a.pw));

    const placed = new Array(items.length);
    let curX = pad;
    let curY = pad;
    let rowH = 0;

    for (const it of items) {
      if (curX + it.pw + pad > atlasRes) {
        curX = pad;
        curY += rowH + pad;
        rowH = 0;
      }
      if (curY + it.ph + pad > atlasRes) return null;
      placed[it.idx] = { x: curX, y: curY, w: it.pw, h: it.ph, rot: it.rot };
      curX += it.pw + pad;
      if (it.ph > rowH) rowH = it.ph;
    }
    return placed;
  };

  // Binary search maximum texels-per-meter that fits cleanly inside atlasRes x atlasRes
  let lo = 1.5, hi = 36.0;
  let bestPlaced = null;
  let bestTpm = lo;
  for (let iter = 0; iter < 16; iter++) {
    const mid = (lo + hi) * 0.5;
    const res = tryPack(mid);
    if (res) {
      bestPlaced = res;
      bestTpm = mid;
      lo = mid;
    } else {
      hi = mid;
    }
  }
  if (!bestPlaced) bestPlaced = tryPack(1.0);
  if (!bestPlaced) return { packedCharts: 0, texelsPerMeter: 0 };

  for (let i = 0; i < allCharts.length; i++) {
    const { bucket, ch } = allCharts[i];
    const rect = bestPlaced[i];
    const lmUvs = bucket.arrays.lmUvs;
    for (let k = 0; k < ch.count; k++) {
      const vi = (ch.startV + k) * 2;
      const uLoc = ch.lu[k];
      const vLoc = ch.lv[k];
      const uu = rect.rot ? vLoc : uLoc;
      const vv = rect.rot ? uLoc : vLoc;
      // Half-texel center inset inside [rect.x, rect.x + rect.w] guarantees zero seam bleed!
      lmUvs[vi] = (rect.x + 0.5 + uu * Math.max(rect.w - 1.0, 0.01)) / atlasRes;
      lmUvs[vi + 1] = (rect.y + 0.5 + vv * Math.max(rect.h - 1.0, 0.01)) / atlasRes;
    }
  }

  return { packedCharts: allCharts.length, texelsPerMeter: bestTpm };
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
