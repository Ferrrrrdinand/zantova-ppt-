const fs = require('fs');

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

const html = fs.readFileSync('index.html', 'utf8');
const occurrences = html.split(oldFlowchartSnippet).length - 1;
console.log(`Found ${occurrences} occurrences of oldFlowchartSnippet in index.html (Expected: 2, for slide 15 and web view)`);
