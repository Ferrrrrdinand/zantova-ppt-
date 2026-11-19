# 💍 Everlasting Wedding - Panduan Penggunaan & Kustomisasi Template

Selamat! Anda memiliki **Everlasting Wedding**, modul template website komersial premium berstandar tinggi yang dirancang khusus untuk bisnis **Wedding Organizer (WO), Wedding Planner, Vendor Dekorasi, MUA, dan Dokumentasi Pernikahan**.

---

## 🌟 Keunggulan Produk Template Ini

- **⚡ Tanpa Instalasi Rumit (Zero Dependencies)**: Dibuat murni dengan HTML5, Vanilla CSS, dan JavaScript murni. Buka langsung di browser atau upload ke hosting mana saja tanpa perlu install Node.js/npm.
- **🛠️ Konfigurasi 1 File (`config.js`)**: Pembeli tidak perlu membongkar baris kode HTML atau CSS. Seluruh nama brand, nomor WhatsApp, harga paket, daftar add-on, foto, dan kontak dapat diubah dari satu file saja!
- **💰 Kalkulator Estimasi Biaya Interaktif**: Pengunjung dapat memilih paket utama dan mencentang opsi add-on (drone, photobooth, live streaming, dll), melihat total kalkulasi secara *real-time*, dan langsung mengirimkan rincian estimasi tersebut ke WhatsApp bisnis dengan 1 klik!
- **🎨 4 Multi-Theme Palettes (Live Switcher)**:
  - 👑 *Royal Champagne Gold* (Kemewahan klasik & prestisius)
  - 🌸 *Blush Rose Gold* (Romantis, lembut & elegan)
  - 🌿 *Sage Botanical Green* (Modern garden & rustic aesthetic)
  - 🌌 *Midnight & Gold* (Gala resepsi malam megah & mewah)
- **📸 Interactive Lightbox Modal**: Klik foto galeri untuk melihat pratinjau resolusi tinggi layar penuh, navigasi panah, dan keyboard escape support.
- **📱 100% Responsif & Mobile-First**: Tampilan proporsional dan elegan di semua perangkat (iPhone, Android, Tablet, Laptop, Desktop Ultra-wide).
- **🚀 SEO & OpenGraph Ready**: Tampilan tautan rapi dengan thumbnail gambar otomatis saat link website dibagikan ke WhatsApp, Telegram, atau Facebook.

---

## 📂 Struktur File Wedding Module

```text
Wedding Module/
├── index.html              # Struktur utama website & komponen tampilan
├── style.css               # Desain luxury, token warna 4 tema, & animasi
├── script.js               # Mesin logika dinamis (kalkulator, tema, lightbox, WA)
├── config.js               # ★ PUSAT EDIT DATA (Cukup edit file ini!)
└── PANDUAN_KUSTOMISASI.md  # Dokumen panduan pembeli & lisensi ini
```

---

## 🚀 Panduan Kustomisasi Cepat (via `config.js`)

Buka file **`config.js`** menggunakan teks editor favorit Anda (seperti VS Code, Notepad++, atau Notepad biasa).

### 1. Mengubah Nama Brand & Identitas
Cari bagian `branding`:
```javascript
branding: {
    brandName: "Everlasting Wedding",                // Nama bisnis Anda
    tagline: "Premier Luxury Wedding Organizer",      // Slogan usaha
    logoTitle: "Everlasting",                         // Teks logo baris pertama
    logoSub: "WEDDING ORGANIZER",                     // Teks logo baris kedua
    copyrightText: "© 2026 Everlasting Wedding Organizer. All Rights Reserved."
}
```

### 2. Mengubah Tautan Discord & Kontak
Cari bagian `contact`:
```javascript
contact: {
    // Tautan Resmi Discord (Bisa diisi link invite server atau user Discord)
    discordUrl: "https://discord.gg/zantofa",
    discordUsername: "zantofa",
    discordDisplay: "discord.gg/zantofa (@zantofa)",

    email: "kontak@weddingorganizeranda.id",
    address: "Jl. Sudirman No. 10, Jakarta Selatan",
    operatingHours: "Senin - Minggu: 09.00 - 21.00 WIB",

    social: {
        discord: "https://discord.gg/zantofa",
        instagram: "https://instagram.com/akunanda",
        tiktok: "https://tiktok.com/@akunanda",
        facebook: "https://facebook.com/akunanda",
        youtube: "https://youtube.com/@akunanda"
    }
}
```

### 3. Mengubah Paket Pernikahan & Harga
Cari bagian `packages`:
```javascript
packages: [
    {
        id: "bronze",
        name: "Bronze",
        priceDisplay: "15 Juta",      // Teks yang tampil di kartu paket
        rawPrice: 15000000,          // Angka murni untuk kalkulator otomatis
        capacity: "Hingga 100 Tamu Undangan",
        description: "Pilihan ideal untuk intimate wedding hangat.",
        badge: null,                 // Tulis "Recommended" atau isi null jika tanpa badge
        featured: false,             // Set true untuk paket yang ingin di-highlight
        features: [
            "Wedding Organizer Hari-H (4 Kru)",
            "Dekorasi Pelaminan Basic (4-6 Meter)",
            "Dokumentasi Foto 1 Hari Penuh",
            // Tambahkan fitur lainnya...
        ]
    },
    // Tambah atau edit paket lainnya di sini...
]
```

### 4. Menyesuaikan Opsi Add-on Kalkulator
Cari bagian `calculatorAddons`:
```javascript
calculatorAddons: [
    {
        id: "addon-drone",
        name: "Dokumentasi Drone Aerial 4K",
        category: "Dokumentasi",
        price: 2500000,              // Nominal harga add-on
        description: "Pengambilan video sinematik dari udara"
    },
    // Tambah add-on baru sesuka Anda...
]
```

### 5. Mengganti Foto Galeri
Cari bagian `gallery`:
```javascript
gallery: [
    {
        title: "Royal Elegance Celebration",
        category: "Grand Ballroom",
        caption: "Resepsi megah dengan sentuhan kristal dan bunga segar.",
        image: "https://url-gambar-anda.com/foto1.jpg", // Bisa link online atau path lokal
        isLarge: true                                    // true untuk foto banner besar
    },
    // Tambah foto lainnya...
]
```

---

## 🌐 Cara Meng-Online-kan Website (Deployment)

### Opsi 1: Hosting Gratis via GitHub Pages (Rekomendasi Cepat)
1. Buat repositori baru di [GitHub](https://github.com).
2. Upload semua file dalam folder `Wedding Module` (`index.html`, `style.css`, `script.js`, `config.js`).
3. Buka menu **Settings** > **Pages** pada repositori GitHub Anda.
4. Pada bagian **Branch**, pilih `main` dan klik **Save**.
5. Dalam 1-2 menit, website Anda sudah aktif dengan tautan gratis `https://username.github.io/nama-repo`.

### Opsi 2: Hosting Gratis via Vercel atau Netlify
1. Buka [Vercel](https://vercel.com) atau [Netlify](https://netlify.com).
2. Cukup tarik dan lepas (*drag and drop*) folder `Wedding Module`.
3. Website langsung aktif dalam hitungan detik dengan sertifikat SSL (HTTPS) gratis.

### Opsi 3: Hosting Berbayar / cPanel (Domain Sendiri .com / .id)
1. Login ke cPanel hosting Anda.
2. Buka **File Manager** > folder `public_html`.
3. Upload seluruh isi folder `Wedding Module` ke dalam `public_html`.
4. Website langsung bisa diakses menggunakan domain resmi Anda (contoh: `https://everlastingwedding.com`).

---

## 💼 Tips Memonetisasi / Menjual Template Ini

Jika Anda seorang **freelancer web developer, agensi digital, atau penjual produk digital**:

1. **Jual Template Mentah di Marketplace Produk Digital**:
   - Platform: Mayar, Lynk.id, Ratakan, Karyakarsa, Gumroad, atau Envato.
   - Rekomendasi Harga: **Rp 149.000 – Rp 350.000 / lisensi download**.
   - Sorot fitur **Kalkulator Biaya ke WhatsApp** dan **4 Tema Warna Siap Pakai** sebagai *Unique Selling Point* (USP).

2. **Jual Sebagai Jasa Pembuatan Website Jadi ke Klien Wedding Organizer**:
   - Tawarkan jasa website lengkap ke WO lokal di kota Anda.
   - Rekomendasi Harga: **Rp 1.500.000 – Rp 4.500.000 per website klien** (termasuk domain & hosting tahunan).
   - Waktu pengerjaan hanya butuh 15-30 menit karena Anda hanya perlu menyesuaikan data di `config.js`!

---

## 📜 Ketentuan Lisensi

- **Lisensi Penggunaan Bebas**: Anda berhak menggunakan template ini untuk proyek pribadi maupun proyek klien komersial tanpa batasan jumlah klien.
- **Hak Modifikasi Penuh**: Anda berhak memodifikasi kode, tata letak, warna, dan konten sesuai kebutuhan bisnis Anda.

---
*Dibuat dengan dedikasi tinggi untuk mendukung kemajuan industri pernikahan di Indonesia.*
