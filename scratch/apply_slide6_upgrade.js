const fs = require('fs');

// Read files
let html = fs.readFileSync('index.html', 'utf8');
let css = fs.readFileSync('style.css', 'utf8');

// 1. Upgrade CSS in style.css
const cssTarget = `.market-opportunity-deck {
    display: flex;
    flex-direction: column;
    gap: clamp(14px, 1.8vh, 22px);
    width: 100%;
}
.market-sizing-trio {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(12px, 1.6vw, 20px);
}
.sizing-card {
    background: var(--dark-card);
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: clamp(18px, 2vw, 26px);
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
    position: relative;
    height: 100%;
}
.sizing-card.tam-card {
    border-color: rgba(139, 92, 246, 0.35);
}
.sizing-card.sam-card {
    border-color: rgba(59, 130, 246, 0.35);
}
.sizing-card.som-card {
    border-color: rgba(6, 182, 212, 0.45);
    background: linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(14, 20, 36, 0.9) 100%);
}
.sizing-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}
.sizing-pill {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.12em;
    padding: 3px 10px;
    border-radius: 999px;
    align-self: flex-start;
    margin-bottom: 12px;
}
.tam-card .sizing-pill { background: rgba(139, 92, 246, 0.15); color: var(--purple-light); }
.sam-card .sizing-pill { background: rgba(59, 130, 246, 0.15); color: var(--blue-light); }
.som-card .sizing-pill { background: rgba(6, 182, 212, 0.2); color: var(--cyan); }
.sizing-value {
    font-family: var(--font-display);
    font-size: clamp(24px, 2.6vw, 36px);
    font-weight: 800;
    color: var(--white);
    letter-spacing: 0.04em;
    margin-bottom: 6px;
}
.sizing-label {
    font-size: clamp(11.5px, 0.95vw, 13px);
    color: var(--neutral-muted);
    line-height: 1.45;
}
.opportunity-meta-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(12px, 1.6vw, 20px);
}
.opp-metric-box {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.opp-metric-title {
    font-family: var(--font-heading);
    font-size: 13px;
    font-weight: 600;
    color: var(--neutral-light);
}
.opp-metric-val {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 700;
    color: var(--cyan);
}
.source-footnote {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--neutral-subtle);
    font-style: italic;
    margin-top: 2px;
}`;

const cssReplacement = `.market-opportunity-deck {
    display: flex;
    flex-direction: column;
    gap: clamp(14px, 1.8vh, 22px);
    width: 100%;
}
.market-sizing-trio {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(12px, 1.6vw, 20px);
}
.sizing-card {
    background: var(--dark-card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: clamp(16px, 1.8vw, 24px);
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
    position: relative;
    height: 100%;
}
.sizing-card.tam-card {
    border-color: rgba(139, 92, 246, 0.35);
    background: linear-gradient(180deg, rgba(139, 92, 246, 0.06) 0%, rgba(14, 20, 36, 0.85) 100%);
}
.sizing-card.tam-card:hover {
    box-shadow: 0 14px 34px rgba(139, 92, 246, 0.15);
}
.sizing-card.sam-card {
    border-color: rgba(59, 130, 246, 0.35);
    background: linear-gradient(180deg, rgba(59, 130, 246, 0.06) 0%, rgba(14, 20, 36, 0.85) 100%);
}
.sizing-card.sam-card:hover {
    box-shadow: 0 14px 34px rgba(59, 130, 246, 0.15);
}
.sizing-card.som-card {
    border-color: rgba(6, 182, 212, 0.55);
    background: linear-gradient(180deg, rgba(6, 182, 212, 0.12) 0%, rgba(14, 20, 36, 0.95) 100%);
    box-shadow: 0 10px 30px rgba(6, 182, 212, 0.1);
}
.sizing-card.som-card:hover {
    border-color: var(--cyan);
    box-shadow: 0 18px 40px rgba(6, 182, 212, 0.25);
}
.sizing-card:hover {
    transform: translateY(-3px);
}

.sizing-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}
.sizing-step-pill {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 6px;
    text-transform: uppercase;
}
.tam-card .sizing-step-pill { background: rgba(139, 92, 246, 0.2); color: #C4B5FD; }
.sam-card .sizing-step-pill { background: rgba(59, 130, 246, 0.2); color: #93C5FD; }
.som-card .sizing-step-pill { background: rgba(6, 182, 212, 0.25); color: #67E8F9; border: 1px solid rgba(6, 182, 212, 0.4); }

.sizing-pill {
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    padding: 3px 9px;
    border-radius: 999px;
    align-self: flex-start;
}
.tam-card .sizing-pill { background: rgba(139, 92, 246, 0.15); color: var(--purple-light); }
.sam-card .sizing-pill { background: rgba(59, 130, 246, 0.15); color: var(--blue-light); }
.som-card .sizing-pill { background: rgba(6, 182, 212, 0.25); color: var(--cyan); border: 1px solid rgba(6, 182, 212, 0.4); }

.sizing-value {
    font-family: var(--font-display);
    font-size: clamp(24px, 2.3vw, 34px);
    font-weight: 800;
    color: var(--white);
    letter-spacing: 0.02em;
    margin-bottom: 4px;
    line-height: 1.1;
}
.som-card .sizing-value {
    color: var(--cyan);
}

.sizing-subval {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11.5px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 6px;
    margin-bottom: 12px;
    width: fit-content;
}
.tam-card .sizing-subval { background: rgba(139, 92, 246, 0.15); color: #DDD6FE; }
.sam-card .sizing-subval { background: rgba(59, 130, 246, 0.15); color: #BFDBFE; }
.som-card .sizing-subval { background: rgba(6, 182, 212, 0.2); color: #A5F3FC; font-weight: 700; }

.sizing-label {
    font-size: clamp(11.5px, 0.95vw, 13px);
    color: var(--neutral-muted);
    line-height: 1.5;
    flex-grow: 1;
    margin-bottom: 12px;
}
.sizing-card-footer {
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    padding-top: 10px;
    font-size: 11px;
    color: var(--neutral-subtle);
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
}
.som-card .sizing-card-footer {
    color: #67E8F9;
    border-top-color: rgba(6, 182, 212, 0.25);
    font-weight: 600;
}

.opportunity-meta-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(12px, 1.6vw, 20px);
}
.opp-metric-box {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 12px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.opp-metric-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
}
.opp-metric-title {
    font-family: var(--font-heading);
    font-size: 13px;
    font-weight: 600;
    color: var(--neutral-light);
}
.opp-metric-sub {
    font-size: 11px;
    color: var(--neutral-subtle);
}
.opp-metric-val {
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 700;
    color: var(--cyan);
    text-align: right;
}
.source-footnote {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--neutral-subtle);
    font-style: italic;
    margin-top: 2px;
    text-align: center;
}`;

if (!css.includes(cssTarget)) {
    console.error('Could not find exact CSS target in style.css');
    process.exit(1);
}
css = css.replace(cssTarget, cssReplacement);
fs.writeFileSync('style.css', css, 'utf8');
console.log('✓ style.css successfully updated with refined market sizing CSS!');

// 2. Generate Slide 06 Presentation Slide HTML
const s6PresentationHTML = `            <!-- SLIDE 04: PELUANG PASAR (THE OPPORTUNITY) -->
            <section class="presentation-slide" data-title="06 / Peluang: Potensi Pasar Global">
                <div class="slide-inner">
                    <div class="slide-header">
                        <div class="section-number-pill">05 / PELUANG PASAR</div>
                        <h2 class="slide-heading">Peluang Nyata: Dari Pasar Global ke Indonesia</h2>
                        <p class="slide-subheading">Industri kreatif dunia bernilai ribuan triliun rupiah. ZANTOVA menyederhanakannya menjadi target lokal tahap awal yang masuk akal, terukur, dan realistis untuk dieksekusi.</p>
                    </div>

                    <div class="market-opportunity-deck">
                        <div class="market-sizing-trio">
                            <!-- LANGKAH 1: TAM (DUNIA) -->
                            <div class="sizing-card tam-card">
                                <div class="sizing-top-row">
                                    <span class="sizing-step-pill">LANGKAH 1 • DUNIA</span>
                                    <span class="sizing-pill">TAM</span>
                                </div>
                                <div class="sizing-value">$250B+</div>
                                <div class="sizing-subval">🌍 ± Rp 3.900 Triliun (Pasar Global)</div>
                                <div class="sizing-label">Total perputaran uang industri konten kreatif, desain, dan media digital di seluruh dunia saat ini.</div>
                                <div class="sizing-card-footer">
                                    <span>📊 Sumber: Riset Goldman Sachs</span>
                                </div>
                            </div>

                            <!-- LANGKAH 2: SAM (INDONESIA) -->
                            <div class="sizing-card sam-card">
                                <div class="sizing-top-row">
                                    <span class="sizing-step-pill">LANGKAH 2 • INDONESIA</span>
                                    <span class="sizing-pill">SAM</span>
                                </div>
                                <div class="sizing-value">Rp 15 Triliun+</div>
                                <div class="sizing-subval">🇮🇩 ± $1 Miliar (Indonesia &amp; ASEAN)</div>
                                <div class="sizing-label">Kebutuhan belanja desain digital, template website, aset 3D, dan materi promosi UMKM di tanah air.</div>
                                <div class="sizing-card-footer">
                                    <span>📈 Sumber: Data Kemenparekraf RI</span>
                                </div>
                            </div>

                            <!-- LANGKAH 3: SOM (TARGET REALISTIS ZANTOVA) -->
                            <div class="sizing-card som-card">
                                <div class="sizing-top-row">
                                    <span class="sizing-step-pill">LANGKAH 3 • TARGET REALISTIS</span>
                                    <span class="sizing-pill">SOM ZANTOVA</span>
                                </div>
                                <div class="sizing-value">Rp 15 – 25 Miliar</div>
                                <div class="sizing-subval">🎯 Target Tahap 1 (2026–2027)</div>
                                <div class="sizing-label">Target masuk akal tahap awal: Cukup meraih ~0,1% pasar lokal dengan melayani 10.000 kreator aktif dan 500 UMKM/agensi.</div>
                                <div class="sizing-card-footer">
                                    <span>⚡ Target Terukur &amp; Dapat Dicapai</span>
                                </div>
                            </div>
                        </div>

                        <div class="opportunity-meta-row">
                            <div class="opp-metric-box">
                                <div class="opp-metric-left">
                                    <span class="opp-metric-title">Populasi Kreator &amp; Pelaku Usaha</span>
                                    <span class="opp-metric-sub">Pasar pengguna aktif yang butuh platform jual-beli</span>
                                </div>
                                <div class="opp-metric-val">15 Jt+ di Indonesia<br><span style="font-size:11px;font-weight:400;color:var(--neutral-muted);font-family:var(--font-body);">(200 Jt+ Global)</span></div>
                            </div>

                            <div class="opp-metric-box">
                                <div class="opp-metric-left">
                                    <span class="opp-metric-title">Laju Pertumbuhan Pasar (CAGR)</span>
                                    <span class="opp-metric-sub">Kebutuhan materi kreatif digital terus melonjak</span>
                                </div>
                                <div class="opp-metric-val">+22.5% / Tahun<br><span style="font-size:11px;font-weight:600;color:#34D399;font-family:var(--font-body);">(Tumbuh Sangat Cepat)</span></div>
                            </div>
                        </div>

                        <div class="source-footnote">
                            Sumber Data Terverifikasi: [Laporan Riset Goldman Sachs • Kemenparekraf RI • Grand View Research 2024–2026]
                        </div>
                    </div>
                </div>
            </section>`;

// Replace Slide 06 Presentation in index.html
const pSlideRegex = /<!--\s*SLIDE 04:\s*PELUANG PASAR[\s\S]*?<\/section>/;
if (!pSlideRegex.test(html)) {
    console.error('Could not find Slide 06 presentation slide in index.html');
    process.exit(1);
}
html = html.replace(pSlideRegex, s6PresentationHTML);
console.log('✓ Slide 06 Presentation slide replaced in index.html!');

// 3. Generate Section #peluang Web Scroll View HTML
const webPeluangHTML = `        <section id="peluang" class="section-pad">
            <div class="container">
                <div class="section-header reveal">
                    <div class="section-header-top">
                        <div class="section-number">05 / PELUANG PASAR</div>
                        <button class="section-ppt-jump" onclick="jumpToSlide(5)">Buka Slide Ini ▶</button>
                    </div>
                    <h2 class="section-title">
                        Peluang Nyata:
                        <br>
                        <span class="gradient-text">Dari Pasar Global ke Indonesia.</span>
                    </h2>
                    <p class="section-description">
                        Industri kreatif dunia bernilai ribuan triliun rupiah. ZANTOVA menyederhanakannya menjadi target lokal tahap awal yang masuk akal, terukur, dan realistis untuk dieksekusi.
                    </p>
                </div>

                <div class="market-opportunity-deck reveal">
                    <div class="market-sizing-trio">
                        <!-- LANGKAH 1: TAM (DUNIA) -->
                        <div class="sizing-card tam-card">
                            <div class="sizing-top-row">
                                <span class="sizing-step-pill">LANGKAH 1 • DUNIA</span>
                                <span class="sizing-pill">TAM</span>
                            </div>
                            <div class="sizing-value">$250B+</div>
                            <div class="sizing-subval">🌍 ± Rp 3.900 Triliun (Pasar Global)</div>
                            <div class="sizing-label">Total perputaran uang industri konten kreatif, desain, dan media digital di seluruh dunia saat ini.</div>
                            <div class="sizing-card-footer">
                                <span>📊 Sumber: Riset Goldman Sachs</span>
                            </div>
                        </div>

                        <!-- LANGKAH 2: SAM (INDONESIA) -->
                        <div class="sizing-card sam-card">
                            <div class="sizing-top-row">
                                <span class="sizing-step-pill">LANGKAH 2 • INDONESIA</span>
                                <span class="sizing-pill">SAM</span>
                            </div>
                            <div class="sizing-value">Rp 15 Triliun+</div>
                            <div class="sizing-subval">🇮🇩 ± $1 Miliar (Indonesia &amp; ASEAN)</div>
                            <div class="sizing-label">Kebutuhan belanja desain digital, template website, aset 3D, dan materi promosi UMKM di tanah air.</div>
                            <div class="sizing-card-footer">
                                <span>📈 Sumber: Data Kemenparekraf RI</span>
                            </div>
                        </div>

                        <!-- LANGKAH 3: SOM (TARGET REALISTIS ZANTOVA) -->
                        <div class="sizing-card som-card">
                            <div class="sizing-top-row">
                                <span class="sizing-step-pill">LANGKAH 3 • TARGET REALISTIS</span>
                                <span class="sizing-pill">SOM ZANTOVA</span>
                            </div>
                            <div class="sizing-value">Rp 15 – 25 Miliar</div>
                            <div class="sizing-subval">🎯 Target Tahap 1 (2026–2027)</div>
                            <div class="sizing-label">Target masuk akal tahap awal: Cukup meraih ~0,1% pasar lokal dengan melayani 10.000 kreator aktif dan 500 UMKM/agensi.</div>
                            <div class="sizing-card-footer">
                                <span>⚡ Target Terukur &amp; Dapat Dicapai</span>
                            </div>
                        </div>
                    </div>

                    <div class="opportunity-meta-row">
                        <div class="opp-metric-box">
                            <div class="opp-metric-left">
                                <span class="opp-metric-title">Populasi Kreator &amp; Pelaku Usaha</span>
                                <span class="opp-metric-sub">Pasar pengguna aktif yang butuh platform jual-beli</span>
                            </div>
                            <div class="opp-metric-val">15 Jt+ di Indonesia<br><span style="font-size:11px;font-weight:400;color:var(--neutral-muted);font-family:var(--font-body);">(200 Jt+ Global)</span></div>
                        </div>

                        <div class="opp-metric-box">
                            <div class="opp-metric-left">
                                <span class="opp-metric-title">Laju Pertumbuhan Pasar (CAGR)</span>
                                <span class="opp-metric-sub">Kebutuhan materi kreatif digital terus melonjak</span>
                            </div>
                            <div class="opp-metric-val">+22.5% / Tahun<br><span style="font-size:11px;font-weight:600;color:#34D399;font-family:var(--font-body);">(Tumbuh Sangat Cepat)</span></div>
                        </div>
                    </div>

                    <div class="source-footnote">
                        Sumber Data Terverifikasi: [Laporan Riset Goldman Sachs • Kemenparekraf RI • Grand View Research 2024–2026]
                    </div>
                </div>
            </div>
        </section>`;

// Replace Section #peluang in index.html
const webPeluangRegex = /<section id="peluang"[\s\S]*?<\/section>/;
if (!webPeluangRegex.test(html)) {
    console.error('Could not find section #peluang in index.html');
    process.exit(1);
}
html = html.replace(webPeluangRegex, webPeluangHTML);
console.log('✓ Section #peluang replaced in index.html!');

// Save index.html
fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully saved!');
