<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0b0d14" />
  <title>NÉHO Studio — Studio Audio &amp; Capacitor Ready</title>
  <style>
    :root {
      --bg: #0b0d14;
      --panel: #131724;
      --panel-2: #1a2033;
      --text: #f3f5fb;
      --muted: #9aa3bc;
      --accent: #7c5cff;
      --accent-2: #00d4ff;
      --ok: #22c55e;
      --warn: #f59e0b;
      --danger: #ef4444;
      --border: rgba(255, 255, 255, 0.1);
      --radius: 16px;
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at top, #171c30 0%, var(--bg) 60%);
      color: var(--text);
      min-height: 100dvh;
      padding-bottom: 84px;
    }

    header {
      position: sticky;
      top: 0;
      z-index: 20;
      backdrop-filter: blur(14px);
      background: rgba(11, 13, 20, 0.85);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      letter-spacing: 0.4px;
    }
    .brand-badge {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      display: grid;
      place-items: center;
      color: #07080d;
      font-weight: 900;
    }

    .user-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--panel);
      border: 1px solid var(--border);
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 13px;
      cursor: pointer;
    }

    main {
      max-width: 980px;
      margin: 0 auto;
      padding: 18px 16px;
      display: grid;
      gap: 16px;
    }

    .card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
    }
    .card h2, .card h3 {
      margin: 0 0 10px;
      font-size: 16px;
    }
    .muted { color: var(--muted); font-size: 13px; }

    .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }

    button {
      appearance: none;
      border: 1px solid var(--border);
      background: var(--panel-2);
      color: var(--text);
      padding: 10px 14px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: transform 0.08s ease, opacity 0.15s ease, background 0.15s ease;
    }
    button:active { transform: scale(0.98); }
    button.primary {
      background: linear-gradient(135deg, var(--accent), #5b3df5);
      border-color: transparent;
    }
    button.ok { background: rgba(34, 197, 94, 0.18); border-color: rgba(34, 197, 94, 0.45); color: #86efac; }
    button.danger { background: rgba(239, 68, 68, 0.18); border-color: rgba(239, 68, 68, 0.45); color: #fca5a5; }

    input, select, textarea {
      width: 100%;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 14px;
    }

    .track {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 10px;
      align-items: center;
      background: var(--panel-2);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px;
      margin-top: 10px;
    }
    .pads {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .pad {
      aspect-ratio: 1.35;
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-weight: 700;
      background: var(--panel-2);
      border: 1px solid var(--border);
    }
    .pad.hit {
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      color: #07080d;
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      gap: 6px;
      margin-top: 10px;
    }
    .step {
      height: 34px;
      border-radius: 8px;
      background: var(--bg);
      border: 1px solid var(--border);
      padding: 0;
    }
    .step.on { background: var(--accent); border-color: var(--accent); }
    .step.playhead { outline: 2px solid var(--accent-2); }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 50;
      background: rgba(5, 7, 12, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      place-items: center;
      padding: 16px;
    }
    .modal-backdrop.open { display: grid; }
    .modal {
      width: 100%;
      max-width: 440px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 20px;
      display: grid;
      gap: 12px;
    }

    .oauth-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px;
      border-radius: 12px;
      font-weight: 700;
    }
    .oauth-google { background: #ffffff; color: #111827; border-color: transparent; }
    .oauth-facebook { background: #1877f2; color: #ffffff; border-color: transparent; }

    .tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
    }
    .tabs button { flex: 1; }
    .tabs button.active { background: var(--accent); border-color: transparent; }

    nav.bottom {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 30;
      background: rgba(11, 13, 20, 0.92);
      backdrop-filter: blur(14px);
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      padding: 8px 10px calc(8px + env(safe-area-inset-bottom));
      gap: 6px;
    }
    nav.bottom button { padding: 8px 6px; font-size: 12px; }
    nav.bottom button.active { color: var(--accent-2); border-color: rgba(0, 212, 255, 0.4); }

    .view { display: none; }
    .view.active { display: grid; gap: 16px; }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(124, 92, 255, 0.16);
      color: #c4b5fd;
    }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); }
    pre {
      margin: 0;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px;
      font-size: 12px;
      overflow: auto;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <div class="brand-badge">NÉ</div>
      <div>
        <div>NÉHO Studio</div>
        <div class="muted" style="font-size:11px;">Build HTML • Capacitor Ready</div>
      </div>
    </div>
    <button class="user-chip" id="accountBtn" type="button">
      <span class="status-dot"></span>
      <span id="accountLabel">Connexion</span>
    </button>
  </header>

  <main>
    <!-- VUE 1 : STUDIO -->
    <section class="view active" id="view-studio">
      <div class="card">
        <div class="row" style="justify-content:space-between;">
          <div>
            <h2>Session Audio Locale</h2>
            <div class="muted">Enregistrement micro WebAudio, piste démo, mixage &amp; export JSON/WAV-ready.</div>
          </div>
          <span class="pill" id="sessionState">Prêt</span>
        </div>
        <div class="row" style="margin-top:14px;">
          <button class="primary" id="recordBtn" type="button">● Enregistrer Micro</button>
          <button id="stopRecordBtn" type="button" disabled>■ Stop</button>
          <button class="ok" id="exportProjectBtn" type="button">Exporter Projet (.json)</button>
          <label class="user-chip" style="border-radius:12px;">
            Importer Audio
            <input type="file" id="audioImport" accept="audio/*" hidden />
          </label>
        </div>
        <div id="tracksList"></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Mix &amp; FX Rap-Manga</h3>
          <label class="muted">Gain Master: <span id="gainVal">85%</span></label>
          <input type="range" id="masterGain" min="0" max="120" value="85" />
          <label class="muted" style="display:block;margin-top:10px;">Réverbération (Dry/Wet): <span id="revVal">25%</span></label>
          <input type="range" id="reverbMix" min="0" max="100" value="25" />
          <label class="muted" style="display:block;margin-top:10px;">Preset Vocal</label>
          <select id="vocalPreset">
            <option value="clean">Studio Clean</option>
            <option value="shonen">Shōnen Punch</option>
            <option value="dark">Dark Trap Reverb</option>
            <option value="afro">Afro Bright</option>
          </select>
        </div>

        <div class="card">
          <h3>Notes &amp; Feedback Testeurs</h3>
          <textarea id="testerNotes" rows="5" placeholder="Note les retours de tes amis (latence micro, UI, bugs Android/iOS)..."></textarea>
          <div class="row" style="margin-top:10px;">
            <button id="saveNotesBtn" type="button">Sauvegarder Notes</button>
            <button id="copyReportBtn" type="button">Copier Rapport Test</button>
          </div>
        </div>
      </div>
    </section>

    <!-- VUE 2 : BEATS -->
    <section class="view" id="view-beats">
      <div class="card">
        <div class="row" style="justify-content:space-between;">
          <div>
            <h2>Boîte à Rythmes (8 Steps)</h2>
            <div class="muted">Synthèse WebAudio sans dépendance externe.</div>
          </div>
          <div class="row">
            <button class="primary" id="seqToggleBtn" type="button">▶ Play Beat</button>
            <input type="number" id="bpmInput" value="128" min="70" max="190" style="width:84px;" />
          </div>
        </div>
        <div id="sequencerGrid"></div>
      </div>

      <div class="card">
        <h3>Drum Pads</h3>
        <div class="pads" id="drumPads"></div>
      </div>
    </section>

    <!-- VUE 3 : PROJETS -->
    <section class="view" id="view-projects">
      <div class="card">
        <h2>Projets &amp; Versions Test</h2>
        <div class="row">
          <input type="text" id="newProjectName" placeholder="Nom du morceau (ex: RAP MANGA - V1)" style="flex:1;min-width:200px;" />
          <button class="primary" id="addProjectBtn" type="button">+ Ajouter</button>
        </div>
        <div id="projectsList" style="margin-top:12px;"></div>
      </div>
    </section>

    <!-- VUE 4 : CAPACITOR -->
    <section class="view" id="view-capacitor">
      <div class="card">
        <h2>Intégration Capacitor (Android / iOS)</h2>
        <p class="muted">Place ce fichier en tant que <code>www/index.html</code> dans ton projet Capacitor, puis lance :</p>
        <pre>npm init -y
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init "NEHO Studio" "org.neho.studio" --web-dir=www
npx cap add android
npx cap copy
npx cap open android</pre>
        <div class="row" style="margin-top:12px;">
          <button id="checkEnvBtn" type="button">Vérifier Environnement WebView</button>
          <span class="muted" id="envResult"></span>
        </div>
      </div>
    </section>
  </main>

  <nav class="bottom">
    <button class="active" data-view="view-studio" type="button">Studio</button>
    <button data-view="view-beats" type="button">Beats</button>
    <button data-view="view-projects" type="button">Projets</button>
    <button data-view="view-capacitor" type="button">Capacitor</button>
  </nav>

  <!-- MODAL CONNEXION / INSCRIPTION -->
  <div class="modal-backdrop" id="acctModal" aria-hidden="true">
    <div class="modal">
      <div class="row" style="justify-content:space-between;">
        <h3 style="margin:0;">Compte NÉHO Studio</h3>
        <button id="closeModalBtn" type="button">✕</button>
      </div>

      <div class="tabs">
        <button class="active" id="tabLogin" type="button">Connexion</button>
        <button id="tabSignup" type="button">Inscription</button>
      </div>

      <!-- Connexion automatique Google / Facebook -->
      <button class="oauth-btn oauth-google" id="oauthGoogleBtn" type="button">
        <span>G</span> Continuer avec Google
      </button>
      <button class="oauth-btn oauth-facebook" id="oauthFacebookBtn" type="button">
        <span>f</span> Continuer avec Facebook
      </button>
      <div class="muted" id="oauthStatus" style="text-align:center;min-height:18px;"></div>

      <form id="acctForm" style="display:grid;gap:10px;">
        <input type="text" id="acctName" placeholder="Nom d'artiste (ex: TSUNÉHO SENSEI)" required />
        <input type="email" id="acctEmail" placeholder="Email" required />
        <button class="primary" type="submit" id="acctSubmitBtn">Valider le compte local</button>
      </form>
      <button class="danger" id="logoutBtn" type="button">Déconnexion</button>
    </div>
  </div>

  <script>
    const STORAGE_KEYS = {
      account: "neho_account_v1",
      projects: "neho_projects_v1",
      notes: "neho_tester_notes_v1"
    };

    const state = {
      account: JSON.parse(localStorage.getItem(STORAGE_KEYS.account) || "null"),
      projects: JSON.parse(localStorage.getItem(STORAGE_KEYS.projects) || "[]"),
      tracks: [],
      mediaRecorder: null,
      chunks: [],
      audioCtx: null,
      masterGainNode: null,
      seqTimer: null,
      stepIndex: 0,
      mode: "login"
    };

    const drumNames = ["Kick", "Snare", "Hat", "OpenHat", "Perc", "Clap", "Sub", "FX"];
    const patterns = {
      Kick:    [1,0,0,0,1,0,0,0],
      Snare:   [0,0,1,0,0,0,1,0],
      Hat:     [1,1,1,1,1,1,1,1],
      OpenHat: [0,0,0,0,0,1,0,0]
    };

    function $(id) { return document.getElementById(id); }

    function ensureAudio() {
      if (!state.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        state.audioCtx = new Ctx();
        state.masterGainNode = state.audioCtx.createGain();
        state.masterGainNode.gain.value = Number($("masterGain").value) / 100;
        state.masterGainNode.connect(state.audioCtx.destination);
      }
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
    }

    function playDrum(name) {
      ensureAudio();
      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (name === "Kick" || name === "Sub") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(name === "Kick" ? 135 : 70, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.18);
        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      } else if (name === "Snare" || name === "Clap") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      } else {
        osc.type = "square";
        osc.frequency.setValueAtTime(name === "OpenHat" ? 6200 : 8800, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + (name === "OpenHat" ? 0.16 : 0.05));
      }

      osc.connect(gain);
      gain.connect(state.masterGainNode);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    function renderAccountUI() {
      if (state.account) {
        $("accountLabel").textContent = `${state.account.name} (${state.account.provider})`;
        $("acctName").value = state.account.name || "";
        $("acctEmail").value = state.account.email || "";
      } else {
        $("accountLabel").textContent = "Connexion";
      }
    }

    function autoLoginProvider(provider) {
      const statusEl = $("oauthStatus");
      statusEl.textContent = `Connexion automatique via ${provider}...`;
      const existing = state.account;
      setTimeout(() => {
        const profile = {
          name: existing && existing.name ? existing.name : `Artiste ${provider}`,
          email: existing && existing.email ? existing.email : `testeur.${provider.toLowerCase()}@neho.local`,
          provider,
          loggedAt: new Date().toISOString()
        };
        state.account = profile;
        localStorage.setItem(STORAGE_KEYS.account, JSON.stringify(profile));
        renderAccountUI();
        statusEl.textContent = `Connecté avec ${provider} !`;
        setTimeout(() => closeModal(), 350);
      }, 500);
    }

    function openModal() { $("acctModal").classList.add("open"); }
    function closeModal() { $("acctModal").classList.remove("open"); }

    function renderTracks() {
      const container = $("tracksList");
      if (!state.tracks.length) {
        container.innerHTML = `<div class="muted" style="margin-top:12px;">Aucune piste enregistrée ou importée.</div>`;
        return;
      }
      container.innerHTML = state.tracks.map((t, i) => `
        <div class="track">
          <div>
            <strong>${t.name}</strong>
            <div class="muted">${t.source}</div>
            <audio controls src="${t.url}" style="width:100%;margin-top:6px;"></audio>
          </div>
          <button class="danger" onclick="removeTrack(${i})" type="button">Suppr</button>
        </div>
      `).join("");
    }
    window.removeTrack = (idx) => { state.tracks.splice(idx, 1); renderTracks(); };

    function renderProjects() {
      const list = $("projectsList");
      if (!state.projects.length) {
        list.innerHTML = `<div class="muted">Aucun projet sauvegardé.</div>`;
        return;
      }
      list.innerHTML = state.projects.map((p, i) => `
        <div class="track">
          <div>
            <strong>${p.name}</strong>
            <div class="muted">${new Date(p.date).toLocaleString("fr-FR")} • Preset: ${p.preset}</div>
          </div>
          <button class="danger" onclick="deleteProject(${i})" type="button">Suppr</button>
        </div>
      `).join("");
    }
    window.deleteProject = (idx) => {
      state.projects.splice(idx, 1);
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(state.projects));
      renderProjects();
    };

    function renderSequencer() {
      const grid = $("sequencerGrid");
      grid.innerHTML = Object.keys(patterns).map(row => `
        <div style="margin-top:10px;">
          <div class="muted" style="font-size:12px;">${row}</div>
          <div class="steps">
            ${patterns[row].map((on, s) => `
              <button class="step ${on ? "on" : ""} ${state.stepIndex === s && state.seqTimer ? "playhead" : ""}"
                      onclick="toggleStep('${row}', ${s})" type="button"></button>
            `).join("")}
          </div>
        </div>
      `).join("");
    }
    window.toggleStep = (row, step) => {
      patterns[row][step] = patterns[row][step] ? 0 : 1;
      renderSequencer();
    };

    function renderPads() {
      $("drumPads").innerHTML = drumNames.map(name => `
        <button class="pad" data-pad="${name}" type="button">${name}</button>
      `).join("");
      document.querySelectorAll(".pad").forEach(btn => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.pad;
          playDrum(name);
          btn.classList.add("hit");
          setTimeout(() => btn.classList.remove("hit"), 120);
        });
      });
    }

    // Navigation onglets
    document.querySelectorAll("nav.bottom button").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("nav.bottom button").for
