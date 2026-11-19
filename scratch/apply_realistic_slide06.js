const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Slide 06 Deck
const oldSlide06Heading = `<h2 class="slide-heading">Era Baru Ekonomi Kreatif Telah Tiba</h2>
                        <p class="slide-subheading">Kebutuhan karya digital di seluruh dunia melonjak pesat, membuka peluang emas bagi kreator lokal untuk menjual karyanya.</p>`;

const newSlide06Heading = `<h2 class="slide-heading">Peluang Nyata: Dari Pasar Global ke Indonesia</h2>
                        <p class="slide-subheading">Kebutuhan karya digital dunia bernilai ribuan triliun rupiah, dengan potensi pasar lokal Indonesia yang siap digarap secara terukur dan realistis oleh ZANTOVA.</p>`;

const oldSlide06Trio = `<div class="market-sizing-trio">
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

const newSlide06Trio = `<div class="market-sizing-trio">
                            <div class="sizing-card tam-card">
                                <div class="sizing-pill">🌍 TAM • POTENSI PASAR DUNIA</div>
                                <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px);">$250B+ <span style="font-size: 11.5px; font-weight: 600; color: #C4B5FD; display: block; margin-top: 2px;">±Rp 3.900 Triliun (Pasar Global)</span></div>
                                <div class="sizing-label">Total perputaran uang industri konten kreatif &amp; media digital di seluruh dunia (Riset Goldman Sachs).</div>
                            </div>

                            <div class="sizing-card sam-card">
                                <div class="sizing-pill">🇮🇩 SAM • PASAR KREATIF INDONESIA</div>
                                <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px);">Rp 15 Triliun+ <span style="font-size: 11.5px; font-weight: 600; color: #93C5FD; display: block; margin-top: 2px;">±$1 Miliar (Indonesia &amp; ASEAN)</span></div>
                                <div class="sizing-label">Kebutuhan template desain, aset 3D, materi promosi, dan lisensi komersial digital di tanah air (Data Kemenparekraf).</div>
                            </div>

                            <div class="sizing-card som-card">
                                <div class="sizing-pill">🎯 SOM • TARGET REALISTIS ZANTOVA</div>
                                <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px); color: var(--cyan);">Rp 15 – 25 Miliar <span style="font-size: 11.5px; font-weight: 600; color: #67E8F9; display: block; margin-top: 2px;">Target Nyata Tahap 1 (2026–2027)</span></div>
                                <div class="sizing-label">Target realistis awal melayani 10.000 kreator aktif lokal &amp; 500 UMKM/agensi di Indonesia (~0.1% pangsa pasar).</div>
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

// 2. Web Section #peluang
const oldWebPeluangHeading = `<h2 class="section-title">
                        Era Baru Ekonomi Kreatif
                        <br>
                        <span class="gradient-text">Telah Tiba.</span>
                    </h2>
                    <p class="section-description">
                        Kebutuhan karya digital di seluruh dunia melonjak pesat, membuka peluang emas bagi kreator lokal untuk menjual karyanya.
                    </p>`;

const newWebPeluangHeading = `<h2 class="section-title">
                        Peluang Nyata:
                        <br>
                        <span class="gradient-text">Dari Pasar Global ke Indonesia.</span>
                    </h2>
                    <p class="section-description">
                        Kebutuhan karya digital dunia bernilai ribuan triliun rupiah, dengan potensi pasar lokal Indonesia yang siap digarap secara terukur dan realistis oleh ZANTOVA.
                    </p>`;

const oldWebPeluangTrio = `<div class="market-sizing-trio">
                        <div class="sizing-card tam-card">
                            <div class="sizing-pill">TAM • TOTAL POTENSI PASAR DUNIA</div>
                            <div class="sizing-value">$250B+</div>
                            <div class="sizing-label">Total nilai pasar ekonomi kreator dan industri konten digital global saat ini [DATA TERVERIFIKASI].</div>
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

const newWebPeluangTrio = `<div class="market-sizing-trio">
                        <div class="sizing-card tam-card">
                            <div class="sizing-pill">🌍 TAM • POTENSI PASAR DUNIA</div>
                            <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px);">$250B+ <span style="font-size: 11.5px; font-weight: 600; color: #C4B5FD; display: block; margin-top: 2px;">±Rp 3.900 Triliun (Pasar Global)</span></div>
                            <div class="sizing-label">Total perputaran uang industri konten kreatif &amp; media digital di seluruh dunia (Riset Goldman Sachs).</div>
                        </div>

                        <div class="sizing-card sam-card">
                            <div class="sizing-pill">🇮🇩 SAM • PASAR KREATIF INDONESIA</div>
                            <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px);">Rp 15 Triliun+ <span style="font-size: 11.5px; font-weight: 600; color: #93C5FD; display: block; margin-top: 2px;">±$1 Miliar (Indonesia &amp; ASEAN)</span></div>
                            <div class="sizing-label">Kebutuhan template desain, aset 3D, materi promosi, dan lisensi komersial digital di tanah air (Data Kemenparekraf).</div>
                        </div>

                        <div class="sizing-card som-card">
                            <div class="sizing-pill">🎯 SOM • TARGET REALISTIS ZANTOVA</div>
                            <div class="sizing-value" style="font-size: clamp(21px, 2.1vw, 30px); color: var(--cyan);">Rp 15 – 25 Miliar <span style="font-size: 11.5px; font-weight: 600; color: #67E8F9; display: block; margin-top: 2px;">Target Nyata Tahap 1 (2026–2027)</span></div>
                            <div class="sizing-label">Target realistis awal melayani 10.000 kreator aktif lokal &amp; 500 UMKM/agensi di Indonesia (~0.1% pangsa pasar).</div>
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

let count = 0;
if (html.includes(oldSlide06Heading)) {
    html = html.replace(oldSlide06Heading, newSlide06Heading);
    count++;
    console.log('✓ Slide 06 Heading replaced');
}
if (html.includes(oldSlide06Trio)) {
    html = html.replace(oldSlide06Trio, newSlide06Trio);
    count++;
    console.log('✓ Slide 06 Trio replaced');
}
if (html.includes(oldWebPeluangHeading)) {
    html = html.replace(oldWebPeluangHeading, newWebPeluangHeading);
    count++;
    console.log('✓ Web Peluang Heading replaced');
}
if (html.includes(oldWebPeluangTrio)) {
    html = html.replace(oldWebPeluangTrio, newWebPeluangTrio);
    count++;
    console.log('✓ Web Peluang Trio replaced');
}

console.log(`Replaced ${count} blocks.`);

const openDivs = (html.match(/<div[\s>]/g) || []).length;
const closeDivs = (html.match(/<\/div>/g) || []).length;
console.log(`Divs: ${openDivs} / ${closeDivs} (diff = ${openDivs - closeDivs})`);

if (count === 4 && openDivs === closeDivs) {
    fs.writeFileSync('index.html', html, 'utf8');
    console.log('🎉 index.html updated successfully with realistic & clear Slide 06!');
} else {
    console.error('⚠️ Errors encountered, not written.');
}
