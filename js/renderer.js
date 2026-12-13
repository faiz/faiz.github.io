// Hybrid WebGL2 Real-Time Global Illumination Rendering Engine:
// 1. One-time procedural 3D alpine terrain, conifer forests, angular granite boulders, meadow reeds, PBR detail maps & sky visibility
// 2. Real-time 2-bounce GPU radiosity GI solver (128x128 RGBA16F)
// 3. Hardware PCF soft shadow map (1024-2048px DEPTH_COMPONENT24)
// 4. Mirror planar lake reflection pass (reflected mountains, 3D pines, boulders, sky, volumetric clouds & lightning)
// 5. Full 3D PBR + GI opaque pass -> depth/color blit -> Snell refracted alpine lake water -> hardware depth-tested 3D particles
// 6. Half-res shadow-mapped 3D volumetric god rays & drifting valley mist -> depth-aware bilateral upsample
// 7. Dual-filter HDR bloom + depth-occluded optical solar starburst flare + ACES filmic tone mapping
// 8. Adaptive resolution scaling for silky performance across desktop, mobile & software WebGL

import { mat4LookAt, mat4Ortho, mat4Multiply, mat4TransformPoint } from './math.js';
import {
    buildTerrainMesh,
    buildWaterMesh,
    buildConiferTreeMesh,
    buildForestInstances,
    buildBoulderMesh,
    buildBoulderInstances,
    buildFoliageMesh,
    buildFoliageInstances,
    buildValleyGIData,
} from './terrain.js';
import { FULLSCREEN_VERT, SKY_FULLSCREEN_VERT } from './shaders/common.js';
import { DETAIL_TEX_FRAG } from './shaders/textures.js';
import { GI_PROPS_FRAG, GI_DIRECT_FRAG, GI_BOUNCE_FRAG, GI_BLUR_FRAG } from './shaders/gi.js';
import {
    TERRAIN_VERT,
    TERRAIN_FRAG,
    TREE_VERT,
    TREE_FRAG,
    BOULDER_VERT,
    BOULDER_FRAG,
    FOLIAGE_VERT,
    FOLIAGE_FRAG,
    SHADOW_TERRAIN_VERT,
    SHADOW_TREE_VERT,
    SHADOW_BOULDER_VERT,
    SHADOW_FRAG,
} from './shaders/pbr.js';
import { WATER_VERT, WATER_FRAG } from './shaders/water.js';
import {
    SKY_CLOUDS_FRAG,
    VOLUMETRIC_GODRAYS_FRAG,
    VOLUMETRIC_UPSAMPLE_FRAG,
} from './shaders/atmosphere.js';
import { PARTICLES_VERT, PARTICLES_FRAG } from './shaders/particles.js';
import {
    BLOOM_PREFILTER_FRAG,
    BLOOM_DOWN_FRAG,
    BLOOM_UP_FRAG,
    COMPOSITE_FRAG,
} from './shaders/post.js';

export class GIRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        const gl = canvas.getContext('webgl2', {
            antialias: false,
            depth: false,
            stencil: false,
            alpha: false,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: true,
        });
        if (!gl) {
            throw new Error('WebGL2 is required for this real-time Global Illumination experience.');
        }
        this.gl = gl;

        const extFloat = gl.getExtension('EXT_color_buffer_float');
        const extHalfFloat = gl.getExtension('EXT_color_buffer_half_float');
        gl.getExtension('OES_texture_float_linear');
        gl.getExtension('OES_texture_half_float_linear');

        if (!extFloat && !extHalfFloat) {
            throw new Error('WebGL2 floating-point framebuffer support (EXT_color_buffer_float) is unavailable.');
        }

        const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
        this.gpuName = debugExt
            ? gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)
            : gl.getParameter(gl.RENDERER);

        this.isSoftwareGpu = /swiftshader|llvmpipe|softpipe|basic render/i.test(this.gpuName || '');
        this.isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

        this.hdrInternalFormat = gl.RGBA16F;
        this.hdrType = gl.HALF_FLOAT;
        this.emptyVao = gl.createVertexArray();

        // Compile all GLSL 300 es shader programs
        this.programs = {
            detailTex: this._createProgram(FULLSCREEN_VERT, DETAIL_TEX_FRAG, 'detailTex'),
            giProps: this._createProgram(FULLSCREEN_VERT, GI_PROPS_FRAG, 'giProps'),
            giDirect: this._createProgram(FULLSCREEN_VERT, GI_DIRECT_FRAG, 'giDirect'),
            giBounce: this._createProgram(FULLSCREEN_VERT, GI_BOUNCE_FRAG, 'giBounce'),
            giBlur: this._createProgram(FULLSCREEN_VERT, GI_BLUR_FRAG, 'giBlur'),

            shadowTerrain: this._createProgram(SHADOW_TERRAIN_VERT, SHADOW_FRAG, 'shadowTerrain'),
            shadowTree: this._createProgram(SHADOW_TREE_VERT, SHADOW_FRAG, 'shadowTree'),
            shadowBoulder: this._createProgram(SHADOW_BOULDER_VERT, SHADOW_FRAG, 'shadowBoulder'),

            terrain: this._createProgram(TERRAIN_VERT, TERRAIN_FRAG, 'terrain'),
            tree: this._createProgram(TREE_VERT, TREE_FRAG, 'tree'),
            boulder: this._createProgram(BOULDER_VERT, BOULDER_FRAG, 'boulder'),
            foliage: this._createProgram(FOLIAGE_VERT, FOLIAGE_FRAG, 'foliage'),

            water: this._createProgram(WATER_VERT, WATER_FRAG, 'water'),
            skyClouds: this._createProgram(SKY_FULLSCREEN_VERT, SKY_CLOUDS_FRAG, 'skyClouds'),
            volGodRays: this._createProgram(FULLSCREEN_VERT, VOLUMETRIC_GODRAYS_FRAG, 'volGodRays'),
            volUpsample: this._createProgram(FULLSCREEN_VERT, VOLUMETRIC_UPSAMPLE_FRAG, 'volUpsample'),
            particles: this._createProgram(PARTICLES_VERT, PARTICLES_FRAG, 'particles'),

            bloomPrefilter: this._createProgram(FULLSCREEN_VERT, BLOOM_PREFILTER_FRAG, 'bloomPrefilter'),
            bloomDown: this._createProgram(FULLSCREEN_VERT, BLOOM_DOWN_FRAG, 'bloomDown'),
            bloomUp: this._createProgram(FULLSCREEN_VERT, BLOOM_UP_FRAG, 'bloomUp'),
            composite: this._createProgram(FULLSCREEN_VERT, COMPOSITE_FRAG, 'composite'),
        };

        // Generate 3D alpine valley geometry & upload to GPU VAOs
        this._buildSceneGeometry();

        // Bake 512x512 seamless procedural PBR rock fracture / strata detail texture
        this.detailTex = this._bakeDetailTexture();

        // Allocate GPU Radiosity GI buffers (128x128 RGBA16F) & bake Sky Visibility once
        this.giSize = 128;
        this.giPropsFbo = this._createColorFbo(this.giSize, this.giSize, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this.giDirectFbo = this._createColorFbo(this.giSize, this.giSize, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this.giBounceAFbo = this._createColorFbo(this.giSize, this.giSize, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this.giBounceBFbo = this._createColorFbo(this.giSize, this.giSize, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this.giFinalFbo = this._createColorFbo(this.giSize, this.giSize, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this._bakeSkyVisibility();

        // Quality & adaptive resolution configuration
        this.qualityMode = 'auto';
        if (this.isSoftwareGpu) {
            this.renderScale = 0.72;
            this.shadowSize = 1024;
            this.cloudSteps = 10;
            this.volSteps = 14;
            this.particleCount = 900;
        } else if (this.isMobile) {
            this.renderScale = 0.80;
            this.shadowSize = 1024;
            this.cloudSteps = 12;
            this.volSteps = 16;
            this.particleCount = 1400;
        } else {
            this.renderScale = Math.min(window.devicePixelRatio || 1, 1.25);
            this.shadowSize = 2048;
            this.cloudSteps = 16;
            this.volSteps = 22;
            this.particleCount = 2400;
        }

        this.shadowFbo = this._createDepthOnlyFbo(this.shadowSize, this.shadowSize);

        // Screen-dependent FBOs
        this.renderWidth = 0;
        this.renderHeight = 0;
        this.displayWidth = 0;
        this.displayHeight = 0;
        this.mainFbo = null;
        this.opaqueCopyFbo = null;
        this.reflFbo = null;
        this.volFbo = null;
        this.litSceneFbo = null;
        this.bloomChain = null;

        // Interactive user parameters
        this.giBounceIntensity = 1.0;
        this.exposure = 0.0;

        // Telemetry & adaptive scaler state
        this.smoothFrameMs = 16.6;
        this.adaptiveCooldown = 2.2;
        this.frameIndex = 0;
        this.lastGiSignature = '';

        this.resize(true);
    }

    setQualityMode(mode) {
        this.qualityMode = mode;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
        let desiredShadow = this.shadowSize;

        if (mode === 'low') {
            this.renderScale = 0.62;
            desiredShadow = 1024;
            this.cloudSteps = 10;
            this.volSteps = 14;
            this.particleCount = 900;
        } else if (mode === 'medium') {
            this.renderScale = 0.85;
            desiredShadow = 1024;
            this.cloudSteps = 13;
            this.volSteps = 18;
            this.particleCount = 1600;
        } else if (mode === 'high') {
            this.renderScale = Math.min(dpr, 1.25);
            desiredShadow = 2048;
            this.cloudSteps = 16;
            this.volSteps = 22;
            this.particleCount = 2400;
        } else if (mode === 'ultra') {
            this.renderScale = Math.min(dpr, 1.75);
            desiredShadow = 2048;
            this.cloudSteps = 20;
            this.volSteps = 26;
            this.particleCount = 3400;
        } else {
            // Auto adaptive mode
            this.renderScale = this.isSoftwareGpu ? 0.72 : (this.isMobile ? 0.80 : Math.min(dpr, 1.2));
            desiredShadow = (this.isSoftwareGpu || this.isMobile) ? 1024 : 2048;
            this.cloudSteps = this.isSoftwareGpu ? 10 : (this.isMobile ? 12 : 16);
            this.volSteps = this.isSoftwareGpu ? 14 : (this.isMobile ? 16 : 22);
            this.particleCount = this.isSoftwareGpu ? 900 : (this.isMobile ? 1400 : 2400);
            this.adaptiveCooldown = 1.4;
        }

        if (desiredShadow !== this.shadowSize) {
            this.shadowSize = desiredShadow;
            this._deleteFbo(this.shadowFbo);
            this.shadowFbo = this._createDepthOnlyFbo(this.shadowSize, this.shadowSize);
        }
        this.resize(true);
    }

    resize(force = false) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
        const cssW = Math.max(1, this.canvas.clientWidth || window.innerWidth);
        const cssH = Math.max(1, this.canvas.clientHeight || window.innerHeight);

        const dispW = Math.max(2, Math.floor(cssW * dpr));
        const dispH = Math.max(2, Math.floor(cssH * dpr));

        const effScale = Math.min(this.renderScale, dpr);
        const renW = Math.max(200, Math.floor(cssW * effScale));
        const renH = Math.max(120, Math.floor(cssH * effScale));

        if (!force && dispW === this.displayWidth && dispH === this.displayHeight && renW === this.renderWidth && renH === this.renderHeight) {
            return;
        }

        this.displayWidth = dispW;
        this.displayHeight = dispH;
        this.canvas.width = dispW;
        this.canvas.height = dispH;

        if (renW !== this.renderWidth || renH !== this.renderHeight || !this.mainFbo) {
            this.renderWidth = renW;
            this.renderHeight = renH;
            this._rebuildScreenFbos();
        }
    }

    updateAdaptiveQuality(dt) {
        const ms = Math.min(dt * 1000.0, 200.0);
        this.smoothFrameMs = this.smoothFrameMs * 0.90 + ms * 0.10;

        if (this.qualityMode !== 'auto') return;

        this.adaptiveCooldown -= dt;
        if (this.adaptiveCooldown > 0.0) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.45);
        const minScale = this.isSoftwareGpu ? 0.72 : 0.58;
        const maxScale = this.isSoftwareGpu ? 0.80 : Math.max(0.90, Math.min(dpr, 1.35));

        if (this.smoothFrameMs > 28.0 && !this.isSoftwareGpu) {
            const nextScale = Math.max(minScale, Math.round((this.renderScale - 0.08) * 20) / 20);
            if (nextScale < this.renderScale - 0.01) {
                this.renderScale = nextScale;
                this.volSteps = Math.max(12, this.volSteps - 2);
                this.cloudSteps = Math.max(10, this.cloudSteps - 2);
                this.resize(true);
                this.adaptiveCooldown = 1.8;
            }
        } else if (this.smoothFrameMs < 13.5 && !this.isSoftwareGpu) {
            const nextScale = Math.min(maxScale, Math.round((this.renderScale + 0.08) * 20) / 20);
            if (nextScale > this.renderScale + 0.01) {
                this.renderScale = nextScale;
                this.volSteps = Math.min(22, this.volSteps + 2);
                this.cloudSteps = Math.min(16, this.cloudSteps + 2);
                this.resize(true);
                this.adaptiveCooldown = 2.2;
            }
        }
    }

    getTelemetry() {
        return {
            fps: Math.round(1000.0 / Math.max(this.smoothFrameMs, 1.0)),
            width: this.renderWidth,
            height: this.renderHeight,
            scalePct: Math.round((this.renderWidth / Math.max(this.displayWidth, 1)) * 100),
            shadowSize: this.shadowSize,
            gpu: this.gpuName,
        };
    }

    render(time, camera, weather) {
        const gl = this.gl;
        const w = weather.current;

        // ---------------------------------------------------------------------
        // PASS 1: Real-Time 2-Bounce GPU Radiosity Global Illumination (128x128)
        // ---------------------------------------------------------------------
        const giSig = `${weather.sunElevation.toFixed(2)}_${w.overcast.toFixed(2)}_${w.rain.toFixed(2)}_${w.snow.toFixed(2)}_${w.wetness.toFixed(2)}_${weather.lightningFlash.toFixed(3)}_${weather.lightningSeed.toFixed(1)}`;
        if (giSig !== this.lastGiSignature) {
            this.lastGiSignature = giSig;
            this._runGISolver(weather);
        }

        // Compute directional Sun Shadow Matrix framing the sculpted alpine valley
        const sunDir = weather.sunDir;
        const shadowSunY = Math.max(sunDir[1], 0.08);
        const shadowDirLen = Math.hypot(sunDir[0], shadowSunY, sunDir[2]) || 1.0;
        const sdx = sunDir[0] / shadowDirLen;
        const sdy = shadowSunY / shadowDirLen;
        const sdz = sunDir[2] / shadowDirLen;

        const valleyCenter = [0.0, 5.0, -10.0];
        const lightEye = [
            valleyCenter[0] + sdx * 130.0,
            valleyCenter[1] + sdy * 130.0,
            valleyCenter[2] + sdz * 130.0,
        ];
        const lightView = mat4LookAt(lightEye, valleyCenter, [0.0, 1.0, 0.0]);
        const lightProj = mat4Ortho(-94.0, 94.0, -94.0, 94.0, 6.0, 275.0);
        const lightViewProj = mat4Multiply(lightProj, lightView);

        // ---------------------------------------------------------------------
        // PASS 2: Hardware Sun Shadow Map (DEPTH_COMPONENT24)
        // ---------------------------------------------------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo.fbo);
        gl.viewport(0, 0, this.shadowSize, this.shadowSize);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.depthFunc(gl.LESS);
        gl.disable(gl.BLEND);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);
        gl.enable(gl.POLYGON_OFFSET_FILL);
        gl.polygonOffset(1.8, 3.2);
        gl.clear(gl.DEPTH_BUFFER_BIT);

        this._drawShadowCasters(lightViewProj, time, w.windStrength);
        gl.disable(gl.POLYGON_OFFSET_FILL);

        // ---------------------------------------------------------------------
        // PASS 3: Mirrored Planar Lake Reflection Pass (Half-Res HDR + Depth)
        // ---------------------------------------------------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.reflFbo.fbo);
        gl.viewport(0, 0, this.reflFbo.w, this.reflFbo.h);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        this._drawOpaqueWorld(camera.reflPos, camera.reflViewProjMat, lightViewProj, time, weather, 1.0, false);
        this._drawSkyDome(camera.reflPos, camera.reflInvViewProjMat, time, weather, Math.max(8, this.cloudSteps - 4));

        // ---------------------------------------------------------------------
        // PASS 4: Main 3D Opaque Scene Pass (3D World -> Early-Z Sky & Volumetric Clouds)
        // ---------------------------------------------------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.mainFbo.fbo);
        gl.viewport(0, 0, this.renderWidth, this.renderHeight);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        this._drawOpaqueWorld(camera.pos, camera.viewProjMat, lightViewProj, time, weather, 0.0, true);
        this._drawSkyDome(camera.pos, camera.invViewProjMat, time, weather, this.cloudSteps);

        // ---------------------------------------------------------------------
        // PASS 5: Copy Opaque Color + Depth -> Render Alpine Lake Water
        // ---------------------------------------------------------------------
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.mainFbo.fbo);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.opaqueCopyFbo.fbo);
        gl.blitFramebuffer(
            0, 0, this.renderWidth, this.renderHeight,
            0, 0, this.renderWidth, this.renderHeight,
            gl.COLOR_BUFFER_BIT, gl.NEAREST
        );
        gl.blitFramebuffer(
            0, 0, this.renderWidth, this.renderHeight,
            0, 0, this.renderWidth, this.renderHeight,
            gl.DEPTH_BUFFER_BIT, gl.NEAREST
        );

        gl.bindFramebuffer(gl.FRAMEBUFFER, this.mainFbo.fbo);
        gl.viewport(0, 0, this.renderWidth, this.renderHeight);
        this._drawWater(camera, lightViewProj, time, weather);

        // ---------------------------------------------------------------------
        // PASS 6: Hardware Depth-Tested 3D Atmospheric Particles (Motes / Rain / Snow)
        // ---------------------------------------------------------------------
        this._drawParticles(camera, time, weather);

        // ---------------------------------------------------------------------
        // PASS 7: Half-Res Shadow-Mapped 3D Volumetric God Rays & Valley Mist
        // ---------------------------------------------------------------------
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(this.emptyVao);

        gl.bindFramebuffer(gl.FRAMEBUFFER, this.volFbo.fbo);
        gl.viewport(0, 0, this.volFbo.w, this.volFbo.h);
        const pVol = this.programs.volGodRays;
        gl.useProgram(pVol.program);
        this._bindTex(pVol, 'uDepthTex', this.mainFbo.depthTex, 0);
        this._bindTex(pVol, 'uShadowMap', this.shadowFbo.depthTex, 1);
        this._bindTex(pVol, 'uGIIndirectTex', this.giFinalFbo.tex, 2);

        gl.uniformMatrix4fv(pVol.u.uInvViewProj, false, camera.invViewProjMat);
        gl.uniformMatrix4fv(pVol.u.uLightViewProj, false, lightViewProj);
        gl.uniform3fv(pVol.u.uCamPos, camera.pos);
        gl.uniform3fv(pVol.u.uSunDir, weather.sunDir);
        gl.uniform3fv(pVol.u.uSunColor, weather.sunColor);
        gl.uniform1f(pVol.u.uTime, time);
        gl.uniform1i(pVol.u.uVolSteps, this.volSteps);
        gl.uniform1f(pVol.u.uOvercast, w.overcast);
        gl.uniform1f(pVol.u.uRain, w.rain);
        gl.uniform1f(pVol.u.uSnow, w.snow);
        gl.uniform1f(pVol.u.uFogDensity, w.fogDensity);
        gl.uniform1f(pVol.u.uGodRayStrength, w.godRayStrength);
        gl.uniform1f(pVol.u.uGIBounce, this.giBounceIntensity);
        gl.uniform3fv(pVol.u.uLightningPos, weather.lightningPos);
        gl.uniform1f(pVol.u.uLightningFlash, weather.lightningFlash);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // ---------------------------------------------------------------------
        // PASS 8: Depth-Aware Bilateral Upsample & Composite Volumetric Layer
        // ---------------------------------------------------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.litSceneFbo.fbo);
        gl.viewport(0, 0, this.renderWidth, this.renderHeight);
        const pUpVol = this.programs.volUpsample;
        gl.useProgram(pUpVol.program);
        this._bindTex(pUpVol, 'uSceneTex', this.mainFbo.tex, 0);
        this._bindTex(pUpVol, 'uSceneDepthTex', this.mainFbo.depthTex, 1);
        this._bindTex(pUpVol, 'uVolTex', this.volFbo.tex, 2);
        gl.uniform2f(pUpVol.u.uVolTexelSize, 1.0 / this.volFbo.w, 1.0 / this.volFbo.h);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // ---------------------------------------------------------------------
        // PASS 9: Dual-Filter HDR Optical Bloom Pyramid
        // ---------------------------------------------------------------------
        const bc = this.bloomChain;
        gl.viewport(0, 0, bc.down[0].w, bc.down[0].h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, bc.down[0].fbo);
        const pPre = this.programs.bloomPrefilter;
        gl.useProgram(pPre.program);
        this._bindTex(pPre, 'uHdrTex', this.litSceneFbo.tex, 0);
        gl.uniform1f(pPre.u.uThreshold, 1.45);
        gl.uniform1f(pPre.u.uSoftKnee, 0.50);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        const pDown = this.programs.bloomDown;
        gl.useProgram(pDown.program);
        for (let i = 1; i < bc.down.length; i++) {
            const src = bc.down[i - 1];
            const dst = bc.down[i];
            gl.viewport(0, 0, dst.w, dst.h);
            gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
            this._bindTex(pDown, 'uSrcTex', src.tex, 0);
            gl.uniform2f(pDown.u.uTexelSize, 1.0 / src.w, 1.0 / src.h);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        }

        const pUp = this.programs.bloomUp;
        gl.useProgram(pUp.program);
        let prevUp = bc.down[bc.down.length - 1];
        for (let i = bc.up.length - 1; i >= 0; i--) {
            const dst = bc.up[i];
            const base = bc.down[i];
            gl.viewport(0, 0, dst.w, dst.h);
            gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
            this._bindTex(pUp, 'uSrcTex', prevUp.tex, 0);
            this._bindTex(pUp, 'uBaseTex', base.tex, 1);
            gl.uniform2f(pUp.u.uTexelSize, 1.0 / prevUp.w, 1.0 / prevUp.h);
            gl.uniform1f(pUp.u.uRadius, 1.15);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            prevUp = dst;
        }

        // ---------------------------------------------------------------------
        // PASS 10: Final ACES Filmic Tone Mapping + Starburst Sun Flare + Vignette
        // ---------------------------------------------------------------------
        // Project distant sun point into screen UV for depth-occluded starburst glare
        const sunFarPt = [
            camera.pos[0] + sunDir[0] * 300.0,
            camera.pos[1] + sunDir[1] * 300.0,
            camera.pos[2] + sunDir[2] * 300.0,
        ];
        const sunDotFwd =
            sunDir[0] * camera.forward[0] +
            sunDir[1] * camera.forward[1] +
            sunDir[2] * camera.forward[2];
        const sunProj = mat4TransformPoint(camera.viewProjMat, sunFarPt);
        const sunUvX = sunProj[0] * 0.5 + 0.5;
        const sunUvY = sunProj[1] * 0.5 + 0.5;
        const clearFactor = Math.max(0.0, 1.0 - Math.min(1.0, w.overcast * 0.8 + w.rain * 0.95));
        const sunScreenVis =
            sunDotFwd > 0.25 && sunDir[1] > -0.02 && sunUvX > -0.1 && sunUvX < 1.1 && sunUvY > -0.1 && sunUvY < 1.1
                ? Math.min(1.0, (sunDotFwd - 0.25) * 2.5) * clearFactor
                : 0.0;

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, this.displayWidth, this.displayHeight);
        const pComp = this.programs.composite;
        gl.useProgram(pComp.program);
        this._bindTex(pComp, 'uHdrTex', this.litSceneFbo.tex, 0);
        this._bindTex(pComp, 'uBloomTex', bc.up[0].tex, 1);
        this._bindTex(pComp, 'uDepthTex', this.mainFbo.depthTex, 2);

        gl.uniform1f(pComp.u.uExposure, this.exposure + w.exposureBias);
        gl.uniform1f(pComp.u.uBloomIntensity, w.bloomIntensity);
        gl.uniform2f(pComp.u.uResolution, this.displayWidth, this.displayHeight);
        gl.uniform2f(pComp.u.uSunScreenUv, sunUvX, sunUvY);
        gl.uniform1f(pComp.u.uSunScreenVis, sunScreenVis);
        gl.uniform3fv(pComp.u.uSunColor, weather.sunColor);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
        this.frameIndex += 1;
    }

    _runGISolver(weather) {
        const gl = this.gl;
        const w = weather.current;
        gl.bindVertexArray(this.emptyVao);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);
        gl.viewport(0, 0, this.giSize, this.giSize);

        // 1A: Direct Sun + Sky + Lightning + Water Bounce-0 Injection
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.giDirectFbo.fbo);
        const pDir = this.programs.giDirect;
        gl.useProgram(pDir.program);
        this._bindTex(pDir, 'uValleyAtlas', this.valleyAtlasTex, 0);
        this._bindTex(pDir, 'uGIProps', this.giPropsFbo.tex, 1);
        gl.uniform3fv(pDir.u.uSunDir, weather.sunDir);
        gl.uniform3fv(pDir.u.uSunColor, weather.sunColor);
        gl.uniform1f(pDir.u.uOvercast, w.overcast);
        gl.uniform1f(pDir.u.uRain, w.rain);
        gl.uniform1f(pDir.u.uSnow, w.snow);
        gl.uniform1f(pDir.u.uWetness, w.wetness);
        gl.uniform3fv(pDir.u.uLightningPos, weather.lightningPos);
        gl.uniform1f(pDir.u.uLightningFlash, weather.lightningFlash);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // 1B-1: Bounce 1 Radiosity Gather
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.giBounceAFbo.fbo);
        const pB = this.programs.giBounce;
        gl.useProgram(pB.program);
        this._bindTex(pB, 'uValleyAtlas', this.valleyAtlasTex, 0);
        this._bindTex(pB, 'uGIProps', this.giPropsFbo.tex, 1);
        this._bindTex(pB, 'uDirectTex', this.giDirectFbo.tex, 2);
        this._bindTex(pB, 'uPrevIndirectTex', this.giBounceBFbo.tex, 3);
        gl.uniform1i(pB.u.uPass, 0);
        gl.uniform1f(pB.u.uWetness, w.wetness);
        gl.uniform1f(pB.u.uSnow, w.snow);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // 1B-2: Bounce 2 Radiosity Gather (outputs Bounce 1 + Bounce 2)
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.giBounceBFbo.fbo);
        this._bindTex(pB, 'uPrevIndirectTex', this.giBounceAFbo.tex, 3);
        gl.uniform1i(pB.u.uPass, 1);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // 1C: Edge-Preserving Bilateral Smooth
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.giFinalFbo.fbo);
        const pBlur = this.programs.giBlur;
        gl.useProgram(pBlur.program);
        this._bindTex(pBlur, 'uGITex', this.giBounceBFbo.tex, 0);
        this._bindTex(pBlur, 'uGIProps', this.giPropsFbo.tex, 1);
        gl.uniform2f(pBlur.u.uTexelSize, 1.0 / this.giSize, 1.0 / this.giSize);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    _drawShadowCasters(lightViewProj, time, windStrength) {
        const gl = this.gl;

        // Terrain shadow
        const pST = this.programs.shadowTerrain;
        gl.useProgram(pST.program);
        gl.uniformMatrix4fv(pST.u.uLightViewProj, false, lightViewProj);
        gl.bindVertexArray(this.meshes.terrain.vao);
        gl.drawElements(gl.TRIANGLES, this.meshes.terrain.count, gl.UNSIGNED_INT, 0);

        // Instanced 3D Conifer shadows
        const pSTree = this.programs.shadowTree;
        gl.useProgram(pSTree.program);
        gl.uniformMatrix4fv(pSTree.u.uLightViewProj, false, lightViewProj);
        gl.uniform1f(pSTree.u.uTime, time);
        gl.uniform1f(pSTree.u.uWindStrength, windStrength);
        gl.bindVertexArray(this.meshes.tree.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, this.meshes.tree.count, gl.UNSIGNED_INT, 0, this.meshes.tree.instances);

        // Instanced 3D Granite Boulder shadows
        const pSB = this.programs.shadowBoulder;
        gl.useProgram(pSB.program);
        gl.uniformMatrix4fv(pSB.u.uLightViewProj, false, lightViewProj);
        gl.bindVertexArray(this.meshes.boulder.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, this.meshes.boulder.count, gl.UNSIGNED_INT, 0, this.meshes.boulder.instances);
    }

    _drawSkyDome(camPos, invViewProj, time, weather, cloudSteps) {
        const gl = this.gl;
        const w = weather.current;
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(this.emptyVao);

        const pSky = this.programs.skyClouds;
        gl.useProgram(pSky.program);
        gl.uniformMatrix4fv(pSky.u.uInvViewProj, false, invViewProj);
        gl.uniform3fv(pSky.u.uCamPos, camPos);
        gl.uniform3fv(pSky.u.uSunDir, weather.sunDir);
        gl.uniform3fv(pSky.u.uSunColor, weather.sunColor);
        gl.uniform1f(pSky.u.uTime, time);
        gl.uniform1f(pSky.u.uOvercast, w.overcast);
        gl.uniform1f(pSky.u.uRain, w.rain);
        gl.uniform1f(pSky.u.uSnow, w.snow);
        gl.uniform1f(pSky.u.uCloudCoverage, w.cloudCoverage);
        gl.uniform1f(pSky.u.uCloudDarkness, w.cloudDarkness);
        gl.uniform1f(pSky.u.uWindStrength, w.windStrength);
        gl.uniform1i(pSky.u.uCloudSteps, cloudSteps);
        gl.uniform3fv(pSky.u.uLightningPos, weather.lightningPos);
        gl.uniform1f(pSky.u.uLightningFlash, weather.lightningFlash);
        gl.uniform1f(pSky.u.uLightningSeed, weather.lightningSeed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.depthMask(true);
        gl.depthFunc(gl.LESS);
    }

    _bindSharedPbrUniforms(prog, camPos, viewProj, lightViewProj, time, weather, clipSign) {
        const gl = this.gl;
        const w = weather.current;
        this._bindTex(prog, 'uDetailTex', this.detailTex, 0);
        this._bindTex(prog, 'uShadowMap', this.shadowFbo.depthTex, 1);
        this._bindTex(prog, 'uGIProps', this.giPropsFbo.tex, 2);
        this._bindTex(prog, 'uGIIndirectTex', this.giFinalFbo.tex, 3);

        gl.uniformMatrix4fv(prog.u.uViewProj, false, viewProj);
        gl.uniformMatrix4fv(prog.u.uLightViewProj, false, lightViewProj);
        gl.uniform3fv(prog.u.uCamPos, camPos);
        gl.uniform3fv(prog.u.uSunDir, weather.sunDir);
        gl.uniform3fv(prog.u.uSunColor, weather.sunColor);
        gl.uniform1f(prog.u.uTime, time);

        gl.uniform1f(prog.u.uOvercast, w.overcast);
        gl.uniform1f(prog.u.uRain, w.rain);
        gl.uniform1f(prog.u.uSnow, w.snow);
        gl.uniform1f(prog.u.uWetness, w.wetness);
        gl.uniform1f(prog.u.uFogDensity, w.fogDensity);
        gl.uniform1f(prog.u.uGIBounce, this.giBounceIntensity);
        gl.uniform1f(prog.u.uClipSign, clipSign);
        gl.uniform3fv(prog.u.uLightningPos, weather.lightningPos);
        gl.uniform1f(prog.u.uLightningFlash, weather.lightningFlash);
    }

    _drawOpaqueWorld(camPos, viewProj, lightViewProj, time, weather, clipSign, includeFoliage) {
        const gl = this.gl;
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.depthFunc(gl.LESS);
        gl.disable(gl.BLEND);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);

        // 1. Sculpted Alpine Valley Terrain
        const pT = this.programs.terrain;
        gl.useProgram(pT.program);
        this._bindSharedPbrUniforms(pT, camPos, viewProj, lightViewProj, time, weather, clipSign);
        gl.bindVertexArray(this.meshes.terrain.vao);
        gl.drawElements(gl.TRIANGLES, this.meshes.terrain.count, gl.UNSIGNED_INT, 0);

        // 2. Instanced 3D Multi-Tiered Conifers
        const pTree = this.programs.tree;
        gl.useProgram(pTree.program);
        this._bindSharedPbrUniforms(pTree, camPos, viewProj, lightViewProj, time, weather, clipSign);
        gl.uniform1f(pTree.u.uWindStrength, weather.current.windStrength);
        gl.bindVertexArray(this.meshes.tree.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, this.meshes.tree.count, gl.UNSIGNED_INT, 0, this.meshes.tree.instances);

        // 3. Instanced Sculpted Angular Granite Boulders
        const pB = this.programs.boulder;
        gl.useProgram(pB.program);
        this._bindSharedPbrUniforms(pB, camPos, viewProj, lightViewProj, time, weather, clipSign);
        gl.bindVertexArray(this.meshes.boulder.vao);
        gl.drawElementsInstanced(gl.TRIANGLES, this.meshes.boulder.count, gl.UNSIGNED_INT, 0, this.meshes.boulder.instances);

        // 4. Instanced Swaying Meadow Grass & Shoreline Reeds (double-sided)
        if (includeFoliage) {
            gl.disable(gl.CULL_FACE);
            const pF = this.programs.foliage;
            gl.useProgram(pF.program);
            this._bindSharedPbrUniforms(pF, camPos, viewProj, lightViewProj, time, weather, clipSign);
            gl.uniform1f(pF.u.uWindStrength, weather.current.windStrength);
            gl.bindVertexArray(this.meshes.foliage.vao);
            gl.drawElementsInstanced(gl.TRIANGLES, this.meshes.foliage.count, gl.UNSIGNED_INT, 0, this.meshes.foliage.instances);
        }
    }

    _drawWater(camera, lightViewProj, time, weather) {
        const gl = this.gl;
        const w = weather.current;
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.BLEND);

        const pW = this.programs.water;
        gl.useProgram(pW.program);
        this._bindTex(pW, 'uReflTex', this.reflFbo.tex, 0);
        this._bindTex(pW, 'uOpaqueColorTex', this.opaqueCopyFbo.tex, 1);
        this._bindTex(pW, 'uOpaqueDepthTex', this.opaqueCopyFbo.depthTex, 2);
        this._bindTex(pW, 'uShadowMap', this.shadowFbo.depthTex, 3);
        this._bindTex(pW, 'uDetailTex', this.detailTex, 4);
        this._bindTex(pW, 'uGIIndirectTex', this.giFinalFbo.tex, 5);

        gl.uniformMatrix4fv(pW.u.uViewProj, false, camera.viewProjMat);
        gl.uniformMatrix4fv(pW.u.uReflViewProj, false, camera.reflViewProjMat);
        gl.uniformMatrix4fv(pW.u.uLightViewProj, false, lightViewProj);
        gl.uniform3fv(pW.u.uCamPos, camera.pos);
        gl.uniform1f(pW.u.uNear, camera.near);
        gl.uniform1f(pW.u.uFar, camera.far);
        gl.uniform1f(pW.u.uTime, time);

        gl.uniform3fv(pW.u.uSunDir, weather.sunDir);
        gl.uniform3fv(pW.u.uSunColor, weather.sunColor);
        gl.uniform1f(pW.u.uOvercast, w.overcast);
        gl.uniform1f(pW.u.uRain, w.rain);
        gl.uniform1f(pW.u.uSnow, w.snow);
        gl.uniform1f(pW.u.uFogDensity, w.fogDensity);
        gl.uniform1f(pW.u.uWindStrength, w.windStrength);
        gl.uniform1f(pW.u.uGIBounce, this.giBounceIntensity);
        gl.uniform3fv(pW.u.uLightningPos, weather.lightningPos);
        gl.uniform1f(pW.u.uLightningFlash, weather.lightningFlash);

        gl.bindVertexArray(this.meshes.water.vao);
        gl.drawElements(gl.TRIANGLES, this.meshes.water.count, gl.UNSIGNED_INT, 0);
    }

    _drawParticles(camera, time, weather) {
        const gl = this.gl;
        const w = weather.current;
        // Golden Hour sunlit dust motes appear when clear & sun is up
        const motes = Math.max(0.0, (1.0 - w.overcast - w.rain - w.snow) * Math.min(1.0, Math.max(0.0, weather.sunDir[1] * 8.0)));
        if (w.rain + w.snow + motes < 0.02) return;

        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindVertexArray(this.emptyVao);

        const pPart = this.programs.particles;
        gl.useProgram(pPart.program);
        gl.uniformMatrix4fv(pPart.u.uViewProj, false, camera.viewProjMat);
        gl.uniform3fv(pPart.u.uCamPos, camera.pos);
        gl.uniform3fv(pPart.u.uCamRight, camera.right);
        gl.uniform3fv(pPart.u.uCamUp, camera.up);
        gl.uniform3fv(pPart.u.uCamForward, camera.forward);
        gl.uniform1f(pPart.u.uTime, time);

        gl.uniform1f(pPart.u.uRain, w.rain);
        gl.uniform1f(pPart.u.uSnow, w.snow);
        gl.uniform1f(pPart.u.uMotes, motes);
        gl.uniform1f(pPart.u.uWindStrength, w.windStrength);

        gl.uniform3fv(pPart.u.uSunColor, weather.sunColor);
        gl.uniform3fv(pPart.u.uSkyTint, weather.skyTint);
        gl.uniform1f(pPart.u.uLightningFlash, weather.lightningFlash);

        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.particleCount);
        gl.disable(gl.BLEND);
        gl.depthMask(true);
    }

    _buildSceneGeometry() {
        const gl = this.gl;

        // 1. Terrain mesh (10 floats: pos3, norm3, masks4)
        const terrainData = buildTerrainMesh();
        const terrainVao = this._uploadStaticMesh(terrainData, [
            { loc: 0, size: 3, offset: 0 },
            { loc: 1, size: 3, offset: 3 },
            { loc: 2, size: 4, offset: 6 },
        ]);

        // 2. Water mesh (4 floats: pos3, bedHeight1)
        const waterData = buildWaterMesh();
        const waterVao = this._uploadStaticMesh(waterData, [
            { loc: 0, size: 3, offset: 0 },
            { loc: 1, size: 1, offset: 3 },
        ]);

        // 3. Instanced 3D Multi-Tiered Conifers
        const treeData = buildConiferTreeMesh();
        const forestInst = buildForestInstances();
        const treeVao = this._uploadInstancedMesh(
            treeData,
            [
                { loc: 0, size: 3, offset: 0 },
                { loc: 1, size: 3, offset: 3 },
                { loc: 2, size: 4, offset: 6 },
            ],
            forestInst.instances,
            8,
            [
                { loc: 3, size: 4, offset: 0 },
                { loc: 4, size: 4, offset: 4 },
            ]
        );

        // 4. Instanced Sculpted Angular Granite Boulders
        const boulderData = buildBoulderMesh();
        const boulderInst = buildBoulderInstances();
        const boulderVao = this._uploadInstancedMesh(
            boulderData,
            [
                { loc: 0, size: 3, offset: 0 },
                { loc: 1, size: 3, offset: 3 },
                { loc: 2, size: 2, offset: 6 },
            ],
            boulderInst.instances,
            8,
            [
                { loc: 3, size: 4, offset: 0 },
                { loc: 4, size: 4, offset: 4 },
            ]
        );

        // 5. Instanced Swaying Meadow Grass & Shoreline Reeds
        const foliageData = buildFoliageMesh();
        const foliageInst = buildFoliageInstances();
        const foliageVao = this._uploadInstancedMesh(
            foliageData,
            [
                { loc: 0, size: 3, offset: 0 },
                { loc: 1, size: 3, offset: 3 },
                { loc: 2, size: 2, offset: 6 },
            ],
            foliageInst.instances,
            8,
            [
                { loc: 3, size: 4, offset: 0 },
                { loc: 4, size: 4, offset: 4 },
            ]
        );

        this.meshes = {
            terrain: { vao: terrainVao, count: terrainData.indices.length },
            water: { vao: waterVao, count: waterData.indices.length },
            tree: { vao: treeVao, count: treeData.indices.length, instances: forestInst.count },
            boulder: { vao: boulderVao, count: boulderData.indices.length, instances: boulderInst.count },
            foliage: { vao: foliageVao, count: foliageData.indices.length, instances: foliageInst.count },
        };

        // Upload 256x256 Valley+Forest Float Atlas for GPU Real-Time Radiosity GI
        const atlasSize = 256;
        const atlasData = buildValleyGIData(atlasSize, forestInst);
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, atlasSize, atlasSize, 0, gl.RGBA, gl.FLOAT, atlasData);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.valleyAtlasTex = tex;
    }

    _uploadStaticMesh(mesh, attribs) {
        const gl = this.gl;
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);

        const strideBytes = mesh.stride * 4;
        for (const a of attribs) {
            gl.enableVertexAttribArray(a.loc);
            gl.vertexAttribPointer(a.loc, a.size, gl.FLOAT, false, strideBytes, a.offset * 4);
        }

        const ebo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

        gl.bindVertexArray(null);
        return vao;
    }

    _uploadInstancedMesh(mesh, meshAttribs, instArray, instStride, instAttribs) {
        const gl = this.gl;
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);

        const strideBytes = mesh.stride * 4;
        for (const a of meshAttribs) {
            gl.enableVertexAttribArray(a.loc);
            gl.vertexAttribPointer(a.loc, a.size, gl.FLOAT, false, strideBytes, a.offset * 4);
        }

        const instVbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, instVbo);
        gl.bufferData(gl.ARRAY_BUFFER, instArray, gl.STATIC_DRAW);

        const instStrideBytes = instStride * 4;
        for (const a of instAttribs) {
            gl.enableVertexAttribArray(a.loc);
            gl.vertexAttribPointer(a.loc, a.size, gl.FLOAT, false, instStrideBytes, a.offset * 4);
            gl.vertexAttribDivisor(a.loc, 1);
        }

        const ebo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

        gl.bindVertexArray(null);
        return vao;
    }

    _bakeDetailTexture() {
        const gl = this.gl;
        const size = 512;
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.viewport(0, 0, size, size);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(this.emptyVao);
        gl.useProgram(this.programs.detailTex.program);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.deleteFramebuffer(fbo);

        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.generateMipmap(gl.TEXTURE_2D);
        return tex;
    }

    _bakeSkyVisibility() {
        const gl = this.gl;
        gl.bindVertexArray(this.emptyVao);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.viewport(0, 0, this.giSize, this.giSize);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.giPropsFbo.fbo);
        const p = this.programs.giProps;
        gl.useProgram(p.program);
        this._bindTex(p, 'uValleyAtlas', this.valleyAtlasTex, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    _rebuildScreenFbos() {
        const gl = this.gl;
        this._deleteFbo(this.mainFbo);
        this._deleteFbo(this.opaqueCopyFbo);
        this._deleteFbo(this.reflFbo);
        this._deleteFbo(this.volFbo);
        this._deleteFbo(this.litSceneFbo);
        if (this.bloomChain) {
            this.bloomChain.down.forEach((f) => this._deleteFbo(f));
            this.bloomChain.up.forEach((f) => this._deleteFbo(f));
        }

        const w = this.renderWidth;
        const h = this.renderHeight;
        const halfW = Math.max(64, w >> 1);
        const halfH = Math.max(48, h >> 1);

        this.mainFbo = this._createColorDepthFbo(w, h);
        this.opaqueCopyFbo = this._createColorDepthFbo(w, h);
        this.reflFbo = this._createColorDepthFbo(halfW, halfH);
        this.volFbo = this._createColorFbo(halfW, halfH, this.hdrInternalFormat, this.hdrType, gl.LINEAR);
        this.litSceneFbo = this._createColorFbo(w, h, this.hdrInternalFormat, this.hdrType, gl.LINEAR);

        // 4-level dual-filter bloom pyramid
        const down = [];
        const up = [];
        let bw = halfW;
        let bh = halfH;
        for (let i = 0; i < 4; i++) {
            down.push(this._createColorFbo(bw, bh, this.hdrInternalFormat, this.hdrType, gl.LINEAR));
            if (i < 3) {
                up.push(this._createColorFbo(bw, bh, this.hdrInternalFormat, this.hdrType, gl.LINEAR));
            }
            bw = Math.max(2, bw >> 1);
            bh = Math.max(2, bh >> 1);
        }
        this.bloomChain = { down, up };
    }

    _createColorFbo(w, h, internalFormat, type, filter) {
        const gl = this.gl;
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, gl.RGBA, type, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        this._assertFboComplete(`color ${w}x${h}`);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return { fbo, tex, depthTex: null, w, h };
    }

    _createColorDepthFbo(w, h) {
        const gl = this.gl;
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, this.hdrInternalFormat, w, h, 0, gl.RGBA, this.hdrType, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        const depthTex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, depthTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
        this._assertFboComplete(`colorDepth ${w}x${h}`);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return { fbo, tex, depthTex, w, h };
    }

    _createDepthOnlyFbo(w, h) {
        const gl = this.gl;
        const depthTex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, depthTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
        gl.drawBuffers([gl.NONE]);
        gl.readBuffer(gl.NONE);
        this._assertFboComplete(`shadowDepth ${w}x${h}`);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return { fbo, tex: null, depthTex, w, h };
    }

    _assertFboComplete(label) {
        const status = this.gl.checkFramebufferStatus(this.gl.FRAMEBUFFER);
        if (status !== this.gl.FRAMEBUFFER_COMPLETE) {
            throw new Error(`Framebuffer incomplete (${label}): 0x${status.toString(16)}`);
        }
    }

    _deleteFbo(target) {
        if (!target) return;
        const gl = this.gl;
        if (target.fbo) gl.deleteFramebuffer(target.fbo);
        if (target.tex) gl.deleteTexture(target.tex);
        if (target.depthTex) gl.deleteTexture(target.depthTex);
    }

    _bindTex(progObj, uniformName, tex, unit) {
        const loc = progObj.u[uniformName];
        if (loc === undefined || loc === null) return;
        const gl = this.gl;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(loc, unit);
    }

    _compileShader(type, src, label) {
        const gl = this.gl;
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const log = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(`GLSL compile error in ${label}:\n${log}`);
        }
        return shader;
    }

    _createProgram(vsSrc, fsSrc, label) {
        const gl = this.gl;
        const vs = this._compileShader(gl.VERTEX_SHADER, vsSrc, `${label}.vert`);
        const fs = this._compileShader(gl.FRAGMENT_SHADER, fsSrc, `${label}.frag`);
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const log = gl.getProgramInfoLog(program);
            gl.deleteProgram(program);
            throw new Error(`GLSL link error in ${label}:\n${log}`);
        }

        const uniforms = {};
        const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < count; i++) {
            const info = gl.getActiveUniform(program, i);
            if (!info) continue;
            const name = info.name.replace(/\[0\]$/, '');
            uniforms[name] = gl.getUniformLocation(program, name);
        }
        return { program, u: uniforms };
    }
}
