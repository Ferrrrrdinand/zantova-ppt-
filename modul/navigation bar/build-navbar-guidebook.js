const fs = require('fs');
const path = require('path');
const { ALL_100_NAVBARS, DOMAINS } = require('./all-navbar-themes-data.js');

const BASE_DIR = path.resolve(__dirname);

function generateNavbarGuidebookMarkdown() {
  let md = `# Buku Panduan & Komersialisasi: 100 Modul Navigation Bar Berbasis Bagan Fungsional

Selamat datang di **100 Commercial Navigation Bar UI Kit** — koleksi lengkap komponen bilah navigasi (*navbar*) mandiri siap pakai dan siap jual yang dikelompokkan ke dalam **10 Bagan Fungsi Bisnis Nyata**. Setiap modul memiliki desain visual berdaya tinggi, efek interaktif yang 100% berbeda satu sama lain, serta standar kode *Pure Vanilla* (HTML5, CSS3, Vanilla JS) yang siap dipasang (*plug-and-play*) tanpa ketergantungan library luar.

---

## 📑 Daftar Isi
1. [Struktur Klasifikasi 10 Bagan Fungsional](#1-struktur-klasifikasi-10-bagan-fungsional)
2. [Tabel Lengkap 100 Modul Navigation Bar](#2-tabel-lengkap-100-modul-navigation-bar)
3. [Panduan Integrasi Cepat (Plug & Play)](#3-panduan-integrasi-cepat-plug--play)
4. [Kustomisasi Variabel Desain (CSS Tokens)](#4-kustomisasi-variabel-desain-css-tokens)
5. [Fitur Responsif & Kontrol Interaktif](#5-fitur-responsif--kontrol-interaktif)
6. [Strategi Penjualan & Monetisasi Komersial](#6-strategi-penjualan--monetisasi-komersial)

---

## 1. Struktur Klasifikasi 10 Bagan Fungsional

100 modul bilah navigasi ini diklasifikasikan secara masuk akal (*makesense*) ke dalam 10 cabang bagan bisnis nyata (10 modul per cabang bagan):

| No | Nama Bagan Fungsional | Rentang ID | Fokus Kebutuhan Bisnis |
|:---|:---|:---|:---|
| 1 | **Bagan Jualan & E-Commerce** | MOD-001 s/d MOD-010 | Toko online, hitung mundur flash sale, keranjang belanja dinamis, kupon diskon, tiket raffle, grosir B2B |
| 2 | **Bagan Portofolio & Creative** | MOD-011 s/d MOD-020 | Fotografer, artis 3D wireframe, arsitek CAD grid, tipografi kinetik, dynamic island UI/UX, video film reel, terminal dev |
| 3 | **Bagan SaaS & Web Application** | MOD-021 s/d MOD-030 | Metrik sparkline live, sprint kanban ring, AI prompt model switcher, pipeline penjualan CRM, status server ping global |
| 4 | **Bagan Fintech & Banking** | MOD-031 s/d MOD-040 | Kartu perbankan gold chip 3D, candlestick grafik saham, dompet crypto Web3, cincin anggaran pengeluaran, scanner biometrik |
| 5 | **Bagan Edukasi & LMS** | MOD-041 s/d MOD-050 | Portal mahasiswa dial IPK, evaluator runner coding, streak api belajar bahasa, atlas anatomi tubuh 3D, tuts piano musik |
| 6 | **Bagan Gaming & Esports** | MOD-051 s/d MOD-060 | Battle pass tier progression, bilah inventori RPG, HUD crosshair taktis, arcade scanline dingdong, turnamen bracket |
| 7 | **Bagan Corporate & Enterprise** | MOD-061 s/d MOD-070 | Grafik EBITDA kuartalan, segel lilin hukum notaris, audit kepatuhan SOC-2, pelacak kargo kapal laut, telemetri SCADA daya |
| 8 | **Bagan Kesehatan & Medis** | MOD-071 s/d MOD-080 | Gelombang denyut EKG jantung 72 BPM, cincin kalori Apple Health, panduan nafas meditasi mindful, lobi antrean telehealth |
| 9 | **Bagan Travel & Hospitality** | MOD-081 s/d MOD-090 | Boarding pass pesawat first class, kontrol vila apung samudra, tachometer rev supercar 720 HP, rute kereta shinkansen |
| 10 | **Bagan Media & Entertainment** | MOD-091 s/d MOD-100 | Tiket gala premiere film IMAX, piringan hitam vinyl analog 33 RPM, waveform audio podcast live, running text berita TV |

---

## 2. Tabel Lengkap 100 Modul Navigation Bar

Berikut adalah katalog lengkap 100 modul bilah navigasi beserta model dan efek daya tingginya:

| ID | Nama Modul | Bagan Fungsional | Badge | Font | Aksen Warna | Efek Khusus Daya Tinggi |
|:---|:---|:---|:---|:---|:---|:---|
`;

  ALL_100_NAVBARS.forEach(t => {
    md += `| \`${t.id}\` | **${t.name}** | ${t.domain} | \`${t.badge}\` | ${t.font} | \`${t.accent}\` | \`${t.effectKey}\` |\n`;
  });

  md += `
---

## 3. Panduan Integrasi Cepat (Plug & Play)

Setiap folder modul (\`Module XXX - ...\`) bersifat **100% mandiri (self-contained)**.

### Struktur Wadah Komponen:
Setiap modul memiliki wadah plug-and-play yang rapi:
\`\`\`html
<!-- SALIN BAGIAN INI KE WEBSITE ANDA -->
<header class="navbar-wrapper" id="navbar-root">
    <div class="nav-container">
        <!-- Logo Brand & Domain -->
        <div class="nav-brand">...</div>

        <!-- Menu Navigasi Desktop -->
        <nav class="nav-links" id="nav-menu">...</nav>

        <!-- Widget Interaktif Khusus -->
        <div class="nav-extra-widget">...</div>

        <!-- Tombol Aksi & Hamburger Mobile -->
        <div class="nav-actions">...</div>
    </div>

    <!-- Menu Drawer Mobile -->
    <div class="mobile-drawer" id="mobile-drawer">...</div>
</header>
\`\`\`

1. Buka folder modul yang diinginkan.
2. Salin elemen \`<header class="navbar-wrapper" id="navbar-root">\` ke bagian atas halaman web Anda.
3. Tautkan Google Font yang tertera di bagian \`<head>\`.
4. Muat file \`style.css\` dan \`script.js\`. Navbar langsung aktif dengan fungsionalitas responsif!

---

## 4. Kustomisasi Variabel Desain (CSS Tokens)

Anda dapat mengubah tema warna, warna bilah navigasi, dan tipografi hanya dengan mengubah CSS variables di bagian atas file \`style.css\`:

\`\`\`css
:root {
    --bg-page: #0f0507;          /* Warna latar halaman */
    --bg-nav: rgba(25, 10, 15, 0.92); /* Warna kaca navbar (backdrop-filter) */
    --accent: #ef4444;           /* Warna aksen utama */
    --accent-glow: rgba(239, 68, 68, 0.35); /* Efek cahaya glow neon */
    --font-family: 'Plus Jakarta Sans', sans-serif; /* Tipografi */
    --text-main: #ffffff;        /* Warna teks utama */
    --text-muted: #94a3b8;       /* Warna teks tautan menu */
    --border-nav: rgba(255, 255, 255, 0.12); /* Garis batas kaca */
}
\`\`\`

---

## 5. Fitur Responsif & Kontrol Interaktif

Setiap modul navbar telah dilengkapi fitur modern:
- **Sticky Blur On Scroll**: Saat pengguna melakukan *scroll* ke bawah lebih dari 20px, bilah navigasi secara otomatis mengaktifkan bayangan elevasi dan latar kaca pekat (*darker glass*).
- **Menu Hamburger Mobile Otomatis**: Di layar tablet/ponsel (\`<= 960px\`), menu utama berpindah secara mulus ke tombol menu hamburger yang membuka drawer menu geser.
- **Widget Interaktif Khusus**: Widget mini tertanam langsung di bilah navbar (misalnya jam countdown, ticker saham, audio EQ bars, atau terminal prompt).

---

## 6. Strategi Penjualan & Monetisasi Komersial

Paket modul ini memiliki daya tarik tinggi untuk dijual kepada web developer, agensi, maupun pemilik website:

1. **Penjualan Satuan ($12 - $19 / navbar)**:
   - Menjual lisensi komponen navbar mandiri di Gumroad atau Envato Elements.
2. **Paket Per Bagan Bisnis ($29 - $49 / bagan)**:
   - Menjual paket 10 navbar spesifik bidang (misal: *10 E-Commerce & Sales Navbars Kit* atau *10 Fintech & Banking Navbars Kit*).
3. **Master Ultimate Bundle 100-in-1 ($99 - $199)**:
   - Menyertakan Master Bagan Dashboard (\`index.html\`) dan 100 folder modul navbar lengkap.
4. **Jasa Redesain Header Website Klien (Rp 1.000.000 - Rp 2.500.000 / website)**:
   - Memasang bilah navigasi interaktif premium ini pada website klien untuk meningkatkan *first impression* dan tingkat konversi.

---
*Dibuat dengan standar kualitas tinggi, estetika modern, dan 0 error.*
`;

  return md;
}

fs.writeFileSync(path.join(BASE_DIR, 'PANDUAN_MODUL_NAVBAR_FUNGSIONAL.md'), generateNavbarGuidebookMarkdown(), 'utf8');
console.log('PANDUAN_MODUL_NAVBAR_FUNGSIONAL.md berhasil dibuat!');
