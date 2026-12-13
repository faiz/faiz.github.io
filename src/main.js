// Sylva — Primeval Forest Main Entrypoint
import * as THREE from 'three';
import { VISTAS } from './world/terrainMath.js';
import { loadBakedGI } from './engine/bakedLoader.js';
import { createForestScene } from './engine/forestScene.js';
import { ForestRenderer } from './engine/renderer.js';
import { BodyCamController } from './engine/controller.js';
import { ForestAcoustics } from './audio/acoustics.js';

const $ = (id) => document.getElementById(id);

async function boot() {
  const canvas = $('world');
  const loaderOverlay = $('loader-overlay');
  const loaderFill = $('loader-fill');
  const loaderStatus = $('loader-status');
  const menuOverlay = $('menu-overlay');
  const settingsDrawer = $('settings-drawer');
  const liveHud = $('live-hud');
  const liveHint = $('live-hint');
  const vistaSelect = $('vista-select');
  const placeName = $('place-name');
  const placeSub = $('place-sub');
  const fallbackOverlay = $('fallback-overlay');
  const fallbackTitle = $('fallback-title');
  const fallbackMsg = $('fallback-msg');

  $('btn-reload').addEventListener('click', () => window.location.reload());

  const setProgress = (msg, frac) => {
    loaderStatus.textContent = msg;
    loaderFill.style.width = `${Math.round(Math.min(1, Math.max(0.05, frac)) * 100)}%`;
  };

  // Populate named starting points
  for (const v of VISTAS) {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = v.name;
    vistaSelect.appendChild(opt);
  }

  let engine;
  try {
    engine = new ForestRenderer(canvas, () => {
      fallbackTitle.textContent = 'Graphics Interrupted';
      fallbackMsg.textContent = 'The WebGL2 graphics context was lost. Reload to re-enter the grove.';
      fallbackOverlay.classList.remove('is-hidden');
    });
  } catch (err) {
    fallbackTitle.textContent = 'WebGL2 Required';
    fallbackMsg.textContent = `This real-time HDR Global Illumination experience requires a WebGL2 browser (${err?.message || err}).`;
    fallbackOverlay.classList.remove('is-hidden');
    loaderOverlay.classList.add('is-hidden');
    return;
  }

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.12, 180.0);

  let bakedGI, forest;
  try {
    bakedGI = await loadBakedGI(setProgress);
    forest = await createForestScene(engine.renderer, bakedGI, setProgress);
  } catch (err) {
    console.error(err);
    fallbackTitle.textContent = 'Asset Load Failed';
    fallbackMsg.textContent = String(err?.message || err);
    fallbackOverlay.classList.remove('is-hidden');
    loaderOverlay.classList.add('is-hidden');
    return;
  }

  setProgress('Waking the forest', 1.0);

  const acoustics = new ForestAcoustics();
  let flashlightOn = false;
  let exploring = false;
  let hintTimer = null;

  const controller = new BodyCamController(camera, canvas, forest.layout, {
    onFootstep: (surface, intensity) => acoustics.playFootstep(surface, intensity),
    onToggleFlashlight: () => {
      flashlightOn = !flashlightOn;
      forest.shared.uFlashlight.value = flashlightOn ? 1.0 : 0.0;
    },
    onPointerLockChange: (locked) => {
      if (!locked && exploring) {
        // Esc unlocks pointer and gracefully surfaces the pause menu
        openMenu();
      }
    },
  });

  function openMenu() {
    exploring = false;
    controller.isActive = false;
    menuOverlay.classList.remove('is-hidden');
    liveHud.classList.add('is-hidden');
    $('btn-explore').textContent = 'Resume Walk';
  }

  function startExplore(lockPointer = true) {
    exploring = true;
    controller.isActive = true;
    menuOverlay.classList.add('is-hidden');
    settingsDrawer.classList.add('is-hidden');
    liveHud.classList.remove('is-hidden');
    liveHint.classList.remove('is-faded');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => liveHint.classList.add('is-faded'), 7000);
    acoustics.start();
    if (lockPointer) controller.requestLock();
  }

  // Update nearest biome badge dynamically as player walks around the forest
  let lastZoneId = '';
  function updateNearestZone() {
    let best = VISTAS[0];
    let bestD = Infinity;
    for (const v of VISTAS) {
      const d = Math.hypot(controller.pos.x - v.pos[0], controller.pos.z - v.pos[1]);
      if (d < bestD) { bestD = d; best = v; }
    }
    if (best.id !== lastZoneId) {
      lastZoneId = best.id;
      placeName.textContent = best.name;
      placeSub.textContent = best.subtitle;
    }
  }

  // UI Event Wiring
  vistaSelect.addEventListener('change', () => {
    controller.goToVista(vistaSelect.value);
    updateNearestZone();
  });

  $('btn-explore').addEventListener('click', () => startExplore(true));
  $('btn-settings').addEventListener('click', () => settingsDrawer.classList.toggle('is-hidden'));
  $('btn-close-settings').addEventListener('click', () => settingsDrawer.classList.add('is-hidden'));

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && exploring && !controller.isLocked) {
      openMenu();
    }
    // Quick 1-6 vista jump shortcuts when exploring
    if (exploring && e.code.startsWith('Digit')) {
      const idx = parseInt(e.code.slice(5), 10) - 1;
      if (idx >= 0 && idx < VISTAS.length) {
        vistaSelect.value = VISTAS[idx].id;
        controller.goToVista(VISTAS[idx].id);
        updateNearestZone();
      }
    }
  });

  // Camera & GI Settings controls
  $('gi-mode').addEventListener('change', (e) => {
    forest.shared.uGIMode.value = parseInt(e.target.value, 10);
  });

  $('quality-select').addEventListener('change', (e) => {
    engine.setQuality(e.target.value);
    $('quality-readout').textContent = engine.qualityName;
  });
  $('quality-readout').textContent = engine.qualityName;

  $('slider-exposure').addEventListener('input', (e) => {
    const ev = parseFloat(e.target.value);
    engine.exposureBase = 1.08 * Math.pow(2.0, ev);
    $('val-exposure').textContent = `${ev >= 0 ? '+' : ''}${ev.toFixed(2)} EV`;
  });

  $('slider-fov').addEventListener('input', (e) => {
    const fov = parseInt(e.target.value, 10);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    $('val-fov').textContent = `${fov}°`;
  });

  $('slider-bodycam').addEventListener('input', (e) => {
    const pct = parseInt(e.target.value, 10);
    controller.bodyCamStrength = pct / 100;
    engine.bodyCamLens = (pct / 100) * 0.65;
    $('val-bodycam').textContent = `${pct}%`;
  });

  $('slider-audio').addEventListener('input', (e) => {
    const pct = parseInt(e.target.value, 10);
    acoustics.setVolume(pct / 100);
    $('val-audio').textContent = `${pct}%`;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    engine.resize(window.innerWidth, window.innerHeight);
  });

  // Expose tiny inspection API & URL query params (?vista=pool&autostart=1&gimode=0) for visual testing
  const params = new URLSearchParams(window.location.search);
  const initVista = params.get('vista');
  if (initVista && VISTAS.some((v) => v.id === initVista)) {
    vistaSelect.value = initVista;
    controller.goToVista(initVista);
  }
  const initGI = params.get('gimode');
  if (initGI !== null && ['0', '1', '2'].includes(initGI)) {
    forest.shared.uGIMode.value = parseInt(initGI, 10);
    $('gi-mode').value = initGI;
  }
  const initQuality = params.get('quality');
  if (initQuality) {
    engine.setQuality(initQuality);
    $('quality-select').value = initQuality;
    $('quality-readout').textContent = engine.qualityName;
  }

  let paused = params.get('capture') === '1';
  let simTime = 0;

  window.__sylva = {
    goToVista: (id) => {
      vistaSelect.value = id;
      controller.goToVista(id);
      updateNearestZone();
    },
    setGIMode: (m) => {
      forest.shared.uGIMode.value = m;
      $('gi-mode').value = String(m);
    },
    hideUI: () => {
      menuOverlay.classList.add('is-hidden');
      settingsDrawer.classList.add('is-hidden');
      liveHud.classList.add('is-hidden');
    },
    showMenu: () => openMenu(),
    setPaused: (v) => { paused = !!v; },
    renderNow: (tOverride = null) => {
      if (tOverride !== null) simTime = tOverride;
      else simTime += 0.033;
      controller.update(0.016, simTime);
      engine.lastShadowPos.set(999, 999, 999);
      engine.frameCount = 0; // force planar reflection + shadow refresh on capture!
      engine.render(forest, camera, simTime, 0.016);
    },
    setCrouch: (on) => {
      if (on) controller.keys.add('KeyC');
      else controller.keys.delete('KeyC');
    },
    getInfo: () => ({
      quality: engine.qualityName,
      isSoftware: engine.isSoftware,
      vistas: VISTAS.map((v) => v.id),
      camPos: camera.position.toArray(),
    }),
  };

  updateNearestZone();

  // Render first frame before dismissing loader so user immediately sees crisp golden-hour forest!
  const startTime = performance.now();
  controller.update(0.016, 0);
  engine.render(forest, camera, 0, 0.016);

  loaderOverlay.classList.add('is-hidden');
  if (params.get('autostart') === '1') {
    startExplore(false);
    if (params.get('clean') === '1') liveHud.classList.add('is-hidden');
  } else {
    menuOverlay.classList.remove('is-hidden');
  }

  // Main animation loop
  let prev = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    if (paused) return;
    const dt = Math.min((now - prev) / 1000, 0.1);
    prev = now;
    const t = (now - startTime) / 1000;

    controller.update(dt, t);
    acoustics.update(controller.pos, controller.yaw, t);
    updateNearestZone();
    engine.render(forest, camera, t, dt);
  }
  requestAnimationFrame(loop);
}

boot();
