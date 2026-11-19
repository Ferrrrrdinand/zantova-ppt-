const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const oldSlide06 = `<div class="market-sizing-trio">
                            <div class="sizing-card tam-card">
                                <div class="sizing-pill">TAM • TOTAL POTENSI PASAR DUNIA</div>
                                <div class="sizing-value">$250B+</div>
                                <div class="sizing-label">Total perputaran uang di industri kreatif dan konten digital dunia saat ini [DATA TERVERIFIKASI].</div>
                            </div>

                            <div class="sizing-card sam-card">
                                <div class="sizing-pill">SAM • PASAR YANG DAPAT DIJANGKAU</div>
                                <div class="sizing-value">$45B+</div>
                                <div class="sizing-label">Pasar jual-beli desain digital, template web, aset 3D, dan lisensi komersial [DATA TERVERIFIKASI].</div>
                            </div>

                            <div class="sizing-card som-card">
                                <div class="sizing-pill">SOM • TARGET AWAL YANG DIRAIH</div>
                                <div class="sizing-value">$1.2B+</div>
                                <div class="sizing-label">Target awal ZANTOVA untuk melayani kreator mandiri, desainer, dan studio perintis [TARGET].</div>
                            </div>
                        </div>

                        <div class="opportunity-meta-row">
                            <div class="opp-metric-box">
                                <span class="opp-metric-title">Populasi Kreator Digital Dunia</span>
                                <span class="opp-metric-val">200 Juta+ Kreator [DATA TERVERIFIKASI]</span>
                            </div>
                            <div class="opp-metric-box">
                                <span class="opp-metric-title">Proyeksi Laju Pertumbuhan Tahunan (CAGR)</span>
                                <span class="opp-metric-val">+22.5% per Tahun [PROYEKSI]</span>
                            </div>
                        </div>

                        <div class="source-footnote">
                            Sumber: [Laporan Riset Goldman Sachs / Grand View Research / Data Ekonomi Kreatif 2024-2026]
                        </div>`;

const newSlide06 = `<div class="market-sizing-trio">
                            <div class="sizing-card tam-card">
                                <div class="sizing-pill">🌍 TAM • POTENSI PASAR DUNIA</div>
                                <div class="sizing-value" style="font-size: clamp(22px, 2.2vw, 32px);">$250B+ <span style="font-size: 11.5px; font-weight: 600; color: #C4B5FD; display: block; margin-top: 2px;">±Rp 3.900 Triliun (Pasar Global)</span></div>
                                <div class="sizing-label">Total perputaran uang industri konten kreatif &amp; media digital di seluruh dunia saat ini.</div>
                            </div>

                            <div class="sizing-card sam-card">
                                <div class="sizing-pill">🇮🇩 SAM • PASAR KREATIF INDONESIA</div>
                                <div class="sizing-value" style="font-size: clamp(22px, 2.2vw, 32px);">Rp 15 Triliun+ <span style="font-size: 11.5px; font-weight: 600; color: #93C5FD; display: block; margin-top: 2px;">±$1 Miliar (Indonesia &amp; ASEAN)</span></div>
                                <div class="sizing-label">Kebutuhan template desain, aset 3D, grafis promosi, dan lisensi komersial digital di tanah air.</div>
                            </div>

                            <div class="sizing-card som-card">
                                <div class="sizing-pill">🎯 SOM • TARGET REALISTIS ZANTOVA</div>
                                <div class="sizing-value" style="font-size: clamp(22px, 2.2vw, 32px); color: var(--cyan);">Rp 15 – 25 Miliar <span style="font-size: 11.5px; font-weight: 600; color: #67E8F9; display: block; margin-top: 2px;">Target Nyata Tahap Awal (2026–2027)</span></div>
                                <div class="sizing-label">Target realistis melayani 10.000 kreator aktif mandiri &amp; 500 UMKM/studio di Indonesia (~0.1% pasar).</div>
                            </div>
                        </div>

                        <div class="opportunity-meta-row">
                            <div class="opp-metric-box">
                                <span class="opp-metric-title">Potensi Pelaku Kreatif</span>
                                <span class="opp-metric-val">200 Jt+ Global • 15 Jt+ di Indonesia</span>
                            </div>
                            <div class="opp-metric-box">
                                <span class="opp-metric-title">Pertumbuhan Pasar Kreatif</span>
                                <span class="opp-metric-val">+22.5% / Tahun (Tumbuh 3x Lebih Cepat)</span>
                            </div>
                        </div>

                        <div class="source-footnote">
                            Sumber: [Riset Goldman Sachs • Kemenparekraf RI • Grand View Research 2024–2026]
                        </div>`;

console.log('Slide 06 match:', html.includes(oldSlide06));

// Also check web section #peluang
const oldWebPeluang = `<div class="market-sizing-trio">
                        <div class="sizing-card tam-card">
                            <div class="sizing-pill">TAM • TOTAL POTENSI PASAR DUNIA</div>
                            <div class="sizing-value">$250B+</div>
                            <div class="sizing-label">Total perputaran uang di industri kreatif dan konten digital dunia saat ini [DATA TERVERIFIKASI].</div>
                        </div>

                        <div class="sizing-card sam-card">
                            <div class="sizing-pill">SAM • PASAR YANG DAPAT DIJANGKAU</div>
                            <div class="sizing-value">$45B+</div>
                            <div class="sizing-label">Pasar jual-beli desain digital, template web, aset 3D, dan lisensi komersial [DATA TERVERIFIKASI].</div>
                        </div>

                        <div class="sizing-card som-card">
                            <div class="sizing-pill">SOM • TARGET AWAL YANG DIRAIH</div>
                            <div class="sizing-value">$1.2B+</div>
                            <div class="sizing-label">Target awal ZANTOVA untuk melayani kreator mandiri, desainer, dan studio perintis [TARGET].</div>
                        </div>
                    </div>

                    <div class="opportunity-meta-row">
                        <div class="opp-metric-box">
                            <span class="opp-metric-title">Populasi Kreator Digital Dunia</span>
                            <span class="opp-metric-val">200 Juta+ Kreator [DATA TERVERIFIKASI]</span>
                        </div>
                        <div class="opp-metric-box">
                            <span class="opp-metric-title">Proyeksi Laju Pertumbuhan Tahunan (CAGR)</span>
                            <span class="opp-metric-val">+22.5% per Tahun [PROYEKSI]</span>
                        </div>
                    </div>

                    <div class="source-footnote">
                        Sumber: [Laporan Riset Goldman Sachs / Grand View Research / Data Ekonomi Kreatif 2024-2026]
                    </div>`;

console.log('Web Peluang match:', html.includes(oldWebPeluang));
