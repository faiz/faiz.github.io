// Realistic First-Person Body-Cam Walking Controller for Sylva:
// - Desktop: Pointer-lock mouse look + click-drag fallback, WASD + Shift pace + C crouch + F lantern
// - Mobile: Simultaneous dual-thumb controls (left virtual analog joystick + right independent touch-ID drag look + crouch toggle)
// - Organic body-cam stride bob, micro camera roll on turns & steps, gentle standing breathing sway
// - Circle collision sliding against tree trunks & boulders + walkable stepping stones & mossy nurse logs
// - Surface material query for surface-aware spatial footsteps (duff, moss, stone, wood, water)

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
    this.colliders = layout?.colliders || [];
    this.steppingStones = layout?.steppingStones || [];
    this.logs = layout?.logs || [];
    this.navigation = null;
    this.vistas = VISTAS;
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

    this.bodyCamStrength = 1.0;
    this.isLocked = false;
    this.isDragging = false;
    this.isActive = false;

    this.keys = new Set();
    // Analog mobile touch state (simultaneous with touch look!)
    this.touchFwd = 0;
    this.touchRight = 0;
    this.touchCrouch = false;
    this._lookTouchId = null;
    this._lookLastX = 0;
    this._lookLastY = 0;

    this.stridePhase = 0;
    this.lastStepHalf = 0;
    this.camRoll = 0;
    this.lastYaw = 0;

    this._bindEvents();
    this.goToVista(this.vistas[0].id);
  }

  setWorld(world, vistas) {
    this.vistas = vistas || world.vistas || VISTAS;
    this.navigation = world.navigation || null;
    this.colliders = world.layout?.colliders || [];
    this.steppingStones = world.layout?.steppingStones || [];
    this.logs = world.layout?.logs || [];
    this.resetTouchState();
    this.goToVista(this.vistas[0].id);
  }

  setTouchMove(fwd, right) {
    this.touchFwd = clamp(fwd, -1, 1);
    this.touchRight = clamp(right, -1, 1);
  }

  setTouchCrouch(on) {
    this.touchCrouch = !!on;
  }

  resetTouchState() {
    this.touchFwd = 0;
    this.touchRight = 0;
    this._lookTouchId = null;
    this.isDragging = false;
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
      this.resetTouchState();
    });

    document.addEventListener('pointerlockchange', () => {
      this.isLocked = document.pointerLockElement === this.dom;
      this.onPointerLockChange(this.isLocked);
    });

    this.dom.addEventListener('mousedown', (e) => {
      if (!this.isActive || e.button !== 0) return;
      const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (isTouch) return;
      this.isDragging = true;
      if (!this.isLocked && this.dom.requestPointerLock) {
        try {
          const res = this.dom.requestPointerLock();
          if (res && typeof res.catch === 'function') res.catch(() => {});
        } catch {}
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

    // Multi-touch look on canvas (tracks specific touch.identifier so left-thumb joystick works simultaneously!)
    this.dom.addEventListener('touchstart', (e) => {
      if (!this.isActive) return;
      e.preventDefault();
      if (this._lookTouchId !== null) return;
      for (const touch of e.changedTouches) {
        this._lookTouchId = touch.identifier;
        this._lookLastX = touch.clientX;
        this._lookLastY = touch.clientY;
        break;
      }
    }, { passive: false });

    this.dom.addEventListener('touchmove', (e) => {
      if (!this.isActive || this._lookTouchId === null) return;
      e.preventDefault();
      for (const touch of e.changedTouches) {
        if (touch.identifier === this._lookTouchId) {
          const dx = touch.clientX - this._lookLastX;
          const dy = touch.clientY - this._lookLastY;
          this._lookLastX = touch.clientX;
          this._lookLastY = touch.clientY;
          // Natural smooth touch-look sensitivity
          this.targetYaw -= dx * 0.0052;
          this.targetPitch = clamp(this.targetPitch - dy * 0.0046, -1.25, 1.32);
          break;
        }
      }
    }, { passive: false });

    const endLookTouch = (e) => {
      for (const touch of e.changedTouches) {
        if (touch.identifier === this._lookTouchId) {
          this._lookTouchId = null;
          break;
        }
      }
    };
    this.dom.addEventListener('touchend', endLookTouch, { passive: true });
    this.dom.addEventListener('touchcancel', endLookTouch, { passive: true });
  }

  requestLock() {
    this.isActive = true;
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch && this.dom.requestPointerLock) {
      try {
        const res = this.dom.requestPointerLock();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {}
    }
  }

  getGroundInfo(x, z, curY = this.pos.y) {
    if (this.navigation) {
      return this.navigation.getGroundInfo(x, z, curY);
    }

    let h = getTerrainHeight(x, z);
    let surface = 'duff';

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
    const v = this.vistas.find((item) => item.id === vistaId) || this.vistas[0];
    const hintY = v.startY ?? 0;
    const ground = this.getGroundInfo(v.pos[0], v.pos[1], hintY);
    const startY = v.startY !== undefined ? v.startY : ground.y;
    this.pos.set(v.pos[0], startY, v.pos[1]);
    this.vel.set(0, 0, 0);

    this.vistaEyeH = v.eyeH !== undefined ? v.eyeH : this.eyeHeightStand;
    this.currentEyeH = this.vistaEyeH;
    const eyeY = startY + this.currentEyeH;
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

    const lookSmooth = 1.0 - Math.exp(-stepDt * (this.bodyCamStrength > 0.1 ? 18.0 : 40.0));
    this.yaw += (this.targetYaw - this.yaw) * lookSmooth;
    this.pitch += (this.targetPitch - this.pitch) * lookSmooth;

    let fwdInput = 0;
    let rightInput = 0;
    if (this.isActive) {
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwdInput += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwdInput -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) rightInput += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) rightInput -= 1;

      // Blend analog touch joystick cleanly with keyboard input
      fwdInput = clamp(fwdInput + this.touchFwd, -1, 1);
      rightInput = clamp(rightInput + this.touchRight, -1, 1);
    }

    const crouching = this.isActive && (this.keys.has('KeyC') || this.touchCrouch);
    const inputMag = Math.min(1.0, Math.hypot(fwdInput, rightInput));
    // Full joystick tilt (> 0.88) or Shift gives smooth brisk walking pace
    const briskKey = this.isActive && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'));
    const briskTouch = Math.hypot(this.touchFwd, this.touchRight) > 0.88;
    const brisk = (briskKey || briskTouch) && !crouching;
    const maxSpeed = crouching ? 1.55 : brisk ? 4.15 : 2.65;

    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    let wishX = -sinY * fwdInput + cosY * rightInput;
    let wishZ = -cosY * fwdInput - sinY * rightInput;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 0.001) {
      // Preserve analog stick magnitude for slow strolling vs full stride
      const scale = inputMag / wishLen;
      wishX *= scale;
      wishZ *= scale;
    }

    const accel = wishLen > 0.001 ? 11.0 : 9.0;
    const blend = 1.0 - Math.exp(-stepDt * accel);
    this.vel.x = lerp(this.vel.x, wishX * maxSpeed, blend);
    this.vel.z = lerp(this.vel.z, wishZ * maxSpeed, blend);

    let nextX = this.pos.x + this.vel.x * stepDt;
    let nextZ = this.pos.z + this.vel.z * stepDt;

    const playerR = 0.42;
    if (this.navigation) {
      const resolved = this.navigation.collide(nextX, nextZ, this.pos.y, playerR);
      nextX = resolved.x;
      nextZ = resolved.z;
    } else {
      const rad = Math.hypot(nextX, nextZ);
      if (rad > PLAY_RADIUS) {
        nextX *= PLAY_RADIUS / rad;
        nextZ *= PLAY_RADIUS / rad;
      }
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
    }

    const ground = this.getGroundInfo(nextX, nextZ, this.pos.y);
    this.pos.x = nextX;
    this.pos.z = nextZ;
    this.pos.y = lerp(this.pos.y, ground.y, 1.0 - Math.exp(-stepDt * 14.0));

    const speed = Math.hypot(this.vel.x, this.vel.z);
    if (speed > 0.25) this.vistaEyeH = this.eyeHeightStand;
    const targetEye = crouching ? this.eyeHeightCrouch : (this.vistaEyeH ?? this.eyeHeightStand);
    this.currentEyeH = lerp(this.currentEyeH, targetEye, 1.0 - Math.exp(-stepDt * 10.0));

    const moveFactor = clamp(speed / 2.6, 0, 1.35);
    if (speed > 0.25) {
      const cadence = brisk ? 9.6 : crouching ? 5.6 : 7.4;
      this.stridePhase += stepDt * cadence;
      const halfStep = Math.floor(this.stridePhase / Math.PI);
      if (halfStep !== this.lastStepHalf) {
        this.lastStepHalf = halfStep;
        this.onFootstep(ground.surface, clamp(speed / 4.0, 0.35, 1.0));
      }
    }

    const yawRate = clamp((this.yaw - this.lastYaw) / Math.max(stepDt, 0.005), -4, 4);
    this.lastYaw = this.yaw;
    const stepRoll = Math.sin(this.stridePhase) * 0.011 * moveFactor;
    const turnRoll = -yawRate * 0.0085 - rightInput * 0.012;
    this.camRoll = lerp(this.camRoll, (stepRoll + turnRoll) * this.bodyCamStrength, 1.0 - Math.exp(-stepDt * 9.0));

    this._applyCameraTransform(time, moveFactor);
  }

  _applyCameraTransform(time, moveFactor) {
    const bc = this.bodyCamStrength;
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
