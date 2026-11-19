const fs = require('fs');

const testHtml = fs.readFileSync('index.html', 'utf8');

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

function countTags(str) {
    const openDivs = (str.match(/<div[\s>]/g) || []).length;
    const closeDivs = (str.match(/<\/div>/g) || []).length;
    return { openDivs, closeDivs, diff: openDivs - closeDivs };
}

console.log('New flowchart snippet div count:', countTags(newFlowchart));
