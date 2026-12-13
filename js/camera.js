// Smooth critically-damped orbit & zoom camera supporting mouse drag, wheel,
// single-finger touch orbit, two-finger touch pinch, and planar reflection view matrices.

import { mat4LookAt, mat4Perspective, mat4Multiply, mat4Invert, vec3Normalize, vec3Cross } from './math.js';

function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
}

// Heroic panoramic valley overlook: ~38% mirror tarn & rocks, ~18% snow-capped alpine peaks, ~44% volumetric sky & clouds!
const DEFAULT_STATE = {
    yaw: -0.28,
    pitch: 0.095,
    radius: 30.5,
    targetX: 0.6,
    targetY: 2.2,
    targetZ: -3.5,
};

export class OrbitCamera {
    constructor(canvas) {
        this.canvas = canvas;
        this.fovDeg = 50.0;
        this.fovRad = (this.fovDeg * Math.PI) / 180.0;
        this.near = 0.25;
        this.far = 420.0;

        this.yaw = DEFAULT_STATE.yaw;
        this.pitch = DEFAULT_STATE.pitch;
        this.radius = DEFAULT_STATE.radius;
        this.target = [DEFAULT_STATE.targetX, DEFAULT_STATE.targetY, DEFAULT_STATE.targetZ];

        this.targetYaw = this.yaw;
        this.targetPitch = this.pitch;
        this.targetRadius = this.radius;

        this.pos = [0, 5, 22];
        this.lookAt = [0, 6, -4];
        this.forward = [0, 0, -1];
        this.right = [1, 0, 0];
        this.up = [0, 1, 0];

        this.viewMat = null;
        this.projMat = null;
        this.viewProjMat = null;
        this.invViewProjMat = null;

        this.reflPos = [0, -5, 22];
        this.reflViewProjMat = null;
        this.reflInvViewProjMat = null;

        this.pointers = new Map();
        this.isDragging = false;
        this.lastPointer = null;
        this.lastPinchDist = null;
        this.idleTime = 0.0;
        this.userInteracted = false;

        this._computeBasis(16 / 9);
        this._bindEvents();
    }

    reset() {
        this.targetYaw = DEFAULT_STATE.yaw;
        this.targetPitch = DEFAULT_STATE.pitch;
        this.targetRadius = DEFAULT_STATE.radius;
        this.idleTime = 0.0;
        this.userInteracted = false;
    }

    setView(yaw, pitch, radius) {
        this.targetYaw = yaw;
        this.targetPitch = clamp(pitch, 0.045, 0.72);
        this.targetRadius = clamp(radius, 12.0, 48.0);
        this.userInteracted = true;
    }

    update(dt, aspect = 16 / 9) {
        if (!this.isDragging && !this.userInteracted) {
            this.idleTime += dt;
            this.targetYaw = DEFAULT_STATE.yaw + Math.sin(this.idleTime * 0.14) * 0.085;
            this.targetPitch = DEFAULT_STATE.pitch + Math.sin(this.idleTime * 0.09 + 0.7) * 0.012;
        }

        const damp = 1.0 - Math.exp(-dt * 8.5);
        this.yaw += (this.targetYaw - this.yaw) * damp;
        this.pitch += (this.targetPitch - this.pitch) * damp;
        this.radius += (this.targetRadius - this.radius) * damp;

        this._computeBasis(aspect);
    }

    _computeBasis(aspect) {
        const cosP = Math.cos(this.pitch);
        const sinP = Math.sin(this.pitch);
        const sinY = Math.sin(this.yaw);
        const cosY = Math.cos(this.yaw);

        const px = this.target[0] + sinY * cosP * this.radius;
        const pz = this.target[2] + cosY * cosP * this.radius;
        const distFromLake = Math.hypot(px * 0.65, pz * 0.52);
        const minSafeY = 1.75 + Math.max(0.0, distFromLake - 17.0) * 0.20;
        const py = Math.max(this.target[1] + sinP * this.radius, minSafeY);

        this.pos = [px, py, pz];

        // Gentle +4.5° level-to-upward panoramic gaze reveals the grand alpine skyline & volumetric cloud deck!
        const lookY = this.target[1] + 5.6 - this.pitch * 5.0;
        this.lookAt = [this.target[0], lookY, this.target[2]];

        this.forward = vec3Normalize([
            this.lookAt[0] - px,
            this.lookAt[1] - py,
            this.lookAt[2] - pz,
        ]);
        this.right = vec3Normalize(vec3Cross(this.forward, [0.0, 1.0, 0.0]));
        this.up = vec3Normalize(vec3Cross(this.right, this.forward));

        this.projMat = mat4Perspective(this.fovRad, aspect, this.near, this.far);
        this.viewMat = mat4LookAt(this.pos, this.lookAt, [0.0, 1.0, 0.0]);
        this.viewProjMat = mat4Multiply(this.projMat, this.viewMat);
        this.invViewProjMat = mat4Invert(this.viewProjMat);

        // Mirrored camera across lake plane y = 0.0 for crisp perspective-accurate planar reflections
        this.reflPos = [px, -py, pz];
        const reflLook = [this.lookAt[0], -this.lookAt[1], this.lookAt[2]];
        const reflView = mat4LookAt(this.reflPos, reflLook, [0.0, 1.0, 0.0]);
        this.reflViewProjMat = mat4Multiply(this.projMat, reflView);
        this.reflInvViewProjMat = mat4Invert(this.reflViewProjMat);
    }

    _bindEvents() {
        const el = this.canvas;

        el.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            el.setPointerCapture(e.pointerId);
            this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            this.isDragging = true;
            this.userInteracted = true;

            if (this.pointers.size === 1) {
                this.lastPointer = { x: e.clientX, y: e.clientY };
                this.lastPinchDist = null;
            } else if (this.pointers.size === 2) {
                this.lastPinchDist = this._pinchDistance();
            }
        });

        el.addEventListener('pointermove', (e) => {
            if (!this.pointers.has(e.pointerId)) return;
            this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (this.pointers.size === 1 && this.lastPointer) {
                const dx = e.clientX - this.lastPointer.x;
                const dy = e.clientY - this.lastPointer.y;
                this.lastPointer = { x: e.clientX, y: e.clientY };

                const sens = e.pointerType === 'touch' ? 0.0058 : 0.0046;
                this.targetYaw -= dx * sens;
                this.targetPitch = clamp(this.targetPitch + dy * sens, 0.055, 0.72);
            } else if (this.pointers.size === 2) {
                const dist = this._pinchDistance();
                if (this.lastPinchDist !== null && dist > 1.0) {
                    const ratio = this.lastPinchDist / dist;
                    this.targetRadius = clamp(this.targetRadius * ratio, 12.0, 46.0);
                }
                this.lastPinchDist = dist;
            }
        });

        const releasePointer = (e) => {
            this.pointers.delete(e.pointerId);
            if (this.pointers.size === 0) {
                this.isDragging = false;
                this.lastPointer = null;
                this.lastPinchDist = null;
            } else if (this.pointers.size === 1) {
                const rem = this.pointers.values().next().value;
                this.lastPointer = { x: rem.x, y: rem.y };
                this.lastPinchDist = null;
            }
        };

        el.addEventListener('pointerup', releasePointer);
        el.addEventListener('pointercancel', releasePointer);

        el.addEventListener(
            'wheel',
            (e) => {
                e.preventDefault();
                this.userInteracted = true;
                const delta = clamp(e.deltaY, -120, 120);
                this.targetRadius = clamp(this.targetRadius * (1.0 + delta * 0.0012), 12.0, 46.0);
            },
            { passive: false }
        );

        el.addEventListener('dblclick', () => this.reset());
    }

    _pinchDistance() {
        const pts = Array.from(this.pointers.values());
        if (pts.length < 2) return 0;
        return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
}
