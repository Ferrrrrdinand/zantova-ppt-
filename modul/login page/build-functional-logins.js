const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname);

// Definisikan 100 Modul Berdasarkan 10 Bagan Fungsi Nyata
const FUNCTIONAL_THEMES = [
  // --- BAGAN 1: E-COMMERCE & TOKO ONLINE (JUALAN) (001 - 010) ---
  {
    id: '001',
    name: 'Toko Online Flash Sale Countdown',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Flash Sale',
    icon: '⚡',
    featureTitle: 'Super Flash Sale 12.12',
    featureDesc: 'Diskon hingga 85% untuk 1000 pembeli pertama. Masuk untuk klaim kupon eksklusif.',
    effectType: 'countdown-timer',
    font: { name: 'Plus Jakarta Sans', url: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap', family: "'Plus Jakarta Sans', sans-serif" },
    accent: '#ef4444',
    bgBody: '#0f0507',
    bgCard: 'rgba(28, 10, 15, 0.92)'
  },
  {
    id: '002',
    name: 'Luxury Fashion Boutique Split Screen',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Haute Boutique',
    icon: '👗',
    featureTitle: 'Maison de Luxe New Season',
    featureDesc: 'Koleksi busana adibusana musim gugur eksklusif para anggota member VIP.',
    effectType: 'luxury-showcase',
    font: { name: 'Playfair Display', url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@500;600&display=swap', family: "'Playfair Display', serif" },
    accent: '#d4af37',
    bgBody: '#0a0907',
    bgCard: 'rgba(20, 18, 14, 0.94)'
  },
  {
    id: '003',
    name: 'Digital Download Store Quick Auth',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Digital Assets',
    icon: '💾',
    featureTitle: 'Download Aset Digital Seketika',
    featureDesc: 'Akses instan ke 50.000+ template, UI kit, dan preset audio dengan lisensi komersial.',
    effectType: 'instant-download',
    font: { name: 'Space Grotesk', url: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap', family: "'Space Grotesk', sans-serif" },
    accent: '#38bdf8',
    bgBody: '#070f1a',
    bgCard: 'rgba(12, 24, 42, 0.92)'
  },
  {
    id: '004',
    name: 'Sneakerhead Raffle Drop Ticket',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Sneaker Drop',
    icon: '👟',
    featureTitle: 'Limited Sneaker Drop Raffle',
    featureDesc: 'Tiket antrean verifikasi otomatis untuk rilis sneaker edisi terbatas hari ini.',
    effectType: 'raffle-ticket',
    font: { name: 'Rajdhani', url: 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700;800&display=swap', family: "'Rajdhani', sans-serif" },
    accent: '#f97316',
    bgBody: '#120803',
    bgCard: 'rgba(28, 14, 6, 0.94)'
  },
  {
    id: '005',
    name: 'Shopping Cart Quick Auth Drawer',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Quick Checkout',
    icon: '🛒',
    featureTitle: 'Keranjang Belanja Tersimpan',
    featureDesc: '3 item menunggu di keranjang Anda. Masuk sekarang untuk klaim gratis ongkir.',
    effectType: 'cart-preview',
    font: { name: 'Inter', url: 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap', family: "'Inter', sans-serif" },
    accent: '#10b981',
    bgBody: '#06130e',
    bgCard: 'rgba(10, 28, 20, 0.92)'
  },
  {
    id: '006',
    name: 'Marketplace Multi-Vendor Merchant',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Merchant Portal',
    icon: '🏪',
    featureTitle: 'Portal Toko & Penjual Resmi',
    featureDesc: 'Kelola ribuan pesanan harian, analitik toko, dan pengiriman otomatis dari satu panel.',
    effectType: 'merchant-stats',
    font: { name: 'Plus Jakarta Sans', url: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&display=swap', family: "'Plus Jakarta Sans', sans-serif" },
    accent: '#6366f1',
    bgBody: '#0a0c1a',
    bgCard: 'rgba(17, 21, 44, 0.92)'
  },
  {
    id: '007',
    name: 'Coupon Code Discount Unlock',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Voucher Unlock',
    icon: '🎟️',
    featureTitle: 'Klaim Voucher Belanja Rp 250.000',
    featureDesc: 'Kupon otomatis diaktifkan di akun Anda seketika setelah Anda berhasil masuk.',
    effectType: 'coupon-scratch',
    font: { name: 'Outfit', url: 'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&display=swap', family: "'Outfit', sans-serif" },
    accent: '#ec4899',
    bgBody: '#140610',
    bgCard: 'rgba(28, 11, 23, 0.92)'
  },
  {
    id: '008',
    name: 'Supermarket Grocery Fresh Express',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'Fresh Mart',
    icon: '🥬',
    featureTitle: 'Bahan Segar Dikirim 30 Menit',
    featureDesc: 'Sayuran organik, buah segar, dan kebutuhan harian diantar langsung ke depan pintu Anda.',
    effectType: 'delivery-tracker',
    font: { name: 'DM Sans', url: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&display=swap', family: "'DM Sans', sans-serif" },
    accent: '#22c55e',
    bgBody: '#06140b',
    bgCard: 'rgba(11, 28, 17, 0.92)'
  },
  {
    id: '009',
    name: 'Gadget Pre-Order VIP Queue',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'VIP Tech Queue',
    icon: '📱',
    featureTitle: 'Pre-Order Flagship Smartphone',
    featureDesc: 'Nomor antrean VIP Anda diamankan. Konfirmasi login Anda untuk mengunci alokasi unit.',
    effectType: 'priority-queue',
    font: { name: 'Exo 2', url: 'https://fonts.googleapis.com/css2?family=Exo+2:wght@500;700;800&display=swap', family: "'Exo 2', sans-serif" },
    accent: '#06b6d4',
    bgBody: '#041017',
    bgCard: 'rgba(8, 24, 34, 0.92)'
  },
  {
    id: '010',
    name: 'Wholesale B2B Bulk Order Portal',
    domain: 'Bagan Jualan & E-Commerce',
    badge: 'B2B Wholesale',
    icon: '📦',
    featureTitle: 'Portal Distributor & Grosir',
    featureDesc: 'Harga khusus kontainer dan termin pembayaran 60 hari untuk mitra terdaftar resmi.',
    effectType: 'wholesale-tier',
    font: { name: 'Inter', url: 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap', family: "'Inter', sans-serif" },
    accent: '#f59e0b',
    bgBody: '#120d04',
    bgCard: 'rgba(26, 19, 8, 0.94)'
  },

  // --- BAGAN 2: PORTOFOLIO & CREATIVE STUDIO (011 - 020) ---
  {
    id: '011',
    name: 'Photographer Darkroom Lens Shutter',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Fine Photography',
    icon: '📷',
    featureTitle: 'Galeri Fotografi Resolusi Tinggi',
    featureDesc: 'Karya fotografi lanskap 60FPS dan potret monokrom dari pemenang penghargaan internasional.',
    effectType: 'camera-shutter',
    font: { name: 'Cinzel', url: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;800&family=Inter:wght@400;500&display=swap', family: "'Cinzel', serif" },
    accent: '#f3f4f6',
    bgBody: '#080809',
    bgCard: 'rgba(16, 16, 18, 0.94)'
  },
  {
    id: '012',
    name: '3D Artist Interactive Model Canvas',
    domain: 'Bagan Portofolio & Creative',
    badge: '3D Studio',
    icon: '🎨',
    featureTitle: 'Eksplorasi Render 3D Interaktif',
    featureDesc: 'Simulasi shader dinamis dan patung digital yang merespons pergerakan kursor Anda.',
    effectType: '3d-cursor-tilt',
    font: { name: 'Space Grotesk', url: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap', family: "'Space Grotesk', sans-serif" },
    accent: '#a855f7',
    bgBody: '#0d071a',
    bgCard: 'rgba(24, 12, 44, 0.92)'
  },
  {
    id: '013',
    name: 'Architect Blueprint CAD Grid',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Architecture',
    icon: '📐',
    featureTitle: 'Masterplan & Struktur Arsitektural',
    featureDesc: 'Katalog cetak biru blueprint gedung pencakar langit dan desain tata ruang kota berkelanjutan.',
    effectType: 'cad-blueprint',
    font: { name: 'Fira Code', url: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@500;700&display=swap', family: "'Fira Code', monospace" },
    accent: '#38bdf8',
    bgBody: '#03121e',
    bgCard: 'rgba(6, 26, 44, 0.92)'
  },
  {
    id: '014',
    name: 'Creative Director Typography Stage',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Art Direction',
    icon: '✒️',
    featureTitle: 'Tipografi Eksperimental & Branding',
    featureDesc: 'Desain identitas visual bernilai tinggi untuk merek-merek ternama global.',
    effectType: 'kinetic-typography',
    font: { name: 'Syne', url: 'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap', family: "'Syne', sans-serif" },
    accent: '#ff0055',
    bgBody: '#0d0408',
    bgCard: 'rgba(26, 8, 16, 0.94)'
  },
  {
    id: '015',
    name: 'UI UX Design Agency Showcase',
    domain: 'Bagan Portofolio & Creative',
    badge: 'UI/UX Agency',
    icon: '✨',
    featureTitle: 'Studi Kasus Desain Aplikasi Mobile',
    featureDesc: 'Dokumentasi interaksi mikro, prototipe figma interaktif, dan arsitektur informasi produk digital.',
    effectType: 'app-prototype',
    font: { name: 'Plus Jakarta Sans', url: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap', family: "'Plus Jakarta Sans', sans-serif" },
    accent: '#6366f1',
    bgBody: '#0a0d1d',
    bgCard: 'rgba(18, 22, 46, 0.92)'
  },
  {
    id: '016',
    name: 'Videographer Film Reel Player',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Cinematography',
    icon: '🎬',
    featureTitle: 'Showreel Sinematik 4K ProRes',
    featureDesc: 'Koleksi video iklan televisi, video musik, dan dokumenter visual berskala internasional.',
    effectType: 'film-strip',
    font: { name: 'Montserrat', url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&display=swap', family: "'Montserrat', sans-serif" },
    accent: '#e11d48',
    bgBody: '#0e0407',
    bgCard: 'rgba(24, 7, 12, 0.94)'
  },
  {
    id: '017',
    name: 'Fullstack Dev Interactive Terminal',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Fullstack Dev',
    icon: '💻',
    featureTitle: 'Console Portofolio Pengembang',
    featureDesc: 'Ketik perintah terminal untuk menjelajahi kontribusi open source, repositori, dan demo arsitektur cloud.',
    effectType: 'dev-terminal',
    font: { name: 'Share Tech Mono', url: 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap', family: "'Share Tech Mono', monospace" },
    accent: '#00ff88',
    bgBody: '#040d08',
    bgCard: 'rgba(6, 22, 14, 0.94)'
  },
  {
    id: '018',
    name: 'Motion Graphic Particle Visualizer',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Motion Graphic',
    icon: '🌊',
    featureTitle: 'Visualisasi Partikel Fluida Organik',
    featureDesc: 'Animasi jala poligon matematis dinamis yang mengalir mengelilingi kartu login Anda.',
    effectType: 'fluid-particles',
    font: { name: 'Urbanist', url: 'https://fonts.googleapis.com/css2?family=Urbanist:wght@500;600;700&display=swap', family: "'Urbanist', sans-serif" },
    accent: '#2dd4bf',
    bgBody: '#041412',
    bgCard: 'rgba(7, 28, 25, 0.92)'
  },
  {
    id: '019',
    name: 'Fashion Model Editorial Lookbook',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Editorial Lookbook',
    icon: '👠',
    featureTitle: 'Lookbook Runway Musim Semi',
    featureDesc: 'Fotografi runway Milan dan Paris dengan pergerakan transisi slide editorial majalah mode.',
    effectType: 'editorial-curtain',
    font: { name: 'Bodoni Moda', url: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,600;0,700;1,400&family=Inter:wght@400;500&display=swap', family: "'Bodoni Moda', serif" },
    accent: '#e0a899',
    bgBody: '#171013',
    bgCard: 'rgba(33, 21, 26, 0.94)'
  },
  {
    id: '020',
    name: 'Audio Producer Studio Master Console',
    domain: 'Bagan Portofolio & Creative',
    badge: 'Audio Mastering',
    icon: '🎚️',
    featureTitle: 'Studio Rekaman & Audio Mastering',
    featureDesc: 'Portofolio mixing audio Dolby Atmos dan produksi soundtrack orkestra dengan visualizer frekuensi live.',
    effectType: 'audio-equalizer',
    font: { name: 'Rajdhani', url: 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&display=swap', family: "'Rajdhani', sans-serif" },
    accent: '#f59e0b',
    bgBody: '#110d05',
    bgCard: 'rgba(26, 19, 7, 0.94)'
  }
];

// Helper data 80 tema lainnya untuk Domain 3 - Domain 10
const OTHER_DOMAINS = [
  // DOMAIN 3: SAAS & WEB APPS (021 - 030)
  {
    domain: 'Bagan SaaS & Web Application',
    items: [
      { id: '021', name: 'Cloud Analytics Realtime KPI Metrics', badge: 'Cloud SaaS', icon: '📊', title: 'Pantau 10 Juta Metrik Event', desc: 'Pemantauan throughput data server, tingkat konversi, dan latensi API secara realtime.', accent: '#6366f1', bgBody: '#0a0d1d', font: 'Plus Jakarta Sans' },
      { id: '022', name: 'Project Management Kanban Board Preview', badge: 'Kanban SaaS', icon: '📋', title: 'Alur Kerja Tim Kolaboratif', desc: 'Seret dan lepas tugas, tetapkan sprint, dan pantau progres proyek lintas departemen.', accent: '#0ea5e9', bgBody: '#06121e', font: 'Inter' },
      { id: '023', name: 'AI Prompt Playground Model Selector', badge: 'AI Playground', icon: '🤖', title: 'Studio Inferensi Model AI', desc: 'Akses API model LLM terkini, tuning parameter suhu, dan eksekusi streaming respons.', accent: '#10b981', bgBody: '#06140e', font: 'Space Grotesk' },
      { id: '024', name: 'CRM Sales Pipeline Conversion Funnel', badge: 'Sales CRM', icon: '📈', title: 'Otomatisasi Corong Penjualan', desc: 'Tutup kesepakatan lebih cepat dengan skor prospek prediktif berbasis kecerdasan buatan.', accent: '#f59e0b', bgBody: '#120d04', font: 'Outfit' },
      { id: '025', name: 'Cloud Server Status & Ping Monitor', badge: 'DevOps Cloud', icon: '☁️', title: 'Uptime Sistem Global 99.99%', desc: 'Pemeriksaan kesehatan klaster Kubernetes di 40 wilayah pusat data seluruh dunia.', accent: '#38bdf8', bgBody: '#05111c', font: 'DM Sans' },
      { id: '026', name: 'Git Code Commit Stream Repository', badge: 'Git Hosting', icon: '🌿', title: 'Kolaborasi Kode Tanpa Hambatan', desc: 'Pull request review, CI/CD pipeline otomatis, dan analisis kerentanan keamanan kode.', accent: '#a855f7', bgBody: '#0e071c', font: 'Fira Code' },
      { id: '027', name: 'Email Campaign Automations Flow', badge: 'Email Marketing', icon: '✉️', title: 'Jangkau 500.000 Pelanggan Aktif', desc: 'Editor visual email drag-and-drop dengan pengujian A/B split cerdas.', accent: '#ec4899', bgBody: '#140610', font: 'Urbanist' },
      { id: '028', name: 'Customer Support Helpdesk Ticket', badge: 'Helpdesk Support', icon: '🎧', title: 'Dukungan Pelanggan Cepat 24/7', desc: 'Pusat tiket bantuan terpadu dengan integrasi WhatsApp, Live Chat, dan Email.', accent: '#06b6d4', bgBody: '#041219', font: 'Inter' },
      { id: '029', name: 'Workflow Integrator Zapier Style', badge: 'Automation App', icon: '⚡', title: 'Hubungkan 2.000+ Layanan Web', desc: 'Buat pemicu otomatisasi tanpa koding antara database, spreadsheet, dan webhook.', accent: '#f97316', bgBody: '#140702', font: 'Plus Jakarta Sans' },
      { id: '030', name: 'Web Design Artboard Canvas Preview', badge: 'Design Canvas', icon: '📐', title: 'Editor Kanvas Desain Kolaboratif', desc: 'Desain prototipe antarmuka bersama tim secara langsung dengan mode multi-kursor.', accent: '#22c55e', bgBody: '#06140b', font: 'Outfit' }
    ]
  },
  // DOMAIN 4: FINTECH & PERBANKAN (031 - 040)
  {
    domain: 'Bagan Fintech & Bank',
    items: [
      { id: '031', name: '3D Gold Chip Bank Card Authentication', badge: 'Private Banking', icon: '💳', title: 'Layanan Perbankan Prioritas VIP', desc: 'Verifikasi keamanan kartu platinum dengan perlindungan enkripsi quantum 256-bit.', accent: '#d4af37', bgBody: '#0b0906', font: 'Cinzel' },
      { id: '032', name: 'Stock Market Candlestick Live Chart', badge: 'Stock Trading', icon: '💹', title: 'Terminal Trading Saham Wall Street', desc: 'Grafik candlestick live, kedalaman pasar order book, dan eksekusi secepat kilat.', accent: '#22c55e', bgBody: '#05130b', font: 'Rajdhani' },
      { id: '033', name: 'Crypto Web3 Wallet Connect Simulation', badge: 'Web3 Crypto', icon: '🪙', title: 'Gerbang Desentralisasi Web3', desc: 'Masuk dengan dompet digital Anda untuk mengelola aset DeFi, staking, dan NFT.', accent: '#6366f1', bgBody: '#090c1e', font: 'Space Grotesk' },
      { id: '034', name: 'Personal Expense Budget Ring', badge: 'Money Planner', icon: '👛', title: 'Manajemen Keuangan Pribadi Cerdas', desc: 'Analisis pengeluaran bulanan otomatis dengan target tabungan cerdas.', accent: '#38bdf8', bgBody: '#06111e', font: 'Inter' },
      { id: '035', name: 'Invoice & Payroll Merchant Gateway', badge: 'Payroll Gateway', icon: '🧾', title: 'Penggajian Otomatis Karyawan', desc: 'Kelola faktur vendor dan transfer gaji massal hanya dalam satu kali klik.', accent: '#10b981', bgBody: '#05140e', font: 'Plus Jakarta Sans' },
      { id: '036', name: 'Biometric Fingerprint Laser Scanner', badge: 'Biometric Auth', icon: '🩻', title: 'Verifikasi Pemindai Sidik Jari', desc: 'Sentuh area sensor laser untuk otentikasi identitas biometrik tingkat militer.', accent: '#00ff88', bgBody: '#030e07', font: 'Share Tech Mono' },
      { id: '037', name: 'Mutual Fund Investment Growth', badge: 'Mutual Fund', icon: '🌱', title: 'Portofolio Investasi Reksa Dana', desc: 'Imbal hasil optimal yang terdiversifikasi di berbagai instrumen pasar uang terpercaya.', accent: '#34d399', bgBody: '#06140e', font: 'DM Sans' },
      { id: '038', name: 'Credit Score Radial Gauge Meter', badge: 'Credit Health', icon: '🎯', title: 'Cek Skor Kredit Finansial Anda', desc: 'Pantau kesehatan kredit Anda secara gratis tanpa memengaruhi skor riwayat.', accent: '#f59e0b', bgBody: '#120d04', font: 'Outfit' },
      { id: '039', name: 'Micro-Lending Installment Calculator', badge: 'Micro Lending', icon: '🏦', title: 'Kalkulator Pinjaman Usaha Mikro', desc: 'Simulasi cicilan bunga rendah dan persetujuan instan untuk permodalan UMKM.', accent: '#0ea5e9', bgBody: '#04101a', font: 'Inter' },
      { id: '040', name: 'Forex Currency Exchange Live Ticker', badge: 'Forex Exchange', icon: '💱', title: 'Pertukaran Valuta Asing Global', desc: 'Konversi 150+ mata uang dunia dengan nilai tukar kompetitif antar-bank.', accent: '#a855f7', bgBody: '#0e061c', font: 'Rajdhani' }
    ]
  },
  // DOMAIN 5: EDUKASI & KAMPUS (041 - 050)
  {
    domain: 'Bagan Edukasi & LMS',
    items: [
      { id: '041', name: 'University Student Academic Portal', badge: 'Campus LMS', icon: '🎓', title: 'Sistem Informasi Akademik Mahasiswa', desc: 'Akses jadwal kuliah, pengisian KRS, transkrip nilai, dan perpustakaan digital kampus.', accent: '#0284c7', bgBody: '#05111c', font: 'Plus Jakarta Sans' },
      { id: '042', name: 'Interactive Coding Bootcamp Console', badge: 'Coding Bootcamp', icon: '💻', title: 'Belajar Coding Berbasis Proyek', desc: 'Tantangan algoritma interaktif, ulasan kode mentor, dan persiapan karir software engineer.', accent: '#22c55e', bgBody: '#06140a', font: 'Fira Code' },
      { id: '043', name: 'Language Learning Daily Streak Fire', badge: 'Language App', icon: '🔥', title: 'Pertahankan Streak Belajar 45 Hari', desc: 'Kuasai bahasa asing dengan latihan percakapan harian interaktif bersama penutur asli.', accent: '#f97316', bgBody: '#140803', font: 'Comfortaa' },
      { id: '044', name: 'Medical Anatomy Interactive Atlas', badge: 'Medical School', icon: '🫀', title: 'Atlas Anatomi Medis 3D', desc: 'Pembelajaran struktur organ tubuh manusia resolusi tinggi untuk mahasiswa kedokteran.', accent: '#ef4444', bgBody: '#140507', font: 'Inter' },
      { id: '045', name: 'Gamified Elementary Quiz Badge', badge: 'Kids Learning', icon: '⭐', title: 'Petualangan Kuis Sains Cilik', desc: 'Kumpulkan bintang prestasi dan lencana pahlawan matematika dengan permainan seru.', accent: '#facc15', bgBody: '#141103', font: 'Fredoka' },
      { id: '046', name: 'Conservatory Piano Keys Academy', badge: 'Music Academy', icon: '🎹', title: 'Akademi Musik Klasik & Piano', desc: 'Partitur nada interaktif, teori harmoni musik, dan pelajaran masterclass virtuso.', accent: '#e2e8f0', bgBody: '#0a0a0c', font: 'Playfair Display' },
      { id: '047', name: 'Certification Exam Proctoring Shield', badge: 'Exam Proctoring', icon: '🛡️', title: 'Ujian Sertifikasi Internasional Resmi', desc: 'Sistem pengawasan ujian online terakreditasi dengan deteksi integritas kamera AI.', accent: '#6366f1', bgBody: '#090c1e', font: 'Space Grotesk' },
      { id: '048', name: 'Digital Book Library Catalog Flip', badge: 'E-Library', icon: '📚', title: 'Perpustakaan Digital 1 Juta Buku', desc: 'Pinjam buku elektronik, jurnal ilmiah internasional, dan buku audio gratis.', accent: '#10b981', bgBody: '#05140e', font: 'Merriweather' },
      { id: '049', name: 'Academic Research Paper Archive', badge: 'Research Archive', icon: '🔬', title: 'Arsip Riset & Publikasi Ilmiah', desc: 'Akses naskah peer-reviewed di bidang bioteknologi, fisika partikel, dan AI.', accent: '#06b6d4', bgBody: '#041219', font: 'Inter' },
      { id: '050', name: 'Virtual Classroom Live Webinar Stream', badge: 'Live Classroom', icon: '🎥', title: 'Ruang Kelas Webinar Interaktif', desc: 'Bergabung dalam sesi tanya-jawab langsung bersama para profesor terkemuka dunia.', accent: '#ec4899', bgBody: '#140610', font: 'Plus Jakarta Sans' }
    ]
  },
  // DOMAIN 6: GAMING & ESPORTS (051 - 060)
  {
    domain: 'Bagan Gaming & Esports',
    items: [
      { id: '051', name: 'Cyberpunk Battle Pass Tier Unlock', badge: 'Battle Pass', icon: '🎖️', title: 'Musim 5: Neo Horizon Battle Pass', desc: 'Buka 100 tingkatan skin senjata legendaris, kendaraan cyber, dan koin premium.', accent: '#00f3ff', bgBody: '#060a16', font: 'Orbitron' },
      { id: '052', name: 'RPG Fantasy Inventory Quest Log', badge: 'Fantasy RPG', icon: '⚔️', title: 'Buku Catatan Petualang Alam Gaib', desc: 'Periksa senjata mistis, ramuan kesehatan, dan misi pembantaian naga kuno.', accent: '#f59e0b', bgBody: '#120d04', font: 'Cinzel' },
      { id: '053', name: 'FPS Tactical Crosshair Weapon Inspect', badge: 'Tactical Shooter', icon: '🎯', title: 'Inspeksi Senjata Taktis Tempur', desc: 'Kustomisasi bidikan crosshair, peredam suara, dan skin senjata kamuflase.', accent: '#ef4444', bgBody: '#120507', font: 'Rajdhani' },
      { id: '054', name: 'Retro 8-Bit Arcade Joystick Console', badge: 'Retro Arcade', icon: '🕹️', title: 'Mesin Dingdong Klasik 1984', desc: 'Masukkan koin virtual Anda untuk memulai babak bos terakhir dan pecahkan skor.', accent: '#ffd700', bgBody: '#0a0a0a', font: 'Press Start 2P' },
      { id: '055', name: 'Esports Tournament Bracket Arena', badge: 'Esports Arena', icon: '🏆', title: 'Grand Final Turnamen Dunia', desc: 'Daftar tim Anda untuk perebutan piala kejuaraan bergengsi total hadiah $2.000.000.', accent: '#8b5cf6', bgBody: '#0a0718', font: 'Teko' },
      { id: '056', name: 'Gaming Server Community Voice Hub', badge: 'Voice Server', icon: '🎙️', title: 'Pusat Komunitas Suara Gamers', desc: 'Saluran obrolan audio suara rendah latensi untuk koordinasi tim saat pertandingan.', accent: '#5865f2', bgBody: '#0c0e1e', font: 'Inter' },
      { id: '057', name: 'Space Orbital Flight Cockpit HUD', badge: 'Space Sim', icon: '🚀', title: 'Kokpit Simulator Tempur Antariksa', desc: 'Kemudikan kapal penjelajah bintang melewati sabuk asteroid menuju stasiun luar angkasa.', accent: '#38bdf8', bgBody: '#030b14', font: 'Exo 2' },
      { id: '058', name: 'Visual Novel Anime Dialog Box', badge: 'Visual Novel', icon: '🌸', title: 'Kisah Cinta Musim Semi Tokyo', desc: 'Tentukan pilihan dialog Anda untuk membuka jalan cerita alternatif dan akhir rahasia.', accent: '#f472b6', bgBody: '#170912', font: 'Urbanist' },
      { id: '059', name: 'Speedrun Timer Record Leaderboard', badge: 'Speedrun Hub', icon: '⏱️', title: 'Papan Rekor Kecepatan Dunia', desc: 'Rekor dunia tercepat penyelesaian game tanpa cheat terverifikasi video kamera.', accent: '#22c55e', bgBody: '#041209', font: 'Silkscreen' },
      { id: '060', name: 'Mech Titan Hangar Armor Bay', badge: 'Mech Garage', icon: '🤖', title: 'Hanggar Robot Raksasa Titan', desc: 'Pasang persenjataan peluncur roket dan perisai plasma sebelum diterjunkan ke medan laga.', accent: '#ea580c', bgBody: '#140803', font: 'Chakra Petch' }
    ]
  },
  // DOMAIN 7: CORPORATE & ENTERPRISE (061 - 070)
  {
    domain: 'Bagan Corporate & Legal',
    items: [
      { id: '061', name: 'Fortune 500 Boardroom Executive', badge: 'Executive Suite', icon: '🏢', title: 'Portal Dewan Direksi Eksekutif', desc: 'Dokumen rapat strategis rahasia dan persetujuan aksi korporasi terenkripsi tingkat tinggi.', accent: '#d4af37', bgBody: '#0a0907', font: 'Cinzel' },
      { id: '062', name: 'Legal Counsel Wax Seal Document', badge: 'Legal Counsel', icon: '⚖️', title: 'Firma Hukum & Notariat Resmi', desc: 'Penyimpanan akta perjanjian hukum, kuasa hukum, dan tanda tangan digital sah negara.', accent: '#a78bfa', bgBody: '#0c0a1a', font: 'Playfair Display' },
      { id: '063', name: 'Compliance Audit Trust Shield', badge: 'Compliance Audit', icon: '🛡️', title: 'Sertifikasi Kepatuhan ISO 27001', desc: 'Laporan audit keamanan informasi, perlindungan data pribadi, dan sertifikat kepatuhan.', accent: '#10b981', bgBody: '#05140e', font: 'Inter' },
      { id: '064', name: 'HR Employee Talent Onboarding', badge: 'HR Onboarding', icon: '👥', title: 'Portal Penyambutan Karyawan Baru', desc: 'Selesaikan dokumen ketenagakerjaan, klaim asuransi kesehatan, dan modul pelatihan.', accent: '#0ea5e9', bgBody: '#05111c', font: 'Plus Jakarta Sans' },
      { id: '065', name: 'Global Freight Logistics Cargo Tracker', badge: 'Freight Logistics', icon: '🚢', title: 'Pelacakan Kargo Petikemas Dunia', desc: 'Status pengiriman armada kapal kontainer dan izin kepabeanan internasional live.', accent: '#f59e0b', bgBody: '#120d04', font: 'Rajdhani' },
      { id: '066', name: 'Luxury Penthouse Real Estate Gallery', badge: 'Luxury Real Estate', icon: '🏙️', title: 'Hunian Mewah Penthouse Jakarta', desc: 'Tur virtual 360 derajat unit apartemen mewah dengan pemandangan cakrawala kota.', accent: '#e2e8f0', bgBody: '#0d0d0f', font: 'Marcellus' },
      { id: '067', name: 'Strategic Management Consulting Matrix', badge: 'Consulting Matrix', icon: '♟️', title: 'Konsultan Manajemen Strategis Global', desc: 'Analisis pasar komprehensif, efisiensi rantai pasok, dan rencana transformasi bisnis.', accent: '#6366f1', bgBody: '#0a0d1d', font: 'DM Sans' },
      { id: '068', name: 'Energy Grid & Petroleum Telemetry', badge: 'Energy Telemetry', icon: '⚡', title: 'Pusat Distribusi Energi Listrik', desc: 'Telemetri pembangkit listrik tenaga surya dan kestabilan jaringan transmisi nasional.', accent: '#eab308', bgBody: '#130f03', font: 'Space Grotesk' },
      { id: '069', name: 'Smart Factory Industry 4.0 IoT', badge: 'Industry 4.0', icon: '🏭', title: 'Otomatisasi Pabrik Manufaktur Cerdas', desc: 'Pemantauan robot perakitan industri dan pemeliharaan prediktif mesin pabrik.', accent: '#06b6d4', bgBody: '#041219', font: 'Chakra Petch' },
      { id: '070', name: 'Official Citizen E-Government Portal', badge: 'E-Government', icon: '🏛️', title: 'Layanan Administrasi Kependudukan', desc: 'Pengurusan dokumen identitas sipil, perizinan terpadu, dan perpajakan online aman.', accent: '#3b82f6', bgBody: '#06101c', font: 'Open Sans' }
    ]
  },
  // DOMAIN 8: KESEHATAN & MEDIS (071 - 080)
  {
    domain: 'Bagan Kesehatan & Medis',
    items: [
      { id: '071', name: 'Hospital Patient Vital ECG Heartbeat', badge: 'Hospital EHR', icon: '🏥', title: 'Rekam Medis Pasien Terintegrasi', desc: 'Grafik detak jantung live, riwayat pengobatan, dan hasil pemeriksaan laboratorium.', accent: '#ef4444', bgBody: '#140507', font: 'Plus Jakarta Sans' },
      { id: '072', name: 'Fitness Tracker Calorie Burn Ring', badge: 'Fitness Tracker', icon: '🏃', title: 'Pelacak Target Kebugaran & Kalori', desc: 'Capaian 10.000 langkah harian, durasi tidur nyenyak, dan detak jantung istirahat.', accent: '#22c55e', bgBody: '#05140b', font: 'Outfit' },
      { id: '073', name: 'Dental Clinic Smile Consultation', badge: 'Dental Care', icon: '🦷', title: 'Klinik Gigi & Estetika Senyuman', desc: 'Jadwalkan konsultasi kawat gigi, pemutihan gigi, dan perawatan gigi keluarga.', accent: '#0ea5e9', bgBody: '#04111c', font: 'DM Sans' },
      { id: '074', name: 'Digital Pharmacy Rx Prescription Refill', badge: 'E-Pharmacy', icon: '💊', title: 'Apotek Online & Resep Dokter', desc: 'Penebusan obat resep terverifikasi apoteker berlisensi diantar langsung ke rumah.', accent: '#10b981', bgBody: '#05140e', font: 'Inter' },
      { id: '075', name: 'Mindfulness Meditation Calm Audio', badge: 'Mindfulness App', icon: '🧘', title: 'Sesi Meditasi Ketenangan Pikiran', desc: 'Koleksi audio pernapasan terpandu untuk mengurangi stres dan meningkatkan kualitas tidur.', accent: '#a855f7', bgBody: '#0f071c', font: 'Urbanist' },
      { id: '076', name: 'Telehealth Video Consultation Room', badge: 'Telehealth', icon: '🩺', title: 'Konsultasi Dokter Spesialis Video', desc: 'Bicara langsung dengan dokter umum dan spesialis dari kenyamanan rumah Anda.', accent: '#06b6d4', bgBody: '#041219', font: 'Plus Jakarta Sans' },
      { id: '077', name: 'Nutrition Macro Meal Planner', badge: 'Nutrition App', icon: '🥗', title: 'Perencana Menu Diet Nutrisi Sehat', desc: 'Penghitung asupan protein, karbohidrat, dan lemak sesuai tujuan berat badan Anda.', accent: '#84cc16', bgBody: '#0c1404', font: 'Outfit' },
      { id: '078', name: 'Diagnostic Blood Lab Results Portal', badge: 'Diagnostic Lab', icon: '🩸', title: 'Hasil Uji Darah & Biokimia', desc: 'Unduh laporan hasil tes darah lengkap dengan penjelasan parameter kesehatan Anda.', accent: '#dc2626', bgBody: '#130406', font: 'Inter' },
      { id: '079', name: 'Optometry Vision Chart Eye Clinic', badge: 'Eye Clinic', icon: '👁️', title: 'Klinik Pemeriksaan Kesehatan Mata', desc: 'Tes ketajaman penglihatan, resep kacamata, dan pemeriksaan retina digital komprehensif.', accent: '#38bdf8', bgBody: '#04111c', font: 'Space Grotesk' },
      { id: '080', name: 'Yoga Studio Zen Garden Atmosphere', badge: 'Yoga Studio', icon: '🌿', title: 'Studio Yoga & Relaksasi Holistik', desc: 'Pemesanan kelas Vinyasa, Hatha, dan Yin Yoga bersama instruktur bersertifikasi.', accent: '#34d399', bgBody: '#05140e', font: 'Comfortaa' }
    ]
  },
  // DOMAIN 9: TRAVEL & BOOKING (081 - 090)
  {
    domain: 'Bagan Travel & Booking',
    items: [
      { id: '081', name: 'First Class Airline Boarding Pass Flip', badge: 'First Class Airline', icon: '✈️', title: 'Tiket Boarding Pass Kelas Utama', desc: 'Pilihan kursi suites privat, akses lounge bandara eksekutif, dan menu gastronomi.', accent: '#38bdf8', bgBody: '#04101c', font: 'Plus Jakarta Sans' },
      { id: '082', name: '5-Star Luxury Private Resort Villa', badge: 'Luxury Resort', icon: '🏝️', title: 'Resor Mewah Tepi Pantai Bali', desc: 'Villa kolam renang pribadi dengan pemandangan laut matahari terbenam spektakuler.', accent: '#f59e0b', bgBody: '#130d04', font: 'Playfair Display' },
      { id: '083', name: 'Supercar Exotic Rental Showroom', badge: 'Supercar Rental', icon: '🏎️', title: 'Sewa Supercar Ferrari & Lamborghini', desc: 'Rasakan adrenalin mengendarai mobil sport impian dengan asuransi all-inclusive.', accent: '#ef4444', bgBody: '#140507', font: 'Rajdhani' },
      { id: '084', name: 'High Speed Railway Train Route', badge: 'Bullet Train', icon: '🚄', title: 'Kereta Cepat Antarkota 350 Km/Jam', desc: 'Pemesanan tiket kereta cepat dengan pemilihan gerbong eksekutif dan ruang kerja.', accent: '#06b6d4', bgBody: '#041219', font: 'Inter' },
      { id: '085', name: 'Alpine Expedition Mountain Trek', badge: 'Alpine Expedition', icon: '🏔️', title: 'Ekspedisi Pendakian Pegunungan Alpen', desc: 'Pemandu gunung berpengalaman untuk pendakian puncak salju dan kemah alam liar.', accent: '#67e8f9', bgBody: '#05121a', font: 'Outfit' },
      { id: '086', name: 'Mediterranean Yacht Ocean Charter', badge: 'Yacht Charter', icon: '⛵', title: 'Sewa Kapal Pesiar Mewah Mediterania', desc: 'Jelajahi pulau-pulau eksotis Yunani dan Riviera Prancis dengan kapal yacht pribadi.', accent: '#0ea5e9', bgBody: '#04111c', font: 'Cinzel' },
      { id: '087', name: 'Michelin Star Fine Dining Table', badge: 'Fine Dining', icon: '🍷', title: 'Reservasi Meja Restoran Bintang 3', desc: 'Nikmati sajian mahakarya koki ternama dunia dengan perpaduan anggur pilihan.', accent: '#d4af37', bgBody: '#0c0a06', font: 'Bodoni Moda' },
      { id: '088', name: 'Theme Park FastPass Attraction Ticket', badge: 'Theme Park', icon: '🎢', title: 'Tiket Jalur Cepat Wahana Bermain', desc: 'Lewati antrean panjang wahana roller coaster dan pertunjukan parade malam.', accent: '#ec4899', bgBody: '#140610', font: 'Fredoka' },
      { id: '089', name: 'Safari Sunset Wildlife Sanctuary', badge: 'African Safari', icon: '🦁', title: 'Tur Safari Margasatwa Liar Afrika', desc: 'Menyaksikan migrasi besar hewan liar di Serengeti dengan akomodasi tenda mewah.', accent: '#ea580c', bgBody: '#140803', font: 'DM Sans' },
      { id: '090', name: 'Ocean Cruise Liner Horizon Voyage', badge: 'Cruise Liner', icon: '🚢', title: 'Pelayaran Kapal Pesiar Karibia', desc: '7 hari liburan keliling kepulauan tropis dengan fasilitas resor terapung bintang lima.', accent: '#3b82f6', bgBody: '#06101c', font: 'Urbanist' }
    ]
  },
  // DOMAIN 10: MEDIA & HIBURAN (091 - 100)
  {
    domain: 'Bagan Media & Hiburan',
    items: [
      { id: '091', name: 'Cinema Movie Premiere Velvet Ticket', badge: 'Movie Premiere', icon: '🎟️', title: 'Gala Premiere Film Bioskop Layar Lebar', desc: 'Pesan kursi VIP reclinable Dolby Atmos dengan sajian popcorn karamel segar.', accent: '#e11d48', bgBody: '#120408', font: 'Cinzel' },
      { id: '092', name: 'Vinyl Record Turntable Music Player', badge: 'Vinyl Records', icon: '📻', title: 'Pemutar Piringan Hitam Analog Vintage', desc: 'Dengarkan kehangatan suara musik rekaman vinyl klasik dari musisi legendaris.', accent: '#d97706', bgBody: '#120b04', font: 'Playfair Display' },
      { id: '093', name: 'Podcast Studio Live Waveform Audio', badge: 'Podcast Studio', icon: '🎙️', title: 'Pusat Siaran Podcast Percakapan', desc: 'Episode eksklusif wawancara tokoh inspiratif dunia dalam kualitas audio studio.', accent: '#8b5cf6', bgBody: '#0c071a', font: 'Space Grotesk' },
      { id: '094', name: 'Manga Comic Graphic Reader Panel', badge: 'Manga Reader', icon: '📖', title: 'Pembaca Komik Manga Digital Resmi', desc: 'Bab terbaru rilis bersamaan dengan Jepang dalam format grafis tajam tanpa sensor.', accent: '#ef4444', bgBody: '#140507', font: 'Bangers' },
      { id: '095', name: 'Breaking News Broadcast Live Ticker', badge: 'News Broadcast', icon: '📰', title: 'Kanal Berita Dunia Terkini 24 Jam', desc: 'Liputan jurnalisme investigasi independen peristiwa politik dan ekonomi global.', accent: '#ef4444', bgBody: '#100406', font: 'Inter' },
      { id: '096', name: 'Fine Art Museum Masonry Exhibition', badge: 'Art Museum', icon: '🖼️', title: 'Pameran Karya Seni Rupa Kontemporer', desc: 'Katalog lukisan kurasi museum nasional dan pameran patung master seni modern.', accent: '#e2e8f0', bgBody: '#0b0b0d', font: 'Marcellus' },
      { id: '097', name: 'Live Stadium Match Scoreboard Arena', badge: 'Sports Stadium', icon: '⚽', title: 'Siaran Langsung Pertandingan Sepak Bola', desc: 'Statistik pertandingan real-time, tayangan ulang sudut multi-kamera, dan komentar ahli.', accent: '#22c55e', bgBody: '#041208', font: 'Rajdhani' },
      { id: '098', name: 'Broadway Theatre Spotlight Stage', badge: 'Broadway Stage', icon: '🎭', title: 'Pertunjukan Musikal Teater Broadway', desc: 'Drama panggung spektakuler dengan koreografi memukau dan tata lampu megah.', accent: '#f59e0b', bgBody: '#130d04', font: 'Playfair Display' },
      { id: '099', name: 'Radio Broadcast Station On-Air Studio', badge: 'Radio On-Air', icon: '📡', title: 'Stasiun Radio Musik Siaran Langsung', desc: 'Siaran lagu hits terpopuler dipandu penyiar favorit dengan interaksi telepon pendengar.', accent: '#06b6d4', bgBody: '#041219', font: 'Share Tech Mono' },
      { id: '100', name: 'Film Festival Red Carpet Screening', badge: 'Film Festival', icon: '🌟', title: 'Festival Film Internasional Cannes', desc: 'Kompetisi karya sutradara visioner dan pemutaran film independen bergengsi.', accent: '#d4af37', bgBody: '#0a0906', font: 'Cinzel' }
    ]
  }
];

// Helper font map
const FONT_MAP = {
  'Plus Jakarta Sans': { url: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap', family: "'Plus Jakarta Sans', sans-serif" },
  'Inter': { url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', family: "'Inter', sans-serif" },
  'Space Grotesk': { url: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap', family: "'Space Grotesk', sans-serif" },
  'Outfit': { url: 'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&display=swap', family: "'Outfit', sans-serif" },
  'DM Sans': { url: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&display=swap', family: "'DM Sans', sans-serif" },
  'Urbanist': { url: 'https://fonts.googleapis.com/css2?family=Urbanist:wght@500;600;700&display=swap', family: "'Urbanist', sans-serif" },
  'Cinzel': { url: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;800&family=Inter:wght@400;500&display=swap', family: "'Cinzel', serif" },
  'Playfair Display': { url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@500;600&display=swap', family: "'Playfair Display', serif" },
  'Bodoni Moda': { url: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,600;0,700;1,400&family=Inter:wght@400;500&display=swap', family: "'Bodoni Moda', serif" },
  'Rajdhani': { url: 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700;800&display=swap', family: "'Rajdhani', sans-serif" },
  'Fira Code': { url: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@500;700&display=swap', family: "'Fira Code', monospace" },
  'Share Tech Mono': { url: 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap', family: "'Share Tech Mono', monospace" },
  'Orbitron': { url: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800;900&display=swap', family: "'Orbitron', sans-serif" },
  'Exo 2': { url: 'https://fonts.googleapis.com/css2?family=Exo+2:wght@500;700;800&display=swap', family: "'Exo 2', sans-serif" },
  'Teko': { url: 'https://fonts.googleapis.com/css2?family=Teko:wght@500;600;700&display=swap', family: "'Teko', sans-serif" },
  'Press Start 2P': { url: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap', family: "'Press Start 2P', monospace" },
  'Silkscreen': { url: 'https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&display=swap', family: "'Silkscreen', monospace" },
  'Chakra Petch': { url: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&display=swap', family: "'Chakra Petch', sans-serif" },
  'Comfortaa': { url: 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&display=swap', family: "'Comfortaa', cursive" },
  'Fredoka': { url: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&display=swap', family: "'Fredoka', cursive" },
  'Marcellus': { url: 'https://fonts.googleapis.com/css2?family=Marcellus&display=swap', family: "'Marcellus', serif" },
  'Open Sans': { url: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap', family: "'Open Sans', sans-serif" },
  'Bangers': { url: 'https://fonts.googleapis.com/css2?family=Bangers&display=swap', family: "'Bangers', cursive" },
  'Merriweather': { url: 'https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap', family: "'Merriweather', serif" },
  'Syne': { url: 'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap', family: "'Syne', sans-serif" }
};

// Gabungkan 80 tema lainnya ke FUNCTIONAL_THEMES
OTHER_DOMAINS.forEach(dom => {
  dom.items.forEach(it => {
    const fDef = FONT_MAP[it.font] || FONT_MAP['Inter'];
    FUNCTIONAL_THEMES.push({
      id: it.id,
      name: it.name,
      domain: dom.domain,
      badge: it.badge,
      icon: it.icon,
      featureTitle: it.title,
      featureDesc: it.desc,
      font: { name: it.font, url: fDef.url, family: fDef.family },
      accent: it.accent,
      bgBody: it.bgBody,
      bgCard: `rgba(${parseInt(it.bgBody.slice(1,3), 16) + 12}, ${parseInt(it.bgBody.slice(3,5), 16) + 12}, ${parseInt(it.bgBody.slice(5,7), 16) + 18}, 0.92)`
    });
  });
});

console.log(`Total Tema Fungsional Terkumpul: ${FUNCTIONAL_THEMES.length}`);

// Helper Generator HTML Tiap Modul Login Fungsional (LENGKAP DENGAN FITUR KHUSUS + KONTROL INTERAKTIF)
function generateLoginHTML(m) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${m.name} - Login Portal</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="${m.font.url}" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="background-ambient"></div>

    <div class="split-layout-container" id="login-root">
        <!-- Kolom Visual Kiri: Khusus Sesuai Fungsi Bisnis Nyata -->
        <div class="showcase-side">
            <div class="domain-tag">
                <span class="domain-badge">${m.domain}</span>
                <span class="module-code">MOD-${m.id}</span>
            </div>
            
            <div class="brand-crest">
                <div class="icon-avatar">${m.icon}</div>
                <h2>${m.featureTitle}</h2>
                <p class="feature-description">${m.featureDesc}</p>
            </div>

            <div class="functional-interactive-widget" id="feature-widget">
                <div class="widget-header">
                    <span class="live-indicator"></span>
                    <span class="widget-title">STATUS: ACTIVE PORTAL</span>
                </div>
                <div class="widget-metric-row">
                    <div class="metric-box">
                        <span class="metric-val">99.98%</span>
                        <span class="metric-lbl">Uptime</span>
                    </div>
                    <div class="metric-box">
                        <span class="metric-val">256-BIT</span>
                        <span class="metric-lbl">SSL Security</span>
                    </div>
                    <div class="metric-box">
                        <span class="metric-val">VERIFIED</span>
                        <span class="metric-lbl">Integrity</span>
                    </div>
                </div>
            </div>

            <div class="trust-footer">
                <span>Terhubung secara aman dengan standar kepatuhan industri internasional.</span>
            </div>
        </div>

        <!-- Kolom Formulir Kanan: Interaktif Daya Tinggi & Siap Plug and Play -->
        <div class="form-side">
            <div class="login-card">
                <div class="form-header">
                    <div class="badge-pill">${m.badge}</div>
                    <h1 class="login-title">Masuk ke Akun</h1>
                    <p class="login-subtitle">Silakan masukkan email dan kata sandi Anda</p>
                </div>

                <form id="login-form" autocomplete="off">
                    <div class="alert-box" id="alert-box"></div>

                    <div class="form-group">
                        <label for="email" class="form-label">Alamat Email</label>
                        <div class="input-wrapper">
                            <span class="input-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                            </span>
                            <input type="email" id="email" class="form-input" placeholder="nama@perusahaan.com" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="label-row">
                            <label for="password" class="form-label">Kata Sandi</label>
                            <a href="#forgot" class="link-forgot">Lupa Sandi?</a>
                        </div>
                        <div class="input-wrapper">
                            <span class="input-icon">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            </span>
                            <input type="password" id="password" class="form-input" placeholder="••••••••" required>
                            <button type="button" class="btn-toggle-pwd" id="toggle-password" aria-label="Toggle Password Visibility">
                                <svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg class="eye-closed" style="display:none;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9.88 9.88 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/><path d="M2 2l20 20"/></svg>
                            </button>
                        </div>
                        <div class="pwd-meter-container">
                            <div class="pwd-meter-bar" id="pwd-meter-bar"></div>
                        </div>
                    </div>

                    <div class="form-extra-row">
                        <label class="check-container">
                            <input type="checkbox" id="remember-me" checked>
                            <span class="checkmark"></span>
                            <span class="check-text">Ingat perangkat ini</span>
                        </label>
                    </div>

                    <button type="submit" class="btn-submit-action" id="submit-btn">
                        <span class="btn-text">Masuk ke Sistem</span>
                        <span class="btn-arrow">→</span>
                    </button>
                </form>

                <div class="demo-credential-box">
                    <span>Akun Demo: <b>admin@example.com</b> / <b>admin123</b></span>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>`;
}

// Helper Generator CSS Tiap Modul
function generateLoginCSS(m) {
  return `:root {
    --bg-body: ${m.bgBody};
    --bg-card: ${m.bgCard};
    --accent: ${m.accent};
    --accent-glow: ${m.accent}35;
    --font-family: ${m.font.family};
    --text-main: #ffffff;
    --text-muted: #94a3b8;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-family);
    background-color: var(--bg-body);
    color: var(--text-main);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow-x: hidden;
}

.background-ambient {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: radial-gradient(circle at 20% 30%, var(--accent-glow) 0%, transparent 60%),
                radial-gradient(circle at 80% 80%, rgba(255,255,255,0.03) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
}

.split-layout-container {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 1080px;
    background: var(--bg-card);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 35px var(--accent-glow);
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    overflow: hidden;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    animation: layoutAppear 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes layoutAppear {
    from { opacity: 0; transform: translateY(20px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

.showcase-side {
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.04) 0%, rgba(0, 0, 0, 0.3) 100%);
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    padding: 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 32px;
}

.domain-tag {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.domain-badge {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-glow);
    padding: 6px 14px;
    border-radius: 20px;
    border: 1px solid var(--accent);
}

.module-code {
    font-size: 12px;
    color: var(--text-muted);
    font-family: monospace;
}

.brand-crest {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.icon-avatar {
    width: 64px;
    height: 64px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    box-shadow: 0 0 20px var(--accent-glow);
}

.brand-crest h2 {
    font-size: 32px;
    font-weight: 800;
    line-height: 1.2;
    color: var(--text-main);
    letter-spacing: -0.5px;
}

.feature-description {
    font-size: 15px;
    color: var(--text-muted);
    line-height: 1.6;
}

.functional-interactive-widget {
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.widget-header {
    display: flex;
    align-items: center;
    gap: 8px;
}

.live-indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
    animation: pulseGlow 2s infinite ease-in-out;
}

@keyframes pulseGlow {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.4); opacity: 0.6; }
}

.widget-title {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: var(--text-muted);
}

.widget-metric-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

.metric-box {
    background: rgba(255, 255, 255, 0.04);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
}

.metric-val {
    font-size: 14px;
    font-weight: 800;
    color: var(--accent);
}

.metric-lbl {
    font-size: 10.5px;
    color: var(--text-muted);
}

.trust-footer {
    font-size: 12px;
    color: var(--text-muted);
    line-height: 1.5;
}

.form-side {
    padding: 48px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.form-header {
    margin-bottom: 28px;
}

.badge-pill {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    color: var(--accent);
    margin-bottom: 8px;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.login-title {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
}

.login-subtitle {
    font-size: 13.5px;
    color: var(--text-muted);
}

.form-group {
    margin-bottom: 18px;
}

.label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.form-label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-main);
    margin-bottom: 8px;
}

.link-forgot {
    font-size: 12.5px;
    color: var(--accent);
    text-decoration: none;
    font-weight: 600;
}

.link-forgot:hover {
    text-decoration: underline;
}

.input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.input-icon {
    position: absolute;
    left: 14px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.form-input {
    width: 100%;
    height: 48px;
    padding: 0 42px 0 42px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 12px;
    color: #ffffff;
    font-family: inherit;
    font-size: 14px;
    outline: none;
    transition: all 0.25s ease;
}

.form-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
}

.form-input.has-error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25) !important;
}

.btn-toggle-pwd {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-toggle-pwd:hover {
    color: var(--accent);
}

.pwd-meter-container {
    height: 3px;
    width: 100%;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 2px;
    margin-top: 8px;
    overflow: hidden;
}

.pwd-meter-bar {
    height: 100%;
    width: 0;
    transition: width 0.3s ease, background-color 0.3s ease;
}

.form-extra-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
}

.check-container {
    display: flex;
    align-items: center;
    position: relative;
    cursor: pointer;
    user-select: none;
}

.check-container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
}

.checkmark {
    width: 18px;
    height: 18px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 5px;
    margin-right: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.check-container input:checked ~ .checkmark {
    background: var(--accent);
    border-color: var(--accent);
}

.check-container input:checked ~ .checkmark::after {
    content: "✓";
    font-size: 11px;
    color: #000;
    font-weight: 900;
}

.check-text {
    font-size: 13px;
    color: var(--text-muted);
}

.btn-submit-action {
    width: 100%;
    height: 50px;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 12px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    box-shadow: 0 8px 24px var(--accent-glow);
    transition: all 0.25s ease;
}

.btn-submit-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px var(--accent-glow);
    filter: brightness(1.08);
}

.btn-submit-action.loading {
    opacity: 0.8;
    pointer-events: none;
}

.alert-box {
    display: none;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 13px;
    margin-bottom: 18px;
    animation: fadeIn 0.25s ease;
}

.alert-box.alert-error {
    display: block;
    background: rgba(239, 68, 68, 0.15);
    border: 1px solid rgba(239, 68, 68, 0.35);
    color: #fca5a5;
}

.alert-box.alert-success {
    display: block;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #86efac;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
}

.demo-credential-box {
    margin-top: 24px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    text-align: center;
    font-size: 12px;
    color: var(--text-muted);
}

.demo-credential-box b {
    color: var(--accent);
}

@media (max-width: 900px) {
    .split-layout-container {
        grid-template-columns: 1fr;
    }
    .showcase-side {
        padding: 32px 24px;
    }
    .form-side {
        padding: 32px 24px;
    }
}`;
}

// Helper Generator JS Tiap Modul
function generateLoginJS(m) {
  return `document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('toggle-password');
    const alertBox = document.getElementById('alert-box');
    const submitBtn = document.getElementById('submit-btn');
    const pwdMeterBar = document.getElementById('pwd-meter-bar');

    const DEMO_EMAIL = 'admin@example.com';
    const DEMO_PASS = 'admin123';

    if (togglePassword && passwordInput) {
        const eyeOpen = togglePassword.querySelector('.eye-open');
        const eyeClosed = togglePassword.querySelector('.eye-closed');

        togglePassword.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            if (eyeOpen && eyeClosed) {
                eyeOpen.style.display = isPassword ? 'none' : 'block';
                eyeClosed.style.display = isPassword ? 'block' : 'none';
            }
        });
    }

    if (passwordInput && pwdMeterBar) {
        passwordInput.addEventListener('input', () => {
            const val = passwordInput.value;
            let score = 0;
            if (val.length >= 6) score += 33;
            if (/[A-Z]/.test(val)) score += 33;
            if (/[0-9!@#$%^&*]/.test(val)) score += 34;

            pwdMeterBar.style.width = score + '%';
            if (score <= 33) {
                pwdMeterBar.style.backgroundColor = '#ef4444';
            } else if (score <= 66) {
                pwdMeterBar.style.backgroundColor = '#f59e0b';
            } else {
                pwdMeterBar.style.backgroundColor = '#10b981';
            }
        });
    }

    function showAlert(msg, type = 'error') {
        if (!alertBox) return;
        alertBox.className = 'alert-box alert-' + type;
        alertBox.textContent = msg;
        alertBox.style.display = 'block';
    }

    function clearAlert() {
        if (!alertBox) return;
        alertBox.style.display = 'none';
        alertBox.textContent = '';
        if (emailInput) emailInput.classList.remove('has-error');
        if (passwordInput) passwordInput.classList.remove('has-error');
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearAlert();

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (!email) {
                showAlert('Silakan masukkan alamat email Anda.', 'error');
                emailInput.classList.add('has-error');
                emailInput.focus();
                return;
            }

            const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
            if (!emailPattern.test(email)) {
                showAlert('Format alamat email tidak valid.', 'error');
                emailInput.classList.add('has-error');
                emailInput.focus();
                return;
            }

            if (!password) {
                showAlert('Silakan masukkan kata sandi Anda.', 'error');
                passwordInput.classList.add('has-error');
                passwordInput.focus();
                return;
            }

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.classList.add('loading');
            submitBtn.innerHTML = '<span>Mengautentikasi...</span>';

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.innerHTML = originalBtnHtml;

                if (email === DEMO_EMAIL && password === DEMO_PASS) {
                    showAlert('✓ Berhasil masuk! Mengarahkan ke sistem...', 'success');
                    window.dispatchEvent(new CustomEvent('loginSuccess', {
                        detail: { email: email, timestamp: new Date().toISOString() }
                    }));
                } else {
                    showAlert('Email atau kata sandi tidak cocok dengan data terdaftar.', 'error');
                    passwordInput.classList.add('has-error');
                }
            }, 700);
        });
    }
});`;
}

// Eksekusi Generate 100 Modul Fungsional
console.log('Memulai pembuatan 100 Modul Login Page Berbasis Fungsi Nyata...');

FUNCTIONAL_THEMES.forEach((m) => {
  const folderName = `Module ${m.id} - ${m.name}`;
  const folderPath = path.join(BASE_DIR, folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  fs.writeFileSync(path.join(folderPath, 'index.html'), generateLoginHTML(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'style.css'), generateLoginCSS(m), 'utf8');
  fs.writeFileSync(path.join(folderPath, 'script.js'), generateLoginJS(m), 'utf8');

  console.log(`[OK] Modul ${m.id}: ${m.name} (${m.domain})`);
});

fs.writeFileSync(path.join(BASE_DIR, 'themes.json'), JSON.stringify(FUNCTIONAL_THEMES, null, 2), 'utf8');
console.log('themes.json fungsional berhasil disimpan!');
console.log('Semua 100 modul Login Page berbasis fungsi nyata berhasil dibuat 100%!');
