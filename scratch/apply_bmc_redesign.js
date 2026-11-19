const fs = require('fs');

console.log('--- Applying BMC Redesign (Simple & Intuitive) ---');

// 1. Update index.html
let html = fs.readFileSync('index.html', 'utf8');

const oldFlowchartSnippet = `<div class="bmc-view-panel active" data-view="flowchart">
                            <div class="bmc-flow-diagram">
                                <!-- Banner Alur Makro -->
                                <div class="bmc-macro-banner">
                                    <div class="bmc-macro-pillar">
                                        <span class="bmc-macro-tag">01 / INFRASTRUKTUR &amp; PASOKAN</span>
                                        <span class="bmc-macro-title">Fondasi Kemitraan &amp; Sistem</span>
                                    </div>
                                    <div class="bmc-macro-arrow">➔</div>
                                    <div class="bmc-macro-pillar pillar-center">
                                        <span class="bmc-macro-tag">02 / MESIN PROPORSI NILAI</span>
                                        <span class="bmc-macro-title">Ekosistem Kreator All-in-One</span>
                                    </div>
                                    <div class="bmc-macro-arrow">➔</div>
                                    <div class="bmc-macro-pillar">
                                        <span class="bmc-macro-tag">03 / DISTRIBUSI &amp; PASAR</span>
                                        <span class="bmc-macro-title">Segmen Pelanggan &amp; Monetisasi</span>
                                    </div>
                                </div>

                                <!-- Kisi 3 Kolom Diagram Alur -->
                                <div class="bmc-flow-grid">
                                    <!-- KOLOM 1: PASOKAN & FONDASI -->
                                    <div class="bmc-flow-col">
                                        <div class="bmc-flow-node">
                                            <div class="bmc-node-header">
                                                <div class="bmc-node-title-group">
                                                    <span class="bmc-node-icon">🤝</span>
                                                    <span class="bmc-node-title">Kemitraan Kunci</span>
                                                </div>
                                                <span class="bmc-node-badge">PASOKAN</span>
                                            </div>
                                            <ul class="bmc-node-list">
                                                <li>Komunitas kreator digital &amp; kampus seni</li>
                                                <li>Perusahaan agensi &amp; brand komersial</li>
                                                <li>Penyedia cloud, hosting &amp; payment gateway</li>
                                            </ul>
                                        </div>

                                        <div class="bmc-flow-connector">
                                            <span>▼ Didukung Aktivitas &amp; Aset</span>
                                        </div>

                                        <div class="bmc-flow-node">
                                            <div class="bmc-node-header">
                                                <div class="bmc-node-title-group">
                                                    <span class="bmc-node-icon">⚡</span>
                                                    <span class="bmc-node-title">Aktivitas &amp; Sumber Daya</span>
                                                </div>
                                                <span class="bmc-node-badge">OPERASIONAL</span>
                                            </div>
                                            <ul class="bmc-node-list">
                                                <li>Pengembangan platform &amp; keamanan data</li>
                                                <li>Kurasi marketplace &amp; verifikasi portofolio</li>
                                                <li>Arsitektur cloud &amp; tim engineering handal</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <!-- KOLOM 2: JANTUNG PROPORSI NILAI (CENTERPIECE) -->
                                    <div class="bmc-flow-col">
                                        <div class="bmc-flow-node centerpiece">
                                            <div class="bmc-node-header">
                                                <div class="bmc-node-title-group">
                                                    <span class="bmc-node-icon">💎</span>
                                                    <span class="bmc-node-title">Jantung Proporsi Nilai</span>
                                                </div>
                                                <span class="bmc-node-badge">INTI EKOSISTEM</span>
                                            </div>
                                            <ul class="bmc-node-list">
                                                <li><strong>Satu Atap:</strong> Membuat, memasarkan, &amp; monetisasi karya tanpa fragmentasi tool.</li>
                                                <li><strong>Proteksi Penuh:</strong> Hak Cipta, watermark cerdas, &amp; lisensi komersial terverifikasi.</li>
                                                <li><strong>Komisi Bersahabat:</strong> Skema bagi hasil adil untuk stabilitas pendapatan kreator.</li>
                                                <li><strong>Akses Korporasi:</strong> Jembatan langsung ke pasar B2B &amp; pembeli global.</li>
                                            </ul>
                                            <div class="bmc-flow-badge-row">
                                                <span class="bmc-pill-tag">CREATE</span>
                                                <span class="bmc-pill-tag">BUILD</span>
                                                <span class="bmc-pill-tag">EMPOWER</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- KOLOM 3: DISTRIBUSI & PASAR -->
                                    <div class="bmc-flow-col">
                                        <div class="bmc-flow-node">
                                            <div class="bmc-node-header">
                                                <div class="bmc-node-title-group">
                                                    <span class="bmc-node-icon">📢</span>
                                                    <span class="bmc-node-title">Saluran &amp; Hubungan</span>
                                                </div>
                                                <span class="bmc-node-badge">DISTRIBUSI</span>
                                            </div>
                                            <ul class="bmc-node-list">
                                                <li>Web platform marketplace terkurasi ZANTOVA</li>
                                                <li>Media sosial, content marketing, &amp; forum kreator</li>
                                                <li>Layanan bantuan 24/7 &amp; program Creator Pro</li>
                                            </ul>
                                        </div>

                                        <div class="bmc-flow-connector">
                                            <span>▼ Menjangkau Target Pasar</span>
                                        </div>

                                        <div class="bmc-flow-node">
                                            <div class="bmc-node-header">
                                                <div class="bmc-node-title-group">
                                                    <span class="bmc-node-icon">🎯</span>
                                                    <span class="bmc-node-title">Segmen Pelanggan</span>
                                                </div>
                                                <span class="bmc-node-badge">PASAR</span>
                                            </div>
                                            <ul class="bmc-node-list">
                                                <li>Kreator digital, desainer, 3D artist &amp; musisi</li>
                                                <li>UMKM, agensi kreatif &amp; startup digital</li>
                                                <li>Perusahaan enterprise &amp; pembeli global</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <!-- GRAFIK FINANSIAL & NERACA MODEL BISNIS (BOTTOM ROW) -->
                                <div class="bmc-finance-grid">
                                    <!-- STRUKTUR BIAYA -->
                                    <div class="bmc-finance-card cost-card">
                                        <div class="bmc-node-header">
                                            <div class="bmc-node-title-group">
                                                <span class="bmc-node-icon">💸</span>
                                                <span class="bmc-node-title">Grafik Alokasi Biaya (Cost Allocation)</span>
                                            </div>
                                            <span class="bmc-node-badge" style="color: #EF4444; border: 1px solid rgba(239, 68, 68, 0.4);">BIAYA KELUAR</span>
                                        </div>
                                        <div class="bmc-chart-bars">
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Infrastruktur Cloud &amp; Server Database</span>
                                                    <span class="bmc-chart-pct">35%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill cost-fill" style="width: 35%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>R&amp;D &amp; Rekayasa Perangkat Lunak</span>
                                                    <span class="bmc-chart-pct">30%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill cost-fill" style="width: 30%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Pemasaran &amp; Akuisisi Komunitas Kreator</span>
                                                    <span class="bmc-chart-pct">20%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill cost-fill" style="width: 20%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Operasional, Legalitas &amp; Lisensi HKI</span>
                                                    <span class="bmc-chart-pct">15%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill cost-fill" style="width: 15%;"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ARUS PENDAPATAN -->
                                    <div class="bmc-finance-card revenue-card">
                                        <div class="bmc-node-header">
                                            <div class="bmc-node-title-group">
                                                <span class="bmc-node-icon">💰</span>
                                                <span class="bmc-node-title">Grafik Arus Pendapatan (Revenue Engine)</span>
                                            </div>
                                            <span class="bmc-node-badge" style="color: #10B981; border: 1px solid rgba(16, 185, 129, 0.4);">PEMASUKAN</span>
                                        </div>
                                        <div class="bmc-chart-bars">
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Komisi Transaksi Marketplace (Take Rate)</span>
                                                    <span class="bmc-chart-pct">40%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill revenue-fill" style="width: 40%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Langganan Creator Pro &amp; Studio SaaS</span>
                                                    <span class="bmc-chart-pct">30%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill revenue-fill" style="width: 30%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Lisensi Solusi Enterprise B2B</span>
                                                    <span class="bmc-chart-pct">20%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill revenue-fill" style="width: 20%;"></div>
                                                </div>
                                            </div>
                                            <div class="bmc-chart-item">
                                                <div class="bmc-chart-label-row">
                                                    <span>Kemitraan Strategis &amp; Integrasi Partner</span>
                                                    <span class="bmc-chart-pct">10%</span>
                                                </div>
                                                <div class="bmc-chart-track">
                                                    <div class="bmc-chart-fill revenue-fill" style="width: 10%;"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`;

const newFlowchart = `<div class="bmc-view-panel active" data-view="flowchart">
                            <div class="bmc-simple-flow">
                                <!-- 3 KARTU ALUR UTAMA (INPUT -> PROSES -> OUTPUT) -->
                                <div class="bmc-simple-grid">
                                    
                                    <!-- 01: DARI MANA KARYA BERASAL? (INPUT) -->
                                    <div class="bmc-simple-card step-input">
                                        <div class="bmc-step-badge">01 • SUMBER KARYA (INPUT)</div>
                                        <div class="bmc-card-main-title">
                                            <span class="bmc-card-icon">🎨</span>
                                            <h4>Kreator &amp; Komunitas</h4>
                                        </div>
                                        <p class="bmc-card-sub">Menghadirkan konten &amp; aset orisinal.</p>
                                        
                                        <div class="bmc-simple-items">
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">🖌️</span>
                                                <div>
                                                    <strong>Aset Digital Kreatif</strong>
                                                    <span>Desain, 3D, Ilustrasi, Musik, &amp; Template</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">🎓</span>
                                                <div>
                                                    <strong>Jejaring Komunitas &amp; Kampus</strong>
                                                    <span>Wadah talenta muda &amp; kreator berbakat</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">⚡</span>
                                                <div>
                                                    <strong>Infrastruktur Cepat &amp; Aman</strong>
                                                    <span>Server cloud andal &amp; pembayaran instan</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- PANAH PENGHUBUNG -->
                                    <div class="bmc-flow-arrow-stage" title="Karya Masuk ke ZANTOVA">➔</div>

                                    <!-- 02: APA YANG DILAKUKAN ZANTOVA? (PROSES & NILAI SOLUSI) -->
                                    <div class="bmc-simple-card step-centerpiece">
                                        <div class="bmc-step-badge badge-glow">02 • NILAI UTAMA (SOLUSI)</div>
                                        <div class="bmc-card-main-title">
                                            <span class="bmc-card-icon">💎</span>
                                            <h4>Platform ZANTOVA</h4>
                                        </div>
                                        <p class="bmc-card-sub">Ekosistem <em>All-in-One</em> yang mengubah karya jadi cuan.</p>
                                        
                                        <div class="bmc-simple-items">
                                            <div class="bmc-item-pill item-featured">
                                                <span class="item-emoji">🛍️</span>
                                                <div>
                                                    <strong>Satu Atap (All-in-One)</strong>
                                                    <span>Portofolio langsung jadi etalase jualan</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill item-featured">
                                                <span class="item-emoji">🛡️</span>
                                                <div>
                                                    <strong>Proteksi Hak Cipta Mutlak</strong>
                                                    <span>Watermark cerdas &amp; lisensi hukum resmi</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill item-featured">
                                                <span class="item-emoji">💰</span>
                                                <div>
                                                    <strong>Bagi Hasil Adil &amp; Transparan</strong>
                                                    <span>Komisi bersahabat &amp; penarikan dana mudah</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="bmc-simple-tagline">
                                            <span>CIPTAKAN</span> • <span>BANGUN</span> • <span>BERDAYAKAN</span>
                                        </div>
                                    </div>

                                    <!-- PANAH PENGHUBUNG -->
                                    <div class="bmc-flow-arrow-stage" title="Distribusi ke Pasar">➔</div>

                                    <!-- 03: KEPADA SIAPA DIJUAL? (OUTPUT / PASAR) -->
                                    <div class="bmc-simple-card step-output">
                                        <div class="bmc-step-badge">03 • PASAR &amp; PEMBELI (OUTPUT)</div>
                                        <div class="bmc-card-main-title">
                                            <span class="bmc-card-icon">🎯</span>
                                            <h4>Target Konsumen</h4>
                                        </div>
                                        <p class="bmc-card-sub">Pembeli yang membutuhkan karya berkualitas.</p>
                                        
                                        <div class="bmc-simple-items">
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">👥</span>
                                                <div>
                                                    <strong>Kreator &amp; Publik</strong>
                                                    <span>Membeli aset siap pakai untuk proyek</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">🏢</span>
                                                <div>
                                                    <strong>UMKM &amp; Startup</strong>
                                                    <span>Solusi visual branding &amp; materi promosi</span>
                                                </div>
                                            </div>
                                            <div class="bmc-item-pill">
                                                <span class="item-emoji">🌐</span>
                                                <div>
                                                    <strong>Korporasi Enterprise &amp; B2B</strong>
                                                    <span>Lisensi aset komersial skala industri</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <!-- STRIP NERACA FINANSIAL RINGKAS (BIAYA VS PEMASUKAN) -->
                                <div class="bmc-simple-finance">
                                    <!-- BIAYA KELUAR -->
                                    <div class="bmc-finance-box box-cost">
                                        <div class="finance-box-header">
                                            <span class="finance-title">💸 Alokasi Pengeluaran Modal</span>
                                            <span class="finance-badge badge-cost">BIAYA KELUAR</span>
                                        </div>
                                        <div class="finance-bar-row">
                                            <div class="f-pill"><span class="f-name">☁️ Server &amp; Cloud</span><strong>35%</strong></div>
                                            <div class="f-pill"><span class="f-name">💻 Riset &amp; Software</span><strong>30%</strong></div>
                                            <div class="f-pill"><span class="f-name">📢 Pemasaran Kreator</span><strong>20%</strong></div>
                                            <div class="f-pill"><span class="f-name">⚖️ Legalitas &amp; Lisensi</span><strong>15%</strong></div>
                                        </div>
                                    </div>

                                    <!-- PEMASUKAN MASUK -->
                                    <div class="bmc-finance-box box-rev">
                                        <div class="finance-box-header">
                                            <span class="finance-title">💰 Arus Pendapatan ZANTOVA</span>
                                            <span class="finance-badge badge-rev">PEMASUKAN</span>
                                        </div>
                                        <div class="finance-bar-row">
                                            <div class="f-pill"><span class="f-name">🏷️ Komisi Transaksi</span><strong>40%</strong></div>
                                            <div class="f-pill"><span class="f-name">⭐ Langganan Pro</span><strong>30%</strong></div>
                                            <div class="f-pill"><span class="f-name">🏢 Lisensi Bisnis B2B</span><strong>20%</strong></div>
                                            <div class="f-pill"><span class="f-name">🤝 Integrasi Mitra</span><strong>10%</strong></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`;

html = html.split(oldFlowchartSnippet).join(newFlowchart);
fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully updated with simpler BMC flowchart!');

// 2. Update style.css
let css = fs.readFileSync('style.css', 'utf8');
const newCss = `
/* =========================================================
   BMC SIMPLE & INTUITIVE REDESIGN (EASY TO UNDERSTAND)
   ========================================================= */
.bmc-simple-flow {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
}

.bmc-simple-grid {
    display: grid;
    grid-template-columns: 1fr auto 1.22fr auto 1fr;
    align-items: center;
    gap: 10px;
    width: 100%;
}

.bmc-flow-arrow-stage {
    font-size: 22px;
    color: var(--purple-light);
    opacity: 0.85;
    text-shadow: 0 0 14px rgba(167, 139, 250, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
}

.bmc-simple-card {
    background: rgba(14, 20, 36, 0.85);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: clamp(10px, 1.2vw, 14px);
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: all 0.25s ease;
}

.bmc-simple-card:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5), 0 0 15px rgba(139, 92, 246, 0.15);
}

.bmc-simple-card.step-centerpiece {
    background: linear-gradient(180deg, rgba(139, 92, 246, 0.18) 0%, rgba(14, 20, 36, 0.95) 100%);
    border-color: rgba(139, 92, 246, 0.6);
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.22);
}

.bmc-step-badge {
    align-self: flex-start;
    font-family: var(--font-display);
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    padding: 2.5px 8px;
    border-radius: 999px;
    background: rgba(34, 211, 238, 0.12);
    color: #67E8F9;
    border: 1px solid rgba(34, 211, 238, 0.35);
    text-transform: uppercase;
}

.bmc-step-badge.badge-glow {
    background: rgba(167, 139, 250, 0.2);
    color: #C4B5FD;
    border-color: rgba(167, 139, 250, 0.5);
    box-shadow: 0 0 12px rgba(139, 92, 246, 0.35);
}

.bmc-card-main-title {
    display: flex;
    align-items: center;
    gap: 8px;
}

.bmc-card-icon {
    font-size: 19px;
}

.bmc-card-main-title h4 {
    margin: 0;
    font-size: clamp(13px, 0.95vw, 15px);
    font-weight: 700;
    color: #FFF;
    letter-spacing: -0.2px;
}

.bmc-simple-card.step-centerpiece .bmc-card-main-title h4 {
    color: #E0E7FF;
}

.bmc-card-sub {
    margin: 0;
    font-size: 11px;
    color: #94A3B8;
    line-height: 1.35;
}

.bmc-simple-items {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 2px;
}

.bmc-item-pill {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 8px;
    transition: background 0.2s ease;
}

.bmc-item-pill:hover {
    background: rgba(255, 255, 255, 0.08);
}

.bmc-item-pill.item-featured {
    background: rgba(139, 92, 246, 0.12);
    border-color: rgba(167, 139, 250, 0.25);
}

.bmc-item-pill.item-featured:hover {
    background: rgba(139, 92, 246, 0.18);
}

.item-emoji {
    font-size: 13.5px;
    line-height: 1.3;
    flex-shrink: 0;
}

.bmc-item-pill strong {
    display: block;
    font-size: 11px;
    font-weight: 700;
    color: #F1F5F9;
    line-height: 1.25;
}

.bmc-item-pill span {
    display: block;
    font-size: 9.5px;
    color: #94A3B8;
    line-height: 1.25;
    margin-top: 1px;
}

.bmc-simple-tagline {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 4px;
    padding-top: 6px;
    border-top: 1px dashed rgba(167, 139, 250, 0.25);
    font-family: var(--font-display);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #A78BFA;
}

/* Neraca Finansial Ringkas */
.bmc-simple-finance {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    width: 100%;
}

.bmc-finance-box {
    background: rgba(14, 20, 36, 0.85);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.bmc-finance-box.box-cost {
    border-top: 2px solid #EF4444;
}

.bmc-finance-box.box-rev {
    border-top: 2px solid #10B981;
}

.finance-box-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.finance-title {
    font-size: 11.5px;
    font-weight: 700;
    color: #F8FAFC;
    letter-spacing: 0.02em;
}

.finance-badge {
    font-family: var(--font-display);
    font-size: 8.5px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    letter-spacing: 0.05em;
}

.badge-cost {
    color: #EF4444;
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.3);
}

.badge-rev {
    color: #10B981;
    background: rgba(16, 185, 129, 0.12);
    border: 1px solid rgba(16, 185, 129, 0.3);
}

.finance-bar-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
}

.f-pill {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 6px 8px;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.box-cost .f-pill {
    border-left: 2.5px solid #EF4444;
}

.box-rev .f-pill {
    border-left: 2.5px solid #10B981;
}

.f-name {
    font-size: 9px;
    color: #94A3B8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.f-pill strong {
    font-size: 12.5px;
    font-family: var(--font-display);
    font-weight: 700;
}

.box-cost .f-pill strong {
    color: #FCA5A5;
}

.box-rev .f-pill strong {
    color: #6EE7B7;
}

@media (max-width: 900px) {
    .bmc-simple-grid {
        grid-template-columns: 1fr;
    }
    .bmc-flow-arrow-stage {
        transform: rotate(90deg);
        margin: -4px 0;
    }
    .bmc-simple-finance {
        grid-template-columns: 1fr;
    }
    .finance-bar-row {
        grid-template-columns: repeat(2, 1fr);
    }
}
`;

css += newCss;
fs.writeFileSync('style.css', css, 'utf8');
console.log('✓ style.css successfully updated with bmc-simple-flow styles!');
