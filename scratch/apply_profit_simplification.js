const fs = require('fs');

console.log('--- Applying Profit / Finance Slide Simplification ---');

let html = fs.readFileSync('index.html', 'utf8');

// Slide 16 Header
const oldSlide16Header = `<div class="section-number-pill">13 / ALOKASI MODAL &amp; PROFITABILITAS</div>
                        <h2 class="slide-heading">Cara Memecah Modal Menuju Profit</h2>
                        <p class="slide-subheading">Strategi alokasi disiplin modal awal, efisiensi unit economics per transaksi, dan tahapan terukur menuju Break-Even Point (BEP) hingga profit berkelanjutan.</p>`;

const newSlide16Header = `<div class="section-number-pill">13 / KEUANGAN &amp; STRATEGI MODAL</div>
                        <h2 class="slide-heading">Cara Memecah Modal Menjadi Keuntungan</h2>
                        <p class="slide-subheading">Pembagian modal awal yang hemat, perhitungan untung dari tiap karya terjual, dan 4 tahapan nyata menuju bisnis mandiri yang menguntungkan.</p>`;

if (!html.includes(oldSlide16Header)) {
    console.error('oldSlide16Header not found!');
    process.exit(1);
}
html = html.replace(oldSlide16Header, newSlide16Header);

// Web View Header
const oldWebHeader = `<div class="section-number">15 / ALOKASI MODAL &amp; PROFITABILITAS</div>
                    <button class="section-ppt-jump" onclick="jumpToSlide(15)">Buka Slide Ini ▶</button>
                </div>
                <h2 class="section-title">
                    Cara Memecah Modal
                    <br>
                    <span class="gradient-text">Menuju Profit.</span>
                </h2>
                <p class="section-description">
                    Alokasi disiplin modal awal, efisiensi unit economics per transaksi, dan tahapan terukur menuju Break-Even Point (BEP) hingga profit mandiri.
                </p>`;

const newWebHeader = `<div class="section-number">15 / KEUANGAN &amp; STRATEGI MODAL</div>
                    <button class="section-ppt-jump" onclick="jumpToSlide(15)">Buka Slide Ini ▶</button>
                </div>
                <h2 class="section-title">
                    Cara Memecah Modal
                    <br>
                    <span class="gradient-text">Menjadi Keuntungan.</span>
                </h2>
                <p class="section-description">
                    Pembagian modal awal yang hemat, perhitungan untung dari tiap karya terjual, dan 4 tahapan nyata menuju bisnis mandiri yang menguntungkan.
                </p>`;

if (!html.includes(oldWebHeader)) {
    console.error('oldWebHeader not found!');
    process.exit(1);
}
html = html.replace(oldWebHeader, newWebHeader);

// Container Body
const oldContainer = `<div class="profit-stage-container">
                        <!-- BARIS ATAS: PECAHAN ALOKASI MODAL & UNIT ECONOMICS -->
                        <div class="profit-top-grid">
                            <!-- KARTU 1: ALOKASI PECAHAN MODAL -->
                            <div class="profit-card">
                                <div class="profit-card-header">
                                    <div class="profit-card-title">
                                        <span>📊</span> Pecahan Alokasi Modal Awal
                                    </div>
                                    <span class="profit-card-badge">STRUKTUR PENGGUNAAN DANA</span>
                                </div>
                                <div class="capital-bars-list">
                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>40% • Rekayasa Platform, Cloud &amp; AI Cerdas</span>
                                            <span class="capital-bar-pct">40%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-1" style="width: 40%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Pengembangan arsitektur backend cepat, pencarian AI semantik, dan proteksi enkripsi data.</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>25% • Akuisisi Kreator Perintis &amp; Komunitas</span>
                                            <span class="capital-bar-pct">25%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-2" style="width: 25%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Inkubasi 250+ kreator gelombang awal, aktivasi kampus desain, dan pemasaran digital.</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>20% • Operasional, Legalitas &amp; Lisensi HKI</span>
                                            <span class="capital-bar-pct">20%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-3" style="width: 20%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Automasi kontrak lisensi komersial, perizinan transaksi, dan kepatuhan hukum digital.</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>15% • Dana Cadangan Likuiditas Operasional (Buffer)</span>
                                            <span class="capital-bar-pct">15%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-4" style="width: 15%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Cadangan likuiditas kas aman untuk menjamin runway operasional 12–18 bulan.</div>
                                    </div>
                                </div>
                            </div>

                            <!-- KARTU 2: UNIT ECONOMICS PER TRANSAKSI -->
                            <div class="profit-card">
                                <div class="profit-card-header">
                                    <div class="profit-card-title">
                                        <span>⚡</span> Unit Economics per Transaksi
                                    </div>
                                    <span class="profit-card-badge" style="color: #10B981; border: 1px solid rgba(16, 185, 129, 0.3);">MARGIN SEHAT</span>
                                </div>
                                <div class="unit-eco-grid">
                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">HARGA MODUL (ENTRY)</span>
                                        <span class="unit-eco-val">Rp 10.000+</span>
                                        <span class="unit-eco-note">Start from 10 rb/modul aset</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">TAKE RATE KOMISI</span>
                                        <span class="unit-eco-val unit-eco-highlight">15% – 20%</span>
                                        <span class="unit-eco-note">Rp 1.500 – Rp 2.000 / modul</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">BIAYA GATEWAY (QRIS)</span>
                                        <span class="unit-eco-val">~Rp 300 – Rp 500</span>
                                        <span class="unit-eco-note">MDR QRIS 0.3% + Cloud delivery</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">GROSS MARGIN TRANSAKSI</span>
                                        <span class="unit-eco-val unit-eco-highlight">82% – 88%</span>
                                        <span class="unit-eco-note">Margin tinggi berbasis volume mikro</span>
                                    </div>
                                </div>
                                <div style="background: rgba(139, 92, 246, 0.08); border: 1px solid rgba(139, 92, 246, 0.25); border-radius: 8px; padding: 8px 10px; font-size: 10px; color: var(--neutral-light); display: flex; align-items: center; gap: 8px;">
                                    <span style="font-size: 14px;">💎</span>
                                    <span><strong>Booster Profit:</strong> Modul Resmi Platform (Margin Bersih <strong>95%</strong>) &amp; Paket Bundle 3–5 Modul (Rp 25.000 – Rp 49.000) memperbesar AOV secara masif.</span>
                                </div>
                            </div>
                        </div>

                        <!-- BARIS BAWAH: 4 FASE MENUJU TITIK IMPAS (BEP) HINGGA PROFIT -->
                        <div class="profit-phases-wrapper">
                            <div class="profit-card-header" style="border: none; padding-bottom: 0;">
                                <div class="profit-card-title">
                                    <span>📈</span> 4 Fase Eksekusi: Dari Modal Awal Menuju Net Profit Berkelanjutan
                                </div>
                                <span class="profit-card-badge">PROYEKSI STRATEGIS</span>
                            </div>
                            <div class="profit-phases-grid">
                                <div class="profit-phase-step">
                                    <span class="phase-step-tag">FASE 1 • BLN 1–6</span>
                                    <h4 class="phase-step-title">R&amp;D &amp; Validasi MVP</h4>
                                    <p class="phase-step-milestone">Rilis 100+ modul perdana (@Rp 10 rb). Target 2.000 transaksi mikro awal &amp; onboarding 250 kreator perintis.</p>
                                    <span class="phase-step-status status-burn">Bakar Modal Efisien</span>
                                </div>

                                <div class="profit-phase-step">
                                    <span class="phase-step-tag">FASE 2 • BLN 7–12</span>
                                    <h4 class="phase-step-title">Monetisasi Awal</h4>
                                    <p class="phase-step-milestone">15.000 modul terjual/bln (Omset Rp 150 Jt/bln) &amp; 200 Creator Pro. Arus kas menutup 50% biaya server &amp; operasional.</p>
                                    <span class="phase-step-status status-traction">Traksi Pasar Tumbuh</span>
                                </div>

                                <div class="profit-phase-step bep-step">
                                    <span class="phase-step-tag">FASE 3 • BLN 13–18</span>
                                    <h4 class="phase-step-title">Titik Impas (BEP)</h4>
                                    <p class="phase-step-milestone">Target 40.000 modul/bln + 500 Creator Pro + Lisensi B2B. Pendapatan = 100% operasional rutin (Cashflow Netral).</p>
                                    <span class="phase-step-status status-bep">Break-Even Point (BEP)</span>
                                </div>

                                <div class="profit-phase-step profit-step">
                                    <span class="phase-step-tag">FASE 4 • BLN 19+</span>
                                    <h4 class="phase-step-title">Profit Mandiri &amp; Skala</h4>
                                    <p class="phase-step-milestone">100.000+ modul/bln (Omset &gt;Rp 1 Miliar/bln). Net Profit Margin positif 25%–35% mandiri tanpa ketergantungan modal eksternal.</p>
                                    <span class="phase-step-status status-profit">Net Profit Positif (25%+)</span>
                                </div>
                            </div>
                        </div>
                    </div>`;

const newContainer = `<div class="profit-stage-container">
                        <!-- BARIS ATAS: PECAHAN ALOKASI MODAL & HITUNGAN UNTUNG -->
                        <div class="profit-top-grid">
                            <!-- KARTU 1: ALOKASI PENGGUNAAN MODAL -->
                            <div class="profit-card">
                                <div class="profit-card-header">
                                    <div class="profit-card-title">
                                        <span>📊</span> Penggunaan Modal Awal
                                    </div>
                                    <span class="profit-card-badge">RENCANA BELANJA BIJAK</span>
                                </div>
                                <div class="capital-bars-list">
                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>40% • Pembuatan Website &amp; Server Cloud</span>
                                            <span class="capital-bar-pct">40%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-1" style="width: 40%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Membangun platform cepat, server penyimpanan karya, dan sistem keamanan akun.</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>25% • Promosi &amp; Mengajak Kreator Awal</span>
                                            <span class="capital-bar-pct">25%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-2" style="width: 25%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Merekrut 250+ kreator perintis dari kampus seni, komunitas desain, dan media sosial.</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>20% • Izin Resmi, Legalitas &amp; Hak Cipta</span>
                                            <span class="capital-bar-pct">20%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-3" style="width: 20%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Pengurusan izin usaha resmi, kontrak lisensi hukum, dan perlindungan hak cipta (HKI).</div>
                                    </div>

                                    <div class="capital-bar-row">
                                        <div class="capital-bar-label">
                                            <span>15% • Tabungan Darurat / Kas Cadangan</span>
                                            <span class="capital-bar-pct">15%</span>
                                        </div>
                                        <div class="capital-bar-track">
                                            <div class="capital-bar-fill capital-fill-4" style="width: 15%;"></div>
                                        </div>
                                        <div class="capital-bar-desc">Uang kas cadangan agar operasional tetap aman berjalan lancar selama 12–18 bulan.</div>
                                    </div>
                                </div>
                            </div>

                            <!-- KARTU 2: HITUNGAN UNTUNG PER TRANSAKSI -->
                            <div class="profit-card">
                                <div class="profit-card-header">
                                    <div class="profit-card-title">
                                        <span>⚡</span> Hitungan Untung Tiap 1 Karya Terjual
                                    </div>
                                    <span class="profit-card-badge" style="color: #10B981; border: 1px solid rgba(16, 185, 129, 0.3);">SIMULASI TRANSAKSI</span>
                                </div>
                                <div class="unit-eco-grid">
                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">HARGA JUAL KARYA</span>
                                        <span class="unit-eco-val">Rp 10.000+</span>
                                        <span class="unit-eco-note">Harga terjangkau untuk 1 file template/desain</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">BAGI HASIL ZANTOVA (15%-20%)</span>
                                        <span class="unit-eco-val unit-eco-highlight">Rp 1.500 – Rp 2.000</span>
                                        <span class="unit-eco-note">Komisi yang didapat platform dari tiap penjualan</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">BIAYA ADMIN PEMBAYARAN (QRIS)</span>
                                        <span class="unit-eco-val">~Rp 300 – Rp 500</span>
                                        <span class="unit-eco-note">Potongan biaya bank &amp; server unduh file</span>
                                    </div>

                                    <div class="unit-eco-metric">
                                        <span class="unit-eco-label">SISA UNTUNG BERSIH ZANTOVA</span>
                                        <span class="unit-eco-val unit-eco-highlight">82% – 88%</span>
                                        <span class="unit-eco-note">Margin untung bersih sangat tinggi dari tiap komisi</span>
                                    </div>
                                </div>
                                <div style="background: rgba(139, 92, 246, 0.08); border: 1px solid rgba(139, 92, 246, 0.25); border-radius: 8px; padding: 8px 10px; font-size: 10px; color: var(--neutral-light); display: flex; align-items: center; gap: 8px;">
                                    <span style="font-size: 14px;">💎</span>
                                    <span><strong>Penambah Untung:</strong> ZANTOVA juga menyediakan paket hemat bundle (Rp 25.000 – Rp 49.000) dan karya resmi platform dengan keuntungan hingga <strong>95%</strong>.</span>
                                </div>
                            </div>
                        </div>

                        <!-- BARIS BAWAH: 4 TAHAP MENUJU UNTUNG MANDIRI -->
                        <div class="profit-phases-wrapper">
                            <div class="profit-card-header" style="border: none; padding-bottom: 0;">
                                <div class="profit-card-title">
                                    <span>📈</span> 4 Tahap Waktu: Dari Modal Awal Menjadi Bisnis yang Untung
                                </div>
                                <span class="profit-card-badge">RENCANA PERJALANAN</span>
                            </div>
                            <div class="profit-phases-grid">
                                <div class="profit-phase-step">
                                    <span class="phase-step-tag">FASE 1 • BULAN 1–6</span>
                                    <h4 class="phase-step-title">Peluncuran &amp; Uji Coba</h4>
                                    <p class="phase-step-milestone">Rilis 100 karya perdana (@Rp 10 rb). Target 2.000 transaksi awal dan mengumpulkan 250 kreator perintis.</p>
                                    <span class="phase-step-status status-burn">Fokus Uji Coba Pasar</span>
                                </div>

                                <div class="profit-phase-step">
                                    <span class="phase-step-tag">FASE 2 • BULAN 7–12</span>
                                    <h4 class="phase-step-title">Mulai Hasilkan Pendapatan</h4>
                                    <p class="phase-step-milestone">Target 15.000 karya terjual/bln (Omset Rp 150 Jt/bln). Pendapatan sudah menutup 50% biaya server &amp; operasional.</p>
                                    <span class="phase-step-status status-traction">Penjualan Mulai Naik</span>
                                </div>

                                <div class="profit-phase-step bep-step">
                                    <span class="phase-step-tag">FASE 3 • BULAN 13–18</span>
                                    <h4 class="phase-step-title">Balik Modal (BEP)</h4>
                                    <p class="phase-step-milestone">Target 40.000 karya terjual/bln + 500 pelanggan Pro. Pendapatan sudah 100% menutup seluruh biaya bulanan (tidak nombok lagi).</p>
                                    <span class="phase-step-status status-bep">Operasional Tertutup 100%</span>
                                </div>

                                <div class="profit-phase-step profit-step">
                                    <span class="phase-step-tag">FASE 4 • BULAN 19+</span>
                                    <h4 class="phase-step-title">Untung Bersih &amp; Mandiri</h4>
                                    <p class="phase-step-milestone">100.000+ karya terjual/bln (Omset &gt;Rp 1 Miliar/bln). Menghasilkan profit bersih 25%–35% mandiri tanpa modal luar.</p>
                                    <span class="phase-step-status status-profit">Profit Bersih 25%–35%</span>
                                </div>
                            </div>
                        </div>
                    </div>`;

const occurrences = html.split(oldContainer).length - 1;
console.log(`Found ${occurrences} occurrences of oldContainer in index.html (Expected: 2)`);

html = html.split(oldContainer).join(newContainer);
fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully updated with simpler language for Slide 16 & Web section!');

// Also update previews/preview_profitabilitas.html
if (fs.existsSync('previews/preview_profitabilitas.html')) {
    let prevHtml = fs.readFileSync('previews/preview_profitabilitas.html', 'utf8');
    prevHtml = prevHtml.split(oldContainer).join(newContainer);
    if (prevHtml.includes(oldWebHeader)) {
        prevHtml = prevHtml.replace(oldWebHeader, newWebHeader);
    }
    fs.writeFileSync('previews/preview_profitabilitas.html', prevHtml, 'utf8');
    console.log('✓ previews/preview_profitabilitas.html successfully updated!');
}
