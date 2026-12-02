let appState = {
  currentPage: 'beri-modal',
  activeFilter: 'all',
  businesses: [],
  mySupports: [],
  calcScheme: 'Mudharabah',
  calcCondition: 'profit',
  activeFundId: null
};

let reportChartInstance = null;

function rupiah(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function schemeBadgeText(scheme) {
  return scheme === 'Musyarakah'
    ? 'Modal Patungan 80:20 (Musyarakah)'
    : '100% Modal Pendana (Mudharabah)';
}

function initData() {
  try {
    const savedBiz = localStorage.getItem('rf_v4_biz');
    const savedSup = localStorage.getItem('rf_v4_sup');
    appState.businesses = savedBiz ? JSON.parse(savedBiz) : JSON.parse(JSON.stringify(DEFAULT_BUSINESSES));
    appState.mySupports = savedSup ? JSON.parse(savedSup) : [];
  } catch (e) {
    appState.businesses = JSON.parse(JSON.stringify(DEFAULT_BUSINESSES));
    appState.mySupports = [];
  }
}

function saveData() {
  try {
    localStorage.setItem('rf_v4_biz', JSON.stringify(appState.businesses));
    localStorage.setItem('rf_v4_sup', JSON.stringify(appState.mySupports));
  } catch (e) {}
}

function resetAllDemo() {
  localStorage.removeItem('rf_v4_biz');
  localStorage.removeItem('rf_v4_sup');
  initData();
  appState.activeFilter = 'all';
  renderAll();
  toast('Data simulasi berhasil dikembalikan ke kondisi awal.');
}

function toast(message) {
  const box = document.getElementById('toast-box');
  const item = document.createElement('div');
  item.className = 'pointer-events-auto bg-[#0F172A] text-white border border-sky-400/50 px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm flex items-center gap-2.5';
  item.innerHTML = `<i class="fa-solid fa-circle-check text-sky-400 text-base"></i><span>${message}</span>`;
  box.appendChild(item);
  setTimeout(() => item.remove(), 3800);
}
