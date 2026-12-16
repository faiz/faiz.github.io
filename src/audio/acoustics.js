// Multi-World Procedural Spatial Acoustics Engine (Pure Web Audio API, zero audio file downloads!):
// - sylva : Canopy breeze, stereo-panned creek & Emerald Pool cascade, woodland birdsong, organic footsteps
// - mall  : Hollow echoing atrium air tone, subtle 60Hz fluorescent hum, echoing skylight fountain drips, terrazzo/metal steps
// - club  : Quiet after-hours subterranean lounge stillness, faint warm sub-ventilation hum, crisp marble vs muffled carpet steps
// - london: Solemn morning wind through shattered masonry arches, subtle distant church bell toll, wet cobble/rubble/puddle steps

import { clamp, streamCenterX } from '../world/terrainMath.js';

export class ForestAcoustics {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.volume = 0.65;
    this.started = false;
    this.worldId = 'sylva';
    this.nextEventTime = 0;
  }

  setEnvironment(worldId) {
    this.worldId = worldId || 'sylva';
    if (this.started && this.ctx) {
      this.nextEventTime = this.ctx.currentTime + 2.2;
    }
  }

  start() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(this.ctx.destination);

    // 3-second seamless pink-brown noise buffer
    const sr = this.ctx.sampleRate;
    const len = sr * 3;
    this.noiseBuf = this.ctx.createBuffer(1, len, sr);
    const data = this.noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }

    // 1. Primary ambient bed (forest wind / mall atrium room air / club hush / Blitz dawn breeze)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuf;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 340;
    this.windFilter.Q.value = 0.75;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.22;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();

    // 2. Spatial directional layer (Sylva creek / London ember crackle / muted in mall & club)
    const creekSrc = this.ctx.createBufferSource();
    creekSrc.buffer = this.noiseBuf;
    creekSrc.loop = true;
    this.creekFilter = this.ctx.createBiquadFilter();
    this.creekFilter.type = 'bandpass';
    this.creekFilter.frequency.value = 950;
    this.creekFilter.Q.value = 0.65;
    this.creekPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    this.creekGain = this.ctx.createGain();
    this.creekGain.gain.value = 0.06;
    if (this.creekPanner) {
      creekSrc.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master);
    } else {
      creekSrc.connect(this.creekFilter).connect(this.creekGain).connect(this.master);
    }
    creekSrc.start();

    // 3. Spatial deep layer (Sylva cascade / Club warm sub-ventilation / Mall ballast hum)
    const cascSrc = this.ctx.createBufferSource();
    cascSrc.buffer = this.noiseBuf;
    cascSrc.loop = true;
    this.cascFilt = this.ctx.createBiquadFilter();
    this.cascFilt.type = 'lowpass';
    this.cascFilt.frequency.value = 620;
    this.cascPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    this.cascGain = this.ctx.createGain();
    this.cascGain.gain.value = 0.02;
    if (this.cascPanner) {
      cascSrc.connect(this.cascFilt).connect(this.cascPanner).connect(this.cascGain).connect(this.master);
    } else {
      cascSrc.connect(this.cascFilt).connect(this.cascGain).connect(this.master);
    }
    cascSrc.start();

    // 4. Subtle tonal drone oscillator (60Hz mall fluorescent hum / 52Hz hushed club room resonance)
    this.humOsc = this.ctx.createOscillator();
    this.humOsc.type = 'sine';
    this.humOsc.frequency.value = 60;
    this.humGain = this.ctx.createGain();
    this.humGain.gain.value = 0.0;
    this.humOsc.connect(this.humGain).connect(this.master);
    this.humOsc.start();

    this.nextEventTime = this.ctx.currentTime + 2.5;
    this.started = true;
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  update(playerPos, yaw, time) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    if (this.worldId === 'sylva') {
      const gust = 0.5 + 0.5 * Math.sin(time * 0.27) * Math.cos(time * 0.13);
      this.windFilter.frequency.setTargetAtTime(240 + gust * 290, now, 0.25);
      this.windFilter.Q.setTargetAtTime(0.75, now, 0.25);
      this.windGain.gain.setTargetAtTime(0.16 + gust * 0.16, now, 0.25);
      this.humGain.gain.setTargetAtTime(0.0, now, 0.2);

      const sx = streamCenterX(playerPos.z);
      const dx = sx - playerPos.x;
      const creekDist = Math.abs(dx);
      const creekPan = clamp((dx * rightX) / (creekDist + 2.0), -0.88, 0.88);
      const creekVol = clamp(0.42 / (1.0 + creekDist * 0.16), 0.03, 0.36);
      if (this.creekPanner) this.creekPanner.pan.setTargetAtTime(creekPan, now, 0.12);
      this.creekGain.gain.setTargetAtTime(creekVol, now, 0.12);
      this.creekFilter.frequency.setTargetAtTime(750 + Math.sin(time * 2.1) * 140 + creekVol * 700, now, 0.15);

      const cdx = -13.1 - playerPos.x;
      const cdz = -17.5 - playerPos.z;
      const cDist = Math.hypot(cdx, cdz);
      if (this.cascPanner) this.cascPanner.pan.setTargetAtTime(clamp((cdx * rightX + cdz * rightZ) / (cDist + 1.5), -0.9, 0.9), now, 0.12);
      this.cascGain.gain.setTargetAtTime(clamp(0.65 / (1.0 + cDist * 0.12), 0.015, 0.45), now, 0.12);

      if (now >= this.nextEventTime) {
        this._playWoodlandBird();
        this.nextEventTime = now + 3.4 + Math.random() * 5.8;
      }
    } else if (this.worldId === 'mall') {
      // Hollow resonant abandoned shopping mall atrium + faint 60Hz dying ballast hum + skylight rain drips
      this.windFilter.frequency.setTargetAtTime(165 + Math.sin(time * 0.18) * 35, now, 0.3);
      this.windFilter.Q.setTargetAtTime(1.8, now, 0.3);
      this.windGain.gain.setTargetAtTime(0.14, now, 0.25);
      this.creekGain.gain.setTargetAtTime(0.0, now, 0.2);
      this.cascGain.gain.setTargetAtTime(0.035, now, 0.2);
      this.humOsc.frequency.setTargetAtTime(60, now, 0.1);
      this.humGain.gain.setTargetAtTime(0.014, now, 0.2);

      if (now >= this.nextEventTime) {
        this._playEchoDrip(playerPos, rightX, rightZ);
        this.nextEventTime = now + 1.8 + Math.random() * 3.8;
      }
    } else if (this.worldId === 'club') {
      // Hushed empty after-hours private lounge: soft warm low room stillness & distant ventilation resonance
      this.windFilter.frequency.setTargetAtTime(115, now, 0.3);
      this.windFilter.Q.setTargetAtTime(1.2, now, 0.3);
      this.windGain.gain.setTargetAtTime(0.10, now, 0.25);
      this.creekGain.gain.setTargetAtTime(0.0, now, 0.2);
      this.cascGain.gain.setTargetAtTime(0.025, now, 0.2);
      this.humOsc.frequency.setTargetAtTime(52, now, 0.1);
      this.humGain.gain.setTargetAtTime(0.020, now, 0.2);
    } else if (this.worldId === 'piscine') {
      // Vaulted abandoned 1930s French bathhouse: hollow breeze through arched windows, echoing drips & distant birds outside
      const gust = 0.5 + 0.5 * Math.sin(time * 0.22) * Math.cos(time * 0.11);
      this.windFilter.frequency.setTargetAtTime(195 + gust * 140, now, 0.3);
      this.windFilter.Q.setTargetAtTime(1.5, now, 0.3);
      this.windGain.gain.setTargetAtTime(0.13 + gust * 0.08, now, 0.25);
      this.creekGain.gain.setTargetAtTime(0.0, now, 0.2);
      this.cascGain.gain.setTargetAtTime(0.025, now, 0.2);
      this.humGain.gain.setTargetAtTime(0.0, now, 0.2);

      if (now >= this.nextEventTime) {
        if (Math.random() < 0.72) {
          this._playEchoDrip(playerPos, rightX, rightZ);
        } else {
          this._playWoodlandBird();
        }
        this.nextEventTime = now + 1.9 + Math.random() * 3.6;
      }
    } else if (this.worldId === 'london') {
      // Quiet morning breeze through shattered Victorian brick arches + warm ember hiss near (8.4, -6.0) + rare distant bell!
      const gust = 0.5 + 0.5 * Math.sin(time * 0.21) * Math.cos(time * 0.09);
      this.windFilter.frequency.setTargetAtTime(210 + gust * 220, now, 0.3);
      this.windFilter.Q.setTargetAtTime(1.6, now, 0.3);
      this.windGain.gain.setTargetAtTime(0.14 + gust * 0.14, now, 0.25);
      this.humGain.gain.setTargetAtTime(0.0, now, 0.2);

      // Subtle ember hiss near hearth (8.4, -6.0)
      const edx = 8.4 - playerPos.x;
      const edz = -6.0 - playerPos.z;
      const eDist = Math.hypot(edx, edz);
      if (this.creekPanner) this.creekPanner.pan.setTargetAtTime(clamp((edx * rightX + edz * rightZ) / (eDist + 1.2), -0.9, 0.9), now, 0.12);
      this.creekFilter.frequency.setTargetAtTime(2100 + Math.sin(time * 7.5) * 420, now, 0.12);
      this.creekGain.gain.setTargetAtTime(clamp(0.28 / (1.0 + eDist * 0.35), 0.005, 0.18), now, 0.15);
      this.cascGain.gain.setTargetAtTime(0.02, now, 0.2);

      if (now >= this.nextEventTime) {
        this._playDistantLondonBell();
        this.nextEventTime = now + 9.5 + Math.random() * 11.0;
      }
    }
  }

  _playWoodlandBird() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const pan = (Math.random() - 0.5) * 1.6;
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const env = this.ctx.createGain();
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    const baseFreq = 2300 + Math.random() * 1700;
    const notes = 2 + Math.floor(Math.random() * 3);
    env.gain.setValueAtTime(0.0001, now);
    let t = now;
    for (let i = 0; i < notes; i++) {
      const dur = 0.08 + Math.random() * 0.09;
      const f1 = baseFreq * (0.88 + Math.random() * 0.34);
      const f2 = f1 * (0.85 + Math.random() * 0.32);
      osc.frequency.setValueAtTime(f1, t);
      osc.frequency.exponentialRampToValueAtTime(f2, t + dur);
      env.gain.linearRampToValueAtTime(0.028 + Math.random() * 0.022, t + dur * 0.25);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      t += dur + 0.05 + Math.random() * 0.06;
    }
    if (panner) {
      panner.pan.value = clamp(pan, -0.9, 0.9);
      osc.connect(env).connect(panner).connect(this.master);
    } else {
      osc.connect(env).connect(this.master);
    }
    osc.start(now);
    osc.stop(t + 0.05);
  }

  _playEchoDrip(playerPos, rightX, rightZ) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const dist = Math.hypot(playerPos.x, playerPos.z);
    const pan = clamp((-playerPos.x * rightX - playerPos.z * rightZ) / (dist + 2.0), -0.85, 0.85);
    const vol = clamp(0.11 / (1.0 + dist * 0.08), 0.015, 0.08);
    // Primary drop + two soft atrium slap-back echoes
    [0, 0.24, 0.52].forEach((delay, idx) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      const f0 = 1150 + Math.random() * 480;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, now + delay);
      osc.frequency.exponentialRampToValueAtTime(f0 * 1.65, now + delay + 0.055);
      env.gain.setValueAtTime(0.0001, now + delay);
      env.gain.linearRampToValueAtTime(vol * Math.pow(0.45, idx), now + delay + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.075);
      if (panner) {
        panner.pan.value = pan * (idx === 0 ? 1 : -0.4);
        osc.connect(env).connect(panner).connect(this.master);
      } else {
        osc.connect(env).connect(this.master);
      }
      osc.start(now + delay);
      osc.stop(now + delay + 0.09);
    });
  }

  _playDistantLondonBell() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    // Deep solemn distant Westminster-like harmonic chime
    const partials = [[196, 0.026, 4.2], [392, 0.012, 2.8], [466.16, 0.009, 2.2]];
    for (const [freq, amp, dur] of partials) {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(amp, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(env).connect(this.master);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    }
  }

  playFootstep(surface, intensity = 0.7) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    let dur = 0.14;
    let peak = 0.22 * intensity;
    if (surface === 'water') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400 + Math.random() * 450, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.22);
      filter.Q.value = 1.2;
      dur = 0.24;
      peak = 0.30 * intensity;
    } else if (surface === 'tile' || surface === 'marble' || surface === 'stone' || surface === 'cobble') {
      filter.type = 'highpass';
      filter.frequency.value = (surface === 'marble' ? 1250 : 950) + Math.random() * 350;
      dur = 0.07;
      peak = 0.19 * intensity;
    } else if (surface === 'metal') {
      filter.type = 'bandpass';
      filter.frequency.value = 720 + Math.random() * 220;
      filter.Q.value = 3.2;
      dur = 0.11;
      peak = 0.24 * intensity;
    } else if (surface === 'gravel') {
      filter.type = 'bandpass';
      filter.frequency.value = 1650 + Math.random() * 550;
      filter.Q.value = 0.85;
      dur = 0.17;
      peak = 0.25 * intensity;
    } else if (surface === 'carpet' || surface === 'moss') {
      filter.type = 'lowpass';
      filter.frequency.value = 340 + Math.random() * 110;
      dur = 0.13;
      peak = 0.13 * intensity;
    } else if (surface === 'wood') {
      filter.type = 'bandpass';
      filter.frequency.value = 260 + Math.random() * 80;
      filter.Q.value = 2.6;
      dur = 0.13;
      peak = 0.26 * intensity;
    } else {
      filter.type = 'bandpass';
      filter.frequency.value = 1200 + Math.random() * 500;
      filter.Q.value = 0.9;
      dur = 0.16;
      peak = 0.22 * intensity;
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);
    src.connect(filter).connect(gain).connect(this.master);
    src.start(now, Math.random() * 2.2, dur + 0.04);
  }
}
