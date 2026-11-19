# Panduan Integrasi Paket Komersial 10 Modul Animasi Button Dark & Light Mode

Selamat datang di paket komersial **10-in-1 Dark & Light Mode Animated Toggle Buttons**. Paket ini dibuat dengan standar kode industri, 100% Pure Vanilla HTML5, CSS3, dan JavaScript murni, siap digunakan (*plug & play*) pada website apa pun, atau dijual kembali (*re-sell*) sebagai produk digital template/komponen.

---

## 📁 Daftar 10 Modul Standalone

Setiap modul berada di foldernya masing-masing dan dapat berjalan mandiri:

1. **`Module 01 - Celestial Morph/`** : Morfisme SVG dinamis antara Matahari 8-sinar dan Bulan Sabit berkawah.
2. **`Module 02 - Cyber Neon Switch/`** : Saklar cyberpunk bertenaga neon glow cyan/magenta dengan hexagonal track.
3. **`Module 03 - 3D Tactile Flip/`** : Saklar rocker fisik 3D skeuomorphic dengan kedalaman bayangan realistis.
4. **`Module 04 - Minimalist Pill Slide/`** : Slider pil gaya antarmuka Apple iOS / macOS dengan fisika pegas halus.
5. **`Module 05 - Day Night Horizon/`** : Jendela langit atmosferik: awan siang bergeser digantikan rasi bintang & bulan.
6. **`Module 06 - Eclipse Corona/`** : Efek gerhana matahari total dengan cincin pijar korona berlian kosmis.
7. **`Module 07 - Geometric Origami/`** : Seni lipatan kertas poligon segi-delapan yang melipat dan merekah 3D.
8. **`Module 08 - Liquid Droplet/`** : Morfisme cairan organik kenyal dengan gelombang riak elastis (*liquid ripple*).
9. **`Module 09 - Retro Mechanical Switch/`** : Tombol keycap keyboard mekanikal retro dengan audio klik sintetis Web Audio API.
10. **`Module 10 - Glassmorphism Aurora/`** : Tombol kaca tembus pandang (*frosted glass blur 20px*) dengan ambient aurora dinamis.

---

## 🚀 Cara Memasang ke Website Anda (Plug & Play dalam 3 Langkah)

Setiap modul menggunakan arsitektur universal yang kompatibel dengan WordPress, React, Next.js, Laravel, Vue, Shopify, maupun HTML statis biasa:

### Langkah 1: Salin Tombol HTML
Buka file `index.html` pada modul yang Anda inginkan, lalu salin elemen tombolnya (misalnya `<button id="themeToggle">...</button>`) dan letakkan di posisi navbar atau header website Anda.

### Langkah 2: Hubungkan File CSS
Salin file `style.css` modul tersebut ke folder proyek Anda, atau tempelkan kodenya ke file stylesheet utama website Anda:
```html
<link rel="stylesheet" href="style.css">
```

### Langkah 3: Hubungkan File JavaScript
Salin file `script.js` modul tersebut dan tautkan sebelum tag penutup `</body>`:
```html
<script src="script.js"></script>
```

---

## ⚙️ Cara Kerja & Fitur Unggulan

- **Universal Attribute `data-theme`**:
  Saat tombol diklik, JavaScript akan mengubah atribut pada tag `<html>`:
  ```html
  <html data-theme="dark"> <!-- atau data-theme="light" -->
  ```
- **Otomatis Tersimpan (`localStorage`)**:
  Pilihan mode pengunjung akan tersimpan di browser. Saat pengunjung me-refresh halaman atau membuka halaman lain di website Anda, mode tidak akan reset.
- **Deteksi Preferensi Sistem Otomatis**:
  Jika pengunjung baru pertama kali datang, script akan secara otomatis mendeteksi apakah sistem operasi/gadget pengunjung menggunakan Dark Mode atau Light Mode (`prefers-color-scheme`).
- **Custom Event `themeChanged`**:
  Jika Anda memiliki script lain yang ingin merespons perubahan mode, cukup dengarkan event ini:
  ```javascript
  window.addEventListener('themeChanged', (e) => {
      console.log('Mode sekarang:', e.detail.theme); // 'light' atau 'dark'
  });
  ```

---

## 🎨 Cara Mengubah Warna Sesuai Brand Anda
Setiap modul menggunakan **CSS Variables** di bagian atas file `style.css`:
```css
/* Mode Terang */
:root, [data-theme="light"] {
    --bg-page: #f8fafc;
    --text-primary: #0f172a;
    --accent-color: #f59e0b;
}

/* Mode Gelap */
[data-theme="dark"] {
    --bg-page: #0b0f19;
    --text-primary: #f8fafc;
    --accent-color: #38bdf8;
}
```
Cukup ganti kode warna hex di atas dengan kode warna brand website Anda atau klien Anda.

---

## 💼 Panduan Menjual Kembali Modul Ini

Anda dapat menjual modul ini dengan beberapa opsi strategi:
1. **Paket Satuan (Per Module)**: Jual modul individual (misal: "Cyber Neon Switch Module" atau "Apple Style Pill Slider") seharga Rp 25.000 - Rp 50.000 per modul.
2. **Paket Bundle Lengkap (10-in-1)**: Jual seluruh folder `DarkLight Mode` sebagai satu paket lengkap seharga Rp 150.000 - Rp 250.000.
3. **Sebagai Nilai Tambah Jasa Pembuatan Website**: Tambahkan opsi *"Fitur Dark Mode Interaktif Premium"* sebagai upsell layanan web senilai Rp 300.000 - Rp 500.000 kepada klien Anda.

---

## 💬 Dukungan & Komunitas
Jika Anda memiliki pertanyaan teknis atau ingin meminta penambahan modul lainnya:
- Discord Resmi: **https://discord.gg/zantofa**
