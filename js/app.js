// NAVIGASI 3 MENU UTAMA
function switchPage(page) {
  appState.currentPage = page;
  ['beri-modal', 'ajukan-modal', 'cek-pengajuan'].forEach(p => {
    document.getElementById(`page-${p}`).classList.toggle('hidden', p !== page);
    const btn = document.getElementById(`menu-${p}`);
    if (p === page) {
      btn.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition flex items-center gap-2 relative';
    } else {
      btn.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-[#1D4ED8] transition flex items-center gap-2 relative';
    }
  });

  if (page === 'beri-modal') renderBeriModalPage();
  if (page === 'cek-pengajuan') renderAdminPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// FILTER PENCOCOKAN USAHA
function setFilter(filterKey) {
  appState.activeFilter = filterKey;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isActive = btn.dataset.filter === filterKey;
    btn.className = isActive
      ? 'filter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1D4ED8] text-white shadow-sm transition'
      : 'filter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 border border-blue-200 hover:bg-blue-50 transition';
  });
  renderBeriModalPage();
}

// =========================================================================
// RENDER TAB 1: BERI MODAL USAHA
// =========================================================================
function renderBeriModalPage() {
  let approved = appState.businesses.filter(b => b.status === 'approved');
  if (appState.activeFilter !== 'all') {
    approved = approved.filter(b => b.scheme === appState.activeFilter || b.category === appState.activeFilter);
  }

  const grid = document.getElementById('umkm-cards-grid');

  if (approved.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-blue-100 p-8 text-center text-slate-500 text-sm">
        Belum ada usaha pada kategori ini. Silakan pilih filter <strong>Semua Usaha</strong>.
      </div>
    `;
  } else {
    grid.innerHTML = approved.map(b => {
      const pct = Math.min(100, Math.round((b.collected / b.target) * 100));
      const isFull = b.collected >= b.target;
      const remaining = Math.max(0, b.target - b.collected);
      const isMus = b.scheme === 'Musyarakah';

      let statusDanaBadge = '';
      if (b.disbursed) {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fa-solid fa-circle-check"></i> Sudah Diterima Penuh (${b.transferRef})</span>`;
      } else if (isFull) {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-50 text-[#0284C7] border border-sky-200"><i class="fa-solid fa-paper-plane"></i> Terpenuhi 100% • Siap Cair</span>`;
      } else {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200"><i class="fa-solid fa-hourglass-half"></i> Menunggu sisa ${100 - pct}% sebelum cair</span>`;
      }

      return `
        <div class="bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden">
          <div class="p-5 sm:p-6 space-y-4">
            <!-- Jenis Kerja Sama & Kategori -->
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-[#1D4ED8]">${b.category}</span>
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${isMus ? 'bg-sky-100 text-[#0284C7]' : 'bg-indigo-50 text-indigo-700'}">
                ${schemeBadgeText(b.scheme)}
              </span>
            </div>

            <!-- Judul, Lokasi & Status Penyaluran -->
            <div>
              <h3 class="font-display font-bold text-lg text-[#0F172A]">${b.name}</h3>
              <p class="text-xs text-slate-500 mt-0.5"><i class="fa-solid fa-location-dot text-[#1D4ED8] mr-1"></i>${b.location} • Pemilik: ${b.owner}</p>
              <div class="mt-2">${statusDanaBadge}</div>
            </div>

            <!-- Rekening Tujuan UMKM (Tersamarkan) -->
            <div class="bg-[#F0F7FF] p-3 rounded-xl border border-blue-100 text-xs space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-slate-500 font-semibold">Rekening Tujuan Pencairan:</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Terverifikasi</span>
              </div>
              <p class="font-bold text-[#0F172A]">${b.bankShort} - **** ${b.accountLast4} a.n. ${b.accountHolder}</p>
              <p class="text-slate-600 pt-1 border-t border-blue-100/80"><strong>Tujuan:</strong> ${b.purpose}</p>
            </div>

            <!-- Info Angka Singkat -->
            <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div>
                <span class="text-[10px] text-slate-500 block">Target Modal</span>
                <strong class="font-display text-xs text-[#0F172A]">${rupiah(b.target)}</strong>
              </div>
              <div class="border-x border-slate-200">
                <span class="text-[10px] text-slate-500 block">Bagi Hasil</span>
                <strong class="font-display text-xs text-[#1D4ED8]">${b.ratioInv}% : ${b.ratioUmkm}%</strong>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 block">Tenor</span>
                <strong class="font-display text-xs text-[#0F172A]">${b.tenor} Bulan</strong>
              </div>
            </div>

            <!-- Progress Bar Dana Terkumpul -->
            <div>
              <div class="flex justify-between text-xs mb-1.5">
                <span class="text-slate-600">Terkumpul: <strong>${rupiah(b.collected)}</strong></span>
                <span class="font-extrabold text-[#1D4ED8]">${pct}%</span>
              </div>
              <div class="w-full h-2.5 bg-blue-100 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] rounded-full transition-all duration-300" style="width: ${pct}%"></div>
              </div>
              <p class="text-[11px] text-slate-400 mt-1">
                ${isFull ? 'Target pendanaan telah terpenuhi 100%' : `Kurang ${rupiah(remaining)} lagi sebelum dicairkan ke rekening UMKM`}
              </p>
            </div>
          </div>

          <!-- 2 Tombol Aksi Jelas -->
          <div class="p-4 bg-slate-50 border-t border-slate-100 space-y-2">
            ${isFull
              ? `<button disabled class="w-full py-2.5 px-4 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm cursor-default flex items-center justify-center gap-2">
                  <i class="fa-solid fa-circle-check"></i>
                  <span>Dana Sudah Terpenuhi 100%</span>
                </button>`
              : `<button onclick="openFundModal('${b.id}')" class="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm transition flex items-center justify-center gap-2">
                  <i class="fa-solid fa-hand-holding-dollar"></i>
                  <span>Ikut Patungan Modal</span>
                </button>`
            }
            <button onclick="openReportModal('${b.id}')" class="w-full py-2 px-4 rounded-xl bg-white hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 font-bold text-xs transition flex items-center justify-center gap-2">
              <i class="fa-solid fa-file-invoice-dollar"></i>
              <span>Lihat Belanja, Rekening & Laporan</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  renderMySupports();
}

function renderMySupports() {
  const total = appState.mySupports.reduce((s, item) => s + item.amount, 0);
  document.getElementById('my-total-support').textContent = rupiah(total);
  document.getElementById('my-count-support').textContent = `${appState.mySupports.length} Usaha UMKM didukung • 0% biaya tersembunyi`;

  const section = document.getElementById('supported-section');
  const list = document.getElementById('supported-list');

  if (appState.mySupports.length === 0) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  list.innerHTML = appState.mySupports.map(sup => {
    const biz = appState.businesses.find(b => b.id === sup.businessId);
    if (!biz) return '';
    return `
      <div class="p-4 rounded-xl bg-[#F0F7FF] border border-blue-200 flex items-center justify-between gap-3">
        <div>
          <strong class="text-sm text-[#0F172A] block">${biz.name}</strong>
          <span class="text-xs text-slate-600">Transfer VA Escrow: <strong class="text-[#1D4ED8]">${rupiah(sup.amount)}</strong></span>
          <span class="block text-[11px] text-slate-500 mt-0.5">Rek. Tujuan: ${biz.bankShort} - **** ${biz.accountLast4}</span>
        </div>
        <button onclick="openReportModal('${biz.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1D4ED8] text-xs font-bold hover:bg-blue-50 shrink-0">
          Cek Bukti
        </button>
      </div>
    `;
  }).join('');
}

// =========================================================================
// MODAL 1: IKUT PATUNGAN MODAL & PENYALURAN REKENING
// =========================================================================
function openFundModal(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  appState.activeFundId = id;

  const remaining = Math.max(100000, b.target - b.collected);
  document.getElementById('fm-scheme').textContent = schemeBadgeText(b.scheme);
  document.getElementById('fm-title').textContent = b.name;
  document.getElementById('fm-target-bank').textContent = `${b.bankName} - **** ${b.accountLast4} a.n. ${b.accountHolder}`;
  document.getElementById('fm-target-bank-short').textContent = `${b.bankShort} - **** ${b.accountLast4}`;
  document.getElementById('fm-va-number').textContent = b.vaNumber;

  document.getElementById('fm-amount-input').value = Math.min(1000000, remaining);
  document.getElementById('fm-remaining-text').textContent = `Sisa kebutuhan: ${rupiah(remaining)}`;

  const cb = document.getElementById('fm-risk-checkbox');
  cb.checked = false;
  toggleConfirmFundBtn();

  document.getElementById('fund-modal').classList.remove('hidden');
}

function closeFundModal() {
  document.getElementById('fund-modal').classList.add('hidden');
  appState.activeFundId = null;
}

function setQuickAmount(val) {
  const b = appState.businesses.find(item => item.id === appState.activeFundId);
  const remaining = b ? Math.max(100000, b.target - b.collected) : val;
  document.getElementById('fm-amount-input').value = Math.min(val, remaining);
}

function toggleConfirmFundBtn() {
  const checked = document.getElementById('fm-risk-checkbox').checked;
  const btn = document.getElementById('fm-confirm-btn');
  if (checked) {
    btn.disabled = false;
    btn.className = 'w-full py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm shadow-md cursor-pointer transition';
    btn.textContent = 'Simulasikan Transfer ke VA Escrow';
  } else {
    btn.disabled = true;
    btn.className = 'w-full py-3.5 rounded-xl bg-slate-300 text-slate-500 font-bold text-sm cursor-not-allowed transition';
    btn.textContent = 'Centang Kotak di Atas untuk Transfer ke VA Escrow';
  }
}

function confirmFundingAction() {
  const b = appState.businesses.find(item => item.id === appState.activeFundId);
  if (!b) return;
  const remaining = Math.max(0, b.target - b.collected);
  let amt = Number(document.getElementById('fm-amount-input').value) || 0;

  if (amt < 100000) {
    toast('Minimal nominal patungan simulasi adalah Rp 100.000.');
    return;
  }
  if (amt > remaining) {
    amt = remaining;
  }

  b.collected += amt;

  const existing = appState.mySupports.find(s => s.businessId === b.id);
  if (existing) {
    existing.amount += amt;
  } else {
    appState.mySupports.push({ businessId: b.id, amount: amt });
  }

  // Jika target terpenuhi 100%, otomatis cairkan ke rekening UMKM!
  if (b.collected >= b.target) {
    b.collected = b.target;
    b.disbursed = true;
    b.umkmConfirmed = true;
    b.transferRef = 'TRF-20261201-' + Math.floor(1000 + Math.random() * 9000);
    toast(`Target 100% tercapai! Dana otomatis disalurkan ke ${b.bankShort} - **** ${b.accountLast4} (Ref: ${b.transferRef}).`);
  } else {
    toast(`Transfer ${rupiah(amt)} ke ${b.vaNumber} berhasil dicatat!`);
  }

  saveData();
  closeFundModal();
  renderBeriModalPage();
}

// =========================================================================
// MODAL 2: LIHAT BELANJA, BUKTI REKENING & LAPORAN
// =========================================================================
function openReportModal(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;

  document.getElementById('rm-title').textContent = `${b.name} (${b.location})`;
  document.getElementById('rm-bank-info').textContent = `${b.bankName} - **** ${b.accountLast4}`;
  document.getElementById('rm-bank-holder').textContent = b.accountHolder;

  const pct = Math.min(100, Math.round((b.collected / b.target) * 100));
  const confirmBox = document.getElementById('rm-confirm-box');

  if (b.disbursed) {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-emerald-700">Sudah Diterima Penuh 100% oleh UMKM</span>`;
    document.getElementById('rm-transfer-ref').textContent = b.transferRef || 'TRF-20261201-9012';
    confirmBox.classList.add('hidden');
  } else if (pct >= 100) {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-[#0284C7]">Dana 100% Terkumpul • Menunggu Konfirmasi UMKM</span>`;
    document.getElementById('rm-transfer-ref').textContent = 'Proses Settlement Escrow';
    confirmBox.classList.remove('hidden');
    document.getElementById('rm-confirm-receive-btn').onclick = () => simulateUmkmConfirmReceive(b.id);
  } else {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-amber-700">Terkumpul ${pct}% • Menunggu sisa ${100 - pct}% sebelum dicairkan</span>`;
    document.getElementById('rm-transfer-ref').textContent = 'Belum dicairkan (Dana aman di VA Escrow)';
    confirmBox.classList.add('hidden');
  }

  // Bagian B: Rincian Penggunaan Modal
  document.getElementById('rm-shopping-table').innerHTML = b.shopping.map(s => `
    <tr>
      <td class="p-3 font-medium text-slate-800">${s.item}</td>
      <td class="p-3 text-right font-bold text-[#0F172A]">${rupiah(s.cost)}</td>
      <td class="p-3 text-center">
        ${s.verified
          ? '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-[#1D4ED8]"><i class="fa-solid fa-check-circle"></i> Terealisasi • Ada Nota</span>'
          : '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">Menunggu Pencairan Sisa</span>'
        }
      </td>
    </tr>
  `).join('');

  // Bagian C: Grafik Laporan Keuangan 3 Bulan Terakhir
  const lastIdx = b.omzet.length - 1;
  document.getElementById('rm-latest-metrics').innerHTML = `
    <div class="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
      <span class="text-[11px] text-slate-500 block">Pemasukan (${b.reportMonths[lastIdx]})</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-[#1D4ED8]">${rupiah(b.omzet[lastIdx])}</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
      <span class="text-[11px] text-slate-500 block">Pengeluaran Usaha</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-slate-700">${rupiah(b.biaya[lastIdx])}</strong>
    </div>
    <div class="bg-sky-50 p-3 rounded-xl border border-sky-200 text-center">
      <span class="text-[11px] text-slate-500 block">Keuntungan Bersih</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-[#0284C7]">${rupiah(b.untung[lastIdx])}</strong>
    </div>
  `;

  document.getElementById('report-modal').classList.remove('hidden');

  setTimeout(() => {
    const ctx = document.getElementById('reportBarChart');
    if (!ctx) return;
    if (reportChartInstance) reportChartInstance.destroy();

    reportChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: b.reportMonths,
        datasets: [
          { label: 'Pemasukan / Omzet', data: b.omzet, backgroundColor: '#1D4ED8', borderRadius: 6 },
          { label: 'Pengeluaran / Biaya', data: b.biaya, backgroundColor: '#94A3B8', borderRadius: 6 },
          { label: 'Keuntungan Bersih', data: b.untung, backgroundColor: '#0284C7', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${rupiah(c.raw)}` } }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => 'Rp ' + (v / 1000000).toFixed(0) + ' Jt', font: { size: 11 } },
            grid: { color: '#E0F2FE' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }, 60);
}

function simulateUmkmConfirmReceive(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.disbursed = true;
  b.umkmConfirmed = true;
  b.transferRef = 'TRF-20261201-' + Math.floor(1000 + Math.random() * 9000);
  saveData();
  openReportModal(id);
  renderBeriModalPage();
  toast(`Konfirmasi berhasil! Dana 100% tercatat masuk ke rekening ${b.accountHolder}.`);
}

function closeReportModal() {
  document.getElementById('report-modal').classList.add('hidden');
}

// =========================================================================
// KALKULATOR PERKIRAAN UNTUNG & RUGI USAHA
// =========================================================================
function setCalcScheme(scheme) {
  appState.calcScheme = scheme;
  const b1 = document.getElementById('calc-btn-mudharabah');
  const b2 = document.getElementById('calc-btn-musyarakah');

  if (scheme === 'Mudharabah') {
    b1.className = 'p-3 rounded-xl text-left text-xs font-bold border border-[#1D4ED8] bg-[#1D4ED8] text-white transition';
    b2.className = 'p-3 rounded-xl text-left text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition';
  } else {
    b2.className = 'p-3 rounded-xl text-left text-xs font-bold border border-[#0284C7] bg-[#0284C7] text-white transition';
    b1.className = 'p-3 rounded-xl text-left text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition';
  }
  calculateProfitLoss();
}

function setCalcCondition(cond) {
  appState.calcCondition = cond;
  const pBtn = document.getElementById('calc-cond-profit');
  const lBtn = document.getElementById('calc-cond-loss');

  if (cond === 'profit') {
    pBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] transition flex items-center justify-center gap-2';
    lBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition flex items-center justify-center gap-2';
    document.getElementById('calc-outcome-title').textContent = '4. Perkiraan Laba Bersih Usaha';
  } else {
    lBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-rose-500 bg-rose-50 text-rose-700 transition flex items-center justify-center gap-2';
    pBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition flex items-center justify-center gap-2';
    document.getElementById('calc-outcome-title').textContent = '4. Perkiraan Rugi Bersih Usaha Normal';
  }
  calculateProfitLoss();
}

function calculateProfitLoss() {
  const modal = Number(document.getElementById('calc-modal-slider').value) || 5000000;
  const outcome = Number(document.getElementById('calc-outcome-slider').value) || 2000000;

  document.getElementById('calc-modal-label').textContent = rupiah(modal);
  document.getElementById('calc-outcome-label').textContent = rupiah(outcome);

  const isMus = appState.calcScheme === 'Musyarakah';
  const isProfit = appState.calcCondition === 'profit';

  const box = document.getElementById('calc-result-box');
  const tag = document.getElementById('calc-result-tag');
  const badge = document.getElementById('calc-ratio-badge');

  if (isProfit) {
    box.className = 'lg:col-span-6 bg-[#F0F7FF] border-2 border-blue-200 rounded-2xl p-6 space-y-4 transition-colors';
    tag.className = 'text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3 py-1 rounded-full border border-blue-200';
    tag.textContent = 'Simulasi Jika Usaha Untung';

    const invRatio = isMus ? 0.50 : 0.60;
    const umkmRatio = isMus ? 0.50 : 0.40;
    badge.textContent = isMus ? 'Nisbah Untung 50% Pendana : 50% UMKM' : 'Nisbah Untung 60% Pendana : 40% UMKM';

    const grossInv = outcome * invRatio;
    const platformFee = grossInv * 0.01;
    const netInv = grossInv - platformFee;
    const netUmkm = outcome * umkmRatio;

    document.getElementById('calc-card1-label').textContent = 'Bagian Bersih untuk Kamu';
    document.getElementById('calc-card1-val').className = 'font-display text-2xl font-extrabold text-[#1D4ED8] block mt-1';
    document.getElementById('calc-card1-val').textContent = rupiah(netInv);
    document.getElementById('calc-card1-sub').textContent = `Potong biaya layanan 1% (${rupiah(platformFee)})`;

    document.getElementById('calc-card2-label').textContent = 'Bagian Pemilik Usaha (UMKM)';
    document.getElementById('calc-card2-val').className = 'font-display text-2xl font-extrabold text-[#0284C7] block mt-1';
    document.getElementById('calc-card2-val').textContent = rupiah(netUmkm);
    document.getElementById('calc-card2-sub').textContent = `${Math.round(umkmRatio * 100)}% dari laba bersih usaha`;

    document.getElementById('calc-explanation').innerHTML = `
      <strong>Penjelasan Singkat:</strong> Keuntungan usaha sebesar <strong>${rupiah(outcome)}</strong> dibagi sesuai kesepakatan akad (${Math.round(invRatio * 100)}:${Math.round(umkmRatio * 100)}). RakyatFund hanya memotong biaya layanan teknologi 1% dari porsi bagi hasil tanpa menyentuh modal pokok Anda.
    `;
  } else {
    box.className = 'lg:col-span-6 bg-rose-50/70 border-2 border-rose-200 rounded-2xl p-6 space-y-4 transition-colors';
    tag.className = 'text-xs font-bold uppercase tracking-wider text-rose-700 bg-white px-3 py-1 rounded-full border border-rose-200';
    tag.textContent = 'Simulasi Jika Usaha Rugi Normal';

    const lossShareInv = isMus ? 0.80 : 1.00;
    const lossShareUmkm = isMus ? 0.20 : 0.00;
    badge.textContent = isMus ? 'Porsi Modal 80% Pendana : 20% UMKM' : '100% Modal dari Pendana';

    const invLoss = Math.min(modal, outcome * lossShareInv);
    const umkmLoss = outcome * lossShareUmkm;
    const remainingCapital = Math.max(0, modal - invLoss);

    document.getElementById('calc-card1-label').textContent = 'Tanggungan Rugi Modal Kamu';
    document.getElementById('calc-card1-val').className = 'font-display text-2xl font-extrabold text-rose-700 block mt-1';
    document.getElementById('calc-card1-val').textContent = `- ${rupiah(invLoss)}`;
    document.getElementById('calc-card1-sub').textContent = `Sisa pokok modal: ${rupiah(remainingCapital)}`;

    document.getElementById('calc-card2-label').textContent = 'Tanggungan Pemilik Usaha (UMKM)';
    document.getElementById('calc-card2-val').className = 'font-display text-2xl font-extrabold text-slate-700 block mt-1';
    document.getElementById('calc-card2-val').textContent = isMus ? `- ${rupiah(umkmLoss)}` : 'Rugi Tenaga & Waktu';
    document.getElementById('calc-card2-sub').textContent = isMus ? '20% sesuai porsi modal UMKM' : 'Kecuali jika terbukti curang/lalai';

    document.getElementById('calc-explanation').innerHTML = isMus
      ? `<strong>Aturan Syariah (Musyarakah):</strong> Karena modal patungan 80:20, kerugian usaha normal sebesar <strong>${rupiah(outcome)}</strong> ditanggung bersama sesuai porsi modal masing-masing. Tidak ada biaya layanan platform saat usaha merugi.`
      : `<strong>Aturan Syariah (Mudharabah):</strong> Karena 100% modal berasal dari pendana, kerugian finansial normal ditanggung pemilik modal dan UMKM kehilangan waktu serta tenaga pengelolaan—kecuali jika terbukti UMKM melakukan kecurangan atau kelalaian.`;
  }
}

// =========================================================================
// TAB 2: AJUKAN MODAL USAHA (FORMULIR UMKM DENGAN REKENING)
// =========================================================================
function handleSubmitProposal(e) {
  e.preventDefault();
  const name = document.getElementById('f-business-name').value.trim();
  const owner = document.getElementById('f-owner-name').value.trim();
  const category = document.getElementById('f-category').value;
  const location = document.getElementById('f-location').value.trim();
  const target = Number(document.getElementById('f-amount').value);
  const tenor = Number(document.getElementById('f-tenor').value);
  const scheme = document.getElementById('f-scheme').value;
  const purpose = document.getElementById('f-purpose').value.trim();

  const bankName = document.getElementById('f-bank-name').value;
  const bankNumber = document.getElementById('f-bank-number').value.trim();
  const accountHolder = document.getElementById('f-bank-holder').value.trim();

  const last4 = bankNumber.slice(-4);
  const bankShort = bankName.includes('BSI') ? 'BSI' : bankName;

  const newBiz = {
    id: 'u-' + Date.now(),
    name,
    location,
    owner,
    category,
    target,
    collected: 0,
    tenor,
    ratioInv: scheme === 'Musyarakah' ? 50 : 60,
    ratioUmkm: scheme === 'Musyarakah' ? 50 : 40,
    scheme,
    purpose,
    bankName,
    bankShort,
    accountLast4: last4,
    accountHolder,
    vaNumber: `VA ${bankShort} 8809-${Math.floor(1000 + Math.random() * 9000)}-${last4}`,
    disbursed: false,
    umkmConfirmed: false,
    transferRef: '',
    status: 'pending',
    shopping: [
      { item: purpose, cost: target, verified: false }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [Math.round(target * 1.3), Math.round(target * 1.5), Math.round(target * 1.75)],
    biaya: [Math.round(target * 0.9), Math.round(target * 1.0), Math.round(target * 1.15)],
    untung: [Math.round(target * 0.4), Math.round(target * 0.5), Math.round(target * 0.6)]
  };

  appState.businesses.unshift(newBiz);
  saveData();
  updatePendingBadge();
  e.target.reset();

  toast(`Pengajuan "${name}" & rekening ${bankShort} (**** ${last4}) masuk ke antrean verifikasi admin!`);
  switchPage('cek-pengajuan');
}

// =========================================================================
// TAB 3: CEK & SETUJUI PENGAJUAN (VERIFIKATOR ADMIN)
// =========================================================================
function updatePendingBadge() {
  const count = appState.businesses.filter(b => b.status === 'pending').length;
  const badge = document.getElementById('pending-counter');
  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function verifyAndApprove(id) {
  const c1 = document.getElementById(`chk-id-${id}`)?.checked;
  const c2 = document.getElementById(`chk-bank-${id}`)?.checked;
  const c3 = document.getElementById(`chk-plan-${id}`)?.checked;

  if (!c1 || !c2 || !c3) {
    toast('Harap centang ketiga checklist verifikasi identitas & rekening terlebih dahulu.');
    return;
  }

  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.status = 'approved';
  saveData();
  updatePendingBadge();
  renderAdminPage();
  toast(`"${b.name}" lolos verifikasi & tayang di katalog dengan rekening tersamarkan (**** ${b.accountLast4})!`);
}

function requestRevision(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.status = 'rejected';
  saveData();
  updatePendingBadge();
  renderAdminPage();
  toast(`Status "${b.name}" diubah menjadi Perlu Perbaikan.`);
}

function renderAdminPage() {
  updatePendingBadge();
  const container = document.getElementById('admin-review-list');

  const statusBadge = {
    pending: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Menunggu Verifikasi Admin & Rekening</span>',
    approved: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#1D4ED8]">Aktif Tayang di Katalog</span>',
    rejected: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">Perlu Perbaikan Data</span>'
  };

  container.innerHTML = appState.businesses.map(b => {
    const isPending = b.status === 'pending';
    return `
      <div class="bg-white rounded-2xl border ${isPending ? 'border-blue-300 shadow-md' : 'border-slate-200'} p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 class="font-display font-bold text-lg text-[#0F172A]">${b.name}</h3>
            <p class="text-xs text-slate-500">Pemilik: <strong>${b.owner}</strong> • Sektor: <strong>${b.category}</strong> • Lokasi: <strong>${b.location}</strong></p>
          </div>
          <div>${statusBadge[b.status]}</div>
        </div>

        <!-- Ringkasan Usaha & Rekening Pencairan -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#F0F7FF] p-4 rounded-xl border border-blue-100 text-xs">
          <div>
            <span class="text-slate-500 block">Kebutuhan Modal & Tenor</span>
            <strong class="text-sm text-[#1D4ED8]">${rupiah(b.target)} (${b.tenor} Bulan)</strong>
            <span class="block text-slate-600 mt-0.5">${schemeBadgeText(b.scheme)}</span>
          </div>
          <div>
            <span class="text-slate-500 block">Rencana Penggunaan Modal</span>
            <strong class="text-slate-800">${b.purpose}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">Rekening Tujuan Pencairan UMKM</span>
            <strong class="text-slate-900">${b.bankShort} - **** ${b.accountLast4}</strong>
            <span class="block text-emerald-700 font-semibold mt-0.5">a.n. ${b.accountHolder}</span>
          </div>
        </div>

        <!-- Checklist Verifikasi Admin Wajib Dicentang -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs font-semibold text-slate-700">
          <p class="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Checklist Verifikasi Wajib:</p>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-id-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Identitas pemilik usaha (KTP) & foto tempat usaha valid</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-bank-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Nama pemilik rekening bank (${b.accountHolder}) sama dengan nama pemilik UMKM (${b.owner})</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-plan-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Rencana penggunaan dana masuk akal untuk usaha produktif & halal</span>
          </label>
        </div>

        <!-- Tombol Aksi Admin -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button onclick="verifyAndApprove('${b.id}')" class="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm transition flex items-center gap-2">
            <i class="fa-solid fa-check"></i>
            <span>Setujui & Tayangkan ke Katalog</span>
          </button>
          <button onclick="requestRevision('${b.id}')" class="px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs sm:text-sm transition">
            Minta Perbaikan
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderAll() {
  updatePendingBadge();
  setFilter(appState.activeFilter);
  setCalcScheme('Mudharabah');
  setCalcCondition('profit');
  renderAdminPage();
}

window.addEventListener('DOMContentLoaded', () => {
  initData();
  renderAll();
  switchPage('beri-modal');
});
