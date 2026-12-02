# RakyatFund Syariah — Prototype Platform Pendanaan Produktif UMKM Syariah

Prototype antarmuka web statis untuk simulasi platform pendanaan produktif UMKM berbasis syariah (akad *Mudharabah* dan *Musyarakah*) dengan mekanisme rekening penampungan (*Virtual Account Escrow*) dan transparansi laporan usaha.

## Struktur Folder

```text
├── index.html             # Halaman utama aplikasi (wajib bernama index.html untuk GitHub Pages)
├── README.md              # Dokumentasi repositori
├── css/
│   └── style.css          # Gaya kustom, gradien hero, dan scrollbar
└── js/
    ├── tailwind-config.js # Konfigurasi tema font dan palet warna Tailwind CSS
    ├── data.js            # Data simulasi awal daftar UMKM
    ├── state.js           # Manajemen state, penyimpanan localStorage, dan utilitas format
    └── app.js             # Logika navigasi, filter, modal transaksi, kalkulator, dan verifikasi admin
```

## Cara Menjalankan via GitHub Pages

1. Buat repositori baru di GitHub (misalnya `rakyatfund-syariah`).
2. Unggah seluruh isi folder ini (`index.html`, `README.md`, folder `css/`, dan folder `js/`) ke cabang utama (`main`).
3. Buka menu **Settings** > **Pages** di repositori GitHub Anda.
4. Pada bagian **Build and deployment** > **Source**, pilih **Deploy from a branch**.
5. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
6. Tunggu 1–2 menit hingga tautan GitHub Pages aktif dan aplikasi dapat langsung dibuka melalui browser.
