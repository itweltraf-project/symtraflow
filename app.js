/* Symtraflow - Trafo Production Monitoring System Logic */

// ==========================================================================
// FORCE RESET ALL PREVIOUS DATA TO CLEAN EMPTY STATE
// ==========================================================================
const SYMTRAFLOW_STORAGE_RESET_KEY = 'SYMTRAFLOW_RESET_ALL_DATA_V20261021';
if (localStorage.getItem(SYMTRAFLOW_STORAGE_RESET_KEY) !== 'done') {
  const keysToReset = [
    'SYMTRAFLOW_ERP_SALES_ORDERS_V2',
    'SYMTRAFLOW_PT_PROJECTS',
    'SYMTRAFLOW_MONITORING_MATERIALS_V1',
    'SYMTRAFLOW_ORDERS_V1',
    'SYMTRAFLOW_PRJ1_UNITS_V1',
    'SYMTRAFLOW_PRJ2_UNITS_V1',
    'SYMTRAFLOW_UNITS_DATA_V7',
    'SYMTRAFLOW_UNITS_DATA',
    'SYMTRAFLOW_ERP_PRODUKSI_UNITS_V1',
    'SYMTRAFLOW_FAT_SCHEDULES_V3',
    'SYMTRAFLOW_FAT_SCHEDULES',
    'SYMTRAFLOW_ERP_SHIPMENTS_V1',
    'SYMTRAFLOW_HISTORY_LOGS'
  ];
  keysToReset.forEach(key => {
    try {
      localStorage.setItem(key, JSON.stringify([]));
    } catch(e){}
  });
  localStorage.setItem(SYMTRAFLOW_STORAGE_RESET_KEY, 'done');
}

// 11 Production Stages Definitions - Realtime Synchronized with Admin Master Data
let STAGES = [
  { id: 1, code: 'TANK MAKING', name: 'Tank Making', dept: 'Fabrikasi', icon: 'fa-box-open', cycle: '3 Hari' },
  { id: 2, code: 'CORE MAKING', name: 'Core Making', dept: 'Core Stacking', icon: 'fa-layer-group', cycle: '2 Hari' },
  { id: 3, code: 'COIL MAKING', name: 'Coil Making', dept: 'Winding', icon: 'fa-scroll', cycle: '4 Hari' },
  { id: 4, code: 'ASSEMBLY', name: 'Assembly', dept: 'Perakitan', icon: 'fa-wrench', cycle: '2 Hari' },
  { id: 5, code: 'CONNECTION', name: 'Connection', dept: 'Wiring & Tap', icon: 'fa-diagram-project', cycle: '1 Hari' },
  { id: 6, code: 'FINAL ASSEMBLY', name: 'Final Assembly', dept: 'Oven & Tanking', icon: 'fa-cubes', cycle: '2 Hari' },
  { id: 7, code: 'INTERNAL TEST', name: 'Internal Test', dept: 'Testing Lab', icon: 'fa-file-signature', cycle: '1 Hari' },
  { id: 8, code: 'FINISHING', name: 'Finishing', dept: 'Painting', icon: 'fa-spray-can', cycle: '2 Hari' },
  { id: 9, code: 'FAT', name: 'FAT', dept: 'Quality Control', icon: 'fa-clipboard-check', cycle: '1 Hari' },
  { id: 10, code: 'PUNCHLIST', name: 'Punchlist', dept: 'QC & Engineering', icon: 'fa-list-check', cycle: '1 Hari' },
  { id: 11, code: 'DELIVERY', name: 'Delivery', dept: 'Logistik', icon: 'fa-truck-fast', cycle: '1 Hari' }
];

function getStageDefaultIcon(step, name) {
  const n = (name || '').toLowerCase();
  if (n.includes('tank')) return 'fa-box-open';
  if (n.includes('core')) return 'fa-layer-group';
  if (n.includes('coil') || n.includes('winding')) return 'fa-scroll';
  if (n.includes('final')) return 'fa-cubes';
  if (n.includes('assembly') || n.includes('rakit')) return 'fa-wrench';
  if (n.includes('connect') || n.includes('wiring') || n.includes('tap')) return 'fa-diagram-project';
  if (n.includes('internal') || n.includes('test')) return 'fa-file-signature';
  if (n.includes('finish') || n.includes('paint')) return 'fa-spray-can';
  if (n.includes('fat')) return 'fa-clipboard-check';
  if (n.includes('punch')) return 'fa-list-check';
  if (n.includes('deliver') || n.includes('kirim') || n.includes('pack')) return 'fa-truck-fast';
  return 'fa-circle-dot';
}

function syncStagesFromMaster() {
  if (typeof window !== 'undefined' && window.SymtraSync) {
    try {
      const master = window.SymtraSync.getAllMasterData();
      if (master && Array.isArray(master.proses) && master.proses.length > 0) {
        STAGES.length = 0;
        master.proses.forEach((p, idx) => {
          STAGES.push({
            id: p.step || idx + 1,
            code: (p.code || p.name || `STAGE ${idx + 1}`).toUpperCase(),
            name: p.name || `Tahap ${idx + 1}`,
            dept: p.dept || '',
            desc: p.desc || '',
            cycle: p.cycle || '',
            icon: p.icon || getStageDefaultIcon(p.step || idx + 1, p.code || p.name)
          });
        });
      }
    } catch(e) {
      console.warn('Sync stages from master notice:', e);
    }
  }
}
syncStagesFromMaster();

// Sales Officers List & Avatars
const SALES_OFFICERS = [
  'I WAYAN EVA VERDIANA',
  'SHEVIRA INDRASWARI',
  'WILLI SYUKRAN',
  'CASSA VITA SARI',
  'KRESNA BUDI PRASETYA',
  'ELNIRA AINUNNISA',
  'AHMAD NURSEHA',
  'YOGI RAHMADANI SAPUTRA',
  'LUTHFAN ANDI PRADANA',
  'AURELLIA LAYLA MAHANI',
  'JHODY AIDO SAUT HUTAGALUNG',
  'KEYSHA ZARA ALIFA PANJAITAN'
];

const SALES_AVATARS = {
  'I WAYAN EVA VERDIANA': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  'SHEVIRA INDRASWARI': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  'WILLI SYUKRAN': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
  'CASSA VITA SARI': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
  'KRESNA BUDI PRASETYA': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
  'ELNIRA AINUNNISA': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100',
  'AHMAD NURSEHA': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100',
  'YOGI RAHMADANI SAPUTRA': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
  'LUTHFAN ANDI PRADANA': 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100',
  'AURELLIA LAYLA MAHANI': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
  'JHODY AIDO SAUT HUTAGALUNG': 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100',
  'KEYSHA ZARA ALIFA PANJAITAN': 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100'
};

function getSalesAvatar(name) {
  return SALES_AVATARS[name] || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100';
}

// Initial Orders Data (Empty by Default)
function getOrdersData() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_ORDERS_V1');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch(e){}
  return [];
}
function saveOrdersData(data) {
  try {
    localStorage.setItem('SYMTRAFLOW_ORDERS_V1', JSON.stringify(data));
    if (typeof window !== 'undefined' && window.SymtraSync) {
      window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
        action: 'ORDERS_UPDATED',
        desc: 'Antrean order monitoring diperbarui'
      });
    }
  } catch(e){}
}
const defaultOrdersData = [];

let orders = getOrdersData();

// Project 1 Units Data (Empty by Default)
function getPrj1Units() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_PRJ1_UNITS_V1');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch(e){}
  return [];
}
function savePrj1Units(data) {
  try {
    localStorage.setItem('SYMTRAFLOW_PRJ1_UNITS_V1', JSON.stringify(data));
  } catch(e){}
}
const defaultPrj1Units = [];

let prj1Units = getPrj1Units();

// Project 2 Units Data (Empty by Default)
function getPrj2Units() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_PRJ2_UNITS_V1');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch(e){}
  return [];
}
function savePrj2Units(data) {
  try {
    localStorage.setItem('SYMTRAFLOW_PRJ2_UNITS_V1', JSON.stringify(data));
  } catch(e){}
}
const defaultPrj2Units = [];

let prj2Units = getPrj2Units();

// PT Project Data — Hierarchy: PT Company → Project → Trafo Units
const defaultPTProjects = [];

let ptProjects = [];
try {
  const savedPT = localStorage.getItem('SYMTRAFLOW_PT_PROJECTS');
  let loadedPT = savedPT !== null ? JSON.parse(savedPT) : [];
  if (Array.isArray(loadedPT)) {
    // Filter out Pertamina, Pupuk Kaltim, and PLN
    ptProjects = loadedPT.filter(pt => {
      const name = (pt.pt || '').toUpperCase();
      const pid = (pt.id || '').toUpperCase();
      return !name.includes('PERTAMINA') && !name.includes('PUPUK') && !name.includes('KALTIM') && !name.includes('PLN') &&
             !pid.includes('PTM') && !pid.includes('PKT') && !pid.includes('PLN');
    });
  } else {
    ptProjects = [];
  }
} catch (e) {
  ptProjects = [];
}
try {
  localStorage.setItem('SYMTRAFLOW_PT_PROJECTS', JSON.stringify(ptProjects));
} catch (e) {}

function savePTProjects() {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_PT_PROJECTS', ptProjects, 'Pembaruan data PT Proyek & Unit Trafo');
    } else {
      localStorage.setItem('SYMTRAFLOW_PT_PROJECTS', JSON.stringify(ptProjects));
    }
    if (typeof window !== 'undefined' && window.SymtraSync) {
      window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
        action: 'PROJECTS_UPDATED',
        desc: 'Pembaruan data PT Proyek & Unit Trafo'
      });
    }
  } catch (err) {
    console.error('Gagal menyimpan PT Projects ke localStorage', err);
  }
}


// Activity Feed Log Data
let activityLogs = [
  {
    icon: 'amber',
    iconClass: 'fa-solid fa-gears',
    boldText: 'I WAYAN EVA VERDIANA memulai proses ASSEMBLY',
    subText: 'TRF-240522-001 • 10:10:24',
    time: '2 menit yang lalu'
  },
  {
    icon: 'green',
    iconClass: 'fa-solid fa-circle-check',
    boldText: 'SHEVIRA INDRASWARI menyelesaikan proses COIL MAKING',
    subText: 'TRF-240522-002 • 09:30:45',
    time: '52 menit yang lalu'
  },
  {
    icon: 'green',
    iconClass: 'fa-solid fa-circle-check',
    boldText: 'WILLI SYUKRAN menyelesaikan proses CORE MAKING',
    subText: 'TRF-240520-005 • 07:40:12',
    time: '2 jam yang lalu'
  },
  {
    icon: 'blue',
    iconClass: 'fa-solid fa-play',
    boldText: 'WILLI SYUKRAN memulai proses CONNECTION',
    subText: 'TRF-240521-003 • 08:10:33',
    time: '2 jam yang lalu'
  }
];

// Selected active state
let selectedOrder = orders[0];
let progressChartInstance = null;
let isSimulating = false;
let simulationTimer = null;

// ===== SIDEBAR TOGGLE & VISIBILITY =====
function toggleSidebarMenu() {
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (window.innerWidth <= 768) {
    if (sidebar && sidebar.classList.contains('mobile-open')) {
      closeMobileSidebar();
    } else {
      openMobileSidebar();
    }
  } else {
    // Desktop: on full-width dashboard, toggle sidebar drawer overlay
    if (document.body.classList.contains('dashboard-fullwidth')) {
      document.body.classList.toggle('sidebar-toggled');
      if (backdrop) {
        if (document.body.classList.contains('sidebar-toggled')) {
          backdrop.classList.add('active');
        } else {
          backdrop.classList.remove('active');
        }
      }
    } else {
      // On other modules, toggle desktop collapse
      document.body.classList.toggle('sidebar-desktop-collapsed');
    }
  }
}

function openMobileSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar)  sidebar.classList.add('mobile-open');
  if (backdrop) backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar)  sidebar.classList.remove('mobile-open');
  if (backdrop) backdrop.classList.remove('active');
  document.body.classList.remove('sidebar-toggled');
  document.body.style.overflow = '';
}

// Initialize Application on Page Load
document.addEventListener('DOMContentLoaded', () => {
  initClock();
  populateStepperOrderSelector();
  renderStepper(selectedOrder);
  renderOrdersTable();
  const initUnits = getUnitsData();
  if (initUnits.length > 0) {
    updateDetailPanel(initUnits[0]);
  } else {
    updateDetailPanel(null);
  }
  initProgressChart();
  renderActivityLogs();
  startStepperSlideshow();
  
  // Render Multi-Project View components
  renderProjectView(prj1Units, 'prj1TableBody', 'prj1GanttBody', 'prj1');
  renderProjectView(prj2Units, 'prj2TableBody', 'prj2GanttBody', 'prj2');

  // Render PT Projects View
  renderPTProjects();
  if (typeof renderProyekTable === 'function') renderProyekTable();
  if (typeof renderMaterialMonitoringTable === 'function') renderMaterialMonitoringTable();
  if (typeof getPORecapData === 'function') getPORecapData();

  // Force-clear login input fields to override browser autofill / saved credentials
  const clearLoginFields = () => {
    const u = document.getElementById('loginUsername');
    const p = document.getElementById('loginPassword');
    if (u) u.value = '';
    if (p) p.value = '';
  };
  clearLoginFields();
  setTimeout(clearLoginFields, 100);
  setTimeout(clearLoginFields, 300);

  // Auto-open Monitoring submenu on page load (default view is single-flow)
  const submenu = document.getElementById('submenuMonitoring');
  const menuBtn = document.getElementById('menuMonitoring');
  // Initialize Realtime Sync with Admin & Master Data
  initMonitoringRealtimeSync();
});

// Setup SymtraSync Realtime Listener in Monitoring Produksi
function initMonitoringRealtimeSync() {
  if (typeof window === 'undefined' || !window.SymtraSync) return;

  // 1. Initial Sync of Stages from Master Data
  syncStagesFromMaster();

  // 2. Subscribe to Master Data Updates from Portal Admin (Stages, Customers, Trafo, etc)
  window.SymtraSync.subscribe('master', (payload) => {
    console.log('⚡ Realtime Master Data received in Monitoring Produksi:', payload);
    syncStagesFromMaster();
    // Re-render components using stages
    if (typeof populateStepperOrderSelector === 'function') populateStepperOrderSelector();
    if (typeof selectedOrder !== 'undefined' && selectedOrder && typeof renderStepper === 'function') {
      renderStepper(selectedOrder);
    }
    if (typeof renderOrdersTable === 'function') renderOrdersTable();
    if (typeof renderPTProjects === 'function') renderPTProjects();
    if (typeof renderProyekTable === 'function') renderProyekTable();
    if (typeof renderERPProduksiTable === 'function') renderERPProduksiTable();
    if (typeof renderERPSalesOrdersTable === 'function') renderERPSalesOrdersTable();

    // Show toast notification
    if (typeof showActionNotification === 'function') {
      showActionNotification('⚡ Master data & tahapan proses disinkronkan secara realtime dari Portal Admin!', 'success');
    }
  });

  // 3. Subscribe to Admin Users & Permissions (RBAC) Updates
  window.SymtraSync.subscribe('users', (admins) => {
    console.log('⚡ Realtime Admin Users update received in Monitoring Produksi:', admins);
    if (typeof systemAccounts !== 'undefined' && Array.isArray(admins)) {
      const su = admins.find(a => a.role === 'Super Admin' || a.rolePreset === 'superadmin') || admins[0];
      const ad = admins.find(a => a.id !== su.id) || admins[1] || su;
      if (su) {
        systemAccounts.superadmin = {
          username: su.username,
          name: su.name,
          pass: su.pass,
          role: su.role,
          avatar: su.avatar || ''
        };
      }
      if (ad) {
        systemAccounts.admin = {
          username: ad.username,
          name: ad.name,
          pass: ad.pass,
          role: ad.role,
          avatar: ad.avatar || ''
        };
      }
    }
    if (typeof showActionNotification === 'function') {
      showActionNotification('⚡ Hak akses pengguna diperbarui secara realtime oleh Admin!', 'info');
    }
  });

  // 4. Subscribe to Production Data updates across tabs
  window.SymtraSync.subscribe('production', (payload) => {
    console.log('⚡ Realtime Production update received across tabs:', payload);
    reloadProductionDataFromStorage();
  });

  // 5. Connect to Global Cloud Realtime Database (Supabase) for cross-device & cross-user sync
  if (typeof window.SymtraGlobalSync !== 'undefined' && window.SymtraGlobalSync.isConfigured()) {
    console.log('☁️ Mengunduh pembaruan data global terbaru dari Supabase Cloud...');
    window.SymtraGlobalSync.loadAll().then(rows => {
      if (rows && rows.length > 0) {
        reloadProductionDataFromStorage();
        if (typeof showToast === 'function') {
          showToast(`☁️ Sinkronisasi Global Aktif: ${rows.length} data termutakhir dimuat dari Cloud!`);
        }
      }
    });

    window.SymtraGlobalSync.subscribeRealtime((key, data, updatedBy) => {
      console.log(`📡 Pembaruan Global Realtime diterima: [${key}] oleh ${updatedBy}`);
      reloadProductionDataFromStorage();
      if (typeof showToast === 'function') {
        showToast(`⚡ Pembaruan Realtime diterima dari ${updatedBy || 'user lain'}!`);
      }
    });
  }
}

function reloadProductionDataFromStorage() {
  try {
    orders = getOrdersData();
    prj1Units = getPrj1Units();
    prj2Units = getPrj2Units();
    
    const savedPT = localStorage.getItem('SYMTRAFLOW_PT_PROJECTS');
    if (savedPT) ptProjects = JSON.parse(savedPT);

    erpSalesOrders = getERPSalesOrders();
    erpProduksiUnits = getERPProduksiUnits();
    erpShipments = getERPShipments();

    if (typeof populateStepperOrderSelector === 'function') populateStepperOrderSelector();
    if (typeof selectedOrder !== 'undefined' && selectedOrder && typeof renderStepper === 'function') {
      renderStepper(selectedOrder);
    }
    if (typeof renderOrdersTable === 'function') renderOrdersTable();
    if (typeof renderPTProjects === 'function') renderPTProjects();
    if (typeof renderProyekTable === 'function') renderProyekTable();
    if (typeof renderERPProduksiTable === 'function') renderERPProduksiTable();
    if (typeof renderERPSalesOrdersTable === 'function') renderERPSalesOrdersTable();
    if (typeof renderFatCalendar === 'function') renderFatCalendar();
    if (typeof renderShipmentsTable === 'function') renderShipmentsTable();
    if (typeof updateStats === 'function') updateStats();
    if (typeof reloadPORecapFromStorage === 'function') reloadPORecapFromStorage();
  } catch(e) {
    console.error('Error reloading production data:', e);
  }
}

window.addEventListener('load', () => {
  const u = document.getElementById('loginUsername');
  const p = document.getElementById('loginPassword');
  if (u) u.value = '';
  if (p) p.value = '';
});

// Live Clock Updater
function initClock() {
  const clockEl = document.getElementById('liveClock');
  function updateTime() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const timeStr = now.toTimeString().split(' ')[0];
    if (clockEl) {
      clockEl.innerText = `${day} ${month} ${year} ${timeStr}`;
    }
  }
  updateTime();
  setInterval(updateTime, 1000);
}

// Populate Stepper Order Selector Dropdown
function populateStepperOrderSelector() {
  const select = document.getElementById('stepperOrderSelector');
  if (!select) return;
  const currentVal = selectedOrder ? selectedOrder.id : (select.value || '');
  select.innerHTML = '';
  orders.forEach((ord) => {
    const opt = document.createElement('option');
    opt.value = ord.id;
    opt.innerText = `[${ord.id}] ${ord.nama} - ${ord.kapasitas} (${ord.progress}%)`;
    if (ord.id === currentVal) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });
}

// User selects an order from the dropdown
function onSelectStepperOrder(orderId) {
  const found = orders.find(o => o.id === orderId);
  if (found) {
    selectedOrder = found;
    renderStepper(selectedOrder, true);
    renderOrdersTable();
    updateDetailPanel(selectedOrder);
    resetStepperTimer();
    showToast(`🔍 Menampilkan flow: ${found.id} - ${found.nama}`);
  }
}

// Next & Previous Slide Handlers
function nextStepperSlide() {
  if (!orders || orders.length === 0) return;
  const currIdx = orders.findIndex(o => o.id === selectedOrder.id);
  const nextIdx = (currIdx + 1) % orders.length;
  selectedOrder = orders[nextIdx];
  renderStepper(selectedOrder, true);
  renderOrdersTable();
  updateDetailPanel(selectedOrder);
  resetStepperTimer();
}

function prevStepperSlide() {
  if (!orders || orders.length === 0) return;
  const currIdx = orders.findIndex(o => o.id === selectedOrder.id);
  const prevIdx = (currIdx - 1 + orders.length) % orders.length;
  selectedOrder = orders[prevIdx];
  renderStepper(selectedOrder, true);
  renderOrdersTable();
  updateDetailPanel(selectedOrder);
  resetStepperTimer();
}

// Slideshow Engine (5-Second Interval)
let isStepperSlideshowActive = true;
let stepperTimerTick = null;
let stepperTimerElapsedMs = 0;
const STEPPER_SLIDE_DURATION_MS = 5000;
const STEPPER_TICK_INTERVAL_MS = 100;

function startStepperSlideshow() {
  stopStepperSlideshow();
  if (!document.getElementById('flowStepperGrid')) return;
  isStepperSlideshowActive = true;
  updateSlideshowBtnUI();

  stepperTimerTick = setInterval(() => {
    if (!isStepperSlideshowActive) return;
    stepperTimerElapsedMs += STEPPER_TICK_INTERVAL_MS;
    const pct = Math.min(100, (stepperTimerElapsedMs / STEPPER_SLIDE_DURATION_MS) * 100);
    const bar = document.getElementById('slideshowTimerProgress');
    if (bar) bar.style.width = `${pct}%`;

    if (stepperTimerElapsedMs >= STEPPER_SLIDE_DURATION_MS) {
      stepperTimerElapsedMs = 0;
      nextStepperSlide();
    }
  }, STEPPER_TICK_INTERVAL_MS);
}

function stopStepperSlideshow() {
  if (stepperTimerTick) {
    clearInterval(stepperTimerTick);
    stepperTimerTick = null;
  }
}

function resetStepperTimer() {
  stepperTimerElapsedMs = 0;
  const bar = document.getElementById('slideshowTimerProgress');
  if (bar) bar.style.width = '0%';
}

function toggleStepperSlideshow() {
  isStepperSlideshowActive = !isStepperSlideshowActive;
  updateSlideshowBtnUI();
  if (isStepperSlideshowActive) {
    showToast('▶️ Slideshow Flow Trafo (5 detik) Aktif');
  } else {
    showToast('⏸️ Slideshow Flow Trafo Dijeda');
    const bar = document.getElementById('slideshowTimerProgress');
    if (bar) bar.style.width = '0%';
  }
}

function updateSlideshowBtnUI() {
  const btn = document.getElementById('btnToggleSlideshow');
  const icon = document.getElementById('slideshowIcon');
  const txt = document.getElementById('slideshowText');
  if (!btn) return;

  if (isStepperSlideshowActive) {
    btn.style.background = '#e0e7ff';
    btn.style.color = '#3730a3';
    if (icon) icon.className = 'fa-solid fa-pause';
    if (txt) txt.innerText = 'Slide (5s)';
    btn.title = 'Klik untuk Menjeda Slideshow Otomatis';
  } else {
    btn.style.background = '#f1f5f9';
    btn.style.color = '#64748b';
    if (icon) icon.className = 'fa-solid fa-play';
    if (txt) txt.innerText = 'Slide: Jeda';
    btn.title = 'Klik untuk Memutar Slideshow Otomatis (5s)';
  }
}

// Render Horizontal 11-Stepper Pipeline (Image 1 top section)
function renderStepper(order, animate = false) {
  if (!order) return;
  const container = document.getElementById('flowStepperGrid');
  if (!container) return;
  
  container.innerHTML = '';

  // Trigger smooth slide animation
  if (animate) {
    container.classList.remove('slide-anim');
    void container.offsetWidth; // trigger reflow
    container.classList.add('slide-anim');
  }

  // Update Stepper Header Badges & Info Strip
  const activeBadge = document.getElementById('stepperActiveBadge');
  if (activeBadge) {
    activeBadge.innerText = order.id;
    let badgeClass = 'badge-assembly';
    if (order.status === 'SELESAI') badgeClass = 'badge-selesai';
    else if (order.status === 'CONNECTION') badgeClass = 'badge-connection';
    else if (order.status === 'TANK MAKING') badgeClass = 'badge-tank';
    else if (order.status === 'CORE MAKING') badgeClass = 'badge-core';
    activeBadge.className = `badge-status ${badgeClass}`;
  }

  const stripName = document.getElementById('stripTrafoName');
  const stripCap = document.getElementById('stripKapasitas');
  const stripVolt = document.getElementById('stripTegangan');
  const stripOp = document.getElementById('stripOperator');
  const stripDead = document.getElementById('stripDeadline');
  const stripPct = document.getElementById('stripProgressPct');
  const stripBar = document.getElementById('stripProgressBar');

  if (stripName) stripName.innerText = `${order.nama} (${order.status})`;
  if (stripCap) stripCap.innerText = order.kapasitas;
  if (stripVolt) stripVolt.innerText = order.tegangan;
  if (stripOp) stripOp.innerText = order.operator;
  if (stripDead) stripDead.innerText = order.deadline;
  if (stripPct) stripPct.innerText = `${order.progress}%`;
  if (stripBar) {
    stripBar.style.width = `${order.progress}%`;
    stripBar.style.backgroundColor = order.progress === 100 ? '#10b981' : 'var(--color-primary)';
  }

  // Sync Dropdown selector
  const selector = document.getElementById('stepperOrderSelector');
  if (selector && selector.value !== order.id) {
    selector.value = order.id;
  }

  // Sync Slideshow Counter
  const counter = document.getElementById('slideshowCounter');
  if (counter && orders.length > 0) {
    const curIdx = orders.findIndex(o => o.id === order.id);
    counter.innerText = `${curIdx !== -1 ? curIdx + 1 : 1}/${orders.length}`;
  }

  STAGES.forEach((stage, idx) => {
    let cardStatusClass = 'waiting';
    let statusPillText = 'Menunggu';
    let metaHTML = `<span>-</span><span>-</span>`;

    if (idx < order.currentStageIndex) {
      cardStatusClass = 'finished';
      statusPillText = '<i class="fa-solid fa-circle-check"></i> Selesai';
      const stageLog = order.timeline && order.timeline[idx];
      metaHTML = `
        <span>${stageLog ? stageLog.time : '22/05'}</span>
        <span class="step-operator">Sales: ${stageLog ? stageLog.operator.split(' ')[0] : 'Sales'}</span>
      `;
    } else if (idx === order.currentStageIndex) {
      cardStatusClass = 'active-process';
      statusPillText = '<i class="fa-solid fa-spinner fa-spin"></i> Proses';
      const stageLog = order.timeline && order.timeline[idx];
      metaHTML = `
        <span>${stageLog ? stageLog.time : 'Mulai: 10:10'}</span>
        <span class="step-operator" style="color: var(--color-process-text);">Sales: ${order.operator}</span>
      `;
    } else {
      cardStatusClass = 'waiting';
      statusPillText = 'Menunggu';
      metaHTML = `<span>Menunggu</span><span>-</span>`;
    }

    const stepCard = document.createElement('div');
    stepCard.className = `step-card ${cardStatusClass}`;
    stepCard.innerHTML = `
      <div class="step-number">${idx + 1}.</div>
      <div class="step-icon-box">
        <i class="fa-solid ${stage.icon}"></i>
      </div>
      <div class="step-title">${stage.code}</div>
      <div class="step-status-pill">${statusPillText}</div>
      <div class="step-meta">
        ${metaHTML}
      </div>
    `;

    stepCard.addEventListener('click', () => {
      showToast(`[${order.id}] Tahapan ${stage.code}: Sales Officer ${order.operator} (${order.progress}%)`);
    });

    container.appendChild(stepCard);
  });
}

// Render Orders Table in Monitoring Produksi (Synchronized with Unified Units Data)
function renderOrdersTable(filteredList = null) {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const units = filteredList || getUnitsData();
  if (units.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:30px; color:#94a3b8;">Tidak ada data unit yang sesuai.</td></tr>`;
    return;
  }

  let activeUnit = units.find(u => u.unitId === activeMonitoringUnitId) || units[0];
  if (activeUnit) activeMonitoringUnitId = activeUnit.unitId;

  units.forEach((ord) => {
    recomputeUnitProgress(ord);
    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';
    if (ord.unitId === activeMonitoringUnitId) {
      tr.className = 'selected';
    }

    let badgeClass = 'badge-assembly';
    if (ord.status === 'Selesai') badgeClass = 'badge-selesai';
    else if (ord.status === 'Belum Mulai') badgeClass = 'badge-belum';
    else badgeClass = 'badge-assembly';

    tr.innerHTML = `
      <td class="order-code">${ord.soNumber}</td>
      <td style="font-weight: 800; color: #2563eb;">${ord.unitId}</td>
      <td style="font-weight: 700; color: #0f172a;">${ord.customer}</td>
      <td style="font-weight: 600;">${ord.capacity}</td>
      <td>${ord.voltage}</td>
      <td><span class="badge-status ${badgeClass}">${ord.status}</span></td>
      <td>
        <div class="table-progress-cell">
          <span class="progress-pct-label">${ord.progress}%</span>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill ${ord.progress === 100 ? 'success' : ''}" style="width: ${ord.progress}%;"></div>
          </div>
        </div>
      </td>
      <td class="deadline-alert">${ord.targetDate}</td>
      <td>
        <div class="operator-cell">
          <img src="${getSalesAvatar(ord.pic)}" class="operator-avatar">
          <span>${ord.pic}</span>
        </div>
      </td>
    `;

    tr.addEventListener('click', () => {
      activeMonitoringUnitId = ord.unitId;
      renderOrdersTable();
      updateDetailPanel(ord);
    });

    tbody.appendChild(tr);
  });

  updateMonitoringKPICards();
  if (activeUnit) updateDetailPanel(activeUnit);
}

// Update Detail Order Side Panel in Monitoring Produksi
function updateDetailPanel(ord) {
  if (!ord) {
    const idEl = document.getElementById('detailOrderId');
    if (idEl) idEl.innerText = '-';
    const badgeEl = document.getElementById('detailStatusBadge');
    if (badgeEl) {
      badgeEl.innerText = '-';
      badgeEl.className = 'badge-status badge-belum';
    }
    const namaEl = document.getElementById('detailNamaTrafo');
    if (namaEl) namaEl.innerText = ': -';
    const capEl = document.getElementById('detailKapasitas');
    if (capEl) capEl.innerText = ': -';
    const voltEl = document.getElementById('detailTegangan');
    if (voltEl) voltEl.innerText = ': -';
    const mulaiEl = document.getElementById('detailMulai');
    if (mulaiEl) mulaiEl.innerText = ': -';
    const deadEl = document.getElementById('detailDeadline');
    if (deadEl) deadEl.innerText = ': -';
    const statusEl = document.getElementById('detailStatusSaatIni');
    if (statusEl) statusEl.innerText = ': -';
    const pctEl = document.getElementById('detailProgressPct');
    if (pctEl) pctEl.innerText = '0%';
    const barEl = document.getElementById('detailProgressBar');
    if (barEl) barEl.style.width = '0%';
    const timelineContainer = document.getElementById('timelineProsesList');
    if (timelineContainer) {
      timelineContainer.innerHTML = '<div style="text-align:center; padding:24px 10px; color:#94a3b8; font-size:11.5px;">Belum ada trafo yang dipilih</div>';
    }
    return;
  }
  recomputeUnitProgress(ord);

  const idEl = document.getElementById('detailOrderId');
  if (idEl) idEl.innerText = `${ord.unitId} (${ord.soNumber})`;
  
  const badgeEl = document.getElementById('detailStatusBadge');
  if (badgeEl) {
    badgeEl.innerText = ord.status;
    badgeEl.className = `badge-status ${ord.status === 'Selesai' ? 'badge-selesai' : ord.status === 'Belum Mulai' ? 'badge-belum' : 'badge-assembly'}`;
  }

  const namaEl = document.getElementById('detailNamaTrafo');
  if (namaEl) namaEl.innerText = `: ${ord.customer}`;
  const capEl = document.getElementById('detailKapasitas');
  if (capEl) capEl.innerText = `: ${ord.capacity}`;
  const voltEl = document.getElementById('detailTegangan');
  if (voltEl) voltEl.innerText = `: ${ord.voltage}`;
  const mulaiEl = document.getElementById('detailMulai');
  if (mulaiEl) mulaiEl.innerText = `: ${ord.orderDate}`;
  const deadEl = document.getElementById('detailDeadline');
  if (deadEl) deadEl.innerText = `: ${ord.targetDate}`;
  const statusEl = document.getElementById('detailStatusSaatIni');
  if (statusEl) statusEl.innerText = `: ${ord.status} (${ord.progress}%)`;
  
  const opEl = document.getElementById('detailOperator');
  if (opEl) {
    opEl.innerHTML = `
      <img src="${getSalesAvatar(ord.pic)}" class="operator-avatar"> ${ord.pic}
    `;
  }

  const pctEl = document.getElementById('detailProgressPct');
  if (pctEl) pctEl.innerText = `${ord.progress}%`;
  const barEl = document.getElementById('detailProgressBar');
  if (barEl) barEl.style.width = `${ord.progress}%`;

  // Update Vertical Timeline
  const timelineContainer = document.getElementById('timelineProsesList');
  if (!timelineContainer) return;
  timelineContainer.innerHTML = '';

  const allStages = [
    ...(ord.electricalStages || []).map(s => ({ ...s, cat: 'Elec' })),
    ...(ord.mechanicalStages || []).map(s => ({ ...s, cat: 'Mech' }))
  ];

  allStages.forEach((item) => {
    const timeRow = document.createElement('div');
    const isDone = item.status === 'Selesai';
    const isProcess = item.status === 'Proses';
    timeRow.className = `timeline-item ${isDone ? 'finished' : isProcess ? 'process' : 'waiting'}`;

    timeRow.innerHTML = `
      <span class="timeline-dot"></span>
      <span class="timeline-stage-name"><strong style="color:#2563eb; font-size:10px; margin-right:4px;">[${item.cat}]</strong>${item.name}</span>
      <span class="timeline-stage-status">${item.status}</span>
      <div class="timeline-meta">
        <div>${item.date || '-'}</div>
        <div style="font-size: 9px; font-weight: 600;">${item.pic || '-'}</div>
      </div>
    `;
    timelineContainer.appendChild(timeRow);
  });
}

function updateMonitoringKPICards() {
  const units = getUnitsData();
  const total = units.length;
  const selesai = units.filter(u => u.status === 'Selesai').length;
  const proses = units.filter(u => u.status === 'Dalam Proses' || u.status === 'Proses').length;
  const belum = units.filter(u => u.status === 'Belum Mulai').length;
  const avg = total > 0 ? Math.round(units.reduce((acc, u) => acc + (u.progress || 0), 0) / total) : 0;

  const elTotal = document.getElementById('kpiTotalOrder');
  const elSelesai = document.getElementById('kpiSelesai');
  const elSelesaiPct = document.getElementById('kpiSelesaiPct');
  const elProses = document.getElementById('kpiProses');
  const elProsesPct = document.getElementById('kpiProsesPct');
  const elBelum = document.getElementById('kpiBelum');
  const elBelumPct = document.getElementById('kpiBelumPct');
  const elAvg = document.getElementById('kpiAvgProgress');

  if (elTotal) elTotal.innerText = total;
  if (elSelesai) elSelesai.innerText = selesai;
  if (elSelesaiPct) elSelesaiPct.innerText = `Order (${total > 0 ? Math.round((selesai/total)*100) : 0}%)`;
  if (elProses) elProses.innerText = proses;
  if (elProsesPct) elProsesPct.innerText = `Order (${total > 0 ? Math.round((proses/total)*100) : 0}%)`;
  if (elBelum) elBelum.innerText = belum;
  if (elBelumPct) elBelumPct.innerText = `Order (${total > 0 ? Math.round((belum/total)*100) : 0}%)`;
  if (elAvg) elAvg.innerText = `${avg}%`;
}

function filterOrders() {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const units = getUnitsData();
  if (!query) {
    renderOrdersTable(units);
    return;
  }
  const filtered = units.filter(u =>
    u.unitId.toLowerCase().includes(query) ||
    u.soNumber.toLowerCase().includes(query) ||
    u.customer.toLowerCase().includes(query) ||
    u.capacity.toLowerCase().includes(query) ||
    u.pic.toLowerCase().includes(query) ||
    u.status.toLowerCase().includes(query)
  );
  renderOrdersTable(filtered);
}

// Initialize Chart.js Progress Graph
function initProgressChart() {
  const ctx = document.getElementById('progressChart');
  if (!ctx) return;

  progressChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00'],
      datasets: [{
        label: 'Rata-rata Progress (%)',
        data: [20, 38, 40, 68, 67, 72, 75],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#ffffff',
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0b132b',
          titleFont: { family: 'Plus Jakarta Sans', size: 12 },
          bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
          padding: 10,
          displayColors: false,
          callbacks: {
            label: function(context) {
              return `Rata-rata Progress: ${context.raw}%`;
            }
          }
        }
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            callback: value => value + '%',
            font: { family: 'Plus Jakarta Sans', size: 10 },
            color: '#94a3b8'
          },
          grid: { color: '#f1f5f9' }
        },
        x: {
          ticks: {
            font: { family: 'Plus Jakarta Sans', size: 10 },
            color: '#94a3b8'
          },
          grid: { display: false }
        }
      }
    }
  });
}

// Render Activity Log Feed
function renderActivityLogs() {
  const feed = document.getElementById('activityFeed');
  if (!feed) return;
  feed.innerHTML = '';

  activityLogs.forEach((log) => {
    const item = document.createElement('div');
    item.className = 'activity-item';
    item.innerHTML = `
      <div class="activity-icon ${log.icon}">
        <i class="${log.iconClass}"></i>
      </div>
      <div class="activity-content">
        <div class="activity-text"><span class="activity-bold">${log.boldText}</span></div>
        <div class="activity-sub">${log.subText}</div>
      </div>
      <span class="activity-time">${log.time}</span>
    `;
    feed.appendChild(item);
  });

  // Render Horizontal Activity items for Multi-project view
  const horizRow = document.getElementById('activityHorizontalRow');
  if (horizRow) {
    horizRow.innerHTML = '';
    activityLogs.slice(0, 3).forEach((log) => {
      const card = document.createElement('div');
      card.style.cssText = 'background: #f8fafc; padding: 10px; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 11px;';
      card.innerHTML = `
        <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">${log.boldText.split(' ')[0]} ${log.boldText.split(' ')[1]}</div>
        <div style="color: var(--text-muted); font-size: 10px;">${log.subText}</div>
        <div style="text-align: right; color: var(--color-primary); font-weight: 600; font-size: 9px; margin-top: 6px;">${log.time}</div>
      `;
      horizRow.appendChild(card);
    });
  }
}

// Render Multi-Project Matrix View (Image 2 Replica)
function renderProjectView(units, tableBodyId, ganttBodyId, prefix) {
  const tBody = document.getElementById(tableBodyId);
  const gBody = document.getElementById(ganttBodyId);
  if (!tBody || !gBody) return;

  tBody.innerHTML = '';
  gBody.innerHTML = '';

  units.forEach((unit) => {
    // Left Table row
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${unit.no}</td>
      <td class="order-code">${unit.id}</td>
      <td>${unit.cap}</td>
      <td>${unit.volt}</td>
      <td><span class="badge-status ${unit.badge}">${unit.status}</span></td>
      <td>
        <div class="table-progress-cell">
          <span class="progress-pct-label">${unit.progress}%</span>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill ${unit.progress === 100 ? 'success' : ''}" style="width: ${unit.progress}%;"></div>
          </div>
        </div>
      </td>
    `;
    
    tr.addEventListener('click', () => {
      document.getElementById(`${prefix}DetailId`).innerText = unit.id;
      document.getElementById(`${prefix}DetailStatus`).innerText = unit.status;
      document.getElementById(`${prefix}DetailStatus`).className = `badge-status ${unit.badge}`;
      document.getElementById(`${prefix}DetailCap`).innerText = `: ${unit.cap}`;
      document.getElementById(`${prefix}DetailVolt`).innerText = `: ${unit.volt}`;
      document.getElementById(`${prefix}DetailProg`).innerText = `: ${unit.progress}%`;
      document.getElementById(`${prefix}DetailStage`).innerText = `: ${unit.stageIdx + 1}. ${unit.status}`;
      document.getElementById(`${prefix}DetailOp`).innerHTML = `
        <img src="${getSalesAvatar(unit.operator)}" class="operator-avatar"> ${unit.operator}
      `;
      showToast(`Selected Unit ${unit.id}`);
    });

    tBody.appendChild(tr);

    // Right Gantt Matrix row (11 Columns)
    const gRow = document.createElement('div');
    gRow.className = 'gantt-row';

    // Track line
    let dotsHTML = '';
    for (let c = 1; c <= 11; c++) {
      let nodeClass = '';
      if (c < unit.startCol) {
        nodeClass = '';
      } else if (c >= unit.startCol && c < unit.endCol) {
        nodeClass = 'finished-node';
      } else if (c === unit.endCol) {
        nodeClass = unit.progress === 100 ? 'finished-node' : 'process-node active-node';
      }
      dotsHTML += `<div class="gantt-node-dot ${nodeClass}"></div>`;
    }

    // Horizontal bar calculation (left offset % and width %)
    const colWidth = 100 / 11;
    const lineLeft = (unit.startCol - 1) * colWidth + (colWidth / 2);
    const lineWidth = (unit.endCol - unit.startCol) * colWidth;
    const lineColorClass = unit.progress === 100 ? 'finished' : (unit.status === 'INTERNAL TEST' ? 'blue' : 'process');

    gRow.innerHTML = `
      <div class="gantt-track-bg"></div>
      <div class="gantt-span-line ${lineColorClass}" style="left: ${lineLeft}%; width: ${lineWidth}%;"></div>
      ${dotsHTML}
    `;

    gBody.appendChild(gRow);
  });
}

// Switch between Main Views (Overview, Multi-Project, Pengaturan, Project PT)
// Toggle sidebar Monitoring sub-menu accordion
function toggleMonitoringMenu() {
  const submenu = document.getElementById('submenuMonitoring');
  const menuBtn = document.getElementById('menuMonitoring');
  if (!submenu) return;
  const isOpen = submenu.classList.contains('open');
  submenu.classList.toggle('open', !isOpen);
  if (menuBtn) menuBtn.classList.toggle('open', !isOpen);
}

function switchView(viewName) {
  const viewSingle     = document.getElementById('viewSingleFlow');
  const viewMulti      = document.getElementById('viewMultiProject');
  const viewPengaturan = document.getElementById('viewPengaturan');
  const viewProjectPT  = document.getElementById('viewProjectPT');
  
  const tabSingle    = document.getElementById('tabSingleFlow');
  const tabMulti     = document.getElementById('tabMultiProject');
  const tabProjectPT = document.getElementById('tabProjectPT');

  const subMonitoring = document.getElementById('menuSubMonitoring');
  const subJadwal     = document.getElementById('menuSubJadwal');
  const subRiwayat    = document.getElementById('menuSubRiwayat');
  const subDetail     = document.getElementById('menuSubDetail');

  // Hide all sections first
  [viewSingle, viewMulti, viewPengaturan, viewProjectPT].forEach(v => v && v.classList.remove('active'));
  // Clear all submenu-item active states
  [tabSingle, tabMulti, tabProjectPT, subMonitoring, subJadwal, subRiwayat, subDetail].forEach(t => t && t.classList.remove('active'));

  const btnSingle = document.getElementById('btnSubSingleFlow');
  const btnMulti = document.getElementById('btnSubMultiGantt');
  const btnPT = document.getElementById('btnSubProjectPT');
  [btnSingle, btnMulti, btnPT].forEach(b => b && b.classList.remove('active'));

  const monitoringViews = ['single-flow', 'multi-project', 'project-pt'];

  // Auto open the produksi submenu when navigating to a monitoring/produksi view
  if (monitoringViews.includes(viewName)) {
    const submenu = document.getElementById('submenuProduksi') || document.getElementById('submenuMonitoring');
    const menuBtn = document.getElementById('menuProduksiParent') || document.getElementById('menuMonitoring');
    const arrow = document.getElementById('arrowProduksi') || document.getElementById('arrowMonitoring');
    if (submenu) submenu.classList.add('open');
    if (menuBtn) menuBtn.classList.add('open');
    if (arrow) arrow.style.transform = 'rotate(180deg)';
  }

  if (viewName === 'single-flow') {
    if (viewSingle) viewSingle.classList.add('active');
    if (tabSingle) tabSingle.classList.add('active');
    if (subMonitoring) subMonitoring.classList.add('active');
    if (btnSingle) btnSingle.classList.add('active');
  } else if (viewName === 'multi-project') {
    if (viewMulti) viewMulti.classList.add('active');
    if (tabMulti) tabMulti.classList.add('active');
    if (subJadwal) subJadwal.classList.add('active');
    if (btnMulti) btnMulti.classList.add('active');
  } else if (viewName === 'pengaturan') {
    if (viewPengaturan) viewPengaturan.classList.add('active');
    loadUserAccountsUI();
    if (typeof updateSupabaseStatusDisplay === 'function') updateSupabaseStatusDisplay();
  } else if (viewName === 'project-pt') {
    if (viewProjectPT) viewProjectPT.classList.add('active');
    if (tabProjectPT) tabProjectPT.classList.add('active');
    if (subRiwayat) subRiwayat.classList.add('active');
    if (btnPT) btnPT.classList.add('active');
    if (typeof renderPTProjects === 'function') renderPTProjects();
  }
}

// Filter Orders in Table & PT Projects
function filterOrders() {
  const query = (document.getElementById('ptSearchInput')?.value || document.getElementById('searchInput')?.value || '').toLowerCase().trim();

  // Filter hidden table if visible
  const rows = document.querySelectorAll('#ordersTableBody tr');
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = (!query || text.includes(query)) ? '' : 'none';
  });

  // Filter PT project cards and inner unit rows in Monitoring Produksi
  const ptCards = document.querySelectorAll('.pt-project-card, .completed-pt-card');
  ptCards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = (!query || text.includes(query)) ? '' : 'none';
  });
}

// Switch between Hierarchy, Riwayat, and Table views inside Monitoring Produksi
function switchMonitoringSubTab(tab) {
  const secTable = document.getElementById('monSectionTable');
  const secHier = document.getElementById('monSectionHierarchy');
  const secRiw = document.getElementById('monSectionRiwayat');
  const btnTable = document.getElementById('btnMonSubTable');
  const btnHier = document.getElementById('btnMonSubHierarchy');
  const btnRiw = document.getElementById('btnMonSubRiwayat');

  [secTable, secHier, secRiw].forEach(s => s && (s.style.display = 'none'));
  [btnTable, btnHier, btnRiw].forEach(b => b && (b.className = 'btn-secondary'));

  if (tab === 'riwayat') {
    if (secRiw) secRiw.style.display = 'block';
    if (btnRiw) btnRiw.className = 'btn-primary';
    if (typeof renderCompletedPTProjectsHistory === 'function') renderCompletedPTProjectsHistory();
    if (typeof updateRiwayatKPICounters === 'function') updateRiwayatKPICounters();
  } else if (tab === 'table') {
    if (secTable) secTable.style.display = 'block';
    if (btnTable) btnTable.className = 'btn-primary';
    renderOrdersTable();
  } else {
    // Default: hierarchy (PT cards matching reference image)
    if (secHier) secHier.style.display = 'block';
    if (btnHier) btnHier.className = 'btn-primary';
    renderPTProjects();
  }
}

// Generate PT Project Groups dynamically from unified getUnitsData()
function getPTProjectsFromUnitsData() {
  const units = getUnitsData();
  units.forEach(u => recomputeUnitProgress(u));

  const groups = [];
  const dynamicMap = new Map();
  units.forEach(u => {
    const cName = u.customer ? u.customer.trim() : 'Mitra Industri';
    if (!dynamicMap.has(cName)) dynamicMap.set(cName, []);
    dynamicMap.get(cName).push(u);
  });

  const palette = [
    { color: '#0284c7', bg: '#e0f2fe' }, // Blue Sky
    { color: '#7c3aed', bg: '#ede9fe' }, // Violet
    { color: '#ea580c', bg: '#ffedd5' }, // Amber Orange
    { color: '#059669', bg: '#d1fae5' }, // Emerald Green
    { color: '#db2777', bg: '#fce7f3' }, // Rose Pink
    { color: '#4f46e5', bg: '#e0e7ff' }  // Indigo
  ];

  let pIdx = 0;
  dynamicMap.forEach((uList, cName) => {
    const clean = cName.replace(/^(PT|CV|UD)\.?\s+/i, '').trim().toUpperCase();
    const ptShort = clean.split(/\s+/)[0] || 'MITRA';
    const slug = ptShort.replace(/[^A-Z0-9]/g, '') || 'PROYEK';
    const theme = palette[pIdx % palette.length];
    pIdx++;

    const firstU = uList[0] || {};
    groups.push({
      id: `PT-${slug}-01`,
      pt: cName,
      ptShort: ptShort,
      ptColor: theme.color,
      ptBg: theme.bg,
      project: `PENGADAAN TRAFO ${firstU.variant ? firstU.variant.toUpperCase() : 'DISTRIBUSI'}`,
      contract: `SO/${slug}/${new Date().getFullYear()}/001`,
      location: firstU.location || 'Site Pelanggan / Fabrikasi',
      startDate: firstU.orderDate || '01/05/2026',
      endDate: firstU.targetDate || '30/06/2026',
      units: uList
    });
  });

  // Only return groups that have at least 1 unit in active/production pipeline
  return groups.filter(pt => pt.units && pt.units.length > 0);
}

// Helper: Check if a unit is 100% completed
function isUnitDone(u) {
  if (!u) return false;
  if (u.status === 'Selesai') return true;
  if (u.progress >= 100) return true;
  if (u.electricalStages && u.electricalStages.length > 0 && u.electricalStages.every(s => s.status === 'Selesai') &&
      u.mechanicalStages && u.mechanicalStages.length > 0 && u.mechanicalStages.every(s => s.status === 'Selesai')) {
    return true;
  }
  return false;
}

// Render PT Projects View (In Monitoring Produksi & Project PT) - Exactly matching user reference image
// When all units of a PT are 100% completed, it automatically moves to Riwayat Produksi and disappears from active monitoring
function renderPTProjects() {
  const containers = [
    document.getElementById('ptProjectsContainerInMonitoring'),
    document.getElementById('ptProjectsContainer')
  ].filter(Boolean);

  if (containers.length === 0) return;

  const allProjectGroups = getPTProjectsFromUnitsData();

  // Filter Active vs Completed (100% finished units)
  const activeGroups = allProjectGroups.filter(pt => {
    const totalUnits = pt.units ? pt.units.length : 0;
    if (totalUnits === 0) return false;
    const selesai = pt.units.filter(isUnitDone).length;
    return !(selesai === totalUnits);
  });

  const completedGroups = allProjectGroups.filter(pt => {
    const totalUnits = pt.units ? pt.units.length : 0;
    if (totalUnits === 0) return false;
    const selesai = pt.units.filter(isUnitDone).length;
    return (selesai === totalUnits);
  });

  // Update notification banner in Monitoring if there are archived completed projects
  const noticeBanner = document.getElementById('monArchivedProjectsNotice');
  if (noticeBanner) {
    if (completedGroups.length > 0) {
      noticeBanner.style.display = 'block';
      const completedNames = completedGroups.map(p => `<strong>${p.pt}</strong> (${p.units.length} Unit)`).join(', ');
      noticeBanner.innerHTML = `
        <div style="background:linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%); border:1.5px solid #a7f3d0; border-radius:12px; padding:12px 18px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; box-shadow:0 1px 4px rgba(16,185,129,0.1);">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:36px; height:36px; border-radius:10px; background:#10b981; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;">
              <i class="fa-solid fa-box-archive"></i>
            </div>
            <div>
              <div style="font-size:13px; font-weight:800; color:#065f46;">
                ${completedGroups.length} Proyek PT Telah Selesai 100% & Tersimpan di Riwayat Produksi
              </div>
              <div style="font-size:11.5px; color:#047857; margin-top:2px;">
                Proyek: ${completedNames}. Kartu proyek otomatis diarsipkan dan tidak lagi muncul di monitoring aktif.
              </div>
            </div>
          </div>
          <button onclick="switchMonitoringSubTab('riwayat')" style="background:#10b981; color:#ffffff; border:none; padding:8px 16px; border-radius:8px; font-size:11.5px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 4px rgba(16,185,129,0.25); transition:all 0.2s;">
            <i class="fa-solid fa-clock-rotate-left"></i> Buka Riwayat Produksi
          </button>
        </div>
      `;
    } else {
      noticeBanner.style.display = 'none';
      noticeBanner.innerHTML = '';
    }
  }

  containers.forEach(container => {
    container.innerHTML = '';

    if (activeGroups.length === 0) {
      if (completedGroups.length > 0) {
        container.innerHTML = `
          <div style="text-align:center; padding:48px 24px; background:#ffffff; border-radius:16px; border:2px dashed #cbd5e1; color:#64748b; margin-bottom:20px;">
            <div style="width:56px; height:56px; border-radius:50%; background:#ecfdf5; color:#10b981; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; font-size:26px;">
              <i class="fa-solid fa-circle-check"></i>
            </div>
            <div style="font-size:17px; font-weight:800; color:#0f172a; margin-bottom:6px;">Semua Proyek Perusahaan (PT) Selesai 100%!</div>
            <div style="font-size:12.5px; color:#64748b; max-width:540px; margin:0 auto 16px; line-height:1.5;">
              Seluruh unit trafo untuk proyek PT yang ada telah berstatus selesai dan secara otomatis diarsipkan ke dalam <strong>Riwayat Produksi</strong>.
            </div>
            <button onclick="switchMonitoringSubTab('riwayat')" class="btn-primary" style="font-size:12px; padding:9px 20px; display:inline-flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-clock-rotate-left"></i> Lihat Arsip di Riwayat Produksi
            </button>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div style="text-align:center; padding:48px 24px; background:#ffffff; border-radius:16px; border:2px dashed #cbd5e1; color:#64748b; margin-bottom:20px;">
            <div style="width:60px; height:60px; border-radius:50%; background:#f8fafc; color:#94a3b8; display:flex; align-items:center; justify-content:center; margin:0 auto 14px; font-size:26px; border:1px solid #e2e8f0;">
              <i class="fa-solid fa-boxes-stacked"></i>
            </div>
            <div style="font-size:16px; font-weight:800; color:#0f172a; margin-bottom:6px;">Belum Ada Proyek Perusahaan (PT) di Monitoring Produksi</div>
            <div style="font-size:12.5px; color:#64748b; max-width:520px; margin:0 auto 18px; line-height:1.5;">
              Monitoring produksi saat ini kosong. Anda dapat menambahkan proyek PT baru secara manual atau membuat dan memproses Sales Order baru.
            </div>
            <button onclick="openAddProjectModal()" class="btn-primary" style="font-size:12px; padding:9px 20px; display:inline-flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-building-circle-plus"></i> Tambah Proyek PT Baru
            </button>
          </div>
        `;
      }
      return;
    }

    activeGroups.forEach(pt => {
      const totalUnits = pt.units.length;
      const selesai    = pt.units.filter(isUnitDone).length;
      const proses     = pt.units.filter(u => !isUnitDone(u) && u.status !== 'Belum Mulai' && u.progress > 0).length;
      const belumMulai = pt.units.filter(u => !isUnitDone(u) && (u.status === 'Belum Mulai' || u.progress === 0)).length;
      const avgProgress = totalUnits > 0 ? Math.round(pt.units.reduce((s, u) => s + (u.progress || 0), 0) / totalUnits) : 0;

      // Rows for each trafo unit (Using unified units data & openFullDetailModal in read-only mode)
      const unitRows = pt.units.map((u, idx) => {
        recomputeUnitProgress(u);
        const barColor = u.progress === 100 ? '#10b981' : (u.progress >= 50 ? '#f59e0b' : (u.progress > 0 ? '#3b82f6' : '#cbd5e1'));

        // Determine Status Proses Produksi badge
        let statusBadgeClass = 'badge-assembly';
        let statusBadgeText = u.status || 'Proses Produksi';
        let statusBadgeIcon = 'fa-solid fa-industry';

        if (u.status === 'Selesai' || u.progress === 100) {
          statusBadgeClass = 'badge-selesai';
          statusBadgeText = 'Selesai (100%)';
          statusBadgeIcon = 'fa-solid fa-circle-check';
        } else if (u.status === 'Belum Mulai' || u.progress === 0) {
          statusBadgeClass = 'badge-belum';
          statusBadgeText = 'Belum Mulai';
          statusBadgeIcon = 'fa-regular fa-clock';
        } else {
          statusBadgeClass = 'badge-produksi';
          statusBadgeText = 'Proses Produksi';
          statusBadgeIcon = 'fa-solid fa-gears';
        }

        return `
          <tr style="border-bottom: 1px solid #f1f5f9; transition: background 0.15s ease;">
            <td style="font-weight:700; color:#64748b; text-align:center; padding:12px 14px;">${idx + 1}</td>
            <td style="padding:12px 14px; font-weight:800; color:#0f172a;">
              <span style="font-size:11.5px; font-weight:800; color:#1e293b; background:#f1f5f9; padding:4px 8px; border-radius:6px; border:1px solid #e2e8f0; display:inline-block;">
                ${u.soNumber || '-'}
              </span>
            </td>
            <td style="padding:12px 14px;">
              <button class="so-unit-badge" onclick="event.stopPropagation(); openFullDetailModal('${u.unitId}')" title="Klik untuk membuka detail unit">
                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;"></i> ${u.unitId}
              </button>
            </td>
            <td style="padding:12px 14px;">
              <div style="font-weight:800; color:#0f172a; font-size:12px;">${u.capacity}</div>
              <div style="font-size:10.5px; color:#64748b; font-weight:600;">${u.variant || 'Distribusi'}</div>
            </td>
            <td style="padding:12px 14px;">
              <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-start;">
                <span class="badge-status ${statusBadgeClass}" style="display:inline-flex; align-items:center; gap:5px; font-size:10.5px; padding:3px 9px; border-radius:6px;">
                  <i class="${statusBadgeIcon}"></i> ${statusBadgeText}
                </span>
                <span style="font-size:10.5px; color:#2563eb; font-weight:700; display:inline-flex; align-items:center; gap:4px;" title="Tahapan proses pengerjaan saat ini">
                  <i class="fa-solid fa-layer-group" style="font-size:9.5px; color:#3b82f6;"></i> ${u.currentStageName || 'Dalam Proses'}
                </span>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <span style="color:#334155; font-size:11.5px; display:inline-flex; align-items:center; gap:5px;">
                <i class="fa-regular fa-calendar" style="color:#16a34a;"></i> ${u.orderDate || '01/05/2024'}
              </span>
            </td>
            <td style="padding:12px 14px;">
              <div style="display:flex; align-items:center; gap:8px; min-width:130px;">
                <div style="flex:1; background:#f1f5f9; border-radius:999px; height:7px; overflow:hidden;">
                  <div style="height:100%; width:${u.progress}%; background:${barColor}; border-radius:999px; transition:width 0.4s;"></div>
                </div>
                <span style="font-size:11.5px; font-weight:800; color:${barColor}; min-width:32px;">${u.progress}%</span>
              </div>
            </td>
            <td style="color:#64748b; font-size:11.5px; padding:12px 14px;">${u.targetDate || '20/06/2024'}</td>
            <td style="font-size:11.5px; color:#334155; font-weight:700; padding:12px 14px; text-transform:uppercase;">${u.pic || 'I WAYAN EVA VERDIANA'}</td>
            <td style="text-align:center; white-space:nowrap; padding:12px 14px;">
              <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
                <button class="btn-detail-pill" onclick="event.stopPropagation(); openFullDetailModal('${u.unitId}')" title="Lihat Detail Trafo (Mode Pantau: Electrical & Mechanical)">
                  <i class="fa-regular fa-eye"></i> Detail
                </button>
                <button class="btn-del-pill" onclick="event.stopPropagation(); deleteTrafoUnit('${pt.id}', '${u.unitId}')" title="Hapus Unit Trafo">
                  <i class="fa-regular fa-trash-can"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');

      const card = document.createElement('div');
      card.className = 'pt-project-card';
      card.id = `ptCard_${pt.id}`;
      card.setAttribute('data-customer', pt.pt);
      card.style.marginBottom = '22px';
      card.innerHTML = `
        <!-- PT Header Bar - Green matching reference image -->
        <div style="background: ${pt.ptColor || '#16a34a'}; border-radius: 16px 16px 0 0; padding: 16px 24px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="background:#ffffff; color:${pt.ptColor || '#16a34a'}; font-weight:800; font-size:16px; padding:6px 14px; border-radius:10px; box-shadow:0 1px 3px rgba(0,0,0,0.1); letter-spacing:0.5px;">
              ${pt.ptShort}
            </div>
            <div>
              <div style="font-size:20px; font-weight:800; color:#ffffff; letter-spacing:0.2px;">
                ${pt.pt}
              </div>
              <div style="font-size:11.5px; color:rgba(255,255,255,0.85); font-weight:600; margin-top:2px;">
                ${pt.project} • ${pt.contract}
              </div>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <div style="background:rgba(255,255,255,0.18); border-radius:10px; padding:6px 14px; text-align:center; min-width:62px;">
              <div style="font-size:18px; font-weight:800; color:#ffffff; line-height:1.2;">${totalUnits}</div>
              <div style="font-size:8.5px; font-weight:700; color:rgba(255,255,255,0.85); text-transform:uppercase; letter-spacing:0.5px;">TOTAL UNIT</div>
            </div>
            <div style="background:rgba(255,255,255,0.18); border-radius:10px; padding:6px 14px; text-align:center; min-width:62px;">
              <div style="font-size:18px; font-weight:800; color:#86efac; line-height:1.2;">${selesai}</div>
              <div style="font-size:8.5px; font-weight:700; color:rgba(255,255,255,0.85); text-transform:uppercase; letter-spacing:0.5px;">SELESAI</div>
            </div>
            <div style="background:rgba(255,255,255,0.18); border-radius:10px; padding:6px 14px; text-align:center; min-width:62px;">
              <div style="font-size:18px; font-weight:800; color:#fde047; line-height:1.2;">${proses}</div>
              <div style="font-size:8.5px; font-weight:700; color:rgba(255,255,255,0.85); text-transform:uppercase; letter-spacing:0.5px;">ON PROCESS</div>
            </div>
            <div style="background:rgba(255,255,255,0.18); border-radius:10px; padding:6px 14px; text-align:center; min-width:62px;">
              <div style="font-size:18px; font-weight:800; color:#ffffff; line-height:1.2;">${belumMulai}</div>
              <div style="font-size:8.5px; font-weight:700; color:rgba(255,255,255,0.85); text-transform:uppercase; letter-spacing:0.5px;">BELUM MULAI</div>
            </div>

            <!-- Action: Complete all units (100%) to trigger archive -->
            <button onclick="completeAllUnitsInPTProject('${pt.id}')" style="background:#10b981; border:1px solid #34d399; color:#ffffff; font-size:11px; font-weight:700; padding:8px 14px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 4px rgba(16,185,129,0.25); transition:all 0.2s;" title="Tandai seluruh unit selesai (100%) dan otomatis simpan ke Riwayat Produksi">
              <i class="fa-solid fa-flag-checkered"></i> Selesaikan Proyek (100%)
            </button>
            <button onclick="openAddTrafoModal('${pt.id}')" style="background:rgba(255,255,255,0.22); border:1px solid rgba(255,255,255,0.45); color:#ffffff; font-size:11px; font-weight:700; padding:8px 14px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:all 0.2s;">
              <i class="fa-solid fa-circle-plus"></i> Tambah Trafo
            </button>
            <button onclick="deletePTProject('${pt.id}')" style="background:rgba(0,0,0,0.18); border:1px solid rgba(255,255,255,0.25); color:#fee2e2; font-size:11px; font-weight:700; padding:8px 14px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:all 0.2s;">
              <i class="fa-regular fa-trash-can"></i> Hapus Proyek PT
            </button>
          </div>
        </div>

        <!-- Progress Total Bar Strip -->
        <div style="background:#eafaf1; padding:12px 24px; border-bottom:1px solid #d1fae5; display:flex; align-items:center; gap:16px;">
          <div style="font-size:11px; font-weight:800; color:#15803d; letter-spacing:0.5px; min-width:110px;">PROGRESS TOTAL</div>
          <div style="flex:1; background:#cbd5e1; border-radius:999px; height:8px; overflow:hidden;">
            <div style="height:100%; width:${avgProgress}%; background:#16a34a; border-radius:999px; transition:width 0.6s;"></div>
          </div>
          <div style="font-size:15px; font-weight:900; color:#16a34a; min-width:40px;">${avgProgress}%</div>
          <div style="font-size:11px; font-weight:600; color:#64748b; display:flex; align-items:center; gap:5px; margin-left:8px;">
            <i class="fa-regular fa-calendar" style="color:#16a34a;"></i> ${pt.startDate} — ${pt.endDate}
          </div>
        </div>

        <!-- Subheader: Daftar Unit Trafo + Tambah Trafo ke PT Pill -->
        <div style="background:#ffffff; padding:12px 24px; border-bottom:1px solid #f1f5f9; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px; font-size:12px; font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.5px;">
            <i class="fa-solid fa-boxes-stacked" style="color:#16a34a; font-size:14px;"></i>
            DAFTAR UNIT TRAFO (${totalUnits} UNIT)
          </div>
          <div>
            <button onclick="openAddTrafoModal('${pt.id}')" style="background:#16a34a; color:#ffffff; border:none; padding:6px 16px; border-radius:9999px; font-size:11px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 4px rgba(22,163,74,0.25); transition:all 0.2s;">
              <i class="fa-solid fa-plus"></i> Tambah Trafo ke ${pt.ptShort}
            </button>
          </div>
        </div>

        <!-- Trafo Units Table Matching Reference Screenshot with Status Proses Produksi Column -->
        <div style="padding:0; overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
            <thead>
              <tr style="border-bottom:1px solid #e2e8f0; color:#64748b; font-size:10.5px; font-weight:800; letter-spacing:0.5px; text-transform:uppercase;">
                <th style="padding:12px 14px; text-align:center; width:45px;">NO</th>
                <th style="padding:12px 14px;">NO. SO</th>
                <th style="padding:12px 14px;">NO. UNIT</th>
                <th style="padding:12px 14px;">KAPASITAS &amp; VARIANT</th>
                <th style="padding:12px 14px;">STATUS PROSES PRODUKSI</th>
                <th style="padding:12px 14px;">TANGGAL PESAN</th>
                <th style="padding:12px 14px;">PROGRESS</th>
                <th style="padding:12px 14px;">DEADLINE</th>
                <th style="padding:12px 14px;">SALES OFFICER</th>
                <th style="padding:12px 14px; text-align:center; width:120px;">AKSI</th>
              </tr>
            </thead>
            <tbody>
              ${unitRows}
            </tbody>
          </table>
        </div>
      `;

      container.appendChild(card);
    });
  });

  // Render Completed PT Projects in Riwayat section
  renderCompletedPTProjectsHistory(completedGroups);
}

// Render Completed (100%) PT Projects in Riwayat Produksi
function renderCompletedPTProjectsHistory(completedGroupsParam = null) {
  const containers = [
    document.getElementById('completedPTProjectsContainer'),
    document.getElementById('monCompletedPTProjectsContainer')
  ].filter(Boolean);

  if (containers.length === 0) return;

  const completed = completedGroupsParam !== null ? completedGroupsParam : getPTProjectsFromUnitsData().filter(pt => {
    const totalUnits = pt.units.length;
    const selesai = pt.units.filter(isUnitDone).length;
    return totalUnits > 0 && selesai === totalUnits;
  });

  // Update badge counters if elements exist
  const countEls = [
    document.getElementById('completedPTCount'),
    document.getElementById('monCompletedPTCount')
  ].filter(Boolean);
  countEls.forEach(el => el.innerText = `${completed.length} Proyek`);
  if (typeof updateRiwayatKPICounters === 'function') updateRiwayatKPICounters();

  containers.forEach(container => {
    container.innerHTML = '';

    if (completed.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:36px 20px; background:#f8fafc; border:1.5px dashed #cbd5e1; border-radius:14px; color:#64748b;">
          <div style="width:48px; height:48px; border-radius:50%; background:#e2e8f0; color:#64748b; display:flex; align-items:center; justify-content:center; margin:0 auto 10px; font-size:20px;">
            <i class="fa-solid fa-box-archive"></i>
          </div>
          <div style="font-weight:700; font-size:14px; color:#334155; margin-bottom:4px;">Belum Ada Proyek PT yang 100% Selesai</div>
          <div style="font-size:12px; color:#64748b; max-width:480px; margin:0 auto;">
            Ketika semua unit trafo dalam suatu Proyek PT selesai seluruhnya (progress 100%), proyek tersebut otomatis tersimpan di sini dan tidak lagi muncul di monitoring aktif.
          </div>
        </div>
      `;
      return;
    }

    completed.forEach(pt => {
      const totalUnits = pt.units.length;

      const unitRows = pt.units.map((u, idx) => `
        <tr style="border-bottom: 1px solid #f1f5f9; background:#ffffff;">
          <td style="font-weight:700; color:#64748b; text-align:center; padding:10px 14px;">${idx + 1}</td>
          <td style="padding:10px 14px; font-weight:800; color:#1e293b;">
            <span style="font-size:11.5px; font-weight:800; background:#f1f5f9; padding:3px 7px; border-radius:5px; border:1px solid #e2e8f0;">
              ${u.soNumber || '-'}
            </span>
          </td>
          <td style="padding:10px 14px;">
            <button class="so-unit-badge" onclick="event.stopPropagation(); openFullDetailModal('${u.unitId}')" title="Buka Detail Unit">
              <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;"></i> ${u.unitId}
            </button>
          </td>
          <td style="padding:10px 14px;">
            <div style="font-weight:800; color:#0f172a; font-size:12px;">${u.capacity}</div>
            <div style="font-size:10px; color:#64748b;">${u.variant || 'Distribusi'}</div>
          </td>
          <td style="padding:10px 14px;">
            <span style="background:#ecfdf5; color:#059669; font-weight:800; font-size:11px; padding:3px 8px; border-radius:999px; border:1px solid #a7f3d0; display:inline-flex; align-items:center; gap:5px;">
              <i class="fa-solid fa-circle-check"></i> Selesai (100%)
            </span>
          </td>
          <td style="color:#64748b; font-size:11.5px; padding:10px 14px;">${u.orderDate || '01/05/2024'}</td>
          <td style="color:#10b981; font-weight:700; font-size:11.5px; padding:10px 14px;">${u.targetDate || '20/06/2024'}</td>
          <td style="font-size:11.5px; color:#334155; font-weight:700; padding:10px 14px; text-transform:uppercase;">${u.pic || 'I WAYAN EVA VERDIANA'}</td>
          <td style="text-align:center; padding:10px 14px;">
            <button class="btn-detail-pill" onclick="event.stopPropagation(); openFullDetailModal('${u.unitId}')" title="Lihat Rekam Jejak Tahapan">
              <i class="fa-regular fa-eye"></i> Detail
            </button>
          </td>
        </tr>
      `).join('');

      const card = document.createElement('div');
      card.className = 'completed-pt-card';
      card.style.cssText = 'background:#ffffff; border-radius:14px; border:1.5px solid #d1fae5; box-shadow:0 2px 8px rgba(16,185,129,0.06); overflow:hidden; margin-bottom:18px;';
      card.innerHTML = `
        <!-- Completed PT Header Bar -->
        <div style="background: linear-gradient(135deg, ${pt.ptColor || '#059669'} 0%, #047857 100%); padding: 14px 20px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="background:#ffffff; color:${pt.ptColor || '#059669'}; font-weight:800; font-size:14px; padding:5px 12px; border-radius:8px; box-shadow:0 1px 3px rgba(0,0,0,0.12);">
              ${pt.ptShort}
            </div>
            <div>
              <div style="font-size:17px; font-weight:800; color:#ffffff; display:flex; align-items:center; gap:8px;">
                ${pt.pt}
                <span style="background:rgba(255,255,255,0.25); color:#ffffff; font-size:10px; font-weight:700; padding:2px 8px; border-radius:999px; letter-spacing:0.5px;">
                  <i class="fa-solid fa-box-archive"></i> TERSIMPAN DI RIWAYAT
                </span>
              </div>
              <div style="font-size:11px; color:rgba(255,255,255,0.85); font-weight:600; margin-top:2px;">
                ${pt.project} • ${pt.contract}
              </div>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <div style="background:rgba(255,255,255,0.2); border-radius:8px; padding:5px 12px; text-align:center;">
              <div style="font-size:16px; font-weight:800; color:#86efac; line-height:1.1;">${totalUnits} / ${totalUnits}</div>
              <div style="font-size:8px; font-weight:700; color:rgba(255,255,255,0.9); text-transform:uppercase;">UNIT TUNTAS</div>
            </div>
            <button onclick="reactivatePTProject('${pt.id}')" style="background:rgba(255,255,255,0.18); border:1px solid rgba(255,255,255,0.4); color:#ffffff; font-size:11px; font-weight:700; padding:7px 12px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:all 0.2s;" title="Kembalikan proyek ini ke monitoring aktif">
              <i class="fa-solid fa-rotate-left"></i> Aktifkan Kembali
            </button>
          </div>
        </div>

        <!-- Green Completion Strip -->
        <div style="background:#ecfdf5; padding:10px 20px; border-bottom:1px solid #d1fae5; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="width:8px; height:8px; border-radius:50%; background:#10b981;"></span>
            <span style="font-size:11.5px; font-weight:800; color:#065f46;">STATUS PROYEK: 100% SELESAI (DIARSIPKAN)</span>
          </div>
          <div style="font-size:11px; color:#047857; font-weight:600; display:flex; align-items:center; gap:6px;">
            <i class="fa-regular fa-calendar-check"></i> Periode Kontrak: ${pt.startDate} — ${pt.endDate}
          </div>
        </div>

        <!-- Trafo Units Table in Archive -->
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:11.5px; text-align:left;">
            <thead>
              <tr style="background:#f8fafc; border-bottom:1px solid #e2e8f0; color:#64748b; font-size:10px; font-weight:800; letter-spacing:0.5px; text-transform:uppercase;">
                <th style="padding:10px 14px; text-align:center; width:45px;">NO</th>
                <th style="padding:10px 14px;">NO. SO</th>
                <th style="padding:10px 14px;">NO. UNIT</th>
                <th style="padding:10px 14px;">KAPASITAS &amp; VARIANT</th>
                <th style="padding:10px 14px;">STATUS PROSES</th>
                <th style="padding:10px 14px;">TGL PESAN</th>
                <th style="padding:10px 14px;">SELESAI QC</th>
                <th style="padding:10px 14px;">SALES OFFICER</th>
                <th style="padding:10px 14px; text-align:center; width:90px;">AKSI</th>
              </tr>
            </thead>
            <tbody>
              ${unitRows}
            </tbody>
          </table>
        </div>
      `;

      container.appendChild(card);
    });
  });
}

// Action: Complete ALL units of a PT Project (100%), which triggers automatic archiving to Riwayat Produksi
function completeAllUnitsInPTProject(ptId) {
  const groups = getPTProjectsFromUnitsData();
  const targetGroup = groups.find(g => g.id === ptId || g.pt === ptId || (g.ptShort && g.ptShort.toLowerCase() === String(ptId).toLowerCase()) || (g.id && g.id.toLowerCase().includes(String(ptId).toLowerCase())));
  if (!targetGroup) return;

  const confirmMsg = `Selesaikan seluruh ${targetGroup.units.length} unit trafo untuk ${targetGroup.pt} (100% Selesai)?\n\nSetelah seluruh unit selesai, proyek ini akan otomatis tersimpan di Riwayat Produksi dan tidak muncul lagi di monitoring aktif.`;
  if (!confirm(confirmMsg)) return;

  const units = getUnitsData();
  const now = new Date();
  const timeStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  let updatedCount = 0;
  targetGroup.units.forEach(targetU => {
    const u = units.find(item => item.unitId === targetU.unitId);
    if (!u) return;

    u.progress = 100;
    u.status = 'Selesai';
    u.currentStageName = 'Selesai (QC & Tangki OK)';

    // Set all electrical stages to 100% Selesai
    if (u.electricalStages && Array.isArray(u.electricalStages)) {
      u.electricalStages.forEach(st => {
        st.status = 'Selesai';
        st.date = st.date && st.date !== '-' ? st.date : new Date().toISOString().split('T')[0];
        st.note = 'Tahapan selesai (100%)';
      });
    }

    // Set all mechanical stages to 100% Selesai
    if (u.mechanicalStages && Array.isArray(u.mechanicalStages)) {
      u.mechanicalStages.forEach(st => {
        st.status = 'Selesai';
        st.date = st.date && st.date !== '-' ? st.date : new Date().toISOString().split('T')[0];
        st.note = 'Tahapan selesai (100%)';
      });
    }

    // Fallback if stages property exists
    if (u.stages) {
      if (u.stages.electrical) u.stages.electrical.forEach(st => { st.status = 'Selesai'; st.progress = 100; });
      if (u.stages.mechanical) u.stages.mechanical.forEach(st => { st.status = 'Selesai'; st.progress = 100; });
    }

    // Update related SO status to Selesai if exists
    if (u.soNumber && typeof erpSalesOrders !== 'undefined') {
      const soItem = erpSalesOrders.find(s => s.soNumber === u.soNumber);
      if (soItem) soItem.status = 'Selesai';
    }

    // Log to global audit trail
    addProductionHistoryLog({
      timestamp: timeStr,
      unitId: u.unitId,
      soNumber: u.soNumber || targetGroup.contract,
      customer: u.customer || targetGroup.pt,
      category: 'Mechanical',
      stageName: 'Final QC & Pengujian Rutin',
      status: 'Selesai',
      pic: u.pic || 'Supervisor Produksi',
      note: `Proyek ${targetGroup.pt} tuntas 100% — Seluruh unit selesai dan otomatis tersimpan di Riwayat Produksi.`
    });

    updatedCount++;
  });

  saveUnitsData(units);
  if (typeof saveERPSalesOrders === 'function') {
    saveERPSalesOrders(erpSalesOrders);
  }

  showToast(`Proyek ${targetGroup.pt} (${updatedCount} unit) telah 100% Selesai dan otomatis tersimpan di Riwayat Produksi!`);

  // Re-render UI
  renderPTProjects();
  if (typeof renderRiwayatProduksiView === 'function') {
    renderRiwayatProduksiView();
  }
  if (typeof renderProyekTable === 'function') {
    renderProyekTable();
  }
}

// Action: Reactivate a Completed PT Project back to Active Monitoring
function reactivatePTProject(ptId) {
  const groups = getPTProjectsFromUnitsData();
  const targetGroup = groups.find(g => g.id === ptId || g.pt === ptId || (g.ptShort && g.ptShort.toLowerCase() === String(ptId).toLowerCase()));
  if (!targetGroup) return;

  if (!confirm(`Aktifkan kembali proyek ${targetGroup.pt} ke monitoring aktif?`)) return;

  const units = getUnitsData();
  // Find the last unit in this PT group and set it back to "Dalam Proses" (90%)
  const lastUnitId = targetGroup.units[targetGroup.units.length - 1]?.unitId;
  const u = units.find(item => item.unitId === lastUnitId);
  if (u) {
    u.status = 'Dalam Proses';
    u.progress = 90;
    if (u.mechanicalStages && u.mechanicalStages.length > 0) {
      const lastStage = u.mechanicalStages[u.mechanicalStages.length - 1];
      lastStage.status = 'Proses';
    }
  }

  saveUnitsData(units);

  showToast(`Proyek ${targetGroup.pt} berhasil diaktifkan kembali ke monitoring aktif!`);

  renderPTProjects();
  if (typeof renderRiwayatProduksiView === 'function') {
    renderRiwayatProduksiView();
  }
}

// Helper to populate project dropdown in modals
function populateProjectDropdowns() {
  const sel = document.getElementById('inpTrafoTargetProject');
  if (!sel) return;
  sel.innerHTML = '';

  // 1. PT Projects
  ptProjects.forEach(pt => {
    const opt = document.createElement('option');
    opt.value = pt.id;
    opt.innerText = `${pt.pt} (${pt.ptShort}) — ${pt.units.length} Unit`;
    sel.appendChild(opt);
  });

  // 2. Multi-Projects
  const optPrj1 = document.createElement('option');
  optPrj1.value = 'PRJ-240522-01';
  optPrj1.innerText = `PRJ-240522-01 — PROYEK TRAFO 10 UNIT (${prj1Units.length} Unit)`;
  sel.appendChild(optPrj1);

  const optPrj2 = document.createElement('option');
  optPrj2.value = 'PRJ-240522-02';
  optPrj2.innerText = `PRJ-240522-02 — PROYEK TRAFO 5 UNIT (${prj2Units.length} Unit)`;
  sel.appendChild(optPrj2);
}

// Open Modal Add Trafo
function openAddTrafoModal(projectId) {
  if (ptProjects.length === 0) {
    if (typeof showToast === 'function') showToast('⚠️ Belum ada Proyek PT. Silakan tambah Proyek PT terlebih dahulu.');
    if (typeof openAddProjectModal === 'function') openAddProjectModal();
    return;
  }
  populateProjectDropdowns();
  const sel = document.getElementById('inpTrafoTargetProject');
  if (projectId && sel) {
    sel.value = projectId;
  }
  onTargetProjectChange();

  // Set default deadline to +30 days from today
  const dInp = document.getElementById('inpTrafoDeadlinePT');
  if (dInp && !dInp.value) {
    const nextMonth = new Date();
    nextMonth.setDate(nextMonth.getDate() + 30);
    dInp.value = nextMonth.toISOString().split('T')[0];
  }

  // Set default order date to today
  const oInp = document.getElementById('inpTrafoOrderDatePT');
  if (oInp && !oInp.value) {
    oInp.value = new Date().toISOString().split('T')[0];
  }

  document.getElementById('addTrafoModal').classList.add('active');
}

// Triggered on target project dropdown change in Add Trafo Modal
function onTargetProjectChange() {
  const targetId = document.getElementById('inpTrafoTargetProject').value;
  const codeInp = document.getElementById('inpTrafoCode');
  const nameInp = document.getElementById('inpTrafoNamePT');

  let defaultCode = '';
  let defaultName = 'Trafo Power';

  const ptObj = ptProjects.find(p => p.id === targetId);
  if (ptObj) {
    const count = ptObj.units.length + 1;
    const numStr = String(count).padStart(3, '0');
    defaultCode = `TRF-${ptObj.ptShort}-${numStr}`;
    defaultName = ptObj.project && ptObj.project.includes('DISTRIBUSI') ? 'Trafo Distribusi' : 'Trafo Power';
  } else if (targetId === 'PRJ-240522-01') {
    const count = prj1Units.length + 1;
    const numStr = String(count).padStart(3, '0');
    defaultCode = `TRF-240522-${numStr}`;
  } else if (targetId === 'PRJ-240522-02') {
    const count = prj2Units.length + 1;
    const numStr = String(count).padStart(3, '0');
    defaultCode = `TRF-240522-A${numStr}`;
  }

  if (codeInp) codeInp.value = defaultCode;
  if (nameInp && !nameInp.value) nameInp.value = defaultName;
}

// Submit handler for adding a Trafo to a project
function handleAddTrafoSubmit(e) {
  e.preventDefault();
  const targetId = document.getElementById('inpTrafoTargetProject').value;
  const code     = document.getElementById('inpTrafoCode').value.trim();
  const name     = document.getElementById('inpTrafoNamePT') ? document.getElementById('inpTrafoNamePT').value.trim() : 'Trafo Power';
  const cap      = document.getElementById('inpTrafoCapPT').value;
  const volt     = document.getElementById('inpTrafoVoltPT') ? document.getElementById('inpTrafoVoltPT').value : '20 kV / 400 V';
  const status   = document.getElementById('inpTrafoStatusPT').value;
  const progress = parseInt(document.getElementById('inpTrafoProgressPT').value) || 0;
  const operator = document.getElementById('inpTrafoOperatorPT').value;
  const deadlineRaw = document.getElementById('inpTrafoDeadlinePT').value;
  const deadlineFormatted = formatDateDisplay(deadlineRaw);
  const orderDateRaw = document.getElementById('inpTrafoOrderDatePT') ? document.getElementById('inpTrafoOrderDatePT').value : '';
  const orderDateFormatted = formatDateDisplay(orderDateRaw) || formatDateDisplay(new Date().toISOString().split('T')[0]);

  const badgeMap = {
    'SELESAI': 'badge-selesai',
    'BELUM MULAI': 'badge-belum',
    'FINISHING': 'badge-finishing',
    'INTERNAL TEST': 'badge-internal',
    'CORE MAKING': 'badge-core',
    'COIL MAKING': 'badge-core',
    'TANK MAKING': 'badge-tank'
  };
  const badge = badgeMap[status] || 'badge-assembly';
  const stageIdx = getStageIdxFromStatus(status);

  let projectTitle = 'Proyek';

  // Check if target is a PT project
  const targetPT = ptProjects.find(p => p.id === targetId);
  if (targetPT) {
    projectTitle = targetPT.pt;
    const newUnit = {
      no: targetPT.units.length + 1,
      id: code,
      unitId: code,
      nama: name || 'Trafo Power',
      cap: cap,
      capacity: cap,
      volt: volt || '20 kV / 400 V',
      voltage: volt || '20 kV / 400 V',
      status: status,
      orderDate: orderDateFormatted,
      badge: badge,
      progress: progress,
      stage: status,
      operator: operator,
      pic: operator,
      dead: deadlineFormatted,
      targetDate: deadlineFormatted,
      stageIdx: stageIdx
    };
    targetPT.units.push(newUnit);
    savePTProjects();

    // Also persist to unified SYMTRAFLOW_UNITS_DATA with all 14 stages (7 Electrical + 7 Mechanical)
    const allUnits = getUnitsData();
    const existingIdx = allUnits.findIndex(u => u.unitId === code);
    const newUnitUnified = {
      unitId: code,
      soNumber: code.replace('TRF-', 'SO-'),
      customer: targetPT.pt,
      variant: cap.includes('kVA') ? 'Distribusi' : 'Power',
      capacity: cap,
      voltage: volt || '20 kV / 400 V',
      winding: 'CU - CU',
      orderDate: orderDateFormatted,
      targetDate: deadlineFormatted,
      pic: operator,
      location: targetPT.location || 'Workshop Fabrikasi',
      notes: `Unit trafo ${code} untuk ${targetPT.pt}`,
      lastUpdate: new Date().toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }),
      progress: progress,
      status: progress === 100 ? 'Selesai' : (progress === 0 ? 'Belum Mulai' : 'Dalam Proses'),
      electricalStages: [
        { name: 'LV (Low Voltage)', status: progress >= 20 ? 'Selesai' : (progress > 0 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'HV (High Voltage)', status: progress >= 35 ? 'Selesai' : (progress >= 20 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Susun Core', status: progress >= 50 ? 'Selesai' : (progress >= 35 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'CCA', status: progress >= 65 ? 'Selesai' : (progress >= 50 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Connect', status: progress >= 80 ? 'Selesai' : (progress >= 65 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Final', status: progress >= 95 ? 'Selesai' : (progress >= 80 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'QC', status: progress === 100 ? 'Selesai' : 'Belum Mulai', date: deadlineFormatted, pic: 'Shevira Indraswari', note: '-' }
      ],
      mechanicalStages: [
        { name: 'Pemotongan & Bending Plat', status: progress >= 20 ? 'Selesai' : (progress > 0 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Pengelasan Tangki & Cover', status: progress >= 35 ? 'Selesai' : (progress >= 20 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Pemasangan Fin Radiator', status: progress >= 50 ? 'Selesai' : (progress >= 35 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Uji Tekan / Kebocoran (Leak Test)', status: progress >= 65 ? 'Selesai' : (progress >= 50 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Sandblasting & Shot Peening', status: progress >= 80 ? 'Selesai' : (progress >= 65 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Pengecatan Dasar & Finishing', status: progress >= 95 ? 'Selesai' : (progress >= 80 ? 'Proses' : 'Belum Mulai'), date: orderDateFormatted, pic: operator, note: '-' },
        { name: 'Asesoris & Final Tangki', status: progress === 100 ? 'Selesai' : 'Belum Mulai', date: deadlineFormatted, pic: operator, note: '-' }
      ],
      activities: [
        { time: new Date().toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' }), icon: 'file', color: 'blue', title: 'Unit Dibuat', desc: `Unit ${code} ditambahkan ke sistem` }
      ],
      chatNotes: []
    };
    if (existingIdx >= 0) {
      allUnits[existingIdx] = newUnitUnified;
    } else {
      allUnits.push(newUnitUnified);
    }
    saveUnitsData(allUnits);
    renderPTProjects();
    renderDetailProduksiView();
  } else if (targetId === 'PRJ-240522-01') {
    projectTitle = 'PROYEK TRAFO 10 UNIT';
    const newUnit = {
      no: prj1Units.length + 1,
      id: code,
      cap: cap,
      volt: volt,
      status: status,
      badge: badge,
      progress: progress,
      stageIdx: stageIdx,
      startCol: 1,
      endCol: Math.max(1, Math.min(11, Math.ceil((progress || 10) / 10))),
      operator: operator,
      dead: deadlineFormatted
    };
    prj1Units.push(newUnit);
    renderProjectView(prj1Units, 'prj1TableBody', 'prj1GanttBody', 'prj1');
  } else if (targetId === 'PRJ-240522-02') {
    projectTitle = 'PROYEK TRAFO 5 UNIT';
    const newUnit = {
      no: prj2Units.length + 1,
      id: code,
      cap: cap,
      volt: volt,
      status: status,
      badge: badge,
      progress: progress,
      stageIdx: stageIdx,
      startCol: 1,
      endCol: Math.max(1, Math.min(11, Math.ceil((progress || 10) / 10))),
      operator: operator,
      dead: deadlineFormatted
    };
    prj2Units.push(newUnit);
    renderProjectView(prj2Units, 'prj2TableBody', 'prj2GanttBody', 'prj2');
  }

  // Also add to global orders list for Single Flow view
  const newOrder = {
    id: code,
    nama: `${name} (${projectTitle})`,
    kapasitas: cap,
    tegangan: volt,
    status: status === 'BELUM MULAI' ? 'TANK MAKING' : status,
    currentStageIndex: stageIdx,
    progress: progress,
    mulai: new Date().toLocaleDateString('id-ID'),
    deadline: deadlineFormatted,
    operator: operator,
    operatorAvatar: getSalesAvatar(operator),
    timeline: STAGES.map((s, idx) => ({
      stage: s.code,
      status: idx < stageIdx ? 'finished' : (idx === stageIdx ? 'process' : 'waiting'),
      time: idx <= stageIdx ? 'Tercatat' : '-',
      operator: operator
    }))
  };
  orders.unshift(newOrder);

  // Sync to Supabase if active
  if (typeof createOrderInSupabase === 'function' && isSupabaseConfigured()) {
    createOrderInSupabase({
      id: newOrder.id,
      nama: newOrder.nama,
      kapasitas: newOrder.kapasitas,
      tegangan: newOrder.tegangan,
      status: newOrder.status,
      current_stage_index: newOrder.currentStageIndex,
      progress: newOrder.progress,
      deadline: newOrder.deadline,
      operator: newOrder.operator,
      operator_avatar: newOrder.operatorAvatar,
      timeline: newOrder.timeline
    });
  }

  // Update main tables & KPI
  const elTot1 = document.getElementById('kpiTotalOrder');
  if (elTot1) elTot1.innerText = orders.length;
  renderOrdersTable();
  if (typeof initProgressChart === 'function') initProgressChart();

  closeModal('addTrafoModal');
  showToast(`✅ Trafo ${code} berhasil ditambahkan ke ${projectTitle}!`);
}

// Open Modal Add PT Project
function openAddPTProjectModal() {
  if (typeof window.SymtraSync !== 'undefined' && !window.SymtraSync.hasPermission('proyek_edit')) {
    const auth = window.SymtraSync.getCurrentAuthUser();
    showToast(`⚠️ Hak Akses Dibatasi: Anda login sebagai "${auth.role}" yang tidak memiliki izin edit di Proyek (SO). Silakan gunakan akun Super Admin atau Admin Proyek SO.`);
    return;
  }
  document.getElementById('addPTProjectModal').classList.add('active');
}

// Submit handler for creating a new PT Project
function handleAddPTProjectSubmit(e) {
  e.preventDefault();
  const ptName    = document.getElementById('inpPTName').value.trim();
  const ptShort   = document.getElementById('inpPTShort').value.trim().toUpperCase();
  const projTitle = document.getElementById('inpPTProjectTitle') ? document.getElementById('inpPTProjectTitle').value.trim() : '';
  const colorVal  = document.getElementById('inpPTColor').value;
  const contract  = document.getElementById('inpPTContract') ? document.getElementById('inpPTContract').value.trim() : '';
  const location  = document.getElementById('inpPTLocation') ? document.getElementById('inpPTLocation').value.trim() : '';
  const startDate = document.getElementById('inpPTStartDate').value;
  const endDate   = document.getElementById('inpPTEndDate').value;

  const colorParts = colorVal.split('|');
  const ptColor = colorParts[0] || '#2563eb';
  const ptBg    = colorParts[1] || '#dbeafe';

  const newPt = {
    id: `PT-${ptShort}-${String(ptProjects.length + 1).padStart(2, '0')}`,
    pt: ptName,
    ptShort: ptShort,
    ptColor: ptColor,
    ptBg: ptBg,
    project: projTitle || 'PROYEK TRAFO',
    contract: contract || `SO/${ptShort}/${new Date().getFullYear()}/001`,
    location: location || '-',
    startDate: formatDateDisplay(startDate),
    endDate: formatDateDisplay(endDate),
    units: []
  };

  ptProjects.push(newPt);
  savePTProjects();
  renderPTProjects();
  populateProjectDropdowns();

  if (document.getElementById('addPTProjectForm')) {
    document.getElementById('addPTProjectForm').reset();
  }
  closeModal('addPTProjectModal');
  showToast(`✅ Proyek ${ptName} berhasil dibuat!`);
}

// Delete Entire PT Project
function deletePTProject(ptId) {
  const allGroups = getPTProjectsFromUnitsData();
  const pt = ptProjects.find(p => p.id === ptId) || allGroups.find(p => p.id === ptId);
  const ptName = pt ? pt.pt : '';

  const total = pt && pt.units ? pt.units.length : 0;
  const unitInfo = total > 0 ? `\nSemua ${total} unit trafo di bawah proyek ini akan ikut terhapus permanen.` : '';
  const confirmMsg = `⚠️ Apakah Anda yakin ingin menghapus seluruh proyek "${ptName || ptId}"?${unitInfo}\n\nTindakan ini tidak dapat dibatalkan.`;
  
  if (confirm(confirmMsg)) {
    // 1. Remove from ptProjects
    ptProjects = ptProjects.filter(p => p.id !== ptId);
    savePTProjects();

    // 2. Remove all related units from unified units data
    let allUnits = getUnitsData();
    allUnits = allUnits.filter(u => {
      if (pt && pt.units && pt.units.some(pu => (pu.id === u.unitId || pu.unitId === u.unitId))) return false;
      if (ptName && u.customer && u.customer.trim().toUpperCase() === ptName.trim().toUpperCase()) return false;
      return true;
    });
    saveUnitsData(allUnits);

    // 3. Remove from erpProduksiUnits
    if (typeof erpProduksiUnits !== 'undefined' && Array.isArray(erpProduksiUnits)) {
      erpProduksiUnits = erpProduksiUnits.filter(u => {
        if (ptName && u.customer && u.customer.trim().toUpperCase() === ptName.trim().toUpperCase()) return false;
        return true;
      });
      if (typeof saveERPProduksiUnits === 'function') saveERPProduksiUnits(erpProduksiUnits);
    }

    renderPTProjects();
    renderOrdersTable();
    renderDetailProduksiView();
    populateProjectDropdowns();
    updateMonitoringKPICards();
    showToast(`🗑️ Proyek ${ptName || ptId} beserta seluruh unitnya telah dihapus permanen.`);
  }
}

// Delete Trafo Unit from PT Project
function deleteTrafoUnit(ptId, trafoId) {
  const pt = ptProjects.find(p => p.id === ptId);
  const targetPtName = pt ? pt.pt : 'proyek';

  if (confirm(`Apakah Anda yakin ingin menghapus unit trafo ${trafoId} dari ${targetPtName}?`)) {
    if (pt) {
      pt.units = pt.units.filter(u => u.id !== trafoId && u.unitId !== trafoId);
      pt.units.forEach((u, i) => u.no = i + 1);
      savePTProjects();
    }

    // Remove from unified units data
    const allUnits = getUnitsData().filter(u => u.unitId !== trafoId && u.id !== trafoId);
    saveUnitsData(allUnits);

    // Remove from erpProduksiUnits
    if (typeof erpProduksiUnits !== 'undefined' && Array.isArray(erpProduksiUnits)) {
      erpProduksiUnits = erpProduksiUnits.filter(u => u.unitNo !== trafoId && u.unitId !== trafoId);
      if (typeof saveERPProduksiUnits === 'function') saveERPProduksiUnits(erpProduksiUnits);
    }

    renderPTProjects();
    renderOrdersTable();
    renderDetailProduksiView();
    updateMonitoringKPICards();
    showToast(`🗑️ Unit trafo ${trafoId} berhasil dihapus.`);
  }
}

// Open detail modal by PT ID & Trafo ID
function openTrafoDetailModalById(ptId, trafoId) {
  if (typeof openFullDetailModal === 'function') {
    openFullDetailModal(trafoId);
    return;
  }
  const pt = ptProjects.find(p => p.id === ptId);
  if (!pt) return;
  const unit = pt.units.find(u => u.id === trafoId);
  if (unit) openTrafoDetailModal(unit, pt);
}

// Helper to format YYYY-MM-DD to DD/MM/YYYY
function formatDateDisplay(dateStr) {
  if (!dateStr) return '-';
  if (dateStr.includes('/')) return dateStr;
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

// Helper to get stage index from status text
function getStageIdxFromStatus(statusStr) {
  if (!statusStr) return 0;
  const upper = statusStr.toUpperCase();
  const idx = STAGES.findIndex(s => upper.includes(s.code));
  return idx !== -1 ? idx : 0;
}


// Live Simulation Engine Toggle
function toggleSimulation() {
  isSimulating = !isSimulating;
  const simBtn = document.getElementById('btnSimulate');
  const btnText = document.getElementById('simBtnText');
  const simIcon = document.getElementById('simBtnIcon');
  const simBadge = document.getElementById('simStatusBadge');
  const simEngineLabel = document.getElementById('simEngineStatusLabel');
  const simIconBox = document.getElementById('simIconBox');

  if (isSimulating) {
    if (simBtn) {
      simBtn.style.backgroundColor = '#10b981';
      simBtn.style.color = '#ffffff';
      simBtn.style.borderColor = '#10b981';
    }
    if (btnText) btnText.innerText = 'Hentikan Live Simulation';
    if (simIcon) simIcon.className = 'fa-solid fa-pause';
    if (simBadge) {
      simBadge.style.background = '#d1fae5';
      simBadge.style.color = '#065f46';
      simBadge.innerHTML = '<i class="fa-solid fa-circle" style="font-size: 7px; color: #10b981; margin-right: 4px;"></i> Berjalan Aktif';
    }
    if (simEngineLabel) {
      simEngineLabel.innerHTML = '<span style="color: #10b981; font-weight: 700;">⚡ Berjalan (Ticking...)</span>';
    }
    if (simIconBox) {
      simIconBox.style.background = '#ecfdf5';
      simIconBox.style.color = '#10b981';
      simIconBox.style.borderColor = '#a7f3d0';
    }
    showToast('⚡ Live Simulation Dimulai! Progres bergerak real-time...');

    simulationTimer = setInterval(() => {
      if (!orders || orders.length === 0) return;
      // Pick random order & increment progress
      const randomIdx = Math.floor(Math.random() * orders.length);
      const targetOrd = orders[randomIdx];
      
      if (targetOrd.progress < 100) {
        targetOrd.progress = Math.min(100, targetOrd.progress + 5);
        if (targetOrd.progress === 100 && targetOrd.currentStageIndex < 10) {
          targetOrd.currentStageIndex++;
          targetOrd.status = STAGES[targetOrd.currentStageIndex].code;
          
          // Add activity log
          activityLogs.unshift({
            icon: 'green',
            iconClass: 'fa-solid fa-circle-check',
            boldText: `${targetOrd.operator} menyelesaikan proses ${targetOrd.status}`,
            subText: `${targetOrd.id} • Baru saja`,
            time: 'Baru saja'
          });
          renderActivityLogs();
        }
      }

      // Refresh current views
      renderOrdersTable();
      if (selectedOrder && selectedOrder.id === targetOrd.id) {
        renderStepper(selectedOrder);
        updateDetailPanel(selectedOrder);
      }

      // Update Chart randomly
      if (progressChartInstance) {
        const dataArr = progressChartInstance.data.datasets[0].data;
        const lastVal = dataArr[dataArr.length - 1];
        dataArr[dataArr.length - 1] = Math.min(100, lastVal + 1);
        progressChartInstance.update();
      }

    }, 3000);
  } else {
    clearInterval(simulationTimer);
    if (simBtn) {
      simBtn.style.backgroundColor = '#ffffff';
      simBtn.style.color = 'var(--text-secondary)';
      simBtn.style.borderColor = 'var(--border-color)';
    }
    if (btnText) btnText.innerText = 'Live Simulation';
    if (simIcon) simIcon.className = 'fa-solid fa-play';
    if (simBadge) {
      simBadge.style.background = '#f1f5f9';
      simBadge.style.color = '#64748b';
      simBadge.innerHTML = '<i class="fa-solid fa-circle" style="font-size: 7px; color: #94a3b8; margin-right: 4px;"></i> Nonaktif';
    }
    if (simEngineLabel) {
      simEngineLabel.innerHTML = '<span style="color: var(--text-secondary);">Standby / Idle</span>';
    }
    if (simIconBox) {
      simIconBox.style.background = '#eff6ff';
      simIconBox.style.color = '#2563eb';
      simIconBox.style.borderColor = '#bfdbfe';
    }
    showToast('Simulation Dihentikan.');
  }
}

// Create New Order Form Handler
function handleCreateOrder(e) {
  e.preventDefault();
  const code = document.getElementById('inpOrderCode').value;
  const name = document.getElementById('inpTrafoName').value;
  const cap = document.getElementById('inpKapasitas').value;
  const volt = document.getElementById('inpTegangan').value;
  const op = document.getElementById('inpOperator').value;
  const deadline = document.getElementById('inpDeadline').value;

  const newOrd = {
    id: code,
    nama: name,
    kapasitas: cap,
    tegangan: volt,
    status: 'TANK MAKING',
    currentStageIndex: 0,
    progress: 10,
    mulai: '22/05/2024 10:30',
    deadline: deadline,
    operator: op,
    operatorAvatar: getSalesAvatar(op),
    timeline: STAGES.map((s, idx) => ({
      stage: s.code,
      status: idx === 0 ? 'process' : 'waiting',
      time: idx === 0 ? 'Mulai: 10:30' : '-',
      operator: idx === 0 ? op : '-'
    }))
  };

  orders.unshift(newOrd);
  selectedOrder = newOrd;
  
  // Send to Supabase if configured
  if (typeof createOrderInSupabase === 'function' && isSupabaseConfigured()) {
    createOrderInSupabase({
      id: newOrd.id,
      nama: newOrd.nama,
      kapasitas: newOrd.kapasitas,
      tegangan: newOrd.tegangan,
      status: newOrd.status,
      current_stage_index: newOrd.currentStageIndex,
      progress: newOrd.progress,
      deadline: newOrd.deadline,
      operator: newOrd.operator,
      operator_avatar: newOrd.operatorAvatar,
      timeline: newOrd.timeline
    });
  }

  // Update KPI counts
  const elTot2 = document.getElementById('kpiTotalOrder');
  if (elTot2) elTot2.innerText = orders.length;

  populateStepperOrderSelector();
  renderOrdersTable();
  renderStepper(selectedOrder, true);
  updateDetailPanel(selectedOrder);
  resetStepperTimer();

  closeModal('newOrderModal');
  showToast(`✅ Order ${code} berhasil dibuat!`);
}

// Supabase Connection Modal & Status Handlers
function openSupabaseModal() {
  const urlInp = document.getElementById('inpSupabaseUrl');
  const keyInp = document.getElementById('inpSupabaseKey');
  
  const savedUrl = localStorage.getItem('SYMTRAFLOW_SUPABASE_URL') || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || '';
  const savedKey = localStorage.getItem('SYMTRAFLOW_SUPABASE_KEY') || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || '';

  if (urlInp) urlInp.value = savedUrl;
  if (keyInp) keyInp.value = savedKey;
  
  document.getElementById('supabaseModal').classList.add('active');
}

function updateSupabaseStatusDisplay() {
  const url = localStorage.getItem('SYMTRAFLOW_SUPABASE_URL') || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || '';
  const key = localStorage.getItem('SYMTRAFLOW_SUPABASE_KEY') || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || '';
  const isConnected = typeof isSupabaseConfigured === 'function' ? isSupabaseConfigured() : (typeof getSupabaseClient === 'function' && !!getSupabaseClient());

  const btnText = document.getElementById('supabaseStatusText');
  const btn = document.getElementById('btnConnectSupabase');
  const badge = document.getElementById('supabaseStatusBadge');
  const urlPreview = document.getElementById('supabaseUrlPreview');
  const keyPreview = document.getElementById('supabaseKeyPreview');

  if (urlPreview) {
    urlPreview.innerText = url ? url.replace(/^https?:\/\//, '') : 'Belum diatur';
    urlPreview.title = url || '';
  }
  if (keyPreview) {
    keyPreview.innerText = key ? (key.substring(0, 8) + '••••••••' + key.slice(-4)) : 'Belum ada key';
  }

  if (isConnected) {
    if (btnText) btnText.innerText = 'Supabase Connected';
    if (btn) {
      btn.style.borderColor = '#10b981';
      btn.style.backgroundColor = '#ecfdf5';
      btn.style.color = '#047857';
    }
    if (badge) {
      badge.style.background = '#d1fae5';
      badge.style.color = '#065f46';
      badge.innerHTML = '<i class="fa-solid fa-circle" style="font-size: 7px; color: #10b981; margin-right: 4px;"></i> Terhubung';
    }
  } else {
    if (btnText) btnText.innerText = 'Supabase Config';
    if (btn) {
      btn.style.borderColor = 'var(--border-color)';
      btn.style.backgroundColor = '#ffffff';
      btn.style.color = 'var(--text-secondary)';
    }
    if (badge) {
      badge.style.background = '#f1f5f9';
      badge.style.color = '#64748b';
      badge.innerHTML = '<i class="fa-solid fa-circle" style="font-size: 7px; color: #94a3b8; margin-right: 4px;"></i> Disconnected';
    }
  }

  // Update navbar indicator
  const navLabel = document.getElementById('navRealtimeLabel');
  const navDot = document.getElementById('navPulseDot');
  if (navLabel) {
    navLabel.innerText = isConnected ? 'Cloud Sync : Online' : 'Cloud Sync : Offline';
  }
  if (navDot) {
    navDot.style.background = isConnected ? '#10b981' : '#f59e0b';
    navDot.style.boxShadow = isConnected ? '0 0 0 0 rgba(16, 185, 129, 0.7)' : '0 0 0 0 rgba(245, 158, 11, 0.7)';
  }
}

function disconnectSupabase() {
  localStorage.removeItem('SYMTRAFLOW_SUPABASE_URL');
  localStorage.removeItem('SYMTRAFLOW_SUPABASE_KEY');
  window.SUPABASE_CONFIG = { url: '', anonKey: '' };
  if (typeof supabaseClient !== 'undefined') {
    supabaseClient = null;
  }
  const urlInp = document.getElementById('inpSupabaseUrl');
  const keyInp = document.getElementById('inpSupabaseKey');
  if (urlInp) urlInp.value = '';
  if (keyInp) keyInp.value = '';

  closeModal('supabaseModal');
  updateSupabaseStatusDisplay();
  showToast('🔌 Koneksi Supabase telah diputus.');
}

function saveSupabaseConfig(e) {
  e.preventDefault();
  const url = document.getElementById('inpSupabaseUrl').value.trim();
  const key = document.getElementById('inpSupabaseKey').value.trim();

  window.SUPABASE_CONFIG = { url, anonKey: key };
  localStorage.setItem('SYMTRAFLOW_SUPABASE_URL', url);
  localStorage.setItem('SYMTRAFLOW_SUPABASE_KEY', key);

  closeModal('supabaseModal');

  if (typeof supabaseClient !== 'undefined') {
    supabaseClient = null;
  }

  if (typeof getSupabaseClient === 'function' && getSupabaseClient()) {
    updateSupabaseStatusDisplay();
    showToast('⚡ Terhubung ke Supabase Realtime Database!');

    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.loadAll().then(rows => {
        reloadProductionDataFromStorage();
        if (rows && rows.length > 0) {
          showToast(`☁️ Sinkronisasi Global Aktif: ${rows.length} modul data dimuat dari Cloud!`);
        } else {
          showToast(`☁️ Data lokal berhasil diunggah ke Supabase Cloud!`);
        }
      });
      window.SymtraGlobalSync.subscribeRealtime((key, data, updatedBy) => {
        reloadProductionDataFromStorage();
        showToast(`⚡ Pembaruan Realtime diterima dari ${updatedBy || 'user lain'}!`);
      });
    }
  } else {
    updateSupabaseStatusDisplay();
    showToast('⚠️ Gagal terhubung ke Supabase. Periksa URL & Anon Key.');
  }
}

// Export all Symtraflow data to a JSON backup file
function exportSymtraflowData() {
  try {
    const keys = [
      'SYMTRAFLOW_PT_PROJECTS',
      'SYMTRAFLOW_UNITS_DATA_V7',
      'SYMTRAFLOW_ERP_SALES_ORDERS_V2',
      'SYMTRAFLOW_FAT_SCHEDULES_V3',
      'SYMTRAFLOW_MONITORING_MATERIALS_V1',
      'SYMTRAFLOW_ERP_PRODUKSI_UNITS_V1',
      'SYMTRAFLOW_ERP_SHIPMENTS_V1',
      'SYMTRAFLOW_MASTER_DATA_V2',
      'SYMTRAFLOW_USERS_V2',
      'SYMTRAFLOW_PO_RECAP_V1',
      'smart-settings',
      'smart-users2',
      'smart-log'
    ];
    const exportBundle = {
      _app: 'Symtraflow ERP',
      _exportedAt: new Date().toISOString(),
      _version: '2.5.0',
      data: {}
    };
    keys.forEach(k => {
      const v = localStorage.getItem(k);
      if (v) {
        try {
          exportBundle.data[k] = JSON.parse(v);
        } catch(e) {
          exportBundle.data[k] = v;
        }
      }
    });

    const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `symtraflow_backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof showToast === 'function') {
      showToast('📦 Berhasil mengekspor backup seluruh data Symtraflow!');
    }
  } catch(err) {
    console.error('Export error:', err);
    if (typeof showToast === 'function') {
      showToast('❌ Gagal mengekspor data: ' + err.message);
    }
  }
}

// Import Symtraflow data from a JSON backup file
function importSymtraflowData(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      const data = parsed.data || parsed;
      let count = 0;
      for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          const val = typeof data[key] === 'string' ? data[key] : JSON.stringify(data[key]);
          localStorage.setItem(key, val);
          count++;
          if (window.SymtraGlobalSync && window.SymtraGlobalSync.isConfigured()) {
            await window.SymtraGlobalSync.save(key, data[key], 'Impor data ' + key);
          }
        }
      }
      reloadProductionDataFromStorage();
      if (typeof showToast === 'function') {
        showToast(`✅ Berhasil mengimpor ${count} modul data Symtraflow! Data telah diperbarui.`);
      }
      event.target.value = '';
    } catch(err) {
      console.error('Import error:', err);
      if (typeof showToast === 'function') {
        showToast('❌ Format file backup tidak valid: ' + err.message);
      }
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

// Auto load stored Supabase Config on startup
document.addEventListener('DOMContentLoaded', () => {
  const savedUrl = localStorage.getItem('SYMTRAFLOW_SUPABASE_URL');
  const savedKey = localStorage.getItem('SYMTRAFLOW_SUPABASE_KEY');
  if (savedUrl && savedKey) {
    window.SUPABASE_CONFIG = { url: savedUrl, anonKey: savedKey };
  }
  updateSupabaseStatusDisplay();
});

// Helper to derive 0-indexed stage number from status text
function getStageIdxFromStatus(statusStr) {
  if (!statusStr || statusStr === 'BELUM MULAI') return -1;
  if (statusStr === 'SELESAI') return 10;
  const idx = STAGES.findIndex(s => s.code.toUpperCase() === statusStr.toUpperCase());
  return idx !== -1 ? idx : 0;
}

let currentActiveUnit = null;
let currentActivePT = null;

const STAGE_PROGRESS_MAP = {
  'BELUM MULAI': 0,
  'TANK MAKING': 10,
  'CORE MAKING': 20,
  'COIL MAKING': 30,
  'ASSEMBLY': 45,
  'CONNECTION': 55,
  'FINAL ASSEMBLY': 65,
  'INTERNAL TEST': 75,
  'FINISHING': 85,
  'FAT': 90,
  'PUNCHLIST': 95,
  'DELIVERY': 100,
  'SELESAI': 100
};

function getBadgeClassForStatus(status) {
  if (!status) return 'badge-assembly';
  const s = status.toUpperCase();
  if (s === 'SELESAI') return 'badge-selesai';
  if (s === 'CONNECTION') return 'badge-connection';
  if (s === 'TANK MAKING') return 'badge-tank';
  if (s === 'CORE MAKING') return 'badge-core';
  if (s === 'FINISHING') return 'badge-finishing';
  if (s === 'INTERNAL TEST') return 'badge-internal';
  if (s === 'BELUM MULAI') return 'badge-belum';
  return 'badge-assembly';
}

function updateQcRowDisplay(rowId, valId, status, label) {
  const row = document.getElementById(rowId);
  const val = document.getElementById(valId);
  if (!row || !val) return;

  val.innerText = status;
  if (status === 'PASS') {
    row.style.background = '#ecfdf5';
    row.style.color = '#065f46';
    const firstSpan = row.querySelector('span:first-child');
    if (firstSpan) firstSpan.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#10b981; margin-right:4px;"></i> ${label}`;
    val.style.color = '#047857';
  } else if (status === 'IN PROGRESS') {
    row.style.background = '#fffbe6';
    row.style.color = '#92400e';
    const firstSpan = row.querySelector('span:first-child');
    if (firstSpan) firstSpan.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="color:#f59e0b; margin-right:4px;"></i> ${label}`;
    val.style.color = '#b45309';
  } else {
    row.style.background = '#fef2f2';
    row.style.color = '#991b1b';
    const firstSpan = row.querySelector('span:first-child');
    if (firstSpan) firstSpan.innerHTML = `<i class="fa-solid fa-circle-xmark" style="color:#ef4444; margin-right:4px;"></i> ${label}`;
    val.style.color = '#b91c1c';
  }
}

// Open Detailed Progress & Specs Modal for any Trafo Unit
function openTrafoDetailModal(unit, ptObj) {
  const uId = (typeof unit === 'object') ? (unit.id || unit.unitId) : unit;
  if (uId && typeof openFullDetailModal === 'function') {
    openFullDetailModal(uId);
    return;
  }
  currentActiveUnit = unit;
  currentActivePT = ptObj;

  const modal = document.getElementById('trafoDetailModal');
  if (!modal) return;

  // Always reset to View mode when opening
  exitTrafoEditMode(true);

  const stageIdx = unit.currentStageIndex !== undefined 
    ? unit.currentStageIndex 
    : (unit.stageIdx !== undefined ? unit.stageIdx : getStageIdxFromStatus(unit.status));
  
  // Header values
  document.getElementById('mTrafoId').innerText = unit.id;
  document.getElementById('mTrafoNama').innerText = `${unit.nama || 'Trafo'} - ${unit.cap || unit.kapasitas}`;
  document.getElementById('mTrafoPT').innerText = ptObj ? ptObj.pt : 'Internal SYMTRAFLOW';
  
  const badgeEl = document.getElementById('mTrafoBadge');
  badgeEl.className = `badge-status ${unit.badge || getBadgeClassForStatus(unit.status)}`;
  badgeEl.innerText = unit.status;
  
  // Progress pct
  const pct = unit.progress !== undefined ? unit.progress : 0;
  document.getElementById('mTrafoProgressPct').innerText = `${pct}%`;
  document.getElementById('mTrafoProgressBar').style.width = `${pct}%`;
  
  // Specs
  document.getElementById('mTrafoCap').innerText = unit.cap || unit.kapasitas || '-';
  document.getElementById('mTrafoVolt').innerText = unit.volt || unit.tegangan || '-';
  document.getElementById('mTrafoOperator').innerText = unit.operator || 'I WAYAN EVA VERDIANA';
  document.getElementById('mTrafoDeadline').innerText = unit.dead || unit.deadline || '-';
  document.getElementById('mTrafoProject').innerText = ptObj ? `${ptObj.project}` : (unit.proyek || 'Proyek Regular');
  document.getElementById('mTrafoLocation').innerText = ptObj ? ptObj.location : 'Pabrik Utama SYMTRAFLOW';

  // QC Display
  const qc = unit.qc || { tank: 'PASS', core: 'PASS', winding: 'IN PROGRESS' };
  updateQcRowDisplay('mQcTankRow', 'mQcTankVal', qc.tank || 'PASS', 'Tank Pressure & Leakage');
  updateQcRowDisplay('mQcCoreRow', 'mQcCoreVal', qc.core || 'PASS', 'Core Insulation & Ratio Test');
  updateQcRowDisplay('mQcWindingRow', 'mQcWindingVal', qc.winding || 'IN PROGRESS', 'Winding & Dielectric Insulation');

  // Render 11 Stepper Grid inside Modal (Clickable to switch stages quickly!)
  const stepperGrid = document.getElementById('mTrafoStepperGrid');
  if (stepperGrid) {
    stepperGrid.innerHTML = '';
    STAGES.forEach((stg, idx) => {
      let statusClass = 'waiting';
      let icon = 'fa-circle';
      
      if (unit.status === 'SELESAI' || idx < stageIdx) {
        statusClass = 'finished';
        icon = 'fa-circle-check';
      } else if (idx === stageIdx && unit.status !== 'BELUM MULAI') {
        statusClass = 'process';
        icon = 'fa-spinner fa-spin';
      }

      const item = document.createElement('div');
      item.className = 'modal-stepper-item';
      item.style.cssText = `
        display:flex; flex-direction:column; align-items:center; text-align:center; padding:8px 4px;
        border-radius:6px; background:${statusClass === 'finished' ? '#ecfdf5' : statusClass === 'process' ? '#fffbe6' : '#f8fafc'};
        border:1.5px solid ${statusClass === 'finished' ? '#a7f3d0' : statusClass === 'process' ? '#fde68a' : '#e2e8f0'};
        cursor: pointer; transition: all 0.2s ease;
      `;
      item.title = `Klik untuk langsung ubah tahapan ke: ${idx + 1}. ${stg.code}`;
      item.innerHTML = `
        <div style="font-size:9px; font-weight:800; color:${statusClass === 'finished' ? '#047857' : statusClass === 'process' ? '#b45309' : '#64748b'}; text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%;">${idx+1}. ${stg.code}</div>
        <i class="fa-solid ${icon}" style="font-size:13px; margin:4px 0; color:${statusClass === 'finished' ? '#10b981' : statusClass === 'process' ? '#f59e0b' : '#cbd5e1'};"></i>
        <div style="font-size:9px; font-weight:700; color:${statusClass === 'finished' ? '#059669' : statusClass === 'process' ? '#d97706' : '#94a3b8'};">
          ${statusClass === 'finished' ? 'Selesai' : statusClass === 'process' ? 'Proses' : 'Menunggu'}
        </div>
      `;

      item.onclick = () => quickSetUnitStage(idx, stg.code);
      stepperGrid.appendChild(item);
    });
  }

  modal.classList.add('active');
}

// Quick 1-click stage setter from modal stepper cards
function quickSetUnitStage(idx, stageCode) {
  if (!currentActiveUnit) return;
  const targetCode = stageCode || (STAGES[idx] ? STAGES[idx].code : 'ASSEMBLY');
  const newProgress = STAGE_PROGRESS_MAP[targetCode] !== undefined 
    ? STAGE_PROGRESS_MAP[targetCode] 
    : Math.round(((idx + 1) / 11) * 100);

  currentActiveUnit.status = targetCode;
  currentActiveUnit.currentStageIndex = idx;
  currentActiveUnit.stageIdx = idx;
  currentActiveUnit.stage = targetCode;
  currentActiveUnit.progress = newProgress;
  currentActiveUnit.badge = getBadgeClassForStatus(targetCode);

  // Sync with ptProjects
  ptProjects.forEach(pt => {
    const u = pt.units.find(item => item.id === currentActiveUnit.id);
    if (u) Object.assign(u, currentActiveUnit);
  });
  savePTProjects();
  renderPTProjects();

  // Sync with orders
  const ord = orders.find(o => o.id === currentActiveUnit.id);
  if (ord) {
    ord.status = targetCode;
    ord.currentStageIndex = idx;
    ord.progress = newProgress;
  }
  if (selectedOrder && selectedOrder.id === currentActiveUnit.id) {
    selectedOrder.status = targetCode;
    selectedOrder.currentStageIndex = idx;
    selectedOrder.progress = newProgress;
    renderStepper(selectedOrder, true);
    updateDetailPanel(selectedOrder);
  }
  renderOrdersTable();
  populateStepperOrderSelector();

  // Re-render modal to reflect changes
  openTrafoDetailModal(currentActiveUnit, currentActivePT);
  showToast(`⚡ Tahapan ${currentActiveUnit.id} beralih ke ${targetCode} (${newProgress}%)`);
}

// Enter Edit Mode in Trafo Detail Modal
function enterTrafoEditMode() {
  if (!currentActiveUnit) return;
  
  const viewMode = document.getElementById('trafoDetailViewMode');
  const editMode = document.getElementById('trafoDetailEditMode');
  const viewFooter = document.getElementById('trafoDetailViewFooter');
  const editFooter = document.getElementById('trafoDetailEditFooter');
  const modalTitle = document.getElementById('mModalTitle');

  if (viewMode) viewMode.style.display = 'none';
  if (editMode) editMode.style.display = 'flex';
  if (viewFooter) viewFooter.style.display = 'none';
  if (editFooter) editFooter.style.display = 'flex';
  if (modalTitle) modalTitle.innerText = `Edit Progres & Spesifikasi Unit: ${currentActiveUnit.id}`;

  // Populate form with current unit data
  document.getElementById('inpEditNama').value = currentActiveUnit.nama || 'Trafo Power';
  document.getElementById('inpEditCap').value = currentActiveUnit.cap || currentActiveUnit.kapasitas || '500 kVA';
  document.getElementById('inpEditVolt').value = currentActiveUnit.volt || currentActiveUnit.tegangan || '20 kV / 400 V';
  document.getElementById('inpEditOperator').value = currentActiveUnit.operator || 'I WAYAN EVA VERDIANA';
  document.getElementById('inpEditDeadline').value = currentActiveUnit.dead || currentActiveUnit.deadline || '20/06/2024';
  
  const locVal = currentActivePT ? currentActivePT.location : (currentActiveUnit.location || 'Refinery Unit IV Cilacap, Jawa Tengah');
  document.getElementById('inpEditLocation').value = locVal;

  const prjVal = currentActivePT ? currentActivePT.project : (currentActiveUnit.project || 'TRAFO POWER 20kV');
  document.getElementById('inpEditProject').value = prjVal;

  // Set Stage dropdown
  const stgSel = document.getElementById('inpEditStage');
  if (stgSel) {
    stgSel.value = currentActiveUnit.status || 'ASSEMBLY';
  }

  // Set Progress
  const prgVal = currentActiveUnit.progress !== undefined ? currentActiveUnit.progress : 60;
  document.getElementById('inpEditProgressRange').value = prgVal;
  document.getElementById('inpEditProgressNum').value = prgVal;
  document.getElementById('editProgressDisplay').innerText = `${prgVal}%`;

  // Set QC
  const qc = currentActiveUnit.qc || { tank: 'PASS', core: 'PASS', winding: 'IN PROGRESS' };
  document.getElementById('inpEditQcTank').value = qc.tank || 'PASS';
  document.getElementById('inpEditQcCore').value = qc.core || 'PASS';
  document.getElementById('inpEditQcWinding').value = qc.winding || 'IN PROGRESS';
}

// Exit Edit Mode back to View Mode
function exitTrafoEditMode(silent = false) {
  const viewMode = document.getElementById('trafoDetailViewMode');
  const editMode = document.getElementById('trafoDetailEditMode');
  const viewFooter = document.getElementById('trafoDetailViewFooter');
  const editFooter = document.getElementById('trafoDetailEditFooter');
  const modalTitle = document.getElementById('mModalTitle');

  if (viewMode) viewMode.style.display = 'flex';
  if (editMode) editMode.style.display = 'none';
  if (viewFooter) viewFooter.style.display = 'flex';
  if (editFooter) editFooter.style.display = 'none';
  if (modalTitle) modalTitle.innerText = 'Detail Progres & Spesifikasi Trafo Unit';
}

// Stage change listener in edit form
function onEditStageSelect(stageCode) {
  const recommendedProgress = STAGE_PROGRESS_MAP[stageCode] !== undefined ? STAGE_PROGRESS_MAP[stageCode] : 50;
  document.getElementById('inpEditProgressRange').value = recommendedProgress;
  document.getElementById('inpEditProgressNum').value = recommendedProgress;
  document.getElementById('editProgressDisplay').innerText = `${recommendedProgress}%`;
}

// Progress slider/input sync
function onEditProgressInput(val) {
  const num = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
  document.getElementById('inpEditProgressRange').value = num;
  document.getElementById('inpEditProgressNum').value = num;
  document.getElementById('editProgressDisplay').innerText = `${num}%`;
}

// Save Changes from Edit Form
function handleSaveTrafoEdit(e) {
  e.preventDefault();
  if (!currentActiveUnit) return;

  const nama = document.getElementById('inpEditNama').value.trim();
  const cap = document.getElementById('inpEditCap').value.trim();
  const volt = document.getElementById('inpEditVolt').value.trim();
  const op = document.getElementById('inpEditOperator').value;
  const deadline = document.getElementById('inpEditDeadline').value.trim();
  const loc = document.getElementById('inpEditLocation').value.trim();
  const prj = document.getElementById('inpEditProject').value.trim();
  const stage = document.getElementById('inpEditStage').value;
  const progress = parseInt(document.getElementById('inpEditProgressNum').value, 10) || 0;
  const qcTank = document.getElementById('inpEditQcTank').value;
  const qcCore = document.getElementById('inpEditQcCore').value;
  const qcWinding = document.getElementById('inpEditQcWinding').value;

  const stageIdx = getStageIdxFromStatus(stage);
  const badgeClass = getBadgeClassForStatus(stage);

  // Update active unit in-memory
  currentActiveUnit.nama = nama;
  currentActiveUnit.cap = cap;
  currentActiveUnit.kapasitas = cap;
  currentActiveUnit.volt = volt;
  currentActiveUnit.tegangan = volt;
  currentActiveUnit.operator = op;
  currentActiveUnit.dead = deadline;
  currentActiveUnit.deadline = deadline;
  currentActiveUnit.status = stage;
  currentActiveUnit.progress = progress;
  currentActiveUnit.stage = stage;
  currentActiveUnit.stageIdx = stageIdx;
  currentActiveUnit.currentStageIndex = stageIdx;
  currentActiveUnit.badge = badgeClass;
  currentActiveUnit.qc = { tank: qcTank, core: qcCore, winding: qcWinding };

  if (currentActivePT) {
    currentActivePT.location = loc;
    currentActivePT.project = prj;
  }

  // 1. Sync across ptProjects
  ptProjects.forEach(pt => {
    const u = pt.units.find(item => item.id === currentActiveUnit.id);
    if (u) Object.assign(u, currentActiveUnit);
  });
  savePTProjects();
  renderPTProjects();

  // 2. Sync across orders array
  const ord = orders.find(o => o.id === currentActiveUnit.id);
  if (ord) {
    ord.nama = nama;
    ord.kapasitas = cap;
    ord.tegangan = volt;
    ord.operator = op;
    ord.deadline = deadline;
    ord.status = stage;
    ord.progress = progress;
    ord.currentStageIndex = stageIdx;
  }
  if (selectedOrder && selectedOrder.id === currentActiveUnit.id) {
    Object.assign(selectedOrder, currentActiveUnit);
    renderStepper(selectedOrder, true);
    updateDetailPanel(selectedOrder);
  }
  renderOrdersTable();
  populateStepperOrderSelector();

  // 3. Sync across prj1Units / prj2Units
  [prj1Units, prj2Units].forEach(list => {
    const u = list.find(item => item.id === currentActiveUnit.id);
    if (u) {
      u.cap = cap;
      u.volt = volt;
      u.status = stage;
      u.progress = progress;
      u.stageIdx = stageIdx;
      u.operator = op;
      u.dead = deadline;
      u.badge = badgeClass;
    }
  });
  renderProjectView(prj1Units, 'prj1TableBody', 'prj1GanttBody', 'prj1');
  renderProjectView(prj2Units, 'prj2TableBody', 'prj2GanttBody', 'prj2');

  // Add activity log
  activityLogs.unshift({
    icon: 'blue',
    iconClass: 'fa-solid fa-pen-to-square',
    boldText: `Data spesifikasi & tahapan ${currentActiveUnit.id} diperbarui`,
    subText: `${currentActiveUnit.id} • ${stage} (${progress}%)`,
    time: 'Baru saja'
  });
  renderActivityLogs();

  // Exit edit mode and refresh view modal
  exitTrafoEditMode(true);
  openTrafoDetailModal(currentActiveUnit, currentActivePT);
  showToast(`✅ Spesifikasi & tahapan ${currentActiveUnit.id} berhasil disimpan!`);
}

// Print / Export Sales Order (SO) & QC Document
function printSOUnit(unitParam, ptParam) {
  const unit = unitParam || currentActiveUnit || selectedOrder || (orders && orders[0]) || {};
  const pt   = ptParam || currentActivePT || {
    pt: 'PT MITRA INDUSTRI',
    ptShort: 'MITRA',
    project: 'TRAFO DISTRIBUSI 20kV',
    contract: 'SO/MTR/2026/001',
    location: 'Pabrik Trafo SYMTRAFLOW'
  };

  const idUnit = unit.id || 'TRF-001';
  const namaUnit = unit.nama || unit.name || 'Trafo Power';
  const capUnit = unit.cap || unit.kapasitas || '1000 kVA';
  const voltUnit = unit.volt || unit.tegangan || '20 kV / 400 V';
  const statusUnit = unit.status || 'ASSEMBLY';
  const progressUnit = unit.progress !== undefined ? unit.progress : 60;
  const operatorUnit = unit.operator || 'I WAYAN EVA VERDIANA';
  const deadlineUnit = unit.dead || unit.deadline || '30/06/2024';
  const todayStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

  // Generate Stage Checksheet Rows
  const currentStageIdx = getStageIdxFromStatus(statusUnit);
  const stageRowsHTML = STAGES.map((stg, i) => {
    let stgStatus = 'Menunggu';
    let badgeBg = '#f1f5f9';
    let badgeColor = '#64748b';
    let dateVal = '-';

    if (statusUnit === 'SELESAI' || i < currentStageIdx) {
      stgStatus = 'SELESAI';
      badgeBg = '#dcfce7';
      badgeColor = '#15803d';
      dateVal = 'Terverifikasi OK';
    } else if (i === currentStageIdx && statusUnit !== 'BELUM MULAI') {
      stgStatus = 'IN PROGRESS';
      badgeBg = '#fef3c7';
      badgeColor = '#b45309';
      dateVal = 'Sedang Dikerjakan';
    }

    return `
      <tr>
        <td style="text-align:center; font-weight:bold;">${i + 1}</td>
        <td><b>${stg.code}</b> (${stg.name})</td>
        <td style="text-align:center;"><span style="background:${badgeBg}; color:${badgeColor}; padding:3px 8px; border-radius:4px; font-weight:bold; font-size:11px;">${stgStatus}</span></td>
        <td style="text-align:center; font-size:11px;">${dateVal}</td>
        <td style="text-align:center;">${i <= currentStageIdx ? operatorUnit : '-'}</td>
        <td style="text-align:center;">${i < currentStageIdx ? '✓ ACC QC' : (i === currentStageIdx ? '⏳ Inspecting' : '-')}</td>
      </tr>
    `;
  }).join('');

  const printableHTML = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>SO Produksi Trafo — ${idUnit}</title>
      <style>
        @page { size: A4 portrait; margin: 12mm 15mm; }
        body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; margin: 0; padding: 0; font-size: 12px; line-height: 1.4; }
        .kop-surat { display: flex; align-items: center; justify-content: space-between; border-bottom: 3px double #0f172a; padding-bottom: 12px; margin-bottom: 15px; }
        .kop-logo { font-size: 20px; font-weight: 900; color: #1e3a8a; letter-spacing: 0.5px; }
        .kop-sub { font-size: 11px; color: #64748b; font-weight: 600; }
        .doc-title { text-align: center; margin: 15px 0 20px 0; }
        .doc-title h2 { margin: 0; font-size: 15px; text-transform: uppercase; color: #0f172a; letter-spacing: 0.5px; }
        .doc-title p { margin: 4px 0 0 0; font-size: 11px; color: #475569; font-weight: bold; }
        .grid-info { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px; }
        .info-box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px 14px; background: #f8fafc; }
        .info-title { font-weight: bold; font-size: 11px; color: #1e3a8a; text-transform: uppercase; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px; }
        .info-row { display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 11px; }
        .info-label { color: #64748b; }
        .info-value { font-weight: bold; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px; }
        th { background: #1e3a8a; color: #fff; text-align: left; padding: 6px 10px; text-transform: uppercase; font-size: 10px; letter-spacing: 0.5px; }
        td { padding: 6px 10px; border-bottom: 1px solid #e2e8f0; }
        tr:nth-child(even) { background: #f8fafc; }
        .section-header { font-size: 12px; font-weight: bold; color: #0f172a; margin-top: 15px; text-transform: uppercase; border-left: 4px solid #1e3a8a; padding-left: 8px; }
        .signatures { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; text-align: center; margin-top: 35px; page-break-inside: avoid; }
        .sig-box { border: 1px solid #e2e8f0; padding: 10px; border-radius: 6px; }
        .sig-title { font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase; }
        .sig-space { height: 45px; }
        .sig-name { font-weight: bold; border-top: 1px solid #94a3b8; padding-top: 4px; display: inline-block; width: 80%; }
        .stamp { font-size: 9px; color: #94a3b8; margin-top: 2px; }
        @media print {
          body { padding: 0; background: #fff; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="kop-surat">
        <div>
          <div class="kop-logo">⚡ SYMTRAFLOW PRODUCTION SYSTEM</div>
          <div class="kop-sub">PT WELTRAF SYMPHOS INDONESIA — MANUFAKTUR TRAFO DISTRIBUSI & POWER</div>
          <div style="font-size:10px; color:#64748b;">Kawasan Industri Manufaktur Trafo, Gedung Utama Lt. 2 • Telp: (021) 8901-2244</div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:900; font-size:14px; color:#1e3a8a;">LEMBAR KERJA SO</div>
          <div style="font-size:10px; color:#64748b;">Tgl Cetak: ${todayStr}</div>
        </div>
      </div>

      <div class="doc-title">
        <h2>SALES ORDER (SO) & CHECKSHEET QA TRAFO</h2>
        <p>NO. DOKUMEN: SO/${idUnit}/${new Date().getFullYear()}</p>
      </div>

      <div class="grid-info">
        <div class="info-box">
          <div class="info-title">1. INFORMASI PELANGGAN & KONTRAK</div>
          <div class="info-row"><span class="info-label">Perusahaan (PT):</span><span class="info-value">${pt.pt || 'PT MITRA INDUSTRI'}</span></div>
          <div class="info-row"><span class="info-label">Nama Proyek:</span><span class="info-value">${pt.project || 'TRAFO DISTRIBUSI 20kV'}</span></div>
          <div class="info-row"><span class="info-label">Nomor Kontrak / SO:</span><span class="info-value">${pt.contract || 'SO/MTR/2026/001'}</span></div>
          <div class="info-row"><span class="info-label">Lokasi Tujuan:</span><span class="info-value">${pt.location || 'Pabrik Trafo SYMTRAFLOW'}</span></div>
        </div>

        <div class="info-box">
          <div class="info-title">2. SPESIFIKASI TRAFO UNIT</div>
          <div class="info-row"><span class="info-label">No. SO Unit:</span><span class="info-value" style="color:#1e3a8a;">${idUnit}</span></div>
          <div class="info-row"><span class="info-label">Jenis Trafo:</span><span class="info-value">${namaUnit}</span></div>
          <div class="info-row"><span class="info-label">Kapasitas Nominal:</span><span class="info-value">${capUnit}</span></div>
          <div class="info-row"><span class="info-label">Tegangan (Prim/Sek):</span><span class="info-value">${voltUnit}</span></div>
          <div class="info-row"><span class="info-label">Sales Officer:</span><span class="info-value">${operatorUnit}</span></div>
          <div class="info-row"><span class="info-label">Target Deadline:</span><span class="info-value" style="color:#dc2626;">${deadlineUnit}</span></div>
        </div>
      </div>

      <div class="section-header">3. CHECKSHEET 11 STAGE PRODUKSI & INSPEKSI MANUFAKTUR</div>
      <table>
        <thead>
          <tr>
            <th style="width:30px; text-align:center;">No</th>
            <th>Tahapan Stage Produksi</th>
            <th style="text-align:center;">Status Progress</th>
            <th style="text-align:center;">Waktu / Catatan</th>
            <th style="text-align:center;">Sales Officer</th>
            <th style="text-align:center;">Verifikasi QC</th>
          </tr>
        </thead>
        <tbody>
          ${stageRowsHTML}
        </tbody>
      </table>

      <div class="section-header">4. HASIL INSPEKSI TEST QUALITY CONTROL (QC)</div>
      <table>
        <thead>
          <tr>
            <th style="width:30px; text-align:center;">No</th>
            <th>Item Pengujian Listrik & Mekanikal</th>
            <th>Standar Acuan</th>
            <th style="text-align:center;">Hasil Ukur</th>
            <th style="text-align:center;">Status QC</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="text-align:center;">1</td>
            <td>Tank Pressure & Oil Leakage Test</td>
            <td>0.5 Bar / 24 Jam</td>
            <td style="text-align:center;">0.5 Bar (No Leak)</td>
            <td style="text-align:center; font-weight:bold; color:#15803d;">PASS</td>
          </tr>
          <tr>
            <td style="text-align:center;">2</td>
            <td>Core Loss & Turn Ratio Measurement</td>
            <td>IEC 60076-1 Tol. ±0.5%</td>
            <td style="text-align:center;">Ratio 50:1 (Tol 0.1%)</td>
            <td style="text-align:center; font-weight:bold; color:#15803d;">PASS</td>
          </tr>
          <tr>
            <td style="text-align:center;">3</td>
            <td>Winding Resistance Test</td>
            <td>Phase Balance &lt; 1%</td>
            <td style="text-align:center;">0.42 Ohm (Bal 0.2%)</td>
            <td style="text-align:center; font-weight:bold; color:#15803d;">PASS</td>
          </tr>
          <tr>
            <td style="text-align:center;">4</td>
            <td>Applied HV Dielectric Test (20kV)</td>
            <td>50 kV / 1 Min</td>
            <td style="text-align:center;">50 kV (No Breakdown)</td>
            <td style="text-align:center; font-weight:bold; color:#b45309;">${progressUnit >= 70 ? 'PASS' : 'IN INSPECTION'}</td>
          </tr>
        </tbody>
      </table>

      <div class="signatures">
        <div class="sig-box">
          <div class="sig-title">Sales Officer Penanggung Jawab</div>
          <div class="sig-space"></div>
          <div class="sig-name">${operatorUnit}</div>
          <div class="stamp">Sales & Marketing Dept.</div>
        </div>

        <div class="sig-box">
          <div class="sig-title">Diperiksa Oleh (QC Insp)</div>
          <div class="sig-space"></div>
          <div class="sig-name">Ir. Bambang Triyono</div>
          <div class="stamp">Supervisor Quality Assurance</div>
        </div>

        <div class="sig-box">
          <div class="sig-title">Disetujui Oleh (Manajer)</div>
          <div class="sig-space"></div>
          <div class="sig-name">Jodi (Super Admin)</div>
          <div class="stamp">Head of Production SYMTRAFLOW</div>
        </div>
      </div>

    </body>
    </html>
  `;

  // Create an iframe to print cleanly without popup block issues
  let printIframe = document.getElementById('soPrintIframe');
  if (!printIframe) {
    printIframe = document.createElement('iframe');
    printIframe.id = 'soPrintIframe';
    printIframe.style.position = 'fixed';
    printIframe.style.right = '0';
    printIframe.style.bottom = '0';
    printIframe.style.width = '0px';
    printIframe.style.height = '0px';
    printIframe.style.border = 'none';
    document.body.appendChild(printIframe);
  }

  const iframeDoc = printIframe.contentWindow || printIframe.contentDocument;
  const doc = iframeDoc.document || iframeDoc;

  doc.open();
  doc.write(printableHTML);
  doc.close();

  if (typeof showToast === 'function') {
    showToast(`📄 Membuka Cetak Dokumen SO & QA Trafo ${idUnit}...`);
  }

  setTimeout(() => {
    try {
      printIframe.contentWindow.focus();
      printIframe.contentWindow.print();
    } catch(err) {
      console.warn('Print error fallback:', err);
    }
  }, 300);
}

const printSPKUnit = printSOUnit;

// Modal Toggle Helpers
function openNewOrderModal() {
  const sel = document.getElementById('inpProyek');
  if (sel) {
    sel.innerHTML = '';
    ptProjects.forEach(pt => {
      const opt = document.createElement('option');
      opt.value = pt.id;
      opt.innerText = `${pt.pt} (${pt.project})`;
      sel.appendChild(opt);
    });
    const opt1 = document.createElement('option');
    opt1.value = 'PRJ-240522-01';
    opt1.innerText = 'PRJ-240522-01 (PROYEK TRAFO 10 UNIT)';
    sel.appendChild(opt1);
    const opt2 = document.createElement('option');
    opt2.value = 'PRJ-240522-02';
    opt2.innerText = 'PRJ-240522-02 (PROYEK TRAFO 5 UNIT)';
    sel.appendChild(opt2);
  }
  document.getElementById('newOrderModal').classList.add('active');
}

// (openFullDetailModal is implemented below with full read-only electrical & mechanical stages support)

function openExportModal() {
  document.getElementById('exportModal').classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function triggerDownloadReport() {
  const fmt = document.getElementById('exportFormat').value;
  closeModal('exportModal');
  showToast(`📥 Mengunduh Laporan Produksi Trafo (.${fmt})...`);
}

// Toast Notification Display Helper
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// User Accounts State (Stored in LocalStorage & Synced with Supabase)
let systemAccounts = JSON.parse(localStorage.getItem('SYMTRAFLOW_USERS')) || {
  superadmin: { username: 'Jodi', name: 'Super Administrator', pass: 'symphos1011', role: 'Super Admin', avatar: '' },
  admin: { username: 'Admin', name: 'Administrator Produksi', pass: 'admin123', role: 'Admin', avatar: '' }
};

// Migrate old superadmin default credentials if present
if (systemAccounts.superadmin) {
  if (systemAccounts.superadmin.username === 'SuperAdmin') systemAccounts.superadmin.username = 'Jodi';
  if (systemAccounts.superadmin.pass === 'super123') systemAccounts.superadmin.pass = 'symphos1011';
}

// Ensure avatar field exists on older localStorage data
if (!systemAccounts.superadmin.avatar) systemAccounts.superadmin.avatar = '';
if (!systemAccounts.admin.avatar) systemAccounts.admin.avatar = '';

// Populate Settings UI with current user account data
function loadUserAccountsUI() {
  const suUser = document.getElementById('userSuperAdminUsername');
  const suName = document.getElementById('userSuperAdminName');
  const suPass = document.getElementById('userSuperAdminPassword');

  const admUser = document.getElementById('userAdminUsername');
  const admName = document.getElementById('userAdminName');
  const admPass = document.getElementById('userAdminPassword');

  if (suUser) suUser.value = systemAccounts.superadmin.username;
  if (suName) suName.value = systemAccounts.superadmin.name;
  if (suPass) suPass.value = systemAccounts.superadmin.pass;

  if (admUser) admUser.value = systemAccounts.admin.username;
  if (admName) admName.value = systemAccounts.admin.name;
  if (admPass) admPass.value = systemAccounts.admin.pass;

  // Restore saved avatars
  applyAvatarToCard('superadmin', systemAccounts.superadmin.avatar);
  applyAvatarToCard('admin', systemAccounts.admin.avatar);
}

// Toggle Password Field Visibility
function togglePassVisibility(inputId) {
  const inp = document.getElementById(inputId);
  if (inp) {
    inp.type = inp.type === 'password' ? 'text' : 'password';
  }
}

// Toggle Login Password Field Visibility & Eye Icon
function toggleLoginPassword() {
  const inp = document.getElementById('loginPassword');
  const icon = document.getElementById('loginEyeIcon');
  if (!inp) return;
  if (inp.type === 'password') {
    inp.type = 'text';
    if (icon) {
      icon.className = 'fa-regular fa-eye-slash';
    }
  } else {
    inp.type = 'password';
    if (icon) {
      icon.className = 'fa-regular fa-eye';
    }
  }
}

// Apply avatar Base64 image to the card avatar display
function applyAvatarToCard(roleKey, base64) {
  const isSuper = roleKey === 'superadmin';
  const wrapperSuffix = isSuper ? 'SuperAdmin' : 'Admin';
  const icon = document.getElementById(`avatar${wrapperSuffix}Icon`);
  const img  = document.getElementById(`avatar${wrapperSuffix}Img`);
  if (!img) return;
  if (base64) {
    img.src = base64;
    img.style.display = 'block';
    if (icon) icon.style.display = 'none';
  } else {
    img.style.display = 'none';
    if (icon) icon.style.display = '';
  }
}

// Handle Avatar File Upload
function handleAvatarChange(roleKey, input) {
  const file = input.files[0];
  if (!file) return;

  // Validate file size (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    showToast('⚠️ Ukuran foto terlalu besar! Maksimal 2MB.');
    input.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64 = e.target.result;
    systemAccounts[roleKey].avatar = base64;
    localStorage.setItem('SYMTRAFLOW_USERS', JSON.stringify(systemAccounts));
    applyAvatarToCard(roleKey, base64);

    // Update top navbar avatar if current logged-in user
    updateNavAvatar(roleKey);
    showToast(`✅ Foto ${roleKey === 'superadmin' ? 'Super Admin' : 'Admin'} berhasil diperbarui!`);
  };
  reader.readAsDataURL(file);
}

// Update the top navigation bar user avatar
function updateNavAvatar(roleKey) {
  const navAvatar = document.getElementById('navUserAvatar');
  const navAvatarIcon = document.getElementById('navUserAvatarIcon');
  if (!navAvatar) return;
  const base64 = systemAccounts[roleKey].avatar;
  if (base64) {
    navAvatar.src = base64;
    navAvatar.style.display = 'block';
    if (navAvatarIcon) navAvatarIcon.style.display = 'none';
  }
}

// Save User Account Handler
function handleSaveUser(roleKey, e) {
  e.preventDefault();
  
  if (roleKey === 'superadmin') {
    systemAccounts.superadmin.username = document.getElementById('userSuperAdminUsername').value.trim();
    systemAccounts.superadmin.name = document.getElementById('userSuperAdminName').value.trim();
    systemAccounts.superadmin.pass = document.getElementById('userSuperAdminPassword').value.trim();
  } else if (roleKey === 'admin') {
    systemAccounts.admin.username = document.getElementById('userAdminUsername').value.trim();
    systemAccounts.admin.name = document.getElementById('userAdminName').value.trim();
    systemAccounts.admin.pass = document.getElementById('userAdminPassword').value.trim();
  }

  // Save to LocalStorage
  localStorage.setItem('SYMTRAFLOW_USERS', JSON.stringify(systemAccounts));

  // Sync to Supabase app_users table if connected
  if (typeof getSupabaseClient === 'function' && isSupabaseConfigured()) {
    const client = getSupabaseClient();
    const targetUser = systemAccounts[roleKey];
    client.from('app_users').upsert({
      username: targetUser.username,
      password: targetUser.pass,
      full_name: targetUser.name,
      role: targetUser.role
    }, { onConflict: 'username' }).then(() => {
      console.log(`⚡ Synced user ${targetUser.username} to Supabase!`);
    });
  }

  showToast(`✅ Akun ${roleKey === 'superadmin' ? 'Super Admin' : 'Admin'} berhasil diperbarui!`);
}

// ===== WELCOME POPUP =====
function showWelcomePopup(user, roleKey) {
  // Remove existing if any
  const existing = document.getElementById('welcomeOverlay');
  if (existing) existing.remove();

  const isSuperAdmin = roleKey === 'superadmin';
  const displayName = isSuperAdmin ? 'Jodi Setiawan' : user.name;
  const now = new Date();
  const hours = now.getHours();
  let timeGreet = 'Selamat Malam';
  if (hours >= 5 && hours < 12)  timeGreet = 'Selamat Pagi';
  else if (hours >= 12 && hours < 15) timeGreet = 'Selamat Siang';
  else if (hours >= 15 && hours < 18) timeGreet = 'Selamat Sore';

  const overlay = document.createElement('div');
  overlay.className = 'welcome-overlay';
  overlay.id = 'welcomeOverlay';
  overlay.innerHTML = `
    <div class="welcome-modal">
      <span class="welcome-stars">✨</span>
      <div class="welcome-avatar-ring">
        <i class="fa-solid ${isSuperAdmin ? 'fa-user-shield' : 'fa-user-gear'}"></i>
      </div>
      <div class="welcome-greeting">${timeGreet} 👋</div>
      <div class="welcome-name">${displayName}</div>
      <div class="welcome-role-badge">
        <i class="fa-solid fa-shield-halved" style="font-size:10px;"></i>
        ${user.role}
      </div>
      <div class="welcome-divider"></div>
      <div class="welcome-message">
        Anda berhasil masuk sebagai <strong>${user.role}</strong>.<br>
        Sistem Symtraflow siap digunakan.
      </div>
      <button class="welcome-btn" id="welcomeCloseBtn">
        <i class="fa-solid fa-arrow-right-to-bracket" style="margin-right:8px;"></i>
        Mulai Bekerja
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  function closeWelcome() {
    overlay.classList.add('hide');
    setTimeout(() => overlay.remove(), 350);
  }

  document.getElementById('welcomeCloseBtn').addEventListener('click', closeWelcome);
  // Auto close after 5 seconds
  setTimeout(closeWelcome, 5000);
}

// Login & Logout Authentication Handlers
function handleLogin(e) {
  e.preventDefault();
  const inputUser = document.getElementById('loginUsername').value.trim();
  const inputPass = document.getElementById('loginPassword').value.trim();
  const loginScreen = document.getElementById('loginScreen');

  // Verify against SymtraSync RBAC or fallback credentials
  let authenticatedUser = null;
  let roleKey = null;

  if (typeof window.SymtraSync !== 'undefined') {
    authenticatedUser = window.SymtraSync.authenticateUser(inputUser, inputPass);
    if (authenticatedUser) {
      roleKey = authenticatedUser.rolePreset || (authenticatedUser.role === 'Super Admin' ? 'superadmin' : 'admin');
    }
  }

  if (!authenticatedUser) {
    if (inputUser.toLowerCase() === systemAccounts.superadmin.username.toLowerCase() && inputPass === systemAccounts.superadmin.pass) {
      authenticatedUser = systemAccounts.superadmin;
      roleKey = 'superadmin';
    } else if (inputUser.toLowerCase() === systemAccounts.admin.username.toLowerCase() && inputPass === systemAccounts.admin.pass) {
      authenticatedUser = systemAccounts.admin;
      roleKey = 'admin';
    } else if (inputUser.toLowerCase() === 'jodi' && inputPass === 'symphos1011') {
      authenticatedUser = systemAccounts.superadmin;
      roleKey = 'superadmin';
    } else if (inputUser.toLowerCase() === 'admin' && inputPass === 'admin123') {
      authenticatedUser = systemAccounts.admin;
      roleKey = 'admin';
    }
  }

  if (authenticatedUser) {
    // Ensure permissions object exists
    if (!authenticatedUser.permissions) {
      authenticatedUser.permissions = {
        all: authenticatedUser.role === 'Super Admin' || roleKey === 'superadmin',
        proyek_edit: true,
        produksi_edit: true,
        pengiriman_edit: true
      };
    }

    sessionStorage.setItem('SYMTRAFLOW_AUTH_USER', JSON.stringify({
      id: authenticatedUser.id || 'usr_active',
      username: authenticatedUser.username,
      name: authenticatedUser.name,
      role: authenticatedUser.role,
      avatar: authenticatedUser.avatar || '',
      roleKey: roleKey,
      permissions: authenticatedUser.permissions
    }));

    if (loginScreen) {
      loginScreen.classList.add('hidden');
    }

    const navName = document.querySelector('.user-nav-name');
    const navRole = document.querySelector('.user-nav-role');

    if (navName) {
      navName.innerHTML = `${authenticatedUser.name} <i class="fa-solid fa-chevron-down" style="font-size: 10px; color: #64748b;"></i>`;
    }
    if (navRole) {
      const isSuper = authenticatedUser.role === 'Super Admin' || authenticatedUser.permissions?.all;
      const tag = isSuper ? '<span style="font-size:9px; background:#e11d48; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">SUPER</span>' :
                  (authenticatedUser.permissions?.proyek_edit && !authenticatedUser.permissions?.produksi_edit ? '<span style="font-size:9px; background:#2563eb; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">SO ONLY</span>' :
                  (!authenticatedUser.permissions?.proyek_edit && authenticatedUser.permissions?.produksi_edit ? '<span style="font-size:9px; background:#f59e0b; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">PRODUKSI ONLY</span>' : ''));
      navRole.innerHTML = `${authenticatedUser.role} ${tag}`;
    }

    // Set navbar avatar photo from saved profile
    const navAvatar = document.getElementById('navUserAvatar');
    const navAvatarIcon = document.getElementById('navUserAvatarIcon');
    if (navAvatar && authenticatedUser.avatar) {
      navAvatar.src = authenticatedUser.avatar;
      navAvatar.style.display = 'block';
      if (navAvatarIcon) navAvatarIcon.style.display = 'none';
    } else if (navAvatar) {
      navAvatar.src = 'assets/dashboard_user_avatar.jpg';
      navAvatar.style.display = 'block';
      if (navAvatarIcon) navAvatarIcon.style.display = 'none';
    }

    // Default to Dashboard view
    updateRoleBasedUIVisibility(authenticatedUser);
    switchMainTab('dashboard');
    showWelcomePopup(authenticatedUser, roleKey);
  } else {
    showToast(`⚠️ Username atau Password salah! Periksa Portal Admin.`);
  }
}

function handleLogout() {
  sessionStorage.removeItem('SYMTRAFLOW_AUTH_USER');
  localStorage.removeItem('SYMTRAFLOW_ACTIVE_SESSION');
  const loginScreen = document.getElementById('loginScreen');
  if (loginScreen) {
    loginScreen.classList.remove('hidden');
  }
  // Clear input fields
  const u = document.getElementById('loginUsername');
  const p = document.getElementById('loginPassword');
  if (u) u.value = '';
  if (p) p.value = '';

  // Reset nav avatar
  const navAvatar = document.getElementById('navUserAvatar');
  const navAvatarIcon = document.getElementById('navUserAvatarIcon');
  if (navAvatar) navAvatar.style.display = 'none';
  if (navAvatarIcon) navAvatarIcon.style.display = '';
  
  updateRoleBasedUIVisibility(null);
  showToast('🔒 Anda telah keluar dari sistem.');
}

/* ==========================================================================
   SYMPHOS ELECTRIC - PRODUCTION ERP LOGIC
   Proyek (SO), Produksi, Pengiriman, & Master Data
   ========================================================================== */

// --- Global Data Stores for the ERP Modules ---
const defaultERPSalesOrders = [];

function getERPSalesOrders() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_ERP_SALES_ORDERS_V2');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading ERP Sales Orders:', e);
  }
  return [];
}

function saveERPSalesOrders(data) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_ERP_SALES_ORDERS_V2', data, 'Pembaruan daftar Sales Order (SO)');
    } else {
      localStorage.setItem('SYMTRAFLOW_ERP_SALES_ORDERS_V2', JSON.stringify(data));
    }
    if (typeof window !== 'undefined' && window.SymtraSync) {
      window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
        action: 'SALES_ORDERS_UPDATED',
        desc: 'Pembaruan daftar Sales Order (SO)'
      });
    }
  } catch (e) {
    console.error('Error saving ERP Sales Orders:', e);
  }
}

let erpSalesOrders = getERPSalesOrders();

function getERPProduksiUnits() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_ERP_PRODUKSI_UNITS_V1');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch(e){}
  return [];
}

function saveERPProduksiUnits(units) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_ERP_PRODUKSI_UNITS_V1', units, 'Pembaruan status unit produksi');
    } else {
      localStorage.setItem('SYMTRAFLOW_ERP_PRODUKSI_UNITS_V1', JSON.stringify(units));
    }
    if (typeof window !== 'undefined' && window.SymtraSync) {
      window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
        action: 'ERP_UNITS_UPDATED',
        desc: 'Pembaruan status unit produksi'
      });
    }
  } catch(e){}
}

let erpProduksiUnits = getERPProduksiUnits();

function getERPShipments() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_ERP_SHIPMENTS_V1');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(s => {
          const c = (s.customer || '').toUpperCase();
          const u = (s.unitNo || '').toUpperCase();
          const so = (s.soNumber || '').toUpperCase();
          return !c.includes('PERTAMINA') && !c.includes('PUPUK') && !c.includes('KALTIM') && !c.includes('PLN') &&
                 !u.includes('PTM') && !u.includes('PKT') && !u.includes('PLN');
        });
      }
    }
  } catch(e){}
  return [];
}

function saveERPShipments(list) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_ERP_SHIPMENTS_V1', list, 'Pembaruan jadwal & data pengiriman trafo');
    } else {
      localStorage.setItem('SYMTRAFLOW_ERP_SHIPMENTS_V1', JSON.stringify(list));
    }
    if (typeof window !== 'undefined' && window.SymtraSync) {
      window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
        action: 'SHIPMENTS_UPDATED',
        desc: 'Pembaruan jadwal & data pengiriman trafo'
      });
    }
  } catch(e){}
}

let erpShipments = getERPShipments();
let activeTrackingShipmentIndex = 0;

// --- Main Tab Switcher Function ---
function switchMainTab(tabName) {
  try {
    sessionStorage.setItem('SYMTRAFLOW_ACTIVE_TAB', tabName);
  } catch(e) {}

  // Handle Full-width Dashboard vs Module Sidebar Visibility
  // Di Dashboard: tampilan full-width (navbar samping tersembunyi)
  // Ketika klik Monitoring Produksi, Document Control, Proyek, dll: navbar samping baru muncul
  if (tabName === 'dashboard') {
    document.body.classList.add('dashboard-fullwidth');
    document.body.classList.remove('sidebar-desktop-collapsed');
  } else {
    document.body.classList.remove('dashboard-fullwidth');
  }
  closeMobileSidebar();

  // Access control check: Only Super Admin can access Master Data
  if (tabName === 'master-data') {
    let authUser = null;
    try {
      authUser = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || 'null');
    } catch(e) {}
    const isSuper = !!(authUser && (
      (authUser.role && authUser.role.toLowerCase().includes('super')) ||
      authUser.rolePreset === 'superadmin' ||
      authUser.permissions?.all === true
    ));
    if (!isSuper) {
      showToast('⚠️ Akses Dibatasi: Modul Master Data hanya dapat diakses oleh Super Admin.');
      switchMainTab('dashboard');
      return;
    }
  }

  const tabButtonMap = {
    'dashboard': 'menuDashboard',
    'proyek': 'menuProyek',
    'pengiriman': 'menuPengiriman',
    'master-data': 'menuMasterData',
    'monitoring': 'menuSubMonitoring',
    'single-flow': 'menuSubMonitoring',
    'material': 'menuSubDetail',
    'monitoring-material': 'menuSubDetail',
    'produksi': 'menuSubDetail',
    'detail': 'menuSubDetail',
    'multi-project': 'menuSubJadwal',
    'jadwal': 'menuSubJadwal',
    'project-pt': 'menuSubRiwayat',
    'riwayat': 'menuSubRiwayat',
    'document-control': 'menuDocumentControl',
    'smart': 'menuSmart',
    'laporan': 'menuLaporan',
    'pengaturan': 'menuPengaturan'
  };

  document.querySelectorAll('.sidebar-menu .menu-item, .sidebar-menu .submenu-item').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeBtnId = tabButtonMap[tabName];
  if (activeBtnId) {
    const activeBtn = document.getElementById(activeBtnId);
    if (activeBtn) activeBtn.classList.add('active');
  }

  // Handle Produksi parent & submenu state
  const isProduksiView = ['monitoring', 'single-flow', 'material', 'monitoring-material', 'produksi', 'detail', 'multi-project', 'jadwal', 'project-pt', 'riwayat'].includes(tabName);
  const parentProduksi = document.getElementById('menuProduksiParent');
  const submenuProduksi = document.getElementById('submenuProduksi');
  const arrowProduksi = document.getElementById('arrowProduksi');

  if (isProduksiView) {
    if (parentProduksi) parentProduksi.classList.add('open');
    if (submenuProduksi) submenuProduksi.classList.add('open');
    if (arrowProduksi) arrowProduksi.style.transform = 'rotate(180deg)';
  } else {
    if (parentProduksi) parentProduksi.classList.remove('open');
    if (submenuProduksi) submenuProduksi.classList.remove('open');
    if (arrowProduksi) arrowProduksi.style.transform = 'rotate(0deg)';
  }

  // All view containers
  const viewMap = {
    'dashboard': 'viewDashboardPortal',
    'monitoring': 'viewSingleFlow',
    'single-flow': 'viewSingleFlow',
    'material': 'viewProduksi',
    'monitoring-material': 'viewProduksi',
    'produksi': 'viewProduksi',
    'detail': 'viewProduksi',
    'multi-project': 'viewMultiProject',
    'jadwal': 'viewMultiProject',
    'project-pt': 'viewProjectPT',
    'riwayat': 'viewRiwayatProduksi',
    'document-control': 'viewDocumentControl',
    'smart': 'viewSmart',
    'proyek': 'viewProyekSO',
    'pengiriman': 'viewPengiriman',
    'master-data': 'viewMasterData',
    'laporan': 'viewLaporan',
    'pengaturan': 'viewPengaturan'
  };

  const allViews = [
    'viewDashboardPortal',
    'viewSingleFlow',
    'viewMultiProject',
    'viewProjectPT',
    'viewRiwayatProduksi',
    'viewPengaturan',
    'viewProyekSO',
    'viewProduksi',
    'viewPengiriman',
    'viewMasterData',
    'viewDocumentControl',
    'viewSmart',
    'viewLaporan'
  ];

  allViews.forEach(vId => {
    const el = document.getElementById(vId);
    if (el) el.classList.remove('active');
  });

  const targetViewId = viewMap[tabName] || 'viewDashboardPortal';
  const targetView = document.getElementById(targetViewId);
  if (targetView) targetView.classList.add('active');

  // Trigger Monitoring Material render if accessing material view
  if (['material', 'monitoring-material', 'produksi', 'detail'].includes(tabName)) {
    if (typeof renderMaterialMonitoringTable === 'function') {
      renderMaterialMonitoringTable();
    }
  }

  // Trigger FAT Calendar render if accessing jadwal / multi-project view
  if (['multi-project', 'jadwal'].includes(tabName)) {
    if (typeof renderFatCalendar === 'function') {
      renderFatCalendar();
    }
  }

  // Trigger Document Control & PO Recap render if accessing document-control view
  if (tabName === 'document-control') {
    if (typeof renderPORecapView === 'function') {
      renderPORecapView();
    }
    if (typeof renderDocumentsTable === 'function') {
      renderDocumentsTable();
    }
  }

  // Toggle dashboard sub-action bar (visible for monitoring, gantt/jadwal fat, project pt)
  const dashBar = document.getElementById('dashboardActionBar');
  if (dashBar) {
    dashBar.style.display = ['monitoring', 'single-flow', 'multi-project', 'jadwal'].includes(tabName) ? 'flex' : 'none';
  }

  // Sync sub-action bar buttons in monitoring overview
  const btnSingle = document.getElementById('btnSubSingleFlow');
  const btnMulti = document.getElementById('btnSubMultiGantt');
  const btnPT = document.getElementById('btnSubProjectPT');
  [btnSingle, btnMulti, btnPT].forEach(b => b && b.classList.remove('active'));
  if (['monitoring', 'single-flow'].includes(tabName) && btnSingle) btnSingle.classList.add('active');
  if (['multi-project', 'jadwal'].includes(tabName) && btnMulti) btnMulti.classList.add('active');
  if (['project-pt'].includes(tabName) && btnPT) btnPT.classList.add('active');

  // Update navbar page title and subtitle
  const pageTitle = document.getElementById('pageTitle') || document.querySelector('.page-title');
  const pageSubtitle = document.getElementById('pageSubtitle');

  const titleMap = {
    'dashboard': 'Dashboard',
    'monitoring': 'Monitoring Produksi',
    'single-flow': 'Monitoring Produksi',
    'material': 'Monitoring Material',
    'monitoring-material': 'Monitoring Material',
    'produksi': 'Monitoring Material',
    'detail': 'Monitoring Material',
    'multi-project': 'Jadwal FAT (Factory Acceptance Test)',
    'jadwal': 'Jadwal FAT (Factory Acceptance Test)',
    'project-pt': 'Monitoring Produksi (Hierarki PT)',
    'riwayat': 'Riwayat Produksi',
    'document-control': 'Document Control',
    'smart': 'Kalkulasi & Final Test Trafo (SMART)',
    'proyek': 'Proyek (Sales Order)',
    'pengiriman': 'Pengiriman',
    'master-data': 'Master Data',
    'laporan': 'Laporan & Analitik',
    'pengaturan': 'Pengaturan Sistem'
  };

  const subtitleMap = {
    'dashboard': 'Pilih modul yang ingin diakses',
    'monitoring': 'Pantau alur dan status proses produksi trafo secara real-time',
    'single-flow': 'Pantau alur dan status proses produksi trafo secara real-time',
    'material': 'Pantau persediaan bahan baku, Bill of Materials (BOM), dan kesiapan alokasi unit',
    'monitoring-material': 'Pantau persediaan bahan baku, Bill of Materials (BOM), dan kesiapan alokasi unit',
    'produksi': 'Pantau persediaan bahan baku, Bill of Materials (BOM), dan kesiapan alokasi unit',
    'detail': 'Pantau persediaan bahan baku, Bill of Materials (BOM), dan kesiapan alokasi unit',
    'multi-project': 'Kalender jadwal pengujian Factory Acceptance Test (FAT) transformator bersama pelanggan & PLN',
    'jadwal': 'Kalender jadwal pengujian Factory Acceptance Test (FAT) transformator bersama pelanggan & PLN',
    'project-pt': 'Hierarki dan pemantauan pengerjaan proyek trafo per perusahaan',
    'riwayat': 'Rekapitulasi arsip proyek perusahaan (PT) transformator yang telah selesai 100% fabrikasi',
    'document-control': 'Kelola dan akses dokumen proyek, gambar teknik, sertifikat, dan dokumen terkait.',
    'smart': 'Sistem perhitungan uji rutin seketika: rasio TTR, tahanan belitan, rugi P0/Pk, impedansi, dan test report.',
    'proyek': 'Daftar seluruh pesanan sales order dan status pengerjaan',
    'pengiriman': 'Pelacakan ekspedisi dan status pengiriman trafo ke pelanggan',
    'master-data': 'Database spesifikasi teknis, data customer, material, dan PIC',
    'laporan': 'Rekapitulasi performa lini fabrikasi trafo, efisiensi waktu pengerjaan, dan statistik pengujian',
    'pengaturan': 'Kelola user login, akun admin, dan preferensi aplikasi'
  };

  if (pageTitle && titleMap[tabName]) {
    pageTitle.innerText = titleMap[tabName];
  }
  if (pageSubtitle && subtitleMap[tabName]) {
    pageSubtitle.innerText = subtitleMap[tabName];
  }

  // Trigger relevant renders
  if (tabName === 'monitoring' || tabName === 'single-flow') {
    renderOrdersTable();
    renderPTProjects();
  } else if (tabName === 'document-control') {
    renderDocumentsTable();
  } else if (tabName === 'proyek') {
    renderProyekTable();
  } else if (tabName === 'produksi' || tabName === 'detail') {
    renderDetailProduksiView();
  } else if (tabName === 'project-pt') {
    renderPTProjects();
  } else if (tabName === 'riwayat') {
    renderRiwayatProduksiView();
  } else if (tabName === 'pengiriman') {
    renderPengirimanTable();
    updateTrackingStepperUI();
  } else if (tabName === 'pengaturan') {
    loadUserAccountsUI();
    if (typeof updateSupabaseStatusDisplay === 'function') updateSupabaseStatusDisplay();
  }

  closeMobileSidebar();
}

// SMART Frame Helper: change preset or reload
function reloadSmartFrame(preset) {
  const frame = document.getElementById('smartFrame');
  if (frame) {
    frame.src = 'smart.html' + (preset ? '#' + preset : '');
  }
}

// Toggle Produksi Dropdown Menu
function toggleProduksiMenu(e) {
  if (e) e.stopPropagation();
  const submenu = document.getElementById('submenuProduksi');
  const arrow = document.getElementById('arrowProduksi');
  const parentBtn = document.getElementById('menuProduksiParent');
  if (!submenu) return;

  const isOpen = submenu.classList.contains('open');
  if (isOpen) {
    submenu.classList.remove('open');
    if (arrow) arrow.style.transform = 'rotate(0deg)';
    if (parentBtn) parentBtn.classList.remove('open');
  } else {
    submenu.classList.add('open');
    if (arrow) arrow.style.transform = 'rotate(180deg)';
    if (parentBtn) parentBtn.classList.add('open');
    const activeSub = submenu.querySelector('.submenu-item.active');
    if (!activeSub) {
      switchProduksiSubView('material');
    }
  }
}

// Switch between Produksi Sub-views
function switchProduksiSubView(subview) {
  const submenu = document.getElementById('submenuProduksi');
  const arrow = document.getElementById('arrowProduksi');
  const parentBtn = document.getElementById('menuProduksiParent');
  if (submenu) submenu.classList.add('open');
  if (arrow) arrow.style.transform = 'rotate(180deg)';
  if (parentBtn) parentBtn.classList.add('open');

  if (subview === 'monitoring' || subview === 'single-flow') {
    switchMainTab('monitoring');
  } else if (subview === 'material' || subview === 'monitoring-material' || subview === 'detail' || subview === 'produksi') {
    switchMainTab('material');
  } else if (subview === 'jadwal' || subview === 'multi-project') {
    switchMainTab('multi-project');
  } else if (subview === 'riwayat') {
    switchMainTab('monitoring');
    switchMonitoringSubTab('riwayat');
  } else if (subview === 'project-pt') {
    switchMainTab('monitoring');
    switchMonitoringSubTab('hierarchy');
  }
}

// Backward-compatibility aliases
function handleMonitoringMenuClick(e) {
  toggleProduksiMenu(e);
}

function switchMonitoringSubView(subview) {
  if (subview === 'single-flow') {
    switchMainTab('monitoring');
    switchMonitoringSubTab('table');
  } else if (subview === 'multi-project') {
    switchProduksiSubView('jadwal');
  } else if (subview === 'project-pt') {
    switchMainTab('monitoring');
    switchMonitoringSubTab('hierarchy');
  } else {
    switchProduksiSubView(subview);
  }
}

// Toggle Notification Dropdown in Navbar
function toggleNotificationDropdown() {
  const dd = document.getElementById('notificationDropdown');
  if (dd) {
    dd.classList.toggle('show');
  }
}

// Close notification dropdown when clicking outside
document.addEventListener('click', (e) => {
  const btn = document.getElementById('btnNotifications');
  const dd = document.getElementById('notificationDropdown');
  if (dd && btn && !btn.contains(e.target) && !dd.contains(e.target)) {
    dd.classList.remove('show');
  }
});

// --- PROYEK (SALES ORDER) FUNCTIONS ---
function renderProyekTable(filteredList = null) {
  const tbody = document.getElementById('proyekTableBody');
  if (!tbody) return;

  const data = filteredList || erpSalesOrders;
  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:30px; color:#94a3b8;">Tidak ada data Sales Order yang sesuai.</td></tr>`;
    return;
  }

  data.forEach((so, idx) => {
    let statusClass = 'status-belum';
    if (so.status === 'Dalam Proses') statusClass = 'status-dalam';
    else if (so.status === 'Proses Produksi') statusClass = 'status-produksi';
    else if (so.status === 'Selesai') statusClass = 'status-selesai';

    const statusSelectHtml = `
      <select class="erp-status-select ${statusClass}" onchange="changeSOStatus('${so.soNumber}', this.value)" title="Klik untuk mengubah status SO">
        <option value="Belum Proses" ${so.status === 'Belum Proses' ? 'selected' : ''}>Belum Proses</option>
        <option value="Dalam Proses" ${so.status === 'Dalam Proses' ? 'selected' : ''}>Dalam Proses</option>
        <option value="Proses Produksi" ${so.status === 'Proses Produksi' ? 'selected' : ''}>⚡ Proses Produksi</option>
        <option value="Selesai" ${so.status === 'Selesai' ? 'selected' : ''}>✅ Selesai (100%)</option>
      </select>
    `;

    const actionBtnHtml = so.status === 'Selesai'
      ? `<button class="btn-erp-monitoring" onclick="switchMainTab('riwayat')" style="background:#ecfdf5; color:#059669; border-color:#a7f3d0;" title="Lihat arsip di Riwayat Produksi"><i class="fa-solid fa-clock-rotate-left"></i> Riwayat</button>`
      : (so.status === 'Proses Produksi'
        ? `<button class="btn-erp-monitoring" onclick="goToMonitoringFromSO('${so.soNumber}')" title="Lihat alur di Monitoring Produksi"><i class="fa-solid fa-arrow-up-right-from-square"></i> Monitoring</button>`
        : `<button class="btn-erp-send-prod" onclick="changeSOStatus('${so.soNumber}', 'Proses Produksi')" title="Klik untuk langsung memulai Proses Produksi dan masuk ke Monitoring Produksi"><i class="fa-solid fa-industry"></i> Produksi</button>`);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align: center; color: #64748b; font-weight: 700;">${idx + 1}</td>
      <td style="font-weight: 800; color: #0f172a;">${so.soNumber}</td>
      <td style="font-weight: 600;">${so.customer}</td>
      <td style="color: #64748b;">${so.variant}</td>
      <td style="font-weight: 700; color: #334155;">${so.kva}</td>
      <td style="font-weight: 700; text-align: center;">${so.qty}</td>
      <td style="color: #64748b;">${so.orderDate}</td>
      <td style="color: #64748b;">${so.targetDate}</td>
      <td>${statusSelectHtml}</td>
      <td style="text-align: center; white-space: nowrap;">
        <div style="display:inline-flex; align-items:center; gap:6px;">
          ${actionBtnHtml}
          <button class="btn-erp-edit" onclick="openEditSOModal('${so.soNumber}')" title="Edit Sales Order dan sinkronkan ke Monitoring Produksi"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
          <button class="btn-erp-detail" onclick="openProyekDetail('${so.soNumber}')">Detail</button>
          <button class="btn-del-pill" onclick="deleteSalesOrder('${so.soNumber}')" title="Hapus Sales Order ${so.soNumber} dan unitnya di Monitoring Produksi" style="padding: 5px 9px; font-size: 11px;">
            <i class="fa-regular fa-trash-can"></i> Hapus
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Update Counters
  const statProyekTotal = document.getElementById('statProyekTotal');
  const statProyekTrafo = document.getElementById('statProyekTrafo');
  if (statProyekTotal) statProyekTotal.innerText = erpSalesOrders.length;
  if (statProyekTrafo) {
    const totalUnits = erpSalesOrders.reduce((sum, so) => sum + (parseInt(so.qty) || 0), 0);
    statProyekTrafo.innerText = totalUnits;
  }
}

function filterProyekTable() {
  const statusFilter = document.getElementById('filterProyekStatus') ? document.getElementById('filterProyekStatus').value : 'all';
  const tahunFilter = document.getElementById('filterProyekTahun') ? document.getElementById('filterProyekTahun').value : 'all';
  const searchInput = (document.getElementById('filterProyekSearch') ? document.getElementById('filterProyekSearch').value : '') ||
                      (document.getElementById('proyekHeaderSearch') ? document.getElementById('proyekHeaderSearch').value : '');
  const search = searchInput.toLowerCase().trim();

  const filtered = erpSalesOrders.filter(so => {
    const matchStatus = (statusFilter === 'all') || (so.status === statusFilter);
    const matchTahun = (tahunFilter === 'all') || (so.targetDate && so.targetDate.includes(tahunFilter)) || (so.orderDate && so.orderDate.includes(tahunFilter));
    const matchSearch = !search || so.customer.toLowerCase().includes(search) || so.soNumber.toLowerCase().includes(search);
    return matchStatus && matchTahun && matchSearch;
  });

  renderProyekTable(filtered);
}

// Helper: Generate alphabetical unit suffix (0 -> A, 1 -> B, 2 -> C, ..., 26 -> AA)
function getUnitSuffix(idx) {
  let s = '';
  let n = idx;
  while (n >= 0) {
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26) - 1;
  }
  return s;
}

// State for Detail Unit Trafo in Modal Tambah SO (Using A, B, C, D suffixes)
let currentSOUnitRows = [
  { unitNo: '26-0079A', kva: '500', qty: 1 },
  { unitNo: '26-0079B', kva: '1.000', qty: 1 },
  { unitNo: '26-0079C', kva: '1.600', qty: 1 },
  { unitNo: '26-0079D', kva: '2.500', qty: 1 }
];

function renderSOUnitRows() {
  const tbody = document.getElementById('soUnitTableBody');
  const countEl = document.getElementById('soDetailQtyCount');
  const soNumberInput = document.getElementById('inpSONumber');
  const baseSoNumber = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0079';

  if (!tbody) return;
  tbody.innerHTML = '';

  currentSOUnitRows.forEach((row, idx) => {
    const unitNo = row.unitNo || `${baseSoNumber}${getUnitSuffix(idx)}`;
    row.unitNo = unitNo;
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #f1f5f9';
    tr.innerHTML = `
      <td style="text-align: center; font-weight: 600; color: #1d4ed8; padding: 8px 12px;">${idx + 1}</td>
      <td style="padding: 8px 12px;">
        <input type="text" class="form-input so-row-sonumber" value="${unitNo}" oninput="updateSOUnitRowNumber(${idx}, this.value)" style="background: #f8fafc; color: #334155; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="padding: 8px 12px;">
        <input type="text" class="form-input so-row-kva" value="${row.kva}" placeholder="500" required oninput="updateSOUnitRowKva(${idx}, this.value)" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="padding: 8px 12px;">
        <input type="number" min="1" class="form-input so-row-qty" value="${row.qty || 1}" required oninput="updateSOUnitRowQty(${idx}, this.value)" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="text-align: center; padding: 8px 12px;">
        <button type="button" class="btn-trash-so-unit" onclick="removeSOUnitRow(${idx})" style="background: none; border: none; color: #64748b; cursor: pointer; padding: 6px 8px; font-size: 14px; border-radius: 4px; transition: all 0.15s;" title="Hapus Unit">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  const totalQty = currentSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
  if (countEl) countEl.innerText = totalQty;
  const qtyInput = document.getElementById('inpSOQty');
  if (qtyInput && parseInt(qtyInput.value) !== totalQty) {
    qtyInput.value = totalQty;
  }
}

function updateSOUnitRowNumber(idx, val) {
  if (currentSOUnitRows[idx]) {
    currentSOUnitRows[idx].unitNo = val;
  }
}

function handleSONumberChange(val) {
  const baseSoNumber = val.trim() || '26-0079';
  const tbody = document.getElementById('soUnitTableBody');
  if (!tbody) return;
  const rows = tbody.querySelectorAll('.so-row-sonumber');
  rows.forEach((input, idx) => {
    const newUnitNo = `${baseSoNumber}${getUnitSuffix(idx)}`;
    input.value = newUnitNo;
    if (currentSOUnitRows[idx]) {
      currentSOUnitRows[idx].unitNo = newUnitNo;
    }
  });
}

function handleSOQtyChange(val) {
  const targetCount = parseInt(val) || 1;
  if (targetCount <= 0) return;
  const soNumberInput = document.getElementById('inpSONumber');
  const baseSoNumber = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0079';

  if (targetCount > currentSOUnitRows.length) {
    const diff = targetCount - currentSOUnitRows.length;
    for (let i = 0; i < diff; i++) {
      const idx = currentSOUnitRows.length;
      const lastKva = currentSOUnitRows.length > 0 ? currentSOUnitRows[currentSOUnitRows.length - 1].kva : '500';
      currentSOUnitRows.push({
        unitNo: `${baseSoNumber}${getUnitSuffix(idx)}`,
        kva: lastKva,
        qty: 1
      });
    }
  } else if (targetCount < currentSOUnitRows.length) {
    currentSOUnitRows = currentSOUnitRows.slice(0, targetCount);
  }
  renderSOUnitRows();
}

function addSOUnitRow() {
  const lastKva = currentSOUnitRows.length > 0 ? currentSOUnitRows[currentSOUnitRows.length - 1].kva : '500';
  const soNumberInput = document.getElementById('inpSONumber');
  const baseSoNumber = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0079';
  const newIdx = currentSOUnitRows.length;
  currentSOUnitRows.push({
    unitNo: `${baseSoNumber}${getUnitSuffix(newIdx)}`,
    kva: lastKva,
    qty: 1
  });
  renderSOUnitRows();
}

function removeSOUnitRow(idx) {
  if (currentSOUnitRows.length <= 1) {
    showToast('⚠️ Minimal harus memiliki 1 unit trafo dalam Sales Order.');
    return;
  }
  currentSOUnitRows.splice(idx, 1);
  const soNumberInput = document.getElementById('inpSONumber');
  const baseSoNumber = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0079';
  currentSOUnitRows.forEach((r, i) => {
    r.unitNo = `${baseSoNumber}${getUnitSuffix(i)}`;
  });
  renderSOUnitRows();
}

function updateSOUnitRowKva(idx, val) {
  if (currentSOUnitRows[idx]) {
    currentSOUnitRows[idx].kva = val;
  }
}

function updateSOUnitRowQty(idx, val) {
  if (currentSOUnitRows[idx]) {
    currentSOUnitRows[idx].qty = parseInt(val) || 1;
    const totalQty = currentSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
    const countEl = document.getElementById('soDetailQtyCount');
    if (countEl) countEl.innerText = totalQty;
    const qtyInput = document.getElementById('inpSOQty');
    if (qtyInput) qtyInput.value = totalQty;
  }
}

function openAddSOModal() {
  if (typeof window.SymtraSync !== 'undefined' && !window.SymtraSync.hasPermission('proyek_edit')) {
    const auth = window.SymtraSync.getCurrentAuthUser();
    showToast(`⚠️ Hak Akses Dibatasi: Anda login sebagai "${auth.role}" yang tidak memiliki izin edit di Proyek (SO). Silakan gunakan akun Super Admin atau Admin Proyek SO.`);
    return;
  }
  const modal = document.getElementById('modalAddSO');
  if (modal) {
    modal.classList.add('active');
    const today = new Date().toISOString().split('T')[0];
    const inpOrder = document.getElementById('inpSOOrderDate');
    const inpTarget = document.getElementById('inpSOTargetDate');
    if (inpOrder) inpOrder.value = today;
    if (inpTarget) inpTarget.value = today;

    // Set initial values matching reference screenshot with A, B, C, D unit codes
    const inpNumber = document.getElementById('inpSONumber');
    const inpCust = document.getElementById('inpSOCustomer');
    const inpVariant = document.getElementById('inpSOVariant');
    const inpQty = document.getElementById('inpSOQty');
    const inpStatus = document.getElementById('inpSOStatus');

    if (inpNumber && !inpNumber.value) inpNumber.value = '26-0079';
    if (inpCust && !inpCust.value) inpCust.value = 'PT ABC';
    if (inpVariant) inpVariant.value = 'Daya (Power)';
    if (inpQty) inpQty.value = 4;
    if (inpStatus) inpStatus.value = 'Dalam Proses';

    currentSOUnitRows = [
      { unitNo: '26-0079A', kva: '500', qty: 1 },
      { unitNo: '26-0079B', kva: '1.000', qty: 1 },
      { unitNo: '26-0079C', kva: '1.600', qty: 1 },
      { unitNo: '26-0079D', kva: '2.500', qty: 1 }
    ];

    renderSOUnitRows();
  }
}

function handleSaveNewSO(e) {
  e.preventDefault();
  const soNumber = document.getElementById('inpSONumber').value.trim();
  const customer = document.getElementById('inpSOCustomer').value.trim();
  const variant = document.getElementById('inpSOVariant').value;
  const qty = currentSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
  const orderDate = document.getElementById('inpSOOrderDate').value.split('-').reverse().join('/');
  const targetDate = document.getElementById('inpSOTargetDate').value.split('-').reverse().join('/');
  const status = document.getElementById('inpSOStatus').value;

  // Build units list from table rows using letter suffixes (A, B, C, D...)
  const units = currentSOUnitRows.map((r, i) => {
    const unitNo = r.unitNo || `${soNumber}${getUnitSuffix(i)}`;
    const kvaNum = parseInt(String(r.kva).replace(/[^0-9]/g, '')) || 500;
    return {
      unitNo: unitNo,
      kva: kvaNum,
      stage: status === 'Proses Produksi' ? 'LV' : 'Belum Mulai',
      progress: status === 'Proses Produksi' ? (i === 0 ? 15 : (i === 1 ? 10 : 0)) : 0,
      targetDate: targetDate,
      status: status
    };
  });

  // Calculate representative KVA display
  const kvaList = currentSOUnitRows.map(r => r.kva);
  const uniqueKva = [...new Set(kvaList)];
  const kvaDisplay = uniqueKva.length === 1 ? uniqueKva[0] : `${uniqueKva[0]} - ${uniqueKva[uniqueKva.length - 1]}`;

  const newSO = {
    no: erpSalesOrders.length + 1,
    soNumber,
    customer,
    variant,
    kva: kvaDisplay,
    qty,
    orderDate,
    targetDate,
    status,
    pic: 'Administrator Produksi',
    units: units
  };

  erpSalesOrders.unshift(newSO);
  saveERPSalesOrders(erpSalesOrders);

  closeModal('modalAddSO');

  if (status === 'Proses Produksi') {
    processSOToProduction(newSO);
    showToast(`🚀 Sales Order ${soNumber} (${customer} - ${qty} Unit) otomatis masuk ke Monitoring Produksi!`);
    goToMonitoringFromSO(newSO.soNumber);
  } else {
    renderProyekTable();
    showToast(`✅ Sales Order ${soNumber} berhasil ditambahkan (${status})!`);
  }
}

// Function to change SO status & auto-forward to Monitoring Produksi if 'Proses Produksi', or archive if 'Selesai'
function changeSOStatus(soNumber, newStatus) {
  const so = erpSalesOrders.find(item => item.soNumber === soNumber);
  if (!so) return;

  so.status = newStatus;
  saveERPSalesOrders(erpSalesOrders);

  if (newStatus === 'Proses Produksi') {
    processSOToProduction(so);
    showToast(`🚀 Sales Order ${so.soNumber} (${so.customer} - ${so.qty} Unit) otomatis masuk ke Monitoring Produksi!`);
    goToMonitoringFromSO(so.soNumber);
  } else if (newStatus === 'Selesai') {
    // Selesaikan seluruh unit milik SO ini (100%) dan otomatis simpan ke Riwayat Produksi
    const allUnits = getUnitsData();
    const soUnits = allUnits.filter(u => u.soNumber === so.soNumber || (u.customer && u.customer.toLowerCase().includes(so.customer.toLowerCase())));
    const now = new Date();
    const timeStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    soUnits.forEach(u => {
      u.progress = 100;
      u.status = 'Selesai';
      u.currentStageName = 'Selesai (QC & Tangki OK)';
      if (u.electricalStages) {
        u.electricalStages.forEach(s => {
          s.status = 'Selesai';
          s.date = s.date && s.date !== '-' ? s.date : new Date().toISOString().split('T')[0];
          s.note = 'Tahapan selesai (100%)';
        });
      }
      if (u.mechanicalStages) {
        u.mechanicalStages.forEach(s => {
          s.status = 'Selesai';
          s.date = s.date && s.date !== '-' ? s.date : new Date().toISOString().split('T')[0];
          s.note = 'Tahapan selesai (100%)';
        });
      }

      addProductionHistoryLog({
        timestamp: timeStr,
        unitId: u.unitId,
        soNumber: u.soNumber || so.soNumber,
        customer: u.customer || so.customer,
        category: 'Mechanical',
        stageName: 'Final QC & Pengujian Rutin',
        status: 'Selesai',
        pic: u.pic || 'Supervisor Produksi',
        note: `SO ${so.soNumber} (${so.customer}) ditandai Selesai 100% — Seluruh unit otomatis tersimpan di Riwayat Produksi.`
      });
    });

    saveUnitsData(allUnits);
    renderPTProjects();
    renderProyekTable();
    if (typeof renderRiwayatProduksiView === 'function') {
      renderRiwayatProduksiView();
    }
    showToast(`✅ Sales Order ${so.soNumber} (${so.customer}) selesai 100% dan seluruh unitnya otomatis diarsipkan ke Riwayat Produksi!`);
  } else {
    renderProyekTable();
    showToast(`Status Sales Order ${so.soNumber} diubah menjadi: ${newStatus}`);
  }
}

// ================= MODAL EDIT SALES ORDER (SO) & SYNC CONTROLLER =================
let currentEditSOUnitRows = [];

function openEditSOModal(soNumber) {
  const so = erpSalesOrders.find(item => item.soNumber === soNumber);
  if (!so) return;

  const modal = document.getElementById('modalEditSO');
  if (!modal) return;

  const titleCode = document.getElementById('editSOTitleCode');
  const origNumber = document.getElementById('editSOOriginalNumber');
  const inpNumber = document.getElementById('editSONumber');
  const inpCust = document.getElementById('editSOCustomer');
  const inpVariant = document.getElementById('editSOVariant');
  const inpQty = document.getElementById('editSOQty');
  const inpOrder = document.getElementById('editSOOrderDate');
  const inpTarget = document.getElementById('editSOTargetDate');
  const inpStatus = document.getElementById('editSOStatus');

  if (titleCode) titleCode.innerText = so.soNumber;
  if (origNumber) origNumber.value = so.soNumber;
  if (inpNumber) inpNumber.value = so.soNumber;
  if (inpCust) inpCust.value = so.customer;
  if (inpVariant) inpVariant.value = so.variant || 'Distribusi';
  if (inpQty) inpQty.value = so.qty || 1;
  if (inpStatus) inpStatus.value = so.status || 'Dalam Proses';

  const toDateInputVal = (dStr) => {
    if (!dStr) return new Date().toISOString().split('T')[0];
    if (dStr.includes('/')) {
      const parts = dStr.split('/');
      if (parts.length === 3) return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
    }
    return dStr;
  };

  if (inpOrder) inpOrder.value = toDateInputVal(so.orderDate);
  if (inpTarget) inpTarget.value = toDateInputVal(so.targetDate);

  currentEditSOUnitRows = [];
  if (so.units && Array.isArray(so.units) && so.units.length > 0) {
    currentEditSOUnitRows = so.units.map(u => ({
      unitNo: u.unitNo || u.unitId || '',
      kva: String(u.kva || so.kva || '500'),
      qty: 1
    }));
  } else {
    const qtyVal = parseInt(so.qty) || 1;
    for (let i = 0; i < qtyVal; i++) {
      currentEditSOUnitRows.push({
        unitNo: `${so.soNumber}${getUnitSuffix(i)}`,
        kva: String(so.kva || '500'),
        qty: 1
      });
    }
  }

  renderEditSOUnitRows();
  modal.classList.add('active');
}

function renderEditSOUnitRows() {
  const tbody = document.getElementById('editSOUnitTableBody');
  const countEl = document.getElementById('editSODetailQtyCount');
  const soNumberInput = document.getElementById('editSONumber');
  const baseSoNumber = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0001';

  if (!tbody) return;
  tbody.innerHTML = '';

  currentEditSOUnitRows.forEach((row, idx) => {
    const unitNo = row.unitNo || `${baseSoNumber}${getUnitSuffix(idx)}`;
    row.unitNo = unitNo;
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #f1f5f9';
    tr.innerHTML = `
      <td style="text-align: center; font-weight: 600; color: #1d4ed8; padding: 8px 12px;">${idx + 1}</td>
      <td style="padding: 8px 12px;">
        <input type="text" class="form-input" value="${unitNo}" oninput="currentEditSOUnitRows[${idx}].unitNo = this.value" style="background: #f8fafc; color: #334155; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="padding: 8px 12px;">
        <input type="text" class="form-input" value="${row.kva}" placeholder="500" required oninput="currentEditSOUnitRows[${idx}].kva = this.value" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="padding: 8px 12px;">
        <input type="number" min="1" class="form-input" value="${row.qty || 1}" required oninput="currentEditSOUnitRows[${idx}].qty = parseInt(this.value) || 1; updateEditSOQtyTotal();" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px; width: 100%; font-size: 12px;">
      </td>
      <td style="text-align: center; padding: 8px 12px;">
        <button type="button" class="btn-trash-so-unit" onclick="removeEditSOUnitRow(${idx})" style="background: none; border: none; color: #64748b; cursor: pointer; padding: 6px 8px; font-size: 14px; border-radius: 4px; transition: all 0.15s;" title="Hapus Baris Unit">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  const totalQty = currentEditSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
  if (countEl) countEl.innerText = totalQty;
  const qtyInput = document.getElementById('editSOQty');
  if (qtyInput && parseInt(qtyInput.value) !== totalQty) {
    qtyInput.value = totalQty;
  }
}

function updateEditSOQtyTotal() {
  const totalQty = currentEditSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
  const countEl = document.getElementById('editSODetailQtyCount');
  if (countEl) countEl.innerText = totalQty;
  const qtyInput = document.getElementById('editSOQty');
  if (qtyInput) qtyInput.value = totalQty;
}

function handleEditSONumberChange(val) {
  const base = val.trim() || '26-0001';
  currentEditSOUnitRows.forEach((r, i) => {
    r.unitNo = `${base}${getUnitSuffix(i)}`;
  });
  renderEditSOUnitRows();
}

function handleEditSOQtyChange(val) {
  const targetCount = parseInt(val) || 1;
  if (targetCount <= 0) return;
  const soNumberInput = document.getElementById('editSONumber');
  const base = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0001';

  if (targetCount > currentEditSOUnitRows.length) {
    const diff = targetCount - currentEditSOUnitRows.length;
    for (let i = 0; i < diff; i++) {
      const idx = currentEditSOUnitRows.length;
      const lastKva = currentEditSOUnitRows.length > 0 ? currentEditSOUnitRows[currentEditSOUnitRows.length - 1].kva : '500';
      currentEditSOUnitRows.push({
        unitNo: `${base}${getUnitSuffix(idx)}`,
        kva: lastKva,
        qty: 1
      });
    }
  } else if (targetCount < currentEditSOUnitRows.length) {
    currentEditSOUnitRows = currentEditSOUnitRows.slice(0, targetCount);
  }
  renderEditSOUnitRows();
}

function addEditSOUnitRow() {
  const soNumberInput = document.getElementById('editSONumber');
  const base = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0001';
  const lastKva = currentEditSOUnitRows.length > 0 ? currentEditSOUnitRows[currentEditSOUnitRows.length - 1].kva : '500';
  const newIdx = currentEditSOUnitRows.length;
  currentEditSOUnitRows.push({
    unitNo: `${base}${getUnitSuffix(newIdx)}`,
    kva: lastKva,
    qty: 1
  });
  renderEditSOUnitRows();
}

function removeEditSOUnitRow(idx) {
  if (currentEditSOUnitRows.length <= 1) {
    showToast('⚠️ Minimal harus memiliki 1 unit trafo dalam Sales Order.');
    return;
  }
  currentEditSOUnitRows.splice(idx, 1);
  const soNumberInput = document.getElementById('editSONumber');
  const base = (soNumberInput && soNumberInput.value.trim()) ? soNumberInput.value.trim() : '26-0001';
  currentEditSOUnitRows.forEach((r, i) => {
    r.unitNo = `${base}${getUnitSuffix(i)}`;
  });
  renderEditSOUnitRows();
}

function handleSaveEditSO(e) {
  e.preventDefault();
  const origNumber = document.getElementById('editSOOriginalNumber').value;
  const newNumber = document.getElementById('editSONumber').value.trim();
  const newCustomer = document.getElementById('editSOCustomer').value.trim();
  const newVariant = document.getElementById('editSOVariant').value;
  const newQty = currentEditSOUnitRows.reduce((sum, r) => sum + (parseInt(r.qty) || 1), 0);
  const newOrderDate = document.getElementById('editSOOrderDate').value.split('-').reverse().join('/');
  const newTargetDate = document.getElementById('editSOTargetDate').value.split('-').reverse().join('/');
  const newStatus = document.getElementById('editSOStatus').value;

  const soIndex = erpSalesOrders.findIndex(item => item.soNumber === origNumber);
  if (soIndex === -1) return;

  const oldSO = erpSalesOrders[soIndex];

  // Build updated units list
  const updatedUnits = currentEditSOUnitRows.map((r, i) => {
    const kvaNum = parseInt(String(r.kva).replace(/[^0-9]/g, '')) || 500;
    const existingUnit = (oldSO.units && oldSO.units[i]) ? oldSO.units[i] : null;
    return {
      unitNo: r.unitNo || `${newNumber}${getUnitSuffix(i)}`,
      kva: kvaNum,
      stage: existingUnit ? existingUnit.stage : (newStatus === 'Proses Produksi' ? 'LV' : 'Belum Mulai'),
      progress: existingUnit ? existingUnit.progress : (newStatus === 'Proses Produksi' ? 10 : 0),
      targetDate: newTargetDate,
      status: newStatus === 'Proses Produksi' ? 'Dalam Proses' : newStatus
    };
  });

  const kvaList = currentEditSOUnitRows.map(r => r.kva);
  const uniqueKva = [...new Set(kvaList)];
  const kvaDisplay = uniqueKva.length === 1 ? uniqueKva[0] : `${uniqueKva[0]} - ${uniqueKva[uniqueKva.length - 1]}`;

  // Update SO
  erpSalesOrders[soIndex] = {
    ...oldSO,
    soNumber: newNumber,
    customer: newCustomer,
    variant: newVariant,
    kva: kvaDisplay,
    qty: newQty,
    orderDate: newOrderDate,
    targetDate: newTargetDate,
    status: newStatus,
    units: updatedUnits
  };
  saveERPSalesOrders(erpSalesOrders);

  // SINKRONISASI KE allUnits (Monitoring Produksi Data Store)
  let allUnits = getUnitsData();
  const definedUnitNos = updatedUnits.map(u => u.unitNo);

  // 1. Remove units from allUnits that were deleted from this SO
  if (oldSO.units && Array.isArray(oldSO.units)) {
    const oldUnitNos = oldSO.units.map(u => u.unitNo);
    const removedUnitNos = oldUnitNos.filter(no => !definedUnitNos.includes(no));
    if (removedUnitNos.length > 0) {
      allUnits = allUnits.filter(u => !removedUnitNos.includes(u.unitId));
    }
  }

  // 2. Update existing units matching old SO number or old customer
  allUnits.forEach(u => {
    const isMatchingUnit = (u.soNumber === origNumber) || (u.soNumber === newNumber) ||
                          (oldSO.units && oldSO.units.some(ou => ou.unitNo === u.unitId));
    if (isMatchingUnit) {
      u.soNumber = newNumber;
      u.customer = newCustomer;
      u.variant = newVariant;
      u.orderDate = newOrderDate;
      u.targetDate = newTargetDate;

      const matchingUnitRow = updatedUnits.find(ru => ru.unitNo === u.unitId);
      if (matchingUnitRow) {
        u.capacity = `${matchingUnitRow.kva} kVA`;
      }
    }
  });

  saveUnitsData(allUnits);

  // 3. Handle Status Transitions
  if (newStatus === 'Proses Produksi') {
    processSOToProduction(erpSalesOrders[soIndex]);
    closeModal('modalEditSO');
    showToast(`🚀 Sales Order ${newNumber} (${newCustomer}) berhasil diperbarui & otomatis masuk ke Monitoring Produksi!`);
    goToMonitoringFromSO(newNumber);
    return;
  } else if (newStatus === 'Selesai') {
    closeModal('modalEditSO');
    changeSOStatus(newNumber, 'Selesai');
    return;
  }

  // Refresh all tables and views
  renderProyekTable();
  renderPTProjects();
  renderOrdersTable();
  renderProduksiTable();
  if (typeof renderMaterialMonitoringTable === 'function') {
    renderMaterialMonitoringTable();
  }
  if (typeof updateMonitoringKPICards === 'function') {
    updateMonitoringKPICards();
  }

  closeModal('modalEditSO');
  showToast(`✅ Sales Order ${newNumber} (${newCustomer}) berhasil diperbarui & disinkronkan ke Monitoring Produksi!`);
}

// Function to delete Sales Order and automatically remove all related customer and units from Monitoring Produksi
function deleteSalesOrder(soNumber) {
  const so = erpSalesOrders.find(item => item.soNumber === soNumber);
  const customerName = so ? so.customer : '';
  const confirmMsg = `Apakah Anda yakin ingin menghapus Sales Order ${soNumber} (${customerName})?\n\nPerhatian: Proyek SO beserta customer dan seluruh unitnya di Monitoring Produksi juga akan otomatis ikut terhapus secara permanen.`;

  if (!confirm(confirmMsg)) return;

  // 1. Collect all unit IDs explicitly defined in this SO
  const definedUnitNos = (so && so.units && Array.isArray(so.units)) ? so.units.map(u => u.unitNo) : [];

  // 2. Remove from erpSalesOrders
  erpSalesOrders = erpSalesOrders.filter(item => item.soNumber !== soNumber);
  saveERPSalesOrders(erpSalesOrders);

  // Helper keyword extractor for matching customer names robustly
  const extractCustTokens = (name = '') => {
    return name.toUpperCase()
      .replace(/^(PT|CV|UD|PERSERO)\.?\s+/gi, '')
      .replace(/[^A-Z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(t => t.length >= 2 && !['PERSERO', 'INDONESIA', 'UP3', 'UNIT', 'REGIONAL', 'DAYA', 'AREA', 'JATENG', 'TIMUR', 'BARAT', 'SELATAN', 'UTARA'].includes(t));
  };

  const targetTokens = extractCustTokens(customerName);

  // Check if remaining active SOs still have this customer
  const hasOtherSOForCust = erpSalesOrders.some(item => {
    const otherTokens = extractCustTokens(item.customer);
    return targetTokens.some(t => otherTokens.includes(t));
  });

  // Check matching customer on a unit or group
  const isCustomerMatch = (custStr = '', unitIdStr = '') => {
    if (!custStr && !unitIdStr) return false;
    const cTokens = extractCustTokens(custStr);
    if (targetTokens.length > 0 && targetTokens.some(t => cTokens.includes(t))) return true;
    if (unitIdStr && targetTokens.length > 0 && targetTokens.some(t => unitIdStr.toUpperCase().includes(t))) return true;
    return false;
  };

  // 3. Remove from Unified Units Data (Monitoring Produksi)
  let allUnits = getUnitsData();
  const unitsCountBefore = allUnits.length;
  allUnits = allUnits.filter(u => {
    // Check if directly tied to this SO
    if (u.soNumber === soNumber) return false;
    if (definedUnitNos.includes(u.unitId)) return false;
    if (u.unitId && (u.unitId.startsWith(soNumber) || u.unitId.includes(soNumber))) return false;

    // If customer matches and there are no other SOs for this customer in Proyek SO, remove customer units completely
    if (isCustomerMatch(u.customer, u.unitId) && !hasOtherSOForCust) {
      return false;
    }

    // If customer matches and unit doesn't have an explicit other soNumber
    if (isCustomerMatch(u.customer, u.unitId) && (!u.soNumber || u.soNumber === soNumber)) {
      return false;
    }

    return true;
  });
  saveUnitsData(allUnits);

  // 4. Remove from ptProjects
  if (typeof ptProjects !== 'undefined' && Array.isArray(ptProjects)) {
    ptProjects = ptProjects.filter(pt => {
      const isPtMatch = isCustomerMatch(pt.pt, pt.id);
      if (isPtMatch && !hasOtherSOForCust) {
        return false; // Remove PT customer card entirely
      }
      if (pt.units && Array.isArray(pt.units)) {
        pt.units = pt.units.filter(u => {
          if (u.soNumber === soNumber) return false;
          if (definedUnitNos.includes(u.unitId) || definedUnitNos.includes(u.id)) return false;
          if (u.id && (u.id.startsWith(soNumber) || u.id.includes(soNumber))) return false;
          if (u.unitId && (u.unitId.startsWith(soNumber) || u.unitId.includes(soNumber))) return false;
          if (isPtMatch && !hasOtherSOForCust) return false;
          return true;
        });
        pt.units.forEach((u, i) => u.no = i + 1);
        return pt.units.length > 0;
      }
      return true;
    });
    savePTProjects();
  }

  // 5. Remove from erpProduksiUnits
  if (typeof erpProduksiUnits !== 'undefined' && Array.isArray(erpProduksiUnits)) {
    erpProduksiUnits = erpProduksiUnits.filter(u => {
      if (u.soNumber === soNumber) return false;
      if (definedUnitNos.includes(u.unitNo)) return false;
      if (isCustomerMatch(u.customer, u.unitNo) && !hasOtherSOForCust) return false;
      return true;
    });
    saveERPProduksiUnits(erpProduksiUnits);
  }

  // 6. Remove from erpShipments
  if (typeof erpShipments !== 'undefined' && Array.isArray(erpShipments)) {
    erpShipments = erpShipments.filter(s => {
      if (s.soNumber === soNumber) return false;
      if (definedUnitNos.includes(s.unitNo)) return false;
      if (isCustomerMatch(s.customer, s.unitNo) && !hasOtherSOForCust) return false;
      return true;
    });
    saveERPShipments(erpShipments);
  }

  // 6. Refresh and re-render all dependent tables and views
  renderProyekTable();
  renderPTProjects();
  renderOrdersTable();
  renderDetailProduksiView();
  renderProduksiTable();
  if (typeof renderRiwayatProduksiView === 'function') {
    renderRiwayatProduksiView();
  }
  if (typeof updateMonitoringKPICards === 'function') {
    updateMonitoringKPICards();
  }

  const deletedUnitsCount = unitsCountBefore - allUnits.length;
  showToast(`🗑️ Sales Order ${soNumber} (${customerName}) berhasil dihapus! Customer dan ${deletedUnitsCount > 0 ? `${deletedUnitsCount} ` : ''}unit terkait di Monitoring Produksi otomatis terhapus.`);
}

// Automatically create units and dispatch into Monitoring Produksi (following production stages)
function processSOToProduction(so) {
  if (!so) return;
  const allUnits = getUnitsData();
  const existingUnits = allUnits.filter(u => u.soNumber === so.soNumber);
  const targetQty = parseInt(String(so.qty || (so.units ? so.units.length : 1))) || 1;

  // If units haven't been completely generated for this SO
  if (existingUnits.length < targetQty) {
    const cleanName = so.customer.replace(/^(PT|CV|UD)\.?\s+/i, '').trim().toUpperCase();
    const shortCode = cleanName.split(/\s+/)[0].slice(0, 4) || 'TRF';
    const existingIds = new Set(allUnits.map(u => u.unitId));

    if (!so.units) so.units = [];

    const neededQty = targetQty - existingUnits.length;
    const startIndex = existingUnits.length;

    for (let i = 1; i <= neededQty; i++) {
      const idx = startIndex + i;
      const definedUnit = (so.units && so.units[idx - 1]) ? so.units[idx - 1] : null;
      let unitCode = (definedUnit && definedUnit.unitNo) ? definedUnit.unitNo : `TRF-${shortCode}-${String(idx).padStart(3, '0')}`;
      let c = idx;
      while (existingIds.has(unitCode)) {
        c++;
        unitCode = (definedUnit && definedUnit.unitNo) ? `${definedUnit.unitNo}-${c}` : `TRF-${shortCode}-${String(c).padStart(3, '0')}`;
      }
      existingIds.add(unitCode);

      // Unit stage initialization: Unit 1 & 2 start in Stage 1 active, others in line queue
      const isInitialActive = idx <= 2;
      const elecStatus = isInitialActive ? 'Proses' : 'Belum Mulai';
      const mechStatus = isInitialActive ? 'Proses' : 'Belum Mulai';
      const initialProgress = isInitialActive ? (idx === 1 ? 15 : 10) : 0;
      const unitCapacity = (definedUnit && definedUnit.kva) ? `${definedUnit.kva} kVA` : (so.kva ? `${so.kva} kVA` : '500 kVA');

      const newUnitUnified = {
        unitId: unitCode,
        soNumber: so.soNumber,
        customer: so.customer,
        variant: so.variant || 'Distribusi',
        capacity: unitCapacity,
        voltage: '20 kV / 400 V',
        winding: 'CU - CU',
        orderDate: so.orderDate,
        targetDate: so.targetDate,
        pic: so.pic || 'I WAYAN EVA VERDIANA',
        location: 'Lini Fabrikasi & Perakitan Trafo',
        notes: `Pesanan ${so.qty} Unit (${so.customer}) - Alur Fabrikasi Aktif`,
        lastUpdate: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        progress: initialProgress,
        status: 'Dalam Proses',
        currentStageName: isInitialActive ? 'LV (Low Voltage) / Pemotongan Plat' : 'Persiapan Lini Perakitan',
        electricalStages: [
          { name: 'LV (Low Voltage)', status: elecStatus, date: so.orderDate, pic: so.pic || 'Rizky', note: isInitialActive ? 'Winding kawat tembaga LV sedang digulung' : '-' },
          { name: 'HV (High Voltage)', status: 'Belum Mulai', date: '-', pic: 'Rizky', note: '-' },
          { name: 'Susun Core', status: 'Belum Mulai', date: '-', pic: 'Andi Pratama', note: '-' },
          { name: 'CCA', status: 'Belum Mulai', date: '-', pic: 'Budi Santoso', note: '-' },
          { name: 'Connect', status: 'Belum Mulai', date: '-', pic: 'Wahyu Hidayat', note: '-' },
          { name: 'Final', status: 'Belum Mulai', date: '-', pic: 'Rizky', note: '-' },
          { name: 'QC', status: 'Belum Mulai', date: so.targetDate, pic: 'Shevira Indraswari', note: '-' }
        ],
        mechanicalStages: [
          { name: 'Pemotongan & Bending Plat', status: mechStatus, date: so.orderDate, pic: 'Dedi Kurniawan', note: isInitialActive ? 'Bodi tangki sedang dipotong & di-bending' : '-' },
          { name: 'Pengelasan Tangki & Cover', status: 'Belum Mulai', date: '-', pic: 'Dedi Kurniawan', note: '-' },
          { name: 'Pemasangan Fin Radiator', status: 'Belum Mulai', date: '-', pic: 'Wahyu Hidayat', note: '-' },
          { name: 'Uji Tekan / Kebocoran (Leak Test)', status: 'Belum Mulai', date: '-', pic: 'Andi Pratama', note: '-' },
          { name: 'Sandblasting & Shot Peening', status: 'Belum Mulai', date: '-', pic: 'Dedi Kurniawan', note: '-' },
          { name: 'Pengecatan Dasar & Finishing', status: 'Belum Mulai', date: '-', pic: 'Wahyu Hidayat', note: '-' },
          { name: 'Asesoris & Final Tangki', status: 'Belum Mulai', date: so.targetDate, pic: 'Budi Santoso', note: '-' }
        ],
        activities: [
          {
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            icon: 'industry',
            color: 'blue',
            title: 'Masuk Monitoring Produksi',
            desc: `Unit ${unitCode} terdaftar dalam pesanan ${so.customer} (${so.qty} Unit)`
          }
        ],
        chatNotes: []
      };

      recomputeUnitProgress(newUnitUnified);
      allUnits.push(newUnitUnified);

      // Track in SO units
      if (!definedUnit) {
        so.units.push({
          unitNo: unitCode,
          kva: so.kva,
          stage: isInitialActive ? 'LV / Potong Plat' : 'Persiapan Lini',
          progress: initialProgress,
          targetDate: so.targetDate,
          status: 'Dalam Proses'
        });
      } else {
        definedUnit.stage = isInitialActive ? 'LV / Potong Plat' : 'Persiapan Lini';
        definedUnit.progress = initialProgress;
        definedUnit.status = 'Dalam Proses';
      }

      // Also track in ERP Produksi units table
      if (!erpProduksiUnits.some(u => u.unitNo === unitCode)) {
        erpProduksiUnits.push({
          no: erpProduksiUnits.length + 1,
          soNumber: so.soNumber,
          customer: so.customer,
          unitNo: unitCode,
          kva: (definedUnit && definedUnit.kva) ? definedUnit.kva : so.kva,
          stage: isInitialActive ? 'LV' : 'Belum Mulai',
          progress: initialProgress,
          targetDate: so.targetDate,
          status: 'Dalam Proses',
          operator: so.pic || 'Tim Fabrikasi'
        });
      }
    }

    saveUnitsData(allUnits);
    saveERPSalesOrders(erpSalesOrders);
  } else {
    // If units already generated, ensure they're activated in production
    existingUnits.forEach((u, uIdx) => {
      u.status = 'Dalam Proses';
      // If all stages are waiting, activate stage 1 for initial units
      const allElecWaiting = !u.electricalStages || u.electricalStages.every(s => s.status === 'Belum Mulai');
      const allMechWaiting = !u.mechanicalStages || u.mechanicalStages.every(s => s.status === 'Belum Mulai');
      if (allElecWaiting && u.electricalStages && u.electricalStages.length > 0 && uIdx <= 1) {
        u.electricalStages[0].status = 'Proses';
        u.electricalStages[0].date = u.orderDate || new Date().toISOString().split('T')[0];
        u.electricalStages[0].note = 'Winding kawat tembaga LV sedang digulung';
      }
      if (allMechWaiting && u.mechanicalStages && u.mechanicalStages.length > 0 && uIdx <= 1) {
        u.mechanicalStages[0].status = 'Proses';
        u.mechanicalStages[0].date = u.orderDate || new Date().toISOString().split('T')[0];
        u.mechanicalStages[0].note = 'Bodi tangki sedang dipotong & di-bending';
      }
      recomputeUnitProgress(u);
    });
    saveUnitsData(allUnits);
  }

  // Synchronize and re-render all dependent modules
  renderPTProjects();
  renderOrdersTable();
  renderDetailProduksiView();
  renderProduksiTable();
  renderProyekTable();
}

// Navigate smoothly from SO into Monitoring Produksi view and highlight the company card
function goToMonitoringFromSO(soNumber) {
  const so = erpSalesOrders.find(item => item.soNumber === soNumber);
  switchMainTab('monitoring');
  switchMonitoringSubTab('hierarchy');

  setTimeout(() => {
    if (!so) return;
    const clean = so.customer.replace(/^(PT|CV|UD)\.?\s+/i, '').trim().toUpperCase();
    const ptShort = clean.split(/\s+/)[0];
    const slug = ptShort.replace(/[^A-Z0-9]/g, '');

    const targetCard = document.getElementById(`ptCard_PT-${slug}-01`) ||
                       document.querySelector(`[data-customer*="${so.customer}"]`) ||
                       document.querySelector(`[data-customer*="${ptShort}"]`);

    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetCard.classList.remove('pt-highlight-active');
      void targetCard.offsetWidth; // trigger reflow
      targetCard.classList.add('pt-highlight-active');
      setTimeout(() => targetCard.classList.remove('pt-highlight-active'), 5000);
    }
  }, 250);
}

function openProyekDetail(soNumber) {
  const so = erpSalesOrders.find(item => item.soNumber === soNumber);
  if (!so) return;

  const modal = document.getElementById('modalDetailSO');
  const dtlCode = document.getElementById('dtlSOCode');
  const dtlBody = document.getElementById('modalDetailSOBody');

  if (dtlCode) dtlCode.innerText = so.soNumber;
  if (dtlBody) {
    let unitsTableHtml = '';
    if (so.units && so.units.length > 0) {
      unitsTableHtml = `
        <div style="margin-top:16px;">
          <div style="font-size:13px; font-weight:800; color:#0f172a; margin-bottom:8px;">Daftar Unit Trafo (${so.units.length} Unit)</div>
          <table class="erp-table" style="font-size:11px;">
            <thead>
              <tr>
                <th>No. Unit</th>
                <th>KVA</th>
                <th>Tahap Saat Ini</th>
                <th>Progress</th>
                <th>Target Selesai</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${so.units.map(u => `
                <tr>
                  <td style="font-weight:800; color:#2563eb;">${u.unitNo}</td>
                  <td>${u.kva} kVA</td>
                  <td>${u.stage}</td>
                  <td>${u.progress}%</td>
                  <td>${u.targetDate}</td>
                  <td><span class="erp-badge ${u.status === 'Dalam Proses' ? 'erp-badge-orange' : (u.status === 'Proses Produksi' ? 'erp-badge-produksi' : 'erp-badge-gray')}">${u.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    const badgeClass = so.status === 'Proses Produksi' ? 'erp-badge-produksi' : (so.status === 'Dalam Proses' ? 'erp-badge-orange' : 'erp-badge-gray');

    const actionFooterHtml = so.status === 'Proses Produksi'
      ? `<button type="button" class="btn-primary" onclick="goToMonitoringFromSO('${so.soNumber}'); closeModal('modalDetailSO');" style="background:#16a34a; border-color:#16a34a; font-size:12px; padding:8px 16px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Buka di Monitoring Produksi</button>`
      : `<button type="button" class="btn-primary" onclick="changeSOStatus('${so.soNumber}', 'Proses Produksi'); closeModal('modalDetailSO');" style="background:#16a34a; border-color:#16a34a; font-size:12px; padding:8px 16px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;"><i class="fa-solid fa-industry"></i> Alihkan ke Proses Produksi & Masuk Monitoring</button>`;

    dtlBody.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:12px; background:#f8fafc; padding:16px; border-radius:10px; border:1px solid #e2e8f0; font-size:12px;">
        <div><span style="color:#64748b;">No. Sales Order:</span> <strong style="color:#0f172a;">${so.soNumber}</strong></div>
        <div><span style="color:#64748b;">Nama Pelanggan:</span> <strong style="color:#0f172a;">${so.customer}</strong></div>
        <div><span style="color:#64748b;">Varian Trafo:</span> <strong>${so.variant}</strong></div>
        <div><span style="color:#64748b;">Kapasitas:</span> <strong>${so.kva} kVA</strong></div>
        <div><span style="color:#64748b;">Total Kuantitas:</span> <strong>${so.qty} Unit</strong></div>
        <div><span style="color:#64748b;">Tanggal Pesan:</span> <strong>${so.orderDate}</strong></div>
        <div><span style="color:#64748b;">Target Selesai:</span> <strong>${so.targetDate}</strong></div>
        <div><span style="color:#64748b;">Status Proyek:</span> <span class="erp-badge ${badgeClass}">${so.status}</span></div>
        <div><span style="color:#64748b;">PIC Officer:</span> <strong>${so.pic || 'I Wayan Eva Verdiana'}</strong></div>
      </div>
      ${unitsTableHtml}
      <div style="margin-top:20px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn-del-pill" onclick="deleteSalesOrder('${so.soNumber}'); closeModal('modalDetailSO');" style="padding: 8px 14px; font-size: 12px; font-weight: 600;">
          <i class="fa-regular fa-trash-can"></i> Hapus Sales Order
        </button>
        <div style="display:flex; gap:10px;">
          <button type="button" class="btn-erp-edit" onclick="openEditSOModal('${so.soNumber}'); closeModal('modalDetailSO');" style="padding: 8px 14px; font-size: 12px; font-weight: 600;">
            <i class="fa-solid fa-pen-to-square"></i> Edit Sales Order
          </button>
          ${actionFooterHtml}
        </div>
      </div>
    `;
  }

  if (modal) modal.classList.add('active');
}

// ================= UNIFIED UNITS DATA STORE (SINGLE SOURCE OF TRUTH) =================

const defaultUnitsData = [];

let activeDPUnitId = '';
let activeMonitoringUnitId = '';
let activeEditingCategory = 'electrical';
let activeEditingStageIndex = 0;

function getUnitsData() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_UNITS_DATA_V7');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(u => recomputeUnitProgress(u));
        try {
          localStorage.setItem('SYMTRAFLOW_UNITS_DATA_V7', JSON.stringify(parsed));
          localStorage.setItem('SYMTRAFLOW_UNITS_DATA', JSON.stringify(parsed));
        } catch(e){}
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error loading units data from storage:', err);
  }
  const cloned = [];
  try {
    localStorage.setItem('SYMTRAFLOW_UNITS_DATA_V7', JSON.stringify(cloned));
    localStorage.setItem('SYMTRAFLOW_UNITS_DATA', JSON.stringify(cloned));
  } catch(e){}
  return cloned;
}

function saveUnitsData(data) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_UNITS_DATA_V7', data, 'Pembaruan tahapan unit trafo');
      localStorage.setItem('SYMTRAFLOW_UNITS_DATA', JSON.stringify(data));
    } else {
      localStorage.setItem('SYMTRAFLOW_UNITS_DATA_V7', JSON.stringify(data));
      localStorage.setItem('SYMTRAFLOW_UNITS_DATA', JSON.stringify(data));
    }
  } catch (err) {
    console.error('Error saving units data to storage:', err);
  }
}

// Recompute progress % and status based on 14 stages (7 Electrical + 7 Mechanical)
function recomputeUnitProgress(unit) {
  if (!unit) return unit;
  if (!unit.electricalStages) unit.electricalStages = [];
  if (!unit.mechanicalStages) unit.mechanicalStages = [];

  // Guard: Jika unit sudah berstatus Selesai atau progress 100%, pertahankan dan pastikan semua tahap selesai
  if (unit.status === 'Selesai' || unit.progress === 100) {
    unit.progress = 100;
    unit.status = 'Selesai';
    unit.currentStageName = 'Selesai (QC & Tangki OK)';
    unit.electricalStages.forEach(s => s.status = 'Selesai');
    unit.mechanicalStages.forEach(s => s.status = 'Selesai');
    return unit;
  }

  let totalPoints = 0;
  let activeElec = null;
  let activeMech = null;

  unit.electricalStages.forEach(s => {
    if (s.status === 'Selesai') totalPoints += 100;
    else if (s.status === 'Proses') {
      totalPoints += 50;
      if (!activeElec) activeElec = s.name.split(' ')[0];
    }
  });

  unit.mechanicalStages.forEach(s => {
    if (s.status === 'Selesai') totalPoints += 100;
    else if (s.status === 'Proses') {
      totalPoints += 50;
      if (!activeMech) activeMech = s.name.split(' ')[0];
    }
  });

  const overallPct = Math.min(100, Math.round(totalPoints / 14));
  unit.progress = overallPct;

  if (overallPct === 100) {
    unit.status = 'Selesai';
    unit.currentStageName = 'Selesai (QC & Tangki OK)';
    unit.electricalStages.forEach(s => s.status = 'Selesai');
    unit.mechanicalStages.forEach(s => s.status = 'Selesai');
  } else if (overallPct === 0) {
    unit.status = 'Belum Mulai';
    unit.currentStageName = 'Belum Mulai';
  } else {
    unit.status = 'Dalam Proses';
    if (activeElec && activeMech) {
      unit.currentStageName = `${activeElec} / ${activeMech}`;
    } else if (activeElec) {
      unit.currentStageName = activeElec;
    } else if (activeMech) {
      unit.currentStageName = activeMech;
    } else {
      unit.currentStageName = 'Dalam Pengerjaan';
    }
  }

  return unit;
}

// ================= MONITORING MATERIAL (BILL OF MATERIALS) DATA & CONTROLLER =================

const defaultMaterialsData = [];

function getMaterialsData() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_MONITORING_MATERIALS_V1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Error reading Materials data:', e);
  }
  return [];
}

function saveMaterialsData(data) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save('SYMTRAFLOW_MONITORING_MATERIALS_V1', data, 'Pembaruan data Bill of Materials (BOM)');
    } else {
      localStorage.setItem('SYMTRAFLOW_MONITORING_MATERIALS_V1', JSON.stringify(data));
    }
  } catch (e) {
    console.error('Error saving Materials data:', e);
  }
}

function renderMaterialMonitoringTable(filteredList = null) {
  const materials = filteredList || getMaterialsData();
  const tbody = document.getElementById('matTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  // Calculate KPIs
  const allMaterials = getMaterialsData();
  const totalCount = allMaterials.length;
  let amanCount = 0;
  let menipisCount = 0;
  let kritisCount = 0;

  allMaterials.forEach(m => {
    const pct = m.requirement > 0 ? (m.stock / m.requirement) * 100 : 100;
    if (m.stock === 0 || pct < 50) kritisCount++;
    else if (pct < 100) menipisCount++;
    else amanCount++;
  });

  const elTot = document.getElementById('matKpiTotal');
  const elAman = document.getElementById('matKpiAman');
  const elMen = document.getElementById('matKpiMenipis');
  const elKrit = document.getElementById('matKpiKritis');
  const elCount = document.getElementById('matItemCount');

  if (elTot) elTot.innerText = `${totalCount} Item`;
  if (elAman) elAman.innerText = `${amanCount} Item`;
  if (elMen) elMen.innerText = `${menipisCount} Item`;
  if (elKrit) elKrit.innerText = `${kritisCount} Item`;
  if (elCount) elCount.innerText = materials.length;

  // Render Project Readiness Grid
  renderProjectBOMReadiness();

  if (materials.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11" style="text-align:center; padding:30px; color:#94a3b8;">Tidak ada item material yang sesuai pencarian / filter.</td></tr>`;
    return;
  }

  materials.forEach((m, idx) => {
    const pct = m.requirement > 0 ? Math.round((m.stock / m.requirement) * 100) : 100;
    const clampedPct = Math.min(pct, 100);

    let statusBadge = '';
    let barColor = '#10b981';

    if (m.stock === 0 || pct < 50) {
      statusBadge = '<span class="mat-badge-danger"><i class="fa-solid fa-circle-xmark"></i> Kritis</span>';
      barColor = '#ef4444';
    } else if (pct < 100) {
      statusBadge = '<span class="mat-badge-warning"><i class="fa-solid fa-triangle-exclamation"></i> Menipis</span>';
      barColor = '#f59e0b';
    } else {
      statusBadge = '<span class="mat-badge-ready"><i class="fa-solid fa-circle-check"></i> Tersedia</span>';
      barColor = '#10b981';
    }

    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #f1f5f9';
    tr.innerHTML = `
      <td style="text-align: center; color: #64748b; font-weight: 700; padding: 12px 10px;">${idx + 1}</td>
      <td style="font-weight: 800; color: #2563eb; padding: 12px 10px;">${m.code}</td>
      <td style="padding: 12px 10px;">
        <div style="font-weight: 700; color: #0f172a;">${m.name}</div>
        <div style="font-size: 11px; color: #64748b; margin-top: 2px;">Supplier: ${m.supplier || '-'} • Lead Time: ${m.leadTime || 'Ready'}</div>
      </td>
      <td style="padding: 12px 10px;">
        <span style="background: #f1f5f9; color: #475569; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 600;">${m.category}</span>
      </td>
      <td style="text-align: right; font-weight: 800; color: #0f172a; padding: 12px 10px;">${Number(m.stock).toLocaleString('id-ID')}</td>
      <td style="text-align: right; font-weight: 600; color: #64748b; padding: 12px 10px;">${Number(m.requirement).toLocaleString('id-ID')}</td>
      <td style="text-align: center; color: #64748b; padding: 12px 10px; font-weight: 600;">${m.unit}</td>
      <td style="padding: 12px 10px;">
        <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; margin-bottom: 3px;">
          <span>${pct}%</span>
        </div>
        <div class="mat-progress-bar-wrap" style="height: 6px;">
          <div class="mat-progress-fill" style="width: ${clampedPct}%; background: ${barColor};"></div>
        </div>
      </td>
      <td style="text-align: center; padding: 12px 10px;">${statusBadge}</td>
      <td style="padding: 12px 10px; font-size: 11.5px; color: #334155;">
        <span class="mat-badge-allocated">${m.allocatedTo || 'Stok Umum Fabrikasi'}</span>
      </td>
      <td style="text-align: center; padding: 12px 10px; white-space: nowrap;">
        <div style="display: inline-flex; align-items: center; gap: 4px;">
          <button type="button" class="btn-erp-edit" onclick="openEditMaterialModal('${m.id}')" title="Edit Stok &amp; Kebutuhan">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button type="button" class="btn-del-pill" onclick="deleteMaterialItem('${m.id}')" title="Hapus Material" style="padding: 5px 8px;">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderProjectBOMReadiness() {
  const container = document.getElementById('matProjectReadinessGrid');
  if (!container) return;

  const activeSOs = erpSalesOrders.filter(so => so.status !== 'Selesai');

  if (activeSOs.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 16px; color: #94a3b8; font-size: 12px;">Tidak ada Sales Order aktif yang memerlukan alokasi material saat ini.</div>`;
    return;
  }

  container.innerHTML = activeSOs.map((so, i) => {
    let readiness = 95;
    if (so.status === 'Belum Proses') readiness = 70;
    else if (so.status === 'Dalam Proses') readiness = 85;
    else if (so.status === 'Proses Produksi') readiness = 92 + (i % 8);

    const barColor = readiness >= 90 ? '#10b981' : (readiness >= 75 ? '#3b82f6' : '#f59e0b');

    return `
      <div class="mat-project-card">
        <div class="mat-project-header">
          <div>
            <div class="mat-project-pt">${so.customer}</div>
            <div class="mat-project-so">SO: <strong>${so.soNumber}</strong> • ${so.qty} Unit (${so.kva} kVA)</div>
          </div>
          <span class="erp-badge ${so.status === 'Proses Produksi' ? 'erp-badge-produksi' : 'erp-badge-orange'}" style="font-size: 10.5px;">${so.status}</span>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #475569;">
            <span>Kesiapan Bill of Materials</span>
            <span style="color: ${barColor};">${readiness}% Ready</span>
          </div>
          <div class="mat-progress-bar-wrap">
            <div class="mat-progress-fill" style="width: ${readiness}%; background: ${barColor};"></div>
          </div>
        </div>

        <div style="font-size: 11px; color: #64748b; display: flex; justify-content: space-between; margin-top: 2px;">
          <span>Varian: <strong>${so.variant}</strong></span>
          <span>Target: <strong>${so.targetDate}</strong></span>
        </div>
      </div>
    `;
  }).join('');
}

function filterMaterialTable() {
  const searchInput = document.getElementById('matSearchInput') ? document.getElementById('matSearchInput').value.toLowerCase().trim() : '';
  const categoryFilter = document.getElementById('matCategoryFilter') ? document.getElementById('matCategoryFilter').value : 'all';
  const statusFilter = document.getElementById('matStatusFilter') ? document.getElementById('matStatusFilter').value : 'all';

  const materials = getMaterialsData();
  const filtered = materials.filter(m => {
    const matchSearch = !searchInput || 
      m.name.toLowerCase().includes(searchInput) || 
      m.code.toLowerCase().includes(searchInput) || 
      (m.supplier && m.supplier.toLowerCase().includes(searchInput)) ||
      (m.allocatedTo && m.allocatedTo.toLowerCase().includes(searchInput));

    const matchCategory = (categoryFilter === 'all') || (m.category === categoryFilter);

    const pct = m.requirement > 0 ? (m.stock / m.requirement) * 100 : 100;
    let st = 'Tersedia';
    if (m.stock === 0 || pct < 50) st = 'Kritis';
    else if (pct < 100) st = 'Menipis';

    const matchStatus = (statusFilter === 'all') || (st === statusFilter);

    return matchSearch && matchCategory && matchStatus;
  });

  renderMaterialMonitoringTable(filtered);
}

function openAddMaterialModal() {
  const modal = document.getElementById('modalMaterial');
  if (!modal) return;

  const title = document.getElementById('matModalTitle');
  if (title) title.innerText = 'Tambah Item Material Baru';

  const form = document.getElementById('formMaterial');
  if (form) form.reset();

  document.getElementById('matId').value = '';
  document.getElementById('inpMatCode').value = `MAT-TRF-${String(getMaterialsData().length + 1).padStart(2, '0')}`;
  modal.classList.add('active');
}

function openEditMaterialModal(matId) {
  const materials = getMaterialsData();
  const item = materials.find(m => m.id === matId);
  if (!item) return;

  const modal = document.getElementById('modalMaterial');
  if (!modal) return;

  const title = document.getElementById('matModalTitle');
  if (title) title.innerText = `Edit Material: ${item.code}`;

  document.getElementById('matId').value = item.id;
  document.getElementById('inpMatCode').value = item.code;
  document.getElementById('inpMatCategory').value = item.category;
  document.getElementById('inpMatName').value = item.name;
  document.getElementById('inpMatStock').value = item.stock;
  document.getElementById('inpMatRequirement').value = item.requirement;
  document.getElementById('inpMatUnit').value = item.unit;
  document.getElementById('inpMatSupplier').value = item.supplier || '';
  document.getElementById('inpMatAllocation').value = item.allocatedTo || '';

  modal.classList.add('active');
}

function handleSaveMaterial(e) {
  e.preventDefault();
  const matId = document.getElementById('matId').value;
  const code = document.getElementById('inpMatCode').value.trim();
  const category = document.getElementById('inpMatCategory').value;
  const name = document.getElementById('inpMatName').value.trim();
  const stock = parseFloat(document.getElementById('inpMatStock').value) || 0;
  const requirement = parseFloat(document.getElementById('inpMatRequirement').value) || 0;
  const unit = document.getElementById('inpMatUnit').value;
  const supplier = document.getElementById('inpMatSupplier').value.trim();
  const allocatedTo = document.getElementById('inpMatAllocation').value.trim();

  let materials = getMaterialsData();

  if (matId) {
    const idx = materials.findIndex(m => m.id === matId);
    if (idx !== -1) {
      materials[idx] = {
        ...materials[idx],
        code,
        category,
        name,
        stock,
        requirement,
        unit,
        supplier,
        allocatedTo
      };
      showToast(`✅ Material ${code} berhasil diperbarui!`);
    }
  } else {
    const newId = `MAT-${String(Date.now()).slice(-4)}`;
    materials.push({
      id: newId,
      code,
      category,
      name,
      stock,
      requirement,
      unit,
      supplier,
      allocatedTo,
      leadTime: '5 Hari'
    });
    showToast(`✅ Material baru ${code} (${name}) berhasil ditambahkan!`);
  }

  saveMaterialsData(materials);
  renderMaterialMonitoringTable();
  closeModal('modalMaterial');
}

function deleteMaterialItem(matId) {
  let materials = getMaterialsData();
  const item = materials.find(m => m.id === matId);
  if (!item) return;

  if (!confirm(`Apakah Anda yakin ingin menghapus material "${item.name}" (${item.code}) dari katalog monitoring?`)) {
    return;
  }

  materials = materials.filter(m => m.id !== matId);
  saveMaterialsData(materials);
  renderMaterialMonitoringTable();
  showToast(`🗑️ Material ${item.code} berhasil dihapus.`);
}

function exportMaterialBOMReport() {
  const materials = getMaterialsData();
  let csv = 'No,Kode Material,Nama Material,Kategori,Stok Gudang,Kebutuhan,Satuan,Kesiapan %,Supplier,Alokasi Proyek\n';
  materials.forEach((m, i) => {
    const pct = m.requirement > 0 ? Math.round((m.stock / m.requirement) * 100) : 100;
    csv += `"${i + 1}","${m.code}","${m.name}","${m.category}","${m.stock}","${m.requirement}","${m.unit}","${pct}%","${m.supplier || '-'}","${m.allocatedTo || '-'}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Monitoring_Material_BOM_Symtraflow_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('📊 Laporan Monitoring Material (BOM) berhasil diunduh dalam format CSV!');
}

// Backward-compatibility shims
function switchDPActiveUnit(unitId) {
  if (typeof openTrafoDetailModal === 'function') openTrafoDetailModal(unitId);
}
function completeCurrentDPUnit() {
  showToast('ℹ️ Kelola progres dan penyelesaian unit dilakukan melalui modal detail unit.');
}

// Render Detail Produksi View (Populates Header, Unit Selector, Electrical & Mechanical tables)
function renderDetailProduksiView() {
  const units = getUnitsData();
  let unit = units.find(u => u.unitId === activeDPUnitId);
  if (!unit) {
    unit = units[0];
    activeDPUnitId = unit ? unit.unitId : '';
  }
  if (!unit) {
    const selector = document.getElementById('dpUnitSelector');
    if (selector) selector.innerHTML = '<option value="">(Belum ada unit trafo aktif)</option>';
    const elCode = document.getElementById('dpUnitCode');
    if (elCode) elCode.innerText = '-';
    const elBadge = document.getElementById('dpUnitStatusBadge');
    if (elBadge) { elBadge.innerText = '● Belum Mulai'; elBadge.className = 'dp-badge belum'; }
    const elSO = document.getElementById('dpMetaSO');
    if (elSO) elSO.innerText = '-';
    const elCust = document.getElementById('dpMetaCustomer');
    if (elCust) elCust.innerText = '-';
    const elVar = document.getElementById('dpMetaVariant');
    if (elVar) elVar.innerText = '-';
    const elCap = document.getElementById('dpMetaCapacity');
    if (elCap) elCap.innerText = '-';
    const elWind = document.getElementById('dpMetaWinding');
    if (elWind) elWind.innerText = '-';
    const elOrderDate = document.getElementById('dpMetaOrderDate');
    if (elOrderDate) elOrderDate.innerText = '-';
    const elTargetDate = document.getElementById('dpMetaTargetDate');
    if (elTargetDate) elTargetDate.innerText = '-';
    const elPIC = document.getElementById('dpMetaPIC');
    if (elPIC) elPIC.innerText = '-';
    const elLoc = document.getElementById('dpMetaLocation');
    if (elLoc) elLoc.innerText = '-';
    const elNotes = document.getElementById('dpMetaNotes');
    if (elNotes) elNotes.innerText = '-';
    const elPct = document.getElementById('dpProgressPercent');
    if (elPct) elPct.innerText = '0%';
    const elBar = document.getElementById('dpProgressFill');
    if (elBar) elBar.style.width = '0%';
    const elCurrentStage = document.getElementById('dpCurrentStageName');
    if (elCurrentStage) elCurrentStage.innerText = '-';

    const elecBody = document.getElementById('dpElectricalTableBody');
    if (elecBody) elecBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:#94a3b8;">Belum ada data tahapan Electrical.</td></tr>';
    const mechBody = document.getElementById('dpMechanicalTableBody');
    if (mechBody) mechBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:#94a3b8;">Belum ada data tahapan Mechanical.</td></tr>';
    return;
  }

  recomputeUnitProgress(unit);

  // Populate Unit Selector Dropdown
  const selector = document.getElementById('dpUnitSelector');
  if (selector) {
    selector.innerHTML = '';
    units.forEach(u => {
      const opt = document.createElement('option');
      opt.value = u.unitId;
      opt.innerText = `[${u.unitId}] ${u.soNumber} - ${u.customer} (${u.progress}%)`;
      if (u.unitId === activeDPUnitId) opt.selected = true;
      selector.appendChild(opt);
    });
  }

  // Unit Header Card Elements
  const elCode = document.getElementById('dpUnitCode');
  const elBadge = document.getElementById('dpUnitStatusBadge');
  const elSO = document.getElementById('dpMetaSO');
  const elCust = document.getElementById('dpMetaCustomer');
  const elVar = document.getElementById('dpMetaVariant');
  const elCap = document.getElementById('dpMetaCapacity');
  const elWind = document.getElementById('dpMetaWinding');
  const elOrderDate = document.getElementById('dpMetaOrderDate');
  const elTargetDate = document.getElementById('dpMetaTargetDate');
  const elPIC = document.getElementById('dpMetaPIC');
  const elLoc = document.getElementById('dpMetaLocation');
  const elNotes = document.getElementById('dpMetaNotes');

  if (elCode) elCode.innerText = unit.unitId;
  if (elSO) elSO.innerText = unit.soNumber;
  if (elCust) elCust.innerText = unit.customer;
  if (elVar) elVar.innerText = unit.variant;
  if (elCap) elCap.innerText = unit.capacity;
  if (elWind) elWind.innerText = unit.winding;
  if (elOrderDate) elOrderDate.innerText = unit.orderDate;
  if (elTargetDate) elTargetDate.innerText = unit.targetDate;
  if (elPIC) elPIC.innerText = unit.pic;
  if (elLoc) elLoc.innerText = unit.location;
  if (elNotes) elNotes.innerText = unit.notes;

  // Progress UI
  const elPct = document.getElementById('dpProgressPercent');
  const elBar = document.getElementById('dpProgressFill');
  const elCurrentStage = document.getElementById('dpCurrentStageName');
  const elLastUpdate = document.getElementById('dpLastUpdatedTime');

  if (elPct) elPct.innerText = unit.progress + '%';
  if (elBar) elBar.style.width = unit.progress + '%';
  if (elCurrentStage) elCurrentStage.innerText = unit.currentStageName || 'Dalam Proses';
  if (elLastUpdate) elLastUpdate.innerText = unit.lastUpdate || 'Baru Saja';

  // Unit status badge
  if (elBadge) {
    if (unit.progress === 100) {
      elBadge.innerText = 'Selesai';
      elBadge.className = 'dp-badge-status selesai';
      elBadge.style.background = '#dcfce7';
      elBadge.style.color = '#15803d';
    } else if (unit.progress > 0) {
      elBadge.innerText = 'Dalam Proses';
      elBadge.className = 'dp-badge-status';
      elBadge.style.background = '#eff6ff';
      elBadge.style.color = '#2563eb';
    } else {
      elBadge.innerText = 'Belum Mulai';
      elBadge.className = 'dp-badge-status';
      elBadge.style.background = '#f1f5f9';
      elBadge.style.color = '#64748b';
    }
  }

  // 1. Render Progres Electrical Table Rows
  const elecBody = document.getElementById('dpElectricalTableBody');
  if (elecBody) {
    elecBody.innerHTML = '';
    (unit.electricalStages || []).forEach((stg, idx) => {
      let badgeHtml = '';
      if (stg.status === 'Selesai') {
        badgeHtml = `<span class="dp-badge selesai"><i class="fa-solid fa-check"></i> Selesai</span>`;
      } else if (stg.status === 'Proses') {
        badgeHtml = `<span class="dp-badge proses"><i class="fa-solid fa-circle" style="font-size:7px;"></i> Proses</span>`;
      } else {
        badgeHtml = `<span class="dp-badge belum"><i class="fa-solid fa-circle" style="font-size:7px;"></i> Belum Mulai</span>`;
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="color:#64748b; font-weight:600; text-align:center;">${idx + 1}</td>
        <td style="font-weight:600; color:#0f172a;">${stg.name}</td>
        <td>${badgeHtml}</td>
        <td style="color:#64748b;">${stg.note && stg.note !== '-' ? stg.note : '-'}</td>
        <td style="text-align: center;">
          <button class="dp-btn-lihat" onclick="openUpdateProgressModal(${idx}, 'electrical')">Lihat</button>
        </td>
      `;
      elecBody.appendChild(tr);
    });
  }

  // 2. Render Progres Mechanical Table Rows (Pembuatan Tangki Trafo)
  const mechBody = document.getElementById('dpMechanicalTableBody');
  if (mechBody) {
    mechBody.innerHTML = '';
    (unit.mechanicalStages || []).forEach((stg, idx) => {
      let badgeHtml = '';
      if (stg.status === 'Selesai') {
        badgeHtml = `<span class="dp-badge selesai"><i class="fa-solid fa-check"></i> Selesai</span>`;
      } else if (stg.status === 'Proses') {
        badgeHtml = `<span class="dp-badge proses"><i class="fa-solid fa-circle" style="font-size:7px;"></i> Proses</span>`;
      } else {
        badgeHtml = `<span class="dp-badge belum"><i class="fa-solid fa-circle" style="font-size:7px;"></i> Belum Mulai</span>`;
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="color:#64748b; font-weight:600; text-align:center;">${idx + 1}</td>
        <td style="font-weight:600; color:#0f172a;">${stg.name}</td>
        <td>${badgeHtml}</td>
        <td style="color:#64748b;">${stg.note && stg.note !== '-' ? stg.note : '-'}</td>
        <td style="text-align: center;">
          <button class="dp-btn-lihat" onclick="openUpdateProgressModal(${idx}, 'mechanical')">Lihat</button>
        </td>
      `;
      mechBody.appendChild(tr);
    });
  }

  // Badges overall
  const elecBadge = document.getElementById('dpElectricalOverallBadge');
  const mechBadge = document.getElementById('dpMechanicalOverallBadge');
  if (elecBadge) {
    const elecDone = unit.electricalStages.filter(s => s.status === 'Selesai').length;
    elecBadge.innerText = `${elecDone}/7 Selesai`;
    elecBadge.className = elecDone === 7 ? 'dp-badge selesai' : (elecDone > 0 ? 'dp-badge proses' : 'dp-badge belum');
  }
  if (mechBadge) {
    const mechDone = unit.mechanicalStages.filter(s => s.status === 'Selesai').length;
    mechBadge.innerText = `${mechDone}/7 Selesai`;
    mechBadge.className = mechDone === 7 ? 'dp-badge selesai' : (mechDone > 0 ? 'dp-badge proses' : 'dp-badge belum');
  }

  // Render Notes list for quick note
  const notesEl = document.getElementById('dpNotesList');
  if (notesEl) {
    notesEl.innerHTML = '';
    (unit.chatNotes || []).forEach(n => {
      const noteItem = document.createElement('div');
      noteItem.className = 'dp-note-item';
      noteItem.innerHTML = `
        <div class="dp-note-dot"></div>
        <div class="dp-note-text">
          <span style="color:#64748b; font-size:11px; margin-right:6px;">${n.time}</span>
          ${n.text}
        </div>
        <div class="dp-note-author">${n.author || 'Admin'}</div>
      `;
      notesEl.appendChild(noteItem);
    });
  }

  // Render full notes list for tab Catatan
  const fullNotesEl = document.getElementById('dpFullNotesList');
  if (fullNotesEl) {
    fullNotesEl.innerHTML = '';
    (unit.chatNotes || []).forEach(n => {
      const noteItem = document.createElement('div');
      noteItem.className = 'dp-note-item';
      noteItem.innerHTML = `
        <div class="dp-note-dot"></div>
        <div class="dp-note-text">
          <div style="color:#64748b; font-size:11px; margin-bottom:2px;">${n.time} • <b>${n.author || 'Admin'}</b></div>
          <div>${n.text}</div>
        </div>
      `;
      fullNotesEl.appendChild(noteItem);
    });
  }

  // Render audit trail in Riwayat tab
  const auditEl = document.getElementById('dpAuditTrailTimeline');
  if (auditEl) {
    auditEl.innerHTML = '';
    (unit.activities || []).forEach(act => {
      const item = document.createElement('div');
      item.className = 'dp-timeline-item';
      const iconClass = act.icon === 'check' ? 'fa-solid fa-check' : (act.icon === 'gear' ? 'fa-solid fa-gear' : (act.icon === 'file' ? 'fa-solid fa-file-lines' : 'fa-solid fa-play'));
      item.innerHTML = `
        <div class="dp-timeline-time">${act.time}</div>
        <div class="dp-timeline-icon ${act.color || 'blue'}">
          <i class="${iconClass}"></i>
        </div>
        <div class="dp-timeline-body">
          <div class="dp-timeline-title">${act.title}</div>
          <div class="dp-timeline-desc">${act.desc}</div>
        </div>
      `;
      auditEl.appendChild(item);
    });
  }
}

// Switch Detail Produksi Tabs
function switchDPTab(tabKey) {
  const tabs = ['progress', 'detail-unit', 'material', 'dokumen', 'riwayat', 'catatan'];
  tabs.forEach(t => {
    const btn = document.getElementById(`dpTab${t.charAt(0).toUpperCase() + t.slice(1).replace('-', '')}`);
    if (btn) btn.classList.remove('active');
  });

  const tabContentMap = {
    'progress': 'dpContentProgress',
    'detail-unit': 'dpContentDetailUnit',
    'material': 'dpContentMaterial',
    'dokumen': 'dpContentDokumen',
    'riwayat': 'dpContentRiwayat',
    'catatan': 'dpContentCatatan'
  };

  const activeBtnMap = {
    'progress': 'dpTabProgress',
    'detail-unit': 'dpTabDetailUnit',
    'material': 'dpTabMaterial',
    'dokumen': 'dpTabDokumen',
    'riwayat': 'dpTabRiwayat',
    'catatan': 'dpTabCatatan'
  };

  Object.values(tabContentMap).forEach(cId => {
    const el = document.getElementById(cId);
    if (el) el.style.display = 'none';
  });

  const targetContent = document.getElementById(tabContentMap[tabKey]);
  if (targetContent) {
    targetContent.style.display = (tabKey === 'progress') ? 'grid' : 'block';
  }

  const targetBtn = document.getElementById(activeBtnMap[tabKey]);
  if (targetBtn) targetBtn.classList.add('active');
}

// Modal Handlers for Update Progress Produksi (Supports both Electrical and Mechanical)
function openUpdateProgressModal(stageIndex, category = 'electrical') {
  if (typeof window.SymtraSync !== 'undefined' && !window.SymtraSync.hasPermission('produksi_edit')) {
    const auth = window.SymtraSync.getCurrentAuthUser();
    showToast(`⚠️ Hak Akses Dibatasi: Anda login sebagai "${auth.role}" yang hanya berwenang di Proyek (SO). Silakan gunakan akun Admin Produksi atau Super Admin.`);
    return;
  }
  const units = getUnitsData();
  const unit = units.find(u => u.unitId === activeDPUnitId) || units[0];
  if (!unit) return;

  const stageList = category === 'electrical' ? unit.electricalStages : unit.mechanicalStages;
  const stage = stageList[stageIndex];
  if (!stage) return;

  activeEditingStageIndex = stageIndex;
  activeEditingCategory = category;

  const mUnit = document.getElementById('mUpdateUnitCode');
  const mCategory = document.getElementById('mUpdateCategoryName');
  const mStage = document.getElementById('mUpdateStageName');
  const mBadge = document.getElementById('mUpdateCurrentStatusBadge');
  const mInputStatus = document.getElementById('mInputStatus');
  const mInputDate = document.getElementById('mInputDate');
  const mInputPIC = document.getElementById('mInputPIC');
  const mInputNote = document.getElementById('mInputNote');

  if (mUnit) mUnit.innerText = unit.unitId;
  if (mCategory) {
    mCategory.innerText = category === 'electrical' ? 'Progres Electrical' : 'Progres Mechanical (Tangki)';
    mCategory.style.color = category === 'electrical' ? '#2563eb' : '#d97706';
  }
  if (mStage) mStage.innerText = stage.name;
  if (mBadge) {
    mBadge.innerText = (stage.status === 'Selesai' ? '✓ ' : '● ') + stage.status;
    mBadge.className = `dp-badge ${stage.status === 'Selesai' ? 'selesai' : (stage.status === 'Proses' ? 'proses' : 'belum')}`;
  }

  if (mInputStatus) mInputStatus.value = stage.status;
  if (mInputDate) mInputDate.value = stage.date || new Date().toISOString().split('T')[0];
  if (mInputPIC) mInputPIC.value = stage.pic || 'Rizky';
  if (mInputNote) mInputNote.value = (stage.note && stage.note !== '-') ? stage.note : '';

  updateNoteCharCount();

  const modal = document.getElementById('updateProgressModal');
  if (modal) modal.style.display = 'flex';
}

function closeUpdateProgressModal() {
  const modal = document.getElementById('updateProgressModal');
  if (modal) modal.style.display = 'none';
}

function handleModalStatusSelectChange() {
  const sel = document.getElementById('mInputStatus');
  const mBadge = document.getElementById('mUpdateCurrentStatusBadge');
  if (sel && mBadge) {
    const val = sel.value;
    mBadge.innerText = (val === 'Selesai' ? '✓ ' : '● ') + val;
    mBadge.className = `dp-badge ${val === 'Selesai' ? 'selesai' : (val === 'Proses' ? 'proses' : 'belum')}`;
  }
}

function updateNoteCharCount() {
  const input = document.getElementById('mInputNote');
  const count = document.getElementById('mNoteCharCount');
  if (input && count) {
    count.innerText = input.value.length;
  }
}

// Save Progress from Modal (Saves to unified store, recalculates, and syncs both views!)
function handleSaveStageProgress(e) {
  if (e) e.preventDefault();
  const units = getUnitsData();
  const unit = units.find(u => u.unitId === activeDPUnitId);
  if (!unit) return;

  const stageList = activeEditingCategory === 'electrical' ? unit.electricalStages : unit.mechanicalStages;
  const stage = stageList[activeEditingStageIndex];
  if (!stage) return;

  const status = document.getElementById('mInputStatus').value;
  const date = document.getElementById('mInputDate').value;
  const pic = document.getElementById('mInputPIC').value;
  const note = document.getElementById('mInputNote').value.trim();
  const fileInput = document.getElementById('mInputFile');

  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const formattedTime = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  stage.status = status;
  stage.date = date;
  stage.pic = pic;
  stage.note = note || '-';

  if (fileInput && fileInput.files && fileInput.files[0]) {
    stage.doc = fileInput.files[0].name;
  }

  // Prepend activity log
  if (!unit.activities) unit.activities = [];
  unit.activities.unshift({
    time: formattedTime,
    icon: (status === 'Selesai' ? 'check' : (status === 'Proses' ? 'gear' : 'play')),
    color: (status === 'Selesai' ? 'green' : 'blue'),
    title: `[${activeEditingCategory === 'electrical' ? 'Electrical' : 'Mechanical'}] ${stage.name} → ${status}`,
    desc: note ? note : `Status diperbarui oleh ${pic}`
  });

  // If note provided, append to chat notes
  if (note && note !== '-') {
    if (!unit.chatNotes) unit.chatNotes = [];
    unit.chatNotes.unshift({
      time: formattedTime,
      text: `[${stage.name}] ${note}`,
      author: pic
    });
  }

  unit.lastUpdate = formattedTime;
  recomputeUnitProgress(unit);

  // Append to global production history logs
  addProductionHistoryLog({
    timestamp: formattedTime,
    unitId: unit.unitId,
    soNumber: unit.soNumber,
    customer: unit.customer,
    category: activeEditingCategory === 'electrical' ? 'Electrical' : 'Mechanical',
    stageName: stage.name,
    status: status,
    pic: pic,
    note: note && note !== '-' ? note : `Status tahapan diperbarui menjadi ${status}`
  });

  // Save to unified local storage
  saveUnitsData(units);

  closeUpdateProgressModal();

  // Re-render Detail Produksi & Monitoring Produksi
  renderDetailProduksiView();
  renderOrdersTable();
  renderPTProjects();
  updateMonitoringKPICards();

  // If fullDetailModal is currently open, refresh it as well!
  const fullDetail = document.getElementById('fullDetailModal');
  if (fullDetail && fullDetail.classList.contains('active')) {
    openFullDetailModal(unit.unitId);
  }

  showToast(`✅ Progress ${stage.name} (${activeEditingCategory}) berhasil diperbarui!`);
}

function saveNewProductionNote(isFull = false) {
  const inputId = isFull ? 'dpFullNoteInput' : 'dpQuickNoteInput';
  const input = document.getElementById(inputId);
  if (!input || !input.value.trim()) {
    showToast('⚠️ Silakan tulis catatan terlebih dahulu');
    return;
  }

  const text = input.value.trim();
  const units = getUnitsData();
  const unit = units.find(u => u.unitId === activeDPUnitId);
  if (!unit) return;

  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const formattedTime = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const authUser = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || '{}');
  const author = authUser.name || 'Administrator';

  if (!unit.chatNotes) unit.chatNotes = [];
  unit.chatNotes.unshift({
    time: formattedTime,
    text: text,
    author: author
  });

  if (!unit.activities) unit.activities = [];
  unit.activities.unshift({
    time: formattedTime,
    icon: 'file',
    color: 'blue',
    title: 'Catatan Ditambahkan',
    desc: `${author}: ${text}`
  });

  saveUnitsData(units);
  input.value = '';
  renderDetailProduksiView();

  showToast('📝 Catatan berhasil disimpan!');
}

function handleDPSearch(e) {
  const val = (e.target.value || '').toLowerCase();
  const rows = document.querySelectorAll('#dpElectricalTableBody tr, #dpMechanicalTableBody tr');
  rows.forEach(r => {
    const txt = r.innerText.toLowerCase();
    r.style.display = txt.includes(val) ? '' : 'none';
  });
}

// ================= MONITORING PRODUKSI READ-ONLY MODAL & DETAIL NAVIGATION =================

// Open Full Detail Modal in Monitoring Produksi (Read-Only: Electrical & Mechanical)
function openFullDetailModal(unitId) {
  const units = getUnitsData();
  const targetId = unitId || activeMonitoringUnitId;
  const unit = units.find(u => u.unitId === targetId) || units[0];
  if (!unit) {
    if (typeof showToast === 'function') showToast('⚠️ Belum ada unit trafo untuk ditampilkan.');
    return;
  }

  activeMonitoringUnitId = unit.unitId;
  activeDPUnitId = unit.unitId;

  recomputeUnitProgress(unit);

  const modal = document.getElementById('fullDetailModal');
  if (!modal) return;

  // Header info
  const codeEl = document.getElementById('modalDetailOrderCode');
  const soEl = document.getElementById('mReadonlySOCode');
  const badgeEl = document.getElementById('modalDetailBadge');
  const nameEl = document.getElementById('modalDetailTrafoName');
  const specsEl = document.getElementById('mReadonlySpecsMeta');
  const pctEl = document.getElementById('mReadonlyProgressPct');
  const barEl = document.getElementById('mReadonlyProgressBar');
  const orderDateEl = document.getElementById('mReadonlyOrderDate');
  const targetDateEl = document.getElementById('mReadonlyTargetDate');
  const picEl = document.getElementById('mReadonlyPIC');
  const locEl = document.getElementById('mReadonlyLocation');

  if (codeEl) codeEl.innerText = unit.unitId;
  if (soEl) soEl.innerText = `SO: ${unit.soNumber}`;
  if (nameEl) nameEl.innerText = unit.customer;
  if (specsEl) specsEl.innerText = `${unit.capacity} • ${unit.voltage} • ${unit.variant} (${unit.winding})`;
  if (pctEl) pctEl.innerText = `${unit.progress}%`;
  if (barEl) barEl.style.width = `${unit.progress}%`;
  if (orderDateEl) orderDateEl.innerText = unit.orderDate;
  if (targetDateEl) targetDateEl.innerText = unit.targetDate;
  if (picEl) picEl.innerText = unit.pic;
  if (locEl) locEl.innerText = unit.location;

  if (badgeEl) {
    if (unit.progress === 100) {
      badgeEl.innerText = '✓ Selesai';
      badgeEl.className = 'dp-badge selesai';
    } else if (unit.progress > 0) {
      badgeEl.innerText = '● Proses';
      badgeEl.className = 'dp-badge proses';
    } else {
      badgeEl.innerText = '● Belum Mulai';
      badgeEl.className = 'dp-badge belum';
    }
  }

  // Populate Read-Only Electrical Body
  const elecBody = document.getElementById('mReadonlyElectricalBody');
  if (elecBody) {
    elecBody.innerHTML = '';
    (unit.electricalStages || []).forEach((stg, i) => {
      let badgeHtml = '';
      if (stg.status === 'Selesai') badgeHtml = `<span class="dp-badge selesai">✓ Selesai</span>`;
      else if (stg.status === 'Proses') badgeHtml = `<span class="dp-badge proses">● Proses</span>`;
      else badgeHtml = `<span class="dp-badge belum">● Belum Mulai</span>`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="text-align:center; color:#64748b; font-weight:600;">${i + 1}</td>
        <td style="font-weight:700; color:#0f172a;">${stg.name}</td>
        <td>${badgeHtml}</td>
        <td style="color:#64748b; font-size:11px;">${stg.date || '-'}</td>
        <td style="font-weight:600; color:#334155;">${stg.pic || '-'}</td>
        <td style="color:#64748b; font-size:11px;">${stg.note && stg.note !== '-' ? stg.note : '-'}</td>
        <td style="text-align:center;">
          <button class="dp-btn-lihat" style="padding:4px 8px; font-size:11px; cursor:pointer;" onclick="openUpdateProgressModal(${i}, 'electrical')">
            <i class="fa-solid fa-pen-to-square"></i> Ubah
          </button>
        </td>
      `;
      elecBody.appendChild(tr);
    });
  }

  // Populate Read-Only Mechanical Body (Pembuatan Tangki)
  const mechBody = document.getElementById('mReadonlyMechanicalBody');
  if (mechBody) {
    mechBody.innerHTML = '';
    (unit.mechanicalStages || []).forEach((stg, i) => {
      let badgeHtml = '';
      if (stg.status === 'Selesai') badgeHtml = `<span class="dp-badge selesai">✓ Selesai</span>`;
      else if (stg.status === 'Proses') badgeHtml = `<span class="dp-badge proses">● Proses</span>`;
      else badgeHtml = `<span class="dp-badge belum">● Belum Mulai</span>`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="text-align:center; color:#64748b; font-weight:600;">${i + 1}</td>
        <td style="font-weight:700; color:#0f172a;">${stg.name}</td>
        <td>${badgeHtml}</td>
        <td style="color:#64748b; font-size:11px;">${stg.date || '-'}</td>
        <td style="font-weight:600; color:#334155;">${stg.pic || '-'}</td>
        <td style="color:#64748b; font-size:11px;">${stg.note && stg.note !== '-' ? stg.note : '-'}</td>
        <td style="text-align:center;">
          <button class="dp-btn-lihat" style="padding:4px 8px; font-size:11px; cursor:pointer;" onclick="openUpdateProgressModal(${i}, 'mechanical')">
            <i class="fa-solid fa-pen-to-square"></i> Ubah
          </button>
        </td>
      `;
      mechBody.appendChild(tr);
    });
  }

  modal.classList.add('active');
}

// Jump to Unit Detail Modal
function goToDetailProduksiFromModal(unitId) {
  closeModal('fullDetailModal');
  const targetId = unitId || activeMonitoringUnitId || 'TRF-001';
  if (typeof openTrafoDetailModal === 'function') {
    openTrafoDetailModal(targetId);
  }
}

// --- PRODUKSI FUNCTIONS ---
function renderProduksiTable(filteredList = null) {
  const tbody = document.getElementById('produksiTableBody');
  if (!tbody) return;

  const data = filteredList || erpProduksiUnits;
  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:30px; color:#94a3b8;">Tidak ada unit produksi yang sesuai filter.</td></tr>`;
    return;
  }

  data.forEach((item, idx) => {
    const badgeClass = item.status === 'Dalam Proses' ? 'erp-badge-orange' : (item.status === 'Selesai' ? 'erp-badge-green' : 'erp-badge-gray');
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align:center; color:#64748b; font-weight:700;">${idx + 1}</td>
      <td style="font-weight:700; color:#334155;">${item.soNumber}</td>
      <td style="font-weight:600;">${item.customer}</td>
      <td style="font-weight:800; color:#2563eb;">${item.unitNo}</td>
      <td style="font-weight:700;">${item.kva}</td>
      <td><span style="background:#f1f5f9; padding:3px 8px; border-radius:5px; font-weight:600; font-size:11px;">${item.stage}</span></td>
      <td>
        <div class="erp-progress-wrapper">
          <div class="erp-progress-track">
            <div class="erp-progress-fill" style="width: ${item.progress}%;"></div>
          </div>
          <span class="erp-progress-pct">${item.progress}%</span>
        </div>
      </td>
      <td style="color:#64748b;">${item.targetDate}</td>
      <td><span class="erp-badge ${badgeClass}">${item.status}</span></td>
      <td style="text-align: center;">
        <button class="btn-erp-detail" onclick="openProduksiDetail('${item.unitNo}')">Detail</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Update Counters
  const statTotal = document.getElementById('statProduksiTotal');
  const statSelesai = document.getElementById('statProduksiSelesai');
  const statProses = document.getElementById('statProduksiProses');
  const statBelum = document.getElementById('statProduksiBelum');

  if (statTotal) statTotal.innerText = erpProduksiUnits.length;
  if (statSelesai) statSelesai.innerText = erpProduksiUnits.filter(u => u.status === 'Selesai').length;
  if (statProses) statProses.innerText = erpProduksiUnits.filter(u => u.status === 'Dalam Proses').length;
  if (statBelum) statBelum.innerText = erpProduksiUnits.filter(u => u.status === 'Belum Mulai').length;
}

function filterProduksiTable() {
  const proyekFilter = document.getElementById('filterProduksiProyek') ? document.getElementById('filterProduksiProyek').value : 'all';
  const tahapFilter = document.getElementById('filterProduksiTahap') ? document.getElementById('filterProduksiTahap').value : 'all';
  const statusFilter = document.getElementById('filterProduksiStatus') ? document.getElementById('filterProduksiStatus').value : 'all';
  const searchInput = (document.getElementById('produksiHeaderSearch') ? document.getElementById('produksiHeaderSearch').value : '').toLowerCase().trim();

  const filtered = erpProduksiUnits.filter(u => {
    const matchPrj = (proyekFilter === 'all') || (u.customer === proyekFilter);
    const matchTahap = (tahapFilter === 'all') || (u.stage === tahapFilter);
    const matchStatus = (statusFilter === 'all') || (u.status === statusFilter);
    const matchSearch = !searchInput || u.unitNo.toLowerCase().includes(searchInput) || u.soNumber.toLowerCase().includes(searchInput) || u.customer.toLowerCase().includes(searchInput);
    return matchPrj && matchTahap && matchStatus && matchSearch;
  });

  renderProduksiTable(filtered);
}

function openProduksiDetail(unitNo) {
  const unit = erpProduksiUnits.find(u => u.unitNo === unitNo);
  if (!unit) return;

  const modal = document.getElementById('modalDetailProduksi');
  const dtlUnit = document.getElementById('dtlProduksiUnit');
  const dtlBody = document.getElementById('modalDetailProduksiBody');

  if (dtlUnit) dtlUnit.innerText = unit.unitNo;
  if (dtlBody) {
    dtlBody.innerHTML = `
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; font-size:12px; display:grid; grid-template-columns:repeat(2, 1fr); gap:12px; margin-bottom:16px;">
        <div><span style="color:#64748b;">Nomor Unit:</span> <strong style="color:#2563eb; font-size:13px;">${unit.unitNo}</strong></div>
        <div><span style="color:#64748b;">No. Sales Order:</span> <strong>${unit.soNumber}</strong></div>
        <div><span style="color:#64748b;">Nama Pelanggan:</span> <strong>${unit.customer}</strong></div>
        <div><span style="color:#64748b;">Kapasitas:</span> <strong>${unit.kva} kVA</strong></div>
        <div><span style="color:#64748b;">Tahap Saat Ini:</span> <strong style="color:#d97706;">${unit.stage}</strong></div>
        <div><span style="color:#64748b;">Status Produksi:</span> <span class="erp-badge erp-badge-orange">${unit.status}</span></div>
        <div><span style="color:#64748b;">Target Selesai:</span> <strong>${unit.targetDate}</strong></div>
        <div><span style="color:#64748b;">Operator Penanggung Jawab:</span> <strong>${unit.operator || 'Budi Santoso'}</strong></div>
      </div>

      <div style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:12px; font-weight:700;">
          <span>Progress Produksi</span>
          <span style="color:#2563eb;">${unit.progress}%</span>
        </div>
        <div class="erp-progress-track" style="height:10px;">
          <div class="erp-progress-fill" style="width:${unit.progress}%;"></div>
        </div>
      </div>

      <div style="border-top:1px solid #e2e8f0; padding-top:14px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:12px; color:#64748b;">Tingkatkan progres unit ini:</span>
        <button class="btn-erp-primary" onclick="updateUnitProgressStep('${unit.unitNo}')">
          <i class="fa-solid fa-arrow-up"></i> Majukan Tahap (+20%)
        </button>
      </div>
    `;
  }

  if (modal) modal.classList.add('active');
}

function updateUnitProgressStep(unitNo) {
  const unit = erpProduksiUnits.find(u => u.unitNo === unitNo);
  if (!unit) return;

  unit.progress = Math.min(100, unit.progress + 20);
  if (unit.progress >= 100) {
    unit.status = 'Selesai';
    unit.stage = 'Selesai FAT';
  } else if (unit.progress >= 70) {
    unit.stage = 'Assembly';
  } else if (unit.progress >= 50) {
    unit.stage = 'HV';
  }

  renderProduksiTable();
  openProduksiDetail(unitNo);
  showToast(`📈 Progress ${unitNo} kini ${unit.progress}%!`);
}

// --- PENGIRIMAN FUNCTIONS ---
function renderPengirimanTable(filteredList = null) {
  const tbody = document.getElementById('pengirimanTableBody');
  if (!tbody) return;

  const data = filteredList || erpShipments;
  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:30px; color:#94a3b8;">Tidak ada data pengiriman yang sesuai filter.</td></tr>`;
    return;
  }

  data.forEach((item, idx) => {
    let badgeClass = 'erp-badge-blue';
    if (item.status === 'Siap Kirim') badgeClass = 'erp-badge-green';
    if (item.status === 'Selesai') badgeClass = 'erp-badge-green';

    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';
    tr.onclick = () => selectShipmentForTracking(idx);
    tr.innerHTML = `
      <td style="text-align:center; color:#64748b; font-weight:700;">${idx + 1}</td>
      <td style="font-weight:700; color:#334155;">${item.soNumber}</td>
      <td style="font-weight:600;">${item.customer}</td>
      <td style="font-weight:800; color:#2563eb;">${item.unitNo}</td>
      <td style="font-weight:700;">${item.kva}</td>
      <td style="color:#64748b;">${item.finishDate}</td>
      <td style="color:#64748b;">${item.shipDate}</td>
      <td><span class="erp-badge ${badgeClass}">${item.status}</span></td>
      <td style="text-align:center;">
        <button class="btn-erp-detail" onclick="event.stopPropagation(); openPengirimanDetail('${item.unitNo}')">Detail</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Counters
  const statKirimSiap = document.getElementById('statKirimSiap');
  const statKirimProses = document.getElementById('statKirimProses');
  const statKirimSelesai = document.getElementById('statKirimSelesai');
  if (statKirimSiap) statKirimSiap.innerText = erpShipments.filter(s => s.status === 'Siap Kirim').length;
  if (statKirimProses) statKirimProses.innerText = erpShipments.filter(s => s.status === 'Dalam Pengiriman').length;
  if (statKirimSelesai) statKirimSelesai.innerText = erpShipments.filter(s => s.status === 'Selesai').length;
}

function filterPengirimanTable() {
  const statusFilter = document.getElementById('filterPengirimanStatus') ? document.getElementById('filterPengirimanStatus').value : 'all';
  const tahunFilter = document.getElementById('filterPengirimanTahun') ? document.getElementById('filterPengirimanTahun').value : 'all';
  const searchInput = (document.getElementById('filterPengirimanSearch') ? document.getElementById('filterPengirimanSearch').value : '') ||
                      (document.getElementById('pengirimanHeaderSearch') ? document.getElementById('pengirimanHeaderSearch').value : '');
  const search = searchInput.toLowerCase().trim();

  const filtered = erpShipments.filter(item => {
    const matchStatus = (statusFilter === 'all') || (item.status === statusFilter);
    const matchTahun = (tahunFilter === 'all') || (item.shipDate && item.shipDate.includes(tahunFilter));
    const matchSearch = !search || item.customer.toLowerCase().includes(search) || item.unitNo.toLowerCase().includes(search) || item.soNumber.toLowerCase().includes(search);
    return matchStatus && matchTahun && matchSearch;
  });

  renderPengirimanTable(filtered);
}

function selectShipmentForTracking(idx) {
  if (!erpShipments[idx]) return;
  activeTrackingShipmentIndex = idx;
  updateTrackingStepperUI();
}

function updateTrackingStepperUI() {
  const item = erpShipments[activeTrackingShipmentIndex];
  if (!item) return;

  const label = document.getElementById('activeTrackingUnitLabel');
  if (label) label.innerText = `Unit: ${item.unitNo} (${item.customer})`;

  const stepDate1 = document.getElementById('stepDate1');
  const stepDate2 = document.getElementById('stepDate2');
  const stepDate3 = document.getElementById('stepDate3');
  const stepDate4 = document.getElementById('stepDate4');

  if (item.steps) {
    if (stepDate1 && item.steps[0]) stepDate1.innerText = item.steps[0].date;
    if (stepDate2 && item.steps[1]) stepDate2.innerText = item.steps[1].date;
    if (stepDate3 && item.steps[2]) stepDate3.innerText = item.steps[2].date;
    if (stepDate4 && item.steps[3]) stepDate4.innerText = item.steps[3].date;
  }

  const stepItems = document.querySelectorAll('#pengirimanStepperContainer .erp-stepper-item');
  const activeStep = item.stepActive || 2;

  stepItems.forEach((el, i) => {
    const stepNum = i + 1;
    el.classList.remove('completed', 'active');
    if (stepNum < activeStep) {
      el.classList.add('completed');
    } else if (stepNum === activeStep) {
      el.classList.add('active');
    }
  });

  const progressLine = document.getElementById('stepperLineProgress');
  if (progressLine) {
    const pct = ((activeStep - 1) / 3) * 100;
    progressLine.style.width = `${pct}%`;
  }
}

function setTrackingActiveStep(stepNum) {
  const item = erpShipments[activeTrackingShipmentIndex];
  if (!item) return;

  item.stepActive = stepNum;
  if (stepNum === 1) item.status = 'Siap Kirim';
  else if (stepNum === 2 || stepNum === 3) item.status = 'Dalam Pengiriman';
  else if (stepNum === 4) item.status = 'Selesai';

  updateTrackingStepperUI();
  renderPengirimanTable();
  showToast(`📍 Status pengiriman ${item.unitNo} diperbarui ke Step ${stepNum}!`);
}

function openPengirimanDetail(unitNo) {
  const ship = erpShipments.find(s => s.unitNo === unitNo);
  if (!ship) return;

  const modal = document.getElementById('modalDetailPengiriman');
  const dtlUnit = document.getElementById('dtlKirimUnit');
  const dtlBody = document.getElementById('modalDetailPengirimanBody');

  if (dtlUnit) dtlUnit.innerText = ship.unitNo;
  if (dtlBody) {
    dtlBody.innerHTML = `
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; font-size:12px; display:grid; grid-template-columns:repeat(2, 1fr); gap:12px; margin-bottom:16px;">
        <div><span style="color:#64748b;">Nomor Unit:</span> <strong style="color:#2563eb; font-size:13px;">${ship.unitNo}</strong></div>
        <div><span style="color:#64748b;">No. Sales Order:</span> <strong>${ship.soNumber}</strong></div>
        <div><span style="color:#64748b;">Pelanggan Penerima:</span> <strong>${ship.customer}</strong></div>
        <div><span style="color:#64748b;">Kapasitas Trafo:</span> <strong>${ship.kva} kVA</strong></div>
        <div><span style="color:#64748b;">Tanggal Selesai:</span> <strong>${ship.finishDate}</strong></div>
        <div><span style="color:#64748b;">Tanggal Kirim:</span> <strong>${ship.shipDate}</strong></div>
        <div><span style="color:#64748b;">Driver & Armada:</span> <strong style="color:#0f172a;">${ship.driver || 'Tim Ekspedisi'}</strong></div>
        <div><span style="color:#64748b;">Status Logistik:</span> <span class="erp-badge erp-badge-blue">${ship.status}</span></div>
        <div style="grid-column: span 2;"><span style="color:#64748b;">Alamat Tujuan:</span> <strong>${ship.dest || 'Area Fabrikasi Trafo'}</strong></div>
      </div>

      <div style="font-size:12px; font-weight:700; margin-bottom:10px; color:#0f172a;">Ubah Status Tracking Cepat:</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn-secondary" onclick="setTrackingActiveStep(1); closeModal('modalDetailPengiriman');">1. Siap Kirim</button>
        <button class="btn-secondary" onclick="setTrackingActiveStep(2); closeModal('modalDetailPengiriman');">2. Dalam Pengiriman</button>
        <button class="btn-secondary" onclick="setTrackingActiveStep(3); closeModal('modalDetailPengiriman');">3. Tiba di Lokasi</button>
        <button class="btn-primary" onclick="setTrackingActiveStep(4); closeModal('modalDetailPengiriman');">4. Selesai Terkirim</button>
      </div>
    `;
  }

  if (modal) modal.classList.add('active');
}

// --- MASTER DATA FUNCTIONS ---
const erpMasterDataStore = {
  pelanggan: [
    { code: 'CUST-01', name: 'PT Indobara Energi Utama', sector: 'Mining & Power Generation', city: 'Samarinda', contact: 'Ir. Hendra (0541-7412345)', orders: '8 Unit' },
    { code: 'CUST-02', name: 'PT Cikarang Listrindo Tbk', sector: 'Industrial Estate IPP', city: 'Bekasi', contact: 'Ibu Ratna (021-8934567)', orders: '4 Unit' },
    { code: 'CUST-03', name: 'PT Krakatau Posco', sector: 'Steel Industry', city: 'Cilegon', contact: 'Bpk. Tri Wahyudi (0254-371290)', orders: '2 Unit' },
    { code: 'CUST-04', name: 'PT Semen Indonesia Group', sector: 'Industrial Manufacturing', city: 'Gresik', contact: 'Ir. Bambang (031-3981732)', orders: '5 Unit' },
    { code: 'CUST-05', name: 'PT Semen Indonesia', sector: 'Industrial Manufacturing', city: 'Gresik', contact: 'Ir. Bambang (031-3981732)', orders: '2 Unit' }
  ],
  trafo: [
    { model: 'TRF-DIS-250', type: 'Trafo Distribusi', cap: '250 kVA', volt: '20 kV / 400 V', cooling: 'ONAN (Minyak Mineral)', standard: 'SPLN D3.002-1' },
    { model: 'TRF-DIS-500', type: 'Trafo Distribusi', cap: '500 kVA', volt: '20 kV / 400 V', cooling: 'ONAN (Hermetically Sealed)', standard: 'IEC 60076' },
    { model: 'TRF-DIS-1000', type: 'Trafo Distribusi', cap: '1000 kVA', volt: '20 kV / 400 V', cooling: 'ONAN Tier-2 Low Loss', standard: 'SPLN D3.002-1' },
    { model: 'TRF-PWR-2500', type: 'Trafo Tenaga / Daya', cap: '2500 kVA', volt: '20 kV / 6.6 kV', cooling: 'ONAF with Radiator Fans', standard: 'IEC 60076' },
    { model: 'TRF-PWR-20MVA', type: 'Power Transformer', cap: '20 MVA', volt: '150 kV / 20 kV', cooling: 'ONAF / OFAF Substation', standard: 'IEEE C57.12' }
  ],
  proses: [
    { step: 1, name: 'Tank Making', dept: 'Fabrikasi', desc: 'Pemotongan, pembentukan plat, pengelasan & uji kebocoran tangki trafo', cycle: '3 Hari' },
    { step: 2, name: 'Core Making', dept: 'Core Stacking', desc: 'Pemotongan & penyusunan plat silikon baja CRGO dengan presisi tinggi', cycle: '2 Hari' },
    { step: 3, name: 'Coil Making (LV & HV)', dept: 'Winding', desc: 'Penggulungan kawat tembaga enamel lapis isolasi paper/nomex', cycle: '4 Hari' },
    { step: 4, name: 'Assembly', dept: 'Perakitan', desc: 'Pemasangan kumparan ke inti besi & insulasi fasa', cycle: '2 Hari' },
    { step: 5, name: 'Connection', dept: 'Wiring & Tap', desc: 'Penyambungan tap changer, terminal lead, dan bushing', cycle: '1 Hari' },
    { step: 6, name: 'Final Assembly', dept: 'Oven & Tanking', desc: 'Pengeringan ruang vakum dan pemasangan trafo ke dalam tangki', cycle: '2 Hari' },
    { step: 7, name: 'Internal Test', dept: 'Testing Lab', desc: 'Pengujian rasio tegangan, polaritas, dan tahanan isolasi Megger', cycle: '1 Hari' },
    { step: 8, name: 'Finishing', dept: 'Painting', desc: 'Sandblasting, pelapisan primer epoxy, dan pengecatan polyurethane', cycle: '2 Hari' },
    { step: 9, name: 'FAT (Factory Acceptance Test)', dept: 'Quality Control', desc: 'Pengujian saksi langsung bersama pihak pelanggan/PLN', cycle: '1 Hari' },
    { step: 10, name: 'Packaging & Delivery', dept: 'Logistik', desc: 'Pengisian oli trafo, sealing, pemasangan proteksi pengiriman', cycle: '1 Hari' }
  ],
  material: [
    { code: 'MAT-CU-01', name: 'Kawat Tembaga Enamel Kelas H', spec: '99.9% Cu ETP, Suhu 180°C', stock: '4,850 kg', uom: 'Kilogram', status: 'Aman' },
    { code: 'MAT-CRGO-02', name: 'Silicon Steel CRGO M4/0.27', spec: 'Grain-oriented low core loss', stock: '12,400 kg', uom: 'Kilogram', status: 'Aman' },
    { code: 'MAT-OIL-03', name: 'Minyak Trafo Nytro Taurus', spec: 'IEC 60296 Uninhibited, BDV > 70kV', stock: '8,500 Liter', uom: 'Liter', status: 'Aman' },
    { code: 'MAT-BSH-04', name: 'Bushing HV Porselen 24 kV', spec: 'DIN 42531 Standard outdoor', stock: '64 Pcs', uom: 'Pcs', status: 'Cukup' },
    { code: 'MAT-BSH-05', name: 'Bushing LV 1 kV / 1000A', spec: 'DIN 42530 Standard copper stud', stock: '96 Pcs', uom: 'Pcs', status: 'Aman' },
    { code: 'MAT-RAD-06', name: 'Radiator Fin Panel 1200x520', spec: 'Ketebalan 1.2mm Cold Rolled Steel', stock: '180 Pcs', uom: 'Pcs', status: 'Aman' }
  ],
  pic: [
    { id: 'EMP-101', name: 'I Wayan Eva Verdiana', role: 'Supervisor Produksi & Assembly', dept: 'Produksi', status: 'Aktif' },
    { id: 'EMP-102', name: 'Shevira Indraswari', role: 'Quality Control & FAT Engineer', dept: 'QC Lab', status: 'Aktif' },
    { id: 'EMP-103', name: 'Willi Syukran', role: 'Electrical Design & Core Specialist', dept: 'Engineering', status: 'Aktif' },
    { id: 'EMP-104', name: 'Cassa Vita Sari', role: 'Planning & Material Controller', dept: 'PPIC', status: 'Aktif' },
    { id: 'EMP-105', name: 'Budi Santoso', role: 'Lead Technician HV Winding', dept: 'Workshop', status: 'Aktif' },
    { id: 'ADM-001', name: 'Administrator', role: 'Super Administrator ERP', dept: 'IT & System', status: 'Online' }
  ]
};

function openMasterModal(type) {
  if (type === 'pengaturan') {
    switchView('pengaturan');
    return;
  }

  const modal = document.getElementById('modalMasterData');
  const title = document.getElementById('masterModalTitle');
  const body = document.getElementById('masterModalBody');
  if (!modal || !title || !body) return;

  const activeMaster = typeof window.SymtraSync !== 'undefined' ? window.SymtraSync.getAllMasterData() : erpMasterDataStore;

  const titles = {
    pelanggan: '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;"><span><i class="fa-solid fa-users" style="color:#2563eb;"></i> Data Pelanggan / Perusahaan</span> <a href="admin.html" target="_blank" class="btn-primary" style="font-size:11px;padding:4px 10px;text-decoration:none;"><i class="fa-solid fa-pen-to-square"></i> Kelola di Portal Admin</a></div>',
    trafo: '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;"><span><i class="fa-solid fa-bolt-lightning" style="color:#2563eb;"></i> Data Trafo & Varian</span> <a href="admin.html" target="_blank" class="btn-primary" style="font-size:11px;padding:4px 10px;text-decoration:none;"><i class="fa-solid fa-pen-to-square"></i> Kelola di Portal Admin</a></div>',
    proses: '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;"><span><i class="fa-solid fa-gear" style="color:#2563eb;"></i> Data Tahapan Proses Produksi</span> <a href="admin.html" target="_blank" class="btn-primary" style="font-size:11px;padding:4px 10px;text-decoration:none;"><i class="fa-solid fa-pen-to-square"></i> Kelola di Portal Admin</a></div>',
    material: '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;"><span><i class="fa-solid fa-cubes-stacked" style="color:#2563eb;"></i> Data Material Utama & Pendukung</span> <a href="admin.html" target="_blank" class="btn-primary" style="font-size:11px;padding:4px 10px;text-decoration:none;"><i class="fa-solid fa-pen-to-square"></i> Kelola di Portal Admin</a></div>',
    pic: '<div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:12px;"><span><i class="fa-solid fa-user-tie" style="color:#2563eb;"></i> Data PIC & Pengguna Sistem</span> <a href="admin.html" target="_blank" class="btn-primary" style="font-size:11px;padding:4px 10px;text-decoration:none;"><i class="fa-solid fa-pen-to-square"></i> Kelola di Portal Admin</a></div>'
  };

  title.innerHTML = titles[type] || 'Data Master';

  if (type === 'pelanggan') {
    const list = activeMaster.pelanggan || erpMasterDataStore.pelanggan;
    body.innerHTML = `
      <table class="erp-master-modal-table">
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama Customer</th>
            <th>Sektor</th>
            <th>Kota</th>
            <th>Kontak Person</th>
            <th>Order Aktif</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(p => `
            <tr>
              <td><strong style="color:#2563eb;">${p.code}</strong></td>
              <td><strong>${p.name}</strong></td>
              <td>${p.sector}</td>
              <td>${p.city}</td>
              <td>${p.contact}</td>
              <td><span class="erp-badge erp-badge-blue">${p.orders}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'trafo') {
    const list = activeMaster.trafo || erpMasterDataStore.trafo;
    body.innerHTML = `
      <table class="erp-master-modal-table">
        <thead>
          <tr>
            <th>Model Code</th>
            <th>Tipe Trafo</th>
            <th>Kapasitas</th>
            <th>Tegangan</th>
            <th>Pendingin</th>
            <th>Standar</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(t => `
            <tr>
              <td><strong style="color:#2563eb;">${t.model}</strong></td>
              <td><strong>${t.type}</strong></td>
              <td><span class="erp-badge erp-badge-orange">${t.cap}</span></td>
              <td>${t.volt}</td>
              <td>${t.cooling}</td>
              <td>${t.standard}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'proses') {
    const list = activeMaster.proses || erpMasterDataStore.proses;
    body.innerHTML = `
      <table class="erp-master-modal-table">
        <thead>
          <tr>
            <th>Tahap</th>
            <th>Nama Proses</th>
            <th>Departemen</th>
            <th>Keterangan Aktivitas</th>
            <th>Standar Waktu</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(p => `
            <tr>
              <td style="text-align:center;"><strong style="background:#2563eb; color:#ffffff; padding:2px 8px; border-radius:50%; font-size:11px;">${p.step}</strong></td>
              <td><strong>${p.name}</strong></td>
              <td>${p.dept}</td>
              <td style="color:#64748b;">${p.desc}</td>
              <td><span class="erp-badge erp-badge-gray">${p.cycle}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'material') {
    const list = activeMaster.material || erpMasterDataStore.material;
    body.innerHTML = `
      <table class="erp-master-modal-table">
        <thead>
          <tr>
            <th>Kode Material</th>
            <th>Nama Bahan Baku</th>
            <th>Spesifikasi</th>
            <th>Stok Gudang</th>
            <th>Satuan</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(m => `
            <tr>
              <td><strong style="color:#2563eb;">${m.code}</strong></td>
              <td><strong>${m.name}</strong></td>
              <td>${m.spec}</td>
              <td><strong>${m.stock}</strong></td>
              <td>${m.uom}</td>
              <td><span class="erp-badge erp-badge-green">${m.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (type === 'pic') {
    const list = activeMaster.pic || erpMasterDataStore.pic;
    body.innerHTML = `
      <table class="erp-master-modal-table">
        <thead>
          <tr>
            <th>ID User</th>
            <th>Nama Lengkap</th>
            <th>Jabatan / Role</th>
            <th>Departemen</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(u => `
            <tr>
              <td><strong style="color:#2563eb;">${u.id}</strong></td>
              <td><strong>${u.name}</strong></td>
              <td>${u.role}</td>
              <td>${u.dept}</td>
              <td><span class="erp-badge erp-badge-green">${u.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  modal.classList.add('active');
}

function filterMasterDataCards() {
  const input = document.getElementById('masterDataSearch');
  if (!input) return;
  const q = input.value.toLowerCase().trim();
  const cards = document.querySelectorAll('#masterDataGrid .erp-master-card');

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
  });
}

// Auto-initialize ERP tables on DOM load
document.addEventListener('DOMContentLoaded', () => {
  // Session authentication check: MUST log in with username & password first!
  const authUser = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || 'null');
  const loginScreen = document.getElementById('loginScreen');

  if (authUser) {
    if (loginScreen) loginScreen.classList.add('hidden');
    const navName = document.querySelector('.user-nav-name');
    const navRole = document.querySelector('.user-nav-role');
    if (navName) {
      navName.innerHTML = `${authUser.name} <i class="fa-solid fa-chevron-down" style="font-size: 10px; color: #64748b;"></i>`;
    }
    if (navRole) navRole.innerText = authUser.role;

    const navAvatar = document.getElementById('navUserAvatar');
    const navAvatarIcon = document.getElementById('navUserAvatarIcon');
    if (navAvatar && authUser.avatar) {
      navAvatar.src = authUser.avatar;
      navAvatar.style.display = 'block';
      if (navAvatarIcon) navAvatarIcon.style.display = 'none';
    } else if (navAvatar) {
      navAvatar.src = 'assets/dashboard_user_avatar.jpg';
      navAvatar.style.display = 'block';
      if (navAvatarIcon) navAvatarIcon.style.display = 'none';
    }
  } else {
    // Show login screen overlay by default
    if (loginScreen) loginScreen.classList.remove('hidden');
    const u = document.getElementById('loginUsername');
    const p = document.getElementById('loginPassword');
    if (u) u.value = '';
    if (p) p.value = '';
  }

  // Apply Role-Based Visibility (Master Data & Portal Admin only for Super Admin)
  updateRoleBasedUIVisibility(authUser);

  renderProyekTable();
  renderProduksiTable();
  renderDetailProduksiView();
  renderPengirimanTable();
  updateTrackingStepperUI();
  renderDocumentsTable();

  // Restore previously active tab on page refresh
  let savedTab = null;
  try {
    savedTab = sessionStorage.getItem('SYMTRAFLOW_ACTIVE_TAB');
  } catch(e) {}

  if (savedTab && ['dashboard', 'proyek', 'pengiriman', 'master-data', 'monitoring', 'single-flow', 'material', 'monitoring-material', 'produksi', 'detail', 'multi-project', 'jadwal', 'project-pt', 'riwayat', 'document-control', 'laporan', 'pengaturan'].includes(savedTab)) {
    switchMainTab(savedTab);
  } else {
    if (typeof initFatCalendar === 'function') {
      initFatCalendar();
    }
  }
});

/* ==========================================================================
   DOCUMENT CONTROL MODULE LOGIC & DATA
   ========================================================================== */

let erpDocuments = [
  {
    id: 'DOC-2026-001',
    format: 'DWG',
    title: 'General Arrangement (GA) Drawing Trafo 500 kVA Step-Down',
    desc: 'Gambar teknis dimensi luar, posisi bushing HV/LV, conservator tank, dan lubang pondasi.',
    soNumber: '25-0810',
    customer: 'PT Indobara Energi Utama',
    category: 'Gambar Teknik',
    categoryKey: 'drawing',
    revision: 'Rev 2',
    author: 'Eng. Dimas Prasetya',
    size: '12.4 MB',
    date: '28 Sep 2026',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  },
  {
    id: 'DOC-2026-002',
    format: 'PDF',
    title: 'Factory Acceptance Test (FAT) Routine Test Certificate',
    desc: 'Sertifikat pengujian komprehensif: rasio tegangan, rugi-rugi tembaga/besi, dan polaritas kumparan.',
    soNumber: '25-0810',
    customer: 'PT Indobara Energi Utama',
    category: 'FAT & Uji Lab',
    categoryKey: 'fat',
    revision: 'Rev 0',
    author: 'QC Lead - Hendra Kurniawan',
    size: '4.8 MB',
    date: '30 Sep 2026',
    status: 'Verified',
    statusClass: 'erp-badge-blue'
  },
  {
    id: 'DOC-2026-003',
    format: 'DWG',
    title: 'Core & Coil Assembly Detail Drawing 1000 kVA',
    desc: 'Skema penumpukan laminasi silikon CRGO dan isolasi winding kertas Kraft densitas tinggi.',
    soNumber: 'SO-2026-001',
    customer: 'PT Cikarang Listrindo',
    category: 'Gambar Teknik',
    categoryKey: 'drawing',
    revision: 'Rev 1',
    author: 'Eng. Rian Sugianto',
    size: '18.1 MB',
    date: '25 Sep 2026',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  },
  {
    id: 'DOC-2026-004',
    format: 'XLS',
    title: 'Dielectric Breakdown Voltage (BDV) Oil Test Report',
    desc: 'Hasil uji tegangan tembus minyak Shell DialaS 60 kV/2.5mm dan analisa kadar kelembaban (Karl Fischer).',
    soNumber: 'SO-2026-001',
    customer: 'PT Cikarang Listrindo',
    category: 'FAT & Uji Lab',
    categoryKey: 'fat',
    revision: 'Rev 0',
    author: 'Lab Analyst - Maya Safitri',
    size: '1.2 MB',
    date: '29 Sep 2026',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  },
  {
    id: 'DOC-2026-005',
    format: 'PDF',
    title: 'Marshalling Box Wiring & Alarm Schematic 1500 kVA',
    desc: 'Diagram pengkabelan sensor suhu winding (WTI), oil temperature (OTI), dan relay Buchholz.',
    soNumber: 'SO-2026-002',
    customer: 'PT Semen Indonesia Group',
    category: 'Gambar Teknik',
    categoryKey: 'drawing',
    revision: 'Rev 0',
    author: 'Elec. Eng - Fajar Hidayat',
    size: '6.5 MB',
    date: '27 Sep 2026',
    status: 'Under Review',
    statusClass: 'erp-badge-orange'
  },
  {
    id: 'DOC-2026-006',
    format: 'DOC',
    title: 'Manual Pengoperasian, Pemeliharaan & Katalog Suku Cadang Trafo',
    desc: 'Petunjuk teknis O&M operasional berkala, jadwal filtrasi minyak trafo, dan penggantian silikagel.',
    soNumber: 'UMUM / STANDARD',
    customer: 'Symphos Electric Technical',
    category: 'Manual Book',
    categoryKey: 'manual',
    revision: 'Rev 3',
    author: 'QA Dept Symphos',
    size: '8.9 MB',
    date: '15 Sep 2026',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  },
  {
    id: 'DOC-2026-007',
    format: 'PDF',
    title: 'Berita Acara Serah Terima (BAST) & Surat Jalan Ekspedisi',
    desc: 'Dokumen legal serah terima pengiriman trafo 250 kVA ke site PT Indofood CBP Sukses Makmur.',
    soNumber: '25-0566',
    customer: 'PT Indofood CBP',
    category: 'Kontrak & BAST',
    categoryKey: 'legal',
    revision: 'Rev 0',
    author: 'Logistics - Budi Santoso',
    size: '2.4 MB',
    date: '22 Sep 2026',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  },
  {
    id: 'DOC-2026-008',
    format: 'PDF',
    title: 'Temperature Rise & Impulse Withstand Test Certificate',
    desc: 'Laporan pengujian kenaikan suhu kontinu dan uji impuls petir 125 kV BIL standar IEC 60076.',
    soNumber: '25-0565',
    customer: 'PT PLN UID Jawa Barat',
    category: 'FAT & Uji Lab',
    categoryKey: 'fat',
    revision: 'Rev 1',
    author: 'Chief Testing - Ir. Suryanto',
    size: '5.2 MB',
    date: '24 Sep 2026',
    status: 'Under Review',
    statusClass: 'erp-badge-orange'
  }
];

let activeDocFilterCategory = 'all';

function renderDocumentsTable(filteredList = null) {
  const tbody = document.getElementById('documentControlTableBody');
  if (!tbody) return;

  const data = filteredList || erpDocuments;
  tbody.innerHTML = '';

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:35px; color:#94a3b8;">Tidak ada berkas dokumen yang sesuai dengan pencarian.</td></tr>`;
    return;
  }

  data.forEach(doc => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #f1f5f9';

    const fmtLower = doc.format.toLowerCase();
    const badgeFmt = `<span class="doc-file-tag ${fmtLower}"><i class="fa-solid fa-file"></i> ${doc.format}</span>`;
    
    tr.innerHTML = `
      <td style="padding: 14px 16px;">${badgeFmt}</td>
      <td style="padding: 14px 16px;">
        <div style="font-weight: 700; color: #0f172a; font-size: 13px; margin-bottom: 2px;">${doc.title}</div>
        <div style="font-size: 11px; color: #64748b; max-width: 420px; line-height: 1.4;">${doc.desc}</div>
      </td>
      <td style="padding: 14px 16px;">
        <strong style="color: #2563eb;">${doc.soNumber}</strong>
        <div style="font-size: 10px; color: #94a3b8;">${doc.customer}</div>
      </td>
      <td style="padding: 14px 16px; font-size: 12px; color: #475569;">
        ${doc.category}
      </td>
      <td style="padding: 14px 16px; text-align: center;">
        <span style="background: #f1f5f9; color: #334155; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 4px;">${doc.revision}</span>
      </td>
      <td style="padding: 14px 16px; font-size: 11px; color: #64748b;">
        <div>${doc.date}</div>
        <div style="font-size: 10px; color: #94a3b8;">${doc.size} · ${doc.author}</div>
      </td>
      <td style="padding: 14px 16px; text-align: center;">
        <span class="erp-badge ${doc.statusClass}">${doc.status}</span>
      </td>
      <td style="padding: 14px 16px; text-align: center;">
        <div style="display: flex; gap: 6px; justify-content: center;">
          <button class="btn-action-icon" title="Pratinjau Dokumen" onclick="openPreviewDocModal('${doc.id}')" style="background:#eff6ff; color:#2563eb; width:28px; height:28px; border-radius:6px; border:none; cursor:pointer;">
            <i class="fa-regular fa-eye"></i>
          </button>
          <button class="btn-action-icon" title="Unduh Berkas" onclick="simulateDocDownload('${doc.id}')" style="background:#f5f3ff; color:#7c3aed; width:28px; height:28px; border-radius:6px; border:none; cursor:pointer;">
            <i class="fa-solid fa-download"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Update KPI counters
  updateDocKpiStats();
}

function updateDocKpiStats() {
  const totalEl = document.getElementById('docKpiTotal');
  const cadEl = document.getElementById('docKpiCAD');
  const fatEl = document.getElementById('docKpiFAT');
  const reviewEl = document.getElementById('docKpiReview');

  if (totalEl) totalEl.innerText = erpDocuments.length;
  if (cadEl) cadEl.innerText = erpDocuments.filter(d => d.categoryKey === 'drawing').length;
  if (fatEl) fatEl.innerText = erpDocuments.filter(d => d.categoryKey === 'fat').length;
  if (reviewEl) reviewEl.innerText = erpDocuments.filter(d => d.status === 'Under Review').length;
}

function filterDocsCategory(catKey, btnEl) {
  activeDocFilterCategory = catKey;
  document.querySelectorAll('.doc-filter-pills .doc-pill-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const q = (document.getElementById('docSearchInput')?.value || '').toLowerCase().trim();
  applyDocFilters(catKey, q);
}

function filterDocsTable() {
  const q = (document.getElementById('docSearchInput')?.value || '').toLowerCase().trim();
  applyDocFilters(activeDocFilterCategory, q);
}

function applyDocFilters(catKey, q) {
  let filtered = erpDocuments;
  if (catKey !== 'all') {
    filtered = filtered.filter(d => d.categoryKey === catKey);
  }
  if (q) {
    filtered = filtered.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.desc.toLowerCase().includes(q) ||
      d.soNumber.toLowerCase().includes(q) ||
      d.format.toLowerCase().includes(q) ||
      d.author.toLowerCase().includes(q)
    );
  }
  renderDocumentsTable(filtered);
}

function openUploadDocModal() {
  const modal = document.getElementById('uploadDocModal');
  if (modal) modal.classList.add('active');
}

function handleDocFileSelection(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const lbl = document.getElementById('docFileLabelText');
    if (lbl) {
      lbl.innerText = `📄 ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
      lbl.style.color = '#7c3aed';
    }
  }
}

function handleDocUpload(e) {
  e.preventDefault();
  const title = document.getElementById('docUploadTitle').value.trim();
  const soNumber = document.getElementById('docUploadSO').value;
  const category = document.getElementById('docUploadCategory').value;
  const format = document.getElementById('docUploadFormat').value;
  const revision = document.getElementById('docUploadRev').value.trim() || 'Rev 0';
  const notes = document.getElementById('docUploadNotes').value.trim();

  const catKeyMap = {
    'Gambar Teknik': 'drawing',
    'FAT & Uji Lab': 'fat',
    'Manual Book': 'manual',
    'Kontrak & BAST': 'legal'
  };

  const newDoc = {
    id: `DOC-2026-${String(erpDocuments.length + 1).padStart(3, '0')}`,
    format: format,
    title: title,
    desc: notes || `Dokumen resmi proyek untuk ${soNumber} kategori ${category}.`,
    soNumber: soNumber,
    customer: 'PT Indobara Energi Utama',
    category: category,
    categoryKey: catKeyMap[category] || 'drawing',
    revision: revision,
    author: 'Administrator Produksi',
    size: '3.6 MB',
    date: 'Hari ini',
    status: 'Approved',
    statusClass: 'erp-badge-green'
  };

  erpDocuments.unshift(newDoc);
  renderDocumentsTable();
  closeModal('uploadDocModal');
  showToast(`✅ Dokumen "${title}" berhasil diunggah ke Document Control!`);
  e.target.reset();
}

let activePreviewDoc = null;

function openPreviewDocModal(docId) {
  const doc = erpDocuments.find(d => d.id === docId);
  if (!doc) return;
  activePreviewDoc = doc;

  const modal = document.getElementById('previewDocModal');
  const titleEl = document.getElementById('previewDocModalTitle');
  const body = document.getElementById('previewDocModalBody');
  if (!modal || !body) return;

  if (titleEl) {
    titleEl.innerHTML = `<i class="fa-solid fa-file-contract" style="color: #7c3aed;"></i> Pratinjau: ${doc.title}`;
  }

  body.innerHTML = `
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <div>
        <div style="font-size:11px; color:#64748b; text-transform:uppercase; font-weight:700;">PROYEK & PELANGGAN</div>
        <div style="font-size:15px; font-weight:800; color:#0f172a;">${doc.soNumber} · ${doc.customer}</div>
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <span class="doc-file-tag ${doc.format.toLowerCase()}">${doc.format}</span>
        <span style="background:#f1f5f9; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; color:#334155;">${doc.revision}</span>
        <span class="erp-badge ${doc.statusClass}">${doc.status}</span>
      </div>
    </div>

    <!-- Simulated Document Sheet Preview -->
    <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; padding:24px; box-shadow:0 4px 14px rgba(0,0,0,0.06); min-height:300px; position:relative;">
      <!-- Watermark / Stamp -->
      <div style="position:absolute; top:20px; right:20px; border:3px solid #10b981; border-radius:8px; padding:6px 14px; color:#10b981; font-weight:900; font-size:13px; transform:rotate(-8deg); letter-spacing:1px; text-transform:uppercase;">
        ✓ VERIFIED & APPROVED<br><span style="font-size:9px; font-weight:600;">SYMPHOS QUALITY CONTROL</span>
      </div>

      <div style="display:flex; align-items:center; gap:10px; border-bottom:2px solid #0f172a; padding-bottom:14px; margin-bottom:18px;">
        <div style="width:34px; height:34px; background:#f97316; border-radius:8px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:16px;">
          <i class="fa-solid fa-bolt"></i>
        </div>
        <div>
          <div style="font-weight:800; font-size:14px; color:#0f172a; line-height:1.2;">PT SYMPHOS ELECTRIC INDONESIA</div>
          <div style="font-size:10px; color:#64748b; letter-spacing:0.5px;">POWER & DISTRIBUTION TRANSFORMER MANUFACTURER</div>
        </div>
      </div>

      <h3 style="font-size:16px; font-weight:800; color:#0f172a; margin-bottom:6px;">${doc.title}</h3>
      <p style="font-size:12px; color:#475569; line-height:1.5; margin-bottom:16px;">${doc.desc}</p>

      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-bottom:16px; font-size:11px; display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
        <div>• Nomor Dokumen: <b>${doc.id}</b></div>
        <div>• Nomor SO / Kontrak: <b>${doc.soNumber}</b></div>
        <div>• Departemen: <b>${doc.category}</b></div>
        <div>• Revisi: <b>${doc.revision}</b></div>
        <div>• Tanggal Terbit: <b>${doc.date}</b></div>
        <div>• Disetujui Oleh: <b>${doc.author}</b></div>
      </div>

      <div style="border-top:1px dashed #cbd5e1; padding-top:14px; display:flex; justify-content:space-between; align-items:flex-end;">
        <div style="font-size:10px; color:#94a3b8;">
          Digital Signature Hash: <code>${Math.random().toString(36).substring(2, 15).toUpperCase()}</code><br>
          ISO 9001:2015 Quality Management System Compliant
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px; color:#64748b;">Chief Engineering Approval</div>
          <div style="font-weight:800; font-size:12px; color:#0f172a; margin-top:2px;">Ir. Bambang Triwahyudi</div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function simulateDocDownload(docId = null) {
  const doc = docId ? erpDocuments.find(d => d.id === docId) : activePreviewDoc;
  const filename = doc ? `${doc.title}.${doc.format.toLowerCase()}` : 'Dokumen_Proyek.pdf';
  showToast(`📥 Mengunduh "${filename}" (${doc ? doc.size : 'File'})...`);
}

function printDocPreview() {
  window.print();
}

function exportDocumentsList() {
  const csvRows = [
    ['ID', 'Format', 'Judul Dokumen', 'No SO', 'Kategori', 'Revisi', 'Ukuran', 'Tanggal', 'Status']
  ];
  erpDocuments.forEach(d => {
    csvRows.push([`"${d.id}"`, `"${d.format}"`, `"${d.title}"`, `"${d.soNumber}"`, `"${d.category}"`, `"${d.revision}"`, `"${d.size}"`, `"${d.date}"`, `"${d.status}"`]);
  });
  const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', 'Rekap_Document_Control_Symphos_Electric.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('📊 Berhasil mengekspor daftar Document Control ke CSV!');
}

/* ==========================================================================
   DOCUMENT CONTROL: PURCHASE ORDER (PO) REKAPITULASI ENGINE (PR/MK.02 REV.03)
   ========================================================================== */

// Standard 10 Document Types based on PT Symphos Electric SOP PR/MK.02 Rev.03
const PO_STANDARD_DOC_TYPES = [
  { key: 'po', label: 'Purchase Order', name: 'Purchase Order (PO Asli)', desc: 'Dokumen Purchase Order resmi dari customer', mandatory: true, icon: 'fa-file-invoice-dollar' },
  { key: 'fis', label: 'Form Isian Sales', name: 'Form Isian Sales (FIS)', desc: 'Form verifikasi teknis & komersial internal sales', mandatory: true, icon: 'fa-clipboard-list' },
  { key: 'so', label: 'Sales Order', name: 'Sales Order (SO ERP)', desc: 'Dokumen Sales Order resmi dari sistem ERP pabrik', mandatory: true, icon: 'fa-file-invoice' },
  { key: 'npwp', label: 'NPWP', name: 'NPWP / Legalitas Pelanggan', desc: 'Dokumen NPWP & identitas legal pelanggan', mandatory: false, icon: 'fa-id-card' },
  { key: 'kontrak', label: 'Kontrak', name: 'Kontrak / SPK', desc: 'Surat Perjanjian Kerja Sama / Kontrak Payung', mandatory: false, icon: 'fa-handshake' },
  { key: 'drawing', label: 'Approval Drawing', name: 'Approval Drawing', desc: 'Gambar teknik (GA & wiring diagram) disetujui', mandatory: true, icon: 'fa-compass-drafting' },
  { key: 'schedule', label: 'Time Schedule', name: 'Time Schedule', desc: 'Jadwal linimasa proses manufaktur trafo', mandatory: true, icon: 'fa-calendar-days' },
  { key: 'doi', label: 'DOI', name: 'DOI (ITP Plan)', desc: 'Declaration of Inspection (DOI / ITP) rencana uji', mandatory: false, icon: 'fa-file-shield' },
  { key: 'fat', label: 'FAT Report', name: 'FAT Report', desc: 'Laporan resmi pengujian Factory Acceptance Test saksi', mandatory: true, icon: 'fa-certificate' },
  { key: 'surat_jalan', label: 'Surat Jalan', name: 'Surat Jalan / BAST', desc: 'Surat Jalan Ekspedisi (DO) / BAST serah terima unit', mandatory: true, icon: 'fa-truck-fast' }
];

const STORAGE_PO_RECAP_KEY = 'SYMTRAFLOW_PO_RECAP_V1';

// Initial realistic pre-seeded data compliant with PT Symphos Electric
const DEFAULT_PO_RECAP_DATA = [
  {
    id: 'PO-REC-2026-001',
    poNumber: 'PO-PLN-UID-JBR-2026-088',
    poDate: '2026-09-15',
    customer: 'PT PLN (Persero) UID Jawa Barat',
    soNumber: '25-0565',
    projectTitle: 'Pengadaan 4 Unit Trafo Distribusi 1000 kVA 20kV/400V Substation Cirebon',
    notes: 'Pengadaan trafo hermetically sealed standar SPLN D3.002-1:2014 dengan aksesoris bushing HV outdoor.',
    status: 'Complete',
    createdBy: 'Hendra Pratama (Sales)',
    createdAt: '2026-09-15T08:30:00Z',
    updatedBy: 'Bambang Triwahyudi (QC)',
    updatedAt: '2026-09-24T15:20:00Z',
    documents: [
      { id: 'PODOC-001-01', type: 'Purchase Order', title: 'PO_Resmi_PLN_UID_JBR_088.pdf', format: 'PDF', size: '2.4 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama (Sales)', uploadedAt: '2026-09-15T09:10:00Z', notes: 'Dokumen PO asli ditandatangani Manager Perencanaan PLN UID Jabar.' },
      { id: 'PODOC-001-02', type: 'Form Isian Sales', title: 'FIS_25-0565_Trafo_1000kVA.pdf', format: 'PDF', size: '1.1 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama (Sales)', uploadedAt: '2026-09-16T10:00:00Z', notes: 'Form isian data teknis lengkap.' },
      { id: 'PODOC-001-03', type: 'Sales Order', title: 'SO_Resmi_25-0565_Produksi.pdf', format: 'PDF', size: '1.3 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Admin SO - Hendra', uploadedAt: '2026-09-16T14:30:00Z', notes: 'Penerbitan nomor SO resmi ke lini fabrikasi.' },
      { id: 'PODOC-001-04', type: 'NPWP', title: 'NPWP_Badan_PT_PLN_Persero.pdf', format: 'PDF', size: '850 KB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-09-16T15:00:00Z', notes: 'NPWP dan SPPKP pelanggan PLN.' },
      { id: 'PODOC-001-05', type: 'Approval Drawing', title: 'Approval_Drawing_GA_Wiring_1000kVA_Rev1.dwg', format: 'DWG', size: '8.4 MB', revision: 'Rev 1', status: 'Verified', uploadedBy: 'Willi Syukran (Design)', uploadedAt: '2026-09-18T16:00:00Z', notes: 'General Arrangement Drawing & Terminal Box disetujui PLN.' },
      { id: 'PODOC-001-06', type: 'Time Schedule', title: 'Time_Schedule_Produksi_25-0565.xlsx', format: 'XLS', size: '1.8 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'PPIC - Cassa Vita', uploadedAt: '2026-09-19T09:30:00Z', notes: 'Master schedule 11 tahapan proses manufaktur.' },
      { id: 'PODOC-001-07', type: 'DOI', title: 'Declaration_of_Inspection_ITP_25-0565.pdf', format: 'PDF', size: '2.1 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Shevira (QC Lab)', uploadedAt: '2026-09-20T11:00:00Z', notes: 'Inspection & Test Plan pengujian saksi.' },
      { id: 'PODOC-001-08', type: 'FAT Report', title: 'FAT_Official_Test_Report_1000kVA_PLN.pdf', format: 'PDF', size: '5.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Shevira (QC Lab)', uploadedAt: '2026-09-24T14:00:00Z', notes: 'Laporan uji rugi beban, Megger, dan withstand voltage.' },
      { id: 'PODOC-001-09', type: 'Surat Jalan', title: 'Surat_Jalan_DO_Ekspedisi_BAST_088.pdf', format: 'PDF', size: '1.9 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Logistics - Budi', uploadedAt: '2026-09-24T15:15:00Z', notes: 'Bukti serah terima unit ke site gardu Cirebon.' }
    ],
    auditTrail: [
      { action: 'PO_CREATED', user: 'Hendra Pratama', time: '15 Sep 2026 08:30', desc: 'Perekapan PO-PLN-UID-JBR-2026-088 didaftarkan.' },
      { action: 'DOC_UPLOAD', user: 'Hendra Pratama', time: '15 Sep 2026 09:10', desc: 'Upload berkas Purchase Order asli (Rev 0).' },
      { action: 'DOC_UPLOAD', user: 'Willi Syukran', time: '18 Sep 2026 16:00', desc: 'Upload Approval Drawing (Rev 1).' },
      { action: 'DOC_UPLOAD', user: 'Shevira', time: '24 Sep 2026 14:00', desc: 'Upload FAT Test Report (Rev 0).' },
      { action: 'STATUS_CHANGE', user: 'Bambang Triwahyudi', time: '24 Sep 2026 15:20', desc: 'Status PO diperbarui menjadi Complete (Lengkap).' }
    ]
  },
  {
    id: 'PO-REC-2026-002',
    poNumber: 'PO-IDB-2026-9921',
    poDate: '2026-10-02',
    customer: 'PT Indobara Energi Utama',
    soNumber: '25-0810',
    projectTitle: 'Pengadaan 2 Unit Trafo Tenaga 500 kVA Site Tambang Samarinda',
    notes: 'Kebutuhan suplai daya crusher plant, outdoor ONAN tropicalized insulation.',
    status: 'Incomplete',
    createdBy: 'Hendra Pratama (Sales)',
    createdAt: '2026-10-02T10:00:00Z',
    updatedBy: 'Hendra Pratama',
    updatedAt: '2026-10-05T11:30:00Z',
    documents: [
      { id: 'PODOC-002-01', type: 'Purchase Order', title: 'PO_9921_Indobara_Energi_500kVA.pdf', format: 'PDF', size: '3.1 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-02T10:30:00Z', notes: 'PO resmi telah disetujui direksi PT Indobara.' },
      { id: 'PODOC-002-02', type: 'Form Isian Sales', title: 'FIS_25-0810_Indobara.pdf', format: 'PDF', size: '950 KB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-03T09:00:00Z', notes: 'Verifikasi spesifikasi khusus tambang batubara.' },
      { id: 'PODOC-002-03', type: 'Sales Order', title: 'SO_ERP_25-0810_Weltraf.pdf', format: 'PDF', size: '1.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-03T11:15:00Z', notes: 'SO terbit ke bagian perakitan.' },
      { id: 'PODOC-002-04', type: 'Approval Drawing', title: 'GA_Drawing_Trafo_500kVA_Mining.pdf', format: 'PDF', size: '4.5 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Willi Syukran', uploadedAt: '2026-10-05T11:30:00Z', notes: 'Approval Drawing dimensi tangki dan radiator.' }
    ],
    auditTrail: [
      { action: 'PO_CREATED', user: 'Hendra Pratama', time: '02 Okt 2026 10:00', desc: 'Rekap PO-IDB-2026-9921 didaftarkan.' },
      { action: 'DOC_UPLOAD', user: 'Hendra Pratama', time: '02 Okt 2026 10:30', desc: 'Upload dokumen PO resmi.' },
      { action: 'DOC_UPLOAD', user: 'Willi Syukran', time: '05 Okt 2026 11:30', desc: 'Upload Approval Drawing (Rev 0).' }
    ]
  },
  {
    id: 'PO-REC-2026-003',
    poNumber: 'PO-CKR-2026-4412',
    poDate: '2026-10-18',
    customer: 'PT Cikarang Listrindo Tbk',
    soNumber: 'SO-2026-002',
    projectTitle: 'Trafo Distribusi 1500 kVA Tier-2 Low Loss Kawasan Industri MM2100',
    notes: 'Standar efisiensi tinggi low losses dengan hermetically sealed fin radiator.',
    status: 'Under Review',
    createdBy: 'Hendra Pratama (Sales)',
    createdAt: '2026-10-18T13:40:00Z',
    updatedBy: 'Chief Engineering',
    updatedAt: '2026-10-22T16:00:00Z',
    documents: [
      { id: 'PODOC-003-01', type: 'Purchase Order', title: 'PO_Cikarang_Listrindo_4412.pdf', format: 'PDF', size: '2.7 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-18T14:00:00Z', notes: 'PO Resmi.' },
      { id: 'PODOC-003-02', type: 'Form Isian Sales', title: 'FIS_SO-2026-002_Cikarang.pdf', format: 'PDF', size: '1.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-19T08:30:00Z', notes: 'Form Isian Sales internal.' },
      { id: 'PODOC-003-03', type: 'Sales Order', title: 'Sales_Order_SO-2026-002.pdf', format: 'PDF', size: '1.4 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra Pratama', uploadedAt: '2026-10-19T10:15:00Z', notes: 'SO disahkan.' },
      { id: 'PODOC-003-04', type: 'Approval Drawing', title: 'Drawing_GA_1500kVA_LowLoss_Rev1.dwg', format: 'DWG', size: '11.2 MB', revision: 'Rev 1', status: 'Under Review', uploadedBy: 'Willi Syukran', uploadedAt: '2026-10-21T15:00:00Z', notes: 'Revisi posisi bushing LV sedang ditinjau customer.' },
      { id: 'PODOC-003-05', type: 'Time Schedule', title: 'Schedule_Fabrication_Cikarang.xlsx', format: 'XLS', size: '1.5 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Cassa Vita (PPIC)', uploadedAt: '2026-10-22T09:00:00Z', notes: 'Jadwal linimasa pabrikasi.' },
      { id: 'PODOC-003-06', type: 'DOI', title: 'DOI_Inspection_Plan_Cikarang.pdf', format: 'PDF', size: '1.9 MB', revision: 'Rev 0', status: 'Under Review', uploadedBy: 'Shevira (QC)', uploadedAt: '2026-10-22T16:00:00Z', notes: 'Menunggu konfirmasi saksi inspeksi pihak ketiga.' }
    ],
    auditTrail: [
      { action: 'PO_CREATED', user: 'Hendra Pratama', time: '18 Okt 2026 13:40', desc: 'PO-CKR-2026-4412 didaftarkan.' },
      { action: 'DOC_UPLOAD', user: 'Hendra Pratama', time: '18 Okt 2026 14:00', desc: 'Upload berkas Purchase Order.' },
      { action: 'DOC_REVISION', user: 'Willi Syukran', time: '21 Okt 2026 15:00', desc: 'Upload Approval Drawing (Rev 1).' },
      { action: 'STATUS_CHANGE', user: 'Chief Engineering', time: '22 Okt 2026 16:00', desc: 'Status PO diubah ke Under Review.' }
    ]
  },
  {
    id: 'PO-REC-2026-004',
    poNumber: 'PO-KRP-2026-1105',
    poDate: '2026-08-10',
    customer: 'PT Krakatau Posco',
    soNumber: '25-0566',
    projectTitle: 'Trafo Daya 2500 kVA 20kV / 6.6kV Pabrik Peleburan Baja Cilegon',
    notes: 'Power transformer heavy duty ONAF dengan radiator fan dan proteksi C5-M.',
    status: 'Complete',
    createdBy: 'Hendra Pratama (Sales)',
    createdAt: '2026-08-10T09:00:00Z',
    updatedBy: 'Shevira (QC Lab)',
    updatedAt: '2026-09-02T14:45:00Z',
    documents: [
      { id: 'PODOC-004-01', type: 'Purchase Order', title: 'PO_Krakatau_Posco_1105.pdf', format: 'PDF', size: '3.4 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2026-08-10T09:30:00Z', notes: 'PO asli.' },
      { id: 'PODOC-004-02', type: 'Form Isian Sales', title: 'FIS_25-0566_Krakatau.pdf', format: 'PDF', size: '1.3 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2026-08-11T10:00:00Z', notes: 'FIS terverifikasi.' },
      { id: 'PODOC-004-03', type: 'Sales Order', title: 'SO_25-0566_Produksi.pdf', format: 'PDF', size: '1.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2026-08-11T14:00:00Z', notes: 'SO terbit.' },
      { id: 'PODOC-004-04', type: 'NPWP', title: 'NPWP_Krakatau_Posco.pdf', format: 'PDF', size: '900 KB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2026-08-12T09:00:00Z', notes: 'NPWP & NIB.' },
      { id: 'PODOC-004-05', type: 'Kontrak', title: 'Kontrak_SPK_Pengadaan_Trafo_2500kVA.pdf', format: 'PDF', size: '4.8 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Legal Dept', uploadedAt: '2026-08-12T11:00:00Z', notes: 'SPK resmi.' },
      { id: 'PODOC-004-06', type: 'Approval Drawing', title: 'GA_Wiring_Krakatau_2500kVA_Approved.dwg', format: 'DWG', size: '14.5 MB', revision: 'Rev 2', status: 'Verified', uploadedBy: 'Willi Syukran', uploadedAt: '2026-08-15T16:00:00Z', notes: 'Disetujui engineering Krakatau Posco.' },
      { id: 'PODOC-004-07', type: 'Time Schedule', title: 'Timeline_Manufaktur_2500kVA.xlsx', format: 'XLS', size: '2.1 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'PPIC', uploadedAt: '2026-08-16T10:00:00Z', notes: 'Jadwal percepatan.' },
      { id: 'PODOC-004-08', type: 'DOI', title: 'DOI_Inspection_Checksheet.pdf', format: 'PDF', size: '1.7 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Shevira', uploadedAt: '2026-08-20T13:30:00Z', notes: 'DOI disepakati.' },
      { id: 'PODOC-004-09', type: 'FAT Report', title: 'FAT_Certificate_2500kVA_IEC60076.pdf', format: 'PDF', size: '6.4 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Shevira', uploadedAt: '2026-08-28T15:00:00Z', notes: 'Pengujian saksi 100% PASS.' },
      { id: 'PODOC-004-10', type: 'Surat Jalan', title: 'Surat_Jalan_DO_Krakatau_Posco.pdf', format: 'PDF', size: '2.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Logistics', uploadedAt: '2026-09-02T14:45:00Z', notes: 'Serah terima di Cilegon selesai.' }
    ],
    auditTrail: [
      { action: 'PO_CREATED', user: 'Hendra Pratama', time: '10 Agu 2026 09:00', desc: 'PO-KRP-2026-1105 didaftarkan.' },
      { action: 'DOC_UPLOAD', user: 'Shevira', time: '28 Agu 2026 15:00', desc: 'Upload FAT Test Certificate.' },
      { action: 'DOC_UPLOAD', user: 'Logistics', time: '02 Sep 2026 14:45', desc: 'Upload Surat Jalan & BAST serah terima unit.' },
      { action: 'STATUS_CHANGE', user: 'Shevira', time: '02 Sep 2026 14:45', desc: 'Status PO lengkap 10/10 dokumen (Complete).' }
    ]
  },
  {
    id: 'PO-REC-2025-005',
    poNumber: 'PO-SMI-2025-0789',
    poDate: '2025-11-20',
    customer: 'PT Semen Indonesia Group',
    soNumber: '24-0391',
    projectTitle: 'Trafo Distribusi 250 kVA Pabrik Tuban Jawa Timur',
    notes: 'Proyek suplai batch 2 pabrik Tuban. Telah serah terima dan masa retensi selesai.',
    status: 'Archived',
    createdBy: 'Hendra Pratama (Sales)',
    createdAt: '2025-11-20T08:00:00Z',
    updatedBy: 'Doc Control System',
    updatedAt: '2026-02-15T10:00:00Z',
    documents: [
      { id: 'PODOC-005-01', type: 'Purchase Order', title: 'PO_Semen_Indonesia_0789.pdf', format: 'PDF', size: '2.0 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2025-11-20T08:30:00Z', notes: 'PO resmi.' },
      { id: 'PODOC-005-02', type: 'Sales Order', title: 'SO_24-0391_SMI.pdf', format: 'PDF', size: '1.0 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Hendra', uploadedAt: '2025-11-21T09:00:00Z', notes: 'SO terbit.' },
      { id: 'PODOC-005-03', type: 'Approval Drawing', title: 'Drawing_250kVA_Tuban.pdf', format: 'PDF', size: '3.2 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Willi', uploadedAt: '2025-11-24T11:00:00Z', notes: 'Drawing final.' },
      { id: 'PODOC-005-04', type: 'FAT Report', title: 'FAT_Certificate_250kVA_Tuban.pdf', format: 'PDF', size: '4.1 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Shevira', uploadedAt: '2025-12-10T14:00:00Z', notes: 'Laporan FAT.' },
      { id: 'PODOC-005-05', type: 'Surat Jalan', title: 'BAST_Surat_Jalan_SMI_Tuban.pdf', format: 'PDF', size: '1.8 MB', revision: 'Rev 0', status: 'Verified', uploadedBy: 'Logistics', uploadedAt: '2025-12-18T16:00:00Z', notes: 'Serah terima tuntas.' }
    ],
    auditTrail: [
      { action: 'PO_CREATED', user: 'Hendra Pratama', time: '20 Nov 2025 08:00', desc: 'PO-SMI-2025-0789 didaftarkan.' },
      { action: 'STATUS_CHANGE', user: 'Doc Control System', time: '15 Feb 2026 10:00', desc: 'Proyek selesai dan berkas dipindahkan ke Archived.' }
    ]
  }
];

let poRecapList = [];
let activePOFilterStatus = 'all';
let activePOFilterCustomer = 'all';
let activePOViewMode = 'dossier'; // 'dossier' | 'table' | 'customer'
let activeDossierPO = null;
let activePreviewPODocObj = null;
let pendingUploadedFileObj = null;

// Initialize or Retrieve PO Data
function getPORecapData() {
  try {
    const raw = localStorage.getItem(STORAGE_PO_RECAP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        poRecapList = parsed;
        return poRecapList;
      }
    }
  } catch (e) {
    console.warn('Error reading PO recap data:', e);
  }

  // Fallback to default
  poRecapList = JSON.parse(JSON.stringify(DEFAULT_PO_RECAP_DATA));
  savePORecapData(poRecapList, 'Inisialisasi Data Rekapitulasi Purchase Order SOP PR/MK.02', false);
  return poRecapList;
}

// Save PO Data with Supabase Cloud Sync
function savePORecapData(list, desc = 'Pembaruan data Purchase Order', notify = true) {
  poRecapList = list;
  try {
    localStorage.setItem(STORAGE_PO_RECAP_KEY, JSON.stringify(list));
  } catch (e) {}

  if (window.SymtraGlobalSync) {
    window.SymtraGlobalSync.save(STORAGE_PO_RECAP_KEY, list, desc);
  }

  if (notify && window.SymtraSync && typeof window.SymtraSync.broadcast === 'function') {
    window.SymtraSync.broadcast('PRODUCTION_DATA_UPDATED', {
      action: 'PO_RECAP_UPDATED',
      key: STORAGE_PO_RECAP_KEY,
      desc: desc
    });
  }
}

// Reload PO from storage on cloud / external sync event
function reloadPORecapFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_PO_RECAP_KEY);
    if (raw) {
      poRecapList = JSON.parse(raw);
      if (typeof renderPORecapView === 'function') {
        renderPORecapView();
      }
    }
  } catch (e) {}
}

// Calculate Document Completeness for a PO
function calculatePOCompleteness(po) {
  if (!po || !Array.isArray(po.documents)) {
    return { percent: 0, count: 0, totalMandatory: 7, totalDocs: 0, isComplete: false };
  }

  const mandatoryTypes = ['Purchase Order', 'Form Isian Sales', 'Sales Order', 'Approval Drawing', 'Time Schedule', 'FAT Report', 'Surat Jalan'];
  let mandatoryUploadedCount = 0;

  mandatoryTypes.forEach(t => {
    const hasDoc = po.documents.some(d => (d.type || '').toLowerCase() === t.toLowerCase());
    if (hasDoc) mandatoryUploadedCount++;
  });

  const percent = Math.round((mandatoryUploadedCount / mandatoryTypes.length) * 100);
  const isComplete = mandatoryUploadedCount === mandatoryTypes.length;

  return {
    percent: percent,
    count: mandatoryUploadedCount,
    totalMandatory: mandatoryTypes.length,
    totalDocs: po.documents.length,
    isComplete: isComplete
  };
}

// Switch between Sub-tabs in Document Control
function switchDocControlTab(tab) {
  const btnPO = document.getElementById('btnSubnavPO');
  const btnTeknik = document.getElementById('btnSubnavTeknik');
  const panePO = document.getElementById('paneDocPO');
  const paneTeknik = document.getElementById('paneDocTeknik');
  const headerActions = document.getElementById('docControlHeaderActions');

  if (tab === 'po') {
    if (btnPO) btnPO.classList.add('active');
    if (btnTeknik) btnTeknik.classList.remove('active');
    if (panePO) panePO.style.display = 'block';
    if (paneTeknik) paneTeknik.style.display = 'none';

    // Populate header actions for PO
    if (headerActions) {
      headerActions.innerHTML = `
        <button type="button" class="btn-secondary" onclick="exportPORecapToExcel()">
          <i class="fa-solid fa-file-excel" style="color: #10b981;"></i> Export Rekap Excel
        </button>
        <button type="button" class="btn-secondary" onclick="openUploadPODocModal()">
          <i class="fa-solid fa-cloud-arrow-up" style="color: #7c3aed;"></i> + Upload Dokumen PO
        </button>
        <button type="button" class="btn-primary" onclick="openNewPOModal()" style="background: #7c3aed; border-color: #7c3aed;">
          <i class="fa-solid fa-plus"></i> + Input PO Baru
        </button>
      `;
    }

    renderPORecapView();
  } else {
    if (btnPO) btnPO.classList.remove('active');
    if (btnTeknik) btnTeknik.classList.add('active');
    if (panePO) panePO.style.display = 'none';
    if (paneTeknik) paneTeknik.style.display = 'block';

    // Populate header actions for Teknik & FAT
    if (headerActions) {
      headerActions.innerHTML = `
        <button type="button" class="btn-secondary" onclick="exportDocumentsList()">
          <i class="fa-solid fa-download"></i> Export Data Dokumen
        </button>
        <button type="button" class="btn-primary" onclick="openUploadDocModal()" style="background: #7c3aed; border-color: #7c3aed;">
          <i class="fa-solid fa-cloud-arrow-up"></i> + Upload Dokumen
        </button>
      `;
    }

    if (typeof renderDocumentsTable === 'function') {
      renderDocumentsTable();
    }
  }
}

// Switch between PO View Modes: 'dossier', 'table', 'customer'
function setPOViewMode(mode) {
  activePOViewMode = mode;
  ['btnPOViewDossier', 'btnPOViewTable', 'btnPOViewCustomer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  if (mode === 'dossier') document.getElementById('btnPOViewDossier')?.classList.add('active');
  if (mode === 'table') document.getElementById('btnPOViewTable')?.classList.add('active');
  if (mode === 'customer') document.getElementById('btnPOViewCustomer')?.classList.add('active');

  renderPORecapView();
}

// Filter PO by Status Pill
function filterPOByStatus(status, btnEl) {
  activePOFilterStatus = status;
  document.querySelectorAll('.po-filter-left .doc-pill-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderPORecapView();
}

// Trigger PO Filter on Input / Dropdown Change
function filterPOList() {
  const custSelect = document.getElementById('poFilterCustomer');
  if (custSelect) activePOFilterCustomer = custSelect.value;
  renderPORecapView();
}

// Main Render Function for Purchase Order Rekapitulasi
function renderPORecapView() {
  const data = getPORecapData();

  // 1. Update Subnav Badge Counters
  const countPOEl = document.getElementById('subnavCountPO');
  const countTeknikEl = document.getElementById('subnavCountTeknik');
  if (countPOEl) countPOEl.innerText = data.length;
  if (countTeknikEl && typeof erpDocuments !== 'undefined') countTeknikEl.innerText = erpDocuments.length;

  // 2. Calculate KPI Stats
  const totalPO = data.length;
  let countComplete = 0;
  let countIncomplete = 0;
  let countReview = 0;
  let countArchived = 0;
  let totalPercentSum = 0;

  data.forEach(po => {
    const comp = calculatePOCompleteness(po);
    totalPercentSum += comp.percent;

    if (po.status === 'Complete') countComplete++;
    else if (po.status === 'Incomplete') countIncomplete++;
    else if (po.status === 'Under Review') countReview++;
    else if (po.status === 'Archived') countArchived++;
  });

  const avgCompleteness = totalPO > 0 ? Math.round(totalPercentSum / totalPO) : 0;

  // Update KPI Cards
  const kpiTotal = document.getElementById('kpiPOTotal');
  const kpiComp = document.getElementById('kpiPOComplete');
  const kpiIncomp = document.getElementById('kpiPOIncomplete');
  const kpiRevArch = document.getElementById('kpiPOReviewArchived');
  const kpiAvg = document.getElementById('kpiPOAvgCompleteness');

  if (kpiTotal) kpiTotal.innerText = totalPO;
  if (kpiComp) kpiComp.innerText = countComplete;
  if (kpiIncomp) kpiIncomp.innerText = countIncomplete;
  if (kpiRevArch) kpiRevArch.innerText = countReview + countArchived;
  if (kpiAvg) kpiAvg.innerText = avgCompleteness + '%';

  // Update Filter Pill Counters
  const elCountAll = document.getElementById('countPillAll');
  const elCountComp = document.getElementById('countPillComplete');
  const elCountIncomp = document.getElementById('countPillIncomplete');
  const elCountRev = document.getElementById('countPillReview');
  const elCountArch = document.getElementById('countPillArchived');

  if (elCountAll) elCountAll.innerText = totalPO;
  if (elCountComp) elCountComp.innerText = countComplete;
  if (elCountIncomp) elCountIncomp.innerText = countIncomplete;
  if (elCountRev) elCountRev.innerText = countReview;
  if (elCountArch) elCountArch.innerText = countArchived;

  // 3. Populate Customer Filter Dropdown (preserve selection)
  populatePOCustomerDropdown(data);

  // 4. Apply Filters (Status, Customer, Search query)
  const searchQuery = (document.getElementById('poSearchInput')?.value || '').toLowerCase().trim();
  let filtered = data.filter(po => {
    // Status filter
    if (activePOFilterStatus !== 'all' && po.status !== activePOFilterStatus) {
      return false;
    }
    // Customer filter
    if (activePOFilterCustomer !== 'all' && (po.customer || '').toLowerCase() !== activePOFilterCustomer.toLowerCase()) {
      return false;
    }
    // Search query
    if (searchQuery) {
      const matchPO = (po.poNumber || '').toLowerCase().includes(searchQuery);
      const matchSO = (po.soNumber || '').toLowerCase().includes(searchQuery);
      const matchCust = (po.customer || '').toLowerCase().includes(searchQuery);
      const matchTitle = (po.projectTitle || '').toLowerCase().includes(searchQuery);
      const matchNotes = (po.notes || '').toLowerCase().includes(searchQuery);
      const matchDocs = Array.isArray(po.documents) && po.documents.some(d => (d.title || '').toLowerCase().includes(searchQuery) || (d.type || '').toLowerCase().includes(searchQuery));
      if (!matchPO && !matchSO && !matchCust && !matchTitle && !matchNotes && !matchDocs) {
        return false;
      }
    }
    return true;
  });

  // 5. Render active view mode
  const cardsContainer = document.getElementById('poCardsContainer');
  const tableContainer = document.getElementById('poTableContainer');

  if (activePOViewMode === 'table') {
    if (cardsContainer) cardsContainer.style.display = 'none';
    if (tableContainer) tableContainer.style.display = 'block';
    renderPOTable(filtered);
  } else if (activePOViewMode === 'customer') {
    if (tableContainer) tableContainer.style.display = 'none';
    if (cardsContainer) {
      cardsContainer.style.display = 'flex';
      renderPOCustomerGroup(filtered);
    }
  } else {
    // Dossier Card view (Default)
    if (tableContainer) tableContainer.style.display = 'none';
    if (cardsContainer) {
      cardsContainer.style.display = 'flex';
      renderPODossierCards(filtered);
    }
  }
}

// Populate Customer Filter Dropdown
function populatePOCustomerDropdown(data) {
  const select = document.getElementById('poFilterCustomer');
  if (!select) return;

  const currentVal = select.value || 'all';
  const customers = Array.from(new Set(data.map(po => po.customer).filter(Boolean))).sort();

  select.innerHTML = '<option value="all">Semua Customer</option>';
  customers.forEach(cust => {
    const opt = document.createElement('option');
    opt.value = cust;
    opt.innerText = cust;
    if (cust.toLowerCase() === currentVal.toLowerCase()) opt.selected = true;
    select.appendChild(opt);
  });
}

// Render Dossier Card View (Cards with Checklist Bar)
function renderPODossierCards(poList) {
  const container = document.getElementById('poCardsContainer');
  if (!container) return;

  if (poList.length === 0) {
    container.innerHTML = `
      <div style="background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 14px; padding: 48px 20px; text-align: center; color: #64748b;">
        <i class="fa-solid fa-folder-open" style="font-size: 38px; color: #cbd5e1; margin-bottom: 12px;"></i>
        <div style="font-size: 15px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">Tidak Ada Data Purchase Order</div>
        <p style="font-size: 12px; margin-bottom: 16px;">Tidak ditemukan berkas PO yang sesuai dengan kriteria filter saat ini.</p>
        <button type="button" class="btn-primary" onclick="openNewPOModal()" style="background: #7c3aed; border-color: #7c3aed; font-size: 12px; padding: 8px 16px;">
          <i class="fa-solid fa-plus"></i> Input PO Baru
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = poList.map(po => {
    const comp = calculatePOCompleteness(po);

    // Status Badge config
    let badgeClass = 'badge-po-incomplete';
    let statusIcon = 'fa-triangle-exclamation';
    let progressFillClass = 'incomplete';

    if (po.status === 'Complete') {
      badgeClass = 'badge-po-complete';
      statusIcon = 'fa-circle-check';
      progressFillClass = 'complete';
    } else if (po.status === 'Under Review') {
      badgeClass = 'badge-po-review';
      statusIcon = 'fa-clock';
      progressFillClass = 'review';
    } else if (po.status === 'Archived') {
      badgeClass = 'badge-po-archived';
      statusIcon = 'fa-box-archive';
      progressFillClass = 'incomplete';
    }

    // Generate mini tags for the 10 document types
    const docPillsHtml = PO_STANDARD_DOC_TYPES.map(std => {
      const existing = (po.documents || []).find(d => (d.type || '').toLowerCase() === std.label.toLowerCase());
      if (existing) {
        return `
          <span class="po-doc-pill uploaded" onclick="openPreviewPODocModal('${po.id}', '${existing.id}')" title="Terunggah: ${existing.title} (${existing.revision || 'Rev 0'})">
            <i class="fa-solid fa-check"></i> ${std.label}
          </span>
        `;
      } else {
        return `
          <span class="po-doc-pill pending" onclick="openUploadPODocModal('${po.id}', '${std.label}')" title="Belum Diunggah - Klik untuk Upload">
            <i class="fa-solid fa-plus"></i> ${std.label}
          </span>
        `;
      }
    }).join('');

    return `
      <div class="po-card">
        <div class="po-card-header">
          <div class="po-card-meta">
            <div class="po-number-tag">
              <i class="fa-solid fa-file-invoice-dollar" style="color: #7c3aed;"></i>
              <span>${po.poNumber}</span>
            </div>
            <span class="po-so-tag" title="Nomor Sales Order Produksi ERP">
              <i class="fa-solid fa-hashtag"></i> SO ${po.soNumber || '-'}
            </span>
            <div class="po-customer-name">
              <i class="fa-solid fa-building" style="color: #64748b;"></i>
              <span>${po.customer}</span>
            </div>
            <div style="font-size: 11px; color: #94a3b8; display: flex; align-items: center; gap: 4px;">
              <i class="fa-regular fa-calendar"></i> ${formatIndonesianDate(po.poDate)}
            </div>
          </div>
          <div>
            <span class="badge-po ${badgeClass}">
              <i class="fa-solid ${statusIcon}"></i> ${po.status}
            </span>
          </div>
        </div>

        <div class="po-card-desc">
          <strong>${po.projectTitle || 'Pesanan Transformator PT Symphos Electric'}</strong>
          ${po.notes ? `<div style="margin-top: 4px; color: #64748b;">${po.notes}</div>` : ''}
        </div>

        <!-- Checklist Progress Strip -->
        <div class="po-checklist-wrapper">
          <div class="po-checklist-header">
            <span>
              <i class="fa-solid fa-list-check" style="color: #7c3aed; margin-right: 4px;"></i>
              Kelengkapan Dokumen (SOP PR/MK.02 Rev.03): <b>${comp.count} / ${comp.totalMandatory} Wajib (${comp.percent}%)</b>
            </span>
            <span style="font-size: 10px; color: #64748b;">Total ${comp.totalDocs} Berkas Terunggah</span>
          </div>
          <div class="po-progress-track">
            <div class="po-progress-fill ${progressFillClass}" style="width: ${comp.percent}%;"></div>
          </div>
          <div class="po-doc-pills-row">
            ${docPillsHtml}
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="po-card-footer">
          <div class="po-card-timestamp">
            <i class="fa-regular fa-clock"></i> Terakhir diperbarui: <b>${formatRelativeTime(po.updatedAt || po.createdAt)}</b> oleh <b>${po.updatedBy || po.createdBy || 'Staff'}</b>
          </div>
          <div class="po-card-actions">
            <button type="button" class="btn-primary" onclick="openPODossierModal('${po.id}')" style="background: #7c3aed; border-color: #7c3aed; font-size: 12px; padding: 7px 14px;">
              <i class="fa-solid fa-folder-open"></i> Buka Dossier & Arsip
            </button>
            <button type="button" class="btn-secondary" onclick="openUploadPODocModal('${po.id}')" style="font-size: 12px; padding: 7px 12px;" title="Upload Dokumen Baru ke PO Ini">
              <i class="fa-solid fa-cloud-arrow-up"></i> Upload
            </button>
            <button type="button" class="btn-secondary" onclick="openPOAuditHistoryModal('${po.id}')" style="font-size: 12px; padding: 7px 12px;" title="Lihat Riwayat & Audit Trail">
              <i class="fa-solid fa-clock-rotate-left"></i> Riwayat
            </button>
            <button type="button" class="btn-secondary" onclick="openNewPOModal('${po.id}')" style="font-size: 12px; padding: 7px 10px;" title="Edit Data PO">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button type="button" class="btn-secondary" onclick="confirmDeletePO('${po.id}')" style="font-size: 12px; padding: 7px 10px; color: #ef4444; border-color: #fca5a5;" title="Hapus Data PO">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render Table View Mode
function renderPOTable(poList) {
  const tbody = document.getElementById('poTableBody');
  if (!tbody) return;

  if (poList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 36px; color: #94a3b8;">Tidak ada data PO yang sesuai pencarian.</td></tr>`;
    return;
  }

  tbody.innerHTML = poList.map(po => {
    const comp = calculatePOCompleteness(po);

    let badgeClass = 'badge-po-incomplete';
    let statusIcon = 'fa-triangle-exclamation';
    if (po.status === 'Complete') {
      badgeClass = 'badge-po-complete';
      statusIcon = 'fa-circle-check';
    } else if (po.status === 'Under Review') {
      badgeClass = 'badge-po-review';
      statusIcon = 'fa-clock';
    } else if (po.status === 'Archived') {
      badgeClass = 'badge-po-archived';
      statusIcon = 'fa-box-archive';
    }

    return `
      <tr style="border-bottom: 1px solid #f1f5f9;">
        <td style="padding: 14px 16px;">
          <div style="font-weight: 800; color: #0f172a; font-size: 13px;">${po.poNumber}</div>
          <div style="font-size: 10px; color: #94a3b8;">ID: ${po.id}</div>
        </td>
        <td style="padding: 14px 16px; font-size: 12px; color: #475569;">
          ${formatIndonesianDate(po.poDate)}
        </td>
        <td style="padding: 14px 16px;">
          <div style="font-weight: 700; color: #1e293b; font-size: 13px;">${po.customer}</div>
          <div style="font-size: 11px; color: #2563eb; font-weight: 600;">SO: ${po.soNumber || '-'}</div>
          <div style="font-size: 10px; color: #64748b; max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${po.projectTitle || ''}</div>
        </td>
        <td style="padding: 14px 16px; text-align: center;">
          <span class="badge-po ${badgeClass}">
            <i class="fa-solid ${statusIcon}"></i> ${po.status}
          </span>
        </td>
        <td style="padding: 14px 16px;">
          <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; margin-bottom: 4px;">
            <span>${comp.count}/${comp.totalMandatory} Dokumen</span>
            <span>${comp.percent}%</span>
          </div>
          <div class="po-progress-track" style="margin: 0; height: 6px;">
            <div class="po-progress-fill ${comp.isComplete ? 'complete' : 'incomplete'}" style="width: ${comp.percent}%;"></div>
          </div>
        </td>
        <td style="padding: 14px 16px; text-align: center; font-size: 12px; font-weight: 700; color: #475569;">
          ${comp.totalDocs} File
        </td>
        <td style="padding: 14px 16px; text-align: center;">
          <div style="display: flex; gap: 6px; justify-content: center;">
            <button type="button" class="btn-action-icon" onclick="openPODossierModal('${po.id}')" title="Buka Dossier Dokumen" style="background: #ede9fe; color: #7c3aed; width: 28px; height: 28px; border-radius: 6px; border: none; cursor: pointer;">
              <i class="fa-solid fa-folder-open"></i>
            </button>
            <button type="button" class="btn-action-icon" onclick="openUploadPODocModal('${po.id}')" title="Upload Berkas" style="background: #eff6ff; color: #2563eb; width: 28px; height: 28px; border-radius: 6px; border: none; cursor: pointer;">
              <i class="fa-solid fa-cloud-arrow-up"></i>
            </button>
            <button type="button" class="btn-action-icon" onclick="openPOAuditHistoryModal('${po.id}')" title="Riwayat Audit" style="background: #f1f5f9; color: #475569; width: 28px; height: 28px; border-radius: 6px; border: none; cursor: pointer;">
              <i class="fa-solid fa-clock-rotate-left"></i>
            </button>
            <button type="button" class="btn-action-icon" onclick="openNewPOModal('${po.id}')" title="Edit PO" style="background: #f8fafc; color: #334155; width: 28px; height: 28px; border-radius: 6px; border: none; cursor: pointer;">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// Render Grouped by Customer View Mode
function renderPOCustomerGroup(poList) {
  const container = document.getElementById('poCardsContainer');
  if (!container) return;

  if (poList.length === 0) {
    container.innerHTML = `<div style="padding: 30px; text-align: center; color: #94a3b8;">Tidak ada data PO sesuai pencarian.</div>`;
    return;
  }

  // Group by customer
  const grouped = {};
  poList.forEach(po => {
    const cust = po.customer || 'Customer Lainnya';
    if (!grouped[cust]) grouped[cust] = [];
    grouped[cust].push(po);
  });

  container.innerHTML = Object.keys(grouped).sort().map(custName => {
    const items = grouped[custName];
    const totalDocsInGroup = items.reduce((acc, p) => acc + (p.documents ? p.documents.length : 0), 0);
    const completeInGroup = items.filter(p => p.status === 'Complete').length;

    const cardsHtml = items.map(po => {
      const comp = calculatePOCompleteness(po);
      let badgeClass = po.status === 'Complete' ? 'badge-po-complete' : (po.status === 'Under Review' ? 'badge-po-review' : 'badge-po-incomplete');

      return `
        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 8px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-weight: 800; font-size: 14px; color: #0f172a;">${po.poNumber}</span>
              <span class="po-so-tag">SO ${po.soNumber || '-'}</span>
              <span class="badge-po ${badgeClass}" style="font-size: 10px; padding: 2px 8px;">${po.status}</span>
            </div>
            <div style="font-size: 11px; color: #64748b; margin-top: 3px;">
              ${po.projectTitle || 'Pesanan Transformator'} · Tanggal: ${formatIndonesianDate(po.poDate)}
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="text-align: right;">
              <div style="font-size: 11px; font-weight: 700; color: #1e293b;">${comp.count}/7 Dokumen (${comp.percent}%)</div>
              <div style="font-size: 10px; color: #94a3b8;">${comp.totalDocs} File Terunggah</div>
            </div>
            <div style="display: flex; gap: 6px;">
              <button type="button" class="btn-primary" onclick="openPODossierModal('${po.id}')" style="background: #7c3aed; border-color: #7c3aed; font-size: 11px; padding: 6px 12px;">
                <i class="fa-solid fa-folder-open"></i> Dossier
              </button>
              <button type="button" class="btn-secondary" onclick="openUploadPODocModal('${po.id}')" style="font-size: 11px; padding: 6px 10px;">
                <i class="fa-solid fa-cloud-arrow-up"></i> Upload
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 14px; padding: 18px; margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; flex-wrap: wrap; gap: 8px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 36px; height: 36px; border-radius: 8px; background: #ede9fe; color: #7c3aed; display: flex; align-items: center; justify-content: center; font-size: 16px;">
              <i class="fa-solid fa-building"></i>
            </div>
            <div>
              <div style="font-size: 15px; font-weight: 800; color: #0f172a;">${custName}</div>
              <div style="font-size: 11px; color: #64748b;">${items.length} Rekap Purchase Order · ${completeInGroup} Lengkap · ${totalDocsInGroup} Dokumen</div>
            </div>
          </div>
          <button type="button" class="btn-secondary" onclick="openNewPOWithCustomer('${custName.replace(/'/g, "\\'")}')" style="font-size: 11px; padding: 5px 10px;">
            <i class="fa-solid fa-plus"></i> Tambah PO Pelanggan Ini
          </button>
        </div>
        <div>
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join('');
}

// Open Modal: Input or Edit PO
function openNewPOModal(editId = null) {
  const modal = document.getElementById('modalNewPO');
  const titleEl = document.getElementById('modalNewPOTitle');
  const btnText = document.getElementById('btnSavePOText');
  const form = document.getElementById('formNewPO');
  if (!modal || !form) return;

  // Populate datalists for auto-suggest
  populatePODatalists();

  if (editId) {
    const data = getPORecapData();
    const po = data.find(p => p.id === editId);
    if (!po) return;

    document.getElementById('poFormEditId').value = po.id;
    document.getElementById('poFormNumber').value = po.poNumber;
    document.getElementById('poFormDate').value = po.poDate || '';
    document.getElementById('poFormCustomer').value = po.customer;
    document.getElementById('poFormSONumber').value = po.soNumber || '';
    document.getElementById('poFormProjectTitle').value = po.projectTitle || '';
    document.getElementById('poFormStatus').value = po.status || 'Incomplete';
    document.getElementById('poFormNotes').value = po.notes || '';

    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square" style="color: #7c3aed;"></i> Edit Data Purchase Order (${po.poNumber})`;
    if (btnText) btnText.innerText = 'Simpan Perubahan PO';
  } else {
    form.reset();
    document.getElementById('poFormEditId').value = '';
    document.getElementById('poFormDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('poFormStatus').value = 'Incomplete';

    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-file-invoice-dollar" style="color: #7c3aed;"></i> Input Data Purchase Order (PO)`;
    if (btnText) btnText.innerText = 'Simpan Data PO';
  }

  modal.classList.add('active');
}

// Helper: Open new PO prefilled with customer name
function openNewPOWithCustomer(custName) {
  openNewPOModal();
  const custInp = document.getElementById('poFormCustomer');
  if (custInp) custInp.value = custName;
}

// Populate datalists from Master Data & Sales Orders
function populatePODatalists() {
  const custDatalist = document.getElementById('poCustomerDatalist');
  const soDatalist = document.getElementById('poSODatalist');

  if (custDatalist && typeof window.SymtraSync !== 'undefined') {
    const master = window.SymtraSync.getAllMasterData();
    if (master && Array.isArray(master.pelanggan)) {
      custDatalist.innerHTML = master.pelanggan.map(p => `<option value="${p.name}">${p.name} (${p.city || ''})</option>`).join('');
    }
  }

  if (soDatalist && typeof getERPSalesOrders === 'function') {
    const soList = getERPSalesOrders();
    if (Array.isArray(soList)) {
      soDatalist.innerHTML = soList.map(s => `<option value="${s.id}">${s.id} - ${s.customer} (${s.rating || ''})</option>`).join('');
    }
  }
}

// Handle Form Submission for Creating / Updating PO
function handleSavePO(e) {
  e.preventDefault();
  const editId = document.getElementById('poFormEditId').value;
  const poNumber = document.getElementById('poFormNumber').value.trim();
  const poDate = document.getElementById('poFormDate').value;
  const customer = document.getElementById('poFormCustomer').value.trim();
  const soNumber = document.getElementById('poFormSONumber').value.trim();
  const projectTitle = document.getElementById('poFormProjectTitle').value.trim();
  const status = document.getElementById('poFormStatus').value;
  const notes = document.getElementById('poFormNotes').value.trim();

  let authUser = {};
  try {
    authUser = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || '{}');
  } catch (err) {}
  const currentUserName = authUser.name || authUser.username || 'Administrator';

  const data = getPORecapData();

  if (editId) {
    const idx = data.findIndex(p => p.id === editId);
    if (idx >= 0) {
      data[idx].poNumber = poNumber;
      data[idx].poDate = poDate;
      data[idx].customer = customer;
      data[idx].soNumber = soNumber;
      data[idx].projectTitle = projectTitle;
      data[idx].status = status;
      data[idx].notes = notes;
      data[idx].updatedBy = currentUserName;
      data[idx].updatedAt = new Date().toISOString();

      if (!Array.isArray(data[idx].auditTrail)) data[idx].auditTrail = [];
      data[idx].auditTrail.unshift({
        action: 'PO_UPDATED',
        user: currentUserName,
        time: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        desc: `Data Purchase Order diubah oleh ${currentUserName}.`
      });

      savePORecapData(data, `Pembaruan data PO: ${poNumber}`);
      showToast(`✅ Data Purchase Order "${poNumber}" berhasil diperbarui!`);
    }
  } else {
    // Generate new unique ID
    const newId = `PO-REC-${new Date().getFullYear()}-${String(data.length + 1).padStart(3, '0')}`;
    const newPO = {
      id: newId,
      poNumber: poNumber,
      poDate: poDate,
      customer: customer,
      soNumber: soNumber,
      projectTitle: projectTitle || `Pesanan Trafo ${customer}`,
      notes: notes,
      status: status,
      createdBy: currentUserName,
      createdAt: new Date().toISOString(),
      updatedBy: currentUserName,
      updatedAt: new Date().toISOString(),
      documents: [],
      auditTrail: [
        {
          action: 'PO_CREATED',
          user: currentUserName,
          time: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          desc: `Rekapitulasi Purchase Order ${poNumber} resmi didaftarkan sesuai SOP PR/MK.02 Rev.03.`
        }
      ]
    };

    data.unshift(newPO);
    savePORecapData(data, `Penambahan Purchase Order baru: ${poNumber}`);
    showToast(`✅ Purchase Order "${poNumber}" berhasil didaftarkan!`);
  }

  closeModal('modalNewPO');
  renderPORecapView();
}

// Confirm Delete PO
function confirmDeletePO(poId) {
  const data = getPORecapData();
  const po = data.find(p => p.id === poId);
  if (!po) return;

  if (confirm(`Apakah Anda yakin ingin menghapus rekapitulasi Purchase Order "${po.poNumber}" (${po.customer})?\nSemua ${po.documents ? po.documents.length : 0} berkas dokumen di dalamnya akan dihapus.`)) {
    const filtered = data.filter(p => p.id !== poId);
    savePORecapData(filtered, `Penghapusan Purchase Order: ${po.poNumber}`);
    renderPORecapView();
    showToast(`🗑️ Data PO "${po.poNumber}" berhasil dihapus.`);
  }
}

// Open Modal: Upload Document to PO
function openUploadPODocModal(preselectedPoId = null, preselectedDocType = null) {
  const modal = document.getElementById('modalUploadPODoc');
  const targetSelect = document.getElementById('poDocTargetPO');
  const typeSelect = document.getElementById('poDocType');
  const labelText = document.getElementById('poDocFileLabel');
  const fileInput = document.getElementById('poDocFileInput');
  if (!modal || !targetSelect) return;

  const data = getPORecapData();
  targetSelect.innerHTML = data.map(p => `
    <option value="${p.id}" ${preselectedPoId === p.id ? 'selected' : ''}>
      ${p.poNumber} — ${p.customer} (SO: ${p.soNumber || '-'})
    </option>
  `).join('');

  if (preselectedDocType && typeSelect) {
    typeSelect.value = preselectedDocType;
  }

  handleDocTypeChange();

  // Reset file selector state
  pendingUploadedFileObj = null;
  if (fileInput) fileInput.value = '';
  if (labelText) {
    labelText.innerText = 'Klik untuk memilih berkas atau drag file ke sini';
    labelText.style.color = '#1e293b';
  }

  modal.classList.add('active');
}

// Auto-fill suggested title on document type change
function handleDocTypeChange() {
  const typeSelect = document.getElementById('poDocType');
  const titleInput = document.getElementById('poDocTitle');
  const targetSelect = document.getElementById('poDocTargetPO');

  if (typeSelect && titleInput && targetSelect) {
    const data = getPORecapData();
    const po = data.find(p => p.id === targetSelect.value) || data[0];
    const poNumShort = po ? po.poNumber.split('-').slice(-2).join('_') : 'PO';
    const typeClean = typeSelect.value.replace(/\s+/g, '_');
    titleInput.value = `${typeClean}_${poNumShort}.pdf`;
  }
}

// Handle File Selection from Input or Drop
function handlePOFileSelected(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const label = document.getElementById('poDocFileLabel');
    const titleInput = document.getElementById('poDocTitle');

    pendingUploadedFileObj = {
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      type: file.type || 'application/pdf',
      lastModified: file.lastModified
    };

    if (label) {
      label.innerHTML = `📄 <b>${file.name}</b> (${pendingUploadedFileObj.size})`;
      label.style.color = '#7c3aed';
    }

    if (titleInput && (!titleInput.value || titleInput.value.endsWith('.pdf'))) {
      titleInput.value = file.name;
    }
  }
}

// Handle Saving Uploaded Document into Target PO
function handleSavePODocument(e) {
  e.preventDefault();
  const targetPOId = document.getElementById('poDocTargetPO').value;
  const docType = document.getElementById('poDocType').value;
  const docRevision = document.getElementById('poDocRevision').value.trim() || 'Rev 0';
  const docTitle = document.getElementById('poDocTitle').value.trim();
  const docNotes = document.getElementById('poDocNotes').value.trim();

  const data = getPORecapData();
  const po = data.find(p => p.id === targetPOId);
  if (!po) {
    showToast('⚠️ Purchase Order target tidak ditemukan!');
    return;
  }

  let authUser = {};
  try {
    authUser = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || '{}');
  } catch (err) {}
  const uploaderName = authUser.name || authUser.username || 'Staff Document Control';

  // Format detection
  let format = 'PDF';
  const checkName = (pendingUploadedFileObj?.name || docTitle).toLowerCase();
  if (checkName.endsWith('.dwg') || checkName.endsWith('.dxf')) format = 'DWG';
  else if (checkName.endsWith('.xlsx') || checkName.endsWith('.xls') || checkName.endsWith('.csv')) format = 'XLS';
  else if (checkName.endsWith('.docx') || checkName.endsWith('.doc')) format = 'DOC';
  else if (checkName.endsWith('.png') || checkName.endsWith('.jpg') || checkName.endsWith('.jpeg')) format = 'IMG';

  if (!Array.isArray(po.documents)) po.documents = [];

  // Check if document of same type already exists
  const existingIdx = po.documents.findIndex(d => (d.type || '').toLowerCase() === docType.toLowerCase());

  const newDocId = `PODOC-${po.id.replace('PO-REC-', '')}-${String(po.documents.length + 1).padStart(2, '0')}`;
  const nowIso = new Date().toISOString();
  const nowDisplay = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  if (existingIdx >= 0) {
    // Revisi Dokumen yang sudah ada
    const oldDoc = po.documents[existingIdx];
    if (!Array.isArray(oldDoc.history)) oldDoc.history = [];
    oldDoc.history.push({
      revision: oldDoc.revision || 'Rev 0',
      uploadedAt: oldDoc.uploadedAt,
      uploadedBy: oldDoc.uploadedBy,
      title: oldDoc.title,
      notes: oldDoc.notes
    });

    oldDoc.title = docTitle || pendingUploadedFileObj?.name || `${docType}_${docRevision}.pdf`;
    oldDoc.format = format;
    oldDoc.size = pendingUploadedFileObj ? pendingUploadedFileObj.size : '2.1 MB';
    oldDoc.revision = docRevision;
    oldDoc.uploadedAt = nowIso;
    oldDoc.uploadedBy = uploaderName;
    oldDoc.notes = docNotes;
    oldDoc.status = 'Verified';

    if (!Array.isArray(po.auditTrail)) po.auditTrail = [];
    po.auditTrail.unshift({
      action: 'DOC_REVISION',
      user: uploaderName,
      time: nowDisplay,
      desc: `Upload revisi ${docType} (${docRevision}) oleh ${uploaderName}: "${oldDoc.title}".`
    });

    showToast(`✅ Berhasil mengunggah revisi [${docType} - ${docRevision}] ke ${po.poNumber}!`);
  } else {
    // Dokumen Baru
    const docObj = {
      id: newDocId,
      type: docType,
      title: docTitle || pendingUploadedFileObj?.name || `${docType}_${po.poNumber}.pdf`,
      format: format,
      size: pendingUploadedFileObj ? pendingUploadedFileObj.size : '2.5 MB',
      revision: docRevision,
      status: 'Verified',
      uploadedBy: uploaderName,
      uploadedAt: nowIso,
      notes: docNotes,
      history: [
        {
          revision: docRevision,
          uploadedAt: nowIso,
          uploadedBy: uploaderName,
          title: docTitle || `${docType}.pdf`,
          notes: docNotes
        }
      ]
    };

    po.documents.push(docObj);

    if (!Array.isArray(po.auditTrail)) po.auditTrail = [];
    po.auditTrail.unshift({
      action: 'DOC_UPLOAD',
      user: uploaderName,
      time: nowDisplay,
      desc: `Upload dokumen ${docType} (${docRevision}) oleh ${uploaderName}: "${docObj.title}".`
    });

    showToast(`✅ Dokumen "${docType}" berhasil diunggah ke ${po.poNumber}!`);
  }

  // Update PO metadata
  po.updatedAt = nowIso;
  po.updatedBy = uploaderName;

  // Auto-check if all mandatory documents are complete
  const comp = calculatePOCompleteness(po);
  if (comp.isComplete && po.status === 'Incomplete') {
    po.status = 'Complete';
    po.auditTrail.unshift({
      action: 'STATUS_CHANGE',
      user: 'SOP PR/MK.02 Engine',
      time: nowDisplay,
      desc: `Status PO otomatis dinaikkan ke Complete karena seluruh 7 dokumen wajib telah terverifikasi.`
    });
  }

  savePORecapData(data, `Upload berkas dokumen PO ${po.poNumber}: ${docType}`);
  closeModal('modalUploadPODoc');
  renderPORecapView();

  // If dossier modal is open, re-render it
  const dossierModal = document.getElementById('modalPODossier');
  if (dossierModal && dossierModal.classList.contains('active') && activeDossierPO && activeDossierPO.id === po.id) {
    openPODossierModal(po.id);
  }
}

// Open Dossier Modal (Detailed 10-Document Slot View)
function openPODossierModal(poId) {
  const modal = document.getElementById('modalPODossier');
  const headerBox = document.getElementById('dossierHeaderBox');
  const docsGrid = document.getElementById('dossierDocsGrid');
  const extraSection = document.getElementById('dossierExtraDocsSection');
  const extraGrid = document.getElementById('dossierExtraDocsGrid');
  const quickUploadBtn = document.getElementById('btnDossierQuickUpload');
  if (!modal || !headerBox || !docsGrid) return;

  const data = getPORecapData();
  const po = data.find(p => p.id === poId);
  if (!po) return;
  activeDossierPO = po;

  const comp = calculatePOCompleteness(po);

  // Status Badge config
  let badgeClass = 'badge-po-incomplete';
  let statusIcon = 'fa-triangle-exclamation';
  if (po.status === 'Complete') {
    badgeClass = 'badge-po-complete';
    statusIcon = 'fa-circle-check';
  } else if (po.status === 'Under Review') {
    badgeClass = 'badge-po-review';
    statusIcon = 'fa-clock';
  } else if (po.status === 'Archived') {
    badgeClass = 'badge-po-archived';
    statusIcon = 'fa-box-archive';
  }

  // Header Box
  headerBox.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 12px;">
      <div>
        <div style="font-size: 18px; font-weight: 800; color: #0f172a; display: flex; align-items: center; gap: 8px;">
          <span>${po.poNumber}</span>
          <span class="po-so-tag">SO: ${po.soNumber || '-'}</span>
          <span class="badge-po ${badgeClass}">${po.status}</span>
        </div>
        <div style="font-size: 13px; font-weight: 700; color: #334155; margin-top: 4px;">
          <i class="fa-solid fa-building" style="color: #64748b;"></i> ${po.customer}
        </div>
      </div>
      <div style="text-align: right; font-size: 11px; color: #64748b;">
        <div>Tanggal PO: <b>${formatIndonesianDate(po.poDate)}</b></div>
        <div>Terakhir diperbarui: <b>${formatRelativeTime(po.updatedAt || po.createdAt)}</b></div>
      </div>
    </div>

    ${po.projectTitle ? `<div style="font-size: 12px; color: #475569; margin-bottom: 10px;"><strong>Spesifikasi:</strong> ${po.projectTitle}</div>` : ''}

    <!-- Progress Strip inside Header -->
    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px;">
      <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #1e293b; margin-bottom: 6px;">
        <span>Status Verifikasi Standar SOP PR/MK.02 Rev.03</span>
        <span style="color: ${comp.isComplete ? '#059669' : '#d97706'};">${comp.count} dari ${comp.totalMandatory} Dokumen Wajib (${comp.percent}%)</span>
      </div>
      <div class="po-progress-track" style="margin: 0; height: 8px;">
        <div class="po-progress-fill ${comp.isComplete ? 'complete' : 'incomplete'}" style="width: ${comp.percent}%;"></div>
      </div>
    </div>
  `;

  // Quick upload button in dossier header
  if (quickUploadBtn) {
    quickUploadBtn.onclick = () => openUploadPODocModal(po.id);
  }

  // 10 Standard Document Slots
  docsGrid.innerHTML = PO_STANDARD_DOC_TYPES.map(std => {
    const doc = (po.documents || []).find(d => (d.type || '').toLowerCase() === std.label.toLowerCase());

    if (doc) {
      // Document is uploaded
      return `
        <div class="dossier-doc-item is-uploaded">
          <div>
            <div class="dossier-doc-type">
              <span style="display: flex; align-items: center; gap: 6px;">
                <i class="fa-solid ${std.icon}" style="color: #059669;"></i> ${std.name}
              </span>
              <span class="badge-po badge-po-complete" style="font-size: 9px; padding: 2px 6px;">
                <i class="fa-solid fa-check"></i> Terunggah
              </span>
            </div>
            <div style="font-size: 12px; font-weight: 700; color: #0f172a; margin-bottom: 2px; word-break: break-all;">
              ${doc.title}
            </div>
            <div class="dossier-doc-meta">
              <span>${doc.size || '2.0 MB'}</span> · <span style="font-weight: 700; color: #7c3aed;">${doc.revision || 'Rev 0'}</span> · Diunggah oleh <b>${doc.uploadedBy || 'Staff'}</b> (${formatRelativeTime(doc.uploadedAt)})
              ${doc.notes ? `<div style="font-style: italic; color: #475569; margin-top: 3px;">"${doc.notes}"</div>` : ''}
            </div>
          </div>
          <div class="dossier-doc-actions">
            <button type="button" class="btn-primary" onclick="openPreviewPODocModal('${po.id}', '${doc.id}')" style="flex: 1; padding: 5px 8px; font-size: 11px; justify-content: center; background: #7c3aed; border-color: #7c3aed;">
              <i class="fa-regular fa-eye"></i> Pratinjau
            </button>
            <button type="button" class="btn-secondary" onclick="downloadPODocFile('${po.id}', '${doc.id}')" style="padding: 5px 10px; font-size: 11px;" title="Unduh Berkas Ini">
              <i class="fa-solid fa-download"></i>
            </button>
            <button type="button" class="btn-secondary" onclick="openUploadPODocModal('${po.id}', '${std.label}')" style="padding: 5px 10px; font-size: 11px;" title="Upload Revisi Baru">
              <i class="fa-solid fa-rotate"></i> Revisi
            </button>
          </div>
        </div>
      `;
    } else {
      // Document is missing / pending
      return `
        <div class="dossier-doc-item" style="border-style: dashed; background: #fafafa;">
          <div>
            <div class="dossier-doc-type">
              <span style="display: flex; align-items: center; gap: 6px; color: #64748b;">
                <i class="fa-solid ${std.icon}"></i> ${std.name}
              </span>
              ${std.mandatory ? '<span style="font-size: 9px; background: #fee2e2; color: #dc2626; padding: 2px 6px; border-radius: 4px; font-weight: 700;">WAJIB</span>' : '<span style="font-size: 9px; background: #f1f5f9; color: #64748b; padding: 2px 6px; border-radius: 4px;">Opsional</span>'}
            </div>
            <div style="font-size: 12px; color: #94a3b8; font-style: italic; margin-bottom: 6px;">
              Berkas belum diunggah ke dossier PO ini.
            </div>
            <div style="font-size: 10px; color: #64748b;">
              ${std.desc}
            </div>
          </div>
          <div class="dossier-doc-actions" style="margin-top: 14px;">
            <button type="button" class="btn-secondary" onclick="openUploadPODocModal('${po.id}', '${std.label}')" style="width: 100%; justify-content: center; font-size: 11px; padding: 6px 10px; border-color: #7c3aed; color: #7c3aed; background: #f5f3ff; font-weight: 700;">
              <i class="fa-solid fa-cloud-arrow-up"></i> Upload Dokumen Ini
            </button>
          </div>
        </div>
      `;
    }
  }).join('');

  // Extra supporting documents
  const extraDocs = (po.documents || []).filter(d => !PO_STANDARD_DOC_TYPES.some(std => std.label.toLowerCase() === (d.type || '').toLowerCase()));
  if (extraDocs.length > 0 && extraSection && extraGrid) {
    extraSection.style.display = 'block';
    extraGrid.innerHTML = extraDocs.map(doc => `
      <div class="dossier-doc-item is-uploaded">
        <div>
          <div class="dossier-doc-type">
            <span><i class="fa-solid fa-paperclip" style="color: #64748b;"></i> ${doc.type || 'Dokumen Tambahan'}</span>
            <span class="badge-po badge-po-complete" style="font-size: 9px;">Terunggah</span>
          </div>
          <div style="font-size: 12px; font-weight: 700; color: #0f172a; margin-bottom: 2px;">${doc.title}</div>
          <div class="dossier-doc-meta">${doc.size} · ${doc.revision || 'Rev 0'} · ${doc.uploadedBy || 'Staff'}</div>
        </div>
        <div class="dossier-doc-actions">
          <button type="button" class="btn-primary" onclick="openPreviewPODocModal('${po.id}', '${doc.id}')" style="flex: 1; padding: 5px 8px; font-size: 11px; justify-content: center; background: #7c3aed; border-color: #7c3aed;">
            <i class="fa-regular fa-eye"></i> Pratinjau
          </button>
          <button type="button" class="btn-secondary" onclick="downloadPODocFile('${po.id}', '${doc.id}')" style="padding: 5px 10px; font-size: 11px;">
            <i class="fa-solid fa-download"></i>
          </button>
        </div>
      </div>
    `).join('');
  } else if (extraSection) {
    extraSection.style.display = 'none';
  }

  modal.classList.add('active');
}

// Open Audit History from Dossier Modal
function openPOAuditFromDossier() {
  if (activeDossierPO) {
    openPOAuditHistoryModal(activeDossierPO.id);
  }
}

// Open Modal: Audit History & Revision Trail
function openPOAuditHistoryModal(poId) {
  const modal = document.getElementById('modalPOHistory');
  const titleEl = document.getElementById('poHistoryModalTitle');
  const timelineEl = document.getElementById('poHistoryTimeline');
  if (!modal || !timelineEl) return;

  const data = getPORecapData();
  const po = data.find(p => p.id === poId);
  if (!po) return;

  if (titleEl) {
    titleEl.innerHTML = `<i class="fa-solid fa-clock-rotate-left" style="color: #7c3aed;"></i> Riwayat & Audit Trail: ${po.poNumber}`;
  }

  const logs = Array.isArray(po.auditTrail) && po.auditTrail.length > 0 ? po.auditTrail : [
    { action: 'PO_CREATED', user: po.createdBy || 'Staff', time: formatRelativeTime(po.createdAt), desc: 'Purchase Order didaftarkan.' }
  ];

  timelineEl.innerHTML = logs.map(item => {
    let nodeClass = 'upload';
    if (item.action === 'PO_CREATED') nodeClass = '';
    else if (item.action === 'DOC_REVISION' || item.action === 'STATUS_CHANGE') nodeClass = 'review';

    return `
      <div class="po-timeline-node ${nodeClass}">
        <div class="po-timeline-content">
          <div class="po-timeline-title">
            <span style="color: #7c3aed; font-weight: 800;">[${item.action || 'LOG'}]</span> ${item.desc}
          </div>
          <div class="po-timeline-time">
            <i class="fa-regular fa-clock"></i> ${item.time} · Dicatat oleh: <b>${item.user || 'Sistem'}</b>
          </div>
        </div>
      </div>
    `;
  }).join('');

  modal.classList.add('active');
}

// Open Modal: Preview Official PO Document
function openPreviewPODocModal(poId, docId) {
  const modal = document.getElementById('modalPreviewPODoc');
  const body = document.getElementById('previewPODocBody');
  const titleEl = document.getElementById('previewPODocTitle');
  if (!modal || !body) return;

  const data = getPORecapData();
  const po = data.find(p => p.id === poId);
  if (!po) return;

  const doc = (po.documents || []).find(d => d.id === docId);
  if (!doc) return;

  activePreviewPODocObj = { po, doc };

  if (titleEl) {
    titleEl.innerHTML = `<i class="fa-solid fa-file-contract" style="color: #a78bfa;"></i> Pratinjau Berkas: ${doc.title}`;
  }

  body.innerHTML = `
    <!-- Top Metadata Card -->
    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px 18px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
      <div>
        <div style="font-size: 11px; text-transform: uppercase; font-weight: 700; color: #64748b;">PURCHASE ORDER & REVISI</div>
        <div style="font-size: 15px; font-weight: 800; color: #0f172a;">${po.poNumber} · ${po.customer}</div>
      </div>
      <div style="display: flex; gap: 8px; align-items: center;">
        <span class="po-so-tag">SO: ${po.soNumber || '-'}</span>
        <span style="background: #ede9fe; color: #7c3aed; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 6px;">${doc.revision || 'Rev 0'}</span>
        <span class="badge-po badge-po-complete">${doc.status || 'Verified'}</span>
      </div>
    </div>

    <!-- Official Simulated Document Sheet with Header & Verification Stamp -->
    <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 32px 28px; box-shadow: 0 8px 24px rgba(0,0,0,0.08); position: relative; min-height: 420px; font-family: 'Plus Jakarta Sans', sans-serif;">
      
      <!-- Watermark Quality Control Verification Stamp -->
      <div style="position: absolute; top: 25px; right: 25px; border: 3px solid #059669; border-radius: 8px; padding: 8px 16px; color: #059669; font-weight: 900; font-size: 12px; transform: rotate(-6deg); letter-spacing: 1px; text-transform: uppercase; text-align: center; background: rgba(236, 253, 245, 0.85); box-shadow: 0 2px 8px rgba(5, 150, 105, 0.15);">
        ✓ TERVERIFIKASI & DIARSIPKAN<br>
        <span style="font-size: 8px; font-weight: 700;">PT SYMPHOS ELECTRIC — SOP PR/MK.02 REV.03</span>
      </div>

      <!-- Company Letterhead -->
      <div style="display: flex; align-items: center; gap: 14px; border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 20px;">
        <img src="assets/weltraf_logo_white.png" alt="Weltraf" style="height: 38px; background: #0b132b; padding: 4px 8px; border-radius: 6px;">
        <div>
          <div style="font-weight: 900; font-size: 15px; color: #0f172a; letter-spacing: 0.5px;">PT SYMPHOS ELECTRIC</div>
          <div style="font-size: 10px; color: #475569; font-weight: 600;">MANUFACTURER OF POWER & DISTRIBUTION TRANSFORMERS</div>
          <div style="font-size: 9px; color: #94a3b8;">Jl. Raya Mercedes Benz, Wanaherang, Gunung Putri, Bogor - Jawa Barat | www.weltraf.com</div>
        </div>
      </div>

      <!-- Document Title & Header Info -->
      <div style="text-align: center; margin-bottom: 24px;">
        <h2 style="font-size: 16px; font-weight: 900; color: #0f172a; margin: 0 0 4px 0; text-transform: uppercase; letter-spacing: 0.5px;">
          ARSIP BERKAS: ${doc.type.toUpperCase()}
        </h2>
        <div style="font-size: 11px; color: #64748b; font-weight: 600;">
          NO. DOKUMEN: <b>${doc.id}</b> | NO. PO: <b>${po.poNumber}</b> | NO. SO: <b>${po.soNumber || '-'}</b>
        </div>
      </div>

      <!-- Document Metadata Grid -->
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 20px; font-size: 11px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
        <div>• Nama Pelanggan: <b>${po.customer}</b></div>
        <div>• Nomor Sales Order: <b>${po.soNumber || '-'}</b></div>
        <div>• Nama File: <b>${doc.title}</b></div>
        <div>• Nomor Revisi: <b>${doc.revision || 'Rev 0'}</b></div>
        <div>• Tanggal PO Pelanggan: <b>${formatIndonesianDate(po.poDate)}</b></div>
        <div>• Tanggal Upload: <b>${formatIndonesianDate(doc.uploadedAt ? doc.uploadedAt.split('T')[0] : po.poDate)}</b></div>
        <div>• Ukuran Berkas: <b>${doc.size}</b></div>
        <div>• Petugas Upload: <b>${doc.uploadedBy || 'Staff Doc Control'}</b></div>
      </div>

      ${doc.notes ? `
        <div style="border-left: 3px solid #7c3aed; background: #f5f3ff; padding: 10px 14px; border-radius: 0 8px 8px 0; font-size: 11px; color: #4c1d95; margin-bottom: 20px;">
          <strong>Catatan Dokumen / Revisi:</strong><br>${doc.notes}
        </div>
      ` : ''}

      <!-- Document Body Summary / Simulated View -->
      <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 20px; background: #ffffff; text-align: center; margin-bottom: 24px;">
        <i class="fa-solid fa-file-pdf" style="font-size: 48px; color: #dc2626; margin-bottom: 10px;"></i>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a;">${doc.title}</div>
        <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Berkas arsip digital resmi PT Symphos Electric telah terenkripsi dan tersimpan di Document Control Cloud Repository.</div>
      </div>

      <!-- Signatures Footer -->
      <div style="border-top: 1px dashed #cbd5e1; padding-top: 16px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 10px; color: #64748b;">
        <div>
          <div>Digital Hash: <code>${Math.random().toString(36).substring(2, 12).toUpperCase()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}</code></div>
          <div>SOP PR/MK.02 Rev.03 — Quality Control Archival Verification</div>
        </div>
        <div style="text-align: right;">
          <div>Diverifikasi oleh Document Controller</div>
          <div style="font-weight: 800; font-size: 12px; color: #0f172a; margin-top: 4px;">Ir. Bambang Triwahyudi</div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

// Real File Download Handler for Active Preview Document
function downloadActivePODoc() {
  if (!activePreviewPODocObj) return;
  const { po, doc } = activePreviewPODocObj;
  downloadPODocFile(po.id, doc.id);
}

// Download PO Document File (Real Blob Download)
function downloadPODocFile(poId, docId) {
  const data = getPORecapData();
  const po = data.find(p => p.id === poId);
  if (!po) return;
  const doc = (po.documents || []).find(d => d.id === docId);
  if (!doc) return;

  const fileName = doc.title || `${doc.type}_${po.poNumber}.pdf`;

  // Create simulated or real text/pdf blob
  const fileContent = `========================================================================\nPT SYMPHOS ELECTRIC INDONESIA - DOCUMENT CONTROL REPOSITORY\nSOP PR/MK.02 REV.03 - REKAPITULASI PURCHASE ORDER & DOKUMEN PROYEK\n========================================================================\n\nNomor PO       : ${po.poNumber}\nCustomer       : ${po.customer}\nNomor SO       : ${po.soNumber || '-'}\nJudul Dokumen  : ${doc.title}\nJenis Dokumen  : ${doc.type}\nRevisi         : ${doc.revision || 'Rev 0'}\nStatus         : ${doc.status || 'Verified'}\nDiunggah Oleh  : ${doc.uploadedBy || 'Staff'}\nTanggal Upload : ${doc.uploadedAt}\nKeterangan     : ${doc.notes || '-'}\n\n[FILE ASLI TERENKRIPSI DAN TERSIMPAN DI SISTEM SYMTRAFLOW ERP]\n`;
  const blob = new Blob([fileContent], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`📥 Mengunduh berkas "${fileName}"...`);
}

// Print Document Preview Sheet
function printPODocPreview() {
  window.print();
}

// Export All PO Rekap Data to Excel / CSV (PR/MK.02 Rev.03)
function exportPORecapToExcel() {
  const data = getPORecapData();
  if (data.length === 0) {
    showToast('⚠️ Tidak ada data Purchase Order untuk diekspor!');
    return;
  }

  const csvRows = [
    // Header Row
    [
      'ID Rekap',
      'Nomor Purchase Order',
      'Tanggal PO',
      'Nama Customer',
      'Nomor SO',
      'Spesifikasi / Judul Proyek',
      'Status PO',
      'Kelengkapan (%)',
      'Jumlah Berkas',
      '1. PO Asli',
      '2. Form Isian Sales (FIS)',
      '3. Sales Order (SO)',
      '4. NPWP / Legalitas',
      '5. Kontrak / SPK',
      '6. Approval Drawing',
      '7. Time Schedule',
      '8. DOI / ITP',
      '9. FAT Report',
      '10. Surat Jalan (DO/BAST)',
      'Catatan / Keterangan',
      'Terakhir Diperbarui'
    ]
  ];

  data.forEach(po => {
    const comp = calculatePOCompleteness(po);

    const checkDoc = (label) => {
      const found = (po.documents || []).find(d => (d.type || '').toLowerCase() === label.toLowerCase());
      return found ? `ADA (${found.revision || 'Rev 0'})` : 'BELUM ADA';
    };

    csvRows.push([
      `"${po.id}"`,
      `"${po.poNumber}"`,
      `"${po.poDate}"`,
      `"${po.customer}"`,
      `"${po.soNumber || '-'}"`,
      `"${(po.projectTitle || '').replace(/"/g, '""')}"`,
      `"${po.status}"`,
      `"${comp.percent}%"`,
      `"${comp.totalDocs}"`,
      `"${checkDoc('Purchase Order')}"`,
      `"${checkDoc('Form Isian Sales')}"`,
      `"${checkDoc('Sales Order')}"`,
      `"${checkDoc('NPWP')}"`,
      `"${checkDoc('Kontrak')}"`,
      `"${checkDoc('Approval Drawing')}"`,
      `"${checkDoc('Time Schedule')}"`,
      `"${checkDoc('DOI')}"`,
      `"${checkDoc('FAT Report')}"`,
      `"${checkDoc('Surat Jalan')}"`,
      `"${(po.notes || '').replace(/"/g, '""')}"`,
      `"${formatIndonesianDate(po.updatedAt ? po.updatedAt.split('T')[0] : po.createdAt)}"`
    ]);
  });

  // Generate CSV with UTF-8 BOM so Excel opens accents and characters properly
  const csvContent = '\uFEFF' + csvRows.map(e => e.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Rekapitulasi_Purchase_Order_Symphos_Electric_PR_MK_02_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('📊 Berhasil mengekspor Rekapitulasi Purchase Order (PO) ke Excel/CSV!');
}

// Export Single PO Dossier Checklist
function exportSinglePODossier() {
  if (!activeDossierPO) return;
  const po = activeDossierPO;
  const comp = calculatePOCompleteness(po);

  const csvRows = [
    ['DOSSIER KELENGKAPAN PURCHASE ORDER - PT SYMPHOS ELECTRIC'],
    ['STANDAR PROSEDUR SOP PR/MK.02 REV.03'],
    [''],
    ['Nomor PO', `"${po.poNumber}"`],
    ['Customer', `"${po.customer}"`],
    ['Nomor Sales Order', `"${po.soNumber || '-'}"`],
    ['Tanggal PO', `"${po.poDate}"`],
    ['Status PO', `"${po.status}"`],
    ['Tingkat Kelengkapan', `"${comp.percent}% (${comp.count}/${comp.totalMandatory} Dokumen Wajib)"`],
    ['Keterangan', `"${(po.notes || '').replace(/"/g, '""')}"`],
    [''],
    ['No', 'Jenis Dokumen (PR/MK.02)', 'Sifat', 'Status Berkas', 'Nama File', 'Revisi', 'Ukuran', 'Diunggah Oleh', 'Tanggal Upload']
  ];

  PO_STANDARD_DOC_TYPES.forEach((std, idx) => {
    const doc = (po.documents || []).find(d => (d.type || '').toLowerCase() === std.label.toLowerCase());
    csvRows.push([
      idx + 1,
      `"${std.name}"`,
      `"${std.mandatory ? 'WAJIB' : 'OPSIONAL'}"`,
      `"${doc ? 'TERUNGGAH' : 'BELUM DIUNGGAH'}"`,
      `"${doc ? doc.title : '-'}"`,
      `"${doc ? (doc.revision || 'Rev 0') : '-'}"`,
      `"${doc ? doc.size : '-'}"`,
      `"${doc ? (doc.uploadedBy || 'Staff') : '-'}"`,
      `"${doc ? formatIndonesianDate(doc.uploadedAt ? doc.uploadedAt.split('T')[0] : '') : '-'}"`
    ]);
  });

  const csvContent = '\uFEFF' + csvRows.map(e => e.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Dossier_${po.poNumber.replace(/\s+/g, '_')}_PR_MK_02.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`📊 Berhasil mengekspor Dossier Dokumen PO ${po.poNumber}!`);
}

// Utility: Format Indonesian Date String
function formatIndonesianDate(dateStr) {
  if (!dateStr) return '-';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

// Utility: Format Relative Time
function formatRelativeTime(dateIso) {
  if (!dateIso) return 'Baru saja';
  try {
    const diffMs = Date.now() - new Date(dateIso).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 2) return 'Baru saja';
    if (diffMins < 60) return `${diffMins} menit lalu`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} jam lalu`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 30) return `${diffDays} hari lalu`;
    return formatIndonesianDate(dateIso.split('T')[0]);
  } catch (e) {
    return 'Baru saja';
  }
}

// Initializer for PO Module
function initPORecapModule() {
  getPORecapData();
  switchDocControlTab('po');
}

function triggerQuickReportDownload(type) {
  const names = {
    'harian': 'Laporan_Harian_Produksi_Trafo.pdf',
    'bulanan': 'Laporan_Bulanan_Fabrikasi_Trafo.xlsx',
    'fat': 'Rekapitulasi_FAT_Test_Industri.pdf'
  };
  const fileName = names[type] || 'Laporan_Produksi.pdf';
  showToast(`📄 Mempersiapkan unduhan "${fileName}"...`);
  setTimeout(() => {
    showToast(`✅ Berhasil mengunduh "${fileName}"!`);
  }, 1000);
}

// =========================================================================
// RIWAYAT PRODUKSI & AUDIT TRAIL LOG SYSTEM
// =========================================================================

const defaultProductionHistoryLogs = [];

function getProductionHistoryLogs() {
  try {
    const raw = localStorage.getItem('SYMTRAFLOW_HISTORY_LOGS');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(l => {
          const c = (l.customer || '').toUpperCase();
          const u = (l.unitId || '').toUpperCase();
          const s = (l.soNumber || '').toUpperCase();
          return !c.includes('PERTAMINA') && !c.includes('PUPUK') && !c.includes('KALTIM') && !c.includes('PLN') && !u.includes('PTM') && !u.includes('PKT') && !u.includes('PLN') && !s.includes('PTM') && !s.includes('PKT') && !s.includes('PLN');
        });
      }
    }
  } catch (e) {
    console.error('Failed reading history logs', e);
  }
  return defaultProductionHistoryLogs;
}

function saveProductionHistoryLogs(logs) {
  try {
    localStorage.setItem('SYMTRAFLOW_HISTORY_LOGS', JSON.stringify(logs));
  } catch (e) {
    console.error('Failed saving history logs', e);
  }
}

function addProductionHistoryLog(log) {
  const logs = getProductionHistoryLogs();
  logs.unshift(log);
  saveProductionHistoryLogs(logs);
}

// Render dedicated Riwayat Produksi View (Hanya Arsip Proyek PT Fabrikasi)
function renderRiwayatProduksiView() {
  if (typeof renderCompletedPTProjectsHistory === 'function') {
    renderCompletedPTProjectsHistory();
  }
  updateRiwayatKPICounters();
}

// Update KPI Counters for Riwayat Produksi
function updateRiwayatKPICounters() {
  const completed = getPTProjectsFromUnitsData().filter(pt => {
    const totalUnits = pt.units.length;
    const selesai = pt.units.filter(isUnitDone).length;
    return totalUnits > 0 && selesai === totalUnits;
  });

  const totalUnitsSelesai = completed.reduce((acc, pt) => acc + pt.units.length, 0);

  // Update PT count in all relevant elements
  document.querySelectorAll('.kpi-riwayat-pt-count').forEach(el => {
    el.innerText = completed.length;
  });
  const elMonPT = document.getElementById('monKpiRiwayatTotalPT');
  const elViewPT = document.getElementById('kpiRiwayatTotalProjects');
  if (elMonPT) elMonPT.innerText = completed.length;
  if (elViewPT) elViewPT.innerText = completed.length;

  // Update completed unit count in all relevant elements
  document.querySelectorAll('.kpi-riwayat-unit-count').forEach(el => {
    el.innerText = totalUnitsSelesai;
  });
  const elMonUnit = document.getElementById('monKpiRiwayatSelesai');
  const elViewUnit = document.getElementById('kpiRiwayatSelesai');
  if (elMonUnit) elMonUnit.innerText = totalUnitsSelesai;
  if (elViewUnit) elViewUnit.innerText = totalUnitsSelesai;
}

// Filter Archived PT Projects in Riwayat Produksi
function filterArchivedPTProjects(scope = 'all') {
  let query = '';
  if (scope === 'mon') {
    query = (document.getElementById('monSearchArchivedPT')?.value || '').toLowerCase().trim();
  } else if (scope === 'view') {
    query = (document.getElementById('viewSearchArchivedPT')?.value || '').toLowerCase().trim();
  } else {
    query = (document.getElementById('monSearchArchivedPT')?.value || document.getElementById('viewSearchArchivedPT')?.value || '').toLowerCase().trim();
  }

  const allCompleted = getPTProjectsFromUnitsData().filter(pt => {
    const totalUnits = pt.units.length;
    const selesai = pt.units.filter(isUnitDone).length;
    return totalUnits > 0 && selesai === totalUnits;
  });

  if (!query) {
    renderCompletedPTProjectsHistory(allCompleted);
    return;
  }

  const filtered = allCompleted.filter(pt => {
    const matchPT = (pt.pt && pt.pt.toLowerCase().includes(query)) ||
                    (pt.ptShort && pt.ptShort.toLowerCase().includes(query)) ||
                    (pt.project && pt.project.toLowerCase().includes(query)) ||
                    (pt.contract && pt.contract.toLowerCase().includes(query));
    const matchUnits = pt.units && pt.units.some(u =>
      (u.unitId && u.unitId.toLowerCase().includes(query)) ||
      (u.capacity && u.capacity.toLowerCase().includes(query)) ||
      (u.soNumber && u.soNumber.toLowerCase().includes(query)) ||
      (u.pic && u.pic.toLowerCase().includes(query))
    );
    return matchPT || matchUnits;
  });

  renderCompletedPTProjectsHistory(filtered);
}

// Render Riwayat Audit Trail Table (Stub for backward compatibility)
function renderRiwayatTable(filteredLogs = null) {
  const tbody = document.getElementById('riwayatTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
}

// Render Arsip Unit Selesai Table (Stub for backward compatibility)
function renderRiwayatArsipTable() {
  const tbody = document.getElementById('riwayatArsipTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
}

// Filter Riwayat Logs by Search input (Stub for backward compatibility)
function filterRiwayatLogs() {
  // Audit trail log section has been removed; query routed to filterArchivedPTProjects if applicable
  filterArchivedPTProjects();
}

// Export Riwayat Produksi (CSV / PDF) - Exports Archived PT Projects
function exportRiwayatProduksi(type) {
  if (type === 'pdf') {
    window.print();
    return;
  }

  const completed = getPTProjectsFromUnitsData().filter(pt => {
    const totalUnits = pt.units.length;
    const selesai = pt.units.filter(isUnitDone).length;
    return totalUnits > 0 && selesai === totalUnits;
  });

  const csvRows = [
    ['Perusahaan PT', 'Proyek', 'No Kontrak', 'No Unit', 'Kapasitas', 'Tgl Pesan', 'Target Selesai', 'PIC / Operator', 'Status']
  ];

  completed.forEach(pt => {
    pt.units.forEach(u => {
      csvRows.push([
        `"${(pt.pt || '').replace(/"/g, '""')}"`,
        `"${(pt.project || '').replace(/"/g, '""')}"`,
        `"${(pt.contract || '').replace(/"/g, '""')}"`,
        `"${(u.unitId || '').replace(/"/g, '""')}"`,
        `"${(u.capacity || '').replace(/"/g, '""')}"`,
        `"${u.orderDate || ''}"`,
        `"${u.targetDate || ''}"`,
        `"${(u.pic || '').replace(/"/g, '""')}"`,
        `"100% Selesai"`
      ]);
    });
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Arsip_Proyek_PT_Symtraflow_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('📊 Berhasil mengekspor Arsip Proyek PT ke CSV!');
}

/* ==========================================================================
   REALTIME SYNCHRONIZATION LISTENERS (MONITORING PORTAL)
   ========================================================================== */
if (typeof window.SymtraSync !== 'undefined') {
  // Listen to Admin Account & Permission Updates
  window.SymtraSync.subscribe('users', (admins) => {
    const current = window.SymtraSync.getCurrentAuthUser();
    if (current) {
      const updatedMatch = admins.find(a => a.id === current.id || a.username.toLowerCase() === current.username.toLowerCase());
      if (updatedMatch) {
        current.role = updatedMatch.role;
        current.permissions = updatedMatch.permissions;
        sessionStorage.setItem('SYMTRAFLOW_AUTH_USER', JSON.stringify(current));
      }

      const navRole = document.querySelector('.user-nav-role');
      if (navRole) {
        const isSuper = current.role === 'Super Admin' || current.permissions?.all;
        const tag = isSuper ? '<span style="font-size:9px; background:#e11d48; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">SUPER</span>' :
                    (current.permissions?.proyek_edit && !current.permissions?.produksi_edit ? '<span style="font-size:9px; background:#2563eb; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">SO ONLY</span>' :
                    (!current.permissions?.proyek_edit && current.permissions?.produksi_edit ? '<span style="font-size:9px; background:#f59e0b; color:#fff; padding:1px 6px; border-radius:3px; margin-left:4px; font-weight:700;">PRODUKSI ONLY</span>' : ''));
        navRole.innerHTML = `${current.role} ${tag}`;
      }
      updateRoleBasedUIVisibility(current);
    }
    showToast('⚡ Realtime: Data Akun & Hak Akses Admin disinkronkan!');
  });

  // Listen to Master Data Updates (Customer, Trafo, Proses, Material, PIC)
  window.SymtraSync.subscribe('master', (data) => {
    syncStagesFromMaster();

    // If master modal is currently open, refresh it
    const masterModal = document.getElementById('modalMasterData');
    if (masterModal && masterModal.classList.contains('active')) {
      const titleText = (document.getElementById('masterModalTitle')?.innerText || '').toLowerCase();
      if (titleText.includes('pelanggan')) openMasterModal('pelanggan');
      else if (titleText.includes('trafo')) openMasterModal('trafo');
      else if (titleText.includes('proses')) openMasterModal('proses');
      else if (titleText.includes('material')) openMasterModal('material');
      else if (titleText.includes('pic')) openMasterModal('pic');
    }

    if (typeof populateStepperOrderSelector === 'function') populateStepperOrderSelector();
    if (typeof selectedOrder !== 'undefined' && selectedOrder && typeof renderStepper === 'function') {
      renderStepper(selectedOrder);
    }
    if (typeof renderPTProjects === 'function') renderPTProjects();
    if (typeof renderProyekTable === 'function') renderProyekTable();
    if (typeof renderERPProduksiTable === 'function') renderERPProduksiTable();
    if (typeof renderERPSalesOrdersTable === 'function') renderERPSalesOrdersTable();

    showToast('⚡ Realtime: Master Data & Tahapan Proses disinkronkan dari Portal Admin!');
  });

  // Listen to Production Data Updates across browser windows/tabs
  window.SymtraSync.subscribe('production', (payload) => {
    if (typeof reloadProductionDataFromStorage === 'function') {
      reloadProductionDataFromStorage();
    }
  });
}

/* ==========================================================================
   ROLE-BASED VISIBILITY ACCESS CONTROL (RBAC)
   Super Admin: Full access including Master Data & Portal Admin
   Other Admins (Admin Produksi, Admin Proyek SO, dll): Master Data & Portal Admin hidden
   ========================================================================== */

function isUserSuperAdmin(user) {
  if (!user) {
    try {
      user = JSON.parse(sessionStorage.getItem('SYMTRAFLOW_AUTH_USER') || 'null');
    } catch(e) {}
  }
  if (!user) return false;
  const role = (user.role || '').toLowerCase();
  const preset = (user.rolePreset || '').toLowerCase();
  return role.includes('super') || preset === 'superadmin' || user.permissions?.all === true;
}

function updateRoleBasedUIVisibility(user) {
  const isSuper = isUserSuperAdmin(user);

  // 1. Sidebar Master Data Button
  const menuMasterData = document.getElementById('menuMasterData');
  if (menuMasterData) {
    menuMasterData.style.display = isSuper ? 'flex' : 'none';
  }

  // 2. Sidebar Portal Admin & Master Link
  const menuAdminPortal = document.getElementById('menuAdminPortal');
  if (menuAdminPortal) {
    menuAdminPortal.style.display = isSuper ? 'flex' : 'none';
  }

  // 3. Top Navbar "Kelola Admin & Master" Button
  const btnPortalAdminNav = document.querySelectorAll('.btn-portal-admin-nav');
  btnPortalAdminNav.forEach(btn => {
    btn.style.display = isSuper ? 'inline-flex' : 'none';
  });

  // If currently on master-data and not super admin, redirect to dashboard
  const viewMaster = document.getElementById('viewMasterData');
  if (!isSuper && viewMaster && viewMaster.classList.contains('active')) {
    switchMainTab('dashboard');
  }
}

/* ==========================================================================
   FACTORY ACCEPTANCE TEST (FAT) CALENDAR & SCHEDULING SYSTEM
   ========================================================================== */

let fatCurrentDate = new Date(2026, 9, 20); // October 20, 2026
let fatCurrentView = 'grid';

const defaultFatSchedules = [];

const FAT_STORAGE_KEY = 'SYMTRAFLOW_FAT_SCHEDULES_V3';

function getFatSchedules() {
  let list = null;
  try {
    const raw = localStorage.getItem(FAT_STORAGE_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed;
    }
  } catch(e) {}

  // If not found in V3, check legacy storage and migrate user additions or fall back
  if (!list) {
    try {
      const legacyRaw = localStorage.getItem('SYMTRAFLOW_FAT_SCHEDULES');
      if (legacyRaw) {
        const legacyParsed = JSON.parse(legacyRaw);
        if (Array.isArray(legacyParsed)) {
          const customUserItems = legacyParsed.filter(it => it && it.id && !it.id.startsWith('FAT-2026-'));
          if (customUserItems.length > 0) {
            list = [...defaultFatSchedules, ...customUserItems];
          }
        }
      }
    } catch(e) {}
  }

  if (!list) {
    list = defaultFatSchedules;
    saveFatSchedules(list);
  }

  return list.map(item => ({
    ...item,
    startDate: item.startDate || item.date,
    endDate: item.endDate || item.startDate || item.date
  }));
}

function saveFatSchedules(list) {
  try {
    if (window.SymtraGlobalSync) {
      window.SymtraGlobalSync.save(FAT_STORAGE_KEY, list, 'Pembaruan jadwal FAT');
      localStorage.setItem('SYMTRAFLOW_FAT_SCHEDULES', JSON.stringify(list));
    } else {
      localStorage.setItem(FAT_STORAGE_KEY, JSON.stringify(list));
      localStorage.setItem('SYMTRAFLOW_FAT_SCHEDULES', JSON.stringify(list));
    }
    if (typeof broadcastSync === 'function') {
      broadcastSync('FAT_SCHEDULES_UPDATED', list);
    }
  } catch(e) {}
}

function initFatCalendar() {
  renderFatCalendar();
}

function changeFatMonth(delta) {
  fatCurrentDate.setMonth(fatCurrentDate.getMonth() + delta);
  renderFatCalendar();
}

function jumpFatToday() {
  fatCurrentDate = new Date(2026, 9, 20); // Sync to application present date
  renderFatCalendar();
}

function switchFatView(viewType) {
  fatCurrentView = viewType;
  const btnGrid = document.getElementById('btnFatGrid');
  const btnList = document.getElementById('btnFatList');
  const gridView = document.getElementById('fatGridView');
  const listView = document.getElementById('fatListView');

  if (viewType === 'grid') {
    if (btnGrid) btnGrid.classList.add('active');
    if (btnList) btnList.classList.remove('active');
    if (gridView) gridView.style.display = 'block';
    if (listView) listView.style.display = 'none';
  } else {
    if (btnGrid) btnGrid.classList.remove('active');
    if (btnList) btnList.classList.add('active');
    if (gridView) gridView.style.display = 'none';
    if (listView) listView.style.display = 'block';
  }
}

function renderFatCalendar() {
  const schedules = getFatSchedules();
  const year = fatCurrentDate.getFullYear();
  const month = fatCurrentDate.getMonth(); // 0-indexed

  // Month Display Label
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const displayEl = document.getElementById('fatCalMonthDisplay');
  if (displayEl) {
    displayEl.innerText = `${monthNames[month]} ${year}`;
  }

  // Filter values
  const bayFilter = (document.getElementById('fatFilterBay')?.value || 'all');
  const statusFilter = (document.getElementById('fatFilterStatus')?.value || 'all');

  const filtered = schedules.filter(item => {
    if (bayFilter !== 'all' && (item.bay || 'Test Bay 1') !== bayFilter) return false;
    if (statusFilter !== 'all' && (item.status || 'scheduled') !== statusFilter) return false;
    return true;
  });

  // Calculate Month Stats (based on current active month range overlap)
  const monthStartStr = `${year}-${String(month + 1).padStart(2, '0')}-01`;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const monthEndStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

  const currentMonthSchedules = schedules.filter(item => {
    const s = item.startDate || item.date;
    const e = item.endDate || item.startDate || item.date;
    return s <= monthEndStr && e >= monthStartStr;
  });

  const totalThisMonth = currentMonthSchedules.length;
  const passedCount = currentMonthSchedules.filter(s => s.status === 'passed').length;
  const inProgCount = currentMonthSchedules.filter(s => s.status === 'inprogress').length;
  const upcomingCount = currentMonthSchedules.filter(s => (s.status === 'scheduled' || !s.status)).length;

  const kpiTotal = document.getElementById('fatKpiTotal');
  const kpiPassed = document.getElementById('fatKpiPassed');
  const kpiInProg = document.getElementById('fatKpiInProg');
  const kpiUpcoming = document.getElementById('fatKpiUpcoming');

  if (kpiTotal) kpiTotal.innerText = totalThisMonth;
  if (kpiPassed) kpiPassed.innerText = passedCount;
  if (kpiInProg) kpiInProg.innerText = inProgCount;
  if (kpiUpcoming) kpiUpcoming.innerText = upcomingCount;

  // Render Calendar Grid (Continuous Multi-Day Spanning Week Row Matrix)
  const daysGrid = document.getElementById('fatCalendarDaysGrid');
  if (daysGrid) {
    daysGrid.innerHTML = '';

    // First day of current month (0=Sun, 1=Mon, ..., 6=Sat)
    const firstDayIndex = new Date(year, month, 1).getDay();
    // Convert to Monday-first (0=Mon, 1=Tue, ..., 6=Sun)
    const startOffset = (firstDayIndex === 0) ? 6 : (firstDayIndex - 1);

    // Days in current month
    const totalDays = new Date(year, month + 1, 0).getDate();
    // Days in previous month
    const prevMonthDays = new Date(year, month, 0).getDate();

    const matrixDays = [];

    // 1. Previous month trailing days
    for (let i = startOffset - 1; i >= 0; i--) {
      const prevDay = prevMonthDays - i;
      const prevMonth = (month === 0) ? 11 : (month - 1);
      const prevYear = (month === 0) ? (year - 1) : year;
      const dateStr = `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(prevDay).padStart(2, '0')}`;
      matrixDays.push({
        dateStr,
        dayNum: prevDay,
        isCurrentMonth: false,
        isToday: false
      });
    }

    // 2. Current month days
    for (let day = 1; day <= totalDays; day++) {
      const isToday = (year === 2026 && month === 9 && day === 20);
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      matrixDays.push({
        dateStr,
        dayNum: day,
        isCurrentMonth: true,
        isToday
      });
    }

    // 3. Next month leading days to complete full 7-day weeks
    const totalRenderedCells = matrixDays.length;
    const remainingCells = (7 - (totalRenderedCells % 7)) % 7;
    for (let d = 1; d <= remainingCells; d++) {
      const nextMonth = (month === 11) ? 0 : (month + 1);
      const nextYear = (month === 11) ? (year + 1) : year;
      const dateStr = `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      matrixDays.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: false,
        isToday: false
      });
    }

    // Group into 7-day week rows
    const weeks = [];
    for (let i = 0; i < matrixDays.length; i += 7) {
      weeks.push(matrixDays.slice(i, i + 7));
    }

    // Render each week row with continuous multi-day spanning bars
    weeks.forEach(week => {
      const weekStart = week[0].dateStr;
      const weekEnd = week[6].dateStr;

      const weekRow = document.createElement('div');
      weekRow.className = 'fat-cal-week-row';

      // Part A: Background 7-day cells
      let daysBgHtml = '<div class="fat-cal-week-days-bg">';
      week.forEach(dayInfo => {
        daysBgHtml += `
          <div class="fat-cal-day-cell ${!dayInfo.isCurrentMonth ? 'other-month' : ''} ${dayInfo.isToday ? 'is-today' : ''}">
            <div class="fat-day-header-row">
              <div style="display:flex; align-items:center; gap:4px;">
                <span class="fat-day-num">${dayInfo.dayNum}</span>
                ${dayInfo.isToday ? '<span class="fat-today-pill">HARI INI</span>' : ''}
              </div>
              <button type="button" class="fat-btn-add-day" onclick="openAddFatModal('${dayInfo.dateStr}')" title="Buat Jadwal FAT pada tanggal ini">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        `;
      });
      daysBgHtml += '</div>';

      // Part B: Events Spanning Layer
      const weekEvents = filtered.filter(ev => {
        const s = ev.startDate || ev.date;
        const e = ev.endDate || ev.startDate || ev.date;
        return s <= weekEnd && e >= weekStart;
      });

      // Sort by start date, then longer duration first
      weekEvents.sort((a, b) => {
        const aStart = a.startDate || a.date;
        const bStart = b.startDate || b.date;
        if (aStart !== bStart) return aStart.localeCompare(bStart);
        const aEnd = a.endDate || a.startDate || a.date;
        const bEnd = b.endDate || b.startDate || b.date;
        return bEnd.localeCompare(aEnd);
      });

      let eventsLayerHtml = '<div class="fat-cal-week-events">';
      weekEvents.forEach(ev => {
        const sDate = ev.startDate || ev.date;
        const eDate = ev.endDate || ev.startDate || ev.date;

        let colStart = 1;
        if (sDate > weekStart) {
          const idx = week.findIndex(d => d.dateStr === sDate);
          if (idx !== -1) colStart = idx + 1;
        }

        let colEnd = 7;
        if (eDate < weekEnd) {
          const idx = week.findIndex(d => d.dateStr === eDate);
          if (idx !== -1) colEnd = idx + 1;
        }

        const span = Math.max(1, colEnd - colStart + 1);
        const continuesLeft = (sDate < weekStart);
        const continuesRight = (eDate > weekEnd);

        let statusBadgeText = 'TERJADWAL';
        if (ev.status === 'passed') statusBadgeText = 'PASSED';
        else if (ev.status === 'inprogress') statusBadgeText = 'LIVE UJI';
        else if (ev.status === 'rescheduled') statusBadgeText = 'RESCHEDULE';

        const isMultiDay = (eDate && eDate !== sDate);
        const dateRangeShort = formatShortDateRange(sDate, eDate);

        eventsLayerHtml += `
          <div class="fat-event-bar status-${ev.status || 'scheduled'} ${continuesLeft ? 'continues-left' : ''} ${continuesRight ? 'continues-right' : ''}"
               style="grid-column: ${colStart} / span ${span};"
               onclick="showFatDetail('${ev.id}')"
               title="Jadwal FAT: ${ev.soNumber || ev.trafoId} · ${ev.client} (${ev.rating}) [${sDate} s/d ${eDate}]">
            <div class="fat-bar-content">
              ${continuesLeft ? '<span style="font-size:9px; opacity:0.8;"><i class="fa-solid fa-chevron-left"></i></span>' : ''}
              <span class="fat-bar-badge-icon"><i class="fa-solid fa-bolt"></i></span>
              <span class="fat-bar-so">${ev.soNumber || ev.trafoId}</span>
              <span class="fat-bar-divider">•</span>
              <span class="fat-bar-client">${ev.client}</span>
              <span class="fat-bar-rating">(${ev.rating})</span>
            </div>
            <div class="fat-bar-end">
              ${isMultiDay ? `<span class="fat-bar-date-pill"><i class="fa-regular fa-calendar-days"></i> ${dateRangeShort}</span>` : ''}
              ${continuesRight ? '<span style="font-size:9px; opacity:0.8;"><i class="fa-solid fa-chevron-right"></i></span>' : ''}
            </div>
          </div>
        `;
      });
      eventsLayerHtml += '</div>';

      weekRow.innerHTML = daysBgHtml + eventsLayerHtml;
      daysGrid.appendChild(weekRow);
    });
  }

  // Render Agenda / List Table
  renderFatAgendaTable(filtered);
}

function renderFatAgendaTable(items) {
  const tbody = document.getElementById('fatAgendaTableBody');
  if (!tbody) return;

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding:32px; color:#94a3b8;">
          <i class="fa-solid fa-calendar-xmark" style="font-size:32px; margin-bottom:8px; display:block;"></i>
          Tidak ada jadwal FAT yang sesuai dengan filter.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = items.map((ev, index) => {
    let statusChip = '';
    if (ev.status === 'passed') {
      statusChip = '<span class="fat-chip fat-chip-success"><i class="fa-solid fa-check"></i> Lolos FAT (Passed)</span>';
    } else if (ev.status === 'inprogress') {
      statusChip = '<span class="fat-chip fat-chip-warning"><i class="fa-solid fa-bolt"></i> Sedang Diuji (Live)</span>';
    } else if (ev.status === 'rescheduled') {
      statusChip = '<span class="fat-chip fat-chip-purple"><i class="fa-solid fa-arrow-rotate-right"></i> Rescheduled</span>';
    } else {
      statusChip = '<span class="fat-chip fat-chip-info"><i class="fa-regular fa-clock"></i> Terjadwal</span>';
    }

    const sDate = ev.startDate || ev.date;
    const eDate = ev.endDate || ev.startDate || ev.date;

    const sFormatted = new Date(sDate).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    const eFormatted = (eDate && eDate !== sDate)
      ? new Date(eDate).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
      : null;

    const dateDisplay = eFormatted
      ? `<div><strong style="color:#0f172a;">${sFormatted}</strong> s/d <strong style="color:#0f172a;">${eFormatted}</strong></div>`
      : `<div><strong style="color:#0f172a;">${sFormatted}</strong></div>`;

    return `
      <tr>
        <td style="font-weight:700; color:#64748b;">${index + 1}</td>
        <td>
          <div style="color:#0f172a; font-size:12px;"><i class="fa-regular fa-calendar-days" style="color:#2563eb; margin-right:6px;"></i>${dateDisplay}</div>
        </td>
        <td>
          <div style="font-weight:800; color:#1e293b; font-size:13px;"><i class="fa-solid fa-hashtag" style="color:#2563eb; font-size:11px; margin-right:3px;"></i>${ev.soNumber || '-'}</div>
        </td>
        <td>
          <div style="font-weight:700; color:#0f172a;"><i class="fa-regular fa-building" style="color:#64748b; margin-right:4px;"></i>${ev.client || '-'}</div>
        </td>
        <td>
          <span style="font-weight:700; color:#2563eb; background:#eff6ff; padding:3px 8px; border-radius:6px; font-size:12px; border:1px solid #bfdbfe;">
            <i class="fa-solid fa-bolt" style="margin-right:4px;"></i>${ev.rating || '-'}
          </span>
        </td>
        <td>${statusChip}</td>
        <td style="text-align:right;">
          <div style="display:inline-flex; gap:6px;">
            <button type="button" class="btn-primary" style="font-size:11px; padding:4px 9px;" onclick="showFatDetail('${ev.id}')" title="Buka Detail">
              <i class="fa-solid fa-eye"></i> Detail
            </button>
            <button type="button" class="btn-secondary" style="font-size:11px; padding:4px 9px;" onclick="openAddFatModal(null, '${ev.id}')" title="Edit Jadwal">
              <i class="fa-solid fa-pen-to-square"></i> Edit
            </button>
            <button type="button" class="btn-secondary" style="font-size:11px; padding:4px 9px; color:#ef4444; border-color:#fca5a5;" onclick="deleteFatSchedule('${ev.id}')" title="Hapus Jadwal">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function filterFatTable() {
  const query = (document.getElementById('fatSearchInput')?.value || '').toLowerCase();
  const rows = document.querySelectorAll('#fatAgendaTableBody tr');
  rows.forEach(r => {
    const text = r.innerText.toLowerCase();
    r.style.display = (!query || text.includes(query)) ? '' : 'none';
  });
}

function formatShortDateRange(sDate, eDate) {
  if (!sDate) return '';
  const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const parts1 = sDate.split('-');
  const d1 = parseInt(parts1[2], 10);
  const m1 = parseInt(parts1[1], 10) - 1;
  const monthStr1 = monthNamesShort[m1] || '';

  if (!eDate || sDate === eDate) {
    return `${d1} ${monthStr1}`;
  }

  const parts2 = eDate.split('-');
  const d2 = parseInt(parts2[2], 10);
  const m2 = parseInt(parts2[1], 10) - 1;
  const monthStr2 = monthNamesShort[m2] || '';

  if (m1 === m2) {
    return `${d1} - ${d2} ${monthStr1}`;
  }
  return `${d1} ${monthStr1} - ${d2} ${monthStr2}`;
}

let currentActiveFatDetailId = null;

function showFatDetail(fatId) {
  const schedules = getFatSchedules();
  const ev = schedules.find(s => s.id === fatId) || schedules[0];
  if (!ev) return;

  currentActiveFatDetailId = ev.id;

  const modalBody = document.getElementById('fatDetailModalBody');
  if (!modalBody) return;

  const sDate = ev.startDate || ev.date;
  const eDate = ev.endDate || ev.startDate || ev.date;
  const sFormatted = new Date(sDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const eFormatted = (eDate && eDate !== sDate)
    ? new Date(eDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : null;
  const dateFormatted = eFormatted ? `${sFormatted} s/d ${eFormatted}` : sFormatted;

  let statusBadge = '';
  if (ev.status === 'passed') {
    statusBadge = '<span style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:4px 12px; border-radius:999px; font-weight:800; font-size:12px;"><i class="fa-solid fa-circle-check"></i> LOLOS PENGUJIAN (PASSED)</span>';
  } else if (ev.status === 'inprogress') {
    statusBadge = '<span style="background:#fffbeb; color:#b45309; border:1px solid #fde68a; padding:4px 12px; border-radius:999px; font-weight:800; font-size:12px;"><i class="fa-solid fa-spinner fa-spin"></i> SEDANG BERLANGSUNG</span>';
  } else {
    statusBadge = '<span style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:4px 12px; border-radius:999px; font-weight:800; font-size:12px;"><i class="fa-solid fa-clock"></i> TERJADWAL RESMI</span>';
  }

  // Construct test results rows
  const tests = ev.testResults && ev.testResults.length > 0 ? ev.testResults : [
    { param: 'Pengukuran Tahanan Gulungan (Winding Resistance)', spec: 'Deviasi maks. 2%', val: 'Sesuai Standar', res: 'PASS' },
    { param: 'Pengukuran Rasio Tegangan & Vektor Grup (Dyn5)', spec: 'Toleransi 0.5%', val: 'Sesuai Standar', res: 'PASS' },
    { param: 'Uji Rugi-Rugi Tanpa Beban & Arus Beban Kosong (Po)', spec: 'SPLN D3.002-1', val: 'Sesuai Standar', res: 'PASS' },
    { param: 'Uji Rugi-Rugi Berbeban & Impedansi (Pk & Z%)', spec: 'IEC 60076-1', val: 'Sesuai Standar', res: 'PASS' },
    { param: 'Uji Tegangan Terapan (Separate Source AC Withstand)', spec: '50 kV / 1 Menit', val: 'Lolos Tanpa Flashover', res: 'PASS' },
    { param: 'Uji Tegangan Induksi (Induced Overvoltage Withstand)', spec: '2x Un pada 200 Hz / 60s', val: 'Lolos Tanpa Trip', res: 'PASS' },
    { param: 'Karakteristik Dielektrik Minyak Trafo (Breakdown)', spec: '>= 50 kV / 2.5mm', val: 'Lolos Standar', res: 'PASS' }
  ];

  const testsTableHtml = tests.map((t, idx) => `
    <tr>
      <td style="font-weight:700; color:#64748b; width:40px;">${idx + 1}</td>
      <td style="font-weight:700; color:#0f172a;">${t.param}</td>
      <td style="color:#475569; font-size:11px;">${t.spec}</td>
      <td style="font-weight:700; color:#1e293b;">${t.val}</td>
      <td>
        ${t.res === 'PASS' ? '<span style="background:#ecfdf5; color:#059669; padding:2px 8px; border-radius:4px; font-weight:800; font-size:10px;"><i class="fa-solid fa-check"></i> PASS</span>' :
          t.res === 'TESTING' ? '<span style="background:#fffbeb; color:#b45309; padding:2px 8px; border-radius:4px; font-weight:800; font-size:10px;"><i class="fa-solid fa-spinner fa-spin"></i> TESTING</span>' :
          '<span style="background:#f1f5f9; color:#64748b; padding:2px 8px; border-radius:4px; font-weight:700; font-size:10px;">PENDING</span>'}
      </td>
    </tr>
  `).join('');

  modalBody.innerHTML = `
    <!-- Top Summary Banner -->
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:16px 20px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        <div style="font-size:11px; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">BERITA ACARA UJI SERAH TERIMA PABRIK (FAT)</div>
        <div style="font-size:20px; font-weight:800; color:#0f172a; margin-top:2px;">${ev.soNumber || ev.trafoId}</div>
        <div style="font-size:13px; color:#2563eb; font-weight:700; margin-top:2px;"><i class="fa-regular fa-building" style="margin-right:4px;"></i>${ev.client}</div>
      </div>
      <div>${statusBadge}</div>
    </div>

    <!-- Metadata Grid -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px; margin-bottom:22px;">
      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
        <div style="font-size:10px; color:#64748b; font-weight:700;">PERIODE PELAKSANAAN</div>
        <div style="font-size:13px; font-weight:700; color:#0f172a; margin-top:3px;"><i class="fa-regular fa-calendar" style="color:#2563eb;"></i> ${dateFormatted}</div>
      </div>

      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
        <div style="font-size:10px; color:#64748b; font-weight:700;">NO. SALES ORDER (SO)</div>
        <div style="font-size:13px; font-weight:700; color:#0f172a; margin-top:3px;"><i class="fa-solid fa-hashtag" style="color:#2563eb;"></i> ${ev.soNumber || '-'}</div>
      </div>

      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
        <div style="font-size:10px; color:#64748b; font-weight:700;">KAPASITAS TRAFO</div>
        <div style="font-size:13px; font-weight:700; color:#0f172a; margin-top:3px;"><i class="fa-solid fa-bolt" style="color:#f59e0b;"></i> ${ev.rating || '-'}</div>
      </div>

      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
        <div style="font-size:10px; color:#64748b; font-weight:700;">PERUSAHAAN / PELANGGAN</div>
        <div style="font-size:13px; font-weight:700; color:#0f172a; margin-top:3px;"><i class="fa-regular fa-building" style="color:#10b981;"></i> ${ev.client || '-'}</div>
      </div>
    </div>

    <!-- Parameter Checklist Table -->
    <div style="margin-bottom:22px;">
      <div style="font-size:13px; font-weight:800; color:#0f172a; margin-bottom:10px; display:flex; align-items:center; gap:8px;">
        <i class="fa-solid fa-list-check" style="color:#2563eb;"></i> Parameter Pengujian Rutin & Khusus (FAT Protocol)
      </div>
      <div style="overflow-x:auto; border:1px solid #e2e8f0; border-radius:8px;">
        <table class="fat-table" style="font-size:11px;">
          <thead>
            <tr>
              <th style="width:40px;">No</th>
              <th>Nama Pengujian</th>
              <th>Standar / Toleransi</th>
              <th>Nilai Hasil Pengukuran</th>
              <th>Hasil</th>
            </tr>
          </thead>
          <tbody>
            ${testsTableHtml}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Notes & Witnesses Signatures -->
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:20px;">
      <div style="font-size:11px; font-weight:700; color:#475569; text-transform:uppercase;">CATATAN EVALUASI & KESIMPULAN:</div>
      <div style="font-size:12px; color:#1e293b; margin-top:4px; line-height:1.5;">${ev.notes || 'Pengujian berjalan lancar dan memenuhi seluruh klausul teknis SPLN & IEC 60076.'}</div>
    </div>

    <!-- Witness Signature Grid -->
    <div>
      <div style="font-size:12px; font-weight:800; color:#0f172a; margin-bottom:10px; text-transform:uppercase;">TIM SAKSI PENGUJIAN (WITNESSES & APPROVAL):</div>
      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:12px; text-align:center;">
        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
          <div style="font-size:10px; color:#64748b; font-weight:700;">SAKSI PIHAK PELANGGAN</div>
          <div style="font-family:'Courier New', monospace; font-size:14px; color:#2563eb; font-weight:800; margin:16px 0 10px 0;">[ DIGITAL SIGNED ]</div>
          <div style="font-size:12px; font-weight:800; color:#0f172a;">${ev.client || 'Pihak Pelanggan'}</div>
          <div style="font-size:10px; color:#64748b;">Witness & QA Inspector</div>
        </div>

        <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
          <div style="font-size:10px; color:#64748b; font-weight:700;">LEAD QC & FAT TEST ENGINEER</div>
          <div style="font-family:'Courier New', monospace; font-size:14px; color:#10b981; font-weight:800; margin:16px 0 10px 0;">[ DIGITAL SIGNED ]</div>
          <div style="font-size:12px; font-weight:800; color:#0f172a;">${ev.qcLead || 'Shevira Indraswari (QC Lead)'}</div>
          <div style="font-size:10px; color:#64748b;">Quality Control Dept.</div>
        </div>
      </div>
    </div>
  `;

  const modal = document.getElementById('modalFatDetail');
  if (modal) modal.classList.add('active');
}

function handleDeleteFromDetailModal() {
  if (currentActiveFatDetailId) {
    deleteFatSchedule(currentActiveFatDetailId);
  }
}

function handleEditFromDetailModal() {
  if (currentActiveFatDetailId) {
    const id = currentActiveFatDetailId;
    closeModal('modalFatDetail');
    openAddFatModal(null, id);
  }
}

function handleDeleteFromEditModal() {
  const editId = document.getElementById('fatScheduleEditId')?.value;
  if (editId) {
    deleteFatSchedule(editId);
  }
}

function openAddFatModal(targetDate, editId) {
  const modal = document.getElementById('modalFatSchedule');
  const title = document.getElementById('fatScheduleModalTitle');
  const editInput = document.getElementById('fatScheduleEditId');
  const btnDel = document.getElementById('btnFatDeleteInModal');

  const inSo = document.getElementById('fatFormSoNumber');
  const inRating = document.getElementById('fatFormRating');
  const inClient = document.getElementById('fatFormClient');
  const inStartDate = document.getElementById('fatFormStartDate');
  const inEndDate = document.getElementById('fatFormEndDate');

  if (editId) {
    const schedules = getFatSchedules();
    const item = schedules.find(s => s.id === editId);
    if (item) {
      if (title) title.innerHTML = '<i class="fa-solid fa-pen-to-square" style="color: #2563eb;"></i> Edit Jadwal FAT';
      if (editInput) editInput.value = item.id;
      if (inSo) inSo.value = item.soNumber || '';
      if (inRating) inRating.value = item.rating || '';
      if (inClient) inClient.value = item.client || '';
      if (inStartDate) inStartDate.value = item.startDate || item.date || '2026-10-20';
      if (inEndDate) inEndDate.value = item.endDate || item.startDate || item.date || '2026-10-20';
      if (btnDel) btnDel.style.display = 'inline-flex';
    }
  } else {
    if (title) title.innerHTML = '<i class="fa-solid fa-calendar-plus" style="color: #2563eb;"></i> Buat Jadwal FAT';
    if (editInput) editInput.value = '';
    if (inSo) inSo.value = '';
    if (inRating) inRating.value = '';
    if (inClient) inClient.value = '';
    const initialDate = targetDate || '2026-10-20';
    if (inStartDate) inStartDate.value = initialDate;
    if (inEndDate) inEndDate.value = initialDate;
    if (btnDel) btnDel.style.display = 'none';
  }

  if (modal) modal.classList.add('active');
}

function handleSaveFatSchedule(e) {
  e.preventDefault();
  const editId = document.getElementById('fatScheduleEditId')?.value;
  const soNumber = document.getElementById('fatFormSoNumber')?.value.trim();
  const rating = document.getElementById('fatFormRating')?.value.trim();
  const client = document.getElementById('fatFormClient')?.value.trim();
  const startDate = document.getElementById('fatFormStartDate')?.value;
  const endDate = document.getElementById('fatFormEndDate')?.value;

  if (!soNumber || !rating || !client || !startDate || !endDate) {
    showToast('⚠️ Mohon lengkapi seluruh isian form jadwal FAT!');
    return;
  }

  let sDate = startDate;
  let eDate = endDate;
  if (sDate > eDate) {
    sDate = endDate;
    eDate = startDate;
  }

  const schedules = getFatSchedules();

  if (editId) {
    const idx = schedules.findIndex(s => s.id === editId);
    if (idx !== -1) {
      schedules[idx] = {
        ...schedules[idx],
        soNumber,
        rating,
        client,
        startDate: sDate,
        endDate: eDate,
        date: sDate,
        trafoId: schedules[idx].trafoId || ('TRF-' + soNumber.replace(/[^a-zA-Z0-9]/g, '').slice(-6))
      };
      showToast(`✅ Jadwal FAT SO ${soNumber} berhasil diperbarui!`);
    }
  } else {
    const newId = 'FAT-' + Date.now().toString().slice(-6);
    schedules.push({
      id: newId,
      soNumber,
      rating,
      client,
      startDate: sDate,
      endDate: eDate,
      date: sDate,
      trafoId: 'TRF-' + (soNumber.replace(/[^a-zA-Z0-9]/g, '').slice(-6) || Math.floor(1000 + Math.random() * 9000)),
      time: '09:00',
      bay: 'Test Bay 1',
      status: 'scheduled',
      inspector: client,
      qcLead: 'Shevira Indraswari (QC Lead)',
      notes: `Jadwal FAT resmi untuk ${client} (SO: ${soNumber}) kapasitas ${rating}.`,
      testResults: [
        { param: 'Pengukuran Tahanan Gulungan (Winding Resistance)', spec: 'Deviasi maks. 2%', val: 'Sesuai Standar', res: 'PASS' },
        { param: 'Pengukuran Rasio Tegangan & Vektor Grup (Dyn5)', spec: 'Toleransi 0.5%', val: 'Sesuai Standar', res: 'PASS' },
        { param: 'Uji Rugi-Rugi Tanpa Beban & Arus Beban Kosong (Po)', spec: 'SPLN D3.002-1', val: 'Sesuai Standar', res: 'PASS' },
        { param: 'Uji Rugi-Rugi Berbeban & Impedansi (Pk & Z%)', spec: 'IEC 60076-1', val: 'Sesuai Standar', res: 'PASS' }
      ]
    });
    showToast(`✅ Jadwal FAT baru untuk SO ${soNumber} berhasil ditambahkan!`);
  }

  saveFatSchedules(schedules);
  closeModal('modalFatSchedule');
  renderFatCalendar();
}

function deleteFatSchedule(id) {
  const schedules = getFatSchedules();
  const item = schedules.find(s => s.id === id);
  const label = item ? (item.soNumber || item.trafoId || 'ini') : 'ini';

  if (!confirm(`Apakah Anda yakin ingin menghapus Jadwal FAT untuk SO: ${label}?\n\nData jadwal yang dihapus tidak dapat dikembalikan.`)) {
    return;
  }

  const updated = schedules.filter(s => s.id !== id);
  saveFatSchedules(updated);
  
  closeModal('modalFatDetail');
  closeModal('modalFatSchedule');
  currentActiveFatDetailId = null;

  renderFatCalendar();
  showToast(`🗑️ Jadwal FAT SO ${label} berhasil dihapus!`);
}

function printFatCertificate() {
  window.print();
}

function exportFatSingleReport() {
  showToast('📄 Berita Acara FAT sedang diunduh dalam format PDF...');
}

function exportFatSchedulePDF() {
  window.print();
}

/* ==========================================================================
   REALTIME SYNCHRONIZATION EVENT LISTENERS & LIFECYCLE REFRESH
   ========================================================================== */

// 1. Storage event listener for cross-tab realtime synchronization
window.addEventListener('storage', (event) => {
  if (event.key === 'SYMTRAFLOW_FAT_SCHEDULES_V3' || event.key === 'SYMTRAFLOW_FAT_SCHEDULES') {
    if (typeof renderFatCalendar === 'function') {
      renderFatCalendar();
    }
  }
});

// 2. BroadcastChannel subscriber for instant zero-latency cross-tab updates
if (typeof subscribeSync === 'function') {
  subscribeSync('general', (data) => {
    if (data && data.type === 'FAT_SCHEDULES_UPDATED') {
      if (typeof renderFatCalendar === 'function') {
        renderFatCalendar();
      }
    }
  });
}

// 3. Tab visibility & focus listener to guarantee fresh data when returning to tab
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && typeof renderFatCalendar === 'function') {
    renderFatCalendar();
  }
});

window.addEventListener('focus', () => {
  if (typeof renderFatCalendar === 'function') {
    renderFatCalendar();
  }
});



