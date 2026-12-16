// Multi-World Real-Time C++ Global Illumination Main Entrypoint
// Worlds: Sylva (Primeval Forest), Meridian Galleria (Abandoned 1990s Mall), Club Velour (Empty Lounge), London 1940 (Post-Blitz Dawn)

import * as THREE from 'three';
import { WORLDS, getWorldMeta } from './worlds/worldRegistry.js';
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
    if (mag < 0.09) onMove(0, 0);
    else onMove(-ny, nx);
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
  const loaderTitle = $('loader-title');
  const loaderFill = $('loader-fill');
  const loaderStatus = $('loader-status');
  const menuOverlay = $('menu-overlay');
  const settingsDrawer = $('settings-drawer');
  const liveHud = $('live-hud');
  const liveHintDesktop = $('live-hint-desktop');
  const liveHintTouch = $('live-hint-touch');
  const worldPicker = $('world-picker');
  const vistaSelect = $('vista-select');
  const placeName = $('place-name');
  const placeSub = $('place-sub');
  const fallbackOverlay = $('fallback-overlay');
  const fallbackTitle = $('fallback-title');
  const fallbackMsg = $('fallback-msg');

  const params = new URLSearchParams(window.location.search);
  const isTouchDevice = detectMobileDevice() || params.get('touch') === '1';
  if (isTouchDevice) document.body.classList.add('is-touch');

  $('btn-reload').addEventListener('click', () => window.location.reload());

  const setProgress = (msg, frac) => {
    loaderStatus.textContent = msg;
    loaderFill.style.width = `${Math.round(Math.min(1, Math.max(0.05, frac)) * 100)}%`;
  };

  let engine;
  try {
    engine = new ForestRenderer(canvas, () => {
      fallbackTitle.textContent = 'Graphics Interrupted';
      fallbackMsg.textContent = 'The WebGL2 graphics context was lost. Reload to re-enter.';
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
  let exposureOffsetEV = 0.0;
  let currentGIMode = 0;
  const camera = new THREE.PerspectiveCamera(baseFov, window.innerWidth / window.innerHeight, 0.12, 180.0);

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

  const acoustics = new ForestAcoustics();
  let activeWorld = null;
  let activeMeta = getWorldMeta(params.get('world') || 'piscine');
  let switchingWorld = false;

  let flashlightOn = false;
  let crouchToggled = false;
  let exploring = false;
  let hintTimer = null;
  let lastZoneId = '';

  const btnTouchLantern = $('btn-touch-lantern');
  const btnTouchCrouch = $('btn-touch-crouch');

  function setFlashlight(on) {
    flashlightOn = !!on;
    if (activeWorld) activeWorld.shared.uFlashlight.value = flashlightOn ? 1.0 : 0.0;
    btnTouchLantern.classList.toggle('is-active', flashlightOn);
    btnTouchLantern.setAttribute('aria-pressed', String(flashlightOn));
  }

  const controller = new BodyCamController(camera, canvas, null, {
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

  function updateNearestZone() {
    const vistas = activeMeta.vistas;
    let best = vistas[0];
    let bestD = Infinity;
    for (const v of vistas) {
      const dy = v.startY !== undefined ? (controller.pos.y - v.startY) * 2.5 : 0;
      const d = Math.hypot(controller.pos.x - v.pos[0], controller.pos.z - v.pos[1], dy);
      if (d < bestD) { bestD = d; best = v; }
    }
    if (best.id !== lastZoneId) {
      lastZoneId = best.id;
      placeName.textContent = best.name;
      placeSub.textContent = best.subtitle;
    }
  }

  function applyWorldMetadataUI(meta) {
    document.documentElement.style.setProperty('--amber', meta.accent);
    $('menu-kicker-text').textContent = meta.kicker;
    $('menu-title').textContent = meta.title;
    $('menu-subtitle').textContent = meta.subtitle;
    $('tech-note').textContent = meta.techNote;
    loaderTitle.textContent = meta.title;
    document.title = `${meta.title} — Real-Time C++ Global Illumination`;

    // Rebuild vista dropdown for active world
    vistaSelect.innerHTML = '';
    for (const v of meta.vistas) {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.textContent = v.name;
      vistaSelect.appendChild(opt);
    }

    // Highlight active world card
    for (const btn of worldPicker.querySelectorAll('.world-card')) {
      const isAct = btn.dataset.world === meta.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    }
  }

  // Build 4-world Environment Switcher cards
  for (const w of WORLDS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'world-card';
    btn.dataset.world = w.id;
    btn.setAttribute('role', 'tab');
    btn.style.setProperty('--card-accent', w.accent);
    btn.style.setProperty('--card-glow', w.accentGlow);
    btn.innerHTML = `
      <span class="world-card-top">
        <span class="world-card-dot"></span>
        <span class="world-card-name">${w.shortName}</span>
      </span>
      <span class="world-card-tag">${w.tag}</span>
    `;
    btn.addEventListener('click', () => {
      if (w.id === activeMeta.id || switchingWorld) return;
      switchWorld(w.id, true);
    });
    worldPicker.appendChild(btn);
  }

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

  let paused = params.get('capture') === '1';
  let simTime = 0;

  async function switchWorld(worldId, updateUrl = false, initialVista = null) {
    const meta = getWorldMeta(worldId);
    switchingWorld = true;
    applyWorldMetadataUI(meta);
    loaderOverlay.classList.remove('is-hidden');
    setProgress(`Entering ${meta.title}`, 0.08);

    const prevWorld = activeWorld;
    activeWorld = null;
    if (prevWorld?.dispose) {
      try { prevWorld.dispose(); } catch {}
    }

    try {
      const loaded = await meta.load(engine.renderer, setProgress);
      activeMeta = meta;
      activeWorld = loaded;
      activeWorld.shared.uGIMode.value = currentGIMode;
      activeWorld.shared.uFlashlight.value = flashlightOn ? 1.0 : 0.0;

      engine.configureWorld(activeWorld, exposureOffsetEV);
      controller.setWorld(activeWorld, meta.vistas);
      acoustics.setEnvironment(meta.id);

      const targetVista = (initialVista && meta.vistas.some((v) => v.id === initialVista))
        ? initialVista
        : meta.vistas[0].id;
      vistaSelect.value = targetVista;
      lastZoneId = '';
      controller.goToVista(targetVista);
      updateNearestZone();

      if (updateUrl && window.history?.replaceState) {
        const u = new URL(window.location.href);
        u.searchParams.set('world', meta.id);
        u.searchParams.delete('vista');
        window.history.replaceState({}, '', u.toString());
      }

      setProgress('Ready', 1.0);
      controller.update(0.016, simTime);
      engine.render(activeWorld, camera, simTime, 0.016);
      $('btn-explore').textContent = 'Explore';
      loaderOverlay.classList.add('is-hidden');
    } catch (err) {
      console.error(err);
      fallbackTitle.textContent = 'Asset Load Failed';
      fallbackMsg.textContent = String(err?.message || err);
      fallbackOverlay.classList.remove('is-hidden');
      loaderOverlay.classList.add('is-hidden');
    } finally {
      switchingWorld = false;
    }
  }

  vistaSelect.addEventListener('change', () => {
    controller.goToVista(vistaSelect.value);
    updateNearestZone();
    if (paused && activeWorld) engine.render(activeWorld, camera, simTime, 0.016);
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
    const vistas = activeMeta.vistas;
    const curIdx = Math.max(0, vistas.findIndex((v) => v.id === (lastZoneId || vistaSelect.value)));
    const next = vistas[(curIdx + 1) % vistas.length];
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
      const vistas = activeMeta.vistas;
      if (idx >= 0 && idx < vistas.length) {
        vistaSelect.value = vistas[idx].id;
        controller.goToVista(vistas[idx].id);
        updateNearestZone();
      }
    }
  });

  $('gi-mode').addEventListener('change', (e) => {
    currentGIMode = parseInt(e.target.value, 10);
    if (activeWorld) activeWorld.shared.uGIMode.value = currentGIMode;
  });

  $('quality-select').addEventListener('change', (e) => {
    engine.setQuality(e.target.value);
    $('quality-readout').textContent = engine.qualityName;
  });
  $('quality-readout').textContent = engine.qualityName;

  $('slider-exposure').addEventListener('input', (e) => {
    exposureOffsetEV = parseFloat(e.target.value);
    const base = engine.worldExposureBase || 0.96;
    engine.exposureBase = base * Math.pow(2.0, exposureOffsetEV);
    $('val-exposure').textContent = `${exposureOffsetEV >= 0 ? '+' : ''}${exposureOffsetEV.toFixed(2)} EV`;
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

  const initGI = params.get('gimode');
  if (initGI !== null && ['0', '1', '2'].includes(initGI)) {
    currentGIMode = parseInt(initGI, 10);
    $('gi-mode').value = initGI;
  }
  const initQuality = params.get('quality');
  if (initQuality) {
    engine.setQuality(initQuality);
    $('quality-select').value = initQuality;
    $('quality-readout').textContent = engine.qualityName;
  }

  window.__sylva = {
    loadWorld: async (id, vistaId = null) => {
      await switchWorld(id, false, vistaId);
    },
    goToVista: (id) => {
      vistaSelect.value = id;
      controller.goToVista(id);
      updateNearestZone();
    },
    setGIMode: (m) => {
      currentGIMode = m;
      if (activeWorld) activeWorld.shared.uGIMode.value = m;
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
      if (!activeWorld) return;
      if (tOverride !== null) simTime = tOverride;
      else simTime += 0.033;
      controller.update(0.016, simTime);
      engine.lastShadowPos.set(999, 999, 999);
      engine.frameCount = 0;
      engine.render(activeWorld, camera, simTime, 0.016);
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
        gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_CUBE, gl.SAMPLER_2D_SHADOW,
        gl.SAMPLER_2D_ARRAY, gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_CUBE_SHADOW,
        gl.INT_SAMPLER_2D, gl.INT_SAMPLER_3D, gl.UNSIGNED_INT_SAMPLER_2D, gl.UNSIGNED_INT_SAMPLER_3D,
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
        return { idx, name: p.name || `program_${idx}`, linked, samplerCount: samplers.length, samplers };
      });
    },
    getInfo: () => {
      const gl = engine.renderer.getContext();
      return {
        worldId: activeMeta.id,
        loaded: !!activeWorld && !switchingWorld,
        worlds: WORLDS.map((w) => w.id),
        quality: engine.qualityName,
        isSoftware: engine.isSoftware,
        isMobile: engine.isMobile,
        isTouch: isTouchDevice,
        maxFragSamplers: gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS),
        fov: camera.fov,
        vistas: activeMeta.vistas.map((v) => v.id),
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

  // Boot into requested world (?world=sylva|mall|club|london)
  await switchWorld(activeMeta.id, false, params.get('vista'));

  if (params.get('autostart') === '1') {
    startExplore(false);
    if (params.get('clean') === '1') liveHud.classList.add('is-hidden');
  } else {
    menuOverlay.classList.remove('is-hidden');
  }

  const startTime = performance.now();
  let prev = startTime;
  function loop(now) {
    requestAnimationFrame(loop);
    if (paused || !activeWorld || switchingWorld) return;
    const dt = Math.min((now - prev) / 1000, 0.1);
    prev = now;
    const t = (now - startTime) / 1000;

    controller.update(dt, t);
    acoustics.update(controller.pos, controller.yaw, t);
    updateNearestZone();
    engine.render(activeWorld, camera, t, dt);
  }
  requestAnimationFrame(loop);
}

boot();
