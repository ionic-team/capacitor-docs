---
title: Building a Capacitor Plugin
description: Building a Capacitor Plugin
contributors:
  - eri<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0f766e" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="داندي ERP" />
  <title>مُدقّق — مصنع داندي للمناديل الورقية</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --primary: #0f766e;
      --primary-dark: #115e59;
      --primary-light: #ccfbf1;
      --accent: #d97706;
      --accent-light: #fef3c7;
      --danger: #dc2626;
      --danger-light: #fee2e2;
      --success: #16a34a;
      --success-light: #dcfce7;
      --bg: #f1f5f9;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
    }
    * {
      box-sizing: border-box;
      font-family: 'Cairo', sans-serif;
      -webkit-tap-highlight-color: transparent;
    }
    body {
      margin: 0;
      background: #e2e8f0;
      color: var(--text);
      display: flex;
      justify-content: center;
      min-height: 100vh;
    }
    .phone-shell {
      width: 100%;
      max-width: 440px;
      min-height: 100vh;
      background: var(--bg);
      display: flex;
      flex-direction: column;
      position: relative;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.18);
    }
    .topbar {
      background: linear-gradient(135deg, var(--primary-dark), var(--primary));
      color: #fff;
      padding: 14px 16px;
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .topbar-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-title {
      font-size: 17px;
      font-weight: 800;
      margin: 0;
    }
    .brand-sub {
      font-size: 11px;
      opacity: 0.9;
    }
    .role-pill {
      background: rgba(255, 255, 255, 0.18);
      border: 1px solid rgba(255, 255, 255, 0.35);
      color: #fff;
      padding: 5px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .content {
      flex: 1;
      padding: 14px 14px 86px;
      overflow-y: auto;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 12px;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
    }
    .card-title {
      font-size: 14px;
      font-weight: 800;
      margin: 0 0 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 12px;
    }
    .stat-box {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px;
    }
    .stat-label {
      font-size: 11px;
      color: var(--muted);
      font-weight: 700;
    }
    .stat-value {
      font-size: 17px;
      font-weight: 800;
      margin-top: 4px;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }
    .btn {
      border: none;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.1s ease, opacity 0.15s ease;
    }
    .btn:active {
      transform: scale(0.98);
    }
    .btn-primary {
      background: var(--primary);
      color: #fff;
    }
    .btn-accent {
      background: var(--accent);
      color: #fff;
    }
    .btn-outline {
      background: #fff;
      color: var(--text);
      border: 1px solid var(--border);
    }
    .btn-danger-soft {
      background: var(--danger-light);
      color: var(--danger);
    }
    .btn-success-soft {
      background: var(--success-light);
      color: var(--success);
    }
    .btn-sm {
      padding: 6px 10px;
      font-size: 11px;
      border-radius: 8px;
    }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
    }
    .badge-danger {
      background: var(--danger-light);
      color: var(--danger);
    }
    .badge-success {
      background: var(--success-light);
      color: var(--success);
    }
    .badge-warn {
      background: var(--accent-light);
      color: var(--accent);
    }
    .badge-info {
      background: var(--primary-light);
      color: var(--primary-dark);
    }
    .list-item {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px;
      margin-bottom: 8px;
      background: #fff;
    }
    .row-between {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .muted {
      color: var(--muted);
      font-size: 12px;
    }
    .tabs-bar {
      display: flex;
      gap: 6px;
      margin-bottom: 12px;
      overflow-x: auto;
      padding-bottom: 2px;
    }
    .tab-pill {
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: #fff;
      color: var(--muted);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .tab-pill.active {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }
    .field {
      margin-bottom: 10px;
    }
    .field label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      padding: 9px 11px;
      border: 1px solid var(--border);
      border-radius: 10px;
      font-size: 13px;
      background: #fff;
      color: var(--text);
    }
    .bottom-nav {
      position: fixed;
      bottom: 0;
      width: 100%;
      max-width: 440px;
      background: #fff;
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      padding: 6px 4px;
      z-index: 25;
    }
    .nav-btn {
      background: none;
      border: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      color: var(--muted);
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
      padding: 4px 2px;
    }
    .nav-btn.active {
      color: var(--primary);
    }
    .nav-icon {
      font-size: 17px;
      line-height: 1;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 14px;
      z-index: 40;
    }
    .modal-backdrop.open {
      display: flex;
    }
    .modal-card {
      background: #fff;
      border-radius: 16px;
      width: 100%;
      max-width: 410px;
      max-height: 88vh;
      overflow-y: auto;
      padding: 16px;
    }
    .toast {
      position: fixed;
      top: 72px;
      left: 50%;
      transform: translateX(-50%);
      background: #0f172a;
      color: #fff;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      z-index: 50;
      display: none;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }
    .toast.show {
      display: block;
    }
    .alert-box {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 12px;
      margin-bottom: 8px;
      border: 1px solid transparent;
    }
    .alert-warn {
      background: var(--accent-light);
      border-color: #fcd34d;
      color: #78350f;
    }
    .alert-danger {
      background: var(--danger-light);
      border-color: #fca5a5;
      color: #7f1d1d;
    }
    .alert-info {
      background: var(--primary-light);
      border-color: #5eead4;
      color: #134e4a;
    }
  </style>
</head>
<body>
  <div class="phone-shell">
    <header class="topbar">
      <div class="topbar-row">
        <div>
          <h1 class="brand-title">🧻 مُدقّق — مصنع داندي</h1>
          <div class="brand-sub" id="headerSub">مناديل ورقية • خامات ومُنتج تام وحسابات</div>
        </div>
        <button class="role-pill" onclick="toggleRole()" id="roleBtn">👑 مدير عام ⇄</button>
      </div>
    </header>

    <div class="toast" id="toast"></div>
    <main class="content" id="appContent"></main>

    <nav class="bottom-nav">
      <button class="nav-btn active" data-nav="dashboard" onclick="setTab('dashboard')">
        <span class="nav-icon">🏠</span><span>الرئيسية</span>
      </button>
      <button class="nav-btn" data-nav="clients" onclick="setTab('clients')">
        <span class="nav-icon">👥</span><span>العملاء</span>
      </button>
      <button class="nav-btn" data-nav="vendors" onclick="setTab('vendors')">
        <span class="nav-icon">🚚</span><span>الموردين</span>
      </button>
      <button class="nav-btn" data-nav="warehouse" onclick="setTab('warehouse')">
        <span class="nav-icon">🏭</span><span>المخازن</span>
      </button>
      <button class="nav-btn" data-nav="admin" onclick="setTab('admin')">
        <span class="nav-icon">⚙️</span><span>الإدارة</span>
      </button>
    </nav>
  </div>

  <div class="modal-backdrop" id="modalBackdrop" onclick="closeModalOnBackdrop(event)">
    <div class="modal-card" id="modalCard"></div>
  </div>

  <script>
    const STORAGE_KEY = 'dandy_modaqeq_v2';
    const LEGACY_KEY = 'dandy_modaqeq_v1';

    const defaultState = {
      role: 'admin',
      currency: 'ج.م',
      activeTab: 'dashboard',
      warehouseSubTab: 'raw',
      clientSubTab: 'invoices',
      vendorSubTab: 'bills',
      selectedClientId: 'c1',
      selectedVendorId: 'v1',
      clients: [
        {
          id: 'c1',
          name: 'شركة النور للتوزيع والجملة',
          phone: '01012345678',
          type: 'جملة',
          creditLimit: 60000,
          balance: 24500,
          prices: {
            'سحب داندي 550 منديل (20 علبة)': 340,
            'مناديل مطبخ جامبو (6 رول)': 290
          },
          invoices: [
            {
              id: 'INV-1041',
              date: '2026-12-03',
              type: 'بيع',
              item: 'سحب داندي 550 منديل (20 علبة)',
              qty: 50,
              unitPrice: 340,
              total: 17000,
              paid: 5000,
              status: 'جزئي',
              dispute: null
            },
            {
              id: 'INV-1048',
              date: '2026-12-06',
              type: 'بيع',
              item: 'مناديل مطبخ جامبو (6 رول)',
              qty: 50,
              unitPrice: 290,
              total: 14500,
              paid: 2000,
              status: 'جزئي',
              dispute: {
                reason: 'مراجعة فرق سعر 5 جنيه في الكرتونة عن الاتفاق السابق',
                open: true
              }
            }
          ],
          ledger: [
            { date: '2026-12-03', desc: 'فاتورة بيع #INV-1041 (50 كرتونة سحب 550)', debit: 17000, credit: 0, running: 17000 },
            { date: '2026-12-04', desc: 'تحصيل نقدي على الفاتورة #INV-1041', debit: 0, credit: 5000, running: 12000 },
            { date: '2026-12-06', desc: 'فاتورة بيع #INV-1048 (50 كرتونة مطبخ جامبو)', debit: 14500, credit: 0, running: 26500 },
            { date: '2026-12-07', desc: 'دفعة تحت الحساب', debit: 0, credit: 2000, running: 24500 }
          ]
        },
        {
          id: 'c2',
          name: 'أسواق البركة هايبر ماركت',
          phone: '01198765432',
          type: 'هايبر / سلاسل',
          creditLimit: 40000,
          balance: 11200,
          prices: {
            'تواليت داندي 6 بكرات (12 كيس)': 380
          },
          invoices: [
            {
              id: 'INV-1052',
              date: '2026-12-05',
              type: 'بيع',
              item: 'تواليت داندي 6 بكرات (12 كيس)',
              qty: 40,
              unitPrice: 380,
              total: 15200,
              paid: 4000,
              status: 'جزئي',
              dispute: null
            }
          ],
          ledger: [
            { date: '2026-12-05', desc: 'فاتورة بيع #INV-1052 (40 كرتونة تواليت)', debit: 15200, credit: 0, running: 15200 },
            { date: '2026-12-06', desc: 'سداد جزئي بشيك', debit: 0, credit: 4000, running: 11200 }
          ]
        }
      ],
      vendors: [
        {
          id: 'v1',
          name: 'شركة العاشر للورق واللب البكر',
          phone: '01223344556',
          category: 'رولات ورق جامبو',
          balance: 32000,
          prices: {
            'رول ورق جامبو سحب بكر (100% لب بكر)': 48,
            'رول ورق جامبو تواليت ومطبخ': 42
          },
          bills: [
            {
              id: 'PUR-301',
              date: '2026-12-02',
              rawId: 'rm1',
              item: 'رول ورق جامبو سحب بكر (100% لب بكر)',
              unit: 'كجم',
              qty: 1000,
              unitCost: 48,
              total: 48000,
              paid: 16000
            }
          ],
          ledger: [
            { date: '2026-12-02', desc: 'فاتورة شراء خامات #PUR-301 (1000 كجم ورق سحب)', credit: 48000, debit: 0, running: 48000 },
            { date: '2026-12-04', desc: 'دفعة سداد للمورد', credit: 0, debit: 16000, running: 32000 }
          ]
        },
        {
          id: 'v2',
          name: 'مطبعة الإبداع للكراتين والتغليف',
          phone: '01055667788',
          category: 'كراتين وأكياس سلوفان',
          balance: 9400,
          prices: {
            'كرتون طباعة داندي 550 (مقاس قياسي)': 14,
            'أكياس تغليف سلوفان / بولي باج': 210
          },
          bills: [
            {
              id: 'PUR-309',
              date: '2026-12-05',
              rawId: 'rm3',
              item: 'كرتون طباعة داندي 550 (مقاس قياسي)',
              unit: 'كرتونة خام',
              qty: 1000,
              unitCost: 14,
              total: 14000,
              paid: 4600
            }
          ],
          ledger: [
            { date: '2026-12-05', desc: 'فاتورة شراء خامات #PUR-309 (1000 كرتونة خام)', credit: 14000, debit: 0, running: 14000 },
            { date: '2026-12-06', desc: 'سداد جزئي', credit: 0, debit: 4600, running: 9400 }
          ]
        }
      ],
      rawMaterials: [
        { id: 'rm1', name: 'رول ورق جامبو سحب بكر (100% لب بكر)', unit: 'كجم', stock: 1850, minStock: 1000, unitCost: 48 },
        { id: 'rm2', name: 'رول ورق جامبو تواليت ومطبخ', unit: 'كجم', stock: 920, minStock: 1000, unitCost: 42 },
        { id: 'rm3', name: 'كرتون طباعة داندي 550 (مقاس قياسي)', unit: 'كرتونة خام', stock: 640, minStock: 300, unitCost: 14 },
        { id: 'rm4', name: 'أكياس تغليف سلوفان / بولي باج', unit: 'ألف كيس', stock: 28, minStock: 35, unitCost: 210 },
        { id: 'rm5', name: 'كور كرتون داخلي للبكر', unit: 'ألف قطعة', stock: 45, minStock: 20, unitCost: 95 },
        { id: 'rm6', name: 'غراء لصق صناعي للتغليف', unit: 'جركن 20 كجم', stock: 19, minStock: 10, unitCost: 420 }
      ],
      finishedGoods: [
        { id: 'fg1', name: 'سحب داندي 550 منديل (20 علبة)', unit: 'كرتونة', stock: 310, minStock: 120, price: 340, cost: 255 },
        { id: 'fg2', name: 'سحب داندي 200 منديل (30 علبة)', unit: 'كرتونة', stock: 95, minStock: 120, price: 260, cost: 195 },
        { id: 'fg3', name: 'مناديل مطبخ جامبو (6 رول)', unit: 'كرتونة', stock: 180, minStock: 80, price: 290, cost: 215 },
        { id: 'fg4', name: 'تواليت داندي 6 بكرات (12 كيس)', unit: 'كرتونة', stock: 145, minStock: 70, price: 380, cost: 285 },
        { id: 'fg5', name: 'مناديل جيب داندي (100 باكت)', unit: 'باكتة', stock: 62, minStock: 50, price: 220, cost: 160 }
      ],
      checks: [
        { id: 'chk1', clientId: 'c2', clientName: 'أسواق البركة هايبر ماركت', amount: 6500, dueDate: '2026-12-10', ref: 'شيك رقم 88412', collected: false },
        { id: 'chk2', clientId: 'c1', clientName: 'شركة النور للتوزيع والجملة', amount: 8000, dueDate: '2026-12-14', ref: 'شيك رقم 33901', collected: false }
      ],
      inbox: [
        { id: 'inb1', source: 'واتساب المندوب', note: 'صورة فاتورة توريد رولات ورق من مورد العاشر', date: '2026-12-08' },
        { id: 'inb2', source: 'تصوير سريع', note: 'إيصال استلام كراتين طباعة داندي من المطبعة', date: '2026-12-08' }
      ],
      auditLog: [
        { time: 'اليوم 09:15 ص', actor: 'مدير عام', action: 'اعتماد أمر تصنيع 120 كرتونة سحب داندي 550' },
        { time: 'أمس 04:30 م', actor: 'مندوب مبيعات', action: 'تسجيل فاتورة بيع #INV-1048 لشركة النور' }
      ]
    };

    function sanitizeState(rawObj) {
      const base = JSON.parse(JSON.stringify(defaultState));
      if (!rawObj || typeof rawObj !== 'object') return base;

      return {
        ...base,
        role: rawObj.role === 'rep' ? 'rep' : 'admin',
        currency: typeof rawObj.currency === 'string' && rawObj.currency ? rawObj.currency : base.currency,
        activeTab: ['dashboard', 'clients', 'vendors', 'warehouse', 'admin'].includes(rawObj.activeTab)
          ? rawObj.activeTab
          : 'dashboard',
        warehouseSubTab: rawObj.warehouseSubTab === 'finished' ? 'finished' : 'raw',
        clientSubTab: ['invoices', 'ledger', 'prices'].includes(rawObj.clientSubTab)
          ? rawObj.clientSubTab
          : 'invoices',
        vendorSubTab: ['bills', 'ledger', 'prices'].includes(rawObj.vendorSubTab)
          ? rawObj.vendorSubTab
          : 'bills',
        selectedClientId: typeof rawObj.selectedClientId === 'string' ? rawObj.selectedClientId : base.selectedClientId,
        selectedVendorId: typeof rawObj.selectedVendorId === 'string' ? rawObj.selectedVendorId : base.selectedVendorId,
        clients: Array.isArray(rawObj.clients) && rawObj.clients.length ? rawObj.clients : base.clients,
        vendors: Array.isArray(rawObj.vendors) && rawObj.vendors.length ? rawObj.vendors : base.vendors,
        rawMaterials: Array.isArray(rawObj.rawMaterials) && rawObj.rawMaterials.length ? rawObj.rawMaterials : base.rawMaterials,
        finishedGoods: Array.isArray(rawObj.finishedGoods) && rawObj.finishedGoods.length ? rawObj.finishedGoods : base.finishedGoods,
        checks: Array.isArray(rawObj.checks) ? rawObj.checks : base.checks,
        inbox: Array.isArray(rawObj.inbox) ? rawObj.inbox : base.inbox,
        auditLog: Array.isArray(rawObj.auditLog) ? rawObj.auditLog : base.auditLog
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
        if (raw) return sanitizeState(JSON.parse(raw));
      } catch (e) {}
      return JSON.parse(JSON.stringify(defaultState));
    }

    let state = loadState();

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function resetDemoData() {
      try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(LEGACY_KEY);
      } catch (e) {}
      state = JSON.parse(JSON.stringify(defaultState));
      saveState();
      setTab('dashboard');
      showToast('تمت إعادة ضبط البيانات الافتراضية');
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
    }

    function fmt(num) {
      return `${Number(num || 0).toLocaleString('ar-EG')} ${state.currency}`;
    }

    function posNum(val) {
      const n = Number(val);
      return Number.isFinite(n) && n > 0 ? n : 0;
    }

    function nonNegNum(val) {
      const n = Number(val);
      return Number.isFinite(n) && n >= 0 ? n : 0;
    }

    function escapeCsv(v) {
      const s = String(v ?? '').replace(/"/g, '""');
      return `"${s}"`;
    }

    function logAudit(action) {
      const actor = state.role === 'admin' ? 'مدير عام' : 'مندوب مبيعات';
      state.auditLog.unshift({ time: 'الآن', actor, action });
      if (state.auditLog.length > 30) state.auditLog.pop();
    }

    function toggleRole() {
      state.role = state.role === 'admin' ? 'rep' : 'admin';
      saveState();
      render();
      showToast(state.role === 'admin' ? 'تم التبديل إلى: مدير عام' : 'تم التبديل إلى: مندوب مبيعات');
    }

    function setTab(tab) {
      state.activeTab = tab;
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === tab);
      });
      render();
    }

    function openModal(html) {
      document.getElementById('modalCard').innerHTML = html;
      document.getElementById('modalBackdrop').classList.add('open');
    }

    function closeModal() {
      document.getElementById('modalBackdrop').classList.remove('open');
    }

    function closeModalOnBackdrop(e) {
      if (e.target.id === 'modalBackdrop') closeModal();
    }

    function render() {
      document.getElementById('roleBtn').textContent =
        state.role === 'admin' ? '👑 مدير عام ⇄' : '🚚 مندوب ⇄';
      document.getElementById('headerSub').textContent =
        state.role === 'admin'
          ? 'مصنع داندي • خامات ومُنتج تام وموردين وحسابات'
          : 'مصنع داندي • وضع المبيعات والتحصيل الميداني';

      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === state.activeTab);
      });

      const container = document.getElementById('appContent');
      if (state.activeTab === 'dashboard') container.innerHTML = renderDashboard();
      else if (state.activeTab === 'clients') container.innerHTML = renderClients();
      else if (state.activeTab === 'vendors') container.innerHTML = renderVendors();
      else if (state.activeTab === 'warehouse') container.innerHTML = renderWarehouse();
      else if (state.activeTab === 'admin') container.innerHTML = renderAdmin();
    }

    function renderDashboard() {
      const totalReceivables = state.clients.reduce((s, c) => s + c.balance, 0);
      const totalPayables = state.vendors.reduce((s, v) => s + v.balance, 0);
      const lowRaw = state.rawMaterials.filter(r => r.stock <= r.minStock).length;
      const lowFg = state.finishedGoods.filter(f => f.stock <= f.minStock).length;
      const openDisputes = state.clients.flatMap(c => c.invoices).filter(i => i.dispute && i.dispute.open).length;

      return `
        <div class="stats-grid">
          <div class="stat-box">
            <div class="stat-label">مديونيات العملاء (لنا)</div>
            <div class="stat-value" style="color:var(--danger)">${fmt(totalReceivables)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">مستحقات الموردين (علينا)</div>
            <div class="stat-value" style="color:var(--accent)">${fmt(totalPayables)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">نواقص مخزن الخامات</div>
            <div class="stat-value" style="color:${lowRaw ? 'var(--danger)' : 'var(--success)'}">${lowRaw} أصناف</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">نواقص المنتج التام</div>
            <div class="stat-value" style="color:${lowFg ? 'var(--accent)' : 'var(--success)'}">${lowFg} أصناف</div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">⚡ إجراءات سريعة لمصنع داندي</div>
          <div class="quick-grid">
            <button class="btn btn-primary" onclick="openQuickSaleModal()">🧾 فاتورة بيع عميل</button>
            <button class="btn btn-accent" onclick="openPurchaseRawModal()">📥 فاتورة شراء خامات</button>
            <button class="btn btn-outline" onclick="openProductionModal()">⚙️ أمر تصنيع خامات</button>
            <button class="btn btn-outline" onclick="openBonusCalcModal()">🎁 حاسبة سعر البونص</button>
          </div>
        </div>

        ${openDisputes ? `
          <div class="alert-box alert-danger">
            <strong>⚠️ يوجد ${openDisputes} نزاع/مراجعة سعر مفتوحة</strong> في فواتير العملاء. افتح تبويب «العملاء» لمراجعتها.
          </div>
        ` : ''}

        <div class="card">
          <div class="card-title">
            <span>📅 رادار الشيكات والدفعات المؤجلة</span>
            <span class="badge badge-warn">${state.checks.filter(c => !c.collected).length} قيد التحصيل</span>
          </div>
          ${state.checks.map(chk => `
            <div class="list-item">
              <div class="row-between">
                <div>
                  <strong style="font-size:13px">${chk.clientName}</strong>
                  <div class="muted">${chk.ref} • استحقاق: ${chk.dueDate}</div>
                </div>
                <div style="text-align:left">
                  <div style="font-weight:800;font-size:13px">${fmt(chk.amount)}</div>
                  ${chk.collected
                    ? `<span class="badge badge-success">تم التحصيل</span>`
                    : `<button class="btn btn-success-soft btn-sm" onclick="collectCheck('${chk.id}')">✓ تحصيل</button>`
                  }
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <div class="card-title">📦 جاهزية المنتج التام للبيع</div>
          ${state.finishedGoods.map(fg => {
            const isLow = fg.stock <= fg.minStock;
            return `
              <div class="list-item row-between">
                <div>
                  <div style="font-size:13px;font-weight:700">${fg.name}</div>
                  <div class="muted">حد الأمان: ${fg.minStock} ${fg.unit}${state.role === 'admin' ? ` • تكلفة: ${fmt(fg.cost)}` : ''}</div>
                </div>
                <span class="badge ${isLow ? 'badge-danger' : 'badge-success'}">${fg.stock} ${fg.unit}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderClients() {
      const client = state.clients.find(c => c.id === state.selectedClientId) || state.clients[0];
      if (!client) return '';

      return `
        <div class="card">
          <div class="row-between" style="margin-bottom:8px">
            <span style="font-size:13px;font-weight:800">اختر العميل:</span>
            <button class="btn btn-primary btn-sm" onclick="openAddClientModal()">+ عميل جديد</button>
          </div>
          <select onchange="selectClient(this.value)" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--border);font-weight:700">
            ${state.clients.map(c => `<option value="${c.id}" ${c.id === client.id ? 'selected' : ''}>${c.name} (${fmt(c.balance)})</option>`).join('')}
          </select>
        </div>

        <div class="card">
          <div class="row-between">
            <div>
              <h2 style="margin:0;font-size:16px;font-weight:800">${client.name}</h2>
              <div class="muted">📞 ${client.phone} • ${client.type}</div>
            </div>
            <span class="badge badge-info">حد ائتمان: ${fmt(client.creditLimit)}</span>
          </div>

          <div style="margin-top:12px;padding:10px;border-radius:10px;background:#f8fafc;border:1px solid var(--border)" class="row-between">
            <span style="font-size:12px;font-weight:700">الرصيد المتبقي (المديونية):</span>
            <span style="font-size:17px;font-weight:800;color:${client.balance > 0 ? 'var(--danger)' : 'var(--success)'}">${fmt(client.balance)}</span>
          </div>

          <div class="quick-grid" style="margin-top:10px">
            <button class="btn btn-primary btn-sm" onclick="openQuickSaleModal('${client.id}')">+ فاتورة بيع</button>
            <button class="btn btn-success-soft btn-sm" onclick="openPaymentModal('${client.id}')">💵 تسجيل تحصيل</button>
            <button class="btn btn-danger-soft btn-sm" onclick="openReturnModal('${client.id}')">↩️ مرتجع بضاعة</button>
            <button class="btn btn-outline btn-sm" onclick="shareStatement('${client.id}')">📤 كشف حساب</button>
          </div>
        </div>

        <div class="tabs-bar">
          <button class="tab-pill ${state.clientSubTab === 'invoices' ? 'active' : ''}" onclick="setClientSubTab('invoices')">الفواتير (${client.invoices.length})</button>
          <button class="tab-pill ${state.clientSubTab === 'ledger' ? 'active' : ''}" onclick="setClientSubTab('ledger')">كشف الحساب</button>
          <button class="tab-pill ${state.clientSubTab === 'prices' ? 'active' : ''}" onclick="setClientSubTab('prices')">سجل الأسعار</button>
        </div>

        ${state.clientSubTab === 'invoices' ? `
          ${client.invoices.length ? client.invoices.map(inv => `
            <div class="list-item">
              <div class="row-between">
                <strong>${inv.id} • ${inv.date}</strong>
                <span class="badge ${inv.type === 'مرتجع' ? 'badge-warn' : 'badge-info'}">${inv.type}</span>
              </div>
              <div style="font-size:13px;margin-top:4px">${inv.item} — <strong>${inv.qty}</strong> × ${fmt(inv.unitPrice)}</div>
              <div class="row-between" style="margin-top:6px">
                <span class="muted">الإجمالي: <strong>${fmt(inv.total)}</strong> | مسدد: ${fmt(inv.paid)}</span>
                <button class="btn btn-outline btn-sm" onclick="openDisputeModal('${client.id}','${inv.id}')">
                  ${inv.dispute && inv.dispute.open ? '🚩 نزاع مفتوح' : '⚖️ وسم نزاع'}
                </button>
              </div>
              ${inv.dispute && inv.dispute.open ? `<div class="alert-box alert-danger" style="margin-top:8px;margin-bottom:0">سبب النزاع: ${inv.dispute.reason}</div>` : ''}
            </div>
          `).join('') : '<div class="card muted">لا توجد فواتير مسجلة لهذا العميل بعد.</div>'}
        ` : ''}

        ${state.clientSubTab === 'ledger' ? `
          <div class="card">
            ${client.ledger.length ? client.ledger.map(row => `
              <div class="list-item">
                <div class="row-between">
                  <span style="font-size:12px;font-weight:700">${row.desc}</span>
                  <span class="muted">${row.date}</span>
                </div>
                <div class="row-between" style="margin-top:4px;font-size:12px">
                  <span style="color:var(--danger)">مدين: +${fmt(row.debit)}</span>
                  <span style="color:var(--success)">دائن: -${fmt(row.credit)}</span>
                  <strong>رصيد: ${fmt(row.running)}</strong>
                </div>
              </div>
            `).join('') : '<div class="muted">لا توجد حركات في كشف الحساب.</div>'}
          </div>
        ` : ''}

        ${state.clientSubTab === 'prices' ? `
          <div class="card">
            ${Object.keys(client.prices).length ? Object.entries(client.prices).map(([item, price]) => `
              <div class="list-item row-between">
                <span style="font-size:12px;font-weight:700">${item}</span>
                <span class="badge badge-success">آخر سعر: ${fmt(price)}</span>
              </div>
            `).join('') : '<div class="muted">لا توجد أسعار مسجلة بعد لهذا العميل.</div>'}
          </div>
        ` : ''}
      `;
    }

    function renderVendors() {
      const vendor = state.vendors.find(v => v.id === state.selectedVendorId) || state.vendors[0];
      if (!vendor) return '';

      return `
        <div class="card">
          <div class="row-between" style="margin-bottom:8px">
            <span style="font-size:13px;font-weight:800">اختر المورد:</span>
            <button class="btn btn-primary btn-sm" onclick="openAddVendorModal()">+ مورد جديد</button>
          </div>
          <select onchange="selectVendor(this.value)" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--border);font-weight:700">
            ${state.vendors.map(v => `<option value="${v.id}" ${v.id === vendor.id ? 'selected' : ''}>${v.name} (مستحق: ${fmt(v.balance)})</option>`).join('')}
          </select>
        </div>

        <div class="card">
          <div class="row-between">
            <div>
              <h2 style="margin:0;font-size:16px;font-weight:800">${vendor.name}</h2>
              <div class="muted">📞 ${vendor.phone} • ${vendor.category}</div>
            </div>
            <span class="badge badge-warn">مورد خامات</span>
          </div>

          <div style="margin-top:12px;padding:10px;border-radius:10px;background:#f8fafc;border:1px solid var(--border)" class="row-between">
            <span style="font-size:12px;font-weight:700">الرصيد المستحق للمورد:</span>
            <span style="font-size:17px;font-weight:800;color:${vendor.balance > 0 ? 'var(--accent)' : 'var(--success)'}">${fmt(vendor.balance)}</span>
          </div>

          <div class="quick-grid" style="margin-top:10px">
            <button class="btn btn-accent btn-sm" onclick="openPurchaseRawModal('${vendor.id}')">+ فاتورة شراء خامات</button>
            <button class="btn btn-success-soft btn-sm" onclick="openVendorPaymentModal('${vendor.id}')">💸 سداد دفعة للمورد</button>
          </div>
        </div>

        <div class="tabs-bar">
          <button class="tab-pill ${state.vendorSubTab === 'bills' ? 'active' : ''}" onclick="setVendorSubTab('bills')">فواتير الشراء (${vendor.bills.length})</button>
          <button class="tab-pill ${state.vendorSubTab === 'ledger' ? 'active' : ''}" onclick="setVendorSubTab('ledger')">كشف حساب المورد</button>
          <button class="tab-pill ${state.vendorSubTab === 'prices' ? 'active' : ''}" onclick="setVendorSubTab('prices')">أسعار الخامات</button>
        </div>

        ${state.vendorSubTab === 'bills' ? `
          ${vendor.bills.length ? vendor.bills.map(b => `
            <div class="list-item">
              <div class="row-between">
                <strong>${b.id} • ${b.date}</strong>
                <span class="badge badge-info">+${b.qty} ${b.unit}</span>
              </div>
              <div style="font-size:13px;margin-top:4px">${b.item} — <strong>${b.qty} ${b.unit}</strong> × ${fmt(b.unitCost)}</div>
              <div class="muted" style="margin-top:6px">الإجمالي: <strong>${fmt(b.total)}</strong> | مسدد: ${fmt(b.paid)}</div>
            </div>
          `).join('') : '<div class="card muted">لا توجد فواتير شراء مسجلة لهذا المورد بعد.</div>'}
        ` : ''}

        ${state.vendorSubTab === 'ledger' ? `
          <div class="card">
            ${vendor.ledger.length ? vendor.ledger.map(row => `
              <div class="list-item">
                <div class="row-between">
                  <span style="font-size:12px;font-weight:700">${row.desc}</span>
                  <span class="muted">${row.date}</span>
                </div>
                <div class="row-between" style="margin-top:4px;font-size:12px">
                  <span style="color:var(--accent)">له (شراء): +${fmt(row.credit)}</span>
                  <span style="color:var(--success)">سداد: -${fmt(row.debit)}</span>
                  <strong>رصيد: ${fmt(row.running)}</strong>
                </div>
              </div>
            `).join('') : '<div class="muted">لا توجد حركات مالية مسجلة.</div>'}
          </div>
        ` : ''}

        ${state.vendorSubTab === 'prices' ? `
          <div class="card">
            ${Object.keys(vendor.prices).length ? Object.entries(vendor.prices).map(([item, price]) => `
              <div class="list-item row-between">
                <span style="font-size:12px;font-weight:700">${item}</span>
                <span class="badge badge-info">آخر تكلفة: ${fmt(price)}</span>
              </div>
            `).join('') : '<div class="muted">لا توجد أسعار خامات مسجلة بعد لهذا المورد.</div>'}
          </div>
        ` : ''}
      `;
    }

    function renderWarehouse() {
      return `
        <div class="card">
          <div class="row-between">
            <div>
              <div style="font-size:14px;font-weight:800">🏭 إدارة المخازن والتصنيع</div>
              <div class="muted">فصل رصيد الخامات قبل الإنتاج عن المنتج التام الجاهز</div>
            </div>
            <button class="btn btn-accent btn-sm" onclick="openProductionModal()">⚙️ أمر تصنيع</button>
          </div>
        </div>

        <div class="tabs-bar">
          <button class="tab-pill ${state.warehouseSubTab === 'raw' ? 'active' : ''}" onclick="setWarehouseSubTab('raw')">🧵 مخزن الخامات (${state.rawMaterials.length})</button>
          <button class="tab-pill ${state.warehouseSubTab === 'finished' ? 'active' : ''}" onclick="setWarehouseSubTab('finished')">📦 المنتج التام (${state.finishedGoods.length})</button>
        </div>

        ${state.warehouseSubTab === 'raw' ? `
          <div class="card">
            <div class="card-title">
              <span>أرصدة الخامات الفعلية قبل التصنيع</span>
              <button class="btn btn-accent btn-sm" onclick="openPurchaseRawModal()">+ فاتورة شراء خامات</button>
            </div>
            ${state.rawMaterials.map(rm => {
              const low = rm.stock <= rm.minStock;
              return `
                <div class="list-item">
                  <div class="row-between">
                    <strong style="font-size:13px">${rm.name}</strong>
                    <span class="badge ${low ? 'badge-danger' : 'badge-success'}">${rm.stock} ${rm.unit}</span>
                  </div>
                  <div class="row-between" style="margin-top:6px">
                    <span class="muted">حد الأمان: ${rm.minStock} ${rm.unit}${state.role === 'admin' ? ` • سعر الوحدة: ${fmt(rm.unitCost)}` : ''}</span>
                    <button class="btn btn-outline btn-sm" onclick="adjustRawStock('${rm.id}', 50)">+50 ${rm.unit}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="card">
            <div class="card-title">
              <span>المنتج التام الجاهز للبيع (ماركة داندي)</span>
              <button class="btn btn-primary btn-sm" onclick="openQuickSaleModal()">+ بيع منتج تام</button>
            </div>
            ${state.finishedGoods.map(fg => {
              const low = fg.stock <= fg.minStock;
              return `
                <div class="list-item">
                  <div class="row-between">
                    <strong style="font-size:13px">${fg.name}</strong>
                    <span class="badge ${low ? 'badge-danger' : 'badge-success'}">${fg.stock} ${fg.unit}</span>
                  </div>
                  <div class="row-between" style="margin-top:6px">
                    <span class="muted">سعر البيع: <strong>${fmt(fg.price)}</strong>${state.role === 'admin' ? ` • تكلفة الإنتاج: ${fmt(fg.cost)}` : ''}</span>
                    <span class="muted">حد الأمان: ${fg.minStock}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;
    }

    function renderAdmin() {
      return `
        <div class="card">
          <div class="card-title">📥 صندوق الاستقبال السريع (Inbox)</div>
          <div class="row-between" style="margin-bottom:8px">
            <span class="muted">لقطات الفواتير والإيصالات الواردة للمراجعة</span>
            <button class="btn btn-primary btn-sm" onclick="openQuickInboxModal()">+ إضافة لقطة</button>
          </div>
          ${state.inbox.length ? state.inbox.map(item => `
            <div class="list-item">
              <div class="row-between">
                <span class="badge badge-info">${item.source}</span>
                <span class="muted">${item.date}</span>
              </div>
              <div style="font-size:13px;margin:6px 0">${item.note}</div>
              <button class="btn btn-success-soft btn-sm" onclick="resolveInbox('${item.id}')">✓ تم المراجعة والترحيل</button>
            </div>
          `).join('') : '<div class="muted">صندوق الاستقبال فارغ حالياً.</div>'}
        </div>

        <div class="card">
          <div class="card-title">⚙️ إعدادات العمل والبيانات</div>
          <div class="field">
            <label>العملة الافتراضية</label>
            <select onchange="changeCurrency(this.value)">
              <option value="ج.م" ${state.currency === 'ج.م' ? 'selected' : ''}>جنيه مصري (ج.م)</option>
              <option value="ر.س" ${state.currency === 'ر.س' ? 'selected' : ''}>ريال سعودي (ر.س)</option>
              <option value="د.إ" ${state.currency === 'د.إ' ? 'selected' : ''}>درهم إماراتي (د.إ)</option>
            </select>
          </div>
          <div class="quick-grid">
            <button class="btn btn-outline" onclick="exportCsv()">📊 تصدير CSV</button>
            <button class="btn btn-danger-soft" onclick="resetDemoData()">🔄 إعادة ضبط البيانات</button>
          </div>
        </div>

        <div class="card">
          <div class="card-title">🛡️ سجل الرقابة والمتابعة (Audit Log)</div>
          ${state.auditLog.map(entry => `
            <div class="list-item">
              <div style="font-size:12px;font-weight:700">${entry.action}</div>
              <div class="muted" style="margin-top:2px">${entry.actor} • ${entry.time}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function setWarehouseSubTab(sub) { state.warehouseSubTab = sub; render(); }
    function setClientSubTab(sub) { state.clientSubTab = sub; render(); }
    function setVendorSubTab(sub) { state.vendorSubTab = sub; render(); }
    function selectClient(id) { state.selectedClientId = id; render(); }
    function selectVendor(id) { state.selectedVendorId = id; render(); }

    function changeCurrency(val) {
      state.currency = val;
      saveState();
      render();
      showToast('تم تحديث العملة');
    }

    function collectCheck(id) {
      const chk = state.checks.find(c => c.id === id);
      if (!chk || chk.collected) return;
      chk.collected = true;
      const client = state.clients.find(c => c.id === chk.clientId);
      if (client) {
        client.balance = Math.max(0, client.balance - chk.amount);
        client.ledger.push({
          date: '2026-12-08',
          desc: `تحصيل ${chk.ref}`,
          debit: 0,
          credit: chk.amount,
          running: client.balance
        });
      }
      logAudit(`تحصيل ${chk.ref} بقيمة ${fmt(chk.amount)}`);
      saveState();
      render();
      showToast('تم تسجيل تحصيل الشيك وتحديث رصيد العميل');
    }

    function adjustRawStock(id, delta) {
      const rm = state.rawMaterials.find(r => r.id === id);
      if (!rm) return;
      rm.stock += delta;
      logAudit(`إضافة ${delta} ${rm.unit} إلى خامة ${rm.name}`);
      saveState();
      render();
      showToast(`تمت إضافة ${delta} ${rm.unit}`);
    }

    function openAddVendorModal() {
      openModal(`
        <h3 style="margin-top:0">+ إضافة مورد خامات جديد</h3>
        <div class="field"><label>اسم المورد / الشركة</label><input id="newVName" placeholder="مثال: مصنع الورق المتحد" /></div>
        <div class="field"><label>رقم الهاتف</label><input id="newVPhone" placeholder="010..." /></div>
        <div class="field"><label>تخصص الخامات</label><input id="newVCat" placeholder="رولات ورق / كراتين / غراء..." /></div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitAddVendor()">✓ حفظ المورد</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitAddVendor() {
      const name = document.getElementById('newVName').value.trim();
      const phone = document.getElementById('newVPhone').value.trim() || 'غير مسجل';
      const category = document.getElementById('newVCat').value.trim() || 'خامات إنتاج';
      if (!name) {
        showToast('أدخل اسم المورد أولاً');
        return;
      }
      const id = 'v' + Date.now();
      state.vendors.push({
        id,
        name,
        phone,
        category,
        balance: 0,
        prices: {},
        bills: [],
        ledger: []
      });
      state.selectedVendorId = id;
      logAudit(`إضافة مورد خامات جديد: ${name}`);
      saveState();
      closeModal();
      render();
      showToast('تمت إضافة المورد');
    }

    function getVendorLastCost(vendorId, rawName, fallbackCost) {
      const vendor = state.vendors.find(v => v.id === vendorId);
      if (vendor && vendor.prices && typeof vendor.prices[rawName] === 'number') {
        return vendor.prices[rawName];
      }
      return fallbackCost;
    }

    function openPurchaseRawModal(preselectedVendorId) {
      const targetVendorId = preselectedVendorId || state.selectedVendorId || state.vendors[0]?.id;
      const firstRaw = state.rawMaterials[0];
      const initialCost = getVendorLastCost(targetVendorId, firstRaw?.name, firstRaw?.unitCost || 48);

      openModal(`
        <h3 style="margin-top:0">📥 فاتورة شراء خامات للمصنع</h3>
        <div class="field">
          <label>المورد</label>
          <select id="purVendorId" onchange="syncRawCost()">
            ${state.vendors.map(v => `<option value="${v.id}" ${v.id === targetVendorId ? 'selected' : ''}>${v.name}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>الخامة</label>
          <select id="purRawId" onchange="syncRawCost()">
            ${state.rawMaterials.map(r => `<option value="${r.id}" data-cost="${r.unitCost}">${r.name} (الحالي: ${r.stock} ${r.unit})</option>`).join('')}
          </select>
        </div>
        <div class="stats-grid">
          <div class="field" style="margin:0">
            <label>الكمية المشتراة</label>
            <input type="number" id="purQty" value="250" min="1" />
          </div>
          <div class="field" style="margin:0">
            <label>سعر الوحدة</label>
            <input type="number" id="purUnitCost" value="${initialCost}" min="1" />
          </div>
        </div>
        <div class="field">
          <label>المدفوع للمورد نقداً/تحويلاً</label>
          <input type="number" id="purPaid" value="0" min="0" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-accent" onclick="submitPurchaseRaw()">✓ اعتماد الفاتورة</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function syncRawCost() {
      const vendorId = document.getElementById('purVendorId')?.value;
      const sel = document.getElementById('purRawId');
      if (!sel) return;
      const rawId = sel.value;
      c<img width="940" height="788" alt="1000323404" src="https://github.com/user-attachments/assets/16c8ab42-ed99-4610-a289-d796aaf01609" />
onst rm = state.rawMaterials.find(r => r.id === rawId);
      const fallback = Number(sel.options[sel.selectedIndex]?.dataset?.cost || rm?.unitCost || 0);
      document.getElementById('purUnitCost').value = getVendorLastCost(vendorId, rm?.name, fallback);
    }

    function submitPurchaseRaw() {
      const vendorId = document.getElementById('purVendorId').value;
      const rawId = document.getElementById('purRawId').value;
      const qty = posNum(document.getElementById('purQty').value);
      const unitCost = posNum(document.getElementById('purUnitCost').value);
      const paid = nonNegNum(document.getElementById('purPaid').value);

      const vendor = state.vendors.find(v => v.id === vendorId);
      const rm = state.rawMaterials.find(r => r.id === rawId);
      if (!vendor || !rm || qty <= 0 || unitCost <= 0) {
        showToast('تأكد من إدخال كمية وسعر صحيحين');
        return;
      }

      const total = qty * unitCost;
      const netDue = Math.max(0, total - paid);
      rm.stock += qty;
      rm.unitCost = unitCost;
      vendor.balance += netDue;
      vendor.prices[rm.name] = unitCost;

      const billId = `PUR-${Math.floor(400 + Math.random() * 599)}`;
      vendor.bills.unshift({
        id: billId,
        date: '2026-12-08',
        rawId: rm.id,
        item: rm.name,
        unit: rm.unit,
        qty,
        unitCost,
        total,
        paid
      });

      vendor.ledger.push({
        date: '2026-12-08',
        desc: `فاتورة شراء خامات #${billId} (${qty} ${rm.unit} ${rm.name})`,
        credit: total,
        debit: paid,
        running: vendor.balance
      });

      state.selectedVendorId = vendor.id;
      logAudit(`فاتورة شراء #${billId} من ${vendor.name}: +${qty} ${rm.unit} ${rm.name} بقيمة ${fmt(total)}`);
      saveState();
      closeModal();
      render();
      showToast('تمت إضافة الخامات وتحديث حساب المورد');
    }

    function openVendorPaymentModal(vendorId) {
      openModal(`
        <h3 style="margin-top:0">💸 سداد دفعة للمورد</h3>
        <div class="field">
          <label>المبلغ المسدد</label>
          <input type="number" id="vPayAmount" value="5000" min="1" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitVendorPayment('${vendorId}')">✓ تأكيد السداد</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitVendorPayment(vendorId) {
      const amt = posNum(document.getElementById('vPayAmount').value);
      const vendor = state.vendors.find(v => v.id === vendorId);
      if (!vendor || amt <= 0) {
        showToast('أدخل مبلغاً صحيحاً');
        return;
      }
      vendor.balance = Math.max(0, vendor.balance - amt);
      vendor.ledger.push({
        date: '2026-12-08',
        desc: 'سداد نقدي / تحويل للمورد',
        credit: 0,
        debit: amt,
        running: vendor.balance
      });
      logAudit(`سداد ${fmt(amt)} للمورد ${vendor.name}`);
      saveState();
      closeModal();
      render();
      showToast('تم تسجيل السداد وتحديث رصيد المورد');
    }

    function openProductionModal() {
      openModal(`
        <h3 style="margin-top:0">⚙️ أمر تصنيع (خامات ← منتج تام)</h3>
        <div class="field">
          <label>المنتج التام المطلوب إنتاجه</label>
          <select id="prodFgId">
            ${state.finishedGoods.map(f => `<option value="${f.id}">${f.name} (الرصيد: ${f.stock})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>الكمية المنتجة (كرتونة/باكتة)</label>
          <input type="number" id="prodQty" value="50" min="1" />
        </div>
        <div class="field">
          <label>رول الورق الجامبو المستخدم (كجم)</label>
          <input type="number" id="prodPaperQty" value="140" min="0" />
        </div>
        <div class="field">
          <label>كراتين الطباعة المستخدمة</label>
          <input type="number" id="prodCartonQty" value="50" min="0" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-accent" onclick="submitProduction()">✓ تنفيذ التصنيع</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitProduction() {
      const fgId = document.getElementById('prodFgId').value;
      const qty = posNum(document.getElementById('prodQty').value);
      const paperUsed = nonNegNum(document.getElementById('prodPaperQty').value);
      const cartonsUsed = nonNegNum(document.getElementById('prodCartonQty').value);

      const fg = state.finishedGoods.find(f => f.id === fgId);
      const paper = state.rawMaterials[0];
      const carton = state.rawMaterials[2];

      if (!fg || qty <= 0) {
        showToast('أدخل كمية إنتاج صحيحة');
        return;
      }
      if (paper && paper.stock < paperUsed) {
        showToast('رصيد رول الورق الجامبو غير كافٍ');
        return;
      }
      if (carton && carton.stock < cartonsUsed) {
        showToast('رصيد كراتين الطباعة غير كافٍ');
        return;
      }

      if (paper) paper.stock -= paperUsed;
      if (carton) carton.stock -= cartonsUsed;
      fg.stock += qty;

      logAudit(`أمر تصنيع: إنتاج ${qty} ${fg.unit} من ${fg.name} (خصم ${paperUsed} كجم ورق)`);
      saveState();
      closeModal();
      render();
      showToast('تم ترحيل الإنتاج وخصم الخامات');
    }

    function openQuickSaleModal(preselectedClientId) {
      const targetId = preselectedClientId || state.selectedClientId;
      openModal(`
        <h3 style="margin-top:0">🧾 تسجيل فاتورة بيع (منتج تام)</h3>
        <div class="field">
          <label>العميل</label>
          <select id="mSaleClient">
            ${state.clients.map(c => `<option value="${c.id}" ${c.id === targetId ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>الصنف</label>
          <select id="mSaleItem" onchange="syncSalePrice()">
            ${state.finishedGoods.map(f => `<option value="${f.name}" data-price="${f.price}">${f.name} (متاح: ${f.stock})</option>`).join('')}
          </select>
        </div>
        <div class="stats-grid">
          <div class="field" style="margin:0">
            <label>الكمية</label>
            <input type="number" id="mSaleQty" value="10" min="1" />
          </div>
          <div class="field" style="margin:0">
            <label>سعر الوحدة</label>
            <input type="number" id="mSalePrice" value="${state.finishedGoods[0]?.price || 340}" min="1" />
          </div>
        </div>
        <div class="field">
          <label>المدفوع نقداً/تحويلاً</label>
          <input type="number" id="mSalePaid" value="0" min="0" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitModalSale()">✓ حفظ الفاتورة</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function syncSalePrice() {
      const sel = document.getElementById('mSaleItem');
      const price = sel.options[sel.selectedIndex]?.dataset?.price;
      if (price) document.getElementById('mSalePrice').value = price;
    }

    function submitModalSale() {
      const clientId = document.getElementById('mSaleClient').value;
      const itemName = document.getElementById('mSaleItem').value;
      const qty = posNum(document.getElementById('mSaleQty').value);
      const unitPrice = posNum(document.getElementById('mSalePrice').value);
      const paid = nonNegNum(document.getElementById('mSalePaid').value);

      const client = state.clients.find(c => c.id === clientId);
      const fg = state.finishedGoods.find(f => f.name === itemName);
      if (!client || !fg || qty <= 0 || unitPrice <= 0) {
        showToast('تأكد من إدخال كمية وسعر صحيحين');
        return;
      }

      if (fg.stock < qty) {
        showToast(`المتاح في المخزن ${fg.stock} ${fg.unit} فقط`);
        return;
      }

      const total = qty * unitPrice;
      const netAdd = Math.max(0, total - paid);
      fg.stock -= qty;
      client.balance += netAdd;
      client.prices[itemName] = unitPrice;

      const invId = `INV-${Math.floor(1100 + Math.random() * 899)}`;
      client.invoices.unshift({
        id: invId,
        date: '2026-12-08',
        type: 'بيع',
        item: itemName,
        qty,
        unitPrice,
        total,
        paid,
        status: paid >= total ? 'مدفوع' : paid > 0 ? 'جزئي' : 'آجل',
        dispute: null
      });

      client.ledger.push({
        date: '2026-12-08',
        desc: `فاتورة بيع #${invId} (${qty} ${itemName})`,
        debit: total,
        credit: paid,
        running: client.balance
      });

      state.selectedClientId = client.id;
      logAudit(`فاتورة بيع #${invId} للعميل ${client.name} بقيمة ${fmt(total)}`);
      saveState();
      closeModal();
      render();
      showToast('تم حفظ الفاتورة وخصم المنتج التام');
    }

    function openPaymentModal(clientId) {
      openModal(`
        <h3 style="margin-top:0">💵 تسجيل تحصيل من العميل</h3>
        <div class="field">
          <label>المبلغ المحصّل</label>
          <input type="number" id="payAmount" value="2000" min="1" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitPayment('${clientId}')">✓ تأكيد التحصيل</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitPayment(clientId) {
      const amt = posNum(document.getElementById('payAmount').value);
      const client = state.clients.find(c => c.id === clientId);
      if (!client || amt <= 0) {
        showToast('أدخل مبلغاً صحيحاً');
        return;
      }
      client.balance = Math.max(0, client.balance - amt);
      client.ledger.push({
        date: '2026-12-08',
        desc: 'تحصيل نقدي / تحويل',
        debit: 0,
        credit: amt,
        running: client.balance
      });
      logAudit(`تحصيل ${fmt(amt)} من ${client.name}`);
      saveState();
      closeModal();
      render();
      showToast('تم تسجيل التحصيل');
    }

    function openReturnModal(clientId) {
      openModal(`
        <h3 style="margin-top:0">↩️ تسجيل مرتجع بضاعة من العميل</h3>
        <div class="field">
          <label>الصنف المرتجع</label>
          <select id="retItem">
            ${state.finishedGoods.map(f => `<option value="${f.name}" data-price="${f.price}">${f.name}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>الكمية المرتجعة</label>
          <input type="number" id="retQty" value="5" min="1" />
        </div>
        <div class="quick-grid">
          <button class="btn btn-danger-soft" onclick="submitReturn('${clientId}')">✓ تأكيد المرتجع</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitReturn(clientId) {
      const sel = document.getElementById('retItem');
      const itemName = sel.value;
      const price = posNum(sel.options[sel.selectedIndex]?.dataset?.price || 250);
      const qty = posNum(document.getElementById('retQty').value);
      const client = state.clients.find(c => c.id === clientId);
      const fg = state.finishedGoods.find(f => f.name === itemName);
      if (!client || !fg || qty <= 0) {
        showToast('أدخل كمية مرتجع صحيحة');
        return;
      }

      const value = qty * price;
      fg.stock += qty;
      client.balance = Math.max(0, client.balance - value);
      client.invoices.unshift({
        id: `RET-${Math.floor(100 + Math.random() * 899)}`,
        date: '2026-12-08',
        type: 'مرتجع',
        item: itemName,
        qty,
        unitPrice: price,
        total: value,
        paid: value,
        status: 'مرتجع',
        dispute: null
      });
      client.ledger.push({
        date: '2026-12-08',
        desc: `مرتجع ${qty} ${itemName}`,
        debit: 0,
        credit: value,
        running: client.balance
      });

      logAudit(`مرتجع ${qty} ${itemName} من ${client.name}`);
      saveState();
      closeModal();
      render();
      showToast('تم تسجيل المرتجع وإعادة الكمية للمخزن');
    }

    function openAddClientModal() {
      openModal(`
        <h3 style="margin-top:0">+ إضافة عميل جديد</h3>
        <div class="field"><label>اسم العميل / المنشأة</label><input id="newCName" placeholder="مثال: تجارة السلام" /></div>
        <div class="field"><label>رقم الهاتف</label><input id="newCPhone" placeholder="010..." /></div>
        <div class="field"><label>حد الائتمان</label><input type="number" id="newCLimit" value="30000" min="0" /></div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitAddClient()">✓ حفظ العميل</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitAddClient() {
      const name = document.getElementById('newCName').value.trim();
      const phone = document.getElementById('newCPhone').value.trim() || 'غير مسجل';
      const limit = nonNegNum(document.getElementById('newCLimit').value);
      if (!name) {
        showToast('أدخل اسم العميل أولاً');
        return;
      }
      const id = 'c' + Date.now();
      state.clients.push({
        id,
        name,
        phone,
        type: 'عميل تجاري',
        creditLimit: limit,
        balance: 0,
        prices: {},
        invoices: [],
        ledger: []
      });
      state.selectedClientId = id;
      logAudit(`إضافة عميل جديد: ${name}`);
      saveState();
      closeModal();
      render();
      showToast('تمت إضافة العميل');
    }

    function openDisputeModal(clientId, invId) {
      const client = state.clients.find(c => c.id === clientId);
      const inv = client?.invoices.find(i => i.id === invId);
      if (!inv) return;
      openModal(`
        <h3 style="margin-top:0">⚖️ مراجعة / نزاع على الفاتورة ${inv.id}</h3>
        <div class="field">
          <label>سبب المراجعة أو الخلاف</label>
          <textarea id="dispReason" rows="3">${inv.dispute?.reason || ''}</textarea>
        </div>
        <div class="quick-grid" style="margin-bottom:8px">
          <button class="btn btn-danger-soft" onclick="setDisputeState('${clientId}','${invId}',true)">🚩 فتح/تحديث نزاع</button>
          <button class="btn btn-success-soft" onclick="setDisputeState('${clientId}','${invId}',false)">✓ إغلاق النزاع</button>
        </div>
        <button class="btn btn-outline" style="width:100%" onclick="closeModal()">إغلاق</button>
      `);
    }

    function setDisputeState(clientId, invId, openFlag) {
      const client = state.clients.find(c => c.id === clientId);
      const inv = client?.invoices.find(i => i.id === invId);
      const reason = document.getElementById('dispReason').value.trim() || 'مراجعة سعر أو كمية';
      if (!inv) return;
      inv.dispute = { reason, open: openFlag };
      logAudit(`${openFlag ? 'فتح نزاع' : 'إغلاق نزاع'} على الفاتورة ${invId}`);
      saveState();
      closeModal();
      render();
      showToast(openFlag ? 'تم وسم الفاتورة كنزاع مفتوح' : 'تم إغلاق النزاع');
    }

    function openQuickInboxModal() {
      openModal(`
        <h3 style="margin-top:0">📥 إضافة لقطة سريعة إلى Inbox</h3>
        <div class="field">
          <label>المصدر</label>
          <select id="inbSource">
            <option value="واتساب">واتساب</option>
            <option value="تصوير سريع">تصوير سريع</option>
            <option value="مخزن الخامات">مخزن الخامات</option>
          </select>
        </div>
        <div class="field">
          <label>ملاحظة سريعة</label>
          <input id="inbNote" placeholder="مثال: فاتورة مورد رولات ورق..." />
        </div>
        <div class="quick-grid">
          <button class="btn btn-primary" onclick="submitQuickInbox()">✓ حفظ اللقطة</button>
          <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
        </div>
      `);
    }

    function submitQuickInbox() {
      const source = document.getElementById('inbSource').value;
      const note = document.getElementById('inbNote').value.trim() || 'لقطة مستند للمراجعة';
      state.inbox.unshift({ id: 'inb' + Date.now(), source, note, date: '2026-12-08' });
      saveState();
      closeModal();
      render();
      showToast('تمت الإضافة إلى صندوق الاستقبال');
    }

    function resolveInbox(id) {
      state.inbox = state.inbox.filter(i => i.id !== id);
      saveState();
      render();
      showToast('تم ترحيل العنصر من صندوق الاستقبال');
    }

    function openBonusCalcModal() {
      openModal(`
        <h3 style="margin-top:0">🎁 حاسبة سعر الوحدة الفعلي (بالبونص)</h3>
        <div class="field"><label>إجمالي قيمة الفاتورة</label><input type="number" id="bTotal" value="8000" min="0" oninput="calcBonus()" /></div>
        <div class="field"><label>الكمية المدفوعة</label><input type="number" id="bPaidQty" value="10" min="0" oninput="calcBonus()" /></div>
        <div class="field"><label>كمية البونص / الهدايا المجانية</label><input type="number" id="bFreeQty" value="2" min="0" oninput="calcBonus()" /></div>
        <div id="bonusResult" class="alert-box alert-info">السعر الفعلي للوحدة: <strong>${fmt(8000 / 12)}</strong></div>
        <button class="btn btn-outline" style="width:100%" onclick="closeModal()">إغلاق</button>
      `);
    }

    function calcBonus() {
      const total = nonNegNum(document.getElementById('bTotal').value);
      const paidQty = nonNegNum(document.getElementById('bPaidQty').value);
      const freeQty = nonNegNum(document.getElementById('bFreeQty').value);
      const allQty = Math.max(1, paidQty + freeQty);
      const realUnit = total / allQty;
      document.getElementById('bonusResult').innerHTML =
        `إجمالي الوحدات المستلمة: <strong>${allQty}</strong> • السعر الفعلي للوحدة: <strong>${fmt(realUnit.toFixed(2))}</strong>`;
    }

    function copyStatementText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('تم نسخ كشف الحساب')).catch(() => {
          const ta = document.getElementById('stmtTextArea');
          if (ta) { ta.select(); document.execCommand('copy'); showToast('تم نسخ كشف الحساب'); }
        });
      } else {
        const ta = document.getElementById('stmtTextArea');
        if (ta) { ta.select(); document.execCommand('copy'); showToast('تم نسخ كشف الحساب'); }
      }
    }

    function shareStatement(clientId) {
      const client = state.clients.find(c => c.id === clientId);
      if (!client) return;
      const text = `كشف حساب — مصنع داندي للمناديل الورقية\nالعميل: ${client.name}\nالرصيد المتبقي: ${fmt(client.balance)}`;
      openModal(`
        <h3 style="margin-top:0">📤 كشف حساب العميل</h3>
        <textarea id="stmtTextArea" rows="5" style="width:100%;border-radius:10px;border:1px solid var(--border);padding:8px">${text}</textarea>
        <div class="quick-grid" style="margin-top:10px">
          <button class="btn btn-primary" onclick="copyStatementText(document.getElementById('stmtTextArea').value)">📋 نسخ النص</button>
          <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
        </div>
      `);
    }

    function exportCsv() {
      const rows = [
        ['النوع', 'الاسم', 'الرصيد_أو_الكمية', 'الوحدة_أو_العملة'],
        ...state.clients.map(c => ['عميل (مديونية)', c.name, c.balance, state.currency]),
        ...state.vendors.map(v => ['مورد (مستحق)', v.name, v.balance, state.currency]),
        ...state.rawMaterials.map(r => ['خامة', r.name, r.stock, r.unit]),
        ...state.finishedGoods.map(f => ['منتج تام', f.name, f.stock, f.unit])
      ];
      const csv = '\uFEFF' + rows.map(r => r.map(escapeCsv).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dandy-report.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('تم تصدير ملف CSV');
    }

    render();
  </script>
</body>
</html>
c-horodyski
sidebar_label: Getting Started
slug: /plugins/tutorial/introduction
---

# Building a Capacitor Plugin

Capacitor provides a comprehensive Plugin API to use when adding native functionality to a Capacitor app.

There are two types of Capacitor plugins: a _local plugin_ is custom native code isolated to a particular Capacitor application, residing within the native projects committed as part of source control. A _global plugin_ is a published npm package that developers can add to any Capacitor application.

In this tutorial, we will start with a blank Capacitor application and add native code to it to build a local plugin. Then we will package it up into a global plugin, ready to be published.

## So, what are we going to build?

Pretend that you work for a delivery carrier, and the application you wrote lets drivers obtain signatures from customers, confirming they have received their deliveries. The legal team noticed customer signatures were of poor quality because drivers had customers sign in portrait mode. They’ve tasked you to force the app into landscape mode when capturing signatures.

The plugin we build will implement **screen orientation** features to accommodate this request:

- The device’s current **orientation** will be detected, with differing UIs for portrait and landscape mode.
- Users will be given the option to rotate and **lock** their screen orientation to landscape mode.
- After a signature has been confirmed, the app will **unlock** screen orientation rotation.

For this tutorial, we will mock up a signature pad but only build out screen orientation functionality.

This `ScreenOrientation` plugin will work across the web, iOS, and Android platforms.

## Getting started

Clone <a href="https://github.com/ionic-enterprise/capacitor-plugin-tutorial" target="_blank">this repository</a> and check out the `start` branch. Run `npm install` at the root of the project.

> This tutorial uses `@ionic/react` to build the user interface. If you are not familiar with React or the Ionic Framework, that’s OK! The concepts covered apply to Capacitor apps using any TypeScript-enabled web framework.

Add both the iOS and Android platforms to the Capacitor app:

```bash
npm run build
npm install @capacitor/ios @capacitor/android
npx cap add ios
npx cap add android
npx cap sync
```

Now that we have a Capacitor app in place with native platforms added, we’re ready to move on to the first step of building a plugin: designing the API.
