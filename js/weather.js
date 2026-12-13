// Interactive weather preset definitions, smooth physical state interpolation,
// diagonal raking solar ephemeris, and realistic multi-stroke storm lightning controller.

export const WEATHER_PRESETS = {
    golden: {
        id: 'golden',
        label: 'Golden Hour',
        shortLabel: 'Golden',
        defaultSunElevation: 11.5,
        overcast: 0.04,
        rain: 0.0,
        snow: 0.0,
        wetness: 0.04,
        fogDensity: 0.22,
        cloudCoverage: 0.42,
        cloudDarkness: 0.08,
        windStrength: 0.18,
        godRayStrength: 0.92,
        bloomIntensity: 0.14,
        exposureBias: -0.10,
    },
    overcast: {
        id: 'overcast',
        label: 'Overcast Mist',
        shortLabel: 'Overcast',
        defaultSunElevation: 30.0,
        overcast: 0.86,
        rain: 0.0,
        snow: 0.0,
        wetness: 0.34,
        fogDensity: 0.62,
        cloudCoverage: 0.80,
        cloudDarkness: 0.34,
        windStrength: 0.32,
        godRayStrength: 0.25,
        bloomIntensity: 0.09,
        exposureBias: 0.04,
    },
    rainstorm: {
        id: 'rainstorm',
        label: 'Rainstorm',
        shortLabel: 'Storm',
        defaultSunElevation: 22.0,
        overcast: 0.92,
        rain: 1.0,
        snow: 0.0,
        wetness: 1.0,
        fogDensity: 0.44,
        cloudCoverage: 0.90,
        cloudDarkness: 0.86,
        windStrength: 0.92,
        godRayStrength: 0.12,
        bloomIntensity: 0.18,
        exposureBias: 0.22,
    },
    winter: {
        id: 'winter',
        label: 'Winter Dusk',
        shortLabel: 'Winter',
        defaultSunElevation: 5.5,
        overcast: 0.20,
        rain: 0.0,
        snow: 1.0,
        wetness: 0.02,
        fogDensity: 0.28,
        cloudCoverage: 0.54,
        cloudDarkness: 0.20,
        windStrength: 0.36,
        godRayStrength: 0.65,
        bloomIntensity: 0.15,
        exposureBias: 0.06,
    },
};

export const WEATHER_ORDER = ['golden', 'overcast', 'rainstorm', 'winter'];

const BLEND_KEYS = [
    'overcast',
    'rain',
    'snow',
    'wetness',
    'fogDensity',
    'cloudCoverage',
    'cloudDarkness',
    'windStrength',
    'godRayStrength',
    'bloomIntensity',
    'exposureBias',
];

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
}

function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
}

export class WeatherController {
    constructor(initialPreset = 'golden') {
        const preset = WEATHER_PRESETS[initialPreset] || WEATHER_PRESETS.golden;
        this.activeId = preset.id;
        this.target = { ...preset };
        this.current = { ...preset };

        this.sunElevation = preset.defaultSunElevation;
        this.targetSunElevation = preset.defaultSunElevation;
        this.sunElevationManual = false;

        // Lightning simulation state (anchored clearly above the far peaks in the open storm sky!)
        this.lightningTimer = 2.4;
        this.lightningAge = 99.0;
        this.lightningDuration = 0.78;
        this.lightningPos = [16.0, 46.0, -58.0];
        this.lightningSeed = 1.0;
        this.lightningFlash = 0.0;
        this.lightningStrikeCount = 0;

        this.sunDir = [0.4, 0.2, -0.88];
        this.sunColor = [2.6, 1.4, 0.6];
        this.skyTint = [0.6, 0.7, 0.85];

        this._updateSunAndSky();
    }

    setPreset(presetId, syncSunElevation = true) {
        const preset = WEATHER_PRESETS[presetId];
        if (!preset) return;
        this.activeId = preset.id;
        this.target = { ...preset };

        if (syncSunElevation) {
            this.targetSunElevation = preset.defaultSunElevation;
            this.sunElevationManual = false;
        }

        if (presetId === 'rainstorm') {
            this.lightningTimer = Math.min(this.lightningTimer, 1.35);
        }
    }

    setSunElevation(deg) {
        const clamped = clamp(deg, -8.0, 68.0);
        this.targetSunElevation = clamped;
        this.sunElevation = clamped;
        this.sunElevationManual = true;
        this._updateSunAndSky();
    }

    triggerLightning() {
        this.lightningStrikeCount += 1;
        this.lightningAge = 0.0;
        this.lightningDuration = 0.95 + Math.random() * 0.25;
        this.lightningSeed = 1.0 + this.lightningStrikeCount * 13.71 + Math.random() * 7.0;

        // Dramatic visible cloud-to-peak lightning bolts framed squarely in the open storm sky!
        const spots = [
            [14.0, 46.0, -72.0],
            [-14.0, 44.0, -74.0],
            [2.0, 48.0, -78.0],
            [28.0, 42.0, -56.0],
            [-24.0, 42.0, -58.0],
        ];
        const spot = spots[this.lightningStrikeCount % spots.length];
        this.lightningPos = [
            spot[0] + (Math.random() - 0.5) * 6.0,
            spot[1] + (Math.random() - 0.5) * 4.0,
            spot[2] + (Math.random() - 0.5) * 6.0,
        ];
        this.lightningTimer = 3.8 + Math.random() * 4.4;
    }

    update(dt) {
        const weatherRate = 1.0 - Math.exp(-dt * 2.5);
        for (const key of BLEND_KEYS) {
            this.current[key] = lerp(this.current[key], this.target[key], weatherRate);
        }

        if (!this.sunElevationManual) {
            const sunRate = 1.0 - Math.exp(-dt * 2.7);
            this.sunElevation = lerp(this.sunElevation, this.targetSunElevation, sunRate);
        }

        if (this.current.rain > 0.45) {
            this.lightningTimer -= dt;
            if (this.lightningTimer <= 0.0) {
                this.triggerLightning();
            }
        }

        if (this.lightningAge < this.lightningDuration) {
            this.lightningAge += dt;
            const u = this.lightningAge / this.lightningDuration;
            const stroke1 = 1.15 * Math.exp(-Math.pow((u - 0.08) / 0.075, 2.0));
            const stroke2 = 1.05 * Math.exp(-Math.pow((u - 0.28) / 0.095, 2.0));
            const stroke3 = 0.65 * Math.exp(-Math.pow((u - 0.52) / 0.13, 2.0));
            const tail = Math.exp(-u * 3.6) * 0.28;
            const env = clamp(stroke1 + stroke2 + stroke3 + tail, 0.0, 1.45) * smoothstep(1.0, 0.72, u);
            this.lightningFlash = env * clamp(this.current.rain * 1.25, 0.45, 1.0);
        } else {
            this.lightningFlash = 0.0;
        }

        this._updateSunAndSky();
    }

    _updateSunAndSky() {
        const elevRad = (this.sunElevation * Math.PI) / 180.0;
        // Raking diagonal golden-hour azimuth (~28° off-axis at low sun -> sweeping 75° at noon)
        // Gives rich 3D cliff relief, crisp diagonal god rays, and vivid warm-sunlit vs cool-shadow GI bounce
        // without staring directly down the camera lens!
        const elevNorm = clamp((this.sunElevation + 8.0) / 76.0, 0.0, 1.0);
        const azimDeg = lerp(26.0, 76.0, Math.pow(elevNorm, 1.1));
        const azimRad = (azimDeg * Math.PI) / 180.0;

        const cosE = Math.cos(elevRad);
        const sx = Math.sin(azimRad) * cosE;
        const sy = Math.sin(elevRad);
        const sz = -Math.cos(azimRad) * cosE;
        const invL = 1.0 / Math.hypot(sx, sy, sz);
        this.sunDir = [sx * invL, sy * invL, sz * invL];

        const sunY = this.sunDir[1];
        const dayF = smoothstep(-0.02, 0.36, sunY);
        const lowF = Math.exp(-Math.pow((sunY - 0.12) / 0.16, 2.0));
        const vis = smoothstep(-0.05, 0.03, sunY);

        const noon = [1.05 * 2.9, 0.99 * 2.9, 0.92 * 2.9];
        const gold = [1.38 * 3.1, 0.70 * 3.1, 0.30 * 3.1];
        const dusk = [1.10 * 1.85, 0.42 * 1.85, 0.22 * 1.85];

        const weatherTrans = 1.0 - clamp(this.current.overcast * 0.76 + this.current.rain * 0.92, 0.0, 1.0);
        const snow = this.current.snow;

        const out = [0, 0, 0];
        const snowMul = [1.04, 0.92, 0.88];
        for (let i = 0; i < 3; i++) {
            let c = lerp(dusk[i], noon[i], dayF);
            c = lerp(c, gold[i], lowF * 0.82);
            c = lerp(c, c * snowMul[i], snow * 0.32);
            out[i] = c * vis * weatherTrans;
        }
        this.sunColor = out;

        const baseSky = [
            lerp(0.28, 0.72, dayF),
            lerp(0.34, 0.78, dayF),
            lerp(0.54, 0.94, dayF),
        ];
        const stormTint = [0.24, 0.30, 0.42];
        const winterTint = [0.46, 0.58, 0.82];
        this.skyTint = [0, 1, 2].map((i) => {
            let t = lerp(baseSky[i], stormTint[i], this.current.rain * 0.75);
            t = lerp(t, winterTint[i], this.current.snow * 0.65);
            return t;
        });
    }

    getFormattedTime() {
        const elev = this.sunElevation;
        const norm = clamp((elev + 8.0) / 76.0, 0.0, 1.0);
        const totalMinutes = Math.round(lerp(5 * 60 + 10, 12 * 60 + 30, norm));
        const hrs = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} · ${Math.round(elev)}°`;
    }
}
