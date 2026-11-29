<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="theme-color" content="#0F172A">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <title>NIRO Training Tracker — Suivi des Formations</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <style>
    body {
      font-family: 'Inter', sans-serif;
      -webkit-tap-highlight-color: transparent;
      overscroll-behavior-y: contain;
    }
    /* Custom scrollbar for clean mobile look */
    ::-webkit-scrollbar {
      width: 4px;
      height: 4px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: #CBD5E1;
      border-radius: 9999px;
    }
    /* Android notification banner animation */
    @keyframes slideDownAndroid {
      0% { transform: translateY(-120%) scale(0.95); opacity: 0; }
      70% { transform: translateY(6px) scale(1.01); opacity: 1; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes slideUpAndroid {
      0% { transform: translateY(0) scale(1); opacity: 1; }
      100% { transform: translateY(-120%) scale(0.95); opacity: 0; }
    }
    .android-banner-enter {
      animation: slideDownAndroid 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .android-banner-exit {
      animation: slideUpAndroid 0.35s cubic-bezier(0.4, 0, 1, 1) forwards;
    }
    @keyframes pulseRing {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(239, 68, 68, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }
    .badge-pulse {
      animation: pulseRing 2s infinite;
    }
  </style>
</head>
<body class="bg-slate-200 text-slate-900 min-h-screen flex justify-center items-start">

  <!-- Android Device Frame / Responsive Mobile Container -->
  <div id="app-shell" class="w-full max-w-md bg-slate-50 min-h-screen sm:min-h-[844px] sm:my-4 sm:rounded-[2.25rem] sm:shadow-2xl sm:border-[6px] sm:border-slate-900 relative flex flex-col overflow-hidden">

    <!-- Android Simulated System Status Bar -->
    <div class="bg-[#0F172A] text-white px-5 pt-2 pb-1.5 flex items-center justify-between text-[11px] font-medium select-none z-30">
      <div class="flex items-center gap-2">
        <span id="status-clock" class="font-semibold tracking-tight">16:50</span>
        <span class="bg-sky-500/20 text-sky-300 border border-sky-500/30 px-1.5 py-0.2 rounded text-[9px] font-bold">NIRO OS</span>
      </div>
      <div class="flex items-center gap-2 text-slate-300">
        <i class="fa-solid fa-bell text-[10px]" id="status-bell-icon"></i>
        <i class="fa-solid fa-wifi text-[10px]"></i>
        <i class="fa-solid fa-signal text-[10px]"></i>
        <div class="flex items-center gap-0.5">
          <span class="text-[10px]">98%</span>
          <i class="fa-solid fa-battery-full text-emerald-400 text-[11px]"></i>
        </div>
      </div>
    </div>

    <!-- Android Heads-Up Push Notification Banner (Dynamic) -->
    <div id="android-toast-container" class="fixed sm:absolute top-8 left-0 right-0 z-50 px-3 pointer-events-none flex flex-col gap-2 max-w-md mx-auto"></div>

    <!-- =====================================================================
         SCREEN 1: LOGIN / AGENT AUTHENTICATION
    ====================================================================== -->
    <div id="login-screen" class="flex-1 flex flex-col bg-gradient-to-b from-[#0F172A] via-[#1E3A8A] to-slate-900 text-white p-5 overflow-y-auto">
      <!-- Brand Header -->
      <div class="mt-4 mb-6 text-center">
        <div class="w-16 h-16 mx-auto bg-gradient-to-tr from-sky-500 to-blue-600 rounded-2xl shadow-lg shadow-sky-500/30 flex items-center justify-center mb-3 border border-white/20">
          <i class="fa-solid fa-plane-departure text-2xl text-white"></i>
        </div>
        <div class="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-sky-300 mb-2 border border-white/10">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          NIRO Ground Services
        </div>
        <h1 class="text-2xl font-extrabold tracking-tight">NIRO Training Tracker</h1>
        <p class="text-xs text-slate-300 mt-1">Portail Mobile Agent • Matrice Formations 2025-2026</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white text-slate-900 rounded-3xl p-5 shadow-xl space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 class="text-base font-bold text-slate-900">Connexion Compte Agent</h2>
            <p class="text-xs text-slate-500">149 agents enregistrés • Accès personnel</p>
          </div>
          <span class="bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-1 rounded-xl">v2.6</span>
        </div>

        <!-- Quick Agent Selector -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5">
            <i class="fa-solid fa-users text-sky-600 mr-1"></i> Sélection rapide d'un agent (Annuaire)
          </label>
          <div class="relative">
            <input type="text" id="login-agent-search" placeholder="Rechercher nom, matricule NIRO-006..." 
              class="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition">
            <i class="fa-solid fa-magnifying-glass absolute left-3 top-3 text-slate-400 text-xs"></i>
          </div>
          <select id="login-agent-select" size="4" class="w-full mt-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800">
            <!-- Populated via JS -->
          </select>
        </div>

        <!-- Manual Credentials -->
        <div class="grid grid-cols-5 gap-2.5 pt-1">
          <div class="col-span-3">
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Identifiant / Matricule</label>
            <input type="text" id="login-username" placeholder="ex: ismaila.jatta" 
              class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium">
          </div>
          <div class="col-span-2">
            <label class="block text-[11px] font-semibold text-slate-600 mb-1">Code PIN</label>
            <input type="password" id="login-pin" maxlength="6" placeholder="••••" 
              class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono text-center tracking-widest">
          </div>
        </div>

        <div id="login-error" class="hidden bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-xl flex items-center gap-2">
          <i class="fa-solid fa-circle-exclamation"></i>
          <span id="login-error-text">Identifiant ou code PIN incorrect.</span>
        </div>

        <button id="btn-login-submit" class="w-full bg-gradient-to-r from-[#1E3A8A] to-[#0284C7] hover:from-blue-900 hover:to-sky-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-900/25 active:scale-[0.98] transition flex items-center justify-center gap-2 text-sm">
          <i class="fa-solid fa-right-to-bracket"></i>
          <span>Accéder à mon espace</span>
        </button>

        <!-- Quick Demo Login -->
        <div class="pt-1">
          <button id="btn-demo-login" type="button" class="w-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold py-2.5 px-3 rounded-xl text-xs transition flex items-center justify-center gap-2 active:scale-[0.98]">
            <i class="fa-solid fa-bolt text-amber-500"></i>
            <span>Connexion rapide démo (Ismaila JATTA — Alertes actives)</span>
          </button>
        </div>
      </div>

      <!-- PWA & Android APK Install Info Banner -->
      <div class="mt-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-xs text-slate-200 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
            <i class="fa-brands fa-android text-lg"></i>
          </div>
          <div>
            <p class="font-bold text-white text-xs">Application Android (PWA)</p>
            <p class="text-[11px] text-slate-300 leading-tight">Installable sur écran d'accueil & notifications</p>
          </div>
        </div>
        <button onclick="openPwaModal()" class="bg-white text-slate-900 font-bold px-3 py-1.5 rounded-xl text-[11px] shrink-0 shadow hover:bg-sky-50 transition">
          Installer
        </button>
      </div>
    </div>

    <!-- =====================================================================
         SCREEN 2: AUTHENTICATED MAIN APP SHELL
    ====================================================================== -->
    <div id="main-app" class="hidden flex-1 flex flex-col overflow-hidden">

      <!-- Top App Bar (Aviation Ground Handling Header) -->
      <header class="bg-[#0F172A] text-white px-4 py-3 shadow-md z-20 shrink-0">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5 min-w-0">
            <div id="header-avatar" class="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center font-extrabold text-sm text-white shadow-inner border border-white/20 shrink-0">
              IJ
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <h1 id="header-agent-name" class="font-bold text-sm truncate">Ismaila JATTA</h1>
                <span id="header-agent-id" class="text-[10px] font-mono bg-white/10 text-sky-300 px-1.5 py-0.5 rounded">NIRO-006</span>
              </div>
              <p id="header-agent-role" class="text-[11px] text-slate-300 truncate">Turnaround Coordinator • RAMP SERVICES</p>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <!-- Date Simulator Trigger -->
            <button onclick="openSettingsModal()" title="Date de référence & Paramètres" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition relative">
              <i class="fa-solid fa-calendar-day text-sm"></i>
            </button>
            <!-- Logout -->
            <button onclick="logoutAgent()" title="Déconnexion" class="w-9 h-9 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 flex items-center justify-center transition">
              <i class="fa-solid fa-power-off text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Reference Date & Alert Threshold Mini-Bar -->
        <div class="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-clock text-sky-400"></i>
            <span>Réf : <strong id="display-ref-date" class="text-white">29/11/2026</strong></span>
          </div>
          <div class="flex items-center gap-2">
            <span class="bg-slate-800 px-2 py-0.5 rounded-full text-[10px] border border-slate-700">
              Seuil alerte : <strong id="display-threshold" class="text-amber-400">90j</strong>
            </span>
          </div>
        </div>
      </header>

      <!-- Scrollable Tab Content Area -->
      <main id="tab-content" class="flex-1 overflow-y-auto p-4 pb-24 space-y-4">

        <!-- ===============================================================
             TAB 1: TABLEAU DE BORD (DASHBOARD)
        ================================================================ -->
        <section id="view-dashboard" class="space-y-4">
          <!-- Urgent Alert Banner if Expired or Expiring Soon -->
          <div id="dashboard-urgent-card" class="hidden rounded-2xl p-3.5 border shadow-sm transition">
            <!-- Dynamically populated -->
          </div>

          <!-- Compliance Score Card -->
          <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-200/80">
            <div class="flex items-center justify-between mb-2">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Indice de Conformité</span>
                <h2 class="text-base font-extrabold text-slate-900">Statut Opérationnel</h2>
              </div>
              <div id="compliance-badge" class="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-700">
                100%
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex my-3">
              <div id="bar-valid" class="bg-emerald-500 h-full transition-all duration-500" style="width: 70%"></div>
              <div id="bar-expiring" class="bg-amber-500 h-full transition-all duration-500" style="width: 20%"></div>
              <div id="bar-expired" class="bg-red-500 h-full transition-all duration-500" style="width: 10%"></div>
            </div>

            <div class="flex items-center justify-between text-[11px] text-slate-500">
              <span id="compliance-summary-text">Calcul en cours...</span>
              <span id="total-trainings-count" class="font-bold text-slate-700">0 formations</span>
            </div>
          </div>

          <!-- 4 KPI Counters Grid -->
          <div class="grid grid-cols-2 gap-3">
            <!-- À jour -->
            <button onclick="navigateToTrainings('valid')" class="bg-white p-3.5 rounded-2xl border border-emerald-100 shadow-sm text-left hover:border-emerald-300 transition active:scale-[0.98]">
              <div class="flex items-center justify-between mb-2">
                <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <i class="fa-solid fa-circle-check text-lg"></i>
                </div>
                <span id="kpi-valid" class="text-2xl font-extrabold text-emerald-600">0</span>
              </div>
              <p class="text-xs font-bold text-slate-800">À jour</p>
              <p class="text-[10px] text-slate-400">Certificats valides</p>
            </button>

            <!-- Expire bientôt -->
            <button onclick="navigateToTrainings('expiring')" class="bg-white p-3.5 rounded-2xl border border-amber-100 shadow-sm text-left hover:border-amber-300 transition active:scale-[0.98]">
              <div class="flex items-center justify-between mb-2">
                <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                  <i class="fa-solid fa-triangle-exclamation text-lg"></i>
                </div>
                <span id="kpi-expiring" class="text-2xl font-extrabold text-amber-500">0</span>
              </div>
              <p class="text-xs font-bold text-slate-800">Expire bientôt</p>
              <p class="text-[10px] text-slate-400" id="kpi-expiring-sub">&le; 90 jours restants</p>
            </button>

            <!-- Expirées -->
            <button onclick="navigateToTrainings('expired')" class="bg-white p-3.5 rounded-2xl border border-red-100 shadow-sm text-left hover:border-red-300 transition active:scale-[0.98]">
              <div class="flex items-center justify-between mb-2">
                <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <i class="fa-solid fa-circle-xmark text-lg"></i>
                </div>
                <span id="kpi-expired" class="text-2xl font-extrabold text-red-600">0</span>
              </div>
              <p class="text-xs font-bold text-slate-800">Expirées</p>
              <p class="text-[10px] text-slate-400">Renouvellement requis</p>
            </button>

            <!-- Permanentes -->
            <button onclick="navigateToTrainings('permanent')" class="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-sm text-left hover:border-slate-300 transition active:scale-[0.98]">
              <div class="flex items-center justify-between mb-2">
                <div class="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <i class="fa-solid fa-infinity text-base"></i>
                </div>
                <span id="kpi-permanent" class="text-2xl font-extrabold text-slate-700">0</span>
              </div>
              <p class="text-xs font-bold text-slate-800">Permanentes</p>
              <p class="text-[10px] text-slate-400">Induction / Sans date</p>
            </button>
          </div>

          <!-- Priority Action List (Top Expired / Expiring) -->
          <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-200/80">
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <i class="fa-solid fa-bell text-sky-600"></i>
                <span>Priorités de renouvellement</span>
              </h3>
              <button onclick="switchTab('trainings')" class="text-xs font-semibold text-sky-600 hover:underline">Voir tout</button>
            </div>
            <div id="dashboard-priority-list" class="space-y-2.5">
              <!-- Populated dynamically -->
            </div>
          </div>

          <!-- Quick Android Notification Test & PWA Card -->
          <div class="bg-gradient-to-r from-[#0F172A] to-[#1E3A8A] rounded-3xl p-4 text-white shadow-md flex items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-sky-300">Rappels automatiques Android</p>
              <p class="text-[11px] text-slate-200 mt-0.5">Recevez une alerte avant chaque expiration de certificat.</p>
            </div>
            <button onclick="triggerPushNotificationDemo()" class="bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shrink-0 shadow transition active:scale-95">
              <i class="fa-solid fa-paper-plane mr-1"></i> Tester
            </button>
          </div>
        </section>

        <!-- ===============================================================
             TAB 2: MES FORMATIONS
        ================================================================ -->
        <section id="view-trainings" class="hidden space-y-3">
          <!-- Search inside agent's trainings -->
          <div class="relative">
            <input type="text" id="training-search-input" placeholder="Filtrer mes formations (ex: DGR, Airside, SMS)..." 
              class="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-3 text-slate-400 text-xs"></i>
          </div>

          <!-- Filter Pills -->
          <div class="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" id="training-filter-pills">
            <button data-filter="all" class="filter-pill active px-3 py-1.5 rounded-full text-xs font-bold bg-[#0F172A] text-white shrink-0 transition">
              Toutes (<span class="count-all">0</span>)
            </button>
            <button data-filter="expired" class="filter-pill px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-red-600 border border-red-200 shrink-0 transition">
              Expirées (<span class="count-expired">0</span>)
            </button>
            <button data-filter="expiring" class="filter-pill px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-amber-600 border border-amber-200 shrink-0 transition">
              Expire bientôt (<span class="count-expiring">0</span>)
            </button>
            <button data-filter="valid" class="filter-pill px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-emerald-600 border border-emerald-200 shrink-0 transition">
              À jour (<span class="count-valid">0</span>)
            </button>
            <button data-filter="permanent" class="filter-pill px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-slate-600 border border-slate-200 shrink-0 transition">
              Permanentes (<span class="count-permanent">0</span>)
            </button>
          </div>

          <!-- Training Cards List -->
          <div id="trainings-list-container" class="space-y-2.5">
            <!-- Populated dynamically -->
          </div>
        </section>

        <!-- ===============================================================
             TAB 3: NOTIFICATIONS & ALERTES
        ================================================================ -->
        <section id="view-notifications" class="hidden space-y-4">
          <!-- Push Notification Control Card -->
          <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-200/80 space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <i class="fa-solid fa-bell-concierge text-xl"></i>
                </div>
                <div>
                  <h2 class="text-sm font-extrabold text-slate-900">Notifications Push Android</h2>
                  <p id="push-permission-status" class="text-[11px] text-slate-500">Statut : Prêt à activer</p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button id="btn-enable-push" onclick="requestAndroidPushPermission()" class="bg-[#0284C7] hover:bg-sky-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-sm transition flex items-center justify-center gap-1.5 active:scale-95">
                <i class="fa-solid fa-bell"></i>
                <span>Activer Push</span>
              </button>
              <button onclick="triggerPushNotificationDemo()" class="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 active:scale-95">
                <i class="fa-solid fa-mobile-screen-button"></i>
                <span>Simuler Bannière</span>
              </button>
            </div>

            <!-- Configurable Alert Threshold -->
            <div class="pt-2 border-t border-slate-100">
              <label class="block text-[11px] font-bold text-slate-600 mb-2">Délai d'anticipation des alertes (Avant expiration) :</label>
              <div class="grid grid-cols-3 gap-2" id="threshold-selector">
                <button onclick="setAlertThreshold(30)" data-days="30" class="threshold-btn py-2 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 transition">30 jours</button>
                <button onclick="setAlertThreshold(60)" data-days="60" class="threshold-btn py-2 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 transition">60 jours</button>
                <button onclick="setAlertThreshold(90)" data-days="90" class="threshold-btn py-2 rounded-xl text-xs font-bold border-sky-600 bg-sky-600 text-white transition">90 jours</button>
              </div>
            </div>
          </div>

          <!-- Generated Alerts Feed -->
          <div class="flex items-center justify-between px-1">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Alertes actives du compte</h3>
            <span id="notif-feed-count" class="text-xs font-bold text-slate-700">0 alerte(s)</span>
          </div>

          <div id="notifications-feed-list" class="space-y-2.5">
            <!-- Populated dynamically -->
          </div>
        </section>

        <!-- ===============================================================
             TAB 4: ANNUAIRE / ADMIN (149 AGENTS)
        ================================================================ -->
        <section id="view-admin" class="hidden space-y-4">
          <!-- Global Fleet KPIs -->
          <div class="bg-[#0F172A] text-white rounded-3xl p-4 shadow-md">
            <div class="flex items-center justify-between mb-3">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-sky-400">Supervision Globale</span>
                <h2 class="text-base font-extrabold">Annuaire NIRO (149 Agents)</h2>
              </div>
              <button onclick="exportComplianceCSV()" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl shadow flex items-center gap-1.5 transition active:scale-95">
                <i class="fa-solid fa-file-csv"></i>
                <span>Export CSV</span>
              </button>
            </div>

            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="bg-white/10 rounded-2xl p-2.5">
                <p id="global-stat-agents" class="text-lg font-extrabold text-white">149</p>
                <p class="text-[10px] text-slate-300">Agents</p>
              </div>
              <div class="bg-amber-500/20 border border-amber-400/30 rounded-2xl p-2.5">
                <p id="global-stat-expiring" class="text-lg font-extrabold text-amber-300">0</p>
                <p class="text-[10px] text-amber-200">Agents &le; seuil</p>
              </div>
              <div class="bg-red-500/20 border border-red-400/30 rounded-2xl p-2.5">
                <p id="global-stat-expired" class="text-lg font-extrabold text-red-300">0</p>
                <p class="text-[10px] text-red-200">Agents expirés</p>
              </div>
            </div>
          </div>

          <!-- Search & Department Filter -->
          <div class="bg-white rounded-2xl p-3 shadow-sm border border-slate-200/80 space-y-2.5">
            <div class="relative">
              <input type="text" id="admin-agent-search" placeholder="Rechercher un agent (nom, poste, NIRO-XXX)..." 
                class="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500">
              <i class="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-slate-400 text-xs"></i>
            </div>

            <div class="flex gap-2">
              <select id="admin-dept-filter" class="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="ALL">Tous les départements (8)</option>
              </select>
              <select id="admin-status-filter" class="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="ALL">Tous statuts</option>
                <option value="EXPIRED">Avec expirées</option>
                <option value="EXPIRING">Expire bientôt</option>
                <option value="COMPLIANT">100% à jour</option>
              </select>
            </div>
          </div>

          <!-- Agents Directory List -->
          <div class="flex items-center justify-between px-1">
            <span id="admin-list-count" class="text-xs font-bold text-slate-600">149 agents affichés</span>
            <button onclick="resetAllCustomizations()" class="text-[11px] font-semibold text-slate-400 hover:text-red-600 transition">
              <i class="fa-solid fa-rotate-left mr-1"></i>Réinitialiser données
            </button>
          </div>

          <div id="admin-agents-list" class="space-y-2.5">
            <!-- Populated dynamically -->
          </div>
        </section>

      </main>

      <!-- Bottom Navigation Bar (Material Design 3 style) -->
      <nav class="bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shrink-0 z-30 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <button onclick="switchTab('dashboard')" data-tab="dashboard" class="nav-btn flex flex-col items-center justify-center py-1 px-3 rounded-2xl text-[#1E3A8A] transition">
          <div class="nav-pill bg-blue-100 px-4 py-1 rounded-full mb-0.5 transition">
            <i class="fa-solid fa-gauge-high text-sm"></i>
          </div>
          <span class="text-[10px] font-bold">Tableau</span>
        </button>

        <button onclick="switchTab('trainings')" data-tab="trainings" class="nav-btn flex flex-col items-center justify-center py-1 px-3 rounded-2xl text-slate-500 transition">
          <div class="nav-pill px-4 py-1 rounded-full mb-0.5 transition">
            <i class="fa-solid fa-graduation-cap text-sm"></i>
          </div>
          <span class="text-[10px] font-semibold">Formations</span>
        </button>

        <button onclick="switchTab('notifications')" data-tab="notifications" class="nav-btn flex flex-col items-center justify-center py-1 px-3 rounded-2xl text-slate-500 transition relative">
          <div class="nav-pill px-4 py-1 rounded-full mb-0.5 transition relative">
            <i class="fa-solid fa-bell text-sm"></i>
            <span id="nav-notif-badge" class="hidden absolute -top-0.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[9px] font-extrabold flex items-center justify-center badge-pulse">0</span>
          </div>
          <span class="text-[10px] font-semibold">Alertes</span>
        </button>

        <button onclick="switchTab('admin')" data-tab="admin" class="nav-btn flex flex-col items-center justify-center py-1 px-3 rounded-2xl text-slate-500 transition">
          <div class="nav-pill px-4 py-1 rounded-full mb-0.5 transition">
            <i class="fa-solid fa-users-gear text-sm"></i>
          </div>
          <span class="text-[10px] font-semibold">Annuaire</span>
        </button>
      </nav>
    </div>

    <!-- =====================================================================
         MODAL 1: RENEW / UPDATE TRAINING
    ====================================================================== -->
    <div id="renew-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-sky-600">Mise à jour Certificat</span>
            <h3 id="renew-modal-title" class="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">DANGEROUS GOODS</h3>
          </div>
          <button onclick="closeRenewModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 space-y-1">
          <p>Agent : <strong id="renew-modal-agent" class="text-slate-900">Ismaila JATTA</strong></p>
          <p>Ancienne expiration : <strong id="renew-modal-old-expiry" class="text-red-600">2026-09-15</strong></p>
        </div>

        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nouvelle date d'obtention (PERIOD)</label>
            <input type="date" id="renew-period-input" class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500">
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="text-xs font-bold text-slate-700">Nouvelle date d'expiration (EXPIRY DATE)</label>
              <div class="flex gap-1">
                <button type="button" onclick="autoFillExpiryYears(2)" class="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-lg border border-sky-200">+2 ans</button>
                <button type="button" onclick="autoFillExpiryYears(3)" class="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded-lg border border-sky-200">+3 ans</button>
              </div>
            </div>
            <input type="date" id="renew-expiry-input" class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500">
            <p class="text-[10px] text-slate-400 mt-1">Laisser vide uniquement pour une formation permanente (ex: Induction).</p>
          </div>
        </div>

        <div class="flex gap-2.5 pt-2">
          <button onclick="closeRenewModal()" class="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs">Annuler</button>
          <button onclick="saveTrainingRenewal()" class="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-check"></i>
            <span>Enregistrer</span>
          </button>
        </div>
      </div>
    </div>

    <!-- =====================================================================
         MODAL 2: REFERENCE DATE & SETTINGS
    ====================================================================== -->
    <div id="settings-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 class="text-sm font-extrabold text-slate-900">Paramètres & Simulation Date</h3>
          <button onclick="closeSettingsModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Date de référence du calcul</label>
            <input type="date" id="settings-ref-date" class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500">
            <p class="text-[11px] text-slate-500 mt-1">Permet de simuler l'état des formations à une date future ou passée.</p>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <button onclick="setRefDatePreset('today')" class="text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700">Aujourd'hui (Système)</button>
            <button onclick="setRefDatePreset('2026-08-01')" class="text-[11px] font-semibold bg-sky-50 hover:bg-sky-100 px-2.5 py-1.5 rounded-lg text-sky-700">01 Août 2026</button>
            <button onclick="setRefDatePreset('2027-01-15')" class="text-[11px] font-semibold bg-amber-50 hover:bg-amber-100 px-2.5 py-1.5 rounded-lg text-amber-700">15 Janv 2027</button>
          </div>
        </div>

        <div class="flex gap-2.5 pt-2">
          <button onclick="closeSettingsModal()" class="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs">Fermer</button>
          <button onclick="applyRefDateSettings()" class="flex-1 py-3 rounded-xl bg-[#1E3A8A] text-white font-bold text-xs">Appliquer</button>
        </div>
      </div>
    </div>

    <!-- =====================================================================
         MODAL 3: PWA & ANDROID APK INSTALLATION GUIDE
    ====================================================================== -->
    <div id="pwa-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div class="flex items-center gap-2">
            <i class="fa-brands fa-android text-emerald-600 text-xl"></i>
            <h3 class="text-sm font-extrabold text-slate-900">Installer sur Android (PWA / APK)</h3>
          </div>
          <button onclick="closePwaModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="space-y-3 text-xs text-slate-600">
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-emerald-900">
            <p class="font-bold mb-1"><i class="fa-solid fa-mobile-screen mr-1"></i> 1. Installation directe sur Android (Chrome)</p>
            <ol class="list-decimal list-inside space-y-1 text-[11px]">
              <li>Ouvrez cette page dans <strong>Google Chrome</strong> sur Android.</li>
              <li>Appuyez sur le menu <strong>⋮</strong> en haut à droite.</li>
              <li>Sélectionnez <strong>« Ajouter à l'écran d'accueil »</strong> ou <strong>« Installer l'application »</strong>.</li>
              <li>L'icône <strong>NIRO Tracker</strong> apparaît sur votre téléphone comme une application native.</li>
            </ol>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <p class="font-bold text-slate-900 mb-1"><i class="fa-solid fa-box-archive text-sky-600 mr-1"></i> 2. Empaquetage en fichier APK Android natif</p>
            <p class="text-[11px] leading-relaxed">
              Ce fichier autonome est compatible <strong>Capacitor</strong>, <strong>Apache Cordova</strong> et <strong>Trusted Web Activity (TWA / PWABuilder)</strong> :
            </p>
            <ul class="list-disc list-inside mt-1.5 space-y-1 text-[11px] text-slate-700">
              <li><strong>PWABuilder.com</strong> : Collez l'URL hébergée pour générer un package Android (<code>.apk</code> / <code>.aab</code>) signé en 1 clic.</li>
              <li><strong>Capacitor</strong> : Copiez ce fichier dans <code>www/index.html</code> puis exécutez <code>npx cap add android && npx cap open android</code> dans Android Studio.</li>
            </ul>
          </div>
        </div>

        <button id="btn-native-install" onclick="triggerPwaInstallPrompt()" class="hidden w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow">
          <i class="fa-solid fa-download mr-1"></i> Installer maintenant sur cet appareil
        </button>

        <button onclick="closePwaModal()" class="w-full py-3 rounded-xl bg-[#0F172A] text-white font-bold text-xs">Compris</button>
      </div>
    </div>

  </div>

  <!-- =======================================================================
       COMPLETE EMBEDDED DATABASE & APPLICATION LOGIC
  ======================================================================== -->
  <script>
    // 1. COMPLETE NIRO TRAINING MATRIX 2025-2026 DATABASE (149 AGENTS, 8 DEPTS, 35 TRAININGS)
    const NIRO_DATA = {
      "depts": ["AIRLINE SECURITY","GSE MAINTENANCE","INSTRUCTORS","LOAD CONTROL","NIRO MANAGEMENT","PASSENGER SERVICES","RAMP SERVICES DEPARTMENT","SAFETY AND QUALITY"],
      "trainings": ["AIRCRAFT CARGO HOLD ACCESS DOORS","AIRCRAFT HANDLING AND LOADING","AIRCRAFT TURNAROUND COORDINATION AND LOADING SUPERVISION","AIRSIDE DRIVING","AIRSIDE SAFETY","AVIATION INTERNAL AUDIT COURSE","AVIATION SECURITY","BAGGAGE HANDLING","BASIC HAND SIGNALS AND AIRCRAFT MARSHALLING","DANGEROUS GOODS","DANGEROUS GOODS (TASK 7.10)","DANGEROUS GOODS (TASK 7.4)","DANGEROUS GOODS (TASK 7.5)","DANGEROUS GOODS (TASK 7.6)","DANGEROUS GOODS (TTASK 7.4)","DANGEROUS GOODS REGULATIONS","EMERGENCY RESPONSE PLAN","ERP","GCAA AVIATION SECURITY","GCAA DG APPROVAL","GROUND TO FLIGHT DECK HEADSET COMMUNICATION","GSE AND AIRCRAFT CLEANING","GSE OPERATIONS","HUMAN FACTORS","IATA DGR","INDUCTION","INSTRUCTIONAL DESIGN/TOT","LOAD CONTROL FUNCTION","PASSENGER HANDLING","POTABLE WATER SERVICING","RAMP SERVICES","SAFETY MANAGEMENT SYSTEM","SMS","TRC AND LOADING SUPERVISION","ULD HANDLING AND LOADING"],
      "agents": [
        ["NIRO-001","sulayman.cham","1001",4,"CEO","CHAM","Sulayman",[[6,"2025-09-17","2027-09-17"],[32,"2025-08-29","2027-08-29"],[17,"2023-10-05","2026-10-05"]]],
        ["NIRO-002","emmanuel.mutangana","1002",4,"Senior Manager Ground Services","MUTANGANA","Emmanuel",[[15,"2025-09-19","2027-09-19"],[4,"2023-09-15","2026-09-15"],[6,"2025-09-17","2027-09-17"],[32,"2025-08-29","2027-08-29"],[23,"2023-09-18","2026-09-18"],[17,"2023-12-08","2026-12-08"]]],
        ["NIRO-003","malick.samba","1003",4,"Security, Safety & Quality Manager","SAMBA","Malick",[[23,"2023-09-18","2026-09-18"]]],
        ["NIRO-004","elhadjimoussa.traore","1004",4,"Ramp Services Manager","TRAORE","El Hadji Moussa",[[15,"2025-09-19","2027-09-19"],[4,"2023-09-15","2026-09-15"],[6,"2025-09-17","2027-09-17"],[32,"2025-08-29","2027-08-29"],[23,"2023-09-18","2026-09-18"],[17,"2023-10-05","2026-10-05"]]],
        ["NIRO-005","francis.nkotanyi","1005",4,"Passenger Services Manager","NKOTANYI","Francis",[[15,"2025-09-19","2027-09-19"],[4,"2023-09-15","2026-09-15"],[6,"2025-09-17","2027-09-17"],[32,"2025-08-29","2027-08-29"],[17,"2023-10-05","2026-10-05"]]],
        ["NIRO-006","ismaila.jatta","1006",6,"Turnaround Coordinator","JATTA","Ismaila",[[25,"2024-02-25",""],[31,"2025-08-29","2027-08-29"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-25","2026-09-25"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[2,"2023-09-26","2026-09-26"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-007","amadou.cham","1007",6,"Turnaround Coordinator","CHAM","Amadou",[[25,"2024-02-25",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-17","2026-09-17"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[2,"2024-10-02","2027-10-02"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-008","ansumana.nyassi","1008",6,"Turnaround Coordinator","NYASSI","Ansumana",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-25","2026-09-25"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[2,"2024-10-02","2027-10-02"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-009","abdou.colley","1009",6,"Turnaround Coordinator","COLLEY","Abdou",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-17","2026-09-17"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2024-06-24","2027-06-24"],[2,"2024-10-02","2027-10-02"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-010","bakary.sanyang","1010",6,"Turnaround Coordinator","SANYANG","Bakary",[[25,"2024-03-04",""],[31,"2025-07-24","2027-07-24"],[6,"2025-08-12","2027-08-12"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-17","2027-07-17"],[7,"2023-09-17","2026-09-17"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[20,"2025-08-30","2028-08-30"],[2,"2025-07-03","2028-07-03"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-011","saikou.daffeh","1011",6,"Aircraft Cleaner Team Leader","DAFFEH","Saikou",[[25,"2024-02-25",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-01-31","2027-01-31"],[23,"2024-04-17","2027-04-17"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-05","2027-02-05"],[8,"2024-03-16","2027-03-16"],[21,"2024-06-05","2027-06-05"],[3,"2024-06-11","2027-06-11"],[22,"2024-06-07","2027-06-07"],[29,"2024-03-18","2027-03-18"],[20,"2025-08-30","2028-08-30"],[2,"2025-07-03","2028-07-03"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-012","sanna.camara","1012",6,"Equipment Operator","CAMARA","Sanna",[[25,"2024-02-26",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-26","2026-09-26"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-17","2027-07-17"],[7,"2023-09-25","2026-09-25"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-013","alieu.jeng","1013",6,"Equipment Operator","JENG","Alieu",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-25","2026-09-25"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-014","alia.jallow","1014",6,"Equipment Driver","JALLOW","Ali A.",[[25,"2024-03-04",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-01-03","2027-01-03"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-01-11","2027-01-11"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-19","2027-01-19"],[3,"2024-02-09","2027-02-09"],[22,"2024-06-07","2027-06-07"],[20,"2024-06-24","2027-06-24"],[2,"2024-10-02","2027-10-02"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-015","omar.baldeh","1015",6,"Equipment Driver","BALDEH","Omar",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-17","2027-07-17"],[7,"2023-09-17","2026-09-17"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-016","zeal.jarju","1016",6,"Equipment Driver","JARJU","Zeal",[[25,"2024-03-05",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[1,"2023-09-22","2026-09-22"],[11,"2025-07-16","2027-07-16"],[7,"2023-09-17","2026-09-17"],[8,"2023-09-19","2026-09-19"],[34,"2025-07-28","2027-07-28"],[0,"2023-09-26","2026-09-26"],[3,"2023-09-14","2026-09-14"],[22,"2023-09-11","2026-09-11"],[20,"2023-10-04","2026-10-04"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-017","fatajo.ebrima","1017",6,"Equipment Driver","Ebrima","Fatajo",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-06-25","2027-06-25"],[23,"2024-06-26","2027-06-26"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-17","2027-07-17"],[7,"2024-06-24","2027-06-24"],[8,"2024-11-08","2027-11-08"],[34,"2024-11-08","2026-11-08"],[0,"2024-01-30","2027-01-30"],[3,"2024-03-30","2027-03-30"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-018","ismaila.keita","1018",6,"Equipment Driver","KEITA","Ismaila",[[25,"2024-03-05",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-01-03","2027-01-03"],[23,"2024-02-06","2027-02-06"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-05","2027-02-05"],[8,"2024-11-08","2027-11-08"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[3,"2024-02-09","2027-02-09"],[22,"2024-06-07","2027-06-07"],[29,"2024-02-09","2027-02-09"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-019","edward.mendy","1019",6,"Equipment Driver","MENDY","Edward",[[25,"2024-02-26",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-01-03","2027-01-03"],[23,"2024-02-06","2027-02-06"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-05","2027-02-05"],[8,"2024-01-11","2027-01-11"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-19","2027-01-19"],[3,"2024-02-09","2027-02-09"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-020","morro.sanneh","1020",6,"Equipment Driver","SANNEH","MORRO",[[25,"2024-03-05",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-04-19","2027-04-19"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-021","ousman.bah","1021",6,"Equipment Driver","BAH","Ousman",[[25,"2024-03-05",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-01-03","2027-01-03"],[23,"2024-04-17","2027-04-17"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-05","2027-02-05"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[3,"2024-02-09","2027-02-09"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-022","patrick.gomez","1022",6,"Equipment Driver","GOMEZ","Patrick",[[25,"2024-03-04",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-01-03","2027-01-03"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-01-11","2027-01-11"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-19","2027-01-19"],[3,"2024-02-09","2027-02-09"],[22,"2024-06-07","2027-06-07"],[20,"2024-06-24","2027-06-24"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-023","ebrima.bojang","1023",6,"Equipment Driver","BOJANG","Ebrima",[[25,"2024-02-25",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-04-17","2027-04-17"],[23,"2024-02-07","2027-02-07"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-024","amadou.keita","1024",6,"Equipment Driver (Cleaner)","KEITA","AMADOU",[[25,"2024-03-04",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[21,"2024-06-05","2027-06-05"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[29,"2024-03-18","2027-03-19"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-025","saidy.assan","1025",6,"Equipment Driver","Assan","Saidy",[[25,"2024-02-26",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[1,"2024-06-04","2027-06-04"],[11,"2024-06-26","2026-06-26"],[7,"2024-06-17","2027-06-17"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[16,"2025-10-01","2027-10-01"]]],
        ["NIRO-026","manneh.sulayman","1026",6,"Equipment Driver","Sulayman","Manneh",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-06-18","2027-06-18"],[34,"2024-06-07","2026-06-07"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-027","boye.babucarr","1027",6,"Equipment Driver","Babucarr","Boye",[[25,"2024-10-29",""],[31,"2024-08-19","2026-08-19"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-09-25","2027-09-25"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-028","ceesay.njugary","1028",6,"Equipment Driver","Njugary","Ceesay",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-09-25","2027-09-25"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-029","bailojallow.amadou","1029",6,"Equipment Driver","Amadou","Bailo Jallow",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-06-18","2027-06-18"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-030","manka.ismaila","1030",6,"Equipment Driver","Ismaila","Manka",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-09-25","2027-09-25"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-031","tamba.bubacarr","1031",6,"Equipment Driver","Bubacarr","Tamba",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-10-01","2027-10-01"],[1,"2024-09-26","2027-09-26"],[11,"2024-11-11","2026-11-11"],[7,"2024-10-01","2027-10-01"],[8,"2024-09-25","2027-09-25"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[3,"2024-09-30","2027-09-30"],[22,"2024-09-30","2027-09-30"],[16,"2024-11-14","2026-11-14"]]],
        ["NIRO-032","colley.ansumana","1032",6,"Equipment Driver","ANSUMANA","Colley",[[25,"2024-10-29",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-12","2027-08-12"],[4,"2024-01-31","2027-01-31"],[23,"2024-04-19","2027-04-19"],[1,"2024-06-04","2027-06-04"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-05","2027-02-05"],[8,"2024-06-18","2027-06-18"],[34,"2024-06-07","2026-06-07"],[0,"2024-06-06","2027-06-06"],[3,"2024-06-11","2027-06-11"],[22,"2024-06-11","2027-06-11"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-033","musa.jammeh","1033",6,"Aircraft Loader","JAMMEH","MUSA",[[25,"2024-03-05",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-11-08","2027-11-08"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-034","ebrima.fofana","1034",6,"Aircraft Loader","FOFANA","Ebrima",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-04-19","2027-04-19"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-04-24","2027-04-24"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-035","cherno.tambedou","1035",6,"Aircraft Loader","TAMBEDOU","Cherno",[[25,"2024-02-26",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-01-03","2027-01-03"],[23,"2024-04-17","2027-04-17"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-04-26","2027-04-26"],[8,"2024-01-11","2027-01-11"],[34,"2024-11-08","2026-11-08"],[0,"2024-01-19","2027-01-19"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-036","abubacarr.ngum","1036",6,"Aircraft Loader","NGUM","Abubacarr",[[25,"2024-02-26",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-11-08","2027-11-08"],[34,"2024-11-08","2026-11-08"],[0,"2024-06-06","2027-06-06"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-037","bubacarr.barry","1037",6,"Aircraft Loader","BARRY","Bubacarr",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-01-03","2027-01-03"],[23,"2024-04-17","2027-04-17"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-05","2027-02-05"],[8,"2024-01-11","2027-01-11"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-19","2027-01-19"],[22,"2024-02-15","2027-02-15"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-038","abdou.colley","1038",6,"Aircraft Loader","COLLEY","ABDOU",[[25,"2024-03-05",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-039","alieu.saidykhan","1039",6,"Aircraft Loader","SAIDYKHAN","Alieu",[[25,"2024-03-05",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-06","2027-02-06"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-05","2027-02-05"],[8,"2024-04-24","2027-04-24"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-040","louie.gomez","1040",6,"Aircraft Loader","GOMEZ","Louie",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-041","muhammed.mara","1041",6,"Aircraft Loader","MARA","Muhammed",[[25,"2024-02-26",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-042","ousman.sabally","1042",6,"Aircraft Loader","SABALLY","Ousman",[[25,"2024-02-25",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-01-03","2027-01-03"],[23,"2024-02-06","2027-02-06"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-05","2027-02-05"],[8,"2024-04-28","2027-04-28"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-19","2027-01-19"],[22,"2024-02-15","2027-02-15"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-043","edrissa.jarju","1043",6,"Aircraft Loader","JARJU","Edrissa",[[25,"2024-02-26",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[7,"2024-02-08","2027-02-08"],[8,"2024-03-16","2027-03-16"],[34,"2025-07-28","2027-07-28"],[0,"2024-01-30","2027-01-30"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-044","saine.abdourahman","1044",6,"Aircraft Loader","Abdourahman","Saine",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-10-17","2027-10-17"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-045","laminsanyang.modou","1045",6,"Aircraft Loader","Modou","Lamin Sanyang",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-06-04","2027-06-04"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-22","2026-10-22"]]],
        ["NIRO-046","keita.bubacarr","1046",6,"Aircraft Loader","Bubacarr","Keita",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-06-04","2027-06-05"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-047","camara.sarjo","1047",6,"Aircraft Loader","Sarjo","Camara",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-10-17","2027-10-17"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-048","jarjue.philip","1048",6,"Aircraft Loader","Philip","Jarjue",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-06-04","2027-06-04"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-049","jarju.bakarym","1049",6,"Aircraft Loader","Bakary M","Jarju",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-10-17","2027-10-17"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-050","nonakeh.petermack","1050",6,"Aircraft Loader","Peter Mack","Nonakeh",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-10-17","2027-10-17"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-051","trawally.kemo","1051",6,"Aircraft Loader","Kemo","Trawally",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[1,"2024-10-17","2027-10-17"],[11,"2024-10-28","2026-10-28"],[7,"2024-10-24","2027-10-24"],[8,"2024-10-25","2027-10-25"],[34,"2024-10-22","2026-10-22"],[0,"2024-10-22","2027-10-22"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-052","bajinka.lamin","1052",6,"Aircraft Loader","Lamin","Bajinka",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-053","sanyang.ismaila","1053",6,"Aircraft Loader","Ismaila","Sanyang",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-054","colley.omary","1054",6,"Aircraft Loader","Omar Y.","Colley",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-055","manjang.muhammed","1055",6,"Aircraft Loader","Muhammed","Manjang",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-056","mendy.pafrancis","1056",6,"Aircraft Loader","Pa Francis","Mendy",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-057","mendy.bissenty","1057",6,"Aircraft Loader","Bissenty","Mendy",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2024-08-22","2027-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-058","sanyang.modou","1058",6,"Aircraft Loader","Modou","Sanyang",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-059","danso.lamin","1059",6,"Aircraft Loader","Lamin","Danso",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-060","sanyang.dembo","1060",6,"Aircraft Loader","Dembo","Sanyang",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-061","colley.abdoulie","1061",6,"Aircraft Loader","Abdoulie","Colley",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-062","jatta.omar","1062",6,"Aircraft Loader","Omar","Jatta",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[1,"2025-08-21","2028-08-21"],[11,"2025-08-28","2027-08-28"],[7,"2025-09-03","2028-09-03"],[8,"2025-08-22","2028-08-22"],[34,"2025-08-25","2027-08-25"],[0,"2025-08-22","2028-08-22"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-063","amadou.njie","1063",6,"Equipment Driver (Aircraft Cleaner)","NJIE","AMADOU",[[25,"2024-02-26",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-16","2027-07-16"],[8,"2024-03-16","2027-03-16"],[21,"2024-06-05","2027-06-05"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[29,"2024-03-18","2027-03-18"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-064","lamin.fanneh","1064",6,"Equipment Driver (Aircraft Cleaner)","FANNEH","Lamin",[[25,"2024-02-25",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[8,"2024-03-16","2027-03-16"],[21,"2024-06-05","2027-06-05"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[29,"2024-03-18","2027-03-18"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-065","ebrima.suwaneh","1065",6,"Aircraft Cleaner","SUWANEH","Ebrima",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[11,"2025-07-17","2027-07-17"],[21,"2024-06-05","2027-06-05"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-066","kaddijatou.mbowe","1066",6,"Aircraft Cleaner","MBOWE","Kaddijatou",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[11,"2025-07-17","2027-07-17"],[21,"2024-06-05","2027-06-05"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-067","jaila.bah","1067",6,"Aircraft Cleaner","BAH","Jaila",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[11,"2025-07-16","2027-07-16"],[21,"2024-06-05","2027-06-05"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-068","sulayman.jatta","1068",6,"Equipment Driver (Aircraft Cleaner)","JATTA","Sulayman",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-05","2027-02-05"],[23,"2024-04-17","2027-04-17"],[1,"2024-01-12","2027-01-12"],[11,"2025-07-17","2027-07-17"],[8,"2024-03-16","2027-03-16"],[21,"2024-06-05","2027-06-05"],[3,"2024-09-30","2027-09-30"],[22,"2024-06-07","2027-06-07"],[29,"2024-03-18","2027-03-18"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-069","saikoub.jallow","1069",6,"Aircraft Cleaner","JALLOW","Saikou B.",[[25,"2024-02-26",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-12","2027-08-12"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[11,"2025-07-17","2027-07-17"],[21,"2024-06-05","2027-06-05"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-070","sirreh.kujabi","1070",6,"Aircraft Cleaner","KUJABI","Sirreh",[[25,"2024-03-04",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-20","2027-08-20"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[11,"2025-07-17","2027-07-17"],[21,"2024-06-05","2027-06-05"],[16,"2025-10-02","2027-10-02"]]],
        ["NIRO-071","sillah.jawreh","1071",6,"Aircraft Cleaner","Jawreh","Sillah",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-072","badjie.marieb","1072",6,"Aircraft Cleaner","Marie B","Badjie",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-073","camara.ida","1073",6,"Aircraft Cleaner","Ida","Camara",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-074","bah.yaya","1074",6,"Aircraft Cleaner","Yaya","Bah",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-075","colley.fatoumundaw","1075",6,"Aircraft Cleaner","Fatou Mundaw","Colley",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-076","jaiteh.huja","1076",6,"Aircraft Cleaner","Huja","Jaiteh",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-077","bah.abisatou","1077",6,"Aircraft Cleaner","Abisatou","Bah",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-078","cham.maimuna","1078",6,"Aircraft Cleaner","Maimuna","Cham",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-079","sanyang.kumba","1079",6,"Aircraft Cleaner","Kumba","Sanyang",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-080","ceesay.kaddyjatou","1080",6,"Aircraft Cleaner","Kaddyjatou","Ceesay",[[25,"2024-10-29",""],[31,"2024-10-21","2026-10-21"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[11,"2024-10-28","2026-10-28"],[21,"2024-10-28","2027-10-28"],[16,"2024-10-23","2026-10-23"]]],
        ["NIRO-081","cham.alagiebabou","1081",6,"Aircraft Cleaner","Alagie Babou","Cham",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-082","jabbi.muhammed","1082",6,"Aircraft Cleaner","Muhammed","Jabbi",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-083","jatta.ebrima","1083",6,"Aircraft Cleaner","Ebrima","Jatta",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-084","barrow.laminb","1084",6,"Aircraft Cleaner","Lamin B.","Barrow",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-085","jallow.muhtarr","1085",6,"Aircraft Cleaner","Muhtarr","Jallow",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-086","jarju.cherno","1086",6,"Aircraft Cleaner","Cherno","Jarju",[[25,"2025-08-28",""],[31,"2025-09-01","2027-09-01"],[6,"2025-10-01","2027-10-01"],[4,"2025-08-27","2028-08-27"],[23,"2025-08-23","2028-08-23"],[11,"2025-08-28","2027-08-28"],[21,"2025-09-02","2028-09-02"],[16,"2025-10-03","2027-10-03"]]],
        ["NIRO-087","ndeyrohey.marenah","1087",5,"Passenger Services Supervisor","MARENAH","Ndey Rohey",[[25,"2024-03-02",""],[31,"2025-08-29","2027-08-29"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2023-09-20","2026-09-20"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-088","kaddijatou.tanja","1088",5,"Passenger Services TL","TANJA","Kaddijatou",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-089","mbackeh.njie","1089",5,"Passenger Services TL","NJIE","Mbackeh",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-090","mallenjuliet.gomez","1090",5,"Passenger Services TL","Gomez","Mallen Juliet",[[25,"2024-03-02",""],[31,"2025-06-27","2027-06-27"],[6,"2025-08-13","2027-08-13"],[4,"2023-12-27","2026-12-27"],[23,"2024-04-17","2027-04-18"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-091","bintou.ndiaye","1091",5,"Passenger Service Agent","NDIAYE","Bintou",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-06","2027-02-06"],[28,"2024-02-10","2027-02-10"],[7,"2024-04-26","2027-04-26"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-092","fatoumatta.jallow","1092",5,"Passenger Service Agent","JALLOW","Fatoumatta",[[25,"2024-03-02",""],[31,"2025-06-27","2027-06-27"],[6,"2025-08-13","2027-08-13"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-093","jabou.mendy","1093",5,"Passenger Service Agent","MENDY","JABOU",[[25,"2024-03-05",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[28,"2024-02-10","2027-02-10"],[7,"2024-02-08","2027-02-08"],[12,"2025-08-14","2027-08-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-094","kaddijatou.keita","1094",5,"Passenger Service Agent","KEITA","Kaddijatou",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-095","njanteh.baldeh","1095",5,"Passenger Service Agent","BALDEH","NJANTEH",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-06-25","2027-06-25"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-096","musa.bojang","1096",5,"Passenger Service Agent","BOJANG","Musa",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-07","2027-02-07"],[28,"2024-02-10","2027-02-10"],[7,"2024-04-26","2027-04-26"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-097","sheriff.jammeh","1097",5,"Passenger Service Agent","JAMMEH","Sheriff",[[25,"2024-03-02",""],[31,"2024-04-18","2026-04-18"],[6,"2025-08-13","2027-08-13"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[28,"2024-11-18","2027-11-18"],[7,"2024-04-26","2027-04-26"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-098","sankung.mendy","1098",5,"Passenger Service Agent","MENDY","Sankung",[[25,"2024-03-02",""],[31,"2025-06-27","2027-06-27"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2024-06-25","2027-06-25"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-099","mankamang.daffeh","1099",5,"Passenger Service Agent","DAFFEH","Mankamang",[[25,"2024-03-05",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2024-06-25","2027-06-25"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-100","fatimaha.drammeh","1100",5,"Passenger Service Agent","DRAMMEH","FATIMAH A.",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-07","2027-02-07"],[28,"2024-11-18","2027-11-18"],[7,"2024-02-08","2027-02-08"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-101","omar.ceesay","1101",5,"Passenger Service Agent","CEESAY","Omar",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2023-12-27","2026-12-27"],[23,"2023-12-28","2026-12-28"],[28,"2024-02-10","2027-02-10"],[7,"2023-12-29","2026-12-29"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-102","oumie.jobe","1102",5,"Passenger Service Agent","JOBE","Oumie",[[25,"2024-10-29",""],[31,"2024-06-05","2026-06-05"],[6,"2024-11-14","2026-11-14"],[4,"2024-11-12","2027-11-12"],[23,"2024-11-11","2027-11-12"],[28,"2024-11-18","2027-11-18"],[7,"2024-11-11","2027-11-11"],[12,"2024-11-15","2026-11-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-103","isatou.keita","1103",5,"Passenger Service Agent","KEITA","Isatou",[[25,"2024-03-05",""],[31,"2025-06-27","2027-06-27"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2024-12-19","2027-12-19"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-104","fatoumatta.danso","1104",5,"Passenger Service Agent","DANSO","Fatoumatta",[[25,"2024-02-26",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[28,"2024-12-19","2027-12-19"],[7,"2024-02-08","2027-02-08"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-105","lamino.gibba","1105",5,"Passenger Service Agent","GIBBA","Lamin O.",[[25,"2024-02-26",""],[31,"2026-01-06","2028-01-06"],[6,"2025-08-20","2027-08-20"],[4,"2024-06-10","2027-06-10"],[23,"2024-02-07","2027-02-07"],[28,"2025-09-29","2028-09-29"],[7,"2024-02-08","2027-02-08"],[12,"2025-07-17","2027-07-17"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-106","dembo.jatta","1106",5,"Passenger Service Agent","JATTA","Dembo",[[25,"2024-03-05",""],[31,"2025-06-25","2027-06-25"],[6,"2025-08-12","2027-08-12"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2025-09-29","2028-09-29"],[7,"2025-06-17","2028-06-17"],[12,"2025-07-17","2027-07-17"],[16,"2025-08-29","2027-08-29"]]],
        ["NIRO-107","ousainou.bouy","1107",5,"Baggage Service TL","BOUY","Ousainou",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2023-09-20","2026-09-20"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-108","ousainou.jobarteh","1108",5,"Baggage Service Agent","JOBARTEH","Ousainou",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[28,"2024-11-18","2027-11-18"],[7,"2024-02-08","2027-02-08"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-109","bubacarr.colley","1109",5,"Baggage Service Agent","COLLEY","Bubacarr",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2024-04-18","2026-04-18"],[4,"2024-02-05","2027-02-05"],[23,"2024-02-07","2027-02-07"],[28,"2024-02-10","2027-02-10"],[7,"2024-02-08","2027-02-08"],[12,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-110","famara.camara","1110",5,"Baggage Service Agent","CAMARA","Famara",[[25,"2024-02-25",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-01-31","2027-01-31"],[23,"2024-04-17","2027-04-17"],[28,"2024-06-04","2027-06-04"],[7,"2024-02-05","2027-02-05"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-111","ebrima.jallow","1111",5,"Baggage Service Agent","JALLOW","Ebrima",[[25,"2024-03-02",""],[31,"2025-06-27","2027-06-27"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[28,"2024-06-04","2027-06-04"],[7,"2023-09-17","2026-09-17"],[12,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-112","ansumana.jarra","1112",5,"Baggage Service Agent","JARRA","Ansumana",[[25,"2024-03-04",""],[31,"2025-06-24","2027-06-24"],[6,"2024-06-24","2026-06-24"],[4,"2024-02-06","2027-02-06"],[23,"2024-02-07","2027-02-07"],[28,"2025-09-29","2028-09-29"],[7,"2025-06-17","2028-06-17"],[12,"2025-07-17","2028-07-17"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-113","sulayman.badjie","1113",5,"Baggage Service Agent","BADJIE","Sulayman",[[25,"2024-02-26",""],[31,"2025-06-24","2027-06-24"],[6,"2025-08-20","2027-08-20"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[28,"2025-09-29","2028-09-29"],[7,"2024-04-22","2027-04-22"],[12,"2025-07-17","2027-07-17"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-114","lamin.jammeh","1114",0,"Security Supervisor","JAMMEH","Lamin",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-115","samba.bah","1115",0,"Security","BAH","Samba",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-116","amie.bojang","1116",0,"Security","BOJANG","Amie",[[25,"2024-02-28",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-117","filly.bojang","1117",0,"Security","BOJANG","Filly",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-118","ousman.jarju","1118",0,"Security","JARJU","Ousman",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-119","samba.ceesay","1119",0,"Security","CEESAY","SAMBA",[[25,"2024-03-05",""],[31,"2025-08-29","2027-08-29"],[6,"2024-04-18","2026-04-18"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[7,"2024-06-24","2027-06-24"],[10,"2024-06-26","2026-06-26"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-120","mustapha.njie","1120",0,"Security","NJIE","Mustapha",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-121","ismaila.sanyang","1121",0,"Security","SANYANG","Ismaila",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-122","foday.janko","1122",0,"Security","JANKO","Foday",[[25,"2024-03-05",""],[31,"2025-06-26","2027-06-26"],[6,"2024-06-24","2026-06-24"],[4,"2024-06-25","2027-06-25"],[23,"2024-06-26","2027-06-26"],[7,"2024-06-24","2027-06-24"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-123","karamo.jatta","1123",0,"Security","JATTA","Karamo",[[25,"2024-03-05",""],[31,"2025-06-26","2027-06-26"],[6,"2024-06-24","2026-06-24"],[4,"2024-06-25","2027-06-25"],[23,"2024-06-26","2027-06-26"],[7,"2024-06-24","2027-06-24"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-124","samba.jallow","1124",0,"Security","JALLOW","Samba",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[7,"2023-09-17","2026-09-17"],[10,"2025-07-14","2027-07-15"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-125","awa.jarju","1125",0,"Security","JARJU","Awa",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2024-06-24","2026-06-24"],[4,"2024-06-25","2027-06-25"],[23,"2024-06-12","2027-06-12"],[7,"2024-06-24","2027-06-24"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-30","2027-08-30"]]],
        ["NIRO-126","sanyang.sanna","1126",0,"Security","Sanna","Sanyang",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2024-06-24","2026-06-24"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-26","2026-09-26"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-30","2027-08-31"]]],
        ["NIRO-127","gomez.andrew","1127",0,"Security","Andrew","Gomez",[[25,"2024-02-28",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2023-09-15","2026-09-15"],[23,"2023-09-18","2026-09-18"],[7,"2023-09-16","2026-09-16"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-128","jarju.muhammedlamin","1128",0,"Security","Muhammed Lamin","Jarju",[[25,"2024-02-26",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-13","2027-08-13"],[4,"2024-04-17","2027-04-17"],[23,"2024-04-17","2027-04-17"],[7,"2024-04-26","2027-04-26"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-129","jallow.rugiatou","1129",0,"Security","Rugiatou","Jallow",[[25,"2024-02-26",""],[31,"2025-06-26","2027-06-26"],[6,"2024-10-23","2026-10-23"],[4,"2024-10-21","2027-10-21"],[23,"2024-10-24","2027-10-24"],[7,"2024-10-24","2027-10-24"],[10,"2025-07-14","2027-07-14"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-130","touay.sirreh","1130",0,"Security","SIrreh","Touay",[[25,"2024-02-26",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-14","2027-08-14"],[4,"2024-02-16","2027-02-16"],[23,"2024-02-07","2027-02-07"],[7,"2024-02-08","2027-02-08"],[10,"2025-07-15","2027-07-15"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-131","abdourahman.bah","1131",3,"Load Control Supervisor","BAH","Abdourahman",[[25,"2024-03-02",""],[31,"2025-08-29","2027-08-29"],[6,"2025-08-04","2027-08-04"],[1,"2023-09-22","2026-09-22"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2025-09-10","2027-09-10"],[33,"2023-09-26","2026-09-26"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2025-07-23","2027-07-23"]]],
        ["NIRO-132","maimuna.treira","1132",3,"Load Control Team Leader","TREIRA","Maimuna",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-04","2027-08-04"],[1,"2023-09-22","2026-09-22"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2025-09-10","2027-09-10"],[33,"2023-09-26","2026-09-26"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2025-07-23","2027-07-23"]]],
        ["NIRO-133","johnburang.jatta","1133",3,"Load Control Officer","JATTA","John Burang",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-04","2027-08-04"],[1,"2023-09-22","2026-09-22"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2025-09-10","2027-09-10"],[33,"2024-10-09","2027-10-09"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2025-07-23","2027-07-23"]]],
        ["NIRO-134","laminy.bittaye","1134",3,"Load Control Officer","Bittaye","Lamin Y.",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-04","2027-08-04"],[1,"2024-06-04","2027-06-04"],[7,"2023-12-29","2026-12-29"],[4,"2023-12-27","2026-12-27"],[27,"2025-09-10","2027-09-10"],[33,"2024-01-10","2027-01-10"],[23,"2023-12-28","2026-12-28"],[16,"2025-08-31","2027-08-31"],[13,"2024-06-26","2026-06-26"]]],
        ["NIRO-135","muhammed.conteh","1135",3,"Load Control Officer","CONTEH","Muhammed",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-04","2027-08-04"],[1,"2023-09-22","2026-09-22"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2025-09-10","2027-09-10"],[33,"2024-10-09","2027-10-09"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2024-11-15","2026-11-15"]]],
        ["NIRO-136","jarju.fatoum","1136",3,"Load Control Officer","FATOU M","Jarju",[[25,"2024-03-02",""],[31,"2025-06-26","2027-06-26"],[6,"2025-08-04","2027-08-04"],[1,"2024-06-04","2027-06-04"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2024-12-09","2026-12-09"],[33,"2024-12-13","2027-12-13"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2024-11-11","2026-11-11"]]],
        ["NIRO-137","lamin.ceesay","1137",3,"Load Control Officer","CEESAY","Lamin",[[25,"2024-03-04",""],[31,"2025-07-24","2027-07-24"],[6,"2025-08-20","2027-08-20"],[1,"2023-09-22","2026-09-22"],[7,"2023-09-17","2026-09-17"],[4,"2023-09-04","2026-09-04"],[27,"2025-08-04","2027-08-04"],[33,"2024-10-02","2027-10-02"],[23,"2023-09-09","2026-09-09"],[16,"2025-08-31","2027-08-31"],[13,"2025-10-01","2028-10-01"]]],
        ["NIRO-138","momodou.camara","1138",3,"Load Control Officer","CAMARA","MOMODOU",[[25,"2024-03-03",""],[31,"2025-07-24","2027-07-24"],[6,"2025-08-20","2027-08-20"],[1,"2024-01-12","2027-01-12"],[7,"2024-02-08","2027-02-08"],[4,"2024-01-03","2027-01-03"],[27,"2025-08-04","2027-08-04"],[33,"2025-10-08","2028-10-08"],[23,"2024-02-07","2027-02-07"],[16,"2025-08-31","2027-08-31"],[13,"2025-10-01","2028-10-01"]]],
        ["NIRO-140","sheikhtijan.sarr","1140",1,"GSE Maintenance Supervisor","SARR","Sheikh TIJAN",[[25,"2024-02-27",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2024-06-10","2027-06-10"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-141","workneh.beyene","1141",1,"Senior Technician","Beyene","Workneh",[[25,"2024-12-17",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2025-08-29","2028-08-29"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-142","abdoulie.jassey","1142",1,"Senior Technician","JASSEY","Abdoulie",[[25,"2024-02-27",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2023-09-04","2026-09-04"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-143","famara.kujabi","1143",1,"Senior Technician","KUJABI","Famara",[[25,"2024-02-27",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2023-09-04","2026-09-04"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-144","alieu.baldeh","1144",1,"Senior Technician","BALDEH","Alieu",[[25,"2024-02-27",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2024-06-10","2027-06-10"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-145","sarr.saidou","1145",1,"Senior Technician","Saidou","Sarr",[[25,"2024-04-27",""],[31,"2025-07-09","2027-07-09"],[6,"2025-08-30","2027-08-30"],[4,"2025-08-29","2028-08-29"],[23,"2025-08-25","2028-08-25"],[14,"2025-08-22","2027-08-22"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-146","abubaccary.njie","1146",7,"Quality Officer","NJIE","Abubaccary",[[25,"2024-03-02",""],[31,"2025-06-12","2027-06-12"],[6,"2025-08-12","2027-08-12"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[5,"2024-06-06","2027-06-06"],[9,"2025-07-17","2027-07-17"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-147","amadoum.jallow","1147",7,"Safety Officer","JALLOW","Amadou M.",[[25,"2024-02-25",""],[31,"2025-07-24","2027-07-24"],[6,"2025-08-20","2027-08-20"],[4,"2023-09-04","2026-09-04"],[23,"2023-09-09","2026-09-09"],[9,"2025-07-17","2027-07-17"],[16,"2025-08-31","2027-08-31"]]],
        ["NIRO-148","samba.malick","1148",2,"Security, Safety and Quality Manager","Malick","Samba",[[26,"2014-10-10",""],[24,"2024-08-21","2026-08-31"],[19,"2023-09-30","2025-09-29"],[18,"2025-04-07","2026-04-07"]]],
        ["NIRO-149","nkotanyi.francis","1149",2,"Passenger Service Manager","Francis","Nkotanyi",[[26,"2019-10-13",""],[23,"2025-03-27","2027-03-26"]]],
        ["NIRO-150","traore.elhadjimoussa","1150",2,"Ramp Services Manager","El Hadji Moussa","Traore",[[26,"2019-10-24",""],[30,"2025-06-26",""]]]
      ]
    };

    // 2. APPLICATION STATE & STORAGE KEYS
    const STORAGE_KEYS = {
      SESSION_AGENT_ID: 'niro_session_agent_id',
      CUSTOM_RECORDS: 'niro_custom_training_records_v1',
      ALERT_THRESHOLD: 'niro_alert_threshold_days',
      REF_DATE: 'niro_reference_date'
    };

    let state = {
      agents: [],
      currentAgentId: null,
      activeTab: 'dashboard',
      trainingFilter: 'all',
      trainingSearch: '',
      alertThreshold: 90,
      refDateStr: getTodayISO(),
      customRecords: {}, // Map of "NIRO-006_4" -> { period, expiry }
      renewContext: null,
      deferredInstallPrompt: null
    };

    // 3. UTILITY FUNCTIONS
    function getTodayISO() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    function parseDateUTC(isoStr) {
      if (!isoStr) return null;
      const [y, m, d] = isoStr.split('-').map(Number);
      return new Date(Date.UTC(y, m - 1, d));
    }

    function formatDateFR(isoStr) {
      if (!isoStr) return 'Sans expiration';
      const [y, m, d] = isoStr.split('-');
      return `${d}/${m}/${y}`;
    }

    function diffDays(dateA, dateB) {
      // Returns (dateA - dateB) in whole days
      const msPerDay = 1000 * 60 * 60 * 24;
      return Math.round((dateA.getTime() - dateB.getTime()) / msPerDay);
    }

    function getInitials(firstName, lastName) {
      const f = (firstName || '').trim()[0] || '';
      const l = (lastName || '').trim()[0] || '';
      return (f + l).toUpperCase() || 'AG';
    }

    // Decode compressed NIRO_DATA + apply localStorage overrides
    function hydrateAgentsData() {
      const savedCustom = localStorage.getItem(STORAGE_KEYS.CUSTOM_RECORDS);
      state.customRecords = savedCustom ? JSON.parse(savedCustom) : {};

      state.agents = NIRO_DATA.agents.map(raw => {
        const [id, username, pin, deptIdx, role, lastName, firstName, rawTrainings] = raw;
        const fullName = `${firstName} ${lastName}`.trim();
        const dept = NIRO_DATA.depts[deptIdx] || 'NON DÉFINI';

        const records = rawTrainings.map(([tIdx, period, expiry]) => {
          const overrideKey = `${id}_${tIdx}`;
          const custom = state.customRecords[overrideKey];
          return {
            tIdx,
            title: NIRO_DATA.trainings[tIdx] || `Formation #${tIdx}`,
            period: custom ? custom.period : period,
            expiry: custom ? custom.expiry : expiry,
            isUpdated: Boolean(custom)
          };
        });

        return {
          id,
          username,
          pin,
          deptIdx,
          dept,
          role,
          lastName,
          firstName,
          fullName,
          records
        };
      });
    }

    // Evaluate training status relative to state.refDateStr & state.alertThreshold
    function evaluateTraining(record) {
      const refDate = parseDateUTC(state.refDateStr);
      if (!record.expiry || record.expiry.trim() === '') {
        return {
          status: 'permanent',
          label: 'Permanent (À jour)',
          detail: 'Validité permanente (sans expiration)',
          days: null,
          badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
          borderAccent: 'border-l-slate-500',
          icon: 'fa-infinity text-slate-500'
        };
      }

      const expDate = parseDateUTC(record.expiry);
      const remaining = diffDays(expDate, refDate);

      if (remaining < 0) {
        const overdue = Math.abs(remaining);
        return {
          status: 'expired',
          label: 'Expirée',
          detail: `Expirée depuis ${overdue} jour${overdue > 1 ? 's' : ''}`,
          days: remaining,
          badgeBg: 'bg-red-100 text-red-700 border-red-200',
          borderAccent: 'border-l-red-500',
          icon: 'fa-circle-xmark text-red-600'
        };
      }

      if (remaining <= state.alertThreshold) {
        return {
          status: 'expiring',
          label: 'Arrive à expiration',
          detail: remaining === 0 ? "Expire aujourd'hui !" : `Expire dans ${remaining} jour${remaining > 1 ? 's' : ''}`,
          days: remaining,
          badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
          borderAccent: 'border-l-amber-500',
          icon: 'fa-triangle-exclamation text-amber-500'
        };
      }

      return {
        status: 'valid',
        label: 'À jour',
        detail: `Valide (${remaining} jours restants)`,
        days: remaining,
        badgeBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        borderAccent: 'border-l-emerald-500',
        icon: 'fa-circle-check text-emerald-600'
      };
    }

    function getAgentStats(agent) {
      let valid = 0, expiring = 0, expired = 0, permanent = 0;
      const evaluated = agent.records.map(r => {
        const evalRes = evaluateTraining(r);
        if (evalRes.status === 'valid') valid++;
        else if (evalRes.status === 'expiring') expiring++;
        else if (evalRes.status === 'expired') expired++;
        else if (evalRes.status === 'permanent') permanent++;
        return { ...r, ...evalRes };
      });

      // Sort priority: expired first (most overdue), then expiring (closest), then valid, then permanent
      const order = { expired: 0, expiring: 1, valid: 2, permanent: 3 };
      evaluated.sort((a, b) => {
        if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
        if (a.days !== null && b.days !== null) return a.days - b.days;
        return a.title.localeCompare(b.title);
      });

      const total = evaluated.length;
      const compliantCount = valid + permanent;
      const complianceRate = total > 0 ? Math.round((compliantCount / total) * 100) : 100;

      return {
        total,
        valid,
        expiring,
        expired,
        permanent,
        compliantCount,
        complianceRate,
        evaluated
      };
    }

    // 4. DYNAMIC PWA MANIFEST & SERVICE WORKER REGISTRATION
    function setupDynamicPWA() {
      const manifest = {
        name: "NIRO Training Tracker",
        short_name: "NIRO Tracker",
        description: "Suivi des formations et alertes d'expiration — NIRO Ground Services",
        start_url: ".",
        display: "standalone",
        background_color: "#0F172A",
        theme_color: "#0F172A",
        orientation: "portrait",
        icons: [
          {
            src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%230F172A'/%3E%3Cpath fill='%2338BDF8' d='M448 256c0-17.7-14.3-32-32-32H304L192 64h-48l56 160H112l-32-48H48l24 80-24 80h32l32-48h88l-56 160h48l112-160h112c17.7 0 32-14.3 32-32z'/%3E%3C/svg%3E",
            sizes: "512x512",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      };

      const blob = new Blob([JSON.stringify(manifest)], { type: 'application/json' });
      const manifestURL = URL.createObjectURL(blob);
      const link = document.createElement('link');
      link.rel = 'manifest';
      link.href = manifestURL;
      document.head.appendChild(link);

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        state.deferredInstallPrompt = e;
        const btn = document.getElementById('btn-native-install');
        if (btn) btn.classList.remove('hidden');
      });
    }

    function triggerPwaInstallPrompt() {
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        state.deferredInstallPrompt.userChoice.then(() => {
          state.deferredInstallPrompt = null;
          closePwaModal();
        });
      }
    }

    // 5. ANDROID HEADS-UP BANNER & WEB PUSH NOTIFICATIONS
    function showAndroidBanner(title, message, type = 'info') {
      const container = document.getElementById('android-toast-container');
      const banner = document.createElement('div');

      const themes = {
        danger: {
          bg: 'bg-slate-900/95 border-red-500/60',
          iconBg: 'bg-red-500 text-white',
          icon: 'fa-triangle-exclamation',
          tag: 'ALERTE EXPIRATION'
        },
        warning: {
          bg: 'bg-slate-900/95 border-amber-500/60',
          iconBg: 'bg-amber-500 text-slate-950',
          icon: 'fa-clock',
          tag: 'RAPPEL FORMATION'
        },
        success: {
          bg: 'bg-slate-900/95 border-emerald-500/60',
          iconBg: 'bg-emerald-500 text-white',
          icon: 'fa-circle-check',
          tag: 'MISE À JOUR'
        },
        info: {
          bg: 'bg-slate-900/95 border-sky-500/60',
          iconBg: 'bg-sky-500 text-white',
          icon: 'fa-bell',
          tag: 'NIRO TRACKER'
        }
      };

      const t = themes[type] || themes.info;

      banner.className = `pointer-events-auto ${t.bg} backdrop-blur-md text-white border rounded-2xl p-3 shadow-2xl flex items-start gap-3 android-banner-enter cursor-pointer`;
      banner.innerHTML = `
        <div class="w-9 h-9 rounded-xl ${t.iconBg} flex items-center justify-center shrink-0 mt-0.5 shadow">
          <i class="fa-solid ${t.icon} text-sm"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[9px] font-extrabold tracking-wider uppercase text-sky-300">${t.tag} • Maintenant</span>
            <i class="fa-solid fa-xmark text-slate-400 text-xs"></i>
          </div>
          <p class="text-xs font-bold text-white truncate mt-0.5">${title}</p>
          <p class="text-[11px] text-slate-300 leading-snug line-clamp-2 mt-0.5">${message}</p>
        </div>
      `;

      // Simulate subtle haptic vibration on supported Android devices
      if (navigator.vibrate) {
        try { navigator.vibrate([80, 40, 80]); } catch (e) {}
      }

      const dismiss = () => {
        banner.classList.remove('android-banner-enter');
        banner.classList.add('android-banner-exit');
        setTimeout(() => banner.remove(), 350);
      };

      banner.onclick = () => {
        dismiss();
        if (state.currentAgentId) switchTab('notifications');
      };

      container.appendChild(banner);
      setTimeout(dismiss, 5200);
    }

    function requestAndroidPushPermission() {
      if (!('Notification' in window)) {
        showAndroidBanner('Notifications intégrées actives', 'Les alertes visuelles Android sont actives dans votre session.', 'info');
        return;
      }

      Notification.requestPermission().then(permission => {
        updatePushPermissionUI();
        if (permission === 'granted') {
          showAndroidBanner('Notifications Push activées', 'Vous recevrez désormais les rappels système sur votre appareil Android.', 'success');
          sendNativeBrowserNotification();
        } else {
          showAndroidBanner('Permission bloquée par le navigateur', 'Les bannières intégrées NIRO restent actives dans l\'application.', 'warning');
        }
      });
    }

    function updatePushPermissionUI() {
      const statusEl = document.getElementById('push-permission-status');
      const btnEl = document.getElementById('btn-enable-push');
      if (!statusEl) return;

      if (!('Notification' in window)) {
        statusEl.textContent = 'Mode bannière intégrée Android actif';
        return;
      }

      if (Notification.permission === 'granted') {
        statusEl.innerHTML = '<span class="text-emerald-600 font-bold"><i class="fa-solid fa-check-circle"></i> Notifications système autorisées</span>';
        btnEl.innerHTML = '<i class="fa-solid fa-check"></i><span>Push Actif</span>';
        btnEl.classList.replace('bg-[#0284C7]', 'bg-emerald-600');
      } else if (Notification.permission === 'denied') {
        statusEl.innerHTML = '<span class="text-amber-600 font-semibold">Bloquées navigateur (Bannières internes actives)</span>';
      } else {
        statusEl.textContent = 'Statut : En attente d\'activation';
      }
    }

    function sendNativeBrowserNotification() {
      const agent = getCurrentAgent();
      if (!agent || !('Notification' in window) || Notification.permission !== 'granted') return;

      const stats = getAgentStats(agent);
      const urgentCount = stats.expired + stats.expiring;
      const bodyText = urgentCount > 0
        ? `${agent.fullName} : ${stats.expired} expirée(s) et ${stats.expiring} arrivant à expiration.`
        : `${agent.fullName} : Toutes vos formations (${stats.total}) sont à jour !`;

      try {
        new Notification('NIRO Training Tracker', {
          body: bodyText,
          tag: 'niro-training-alert'
        });
      } catch (e) {
        // Fallback silently in restricted iframe contexts
      }
    }

    function triggerPushNotificationDemo() {
      const agent = getCurrentAgent();
      if (!agent) return;
      const stats = getAgentStats(agent);

      if (stats.expired > 0) {
        const firstExp = stats.evaluated.find(r => r.status === 'expired');
        showAndroidBanner(
          `${agent.fullName} — ${stats.expired} formation(s) expirée(s)`,
          `Urgent : "${firstExp.title}" (${firstExp.detail}). Appuyez pour voir vos alertes.`,
          'danger'
        );
      } else if (stats.expiring > 0) {
        const firstSoon = stats.evaluated.find(r => r.status === 'expiring');
        showAndroidBanner(
          `${agent.fullName} — Renouvellement proche`,
          `"${firstSoon.title}" ${firstSoon.detail.toLowerCase()}.`,
          'warning'
        );
      } else {
        showAndroidBanner(
          `${agent.fullName} — 100% Conforme`,
          `Félicitations ! Vos ${stats.total} formations NIRO sont parfaitement à jour.`,
          'success'
        );
      }

      sendNativeBrowserNotification();
    }

    // 6. AUTHENTICATION FLOW
    function populateLoginSelect(filter = '') {
      const select = document.getElementById('login-agent-select');
      const q = filter.trim().toLowerCase();

      const filtered = state.agents.filter(a =>
        !q ||
        a.fullName.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.username.toLowerCase().includes(q) ||
        a.dept.toLowerCase().includes(q)
      );

      select.innerHTML = filtered.map(a =>
        `<option value="${a.id}">${a.id} • ${a.fullName} (${a.dept})</option>`
      ).join('');
    }

    function setupLoginHandlers() {
      const searchInput = document.getElementById('login-agent-search');
      const select = document.getElementById('login-agent-select');
      const userInput = document.getElementById('login-username');
      const pinInput = document.getElementById('login-pin');
      const errorBox = document.getElementById('login-error');

      searchInput.addEventListener('input', (e) => {
        populateLoginSelect(e.target.value);
      });

      select.addEventListener('change', (e) => {
        const agent = state.agents.find(a => a.id === e.target.value);
        if (agent) {
          userInput.value = agent.username;
          pinInput.value = agent.pin;
          errorBox.classList.add('hidden');
        }
      });

      document.getElementById('btn-login-submit').addEventListener('click', () => {
        const query = userInput.value.trim().toLowerCase();
        const pin = pinInput.value.trim();

        const agent = state.agents.find(a =>
          (a.username.toLowerCase() === query || a.id.toLowerCase() === query) &&
          a.pin === pin
        );

        if (!agent) {
          errorBox.classList.remove('hidden');
          document.getElementById('login-error-text').textContent =
            'Identifiant/Matricule ou code PIN invalide. Astuce : sélectionnez un agent dans la liste.';
          return;
        }

        errorBox.classList.add('hidden');
        loginAsAgent(agent.id, true);
      });

      document.getElementById('btn-demo-login').addEventListener('click', () => {
        loginAsAgent('NIRO-006', true);
      });
    }

    function loginAsAgent(agentId, showWelcomeNotification = false) {
      const agent = state.agents.find(a => a.id === agentId);
      if (!agent) return;

      state.currentAgentId = agent.id;
      localStorage.setItem(STORAGE_KEYS.SESSION_AGENT_ID, agent.id);

      document.getElementById('login-screen').classList.add('hidden');
      document.getElementById('main-app').classList.remove('hidden');

      renderCurrentAgent();
      switchTab('dashboard');

      if (showWelcomeNotification) {
        setTimeout(() => triggerPushNotificationDemo(), 450);
      }
    }

    function logoutAgent() {
      state.currentAgentId = null;
      localStorage.removeItem(STORAGE_KEYS.SESSION_AGENT_ID);
      document.getElementById('main-app').classList.add('hidden');
      document.getElementById('login-screen').classList.remove('hidden');
    }

    function getCurrentAgent() {
      return state.agents.find(a => a.id === state.currentAgentId) || null;
    }

    // 7. RENDERING ENGINE
    function renderCurrentAgent() {
      const agent = getCurrentAgent();
      if (!agent) return;

      const stats = getAgentStats(agent);

      // Update Header
      document.getElementById('header-avatar').textContent = getInitials(agent.firstName, agent.lastName);
      document.getElementById('header-agent-name').textContent = agent.fullName;
      document.getElementById('header-agent-id').textContent = agent.id;
      document.getElementById('header-agent-role').textContent = `${agent.role} • ${agent.dept}`;
      document.getElementById('display-ref-date').textContent = formatDateFR(state.refDateStr);
      document.getElementById('display-threshold').textContent = `${state.alertThreshold}j`;
      document.getElementById('kpi-expiring-sub').innerHTML = `&le; ${state.alertThreshold} jours restants`;

      // Update Notification Badge on Bottom Nav
      const navBadge = document.getElementById('nav-notif-badge');
      const alertCount = stats.expired + stats.expiring;
      if (alertCount > 0) {
        navBadge.textContent = alertCount;
        navBadge.classList.remove('hidden');
      } else {
        navBadge.classList.add('hidden');
      }

      renderDashboard(agent, stats);
      renderTrainingsList(agent, stats);
      renderNotificationsFeed(agent, stats);
      renderAdminDirectory();
    }

    function renderDashboard(agent, stats) {
      // Compliance Card
      const compBadge = document.getElementById('compliance-badge');
      compBadge.textContent = `${stats.complianceRate}%`;
      if (stats.complianceRate === 100) {
        compBadge.className = 'px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-700';
      } else if (stats.expired > 0) {
        compBadge.className = 'px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-700';
      } else {
        compBadge.className = 'px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800';
      }

      const total = Math.max(stats.total, 1);
      const validPct = ((stats.valid + stats.permanent) / total) * 100;
      const expiringPct = (stats.expiring / total) * 100;
      const expiredPct = (stats.expired / total) * 100;

      document.getElementById('bar-valid').style.width = `${validPct}%`;
      document.getElementById('bar-expiring').style.width = `${expiringPct}%`;
      document.getElementById('bar-expired').style.width = `${expiredPct}%`;

      document.getElementById('compliance-summary-text').textContent =
        `${stats.compliantCount} conforme(s) sur ${stats.total}`;
      document.getElementById('total-trainings-count').textContent = `${stats.total} formations`;

      // KPIs
      document.getElementById('kpi-valid').textContent = stats.valid;
      document.getElementById('kpi-expiring').textContent = stats.expiring;
      document.getElementById('kpi-expired').textContent = stats.expired;
      document.getElementById('kpi-permanent').textContent = stats.permanent;

      // Urgent Banner
      const urgentCard = document.getElementById('dashboard-urgent-card');
      if (stats.expired > 0) {
        urgentCard.classList.remove('hidden');
        urgentCard.className = 'rounded-2xl p-3.5 border border-red-200 bg-red-50 text-red-900 flex items-center justify-between gap-3';
        urgentCard.innerHTML = `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <i class="fa-solid fa-shield-halved text-base"></i>
            </div>
            <div>
              <p class="text-xs font-extrabold text-red-800">Action requise : ${stats.expired} formation(s) expirée(s)</p>
              <p class="text-[11px] text-red-700 mt-0.5">Veuillez planifier le recyclage auprès du département Qualité/Formation.</p>
            </div>
          </div>
          <button onclick="navigateToTrainings('expired')" class="bg-red-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shrink-0">Voir</button>
        `;
      } else if (stats.expiring > 0) {
        urgentCard.classList.remove('hidden');
        urgentCard.className = 'rounded-2xl p-3.5 border border-amber-200 bg-amber-50 text-amber-900 flex items-center justify-between gap-3';
        urgentCard.innerHTML = `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <i class="fa-solid fa-clock text-base"></i>
            </div>
            <div>
              <p class="text-xs font-extrabold text-amber-900">${stats.expiring} formation(s) expire(nt) sous ${state.alertThreshold} jours</p>
              <p class="text-[11px] text-amber-800 mt-0.5">Anticipez le renouvellement avant la date limite.</p>
            </div>
          </div>
          <button onclick="navigateToTrainings('expiring')" class="bg-amber-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shrink-0">Voir</button>
        `;
      } else {
        urgentCard.classList.add('hidden');
      }

      // Priority List (up to 4 items)
      const priorityContainer = document.getElementById('dashboard-priority-list');
      const priorities = stats.evaluated.filter(r => r.status === 'expired' || r.status === 'expiring').slice(0, 4);

      if (priorities.length === 0) {
        priorityContainer.innerHTML = `
          <div class="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 text-center">
            <i class="fa-solid fa-award text-2xl text-emerald-500 mb-1"></i>
            <p class="text-xs font-bold text-emerald-900">Aucune alerte urgente</p>
            <p class="text-[11px] text-emerald-700">Toutes les habilitations de ${agent.firstName} sont en règle.</p>
          </div>
        `;
      } else {
        priorityContainer.innerHTML = priorities.map(item => `
          <div class="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-900 truncate">${item.title}</p>
              <p class="text-[11px] font-semibold ${item.status === 'expired' ? 'text-red-600' : 'text-amber-600'} mt-0.5">
                <i class="fa-solid ${item.icon} mr-1"></i>${item.detail} (${formatDateFR(item.expiry)})
              </p>
            </div>
            <button onclick="openRenewModal(${item.tIdx})" class="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-sky-400 text-[11px] font-bold text-slate-700 shrink-0 shadow-2xs">
              Renouveler
            </button>
          </div>
        `).join('');
      }
    }

    function renderTrainingsList(agent, stats) {
      // Update filter pill counts
      document.querySelector('.count-all').textContent = stats.total;
      document.querySelector('.count-expired').textContent = stats.expired;
      document.querySelector('.count-expiring').textContent = stats.expiring;
      document.querySelector('.count-valid').textContent = stats.valid;
      document.querySelector('.count-permanent').textContent = stats.permanent;

      const q = state.trainingSearch.trim().toLowerCase();
      const filtered = stats.evaluated.filter(item => {
        const matchFilter = state.trainingFilter === 'all' || item.status === state.trainingFilter;
        const matchSearch = !q || item.title.toLowerCase().includes(q);
        return matchFilter && matchSearch;
      });

      const container = document.getElementById('trainings-list-container');
      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="bg-white rounded-3xl p-8 text-center border border-slate-200/80">
            <i class="fa-solid fa-folder-open text-3xl text-slate-300 mb-2"></i>
            <p class="text-xs font-bold text-slate-600">Aucune formation dans cette catégorie</p>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200/80 border-l-4 ${item.borderAccent} space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-xs font-extrabold text-slate-900 leading-snug">${item.title}</h4>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${item.badgeBg} shrink-0">
              ${item.label}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 bg-slate-50 rounded-xl p-2 text-[11px]">
            <div>
              <span class="text-slate-400 block text-[10px]">Obtention (Period)</span>
              <span class="font-bold text-slate-700">${formatDateFR(item.period)}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">Expiration (Expiry)</span>
              <span class="font-bold ${item.status === 'expired' ? 'text-red-600' : item.status === 'expiring' ? 'text-amber-600' : 'text-slate-700'}">
                ${formatDateFR(item.expiry)}
              </span>
            </div>
          </div>

          <div class="flex items-center justify-between pt-0.5">
            <span class="text-[11px] font-semibold text-slate-600 flex items-center gap-1.5">
              <i class="fa-solid ${item.icon}"></i>
              <span>${item.detail}</span>
              ${item.isUpdated ? '<span class="bg-sky-100 text-sky-700 text-[9px] font-bold px-1.5 py-0.2 rounded">Modifié</span>' : ''}
            </span>
            <button onclick="openRenewModal(${item.tIdx})" class="text-[11px] font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-sky-50 transition">
              <i class="fa-solid fa-pen-to-square"></i>
              <span>Mettre à jour</span>
            </button>
          </div>
        </div>
      `).join('');
    }

    function renderNotificationsFeed(agent, stats) {
      const alerts = stats.evaluated.filter(r => r.status === 'expired' || r.status === 'expiring');
      document.getElementById('notif-feed-count').textContent = `${alerts.length} alerte(s)`;

      const container = document.getElementById('notifications-feed-list');
      if (alerts.length === 0) {
        container.innerHTML = `
          <div class="bg-white rounded-3xl p-6 text-center border border-slate-200/80 space-y-2">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <i class="fa-solid fa-bell-slash text-xl"></i>
            </div>
            <h4 class="text-sm font-extrabold text-slate-900">Boîte d'alertes vide</h4>
            <p class="text-xs text-slate-500">Aucune formation de <strong>${agent.fullName}</strong> n'est expirée ou proche de l'expiration (seuil : ${state.alertThreshold} jours).</p>
          </div>
        `;
        return;
      }

      container.innerHTML = alerts.map(item => {
        const isExpired = item.status === 'expired';
        return `
          <div class="bg-white rounded-2xl p-3.5 shadow-sm border ${isExpired ? 'border-red-200' : 'border-amber-200'} flex items-start gap-3">
            <div class="w-10 h-10 rounded-2xl ${isExpired ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'} flex items-center justify-center shrink-0 mt-0.5">
              <i class="fa-solid ${isExpired ? 'fa-circle-exclamation' : 'fa-hourglass-half'} text-base"></i>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-extrabold uppercase tracking-wider ${isExpired ? 'text-red-600' : 'text-amber-600'}">
                  ${isExpired ? 'CERTIFICAT EXPIRÉ' : 'EXPIRATION IMMINENTE'}
                </span>
                <span class="text-[10px] text-slate-400 font-mono">${formatDateFR(item.expiry)}</span>
              </div>
              <p class="text-xs font-extrabold text-slate-900 mt-0.5 leading-snug">${item.title}</p>
              <p class="text-[11px] text-slate-600 mt-1">
                Bonjour <strong>${agent.firstName}</strong>, cette habilitation est <strong>${item.detail.toLowerCase()}</strong>.
              </p>
              <div class="mt-2.5 flex items-center gap-2">
                <button onclick="openRenewModal(${item.tIdx})" class="px-3 py-1.5 rounded-xl ${isExpired ? 'bg-red-600 text-white' : 'bg-amber-500 text-slate-950'} text-[11px] font-bold shadow-2xs active:scale-95 transition">
                  Enregistrer renouvellement
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderAdminDirectory() {
      const searchQ = (document.getElementById('admin-agent-search').value || '').trim().toLowerCase();
      const deptFilter = document.getElementById('admin-dept-filter').value;
      const statusFilter = document.getElementById('admin-status-filter').value;

      let agentsWithExpired = 0;
      let agentsWithExpiring = 0;

      const enriched = state.agents.map(a => {
        const s = getAgentStats(a);
        if (s.expired > 0) agentsWithExpired++;
        if (s.expiring > 0) agentsWithExpiring++;
        return { agent: a, stats: s };
      });

      document.getElementById('global-stat-agents').textContent = state.agents.length;
      document.getElementById('global-stat-expired').textContent = agentsWithExpired;
      document.getElementById('global-stat-expiring').textContent = agentsWithExpiring;

      const filtered = enriched.filter(({ agent, stats }) => {
        const matchSearch = !searchQ ||
          agent.fullName.toLowerCase().includes(searchQ) ||
          agent.id.toLowerCase().includes(searchQ) ||
          agent.role.toLowerCase().includes(searchQ);
        const matchDept = deptFilter === 'ALL' || agent.dept === deptFilter;
        let matchStatus = true;
        if (statusFilter === 'EXPIRED') matchStatus = stats.expired > 0;
        else if (statusFilter === 'EXPIRING') matchStatus = stats.expiring > 0;
        else if (statusFilter === 'COMPLIANT') matchStatus = stats.expired === 0 && stats.expiring === 0;

        return matchSearch && matchDept && matchStatus;
      });

      document.getElementById('admin-list-count').textContent = `${filtered.length} agent(s) affiché(s)`;

      const listEl = document.getElementById('admin-agents-list');
      listEl.innerHTML = filtered.map(({ agent, stats }) => {
        const isCurrent = agent.id === state.currentAgentId;
        return `
          <div class="bg-white rounded-2xl p-3 shadow-sm border ${isCurrent ? 'border-sky-500 ring-1 ring-sky-500' : 'border-slate-200/80'} flex items-center justify-between gap-2.5">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-xl ${isCurrent ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'} font-extrabold text-xs flex items-center justify-center shrink-0">
                ${getInitials(agent.firstName, agent.lastName)}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <p class="text-xs font-extrabold text-slate-900 truncate">${agent.fullName}</p>
                  <span class="text-[9px] font-mono text-slate-400">${agent.id}</span>
                </div>
                <p class="text-[10px] text-slate-500 truncate">${agent.role} • ${agent.dept}</p>
                <div class="flex items-center gap-1.5 mt-1">
                  <span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700">${stats.valid + stats.permanent} OK</span>
                  ${stats.expiring > 0 ? `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-50 text-amber-700">${stats.expiring} Bientôt</span>` : ''}
                  ${stats.expired > 0 ? `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-red-50 text-red-700">${stats.expired} Expirée</span>` : ''}
                </div>
              </div>
            </div>

            <button onclick="switchAgentAccount('${agent.id}')" class="px-2.5 py-2 rounded-xl ${isCurrent ? 'bg-sky-50 text-sky-700 font-extrabold' : 'bg-[#0F172A] text-white font-bold'} text-[11px] shrink-0 active:scale-95 transition">
              ${isCurrent ? 'Actif' : 'Ouvrir'}
            </button>
          </div>
        `;
      }).join('');
    }

    function switchAgentAccount(agentId) {
      loginAsAgent(agentId, true);
    }

    // 8. NAVIGATION & TABS
    function switchTab(tabName) {
      state.activeTab = tabName;

      ['dashboard', 'trainings', 'notifications', 'admin'].forEach(t => {
        const view = document.getElementById(`view-${t}`);
        if (t === tabName) view.classList.remove('hidden');
        else view.classList.add('hidden');
      });

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const isTarget = btn.dataset.tab === tabName;
        const pill = btn.querySelector('.nav-pill');
        const label = btn.querySelector('span:last-child');
        if (isTarget) {
          btn.classList.remove('text-slate-500');
          btn.classList.add('text-[#1E3A8A]');
          pill.classList.add('bg-blue-100');
          label.classList.replace('font-semibold', 'font-bold');
        } else {
          btn.classList.add('text-slate-500');
          btn.classList.remove('text-[#1E3A8A]');
          pill.classList.remove('bg-blue-100');
          label.classList.replace('font-bold', 'font-semibold');
        }
      });

      document.getElementById('tab-content').scrollTop = 0;
    }

    function navigateToTrainings(filterKey) {
      state.trainingFilter = filterKey;
      updateFilterPillsUI();
      switchTab('trainings');
      renderCurrentAgent();
    }

    function updateFilterPillsUI() {
      document.querySelectorAll('.filter-pill').forEach(pill => {
        const isSelected = pill.dataset.filter === state.trainingFilter;
        if (isSelected) {
          pill.className = 'filter-pill active px-3 py-1.5 rounded-full text-xs font-bold bg-[#0F172A] text-white shrink-0 transition';
        } else {
          const colorMap = {
            all: 'bg-white text-slate-700 border border-slate-200',
            expired: 'bg-white text-red-600 border border-red-200',
            expiring: 'bg-white text-amber-600 border border-amber-200',
            valid: 'bg-white text-emerald-600 border border-emerald-200',
            permanent: 'bg-white text-slate-600 border border-slate-200'
          };
          pill.className = `filter-pill px-3 py-1.5 rounded-full text-xs font-semibold ${colorMap[pill.dataset.filter]} shrink-0 transition`;
        }
      });
    }

    // 9. RENEWAL / TRAINING UPDATE MODAL
    function openRenewModal(tIdx) {
      const agent = getCurrentAgent();
      if (!agent) return;
      const record = agent.records.find(r => r.tIdx === tIdx);
      if (!record) return;

      state.renewContext = { agentId: agent.id, tIdx };

      document.getElementById('renew-modal-title').textContent = record.title;
      document.getElementById('renew-modal-agent').textContent = `${agent.fullName} (${agent.id})`;
      document.getElementById('renew-modal-old-expiry').textContent = formatDateFR(record.expiry);

      document.getElementById('renew-period-input').value = state.refDateStr;
      // Default +2 years from reference date if previously had expiry
      if (record.expiry) {
        const [y, m, d] = state.refDateStr.split('-').map(Number);
        document.getElementById('renew-expiry-input').value = `${y + 2}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      } else {
        document.getElementById('renew-expiry-input').value = '';
      }

      document.getElementById('renew-modal').classList.remove('hidden');
    }

    function closeRenewModal() {
      document.getElementById('renew-modal').classList.add('hidden');
      state.renewContext = null;
    }

    function autoFillExpiryYears(years) {
      const periodVal = document.getElementById('renew-period-input').value || state.refDateStr;
      const [y, m, d] = periodVal.split('-').map(Number);
      document.getElementById('renew-expiry-input').value =
        `${y + years}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }

    function saveTrainingRenewal() {
      if (!state.renewContext) return;
      const { agentId, tIdx } = state.renewContext;
      const newPeriod = document.getElementById('renew-period-input').value;
      const newExpiry = document.getElementById('renew-expiry-input').value;

      if (!newPeriod) {
        showAndroidBanner('Date requise', 'Veuillez saisir la nouvelle date d\'obtention.', 'warning');
        return;
      }

      const key = `${agentId}_${tIdx}`;
      state.customRecords[key] = { period: newPeriod, expiry: newExpiry };
      localStorage.setItem(STORAGE_KEYS.CUSTOM_RECORDS, JSON.stringify(state.customRecords));

      hydrateAgentsData();
      closeRenewModal();
      renderCurrentAgent();

      const trainingName = NIRO_DATA.trainings[tIdx];
      showAndroidBanner(
        'Formation mise à jour',
        `"${trainingName}" renouvelée avec succès jusqu'au ${formatDateFR(newExpiry)}.`,
        'success'
      );
    }

    // 10. SETTINGS, THRESHOLD & CSV EXPORT
    function setAlertThreshold(days) {
      state.alertThreshold = days;
      localStorage.setItem(STORAGE_KEYS.ALERT_THRESHOLD, String(days));

      document.querySelectorAll('.threshold-btn').forEach(btn => {
        const isTarget = Number(btn.dataset.days) === days;
        btn.className = isTarget
          ? 'threshold-btn py-2 rounded-xl text-xs font-bold border border-sky-600 bg-sky-600 text-white transition'
          : 'threshold-btn py-2 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 transition';
      });

      renderCurrentAgent();
      showAndroidBanner('Seuil d\'alerte modifié', `Les alertes préventives s'affichent désormais à ${days} jours.`, 'info');
    }

    function openSettingsModal() {
      document.getElementById('settings-ref-date').value = state.refDateStr;
      document.getElementById('settings-modal').classList.remove('hidden');
    }

    function closeSettingsModal() {
      document.getElementById('settings-modal').classList.add('hidden');
    }

    function setRefDatePreset(preset) {
      const input = document.getElementById('settings-ref-date');
      input.value = preset === 'today' ? getTodayISO() : preset;
    }

    function applyRefDateSettings() {
      const val = document.getElementById('settings-ref-date').value;
      if (val) {
        state.refDateStr = val;
        localStorage.setItem(STORAGE_KEYS.REF_DATE, val);
        renderCurrentAgent();
        showAndroidBanner('Date de référence actualisée', `Calcul effectué au ${formatDateFR(val)}.`, 'info');
      }
      closeSettingsModal();
    }

    function resetAllCustomizations() {
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_RECORDS);
      state.customRecords = {};
      hydrateAgentsData();
      renderCurrentAgent();
      showAndroidBanner('Données réinitialisées', 'La matrice originale NIRO 2025-2026 a été restaurée.', 'info');
    }

    function exportComplianceCSV() {
      const rows = [
        ['Matricule', 'Nom Complet', 'Departement', 'Poste', 'Formation', 'Date Obtention', 'Date Expiration', 'Statut', 'Detail']
      ];

      state.agents.forEach(agent => {
        const stats = getAgentStats(agent);
        stats.evaluated.forEach(r => {
          rows.push([
            agent.id,
            `"${agent.fullName}"`,
            `"${agent.dept}"`,
            `"${agent.role}"`,
            `"${r.title}"`,
            r.period || '',
            r.expiry || 'Permanent',
            `"${r.label}"`,
            `"${r.detail}"`
          ]);
        });
      });

      const csvContent = '\uFEFF' + rows.map(e => e.join(';')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `NIRO_Rapport_Conformite_${state.refDateStr}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showAndroidBanner('Export CSV généré', `Rapport complet des 149 agents téléchargé.`, 'success');
    }

    function openPwaModal() {
      document.getElementById('pwa-modal').classList.remove('hidden');
    }

    function closePwaModal() {
      document.getElementById('pwa-modal').classList.add('hidden');
    }

    // 11. LIVE CLOCK & INITIALIZATION
    function updateStatusClock() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      document.getElementById('status-clock').textContent = `${hh}:${mm}`;
    }

    window.addEventListener('DOMContentLoaded', () => {
      updateStatusClock();
      setInterval(updateStatusClock, 15000);

      // Load saved preferences
      const savedThreshold = localStorage.getItem(STORAGE_KEYS.ALERT_THRESHOLD);
      if (savedThreshold) state.alertThreshold = Number(savedThreshold);

      const savedRefDate = localStorage.getItem(STORAGE_KEYS.REF_DATE);
      if (savedRefDate) state.refDateStr = savedRefDate;

      hydrateAgentsData();
      setupDynamicPWA();
      populateLoginSelect();
      setupLoginHandlers();
      updatePushPermissionUI();

      // Populate Department dropdown in Admin tab
      const deptSelect = document.getElementById('admin-dept-filter');
      NIRO_DATA.depts.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d;
        opt.textContent = d;
        deptSelect.appendChild(opt);
      });

      // Bind Training search & filter pills
      document.getElementById('training-search-input').addEventListener('input', (e) => {
        state.trainingSearch = e.target.value;
        renderCurrentAgent();
      });

      document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          state.trainingFilter = pill.dataset.filter;
          updateFilterPillsUI();
          renderCurrentAgent();
        });
      });

      // Bind Admin directory filters
      document.getElementById('admin-agent-search').addEventListener('input', renderAdminDirectory);
      document.getElementById('admin-dept-filter').addEventListener('change', renderAdminDirectory);
      document.getElementById('admin-status-filter').addEventListener('change', renderAdminDirectory);

      // Sync threshold button styles
      document.querySelectorAll('.threshold-btn').forEach(btn => {
        const isTarget = Number(btn.dataset.days) === state.alertThreshold;
        btn.className = isTarget
          ? 'threshold-btn py-2 rounded-xl text-xs font-bold border border-sky-600 bg-sky-600 text-white transition'
          : 'threshold-btn py-2 rounded-xl text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 transition';
      });

      // Restore active agent session if present
      const savedAgentId = localStorage.getItem(STORAGE_KEYS.SESSION_AGENT_ID);
      if (savedAgentId && state.agents.some(a => a.id === savedAgentId)) {
        loginAsAgent(savedAgentId, false);
      } else {
        // Pre-select NIRO-006 in login list for convenience
        const selectEl = document.getElementById('login-agent-select');
        if (selectEl) {
          selectEl.value = 'NIRO-006';
          document.getElementById('login-username').value = 'ismaila.jatta';
          document.getElementById('login-pin').value = '1006';
        }
      }
    });
  </script>
</body>
</html>
