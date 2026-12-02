# RakyatFund Syariah — Portal Patungan Modal Usaha UMKM Syariah

**RakyatFund Syariah** adalah aplikasi prototype berbasis web untuk simulasi platform pendanaan produktif (*crowdfunding*) usaha mikro, kecil, dan menengah (UMKM) berbasis prinsip **syariah** (*Mudharabah* dan *Musyarakah*) tanpa bunga tetap (*riba*).

Aplikasi ini dirancang untuk mempertemukan masyarakat sebagai **Pemberi Modal (Pendana)** dengan pelaku usaha kecil sebagai **Peminta Modal (UMKM)** melalui skema bagi hasil yang adil, transparan, dan diawasi oleh **Administrator** menggunakan sistem verifikasi identitas elektronik (**e-KYC**).

---

## 🎯 Kegunaan Utama Aplikasi

1. **Mempermudah Akses Permodalan UMKM:** Membantu pelaku usaha mikro dan kecil mendapatkan tambahan modal kerja atau pembelian peralatan usaha secara patungan dari masyarakat tanpa beban cicilan bunga tetap.
2. **Sarana Investasi Produktif & Syariah bagi Masyarakat:** Memberikan pilihan kepada masyarakat untuk menyalurkan dana ke sektor riil (UMKM terverifikasi) dengan pembagian keuntungan (*nisbah*) serta pembagian risiko usaha sesuai akad syariah.
3. **Menjamin Transparansi & Keamanan Penyaluran Dana:**
   - Dana patungan ditampung sementara di **Virtual Account (VA) Escrow** mitra berizin OJK sebelum dicairkan 100% ke rekening bank milik UMKM yang sudah diverifikasi.
   - Pemberi modal dapat memantau rincian rencana belanja modal, bukti nota pembelian, serta laporan pemasukan, pengeluaran, dan keuntungan usaha setiap bulan.
4. **Kontrol Verifikasi Identitas (e-KYC) & Kepatuhan:** Memastikan setiap UMKM yang tayang di katalog telah melewati pemeriksaan kesesuaian **foto e-KTP** dengan **foto halaman depan buku tabungan** oleh Administrator, serta menyamarkan nomor rekening publik demi menjaga privasi data pribadi (UU PDP).

---

## 👥 Pembagian Peran Pengguna (Role-Based Access Control)

Aplikasi ini membagi hak akses ke dalam **3 peran utama**:

### 1. Pemberi Modal (Pendana)
- **Pendaftaran:** Dapat mendaftar akun baru melalui halaman **Sign Up** atau masuk langsung melalui **Log In**.
- **Fitur Utama:**
  - Melihat katalog UMKM yang telah lolos verifikasi Administrator beserta filter akad (*Mudharabah* / *Musyarakah*) dan sektor usaha.
  - Melakukan simulasi patungan dana ke rekening VA Escrow UMKM pilihan.
  - Menggunakan **Kalkulator Simulasi Untung & Rugi** untuk melihat perhitungan bagi hasil saat usaha mencetak laba maupun saat mengalami kerugian usaha normal.
  - Memantau portofolio pendanaan, status pencairan ke rekening UMKM, bukti nota belanja modal, dan grafik laporan keuangan 3 bulan terakhir.

### 2. Peminta Modal (Pelaku UMKM)
- **Pendaftaran:** Dapat mendaftar akun baru melalui halaman **Sign Up** dengan mengunggah berkas verifikasi awal (**foto e-KTP** dan **foto sampul buku tabungan**).
- **Fitur Utama:**
  - Mengajukan proposal kebutuhan modal usaha, tenor, rencana penggunaan dana, serta rekening bank tujuan pencairan.
  - Melampirkan foto e-KTP dan buku tabungan (tersedia pula tombol *Pakai Contoh* untuk keperluan pengujian cepat).
  - Memantau status pengajuan proposal (Menunggu Verifikasi Admin / Disetujui & Tayang / Perlu Perbaikan) serta progres dana patungan yang terkumpul.

### 3. Administrator (1 Akun Tunggal Internal)
- **Hak Akses:** Dibatasi hanya **1 akun tunggal internal sistem** (`admin@rakyatfund.id`) dan tidak tersedia pada form pendaftaran umum (**Sign Up**) demi keamanan sistem.
- **Fitur Utama:**
  - **Verifikasi e-KYC & Proposal UMKM:** Memeriksa dan memperbesar lampiran foto e-KTP serta sampul buku tabungan Peminta Modal untuk memastikan kesesuaian nama pemilik rekening sebelum menyetujui proposal tayang ke katalog.
  - **Monitoring Transaksi Pemberi Modal:** Memantau seluruh arus dana patungan yang masuk ke VA Escrow dan status penyalurannya ke rekening UMKM.
  - **Manajemen Daftar Pengguna:** Melihat seluruh akun terdaftar beserta status kelengkapan dokumen e-KYC.

---

## 🚀 Cara Menjalankan Aplikasi

1. **Secara Lokal di Browser:**
   - Ekstrak folder proyek, lalu buka file `index.html` langsung menggunakan browser modern (Google Chrome, Microsoft Edge, atau Mozilla Firefox).
2. **Melalui GitHub Pages:**
   - Unggah seluruh file proyek (`index.html`, `README.md`, folder `css/`, dan folder `js/`) ke repository GitHub, lalu aktifkan **GitHub Pages** pada menu *Settings > Pages* dari branch `main`.

### Akun Demo Bawaan (Tab Log In)
| Peran | Email | Kata Sandi |
| :--- | :--- | :--- |
| **Administrator** | `admin@rakyatfund.id` | `123` |
| **Pemberi Modal** | `pendana@rakyatfund.id` | `123` |
| **Peminta Modal** | `umkm@rakyatfund.id` | `123` |

---

## 🛠️ Teknologi yang Digunakan
- **HTML5 & Tailwind CSS** (Antarmuka responsif dan modern)
- **Vanilla JavaScript (ES6+)** (Manajemen state lokal via `localStorage` & `sessionStorage`, simulasi VA Escrow, dan generator pratinjau dokumen SVG)
- **Chart.js** (Visualisasi grafik laporan pemasukan, pengeluaran, dan keuntungan UMKM)
- **Font Awesome & Google Fonts** (`Plus Jakarta Sans` & `Inter`)