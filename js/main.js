// Application entry point: initializes WebGL2 GI engine, camera, weather state,
// minimal collapsible HUD bindings, adaptive scaling, and keyboard shortcuts.

import { OrbitCamera } from './camera.js';
import { WeatherController, WEATHER_ORDER } from './weather.js';
import { GIRenderer } from './renderer.js';

function init() {
    const viewport = document.getElementById('viewport');
    const canvas = document.getElementById('gl-canvas');
    const fallbackOverlay = document.getElementById('fallback-overlay');
    const fallbackMessage = document.getElementById('fallback-message');

    let renderer;
    try {
        renderer = new GIRenderer(canvas);
    } catch (err) {
        console.error('WebGL2 initialization error:', err);
        fallbackMessage.textContent = err.message || 'Unable to initialize WebGL2 context.';
        fallbackOverlay.classList.remove('is-hidden');
        return;
    }

    const camera = new OrbitCamera(canvas);
    const weather = new WeatherController('golden');

    // UI elements
    const orbitHint = document.getElementById('orbit-hint');
    const btnResetView = document.getElementById('btn-reset-view');
    const btnToggleHud = document.getElementById('btn-toggle-hud');
    const btnToggleDrawer = document.getElementById('btn-toggle-drawer');
    const btnLightning = document.getElementById('btn-lightning');
    const hudDrawer = document.getElementById('hud-drawer');

    const weatherBtns = Array.from(document.querySelectorAll('.weather-btn'));
    const qualityBtns = Array.from(document.querySelectorAll('.quality-btn'));

    const sliderSun = document.getElementById('slider-sun');
    const sliderGi = document.getElementById('slider-gi');
    const sliderExposure = document.getElementById('slider-exposure');

    const valSun = document.getElementById('val-sun');
    const valGi = document.getElementById('val-gi');
    const valExposure = document.getElementById('val-exposure');
    const telemetryReadout = document.getElementById('telemetry-readout');

    // Start with the precision sliders drawer neatly collapsed for a pure cinema first impression (one click to expand)
    let drawerOpen = false;
    let hudHidden = false;
    let isPaused = false;

    function syncDrawerUi() {
        hudDrawer.classList.toggle('is-collapsed', !drawerOpen);
        btnToggleDrawer.setAttribute('aria-expanded', String(drawerOpen));
    }

    function syncHudVisibility() {
        viewport.classList.toggle('hud-hidden', hudHidden);
        btnToggleHud.setAttribute('aria-pressed', String(hudHidden));
        btnToggleHud.title = hudHidden ? 'Show interface (H)' : 'Hide interface (H)';
    }

    function syncWeatherUi(activeId) {
        for (const btn of weatherBtns) {
            const active = btn.dataset.weather === activeId;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-checked', String(active));
        }
        btnLightning.classList.toggle('is-hidden', activeId !== 'rainstorm');
    }

    function syncQualityUi(mode) {
        for (const btn of qualityBtns) {
            const active = btn.dataset.quality === mode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-checked', String(active));
        }
    }

    function updateSliderVisual(input) {
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);
        const val = parseFloat(input.value);
        const pct = ((val - min) / (max - min)) * 100.0;
        input.style.background = `linear-gradient(to right, rgba(235, 198, 138, 0.72) 0%, rgba(235, 198, 138, 0.72) ${pct}%, rgba(255, 255, 255, 0.15) ${pct}%, rgba(255, 255, 255, 0.15) 100%)`;
    }

    function syncSunReadout() {
        sliderSun.value = String(weather.sunElevation.toFixed(2));
        valSun.textContent = weather.getFormattedTime();
        updateSliderVisual(sliderSun);
    }

    // Initial UI synchronization
    syncDrawerUi();
    syncHudVisibility();
    syncWeatherUi(weather.activeId);
    syncQualityUi(renderer.qualityMode);
    syncSunReadout();
    updateSliderVisual(sliderGi);
    updateSliderVisual(sliderExposure);

    // Fade interaction hint naturally after interaction or 6.5 seconds
    let hintDismissed = false;
    function dismissHint() {
        if (hintDismissed) return;
        hintDismissed = true;
        orbitHint.classList.add('is-faded');
    }
    const hintTimer = window.setTimeout(dismissHint, 6500);
    canvas.addEventListener('pointerdown', () => {
        window.clearTimeout(hintTimer);
        dismissHint();
    }, { once: true });

    // Weather preset clicks
    for (const btn of weatherBtns) {
        btn.addEventListener('click', () => {
            const presetId = btn.dataset.weather;
            weather.setPreset(presetId, true);
            syncWeatherUi(presetId);
        });
    }

    // Quality mode clicks
    for (const btn of qualityBtns) {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.quality;
            renderer.setQualityMode(mode);
            syncQualityUi(mode);
        });
    }

    // Sliders
    sliderSun.addEventListener('input', () => {
        weather.setSunElevation(parseFloat(sliderSun.value));
        syncSunReadout();
    });

    sliderGi.addEventListener('input', () => {
        const pct = parseFloat(sliderGi.value);
        renderer.giBounceIntensity = pct / 100.0;
        valGi.textContent = `${Math.round(pct)}%`;
        updateSliderVisual(sliderGi);
    });

    sliderExposure.addEventListener('input', () => {
        const ev = parseFloat(sliderExposure.value);
        renderer.exposure = ev;
        valExposure.textContent = `${ev >= 0 ? '+' : ''}${ev.toFixed(2)} EV`;
        updateSliderVisual(sliderExposure);
    });

    // Buttons
    btnToggleDrawer.addEventListener('click', () => {
        drawerOpen = !drawerOpen;
        syncDrawerUi();
    });

    btnToggleHud.addEventListener('click', () => {
        hudHidden = !hudHidden;
        syncHudVisibility();
    });

    btnResetView.addEventListener('click', () => {
        camera.reset();
    });

    btnLightning.addEventListener('click', () => {
        weather.triggerLightning();
    });

    // Keyboard shortcuts (1-4 weather, H hide HUD, R reset camera, L trigger lightning, Space pause)
    window.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        const k = e.key.toLowerCase();
        if (k === 'h') {
            hudHidden = !hudHidden;
            syncHudVisibility();
        } else if (k === 'r') {
            camera.reset();
        } else if (k === 'l') {
            weather.triggerLightning();
        } else if (k === ' ') {
            e.preventDefault();
            isPaused = !isPaused;
        } else if (k >= '1' && k <= '4') {
            const id = WEATHER_ORDER[parseInt(k, 10) - 1];
            if (id) {
                weather.setPreset(id, true);
                syncWeatherUi(id);
            }
        }
    });

    // Resize & WebGL context loss resilience
    const resizeObserver = new ResizeObserver(() => renderer.resize(false));
    resizeObserver.observe(viewport);
    window.addEventListener('resize', () => renderer.resize(false));

    canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        isPaused = true;
    });

    canvas.addEventListener('webglcontextrestored', () => {
        window.location.reload();
    });

    // Expose a clean read/control API for programmatic verification
    window.__SOLSTICE__ = {
        setWeather: (id, immediate = false) => {
            weather.setPreset(id, true);
            syncWeatherUi(id);
            if (immediate) {
                for (let i = 0; i < 60; i++) weather.update(0.1);
                syncSunReadout();
            }
        },
        setSunElevation: (deg) => {
            weather.setSunElevation(deg);
            syncSunReadout();
        },
        setGIBounce: (val) => {
            renderer.giBounceIntensity = val;
            sliderGi.value = String(Math.round(val * 100));
            valGi.textContent = `${Math.round(val * 100)}%`;
            updateSliderVisual(sliderGi);
        },
        setCamera: (yaw, pitch, radius) => {
            camera.setView(yaw, pitch, radius);
        },
        triggerLightning: () => weather.triggerLightning(),
        getTelemetry: () => ({
            ...renderer.getTelemetry(),
            weather: weather.activeId,
            sunElevation: weather.sunElevation,
            gpu: renderer.gpuName,
        }),
    };

    // Main animation loop
    let lastTs = performance.now();
    let simTime = 0.0;
    let telemetryTimer = 0.0;

    function frame(ts) {
        const rawDt = (ts - lastTs) * 0.001;
        lastTs = ts;
        const simDt = Math.min(Math.max(rawDt, 0.001), 0.06);
        const weatherDt = Math.min(Math.max(rawDt, 0.001), 0.40);

        if (!isPaused) {
            simTime += simDt;
            weather.update(weatherDt);
        }
        const aspect = renderer.renderWidth / Math.max(renderer.renderHeight, 1);
        camera.update(weatherDt, aspect);

        // Smoothly keep sun elevation slider in sync during preset transitions
        if (!weather.sunElevationManual && Math.abs(weather.sunElevation - weather.targetSunElevation) > 0.04) {
            syncSunReadout();
        }

        renderer.updateAdaptiveQuality(rawDt > 0 ? Math.min(rawDt, 0.25) : 0.016);
        if (!isPaused || camera.isDragging) {
            renderer.render(simTime, camera, weather);
        }

        telemetryTimer += weatherDt;
        if (telemetryTimer >= 0.45) {
            telemetryTimer = 0.0;
            const t = renderer.getTelemetry();
            telemetryReadout.textContent = `${t.fps} fps · ${t.scalePct}%`;
        }

        if (renderer.isSoftwareGpu) {
            window.setTimeout(() => requestAnimationFrame(frame), 180);
        } else {
            requestAnimationFrame(frame);
        }
    }

    requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
