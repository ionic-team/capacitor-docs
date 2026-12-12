<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>مالكراي - Malakray 3D</title>
  <style>
    * { box-sizing: border-box; user-select: none; }
    body {
      margin: 0;
      overflow: hidden;
      background: #87ceeb;
      font-family: Tahoma, Arial, sans-serif;
      color: #fff;
    }
    canvas { display: block; }

    #scope-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      display: none;
      z-index: 12;
      background: radial-gradient(circle at center, transparent 150px, rgba(2, 6, 23, 0.72) 235px);
    }
    #scope-overlay::before {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 240px;
      height: 240px;
      transform: translate(-50%, -50%);
      border: 2px solid rgba(251, 191, 36, 0.65);
      border-radius: 50%;
    }

    #crosshair {
      position: fixed;
      top: 50%;
      left: 50%;
      width: 28px;
      height: 28px;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 15;
      transition: width 0.08s ease, height 0.08s ease;
    }
    #crosshair::before, #crosshair::after {
      content: "";
      position: absolute;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 0 4px rgba(15, 23, 42, 0.95);
    }
    #crosshair::before { width: 2px; height: 100%; left: 50%; top: 0; transform: translateX(-50%); }
    #crosshair::after { height: 2px; width: 100%; top: 50%; left: 0; transform: translateY(-50%); }
    #crosshair.target-locked::before, #crosshair.target-locked::after {
      background: #ef4444;
      box-shadow: 0 0 8px rgba(239, 68, 68, 0.95);
    }

    #hit-marker {
      position: fixed;
      top: 50%;
      left: 50%;
      width: 18px;
      height: 18px;
      transform: translate(-50%, -50%) rotate(45deg) scale(0.7);
      border: 2px solid #ef4444;
      opacity: 0;
      pointer-events: none;
      z-index: 16;
      transition: opacity 0.12s ease, transform 0.12s ease;
    }

    #interact-prompt {
      position: fixed;
      top: 62%;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.92);
      border: 1px solid #f59e0b;
      color: #fde68a;
      padding: 8px 16px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: bold;
      display: none;
      pointer-events: none;
      z-index: 16;
    }

    #hud-top {
      position: fixed;
      top: 14px;
      right: 14px;
      left: 14px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      pointer-events: none;
      z-index: 15;
    }
    .pill {
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.18);
      padding: 8px 14px;
      border-radius: 10px;
      font-size: 13px;
    }

    #hud-bottom {
      position: fixed;
      bottom: 18px;
      right: 18px;
      left: 18px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 12px;
      pointer-events: none;
      z-index: 15;
    }
    .hp-box {
      width: 235px;
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 10px 12px;
      border-radius: 10px;
    }
    .hp-bar-bg {
      width: 100%;
      height: 12px;
      background: #334155;
      border-radius: 999px;
      overflow: hidden;
      margin-top: 6px;
    }
    #hp-bar {
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, #ef4444, #22c55e);
      transition: width 0.15s ease;
    }

    .weapons-panel {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
      max-width: 78%;
    }
    .w-slot {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.16);
      padding: 7px 10px;
      border-radius: 9px;
      font-size: 12px;
    }
    .w-slot.active {
      border-color: #f59e0b;
      background: rgba(245, 158, 11, 0.26);
      color: #fde68a;
      font-weight: bold;
    }

    #overlay, #settings-modal {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.9);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 24px;
      z-index: 30;
    }
    #settings-modal { display: none; z-index: 40; }
    .modal-card {
      width: 100%;
      max-width: 480px;
      background: rgba(15, 23, 42, 0.96);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 16px;
      padding: 22px;
      text-align: right;
    }
    .modal-card h2 { margin: 0 0 16px; color: #fbbf24; font-size: 22px; text-align: center; }
    .setting-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
      font-size: 14px;
    }
    .setting-row label { flex: 1; color: #e2e8f0; }
    .setting-row input[type="range"] { width: 140px; accent-color: #f59e0b; }
    .setting-row select {
      background: #1e293b;
      color: #fff;
      border: 1px solid #475569;
      border-radius: 8px;
      padding: 6px 10px;
    }
    .btn-group { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 16px; }
    button {
      background: #f59e0b;
      color: #0f172a;
      border: none;
      padding: 11px 22px;
      font-size: 15px;
      font-weight: bold;
      border-radius: 10px;
      cursor: pointer;
    }
    button:hover { background: #fbbf24; }
    button.secondary { background: #334155; color: #f8fafc; }
    button.secondary:hover { background: #475569; }
    #overlay h1 { margin: 0 0 10px; font-size: 36px; color: #fbbf24; letter-spacing: 1px; }
    #overlay p { max-width: 700px; line-height: 1.8; color: #e2e8f0; margin: 0 0 18px; }
  </style>
</head>
<body>
  <div id="scope-overlay"></div>
  <div id="crosshair"></div>
  <div id="hit-marker"></div>
  <div id="interact-prompt">اضغط <strong>E</strong> للتفاعل</div>

  <div id="hud-top">
    <div class="pill">
      <strong>مالكراي</strong> (260×260) |
      الخريطة: <strong id="map-name">الغابة المشمسة</strong> (Tab) |
      الأعداء: <strong id="enemies-count">8</strong> |
      القتلى: <strong id="kills-count">0</strong>
    </div>
    <div class="pill" id="status-msg">كليك أيمن للتصويب/المنظار | C تزحلق | E باب أو لامبورجيني | F سلاح</div>
  </div>

  <div id="hud-bottom">
    <div class="hp-box">
      <div>الصحة (HP): <strong id="hp-text">100</strong></div>
      <div class="hp-bar-bg"><div id="hp-bar"></div></div>
    </div>

    <div class="weapons-panel">
      <div class="w-slot active" id="w-0">[1] M416</div>
      <div class="w-slot" id="w-1">[2] AWM</div>
      <div class="w-slot" id="w-2">[3] Vector</div>
      <div class="w-slot" id="w-3">[4] S12K</div>
      <div class="w-slot" id="w-4">[5] M249</div>
      <div class="w-slot" id="w-5">[6] RPG</div>
      <div class="pill">الذخيرة: <strong id="ammo-text">30 / 90</strong> (R تلقيم)</div>
    </div>
  </div>

  <div id="overlay">
    <h1 id="overlay-title">مالكراي - MALAKRAY</h1>
    <p id="overlay-desc">
      تصويب دقيق عبر مركز الشاشة مع منظار تقريب (كليك أيمن)، إصابة رأس مضاعفة، دخول سلس للبيوت، تزحلق بزر <strong>C</strong>، وسيارات رياضية تنزلق على الأرض.<br>
      التصويب/المنظار: <strong>كليك أيمن</strong> | فتح الباب أو ركوب السيارة: <strong>E</strong> | التزحلق: <strong>C</strong><br>
      الأسلحة: <strong>1 - 6</strong> أو عجلة الماوس | التقاط سلاح: <strong>F</strong> | تلقيم: <strong>R</strong> | الإعدادات: <strong>P</strong>
    </p>
    <div class="btn-group">
      <button id="start-btn">ابدأ اللعب في مالكراي</button>
      <button class="secondary" id="open-settings-start-btn">الإعدادات</button>
    </div>
  </div>

  <div id="settings-modal">
    <div class="modal-card">
      <h2>إعدادات لعبة مالكراي</h2>

      <div class="setting-row">
        <label for="opt-map">الخريطة الحالية</label>
        <select id="opt-map">
          <option value="forest">الغابة المشمسة (Sunny Forest)</option>
          <option value="desert">الصحراء الذهبية (Golden Dunes)</option>
          <option value="ridge">الوادي الصخري (Rocky Ridge)</option>
        </select>
      </div>

      <div class="setting-row">
        <label for="opt-volume">مستوى الصوت العام: <strong id="val-volume">95%</strong></label>
        <input id="opt-volume" type="range" min="0" max="100" step="5" value="95" />
      </div>

      <div class="setting-row">
        <label for="opt-reverb">قوة الصدى البيئي: <strong id="val-reverb">20%</strong></label>
        <input id="opt-reverb" type="range" min="0" max="60" step="2" value="20" />
      </div>

      <div class="setting-row">
        <label for="opt-sens">حساسية الماوس: <strong id="val-sens">1.0x</strong></label>
        <input id="opt-sens" type="range" min="0.4" max="2.4" step="0.1" value="1.0" />
      </div>

      <div class="setting-row">
        <label for="opt-fov">مجال الرؤية (FOV): <strong id="val-fov">58°</strong></label>
        <input id="opt-fov" type="range" min="45" max="85" step="1" value="58" />
      </div>

      <div class="setting-row">
        <label for="opt-enemies">عدد الأعداء في الجولة: <strong id="val-enemies">8</strong></label>
        <input id="opt-enemies" type="range" min="4" max="14" step="1" value="8" />
      </div>

      <div class="btn-group">
        <button id="close-settings-btn">حفظ ومتابعة</button>
        <button class="secondary" id="reset-settings-btn">استعادة الافتراضي</button>
      </div>
    </div>
  </div>

  <script type="module">
    import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

    const MAPS_CONFIG = {
      forest: {
        label: 'الغابة المشمسة',
        skyColor: 0x87ceeb,
        fogColor: 0xbfe3f8,
        groundColor: 0x4f772d,
        foliageColor: 0x2d6a4f,
        trunkColor: 0x5c3a21,
        wallColor: 0xe2e8f0,
        roofColor: 0x991b1b,
        sunColor: 0xfff3b0
      },
      desert: {
        label: 'الصحراء الذهبية',
        skyColor: 0xfde68a,
        fogColor: 0xfef3c7,
        groundColor: 0xd9b36c,
        foliageColor: 0x65a30d,
        trunkColor: 0x78350f,
        wallColor: 0xf5deb3,
        roofColor: 0xb45309,
        sunColor: 0xffffff
      },
      ridge: {
        label: 'الوادي الصخري',
        skyColor: 0x93c5fd,
        fogColor: 0xdbeafe,
        groundColor: 0x64748b,
        foliageColor: 0x15803d,
        trunkColor: 0x451a03,
        wallColor: 0xcbd5e1,
        roofColor: 0x334155,
        sunColor: 0xfef08a
      }
    };

    const DEFAULT_SETTINGS = {
      map: 'forest',
      volume: 95,
      reverb: 20,
      sensitivity: 1.0,
      fov: 58,
      enemyCount: 8
    };

    let settings = { ...DEFAULT_SETTINGS };

    const soundEngine = {
      ctx: null,
      reverbNode: null,
      reverbGain: null,
      compressor: null,
      masterGain: null,
      muted: false,
      ensureCtx() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          this.ctx = new AudioCtx();

          this.compressor = this.ctx.createDynamicsCompressor();
          this.compressor.threshold.value = -14;
          this.compressor.knee.value = 18;
          this.compressor.ratio.value = 6;
          this.compressor.attack.value = 0.003;
          this.compressor.release.value = 0.18;

          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = settings.volume / 100;

          this.compressor.connect(this.masterGain);
          this.masterGain.connect(this.ctx.destination);

          const length = Math.floor(this.ctx.sampleRate * 0.75);
          const impulse = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
          for (let ch = 0; ch < 2; ch++) {
            const data = impulse.getChannelData(ch);
            for (let i = 0; i < length; i++) {
              data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.0);
            }
          }
          const convolver = this.ctx.createConvolver();
          convolver.buffer = impulse;

          const reverbGain = this.ctx.createGain();
          reverbGain.gain.value = settings.reverb / 100;
          convolver.connect(reverbGain);
          reverbGain.connect(this.compressor);
          this.reverbNode = convolver;
          this.reverbGain = reverbGain;
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      },
      applySettings() {
        if (this.masterGain) this.masterGain.gain.value = this.muted ? 0 : settings.volume / 100;
        if (this.reverbGain) this.reverbGain.gain.value = settings.reverb / 100;
      },
      makeWaveShaper(amount = 75) {
        const samples = 256;
        const curve = new Float32Array(samples);
        const deg = Math.PI / 180;
        for (let i = 0; i < samples; i++) {
          const x = (i * 2) / samples - 1;
          curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
        }
        return curve;
      },
      playShot(weaponId) {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;

        const now = this.ctx.currentTime;
        const jitter = 0.94 + Math.random() * 0.12;

        const profiles = {
          0: { blastDur: 0.14, thumpStart: 165, thumpEnd: 42, thumpDur: 0.23, vol: 0.66 },
          1: { blastDur: 0.28, thumpStart: 145, thumpEnd: 30, thumpDur: 0.45, vol: 0.85 },
          2: { blastDur: 0.08, thumpStart: 220, thumpEnd: 68, thumpDur: 0.12, vol: 0.48 },
          3: { blastDur: 0.24, thumpStart: 120, thumpEnd: 28, thumpDur: 0.36, vol: 0.88 },
          4: { blastDur: 0.17, thumpStart: 150, thumpEnd: 36, thumpDur: 0.26, vol: 0.74 },
          5: { blastDur: 0.42, thumpStart: 110, thumpEnd: 24, thumpDur: 0.52, vol: 0.9 }
        };
        const profile = profiles[weaponId] || profiles[0];

        const blastSamples = Math.max(1, Math.floor(this.ctx.sampleRate * profile.blastDur));
        const blastBuf = this.ctx.createBuffer(1, blastSamples, this.ctx.sampleRate);
        const blastData = blastBuf.getChannelData(0);
        for (let i = 0; i < blastSamples; i++) {
          blastData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (blastSamples * 0.24));
        }
        const blastSrc = this.ctx.createBufferSource();
        blastSrc.buffer = blastBuf;
        blastSrc.playbackRate.value = jitter;

        const shaper = this.ctx.createWaveShaper();
        shaper.curve = this.makeWaveShaper(65);

        const lowpass = this.ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.setValueAtTime(5200 * jitter, now);
        lowpass.frequency.exponentialRampToValueAtTime(300, now + profile.blastDur);

        const blastGain = this.ctx.createGain();
        blastGain.gain.setValueAtTime(profile.vol, now);
        blastGain.gain.exponentialRampToValueAtTime(0.001, now + profile.blastDur);

        blastSrc.connect(shaper);
        shaper.connect(lowpass);
        lowpass.connect(blastGain);
        blastGain.connect(this.compressor);
        if (this.reverbNode) blastGain.connect(this.reverbNode);

        const thumpOsc = this.ctx.createOscillator();
        thumpOsc.type = 'sine';
        thumpOsc.frequency.setValueAtTime(profile.thumpStart * jitter, now);
        thumpOsc.frequency.exponentialRampToValueAtTime(profile.thumpEnd, now + profile.thumpDur);

        const thumpGain = this.ctx.createGain();
        thumpGain.gain.setValueAtTime(profile.vol * 0.85, now);
        thumpGain.gain.exponentialRampToValueAtTime(0.001, now + profile.thumpDur);

        thumpOsc.connect(thumpGain);
        thumpGain.connect(this.compressor);

        blastSrc.start(now);
        blastSrc.stop(now + profile.blastDur);
        thumpOsc.start(now);
        thumpOsc.stop(now + profile.thumpDur);
      },
      playSlide() {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;
        const now = this.ctx.currentTime;
        const dur = 0.25;
        const len = Math.floor(this.ctx.sampleRate * dur);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(750, now);
        filter.frequency.exponentialRampToValueAtTime(320, now + dur);
        filter.Q.value = 1.8;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.compressor);
        src.start(now);
        src.stop(now + dur);
      },
      playDoorToggle() {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.09);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(this.compressor);
        osc.start(now);
        osc.stop(now + 0.11);
      },
      playExplosion() {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;
        const now = this.ctx.currentTime;
        const dur = 0.65;
        const len = Math.floor(this.ctx.sampleRate * dur);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, now);
        filter.frequency.exponentialRampToValueAtTime(85, now + dur);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.95, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.compressor);
        if (this.reverbNode) gain.connect(this.reverbNode);
        src.start(now);
        src.stop(now + dur);
      },
      playBoltAction(isReload = true) {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;
        const now = this.ctx.currentTime;
        const clicks = isReload ? [0, 0.17, 0.33] : [0, 0.13];
        clicks.forEach((offset, i) => {
          const len = Math.max(1, Math.floor(this.ctx.sampleRate * 0.045));
          const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let s = 0; s < len; s++) data[s] = (Math.random() * 2 - 1) * Math.exp(-s / (len * 0.25));
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(i % 2 === 0 ? 1500 : 2400, now + offset);
          filter.Q.value = 2.5;
          const gain = this.ctx.createGain();
          gain.gain.setValueAtTime(0.28, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);
          src.connect(filter);
          filter.connect(gain);
          gain.connect(this.compressor);
          src.start(now + offset);
          src.stop(now + offset + 0.05);
        });
      },
      playHit(isKill = false, isHeadshot = false) {
        if (this.muted) return;
        this.ensureCtx();
        if (!this.ctx || !this.compressor) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = isHeadshot ? 'triangle' : 'sine';
        const startFreq = isKill ? 1150 : isHeadshot ? 920 : 680;
        const endFreq = isKill ? 1580 : isHeadshot ? 1240 : 390;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.09);
        gain.gain.setValueAtTime(isHeadshot ? 0.28 : 0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        osc.connect(gain);
        gain.connect(this.compressor);
        osc.start(now);
        osc.stop(now + 0.1);
      }
    };

    const WEAPONS = [
      { id: 0, type: 'ar', name: 'M416 هجومي', magSize: 30, reserve: 90, fireRate: 130, damage: 28, speed: 2.1, spread: 0.006, pellets: 1, recoilPitch: 0.011, recoilYaw: 0.003, shake: 0.016, flashColor: 0xfbbf24, tracerColor: 0xfacc15, beaconColor: 0x38bdf8 },
      { id: 1, type: 'sniper', name: 'AWM قنص', magSize: 5, reserve: 20, fireRate: 760, damage: 100, speed: 3.2, spread: 0.0004, pellets: 1, recoilPitch: 0.038, recoilYaw: 0.004, shake: 0.045, flashColor: 0x38bdf8, tracerColor: 0x7dd3fc, beaconColor: 0xf59e0b },
      { id: 2, type: 'smg', name: 'Vector خفيف', magSize: 35, reserve: 140, fireRate: 72, damage: 18, speed: 1.9, spread: 0.015, pellets: 1, recoilPitch: 0.008, recoilYaw: 0.007, shake: 0.012, flashColor: 0xfde047, tracerColor: 0xfef08a, beaconColor: 0xa855f7 },
      { id: 3, type: 'shotgun', name: 'S12K شوزن', magSize: 8, reserve: 32, fireRate: 450, damage: 17, speed: 1.75, spread: 0.065, pellets: 7, recoilPitch: 0.034, recoilYaw: 0.009, shake: 0.045, flashColor: 0xfb923c, tracerColor: 0xfdba74, beaconColor: 0x22c55e },
      { id: 4, type: 'lmg', name: 'M249 رشاش ثقيل', magSize: 100, reserve: 200, fireRate: 95, damage: 25, speed: 2.0, spread: 0.013, pellets: 1, recoilPitch: 0.014, recoilYaw: 0.006, shake: 0.022, flashColor: 0xf59e0b, tracerColor: 0xfbbf24, beaconColor: 0x06b6d4 },
      { id: 5, type: 'rpg', name: 'قاذف صواريخ RPG', magSize: 1, reserve: 8, fireRate: 1050, damage: 125, speed: 1.45, spread: 0.002, pellets: 1, recoilPitch: 0.045, recoilYaw: 0.006, shake: 0.06, flashColor: 0xef4444, tracerColor: 0xf97316, explosive: true, beaconColor: 0xef4444 }
    ];

    function createDesertCamoTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#c4a782';
      ctx.fillRect(0, 0, 256, 256);
      const tones = ['#9d8161', '#7d654b', '#d5be9e', '#5c4b3a'];
      for (let i = 0; i < 65; i++) {
        ctx.fillStyle = tones[i % tones.length];
        ctx.beginPath();
        ctx.ellipse(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 22, 6 + Math.random() * 14, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(MAPS_CONFIG.forest.skyColor);
    scene.fog = new THREE.FogExp2(MAPS_CONFIG.forest.fogColor, 0.0024);

    const camera = new THREE.PerspectiveCamera(settings.fov, window.innerWidth / window.innerHeight, 0.1, 1200);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    document.body.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x4b5563, 1.15));

    const sunLight = new THREE.DirectionalLight(0xfff3b0, 1.9);
    sunLight.position.set(70, 95, 60);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    const shadowBound = 135;
    sunLight.shadow.camera.left = -shadowBound;
    sunLight.shadow.camera.right = shadowBound;
    sunLight.shadow.camera.top = shadowBound;
    sunLight.shadow.camera.bottom = -shadowBound;
    scene.add(sunLight);

    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(6.5, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfffbeb })
    );
    sunDisc.position.set(110, 135, 95);
    scene.add(sunDisc);

    const arenaSize = 260;
    const groundMat = new THREE.MeshStandardMaterial({ color: MAPS_CONFIG.forest.groundColor, roughness: 0.9 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(arenaSize, arenaSize), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const worldPropsGroup = new THREE.Group();
    scene.add(worldPropsGroup);
    let treeColliders = [];
    let wallRects = [];
    let houseDoors = [];

    function addWallRect(cx, cz, widthX, depthZ) {
      wallRects.push({
        minX: cx - widthX / 2,
        maxX: cx + widthX / 2,
        minZ: cz - depthZ / 2,
        maxZ: cz + depthZ / 2
      });
    }

    function createEnterableHouse(mapCfg, x, z, w = 11.4, d = 10.2, h = 4.2) {
      const house = new THREE.Group();
      house.position.set(x, 0, z);

      const wallMat = new THREE.MeshStandardMaterial({ color: mapCfg.wallColor, roughness: 0.8 });
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 });
      const doorMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
      const roofMat = new THREE.MeshStandardMaterial({ color: mapCfg.roofColor, roughness: 0.75 });
      const wallT = 0.34;
      const doorW = 3.4;
      const doorH = 2.9;

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(w - wallT, d - wallT), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0.015;
      floor.receiveShadow = true;
      house.add(floor);

      const backZ = -d / 2 + wallT / 2;
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, wallT), wallMat);
      backWall.position.set(0, h / 2, backZ);
      backWall.castShadow = true;
      backWall.receiveShadow = true;
      house.add(backWall);
      addWallRect(x, z + backZ, w, wallT);

      const leftX = -w / 2 + wallT / 2;
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, h, d), wallMat);
      leftWall.position.set(leftX, h / 2, 0);
      leftWall.castShadow = true;
      leftWall.receiveShadow = true;
      house.add(leftWall);
      addWallRect(x + leftX, z, wallT, d);

      const rightX = w / 2 - wallT / 2;
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, h, d), wallMat);
      rightWall.position.set(rightX, h / 2, 0);
      rightWall.castShadow = true;
      rightWall.receiveShadow = true;
      house.add(rightWall);
      addWallRect(x + rightX, z, wallT, d);

      const frontZ = d / 2 - wallT / 2;
      const sideW = (w - doorW) / 2;

      const frontLeftX = -doorW / 2 - sideW / 2;
      const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, wallT), wallMat);
      frontLeft.position.set(frontLeftX, h / 2, frontZ);
      frontLeft.castShadow = true;
      house.add(frontLeft);
      addWallRect(x + frontLeftX, z + frontZ, sideW, wallT);

      const frontRightX = doorW / 2 + sideW / 2;
      const frontRight = new THREE.Mesh(new THREE.BoxGeometry(sideW, h, wallT), wallMat);
      frontRight.position.set(frontRightX, h / 2, frontZ);
      frontRight.castShadow = true;
      house.add(frontRight);
      addWallRect(x + frontRightX, z + frontZ, sideW, wallT);

      const lintelH = h - doorH;
      const frontTop = new THREE.Mesh(new THREE.BoxGeometry(doorW, lintelH, wallT), wallMat);
      frontTop.position.set(0, doorH + lintelH / 2, frontZ);
      frontTop.castShadow = true;
      house.add(frontTop);

      const indoorLight = new THREE.PointLight(0xfef3c7, 1.4, 15);
      indoorLight.position.set(0, h - 0.6, 0);
      house.add(indoorLight);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.76, 2.0, 4), roofMat);
      roof.position.y = h + 1.0;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      house.add(roof);

      const hinge = new THREE.Group();
      hinge.position.set(-doorW / 2, 0, frontZ);
      hinge.rotation.y = -Math.PI * 0.58;

      const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.1), doorMat);
      doorPanel.position.set(doorW / 2, doorH / 2, 0);
      doorPanel.castShadow = true;
      hinge.add(doorPanel);

      const handle = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.25 })
      );
      handle.position.set(doorW - 0.26, doorH * 0.45, 0.09);
      hinge.add(handle);

      house.add(hinge);
      worldPropsGroup.add(house);

      houseDoors.push({
        hinge,
        isOpen: true,
        targetAngle: -Math.PI * 0.58,
        worldPos: new THREE.Vector3(x, 0, z + frontZ),
        closedRect: {
          minX: x - doorW / 2,
          maxX: x + doorW / 2,
          minZ: z + frontZ - 0.16,
          maxZ: z + frontZ + 0.16
        }
      });
    }

    function createTreeMesh(mapCfg, scale = 1) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28 * scale, 0.42 * scale, 2.8 * scale, 10),
        new THREE.MeshStandardMaterial({ color: mapCfg.trunkColor, roughness: 0.9 })
      );
      trunk.position.y = 1.4 * scale;
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      tree.add(trunk);

      const foliageMat = new THREE.MeshStandardMaterial({ color: mapCfg.foliageColor, roughness: 0.8 });
      const crown1 = new THREE.Mesh(new THREE.ConeGeometry(1.7 * scale, 3.2 * scale, 10), foliageMat);
      crown1.position.y = 3.6 * scale;
      crown1.castShadow = true;
      tree.add(crown1);

      const crown2 = new THREE.Mesh(new THREE.ConeGeometry(1.3 * scale, 2.6 * scale, 10), foliageMat);
      crown2.position.y = 5.1 * scale;
      crown2.castShadow = true;
      tree.add(crown2);

      return tree;
    }

    function isClearOfTreesAndSpawn(x, z, minGap) {
      if (Math.hypot(x, z - 14) < 8) return false;
      for (const tc of treeColliders) {
        if (Math.hypot(x - tc.x, z - tc.z) < tc.radius + minGap) return false;
      }
      return true;
    }

    function buildMapEnvironment(mapKey) {
      const cfg = MAPS_CONFIG[mapKey] || MAPS_CONFIG.forest;
      scene.background = new THREE.Color(cfg.skyColor);
      scene.fog = new THREE.FogExp2(cfg.fogColor, 0.0024);
      groundMat.color.setHex(cfg.groundColor);
      sunLight.color.setHex(cfg.sunColor);
      sunDisc.material.color.setHex(cfg.sunColor);
      document.getElementById('map-name').textContent = cfg.label;

      worldPropsGroup.clear();
      treeColliders = [];
      wallRects = [];
      houseDoors = [];

      const houseSpots = [
        { x: 0, z: 2, w: 11.4, d: 10.2 },
        { x: -24, z: -14, w: 11.4, d: 10.2 },
        { x: 26, z: -18, w: 11.4, d: 10.2 },
        { x: -34, z: 28, w: 11.2, d: 10.0 },
        { x: 36, z: 28, w: 11.6, d: 10.4 },
        { x: 0, z: -56, w: 11.8, d: 10.6 },
        { x: -64, z: -24, w: 11.4, d: 10.2 },
        { x: 64, z: -24, w: 11.4, d: 10.2 }
      ];
      houseSpots.forEach((hs) => createEnterableHouse(cfg, hs.x, hs.z, hs.w, hs.d));

      const treeCount = mapKey === 'forest' ? 42 : mapKey === 'ridge' ? 26 : 18;
      let placed = 0;
      let tries = 0;
      while (placed < treeCount && tries < 400) {
        tries++;
        const x = (Math.random() - 0.5) * 220;
        const z = (Math.random() - 0.5) * 220;
        if (!isClearOfTreesAndSpawn(x, z, 5.0)) continue;
        const nearHouse = houseSpots.some((h) => Math.hypot(x - h.x, z - h.z) < 13.5);
        if (nearHouse) continue;
        const sc = 0.85 + Math.random() * 0.45;
        const tree = createTreeMesh(cfg, sc);
        tree.position.set(x, 0, z);
        worldPropsGroup.add(tree);
        treeColliders.push({ x, z, radius: 0.85 * sc });
        placed++;
      }
    }

    function createWeaponModel(weaponType = 'ar') {
      const gun = new THREE.Group();
      const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.8 });
      const tanPart = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.65 });
      const oliveMetal = new THREE.MeshStandardMaterial({ color: 0x3f4d36, roughness: 0.5, metalness: 0.4 });
      const warheadMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4, metalness: 0.5 });

      if (weaponType === 'rpg') {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.35, 14), oliveMetal);
        tube.rotation.x = Math.PI / 2;
        gun.add(tube);
        const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.065, 0.22, 14), darkMetal);
        exhaust.rotation.x = Math.PI / 2;
        exhaust.position.z = 0.72;
        gun.add(exhaust);
        const rocket = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34, 14), warheadMat);
        rocket.rotation.x = -Math.PI / 2;
        rocket.position.z = -0.82;
        gun.add(rocket);
        return gun;
      }

      if (weaponType === 'sniper') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.13, 0.75), oliveMetal);
        gun.add(body);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.62, 10), darkMetal);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.02, -0.66);
        gun.add(barrel);
        const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.38, 12), darkMetal);
        scope.rotation.x = Math.PI / 2;
        scope.position.set(0, 0.12, -0.05);
        gun.add(scope);
        return gun;
      }

      if (weaponType === 'lmg') {
        const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.68), darkMetal);
        gun.add(receiver);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.48, 10), darkMetal);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.02, -0.56);
        gun.add(barrel);
        const ammoBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.18), oliveMetal);
        ammoBox.position.set(-0.08, -0.14, -0.08);
        gun.add(ammoBox);
        return gun;
      }

      if (weaponType === 'shotgun') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.62), darkMetal);
        gun.add(body);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.44, 10), darkMetal);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.02, -0.5);
        gun.add(barrel);
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 14), darkMetal);
        drum.rotation.x = Math.PI / 2;
        drum.position.set(0, -0.14, -0.06);
        gun.add(drum);
        return gun;
      }

      if (weaponType === 'smg') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.44), darkMetal);
        gun.add(body);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), darkMetal);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.01, -0.32);
        gun.add(barrel);
        const mag = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.24, 0.08), darkMetal);
        mag.position.set(0, -0.15, -0.08);
        mag.rotation.x = -0.15;
        gun.add(mag);
        return gun;
      }

      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.58), darkMetal);
      gun.add(receiver);
      const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.34), tanPart);
      handguard.position.set(0, 0.01, -0.42);
      gun.add(handguard);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.34, 8), darkMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.01, -0.68);
      gun.add(barrel);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.22, 0.11), darkMetal);
      mag.position.set(0, -0.14, -0.06);
      mag.rotation.x = 0.22;
      gun.add(mag);
      return gun;
    }

    function createCombatSoldierRig({ camoTex, vestTint = 0xb59874, isEnemy = false }) {
      const root = new THREE.Group();
      const bodyPivot = new THREE.Group();
      bodyPivot.rotation.x = 0.22;
      root.add(bodyPivot);

      const camoMat = new THREE.MeshStandardMaterial({ map: camoTex, roughness: 0.75 });
      const vestMat = new THREE.MeshStandardMaterial({ color: isEnemy ? 0x3f4d36 : vestTint, roughness: 0.72, metalness: 0.12 });
      const padMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.65 });
      const bootMat = new THREE.MeshStandardMaterial({ color: 0x7c6549, roughness: 0.85 });

      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.24, 16), camoMat);
      pelvis.position.y = 0.92;
      pelvis.castShadow = true;
      bodyPivot.add(pelvis);

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.24, 0.56, 18), camoMat);
      torso.scale.set(1.18, 1, 0.78);
      torso.position.y = 1.28;
      torso.castShadow = true;
      bodyPivot.add(torso);

      const plateCarrier = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.42), vestMat);
      plateCarrier.position.set(0, 1.32, 0.02);
      plateCarrier.castShadow = true;
      bodyPivot.add(plateCarrier);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 1.76, -0.04);
      headGroup.rotation.x = -0.18;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 18), camoMat);
      head.castShadow = true;
      headGroup.add(head);
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.238, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.64), camoMat);
      helmet.position.y = 0.03;
      helmet.castShadow = true;
      headGroup.add(helmet);
      bodyPivot.add(headGroup);

      const leftArm = new THREE.Group();
      leftArm.position.set(-0.35, 1.46, 0.02);
      const lUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.34, 14), camoMat);
      lUpper.position.set(0.06, -0.14, -0.14);
      lUpper.rotation.set(-1.1, 0, 0.25);
      lUpper.castShadow = true;
      leftArm.add(lUpper);
      const lFore = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.068, 0.32, 14), camoMat);
      lFore.position.set(0.14, -0.2, -0.42);
      lFore.rotation.set(-1.35, 0, 0.2);
      lFore.castShadow = true;
      leftArm.add(lFore);
      bodyPivot.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.35, 1.46, 0.02);
      const rUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.34, 14), camoMat);
      rUpper.position.set(-0.04, -0.16, -0.06);
      rUpper.rotation.x = -0.95;
      rUpper.castShadow = true;
      rightArm.add(rUpper);
      const rFore = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.068, 0.32, 14), camoMat);
      rFore.position.set(-0.02, -0.22, -0.32);
      rFore.rotation.x = -1.25;
      rFore.castShadow = true;
      rightArm.add(rFore);
      bodyPivot.add(rightArm);

      const weaponHolder = new THREE.Group();
      weaponHolder.position.set(0.06, 1.24, -0.56);
      weaponHolder.add(createWeaponModel('ar'));
      bodyPivot.add(weaponHolder);

      const muzzleFlash = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0 })
      );
      muzzleFlash.position.set(0.06, 1.25, -1.32);
      bodyPivot.add(muzzleFlash);

      const leftLeg = new THREE.Group();
      leftLeg.position.set(-0.15, 0.84, 0);
      leftLeg.rotation.x = -0.58;
      const lThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.115, 0.42, 14), camoMat);
      lThigh.position.y = -0.21;
      lThigh.castShadow = true;
      leftLeg.add(lThigh);
      const lKnee = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.12), padMat);
      lKnee.position.set(0, -0.42, -0.07);
      leftLeg.add(lKnee);
      const lCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.4, 14), camoMat);
      lCalf.position.y = -0.62;
      lCalf.rotation.x = 0.35;
      lCalf.castShadow = true;
      leftLeg.add(lCalf);
      const lBoot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.28), bootMat);
      lBoot.position.set(0, -0.8, -0.14);
      lBoot.castShadow = true;
      leftLeg.add(lBoot);
      root.add(leftLeg);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(0.15, 0.84, 0);
      rightLeg.rotation.x = 0.48;
      const rThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.115, 0.42, 14), camoMat);
      rThigh.position.y = -0.21;
      rThigh.castShadow = true;
      rightLeg.add(rThigh);
      const rKnee = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.12), padMat);
      rKnee.position.set(0, -0.42, -0.07);
      rightLeg.add(rKnee);
      const rCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.4, 14), camoMat);
      rCalf.position.y = -0.62;
      rCalf.rotation.x = -0.25;
      rCalf.castShadow = true;
      rightLeg.add(rCalf);
      const rBoot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.28), bootMat);
      rBoot.position.set(0, -0.8, 0.08);
      rBoot.castShadow = true;
      rightLeg.add(rBoot);
      root.add(rightLeg);

      return { group: root, bodyPivot, leftLeg, rightLeg, weaponHolder, muzzleFlash };
    }

    function createLamborghiniSupercar(bodyHex = 0xfacc15) {
      const car = new THREE.Group();
      const paintMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.22, metalness: 0.72 });
      const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45, metalness: 0.65 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.85, transparent: true, opacity: 0.78 });
      const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
      const tailLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

      const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.42, 4.55), paintMat);
      lowerBody.position.y = 0.56;
      lowerBody.castShadow = true;
      lowerBody.receiveShadow = true;
      car.add(lowerBody);

      const noseWedge = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.26, 1.55), paintMat);
      noseWedge.position.set(0, 0.52, -1.78);
      noseWedge.rotation.x = 0.14;
      noseWedge.castShadow = true;
      car.add(noseWedge);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.44, 1.85), glassMat);
      cabin.position.set(0, 0.94, 0.08);
      cabin.castShadow = true;
      car.add(cabin);

      [-1.08, 1.08].forEach((sx) => {
        const intake = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 1.15), carbonMat);
        intake.position.set(sx, 0.66, 0.35);
        car.add(intake);
      });

      const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.07, 0.38), carbonMat);
      wingBlade.position.set(0, 1.02, 2.02);
      wingBlade.rotation.x = -0.15;
      wingBlade.castShadow = true;
      car.add(wingBlade);

      [-0.75, 0.75].forEach((wx) => {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.24), carbonMat);
        strut.position.set(wx, 0.86, 1.98);
        car.add(strut);
      });

      [-0.72, 0.72].forEach((lx) => {
        const hLight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), headLightMat);
        hLight.position.set(lx, 0.62, -2.28);
        hLight.rotation.z = lx < 0 ? -0.18 : 0.18;
        car.add(hLight);

        const tLight = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.09, 0.08), tailLightMat);
        tLight.position.set(lx, 0.68, 2.28);
        car.add(tLight);
      });

      const wheels = [];
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.85 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.25, metalness: 0.85 });
      const wheelCoords = [
        [-1.12, 0.44, -1.42],
        [1.12, 0.44, -1.42],
        [-1.15, 0.46, 1.42],
        [1.15, 0.46, 1.42]
      ];
      wheelCoords.forEach(([wx, wy, wz], idx) => {
        const wheelGroup = new THREE.Group();
        const r = idx >= 2 ? 0.46 : 0.44;
        const wThick = idx >= 2 ? 0.38 : 0.32;

        const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, wThick, 20), tireMat);
        tire.rotation.z = Math.PI / 2;
        tire.castShadow = true;
        wheelGroup.add(tire);

        const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, wThick + 0.02, 12), rimMat);
        rim.rotation.z = Math.PI / 2;
        wheelGroup.add(rim);

        wheelGroup.position.set(wx, wy, wz);
        car.add(wheelGroup);
        wheels.push(wheelGroup);
      });

      return { group: car, wheels };
    }

    const desertCamoTex = createDesertCamoTexture();
    const playerChar = createCombatSoldierRig({ camoTex: desertCamoTex, vestTint: 0xb89972, isEnemy: false });
    scene.add(playerChar.group);

    const player = {
      pos: new THREE.Vector3(0, 0, 14),
      vel: new THREE.Vector3(),
      velY: 0,
      grounded: true,
      sliding: false,
      slideTimer: 0,
      hp: 100,
      currentWeapon: 0,
      magAmmo: WEAPONS.map((w) => w.magSize),
      reserveAmmo: WEAPONS.map((w) => w.reserve),
      kills: 0,
      yaw: 0,
      pitch: 0,
      thirdPerson: true,
      zoomed: false,
      alive: true,
      walkPhase: 0,
      inVehicle: null,
      shakeOffset: new THREE.Vector3(),
      flashTimer: 0
    };

    const keys = {};
    let bullets = [];
    let enemies = [];
    let groundWeapons = [];
    let vehicles = [];
    let explosions = [];
    let nearbyWeapon = null;
    let nearbyVehicle = null;
    let nearbyDoor = null;
    let gameActive = false;
    let settingsOpen = false;
    let lastShot = 0;

    const aimRaycaster = new THREE.Raycaster();
    const centerNdc = new THREE.Vector2(0, 0);

    const hpBar = document.getElementById('hp-bar');
    const hpText = document.getElementById('hp-text');
    const ammoText = document.getElementById('ammo-text');
    const enemiesCountEl = document.getElementById('enemies-count');
    const killsCountEl = document.getElementById('kills-count');
    const interactPrompt = document.getElementById('interact-prompt');
    const statusMsg = document.getElementById('status-msg');
    const overlay = document.getElementById('overlay');
    const overlayTitle = document.getElementById('overlay-title');
    const overlayDesc = document.getElementById('overlay-desc');
    const startBtn = document.getElementById('start-btn');
    const settingsModal = document.getElementById('settings-modal');
    const crosshairEl = document.getElementById('crosshair');
    const scopeOverlay = document.getElementById('scope-overlay');
    const hitMarkerEl = document.getElementById('hit-marker');

    const optMap = document.getElementById('opt-map');
    const optVolume = document.getElementById('opt-volume');
    const optReverb = document.getElementById('opt-reverb');
    const optSens = document.getElementById('opt-sens');
    const optFov = document.getElementById('opt-fov');
    const optEnemies = document.getElementById('opt-enemies');

    function showHitMarker() {
      hitMarkerEl.style.opacity = '1';
      hitMarkerEl.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1.15)';
      setTimeout(() => {
        hitMarkerEl.style.opacity = '0';
        hitMarkerEl.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(0.7)';
      }, 130);
    }

    function applyZoomState() {
      scopeOverlay.style.display = player.zoomed ? 'block' : 'none';
      if (player.zoomed) {
        const zoomOffset = player.currentWeapon === 1 ? 36 : 24;
        camera.fov = Math.max(18, Number(settings.fov) - zoomOffset);
      } else {
        camera.fov = Number(settings.fov);
      }
      camera.updateProjectionMatrix();
    }

    function syncSettingsUi() {
      optMap.value = settings.map;
      optVolume.value = settings.volume;
      optReverb.value = settings.reverb;
      optSens.value = settings.sensitivity;
      optFov.value = settings.fov;
      optEnemies.value = settings.enemyCount;

      document.getElementById('val-volume').textContent = `${settings.volume}%`;
      document.getElementById('val-reverb').textContent = `${settings.reverb}%`;
      document.getElementById('val-sens').textContent = `${Number(settings.sensitivity).toFixed(1)}x`;
      document.getElementById('val-fov').textContent = `${settings.fov}°`;
      document.getElementById('val-enemies').textContent = settings.enemyCount;
    }

    function applyGameSettings() {
      soundEngine.applySettings();
      buildMapEnvironment(settings.map);
      applyZoomState();
      updateHud();
    }

    function cycleMap() {
      const order = ['forest', 'desert', 'ridge'];
      const next = order[(order.indexOf(settings.map) + 1) % order.length];
      settings.map = next;
      syncSettingsUi();
      applyGameSettings();
      spawnGroundWeapons();
      setStatus(`الخريطة الحالية في مالكراي: ${MAPS_CONFIG[next].label}`);
    }

    [optMap, optVolume, optReverb, optSens, optFov, optEnemies].forEach((el) => {
      el.addEventListener('input', () => {
        settings.map = optMap.value;
        settings.volume = Number(optVolume.value);
        settings.reverb = Number(optReverb.value);
        settings.sensitivity = Number(optSens.value);
        settings.fov = Number(optFov.value);
        settings.enemyCount = Number(optEnemies.value);
        syncSettingsUi();
        applyGameSettings();
      });
    });

    function openSettings() {
      settingsOpen = true;
      interactPrompt.style.display = 'none';
      document.exitPointerLock?.();
      syncSettingsUi();
      settingsModal.style.display = 'flex';
    }

    function closeSettings() {
      settingsOpen = false;
      settingsModal.style.display = 'none';
      applyGameSettings();
      if (gameActive && player.alive) renderer.domElement.requestPointerLock?.();
    }

    document.getElementById('open-settings-start-btn').addEventListener('click', openSettings);
    document.getElementById('close-settings-btn').addEventListener('click', closeSettings);
    document.getElementById('reset-settings-btn').addEventListener('click', () => {
      settings = { ...DEFAULT_SETTINGS };
      syncSettingsUi();
      applyGameSettings();
    });

    function updateHeldWeaponModel() {
      const w = WEAPONS[player.currentWeapon];
      playerChar.weaponHolder.clear();
      playerChar.weaponHolder.add(createWeaponModel(w.type));
      playerChar.muzzleFlash.material.color.setHex(w.flashColor);
    }

    function updateHud() {
      const wIdx = player.currentWeapon;
      hpText.textContent = Math.max(0, Math.round(player.hp));
      hpBar.style.width = `${Math.max(0, player.hp)}%`;
      ammoText.textContent = `${player.magAmmo[wIdx]} / ${player.reserveAmmo[wIdx]}`;
      enemiesCountEl.textContent = enemies.length;
      killsCountEl.textContent = player.kills;
      playerChar.group.visible = player.thirdPerson && !player.inVehicle && !player.zoomed;
      for (let i = 0; i < WEAPONS.length; i++) {
        document.getElementById(`w-${i}`)?.classList.toggle('active', i === wIdx);
      }
    }

    function setStatus(msg) {
      statusMsg.textContent = msg;
    }

    function selectWeapon(idx) {
      if (idx < 0 || idx >= WEAPONS.length || idx === player.currentWeapon) return;
      player.currentWeapon = idx;
      updateHeldWeaponModel();
      applyZoomState();
      soundEngine.playBoltAction(false);
      setStatus(`السلاح النشط: ${WEAPONS[idx].name}`);
      updateHud();
    }

    function spawnVehicles() {
      vehicles.forEach((v) => scene.remove(v.mesh.group));
      vehicles = [];
      const lamboSpots = [
        { x: 11, z: 12, yaw: 0.25, color: 0xfacc15 },
        { x: -12, z: 12, yaw: -0.55, color: 0xf97316 },
        { x: 18, z: 4, yaw: 0.75, color: 0x22c55e },
        { x: -16, z: -38, yaw: -0.35, color: 0x38bdf8 }
      ];
      lamboSpots.forEach((s) => {
        const mesh = createLamborghiniSupercar(s.color);
        mesh.group.position.set(s.x, 0, s.z);
        mesh.group.rotation.y = s.yaw;
        scene.add(mesh.group);
        vehicles.push({
          mesh,
          pos: new THREE.Vector3(s.x, 0, s.z),
          vel: new THREE.Vector3(),
          yaw: s.yaw,
          speed: 0
        });
      });
    }

    function toggleDoor(doorObj) {
      if (!doorObj) return;
      doorObj.isOpen = !doorObj.isOpen;
      doorObj.targetAngle = doorObj.isOpen ? -Math.PI * 0.58 : 0;
      soundEngine.playDoorToggle();
      setStatus(doorObj.isOpen ? 'باب البيت مفتوح — ادخل واحتمِ بالداخل' : 'تم إغلاق باب البيت');
    }

    function handleInteractE() {
      if (player.inVehicle) {
        const v = player.inVehicle;
        const exitOffset = new THREE.Vector3(2.6, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), v.yaw);
        player.pos.copy(v.pos).add(exitOffset);
        player.inVehicle = null;
        updateHud();
        setStatus('نزلت من سيارة لامبورجيني');
        return;
      }
      if (nearbyDoor) {
        toggleDoor(nearbyDoor);
        return;
      }
      if (nearbyVehicle) {
        player.inVehicle = nearbyVehicle;
        player.zoomed = false;
        applyZoomState();
        nearbyVehicle.speed = 0;
        interactPrompt.style.display = 'none';
        updateHud();
        setStatus('أنت تقود سيارة لامبورجيني! انزلق بالمنعطفات مع W A S D، وE للنزول');
      }
    }

    function startSlide() {
      if (!player.grounded || player.sliding || player.inVehicle) return;
      const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
      const dir = new THREE.Vector3();
      if (keys['KeyW'] || keys['ArrowUp']) dir.add(forward);
      if (keys['KeyS'] || keys['ArrowDown']) dir.sub(forward);
      if (keys['KeyD'] || keys['ArrowRight']) dir.add(right);
      if (keys['KeyA'] || keys['ArrowLeft']) dir.sub(right);
      if (dir.lengthSq() === 0) dir.copy(forward);
      dir.normalize();

      player.sliding = true;
      player.slideTimer = 0.55;
      player.vel.copy(dir).multiplyScalar(0.46);
      soundEngine.playSlide();
      setStatus('تزحلق على الأرض!');
    }

    function spawnGroundWeapons() {
      groundWeapons.forEach((gw) => scene.remove(gw.group));
      groundWeapons = [];

      const zoneSlots = [
        { x: 0, z: 2, weaponId: 1 },
        { x: -6, z: 12, weaponId: 3 },
        { x: 6, z: 12, weaponId: 4 },
        { x: -24, z: -14, weaponId: 5 },
        { x: 26, z: -18, weaponId: 2 },
        { x: -34, z: 28, weaponId: 1 },
        { x: 36, z: 28, weaponId: 5 },
        { x: 0, z: -56, weaponId: 3 },
        { x: -64, z: -24, weaponId: 4 },
        { x: 64, z: -24, weaponId: 2 },
        { x: 0, z: 46, weaponId: 0 }
      ];

      zoneSlots.forEach((p) => {
        const w = WEAPONS[p.weaponId];
        const group = new THREE.Group();
        const model = createWeaponModel(w.type);
        model.position.y = 0.35;
        model.rotation.y = Math.random() * Math.PI * 2;
        group.add(model);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.42, 0.56, 24),
          new THREE.MeshBasicMaterial({ color: w.beaconColor, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.22;
        group.add(ring);

        group.position.set(p.x, 0, p.z);
        scene.add(group);
        groundWeapons.push({ group, weaponId: p.weaponId, ring });
      });
    }

    function pickupWeapon(target) {
      if (!target) return;
      const idx = groundWeapons.indexOf(target);
      if (idx === -1) return;
      const w = WEAPONS[target.weaponId];
      player.currentWeapon = w.id;
      player.magAmmo[w.id] = w.magSize;
      player.reserveAmmo[w.id] += w.magSize * 2;
      scene.remove(target.group);
      groundWeapons.splice(idx, 1);
      nearbyWeapon = null;
      interactPrompt.style.display = 'none';
      updateHeldWeaponModel();
      applyZoomState();
      soundEngine.playBoltAction(false);
      setStatus(`تم التقاط ${w.name}`);
      updateHud();
    }

    function spawnEnemies(count = settings.enemyCount) {
      enemies.forEach((e) => scene.remove(e.rig.group));
      enemies = [];
      for (let i = 0; i < count; i++) {
        const rig = createCombatSoldierRig({ camoTex: desertCamoTex, isEnemy: true });
        let ex = (Math.random() - 0.5) * 180;
        let ez = (Math.random() - 0.5) * 180;
        if (Math.hypot(ex - player.pos.x, ez - player.pos.z) < 24) ez -= 32;
        rig.group.position.set(ex, 0, ez);
        scene.add(rig.group);
        enemies.push({
          rig,
          hp: 80,
          cooldown: 1 + Math.random() * 2,
          dirTimer: Math.random() * 2,
          moveDir: new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize()
        });
      }
    }

    function triggerExplosion(pos, radius = 6.5, maxDamage = 135) {
      soundEngine.playExplosion();
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.6, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 })
      );
      sphere.position.copy(pos);
      scene.add(sphere);
      explosions.push({ mesh: sphere, scale: 1, alpha: 0.9 });

      for (let j = enemies.length - 1; j >= 0; j--) {
        const enemyCenter = enemies[j].rig.group.position.clone().add(new THREE.Vector3(0, 1.1, 0));
        const dist = enemyCenter.distanceTo(pos);
        if (dist <= radius) {
          const dmg = Math.round(maxDamage * (1 - dist / (radius + 0.5)));
          enemies[j].hp -= dmg;
          if (enemies[j].hp <= 0) {
            scene.remove(enemies[j].rig.group);
            enemies.splice(j, 1);
            player.kills++;
            updateHud();
            if (enemies.length === 0) endGame(true);
          }
        }
      }
    }

    function getScreenAimDirection(origin) {
      aimRaycaster.setFromCamera(centerNdc, camera);
      const aimPoint = new THREE.Vector3();
      aimRaycaster.ray.at(90, aimPoint);

      for (const enemy of enemies) {
        const bodyCenter = enemy.rig.group.position.clone().add(new THREE.Vector3(0, 1.35, 0));
        const closest = new THREE.Vector3();
        aimRaycaster.ray.closestPointToPoint(bodyCenter, closest);
        if (closest.distanceTo(bodyCenter) < 1.05) {
          const hitDist = aimRaycaster.ray.origin.distanceTo(closest);
          if (hitDist > 1.0) {
            aimPoint.copy(closest);
            break;
          }
        }
      }
      return aimPoint.sub(origin).normalize();
    }

    function shoot(origin, baseDir, fromPlayer, weapon = WEAPONS[0]) {
      const count = fromPlayer ? weapon.pellets : 1;
      for (let p = 0; p < count; p++) {
        const dir = baseDir.clone();
        if (fromPlayer) {
          const aimPenalty = player.zoomed ? 0.35 : player.sliding ? 1.35 : 1.0;
          const sp = weapon.spread * aimPenalty;
          dir.x += (Math.random() - 0.5) * sp;
          dir.y += (Math.random() - 0.5) * sp;
          dir.z += (Math.random() - 0.5) * sp;
        }
        const isRocket = fromPlayer && weapon.explosive;
        const bullet = new THREE.Mesh(
          isRocket ? new THREE.ConeGeometry(0.12, 0.38, 10) : new THREE.SphereGeometry(weapon.id === 1 ? 0.14 : 0.095, 8, 8),
          new THREE.MeshBasicMaterial({ color: isRocket ? 0xef4444 : fromPlayer ? weapon.tracerColor : 0xef4444 })
        );
        bullet.position.copy(origin);
        scene.add(bullet);
        bullets.push({
          mesh: bullet,
          vel: dir.normalize().multiplyScalar(fromPlayer ? weapon.speed : 0.72),
          fromPlayer,
          damage: fromPlayer ? weapon.damage : 12,
          explosive: isRocket,
          life: isRocket ? 140 : 105
        });
      }
    }

    function reloadWeapon() {
      const wIdx = player.currentWeapon;
      const cap = WEAPONS[wIdx].magSize;
      if (player.magAmmo[wIdx] === cap || player.reserveAmmo[wIdx] <= 0) return;
      const needed = cap - player.magAmmo[wIdx];
      const take = Math.min(needed, player.reserveAmmo[wIdx]);
      player.magAmmo[wIdx] += take;
      player.reserveAmmo[wIdx] -= take;
      soundEngine.playBoltAction(true);
      setStatus(`تم تلقيم ${WEAPONS[wIdx].name}`);
      updateHud();
    }

    function resetGame() {
      player.pos.set(0, 0, 14);
      player.vel.set(0, 0, 0);
      player.velY = 0;
      player.grounded = true;
      player.sliding = false;
      player.slideTimer = 0;
      player.hp = 100;
      player.currentWeapon = 0;
      player.magAmmo = WEAPONS.map((w) => w.magSize);
      player.reserveAmmo = WEAPONS.map((w) => w.reserve);
      player.kills = 0;
      player.yaw = 0;
      player.pitch = 0;
      player.thirdPerson = true;
      player.zoomed = false;
      player.alive = true;
      player.inVehicle = null;
      player.flashTimer = 0;

      bullets.forEach((b) => scene.remove(b.mesh));
      bullets = [];
      explosions.forEach((ex) => scene.remove(ex.mesh));
      explosions = [];

      applyGameSettings();
      updateHeldWeaponModel();
      spawnEnemies(settings.enemyCount);
      spawnGroundWeapons();
      spawnVehicles();
      setStatus('كليك أيمن للتصويب/المنظار | C تزحلق | E باب أو لامبورجيني | F سلاح');
    }

    function endGame(won) {
      gameActive = false;
      player.zoomed = false;
      player.inVehicle = null;
      player.sliding = false;
      interactPrompt.style.display = 'none';
      applyZoomState();
      document.exitPointerLock?.();
      overlayTitle.textContent = won ? 'فزت في مالكراي!' : 'تم القضاء عليك في مالكراي';
      overlayDesc.textContent = `عدد الأعداء الذين قضيت عليهم: ${player.kills}`;
      startBtn.textContent = 'العب مرة أخرى';
      overlay.style.display = 'flex';
    }

    startBtn.addEventListener('click', () => {
      soundEngine.ensureCtx();
      resetGame();
      overlay.style.display = 'none';
      gameActive = true;
      renderer.domElement.requestPointerLock?.();
    });

    document.addEventListener('mousemove', (e) => {
      if (!gameActive || settingsOpen || document.pointerLockElement !== renderer.domElement) return;
      const zoomFactor = player.zoomed ? 0.45 : 1.0;
      const sensitivity = 0.0022 * settings.sensitivity * zoomFactor;
      player.yaw -= e.movementX * sensitivity;
      player.pitch -= e.movementY * sensitivity;
      player.pitch = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, player.pitch));
    });

    document.addEventListener('mousedown', (e) => {
      if (!gameActive || !player.alive || settingsOpen) return;
      soundEngine.ensureCtx();
      if (document.pointerLockElement !== renderer.domElement) {
        renderer.domElement.requestPointerLock?.();
        return;
      }
      if (e.button === 2) {
        if (player.inVehicle) return;
        player.zoomed = !player.zoomed;
        applyZoomState();
        updateHud();
        return;
      }
      if (e.button !== 0) return;

      const w = WEAPONS[player.currentWeapon];
      const now = performance.now();
      if (now - lastShot < w.fireRate) return;
      if (player.magAmmo[w.id] <= 0) {
        setStatus('الذخيرة فارغة! اضغط R للتلقيم');
        return;
      }
      lastShot = now;
      player.magAmmo[w.id]--;
      soundEngine.playShot(w.id);

      player.flashTimer = 0.06;
      playerChar.muzzleFlash.material.opacity = 0.95;
      playerChar.muzzleFlash.scale.setScalar(w.id === 5 ? 1.8 : w.id === 3 ? 1.5 : 1.0);

      const recoilScale = player.zoomed ? 0.65 : 1.0;
      player.pitch = Math.min(Math.PI / 2.3, player.pitch + w.recoilPitch * recoilScale);
      player.yaw += (Math.random() - 0.5) * w.recoilYaw * recoilScale;
      player.shakeOffset.set(
        (Math.random() - 0.5) * w.shake * recoilScale,
        (Math.random() - 0.5) * w.shake * recoilScale,
        (Math.random() - 0.5) * w.shake * recoilScale
      );

      updateHud();

      const origin = player.zoomed || !player.thirdPerson
        ? camera.position.clone().addScaledVector(new THREE.Vector3(0, 0, -1).applyEuler(camera.rotation), 0.7)
        : player.pos.clone().add(new THREE.Vector3(0, player.sliding ? 0.9 : 1.55, 0));
      const aimDir = getScreenAimDirection(origin);
      shoot(origin, aimDir, true, w);
    });

    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('wheel', (e) => {
      if (!gameActive || settingsOpen) return;
      const next = (player.currentWeapon + (e.deltaY > 0 ? 1 : -1) + WEAPONS.length) % WEAPONS.length;
      selectWeapon(next);
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Tab') e.preventDefault();
      keys[e.code] = true;
      if (e.code === 'KeyP') {
        if (settingsOpen) closeSettings();
        else openSettings();
        return;
      }
      if (e.code === 'KeyM') {
        soundEngine.ensureCtx();
        soundEngine.muted = !soundEngine.muted;
        soundEngine.applySettings();
      }
      if (!gameActive || settingsOpen) return;
      if (e.code === 'Tab') cycleMap();
      if (e.code === 'KeyE') handleInteractE();
      if (e.code === 'KeyC' || e.code === 'ControlLeft') startSlide();
      if (e.code === 'KeyF' && nearbyWeapon && !player.inVehicle) pickupWeapon(nearbyWeapon);
      if (e.code === 'Digit1') selectWeapon(0);
      if (e.code === 'Digit2') selectWeapon(1);
      if (e.code === 'Digit3') selectWeapon(2);
      if (e.code === 'Digit4') selectWeapon(3);
      if (e.code === 'Digit5') selectWeapon(4);
      if (e.code === 'Digit6') selectWeapon(5);
      if (e.code === 'KeyR') reloadWeapon();
      if (e.code === 'KeyV') {
        player.thirdPerson = !player.thirdPerson;
        updateHud();
      }
    });
    window.addEventListener('keyup', (e) => (keys[e.code] = false));

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function hitsSolidRect(x, z, radius) {
      for (const rect of wallRects) {
        if (
          x + radius > rect.minX &&
          x - radius < rect.maxX &&
          z + radius > rect.minZ &&
          z - radius < rect.maxZ
        ) {
          return true;
        }
      }
      for (const d of houseDoors) {
        if (!d.isOpen) {
          const r = d.closedRect;
          if (x + radius > r.minX && x - radius < r.maxX && z + radius > r.minZ && z - radius < r.maxZ) {
            return true;
          }
        }
      }
      return false;
    }

    function moveWithSlidingAxisCollision(pos, dx, dz, radius = 0.28) {
      const nextX = pos.x + dx;
      if (!hitsSolidRect(nextX, pos.z, radius)) {
        pos.x = nextX;
      }
      const nextZ = pos.z + dz;
      if (!hitsSolidRect(pos.x, nextZ, radius)) {
        pos.z = nextZ;
      }
      for (const tc of treeColliders) {
        const ox = pos.x - tc.x;
        const oz = pos.z - tc.z;
        const dist = Math.hypot(ox, oz);
        const minDist = radius + tc.radius;
        if (dist < minDist && dist > 0.0001) {
          const push = (minDist - dist) / dist;
          pos.x += ox * push;
          pos.z += oz * push;
        }
      }
    }

    function updateCrosshairState() {
      const moving = player.vel.length() > 0.05 || player.sliding;
      const size = player.zoomed ? 18 : moving ? 38 : 26;
      crosshairEl.style.width = `${size}px`;
      crosshairEl.style.height = `${size}px`;

      let locked = false;
      if (gameActive && !settingsOpen) {
        aimRaycaster.setFromCamera(centerNdc, camera);
        for (const enemy of enemies) {
          const center = enemy.rig.group.position.clone().add(new THREE.Vector3(0, 1.35, 0));
          const closest = new THREE.Vector3();
          aimRaycaster.ray.closestPointToPoint(center, closest);
          if (closest.distanceTo(center) < 0.95) {
            locked = true;
            break;
          }
        }
      }
      crosshairEl.classList.toggle('target-locked', locked);
    }

    function updateCamera() {
      const aimEuler = new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ');
      const forward = new THREE.Vector3(0, 0, -1).applyEuler(aimEuler);
      const right = new THREE.Vector3(1, 0, 0).applyEuler(aimEuler);
      const focusY = player.inVehicle ? 1.55 : player.sliding ? 0.72 : 1.35;
      const focus = player.pos.clone().add(new THREE.Vector3(0, focusY, 0));

      if (player.zoomed || !player.thirdPerson) {
        const eyeY = player.inVehicle ? 1.85 : player.sliding ? 0.95 : 1.78;
        camera.position.copy(player.pos.clone().add(new THREE.Vector3(0, eyeY, 0))).add(player.shakeOffset);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = player.yaw;
        camera.rotation.x = player.pitch;
      } else {
        const distBack = player.inVehicle ? 6.4 : 3.2;
        const camPos = focus
          .clone()
          .addScaledVector(forward, -distBack)
          .addScaledVector(right, 1.15)
          .add(new THREE.Vector3(0, 0.5, 0))
          .add(player.shakeOffset);
        if (camPos.y < 0.65) camPos.y = 0.65;
        camera.position.copy(camPos);
        camera.lookAt(focus.clone().addScaledVector(forward, 8));
      }
      player.shakeOffset.multiplyScalar(0.75);
    }

    function animate() {
      requestAnimationFrame(animate);

      for (const d of houseDoors) {
        d.hinge.rotation.y += (d.targetAngle - d.hinge.rotation.y) * 0.16;
      }

      if (player.flashTimer > 0) {
        player.flashTimer -= 0.016;
        if (player.flashTimer <= 0) playerChar.muzzleFlash.material.opacity = 0;
      }

      for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        ex.scale += 0.55;
        ex.alpha -= 0.045;
        ex.mesh.scale.setScalar(ex.scale);
        ex.mesh.material.opacity = Math.max(0, ex.alpha);
        if (ex.alpha <= 0) {
          scene.remove(ex.mesh);
          explosions.splice(i, 1);
        }
      }

      if (gameActive && !settingsOpen && player.alive) {
        const limit = arenaSize / 2 - 4;

        if (player.inVehicle) {
          const v = player.inVehicle;
          if (keys['KeyW'] || keys['ArrowUp']) v.speed = Math.min(0.95, v.speed + 0.032);
          else if (keys['KeyS'] || keys['ArrowDown']) v.speed = Math.max(-0.45, v.speed - 0.03);
          else v.speed *= 0.965;

          const drifting = Boolean(keys['Space']);
          if (drifting) v.speed *= 0.92;

          let steer = 0;
          if (Math.abs(v.speed) > 0.01) {
            const turnDir = v.speed >= 0 ? 1 : -1;
            if (keys['KeyA'] || keys['ArrowLeft']) steer = 0.042 * turnDir * (drifting ? 1.35 : 1);
            if (keys['KeyD'] || keys['ArrowRight']) steer = -0.042 * turnDir * (drifting ? 1.35 : 1);
          }
          v.yaw += steer;

          const headingDir = new THREE.Vector3(-Math.sin(v.yaw), 0, -Math.cos(v.yaw)).multiplyScalar(v.speed);
          const grip = drifting ? 0.07 : 0.16;
          v.vel.lerp(headingDir, grip);

          moveWithSlidingAxisCollision(v.pos, v.vel.x, v.vel.z, 1.65);
          v.pos.x = Math.max(-limit, Math.min(limit, v.pos.x));
          v.pos.z = Math.max(-limit, Math.min(limit, v.pos.z));

          v.mesh.group.position.copy(v.pos);
          v.mesh.group.rotation.y = v.yaw;
          v.mesh.group.rotation.z = steer * (drifting ? 2.4 : 1.2);
          v.mesh.wheels.forEach((w) => (w.rotation.x -= v.vel.length() * 1.7));

          player.pos.copy(v.pos);
        } else {
          const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
          const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

          if (player.sliding) {
            player.slideTimer -= 0.016;
            player.vel.multiplyScalar(0.935);
            moveWithSlidingAxisCollision(player.pos, player.vel.x, player.vel.z, 0.28);
            playerChar.bodyPivot.rotation.x = 1.05;
            playerChar.bodyPivot.position.y = -0.45;
            if (player.slideTimer <= 0 || player.vel.length() < 0.04) {
              player.sliding = false;
              playerChar.bodyPivot.rotation.x = 0.22;
              playerChar.bodyPivot.position.y = 0;
            }
          } else {
            playerChar.bodyPivot.rotation.x = 0.22;
            playerChar.bodyPivot.position.y = 0;

            const move = new THREE.Vector3();
            if (keys['KeyW'] || keys['ArrowUp']) move.add(forward);
            if (keys['KeyS'] || keys['ArrowDown']) move.sub(forward);
            if (keys['KeyD'] || keys['ArrowRight']) move.add(right);
            if (keys['KeyA'] || keys['ArrowLeft']) move.sub(right);

            const sprinting = (keys['ShiftLeft'] || keys['ShiftRight']) && !player.zoomed;
            const speed = player.zoomed ? 0.14 : sprinting ? 0.3 : 0.21;
            if (move.lengthSq() > 0) {
              move.normalize().multiplyScalar(speed);
              player.vel.lerp(move, 0.35);
              player.walkPhase += sprinting ? 0.25 : 0.17;
              playerChar.leftLeg.rotation.x = -0.58 + Math.sin(player.walkPhase) * 0.35;
              playerChar.rightLeg.rotation.x = 0.48 - Math.sin(player.walkPhase) * 0.35;
            } else {
              player.vel.multiplyScalar(0.76);
              playerChar.leftLeg.rotation.x = -0.58;
              playerChar.rightLeg.rotation.x = 0.48;
            }
            moveWithSlidingAxisCollision(player.pos, player.vel.x, player.vel.z, 0.28);
          }

          player.pos.x = Math.max(-limit, Math.min(limit, player.pos.x));
          player.pos.z = Math.max(-limit, Math.min(limit, player.pos.z));

          if (keys['Space'] && player.grounded && !player.sliding) {
            player.velY = 0.22;
            player.grounded = false;
          }
          player.pos.y += player.velY;
          if (player.pos.y > 0) {
            player.velY -= 0.012;
          } else {
            player.pos.y = 0;
            player.velY = 0;
            player.grounded = true;
          }

          playerChar.group.position.copy(player.pos);
          playerChar.group.rotation.y = player.yaw;
        }

        updateCamera();
        updateCrosshairState();

        nearbyDoor = null;
        nearbyVehicle = null;
        nearbyWeapon = null;
        if (!player.inVehicle) {
          for (const d of houseDoors) {
            if (Math.hypot(player.pos.x - d.worldPos.x, player.pos.z - d.worldPos.z) < 3.4) {
              nearbyDoor = d;
              break;
            }
          }
          if (!nearbyDoor) {
            for (const v of vehicles) {
              if (Math.hypot(player.pos.x - v.pos.x, player.pos.z - v.pos.z) < 3.8) {
                nearbyVehicle = v;
                break;
              }
            }
          }
          if (!nearbyDoor && !nearbyVehicle) {
            for (const gw of groundWeapons) {
              gw.ring.rotation.z += 0.025;
              if (Math.hypot(player.pos.x - gw.group.position.x, player.pos.z - gw.group.position.z) < 2.8) {
                nearbyWeapon = gw;
                break;
              }
            }
          }
        }

        if (nearbyDoor) {
          interactPrompt.innerHTML = nearbyDoor.isOpen
            ? 'المدخل مفتوح! امشِ مباشرة لداخل البيت (أو اضغط <strong>E</strong> لإغلاق الباب)'
            : 'اضغط <strong>E</strong> لفتح باب البيت والدخول';
          interactPrompt.style.display = 'block';
        } else if (nearbyVehicle) {
          interactPrompt.innerHTML = 'اضغط <strong>E</strong> لركوب سيارة لامبورجيني';
          interactPrompt.style.display = 'block';
        } else if (nearbyWeapon) {
          interactPrompt.innerHTML = `اضغط <strong>F</strong> لالتقاط: ${WEAPONS[nearbyWeapon.weaponId].name}`;
          interactPrompt.style.display = 'block';
        } else {
          interactPrompt.style.display = 'none';
        }

        for (let i = enemies.length - 1; i >= 0; i--) {
          const enemy = enemies[i];
          enemy.dirTimer -= 0.016;
          if (enemy.dirTimer <= 0) {
            enemy.dirTimer = 1.2 + Math.random() * 1.8;
            enemy.moveDir.set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize();
          }

          moveWithSlidingAxisCollision(
            enemy.rig.group.position,
            enemy.moveDir.x * 0.055,
            enemy.moveDir.z * 0.055,
            0.38
          );
          enemy.rig.group.position.x = Math.max(-limit, Math.min(limit, enemy.rig.group.position.x));
          enemy.rig.group.position.z = Math.max(-limit, Math.min(limit, enemy.rig.group.position.z));
          enemy.rig.group.lookAt(player.pos.x, 0, player.pos.z);

          enemy.cooldown -= 0.016;
          const distToPlayer = enemy.rig.group.position.distanceTo(player.pos);
          if (distToPlayer < 65 && enemy.cooldown <= 0) {
            enemy.cooldown = 1.3 + Math.random() * 1.1;
            const origin = enemy.rig.group.position.clone().add(new THREE.Vector3(0, 1.4, 0));
            const target = player.pos.clone().add(new THREE.Vector3(0, 1.3, 0));
            const aimDir = target.sub(origin);
            aimDir.x += (Math.random() - 0.5) * 1.6;
            aimDir.y += (Math.random() - 0.5) * 0.6;
            shoot(origin, aimDir, false);
          }
        }

        for (let i = bullets.length - 1; i >= 0; i--) {
          const b = bullets[i];
          b.mesh.position.add(b.vel);
          b.life--;
          let removeBullet = b.life <= 0 || b.mesh.position.y < 0;

          if (!removeBullet) {
            for (const tc of treeColliders) {
              if (Math.hypot(b.mesh.position.x - tc.x, b.mesh.position.z - tc.z) < tc.radius && b.mesh.position.y < 5.0) {
                removeBullet = true;
                break;
              }
            }
          }

          if (!removeBullet && b.mesh.position.y < 4.2) {
            for (const rect of wallRects) {
              if (
                b.mesh.position.x >= rect.minX &&
                b.mesh.position.x <= rect.maxX &&
                b.mesh.position.z >= rect.minZ &&
                b.mesh.position.z <= rect.maxZ
              ) {
                removeBullet = true;
                break;
              }
            }
          }

          if (!removeBullet && b.fromPlayer) {
            for (let j = enemies.length - 1; j >= 0; j--) {
              const enemyPos = enemies[j].rig.group.position;
              const headPos = enemyPos.clone().add(new THREE.Vector3(0, 1.75, 0));
              const bodyCenter = enemyPos.clone().add(new THREE.Vector3(0, 1.2, 0));
              const hitHead = b.mesh.position.distanceTo(headPos) < 0.45;
              const hitBody = b.mesh.position.distanceTo(bodyCenter) < 1.25;

              if (hitHead || hitBody) {
                removeBullet = true;
                if (!b.explosive) {
                  const dmg = hitHead ? Math.round(b.damage * 1.5) : b.damage;
                  enemies[j].hp -= dmg;
                  const killed = enemies[j].hp <= 0;
                  showHitMarker();
                  soundEngine.playHit(killed, hitHead);
                  if (killed) {
                    scene.remove(enemies[j].rig.group);
                    enemies.splice(j, 1);
                    player.kills++;
                    updateHud();
                    if (enemies.length === 0) endGame(true);
                  }
                }
                break;
              }
            }
          } else if (!removeBullet && !b.fromPlayer) {
            const playerCenter = player.pos.clone().add(new THREE.Vector3(0, player.sliding ? 0.65 : 1.2, 0));
            if (b.mesh.position.distanceTo(playerCenter) < 1.15) {
              player.hp -= b.damage;
              removeBullet = true;
              soundEngine.playHit(false, false);
              updateHud();
              if (player.hp <= 0) {
                player.alive = false;
                endGame(false);
              }
            }
          }

          if (removeBullet) {
            if (b.explosive) triggerExplosion(b.mesh.position.clone());
            scene.remove(b.mesh);
            bullets.splice(i, 1);
          }
        }
      }

      renderer.render(scene, camera);
    }

    syncSettingsUi();
    applyGameSettings();
    spawnGroundWeapons();
    animate();
  </script>
</body>
</html>
