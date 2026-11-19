# Panduan Integrasi Modul Loading Page (5-in-1 Premium Templates)

Paket ini menyediakan 5 tema animasi loading page modern dengan standar komersial tinggi, siap digunakan untuk website klien, portfolio, toko online, hingga aplikasi SaaS.

---

## 📁 Daftar Folder & Tema
1. **`Template 1 - Luxury Gold/`** : Tema royal wedding, perhiasan mewah, hotel bintang 5, undangan VIP.
2. **`Template 2 - Cyberpunk Tech/`** : Tema futuristik sci-fi, web3 crypto, gaming studio, security.
3. **`Template 3 - Minimalist Glass/`** : Tema glassmorphism frosted glass modern, agency, desainer, fotografer.
4. **`Template 4 - Playful Store/`** : Tema e-commerce ceria, tas belanja goyang, bakery, toko fashion anak/remaja.
5. **`Template 5 - Business Pro/`** : Tema dashboard korporat, fintech, analitik data, checklist verifikasi sistem.

---

## 🚀 Cara Pasang ke Website Anda (Plug and Play)

Setiap template bersifat **Standalone (Mandiri)**. Anda cukup menyalin file dari folder tema yang diinginkan:

### Langkah 1: Pindahkan File
Salin 3 file dari folder tema yang Anda pilih:
- `index.html` (atau salin bagian loader ke file HTML website Anda)
- `style.css` (hubungkan dengan `<link rel="stylesheet" href="style.css">`)
- `script.js` (hubungkan di bagian bawah sebelum `</body>`)

### Langkah 2: Struktur HTML Dasar
Cukup tempatkan kontainer loader tepat setelah tag `<body>`:
```html
<body>
    <!-- Paste kontainer loader pilihan Anda di sini (misal: #luxury-loader atau #glass-loader) -->
    
    <!-- Konten asli website Anda ditempatkan di sini -->
    <main class="page-content">
        <!-- Konten website -->
    </main>

    <script src="script.js"></script>
</body>
```

### Langkah 3: Mengatur Durasi Loading
Buka file `script.js` pada tema yang dipilih, lalu sesuaikan variabel `duration`:
```javascript
const duration = 2400; // Ubah nilai ini dalam milidetik (misal: 1500 untuk 1.5 detik, 3000 untuk 3 detik)
```

### Langkah 4: Mode Preview / Infinite Loop
Di setiap template terdapat tombol kontrol di pojok kanan bawah:
- **Mode Auto Selesai**: Mensimulasikan loading dan langsung membuka halaman utama.
- **Mode Loop Terus (Preview)**: Berguna saat Anda ingin memamerkan animasi ke calon pembeli secara berulang tanpa me-refresh halaman.

---

## 🎨 Kustomisasi Warna
Setiap template menggunakan **CSS Custom Properties (Variables)** pada bagian `:root` di `style.css`. Anda dapat dengan mudah mengganti kode warna hex sesuai brand klien Anda:
```css
:root {
    --gold-primary: #d4af37; /* Ganti dengan kode warna brand Anda */
    --accent-blue: #38bdf8;
}
```

---

## 💬 Bantuan & Komunitas
Jika memerlukan bantuan teknis atau modul kustom lainnya:
- Discord: **https://discord.gg/zantofa**
