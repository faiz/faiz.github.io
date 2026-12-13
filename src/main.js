// Sylva — Primeval Forest Main Entrypoint
import * as THREE from 'three';
import { VISTAS } from './world/terrainMath.js';
import { loadBakedGI } from './engine/bakedLoader.js';
import { createForestScene } from './engine/forestScene.js';
import { ForestRenderer, detectMobileDevice } from './engine/renderer.js';
import { BodyCamController } from './engine/controller.js';
import { ForestAcoustics } from './audio/acoustics.js';

const $ = (id) => document.getElementById(id);

function setupVirtualJoystick(zoneEl, baseEl, knobEl, onMove) {
  let activeId = null;
  let centerX = 0;
  let centerY = 0;
  const maxRadius = 42;

  function updateFromPoint(clientX, clientY) {
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const nx = dist > 0.001 ? (dx / dist) * (clamped / maxRadius) : 0;
    const ny = dist > 0.001 ? (dy / dist) * (clamped / maxRadius) : 0;

    knobEl.style.transform = `translate3d(${(nx * maxRadius).toFixed(1)}px, ${(ny * maxRadius).toFixed(1)}px, 0)`;

    const mag = Math.hypot(nx, ny);
    if (mag < 0.09) {
      onMove(0, 0);
    } else {
      // -ny is forward walking, +nx is strafe right
      onMove(-ny, nx);
    }
  }

  function reset() {
    activeId = null;
    baseEl.classList.remove('is-active');
    knobEl.style.transform = 'translate3d(0, 0, 0)';
    onMove(0, 0);
  }

  zoneEl.addEventListener('touchstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (activeId !== null) return;
    const t = e.changedTouches[0];
    if (!t) return;
    activeId = t.identifier;
    const rect = baseEl.getBoundingClientRect();
    centerX = rect.left + rect.width * 0.5;
    centerY = rect.top + rect.height * 0.5;
    baseEl.classList.add('is-active');
    updateFromPoint(t.clientX, t.clientY);
  }, { passive: false });

  zoneEl.addEventListener('touchmove', (e) => {
    if (activeId === null) return;
    e.preventDefault();
    e.stopPropagation();
    for (const t of e.changedTouches) {
      if (t.identifier === activeId) {
        updateFromPoint(t.clientX, t.clientY);
        break;
      }
    }
  }, { passive: false });

  const end = (e) => {
    if (activeId === null) return;
    for (const t of e.changedTouches) {
      if (t.identifier === activeId) {
        reset();
        break;
      }
    }
  };
  zoneEl.addEventListener('touchend', end, { passive: true });
  zoneEl.addEventListener('touchcancel', end, { passive: true });

  return { reset };
}

async function boot() {
  const canvas = $('world');
  const loaderOverlay = $('loader-overlay');
  const loaderFill = $('loader-fill');
  const loaderStatus = $('loader-status');
  const menuOverlay = $('menu-overlay');
  const settingsDrawer = $('settings-drawer');
  const liveHud = $('live-hud');
  const liveHintDesktop = $('live-hint-desktop');
  const liveHintTouch = $('live-hint-touch');
  const vistaSelect = $('vista-select');
  const placeName = $('place-name');
  const placeSub = $('place-sub');
  const fallbackOverlay = $('fallback-overlay');
  const fallbackTitle = $('fallback-title');
  const fallbackMsg = $('fallback-msg');

  const isTouchDevice = detectMobileDevice() || window.location.search.includes('touch=1');
  if (isTouchDevice) document.body.classList.add('is-touch');

  $('btn-reload').addEventListener('click', () => window.location.reload());

  const setProgress = (msg, frac) => {
    loaderStatus.textContent = msg;
    loaderFill.style.width = `${Math.round(Math.min(1, Math.max(0.05, frac)) * 100)}%`;
  };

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

  let baseFov = 60;
  const camera = new THREE.PerspectiveCamera(baseFov, window.innerWidth / window.innerHeight, 0.12, 180.0);

  // Portrait-aware FOV: widens vertical FOV smoothly on tall phones so view never feels like binoculars!
  function syncCameraProjection() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    const portraitBoost = aspect < 1.0 ? Math.min(15, (1.0 - aspect) * 26) : 0;
    camera.fov = Math.min(92, baseFov + portraitBoost);
    camera.updateProjectionMatrix();
  }
  syncCameraProjection();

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
  let crouchToggled = false;
  let exploring = false;
  let hintTimer = null;

  const btnTouchLantern = $('btn-touch-lantern');
  const btnTouchCrouch = $('btn-touch-crouch');

  function setFlashlight(on) {
    flashlightOn = !!on;
    forest.shared.uFlashlight.value = flashlightOn ? 1.0 : 0.0;
    btnTouchLantern.classList.toggle('is-active', flashlightOn);
    btnTouchLantern.setAttribute('aria-pressed', String(flashlightOn));
  }

  const controller = new BodyCamController(camera, canvas, forest.layout, {
    onFootstep: (surface, intensity) => acoustics.playFootstep(surface, intensity),
    onToggleFlashlight: () => setFlashlight(!flashlightOn),
    onPointerLockChange: (locked) => {
      if (!locked && exploring && !isTouchDevice) {
        openMenu();
      }
    },
  });

  const joystick = setupVirtualJoystick(
    $('touch-joy-zone'),
    $('touch-joy-base'),
    $('touch-joy-knob'),
    (fwd, right) => controller.setTouchMove(fwd, right)
  );

  function setTouchCrouch(on) {
    crouchToggled = !!on;
    controller.setTouchCrouch(crouchToggled);
    btnTouchCrouch.classList.toggle('is-active', crouchToggled);
    btnTouchCrouch.setAttribute('aria-pressed', String(crouchToggled));
  }

  btnTouchCrouch.addEventListener('click', (e) => {
    e.stopPropagation();
    setTouchCrouch(!crouchToggled);
  });

  btnTouchLantern.addEventListener('click', (e) => {
    e.stopPropagation();
    setFlashlight(!flashlightOn);
  });

  function openMenu() {
    exploring = false;
    controller.isActive = false;
    joystick.reset();
    controller.resetTouchState();
    if (document.pointerLockElement === canvas && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch {}
    }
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
    liveHintDesktop.classList.remove('is-faded');
    liveHintTouch.classList.remove('is-faded');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      liveHintDesktop.classList.add('is-faded');
      liveHintTouch.classList.add('is-faded');
    }, 6500);
    acoustics.start();
    if (lockPointer && !isTouchDevice) controller.requestLock();
  }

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

  vistaSelect.addEventListener('change', () => {
    controller.goToVista(vistaSelect.value);
    updateNearestZone();
  });

  $('btn-explore').addEventListener('click', () => startExplore(true));
  $('btn-settings').addEventListener('click', () => settingsDrawer.classList.toggle('is-hidden'));
  $('btn-close-settings').addEventListener('click', () => settingsDrawer.classList.add('is-hidden'));

  $('btn-hud-menu').addEventListener('click', (e) => {
    e.stopPropagation();
    openMenu();
  });

  $('btn-next-vista').addEventListener('click', (e) => {
    e.stopPropagation();
    const curIdx = Math.max(0, VISTAS.findIndex((v) => v.id === (lastZoneId || vistaSelect.value)));
    const next = VISTAS[(curIdx + 1) % VISTAS.length];
    vistaSelect.value = next.id;
    controller.goToVista(next.id);
    updateNearestZone();
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && exploring && !controller.isLocked) {
      openMenu();
    }
    if (exploring && e.code.startsWith('Digit')) {
      const idx = parseInt(e.code.slice(5), 10) - 1;
      if (idx >= 0 && idx < VISTAS.length) {
        vistaSelect.value = VISTAS[idx].id;
        controller.goToVista(VISTAS[idx].id);
        updateNearestZone();
      }
    }
  });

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
    engine.exposureBase = 0.96 * Math.pow(2.0, ev);
    $('val-exposure').textContent = `${ev >= 0 ? '+' : ''}${ev.toFixed(2)} EV`;
  });

  $('slider-fov').addEventListener('input', (e) => {
    baseFov = parseInt(e.target.value, 10);
    syncCameraProjection();
    $('val-fov').textContent = `${baseFov}°`;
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
    syncCameraProjection();
    engine.resize(window.innerWidth, window.innerHeight);
  });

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
    startExplore: () => startExplore(false),
    showMenu: () => openMenu(),
    setPaused: (v) => { paused = !!v; },
    renderNow: (tOverride = null) => {
      if (tOverride !== null) simTime = tOverride;
      else simTime += 0.033;
      controller.update(0.016, simTime);
      engine.lastShadowPos.set(999, 999, 999);
      engine.frameCount = 0;
      engine.render(forest, camera, simTime, 0.016);
    },
    setCrouch: (on) => setTouchCrouch(on),
    stepPhysics: (frames = 10, dt = 0.016) => {
      for (let i = 0; i < frames; i++) {
        simTime += dt;
        controller.update(dt, simTime);
      }
      updateNearestZone();
    },
    getShaderStats: () => {
      const gl = engine.renderer.getContext();
      const samplerTypes = new Set([
        gl.SAMPLER_2D,
        gl.SAMPLER_3D,
        gl.SAMPLER_CUBE,
        gl.SAMPLER_2D_SHADOW,
        gl.SAMPLER_2D_ARRAY,
        gl.SAMPLER_2D_ARRAY_SHADOW,
        gl.SAMPLER_CUBE_SHADOW,
        gl.INT_SAMPLER_2D,
        gl.INT_SAMPLER_3D,
        gl.UNSIGNED_INT_SAMPLER_2D,
        gl.UNSIGNED_INT_SAMPLER_3D,
      ]);
      const programs = engine.renderer.info.programs || [];
      return programs.map((p, idx) => {
        const prog = p.program;
        const linked = prog ? gl.getProgramParameter(prog, gl.LINK_STATUS) : false;
        const activeUniforms = prog && linked ? gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) : 0;
        const samplers = [];
        for (let i = 0; i < activeUniforms; i++) {
          const info = gl.getActiveUniform(prog, i);
          if (info && samplerTypes.has(info.type)) samplers.push(info.name);
        }
        return {
          idx,
          name: p.name || `program_${idx}`,
          linked,
          samplerCount: samplers.length,
          samplers,
        };
      });
    },
    getInfo: () => {
      const gl = engine.renderer.getContext();
      return {
        quality: engine.qualityName,
        isSoftware: engine.isSoftware,
        isMobile: engine.isMobile,
        isTouch: isTouchDevice,
        maxFragSamplers: gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS),
        fov: camera.fov,
        vistas: VISTAS.map((v) => v.id),
        camPos: camera.position.toArray(),
        playerPos: controller.pos.toArray(),
        yaw: controller.yaw,
        pitch: controller.pitch,
        eyeHeight: controller.currentEyeH,
        flashlightOn,
        crouchToggled,
        lastZoneId,
        exploring,
      };
    },
  };

  updateNearestZone();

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
