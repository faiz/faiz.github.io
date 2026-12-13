// Pure Procedural Spatial Forest Acoustics (Web Audio API, zero external audio files):
// - Canopy wind sighing softly through pine needles & birch leaves
// - Stereo-panned babbling forest creek & Emerald Pool cascade (tracks player position & heading!)
// - Occasional distant woodland birdsong melodies with organic forest decay
// - Surface-aware footstep foley (duff/pine needles, damp moss, granite stone, hollow mossy log, shallow water splash!)

import { clamp, streamCenterX } from '../world/terrainMath.js';

export class ForestAcoustics {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.volume = 0.65;
    this.started = false;
    this.nextBirdTime = 0;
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

    // Generate 3-second seamless pink-brown noise buffer for wind, water, and footsteps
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

    // 1. Canopy Breeze Bed (dual gently modulated bandpass filters)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuf;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 340;
    this.windFilter.Q.value = 0.75;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.24;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();

    // 2. Spatial Babbling Creek & Cascade Layer (stereo panned relative to player heading!)
    const creekSrc = this.ctx.createBufferSource();
    creekSrc.buffer = this.noiseBuf;
    creekSrc.loop = true;
    this.creekFilter = this.ctx.createBiquadFilter();
    this.creekFilter.type = 'bandpass';
    this.creekFilter.frequency.value = 950;
    this.creekFilter.Q.value = 0.65;
    this.creekPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    this.creekGain = this.ctx.createGain();
    this.creekGain.gain.value = 0.08;
    if (this.creekPanner) {
      creekSrc.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master);
    } else {
      creekSrc.connect(this.creekFilter).connect(this.creekGain).connect(this.master);
    }
    creekSrc.start();

    // 3. Deeper Cascade Rumble near Emerald Pool waterfall (-13.1, -17.5)
    const cascSrc = this.ctx.createBufferSource();
    cascSrc.buffer = this.noiseBuf;
    cascSrc.loop = true;
    const cascFilt = this.ctx.createBiquadFilter();
    cascFilt.type = 'lowpass';
    cascFilt.frequency.value = 620;
    this.cascPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    this.cascGain = this.ctx.createGain();
    this.cascGain.gain.value = 0.03;
    if (this.cascPanner) {
      cascSrc.connect(cascFilt).connect(this.cascPanner).connect(this.cascGain).connect(this.master);
    } else {
      cascSrc.connect(cascFilt).connect(this.cascGain).connect(this.master);
    }
    cascSrc.start();

    this.nextBirdTime = this.ctx.currentTime + 2.5;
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

    // Modulate forest canopy breeze organically
    const gust = 0.5 + 0.5 * Math.sin(time * 0.27) * Math.cos(time * 0.13);
    this.windFilter.frequency.setTargetAtTime(240 + gust * 290, now, 0.25);
    this.windGain.gain.setTargetAtTime(0.16 + gust * 0.16, now, 0.25);

    // Spatial creek tracking
    const sx = streamCenterX(playerPos.z);
    const dx = sx - playerPos.x;
    const creekDist = Math.abs(dx);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const creekPan = clamp((dx * rightX) / (creekDist + 2.0), -0.88, 0.88);
    const creekVol = clamp(0.42 / (1.0 + creekDist * 0.16), 0.03, 0.36);
    if (this.creekPanner) this.creekPanner.pan.setTargetAtTime(creekPan, now, 0.12);
    this.creekGain.gain.setTargetAtTime(creekVol, now, 0.12);
    this.creekFilter.frequency.setTargetAtTime(750 + Math.sin(time * 2.1) * 140 + creekVol * 700, now, 0.15);

    // Spatial cascade tracking at (-13.1, -17.5)
    const cdx = -13.1 - playerPos.x;
    const cdz = -17.5 - playerPos.z;
    const cDist = Math.hypot(cdx, cdz);
    const cascPan = clamp((cdx * rightX + cdz * rightZ) / (cDist + 1.5), -0.9, 0.9);
    const cascVol = clamp(0.65 / (1.0 + cDist * 0.12), 0.015, 0.45);
    if (this.cascPanner) this.cascPanner.pan.setTargetAtTime(cascPan, now, 0.12);
    this.cascGain.gain.setTargetAtTime(cascVol, now, 0.12);

    // Occasional delicate woodland birdsong chirps in the upper canopy
    if (now >= this.nextBirdTime) {
      this._playWoodlandBird();
      this.nextBirdTime = now + 3.2 + Math.random() * 5.8;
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
      peak = 0.32 * intensity;
    } else if (surface === 'stone') {
      filter.type = 'highpass';
      filter.frequency.value = 950 + Math.random() * 350;
      dur = 0.075;
      peak = 0.18 * intensity;
    } else if (surface === 'wood') {
      filter.type = 'bandpass';
      filter.frequency.value = 260 + Math.random() * 80;
      filter.Q.value = 2.6;
      dur = 0.13;
      peak = 0.28 * intensity;
    } else if (surface === 'moss') {
      filter.type = 'lowpass';
      filter.frequency.value = 420 + Math.random() * 140;
      dur = 0.15;
      peak = 0.16 * intensity;
    } else {
      // Pine needles & fallen leaves duff crunch
      filter.type = 'bandpass';
      filter.frequency.value = 1200 + Math.random() * 500;
      filter.Q.value = 0.9;
      dur = 0.16;
      peak = 0.22 * intensity;
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);

    src.connect(filter).connect(gain).connect(this.master);
    src.start(now, Math.random() * 2.2, dur + 0.04);
  }
}
