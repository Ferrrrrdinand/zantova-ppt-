const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

console.log('=== VERIFYING SIMPLIFIED CONTENT ACROSS PRESENTATION DECK & WEB VIEW ===\n');

const checks = [
    { label: 'Slide 01 Tagline', text: 'RUMAH DIGITAL BAGI SELURUH KREATOR KREATIF' },
    { label: 'Slide 01 Subtext', text: 'Platform digital terpadu yang membantu para kreator mengubah ide kreatif menjadi karya bernilai jual' },
    { label: 'Slide 04 Dilema Kreator', text: 'Masalah nyata yang dialami jutaan kreator saat ini' },
    { label: 'Slide 04 Flow 1', text: 'Ide Kreatif (Masih di Draf)' },
    { label: 'Slide 04 Flow 2', text: 'Aplikasi Terpisah-pisah (Ribet)' },
    { label: 'Slide 04 Flow 3', text: 'Sulit Jual & Potongan Besar' },
    { label: 'Slide 04 Flow 4', text: 'Ekosistem Satu Atap ZANTOVA' },
    { label: 'Slide 05 Friksi 1', text: 'Aplikasi Terpisah-pisah &amp; Ribet' },
    { label: 'Slide 05 Friksi 2', text: 'Potongan Komisi Terlalu Besar (30%–50%)' },
    { label: 'Slide 05 Friksi 3', text: 'Penghasilan Naik-Turun (Tidak Pasti)' },
    { label: 'Slide 06 Peluang TAM', text: 'Total perputaran uang industri konten kreatif, desain, dan media digital di seluruh dunia saat ini.' },
    { label: 'Slide 06 Peluang SAM', text: 'Kebutuhan belanja desain digital, template website, aset 3D, dan materi promosi UMKM di tanah air.' },
    { label: 'Slide 06 Peluang SOM', text: 'Target masuk akal tahap awal: Cukup meraih ~0,1% pasar lokal dengan melayani 10.000 kreator aktif dan 500 UMKM/agensi.' },
    { label: 'Slide 07 Gagasan Utama CIPTAKAN', text: 'Tuangkan ide kreatif tanpa repot urusan teknis yang membingungkan.' },
    { label: 'Slide 07 Gagasan Utama BANGUN', text: 'Ubah file desain mentah menjadi produk digital rapi yang siap dijual.' },
    { label: 'Slide 07 Gagasan Utama PASARKAN', text: 'Jual langsung ke pembeli lokal dan internasional dengan bagi hasil adil.' },
    { label: 'Slide 07 Gagasan Utama KEMBANGKAN', text: 'Bangun basis penggemar setia dan dapatkan pesanan proyek dari perusahaan besar.' },
    { label: 'Slide 07 Gagasan Utama BERDAYAKAN', text: 'Raih penghasilan mandiri dengan perlindungan hak cipta 100% milik Anda.' },
    { label: 'Slide 09 5W+1H WHAT', text: 'ZANTOVA adalah website terpadu tempat kreator memamerkan portofolio, menjual karya digital' },
    { label: 'Slide 09 5W+1H WHO', text: 'Pengguna: Desainer grafis, ilustrator, kreator 3D, musisi, dan developer web.' },
    { label: 'Slide 09 5W+1H WHY', text: 'Karena saat ini kreator sulit menjual karya dan sering terpotong biaya tinggi' },
    { label: 'Slide 09 5W+1H WHEN', text: 'Berawal dari awal tahun 2026 (perancangan &amp; riset), hingga kini bersiap meluncurkan, dengan target paling lambat tahun 2027' },
    { label: 'Slide 09 5W+1H WHERE', text: 'Berjalan di sistem online (cloud), sehingga kreator dari kota mana pun di Indonesia' },
    { label: 'Slide 09 5W+1H HOW', text: 'Kreator upload karya ➔ Pembeli bayar via QRIS/transfer ➔ Uang langsung diteruskan ke kreator' },
    { label: 'Slide 10 Alur 7 Tahap', text: '7 langkah mudah dari punya ide di kepala hingga menjadi uang di rekening Anda.' },
    { label: 'Slide 11 Modul Produk', text: 'Fitur-fitur lengkap yang siap memudahkan kreator berkarya dan berjualan setiap hari.' },
    { label: 'Slide 12 Ekosistem', text: 'Ekosistem yang Saling Menguntungkan' },
    { label: 'Slide 12 Flow', text: 'Makin Banyak Kreator Bergabung → Koleksi Karya Makin Lengkap &amp; Bagus' },
    { label: 'Slide 13 Target Pasar', text: 'Empat kelompok utama yang langsung merasakan manfaat nyata dari ZANTOVA.' },
    { label: 'Slide 14 Model Bisnis', text: 'Cara ZANTOVA Menghasilkan Pendapatan' },
    { label: 'Slide 14 Sumber 1', text: 'Komisi Penjualan Karya' },
    { label: 'Slide 14 Sumber 2', text: 'Langganan Akun Pro' },
    { label: 'Slide 14 Sumber 3', text: 'Paket Lisensi Bisnis (B2B)' },
    { label: 'Slide 14 Sumber 4', text: 'Kerjasama Brand &amp; Kampus' },
    { label: 'Slide 15 BMC Redesign', text: '01 • SUMBER KARYA (INPUT)' },
    { label: 'Slide 16 Keuangan Unit', text: 'Hitungan Untung Tiap 1 Karya Terjual' },
    { label: 'Slide 17 Chat Dialog', text: 'Tanya jawab interaktif seputar keunggulan utama' },
    { label: 'Slide 18 5 Pilar Keunggulan', text: 'Lima alasan utama mengapa kreator dan pembeli lebih memilih ZANTOVA' },
    { label: 'Slide 19 Traksi & Bukti', text: 'Rencana nyata dan langkah terarah ZANTOVA menuju peluncuran resmi yang sukses.' },
    { label: 'Slide 20 Tim & Roadmap', text: 'Para penggagas ZANTOVA dan rencana bertahap membangun masa depan ekonomi kreatif.' },
    { label: 'Slide 21 Kemitraan The Ask', text: 'Kumpulkan 5.000 hati bersama rekan mahasiswa untuk membuka kotak hadiah, dan scan seluruh QR code resmi ZANTOVA' }
];

let allPassed = true;
checks.forEach(c => {
    const count = (html.match(new RegExp(c.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    if (count >= 1) {
        console.log(`✓ [${count}x] ${c.label}`);
    } else {
        console.error(`✗ MISSING: ${c.label} ("${c.text}")`);
        allPassed = false;
    }
});

console.log('\n--- VERIFICATION RESULT ---');
if (allPassed) {
    console.log('🎉 ALL 41 CONTENT CRITERIA CONFIRMED PRESENT IN INDEX.HTML!');
} else {
    console.error('⚠️ SOME CONTENT CHECKS FAILED!');
    process.exit(1);
}
