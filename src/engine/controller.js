// Realistic First-Person Body-Cam Walking Controller for Sylva:
// - Pointer-lock mouse look + graceful click-drag fallback when pointer isn't locked
// - Smooth WASD walking + Shift brisk pace + C crouch (inspect mushrooms, moss & ferns up close!)
// - Authentic organic body-cam stride bob, micro camera roll on turns & steps, gentle standing breath sway
// - Circle collision sliding against tree trunks & boulders + walkable stepping stones & nurse logs
// - Surface material query for surface-aware spatial footsteps (duff, moss, stone, wood, water!)

import * as THREE from 'three';
import {
  PLAY_RADIUS,
  WATER_Y,
  VISTAS,
  clamp,
  lerp,
  getTerrainHeight,
  getTerrainMaterials,
} from '../world/terrainMath.js';

export class BodyCamController {
  constructor(camera, domElement, layout, callbacks = {}) {
    this.camera = camera;
    this.dom = domElement;
    this.colliders = layout.colliders;
    this.steppingStones = layout.steppingStones;
    this.logs = layout.logs;
    this.onFootstep = callbacks.onFootstep || (() => {});
    this.onPointerLockChange = callbacks.onPointerLockChange || (() => {});
    this.onToggleFlashlight = callbacks.onToggleFlashlight || (() => {});

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.targetYaw = 0;
    this.targetPitch = 0;

    this.eyeHeightStand = 1.62;
    this.eyeHeightCrouch = 0.86;
    this.currentEyeH = this.eyeHeightStand;

    this.bodyCamStrength = 1.0; // 0 = tripod smooth, 1 = natural organic body-cam feel
    this.isLocked = false;
    this.isDragging = false;
    this.isActive = false;

    this.keys = new Set();
    this.stridePhase = 0;
    this.lastStepHalf = 0;
    this.camRoll = 0;
    this.lastYaw = 0;

    this._bindEvents();
    this.goToVista(VISTAS[0].id);
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyC', 'Space'].includes(code)) {
        this.keys.add(code);
      }
      if (code === 'KeyF' && this.isActive) {
        this.onToggleFlashlight();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.isDragging = false;
    });

    document.addEventListener('pointerlockchange', () => {
      this.isLocked = document.pointerLockElement === this.dom;
      this.onPointerLockChange(this.isLocked);
    });

    this.dom.addEventListener('mousedown', (e) => {
      if (!this.isActive || e.button !== 0) return;
      this.isDragging = true;
      if (!this.isLocked && this.dom.requestPointerLock) {
        try { this.dom.requestPointerLock(); } catch {}
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isActive) return;
      if (!this.isLocked && !this.isDragging) return;
      const sens = this.isLocked ? 0.0021 : 0.0034;
      this.targetYaw -= e.movementX * sens;
      this.targetPitch = clamp(this.targetPitch - e.movementY * sens, -1.32, 1.36);
    });

    // Mobile / touch look fallback
    let lastTouch = null;
    this.dom.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    this.dom.addEventListener('touchmove', (e) => {
      if (!this.isActive || !lastTouch || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastTouch.x;
      const dy = e.touches[0].clientY - lastTouch.y;
      lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      this.targetYaw -= dx * 0.0045;
      this.targetPitch = clamp(this.targetPitch - dy * 0.0045, -1.25, 1.3);
    }, { passive: true });
    this.dom.addEventListener('touchend', () => { lastTouch = null; });
  }

  requestLock() {
    this.isActive = true;
    if (this.dom.requestPointerLock) {
      try {
        const res = this.dom.requestPointerLock();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {}
    }
  }

  // Computes exact walkable foot elevation including stepping stones & shallow stream wading
  getGroundInfo(x, z) {
    let h = getTerrainHeight(x, z);
    let surface = 'duff';

    // Check creek stepping stones so player walks cleanly dry-footed across Moss Creek!
    for (const st of this.steppingStones) {
      const dx = (x - st.x) / (st.rx * 1.15);
      const dz = (z - st.z) / (st.rz * 1.15);
      if (dx * dx + dz * dz < 1.0) {
        const stoneTop = st.y + st.ry * 0.56;
        if (stoneTop > h) {
          h = stoneTop;
          surface = 'stone';
        }
      }
    }

    // Check mossy nurse logs (walkable if crossing over!)
    for (const log of this.logs) {
      const lx = log.end[0] - log.start[0];
      const lz = log.end[2] - log.start[2];
      const len2 = lx * lx + lz * lz;
      const t = clamp(((x - log.start[0]) * lx + (z - log.start[2]) * lz) / len2, 0, 1);
      const cx = log.start[0] + lx * t;
      const cz = log.start[2] + lz * t;
      const rad = lerp(log.radiusStart, log.radiusEnd, t);
      if (Math.hypot(x - cx, z - cz) < rad * 1.1) {
        const logTop = lerp(log.start[1], log.end[1], t) + Math.sin(t * Math.PI) * 0.14 + rad * 0.92;
        if (logTop > h) {
          h = logTop;
          surface = 'wood';
        }
      }
    }

    if (surface === 'duff') {
      if (h < WATER_Y + 0.04) {
        // Gentle knee-deep wading limit in Emerald Pool
        h = Math.max(h, WATER_Y - 0.58);
        surface = 'water';
      } else {
        const m = getTerrainMaterials(x, z, h);
        if (m.rock > 0.48) surface = 'stone';
        else if (m.moss > 0.45) surface = 'moss';
        else surface = 'duff';
      }
    }
    return { y: h, surface };
  }

  goToVista(vistaId) {
    const v = VISTAS.find((item) => item.id === vistaId) || VISTAS[0];
    const ground = this.getGroundInfo(v.pos[0], v.pos[1]);
    this.pos.set(v.pos[0], ground.y, v.pos[1]);
    this.vel.set(0, 0, 0);

    const eyeY = ground.y + this.eyeHeightStand;
    const dx = v.lookAt[0] - v.pos[0];
    const dy = v.lookAt[1] - eyeY;
    const dz = v.lookAt[2] - v.pos[1];
    this.targetYaw = Math.atan2(-dx, -dz);
    this.targetPitch = clamp(Math.atan2(dy, Math.hypot(dx, dz)), -1.1, 1.1);
    this.yaw = this.targetYaw;
    this.pitch = this.targetPitch;
    this.lastYaw = this.yaw;
    this._applyCameraTransform(0, 0);
  }

  update(dt, time) {
    const stepDt = Math.min(dt, 0.05);

    // Smooth look damping (organic camera inertia, crisp yet weighty like a chest/body rig)
    const lookSmooth = 1.0 - Math.exp(-stepDt * (this.bodyCamStrength > 0.1 ? 18.0 : 40.0));
    this.yaw += (this.targetYaw - this.yaw) * lookSmooth;
    this.pitch += (this.targetPitch - this.pitch) * lookSmooth;

    // Movement input
    let fwdInput = 0;
    let rightInput = 0;
    if (this.isActive) {
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwdInput += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwdInput -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) rightInput += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) rightInput -= 1;
    }

    const crouching = this.isActive && this.keys.has('KeyC');
    const brisk = this.isActive && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) && !crouching;
    const maxSpeed = crouching ? 1.55 : brisk ? 4.35 : 2.55;

    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    let wishX = -sinY * fwdInput + cosY * rightInput;
    let wishZ = -cosY * fwdInput - sinY * rightInput;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 0.001) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Smooth acceleration & friction
    const accel = wishLen > 0.001 ? 11.0 : 9.0;
    const blend = 1.0 - Math.exp(-stepDt * accel);
    this.vel.x = lerp(this.vel.x, wishX * maxSpeed, blend);
    this.vel.z = lerp(this.vel.z, wishZ * maxSpeed, blend);

    let nextX = this.pos.x + this.vel.x * stepDt;
    let nextZ = this.pos.z + this.vel.z * stepDt;

    // Gentle play-valley perimeter boundary
    const rad = Math.hypot(nextX, nextZ);
    if (rad > PLAY_RADIUS) {
      nextX *= PLAY_RADIUS / rad;
      nextZ *= PLAY_RADIUS / rad;
    }

    // Smooth circle collision sliding against ancient trunks & large mossy boulders
    const playerR = 0.42;
    for (let iter = 0; iter < 2; iter++) {
      for (const c of this.colliders) {
        const dx = nextX - c.x;
        const dz = nextZ - c.z;
        const minD = c.r + playerR;
        const d2 = dx * dx + dz * dz;
        if (d2 < minD * minD && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const push = minD - d;
          nextX += (dx / d) * push;
          nextZ += (dz / d) * push;
        }
      }
    }

    const ground = this.getGroundInfo(nextX, nextZ);
    this.pos.x = nextX;
    this.pos.z = nextZ;
    this.pos.y = lerp(this.pos.y, ground.y, 1.0 - Math.exp(-stepDt * 14.0));

    // Crouch eye height smoothing
    const targetEye = crouching ? this.eyeHeightCrouch : this.eyeHeightStand;
    this.currentEyeH = lerp(this.currentEyeH, targetEye, 1.0 - Math.exp(-stepDt * 10.0));

    // Stride bob & natural footstep foley trigger!
    const speed = Math.hypot(this.vel.x, this.vel.z);
    const moveFactor = clamp(speed / 2.6, 0, 1.35);
    if (speed > 0.25) {
      const cadence = brisk ? 9.8 : crouching ? 5.6 : 7.4;
      this.stridePhase += stepDt * cadence;
      const halfStep = Math.floor(this.stridePhase / Math.PI);
      if (halfStep !== this.lastStepHalf) {
        this.lastStepHalf = halfStep;
        this.onFootstep(ground.surface, clamp(speed / 4.0, 0.35, 1.0));
      }
    }

    // Subtle body-cam roll on yaw turn + lateral step weight transfer
    const yawRate = clamp((this.yaw - this.lastYaw) / Math.max(stepDt, 0.005), -4, 4);
    this.lastYaw = this.yaw;
    const stepRoll = Math.sin(this.stridePhase) * 0.011 * moveFactor;
    const turnRoll = -yawRate * 0.0085 - rightInput * 0.012;
    this.camRoll = lerp(this.camRoll, (stepRoll + turnRoll) * this.bodyCamStrength, 1.0 - Math.exp(-stepDt * 9.0));

    this._applyCameraTransform(time, moveFactor);
  }

  _applyCameraTransform(time, moveFactor) {
    const bc = this.bodyCamStrength;
    // Standing gentle human breathing + organic walking heel-strike bob
    const breathY = Math.sin(time * 1.45) * 0.012 * bc;
    const breathPitch = Math.cos(time * 1.15) * 0.003 * bc;
    const bobY = (Math.abs(Math.sin(this.stridePhase)) * -0.052 + Math.sin(this.stridePhase * 2.0) * 0.012) * moveFactor * bc;
    const bobSway = Math.cos(this.stridePhase) * 0.024 * moveFactor * bc;
    const stepPitch = Math.sin(this.stridePhase * 2.0) * 0.008 * moveFactor * bc;

    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    this.camera.position.set(
      this.pos.x + rightX * bobSway,
      this.pos.y + this.currentEyeH + breathY + bobY,
      this.pos.z + rightZ * bobSway
    );

    const euler = new THREE.Euler(this.pitch + breathPitch + stepPitch, this.yaw, this.camRoll, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);
  }
}
