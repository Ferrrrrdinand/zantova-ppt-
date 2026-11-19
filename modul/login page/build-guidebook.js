const fs = require('fs');
const path = require('path');
const { ALL_100_THEMES, DOMAINS } = require('./all-themes-data.js');

const BASE_DIR = path.resolve(__dirname);

function generateGuidebookMarkdown() {
  let md = `# Buku Panduan & Komersialisasi: 100 Modul Login Page Berbasis Bagan Fungsional

Selamat datang di **100 Commercial Login UI Kit** — paket modul halaman login siap jual dan siap pakai (*plug-and-play*) yang dirancang khusus berdasarkan **10 Bagan Fungsi Bisnis Nyata**. Setiap modul memiliki desain visual berdaya tinggi, efek interaktif unik yang berbeda satu sama lain, serta standar kode *Pure Vanilla* (HTML5, CSS3, Vanilla JS) tanpa ketergantungan library pihak ketiga.

---

## 📑 Daftar Isi
1. [Struktur Klasifikasi 10 Bagan Fungsional](#1-struktur-klasifikasi-10-bagan-fungsional)
2. [Tabel Lengkap 100 Modul Login](#2-tabel-lengkap-100-modul-login)
3. [Panduan Integrasi Cepat (Plug & Play)](#3-panduan-integrasi-cepat-plug--play)
4. [Kustomisasi Variabel Desain (CSS Tokens)](#4-kustomisasi-variabel-desain-css-tokens)
5. [Sistem Validasi & Kredensial Demo](#5-sistem-validasi--kredensial-demo)
6. [Strategi Penjualan & Monetisasi Komersial](#6-strategi-penjualan--monetisasi-komersial)

---

## 1. Struktur Klasifikasi 10 Bagan Fungsional

Sesuai kebutuhan industri modern, 100 modul ini dikelompokkan secara terstruktur ke dalam 10 cabang bagan bisnis nyata (masing-masing memuat 10 modul spesifik):

| No | Nama Bagan Fungsional | Rentang ID | Fokus Kebutuhan Bisnis |
|:---|:---|:---|:---|
| 1 | **Bagan Jualan & E-Commerce** | MOD-001 s/d MOD-010 | Toko online, flash sale, voucher diskon, antrean drop sneaker, grosir B2B |
| 2 | **Bagan Portofolio & Creative** | MOD-011 s/d MOD-020 | Fotografer, artis 3D, arsitek CAD, tipografi, agensi UI/UX, video film |
| 3 | **Bagan SaaS & Web Application** | MOD-021 s/d MOD-030 | Metrik cloud, kanban project, generator AI, pipeline CRM, status server |
| 4 | **Bagan Fintech & Banking** | MOD-031 s/d MOD-040 | Kartu bank gold chip, grafik saham live, dompet Web3, scanner biometrik |
| 5 | **Bagan Edukasi & LMS** | MOD-041 s/d MOD-050 | Portal kampus, lab koding, streak bahasa, anatomi kedokteran, kuis game |
| 6 | **Bagan Gaming & Esports** | MOD-051 s/d MOD-060 | Battle pass musim, inventori RPG, crosshair FPS, turnamen esports |
| 7 | **Bagan Corporate & Enterprise** | MOD-061 s/d MOD-070 | Direksi eksekutif, segel hukum notaris, audit kepatuhan SOC-2, logistik kargo |
| 8 | **Bagan Kesehatan & Medis** | MOD-071 s/d MOD-080 | Monitor EKG pasien, cincin kalori fitness, resep digital Rx, meditasi mindful |
| 9 | **Bagan Travel & Hospitality** | MOD-081 s/d MOD-090 | Boarding pass pesawat, vila privat, speedometer supercar, tiket kereta cepat |
| 10 | **Bagan Media & Entertainment** | MOD-091 s/d MOD-100 | Tiket gala premiere, pemutar vinyl piringan hitam, podcast live, breaking news |

---

## 2. Tabel Lengkap 100 Modul Login

Berikut adalah katalog lengkap 100 modul beserta efek khusus daya tinggi yang disematkan:

| ID | Nama Modul | Bagan Fungsional | Badge | Font | Aksen Warna | Efek Khusus Daya Tinggi |
|:---|:---|:---|:---|:---|:---|:---|
`;

  ALL_100_THEMES.forEach(t => {
    md += `| \`${t.id}\` | **${t.name}** | ${t.domain} | \`${t.badge}\` | ${t.font} | \`${t.accent}\` | \`${t.effectKey}\` |\n`;
  });

  md += `
---

## 3. Panduan Integrasi Cepat (Plug & Play)

Setiap folder modul (\`Module XXX - ...\`) bersifat **100% mandiri (self-contained)**. Tidak ada dependensi tersembunyi.

### Langkah Integrasi:
1. Buka folder modul yang Anda inginkan (misalnya \`Module 001 - Toko Online Flash Sale Countdown\`).
2. Terdapat 3 file utama:
   - \`index.html\`: Struktur tata letak split visual showcase & kartu login.
   - \`style.css\`: Desain styling responsif, efek glowing, dan animasi khusus.
   - \`script.js\`: Logika validasi form, show/hide password, password strength meter, dan efek interaktif.
3. Salin elemen \`<div class="split-layout-container">\` ke dalam halaman website Anda.
4. Tautkan Google Font yang tertera di bagian \`<head>\` dokumen.
5. Muat \`style.css\` dan \`script.js\`. Modul langsung berjalan sempurna tanpa error!

---

## 4. Kustomisasi Variabel Desain (CSS Tokens)

Anda dapat mengubah tema warna, warna latar, dan tipografi hanya dengan mengubah CSS variables di bagian atas file \`style.css\`:

\`\`\`css
:root {
    --bg-body: #0f0507;          /* Warna latar belakang halaman */
    --bg-card: rgba(28, 10, 15, 0.94); /* Warna kartu kontainer glassmorphism */
    --accent: #ef4444;           /* Warna aksen utama (tombol, badge, border fokus) */
    --accent-glow: rgba(239, 68, 68, 0.35); /* Cahaya glow neon */
    --font-family: 'Plus Jakarta Sans', sans-serif; /* Tipografi utama */
    --text-main: #ffffff;        /* Warna teks judul */
    --text-muted: #94a3b8;       /* Warna teks deskripsi & placeholder */
}
\`\`\`

---

## 5. Sistem Validasi & Kredensial Demo

Setiap modul dilengkapi dengan sistem validasi interaktif bawaan:
- **Format Email Validasi**: Memeriksa kelengkapan format email (\`regex\`).
- **Show / Hide Password**: Ikon mata SVG interaktif untuk beralih antara teks dan titik sandi.
- **Password Strength Meter**: Indikator kekuatan sandi real-time (Merah: Lemah, Kuning: Sedang, Hijau: Kuat).
- **Akun Demo Bawaan**:
  - Email: \`admin@example.com\`
  - Kata Sandi: \`admin123\`
- **Event Kustom JavaScript**: Saat login berhasil, modul memancarkan custom event:
  \`\`\`javascript
  window.addEventListener('loginSuccess', (e) => {
      console.log('Pengguna berhasil login:', e.detail.email);
      // Lakukan redirect atau simpan token sesi di sini
  });
  \`\`\`

---

## 6. Strategi Penjualan & Monetisasi Komersial

Modul ini memiliki nilai jual tinggi di berbagai marketplace digital (ThemeForest, Envato, Creative Market, Gumroad, CodeCanyon):

1. **Paket Modul Satuan ($10 - $19 / modul)**:
   - Cocok untuk klien atau developer yang hanya membutuhkan satu halaman login spesifik (misalnya hanya butuh Toko Online atau Portofolio Fotografer).
2. **Paket Per Bagan Bisnis ($29 - $49 / bagan)**:
   - Menjual per 10 modul berdasarkan industri (misalnya: *Fintech Login Bundle* atau *SaaS Login Bundle*).
3. **Paket Lengkap 100-in-1 Master Ultimate Kit ($99 - $199)**:
   - Menyertakan Master Bagan Dashboard (\`index.html\`) dan seluruh 100 modul lengkap beserta lisensi pengembang *extended*.
4. **Layanan Jasa Kustomisasi Klien (Rp 1.500.000 - Rp 3.500.000 / proyek)**:
   - Menawarkan integrasi modul login siap pakai ke website klien (WordPress, Laravel, React, Vue, Next.js).

---
*Dibuat dengan standar kualitas tinggi, estetika modern, dan 0 error.*
`;

  return md;
}

fs.writeFileSync(path.join(BASE_DIR, 'PANDUAN_MODUL_LOGIN_FUNGSIONAL.md'), generateGuidebookMarkdown(), 'utf8');
console.log('PANDUAN_MODUL_LOGIN_FUNGSIONAL.md berhasil dibuat!');
