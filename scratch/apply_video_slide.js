const fs = require('fs');

console.log('Reading index.html...');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Insert Slide 08 right before <!-- SLIDE 06: ANALISIS 5W + 1H -->
const targetBefore = `            <!-- SLIDE 06: ANALISIS 5W + 1H -->
            <section class="presentation-slide" data-title="08 / Kerangka: Analisis 5W + 1H">`;

if (!html.includes(targetBefore)) {
    console.error('Target before string not found in index.html!');
    process.exit(1);
}

const slide08Html = `            <!-- SLIDE 08: VIDEO SHOWCASE -->
            <section class="presentation-slide" id="slideVideoShowcase" data-title="08 / Video Showcase: ZANTOVA in Action">
                <div class="slide-inner video-slide-inner">
                    <div class="slide-header">
                        <div class="section-number-pill">08 / SHOWCASE &amp; DEMONSTRASI</div>
                        <h2 class="slide-heading">ZANTOVA in Action: <span class="gradient-text">Showcase Video</span></h2>
                        <p class="slide-subheading">Saksikan demonstrasi platform, teaser ekosistem, dan visi masa depan ekonomi kreator ZANTOVA.</p>
                    </div>

                    <div class="video-cinema-stage">
                        <!-- 16:9 Cinema Frame -->
                        <div class="video-cinema-frame" id="videoCinemaFrame">
                            <div class="video-ambient-glow"></div>
                            <video id="deckMainVideo" class="deck-video-player" playsinline preload="metadata">
                                <source id="deckVideoSource" src="" type="video/mp4">
                                Browser Anda tidak mendukung video HTML5.
                            </video>

                            <!-- Overlay Poster & Big Play Button -->
                            <div class="video-poster-overlay" id="videoPosterOverlay">
                                <div class="poster-badge">🎬 SHOWCASE SINEMATIK 16:9</div>
                                <button type="button" class="video-big-play-btn" id="btnBigPlayVideo" title="Putar Video Sekarang">
                                    <span class="play-icon-triangle">▶</span>
                                </button>
                                <h3 class="poster-title" id="videoCurrentTitle">Klik untuk Memutar Video Showcase</h3>
                                <p class="poster-subtitle" id="videoCurrentStatus">Pilih file video MP4 dari laptop Anda atau masukkan URL video online di bawah.</p>
                            </div>
                        </div>

                        <!-- Video Controls & Source Selectors -->
                        <div class="video-toolbar-bar">
                            <div class="video-toolbar-left">
                                <button type="button" class="btn-video-control" id="btnPlayPauseVideo" title="Putar / Jeda Video (Pintasan: V)">
                                    <span class="ctrl-icon" id="btnPlayPauseIcon">▶</span>
                                    <span id="btnPlayPauseText">Putar</span>
                                </button>
                                <button type="button" class="btn-video-control" id="btnMuteVideo" title="Matikan / Nyalakan Suara">
                                    <span class="ctrl-icon" id="btnMuteIcon">🔊</span>
                                    <span id="btnMuteText">Suara</span>
                                </button>
                                <button type="button" class="btn-video-control" id="btnFullscreenVideo" title="Layar Penuh Pemutar Video">
                                    <span class="ctrl-icon">⛶</span>
                                    <span>Layar Penuh</span>
                                </button>
                                <button type="button" class="btn-video-control btn-video-reset" id="btnResetVideoPlayer" title="Mulai Ulang dari Detik 0">
                                    <span class="ctrl-icon">🔄</span>
                                    <span>Mulai Awal</span>
                                </button>
                            </div>

                            <div class="video-toolbar-right">
                                <label class="btn-video-action btn-upload-video" for="videoLocalFileInput" title="Pilih file video MP4 langsung dari laptop Anda (Bekerja offline tanpa kuota)">
                                    <span>📁 Pilih File Video (MP4)</span>
                                    <input type="file" id="videoLocalFileInput" accept="video/mp4,video/webm,video/ogg,video/quicktime" style="display:none;">
                                </label>
                                <button type="button" class="btn-video-action btn-url-video" id="btnOpenVideoUrlPrompt" title="Masukkan URL video online atau link YouTube">
                                    <span>🌐 Input URL Video</span>
                                </button>
                            </div>
                        </div>

                        <!-- 3 Feature Highlight Cards -->
                        <div class="video-highlights-row">
                            <div class="v-highlight-card">
                                <span class="v-highlight-icon">⚡</span>
                                <div class="v-highlight-info">
                                    <strong>Rasio Sinematik 16:9</strong>
                                    <span>Visual tajam &amp; presisi, disesuaikan untuk proyektor dan layar laptop modern.</span>
                                </div>
                            </div>
                            <div class="v-highlight-card">
                                <span class="v-highlight-icon">🔒</span>
                                <div class="v-highlight-info">
                                    <strong>Offline-First &amp; Bebas Internet</strong>
                                    <span>Pilih file lokal langsung tanpa perlu kuota, buffering, atau server eksternal.</span>
                                </div>
                            </div>
                            <div class="v-highlight-card">
                                <span class="v-highlight-icon">📱</span>
                                <div class="v-highlight-info">
                                    <strong>Kendali Nirkabel dari HP</strong>
                                    <span>Putar atau jeda video dari jarak jauh via remote presenter smartphone Anda.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

`;

html = html.replace(targetBefore, slide08Html + targetBefore);

// 2. Renumber subsequent slide titles (08 -> 09 up to 21 -> 22)
const renumberMap = [
    { from: 'data-title="08 / Kerangka: Analisis 5W + 1H"', to: 'data-title="09 / Kerangka: Analisis 5W + 1H"' },
    { from: 'data-title="09 / Cara Kerja: Alur Terpadu 7 Tahap"', to: 'data-title="10 / Cara Kerja: Alur Terpadu 7 Tahap"' },
    { from: 'data-title="10 / Produk: Rangkaian Modul Kreator"', to: 'data-title="11 / Produk: Rangkaian Modul Kreator"' },
    { from: 'data-title="11 / Ekosistem: Jaringan Saling Menguatkan"', to: 'data-title="12 / Ekosistem: Jaringan Saling Menguatkan"' },
    { from: 'data-title="12 / Target Pasar: Segmen Pengguna"', to: 'data-title="13 / Target Pasar: Segmen Pengguna"' },
    { from: 'data-title="13 / Model Bisnis: Monetisasi Terukur"', to: 'data-title="14 / Model Bisnis: Monetisasi Terukur"' },
    { from: 'data-title="14 / Kanvas Bisnis: Grafik BMC"', to: 'data-title="15 / Kanvas Bisnis: Grafik BMC"' },
    { from: 'data-title="15 / Keuangan: Memecah Modal Hingga Profit"', to: 'data-title="16 / Keuangan: Memecah Modal Hingga Profit"' },
    { from: 'data-title="16 / Keunggulan: Dialog Keunggulan ZANTOVA"', to: 'data-title="17 / Keunggulan: Dialog Keunggulan ZANTOVA"' },
    { from: 'data-title="17 / Keunggulan: 5 Pilar Utama"', to: 'data-title="18 / Keunggulan: 5 Pilar Utama"' },
    { from: 'data-title="18 / Traksi: Pencapaian & Validasi"', to: 'data-title="19 / Traksi: Pencapaian & Validasi"' },
    { from: 'data-title="19 / Tim & Peta Jalan: Pimpinan & Masa Depan"', to: 'data-title="20 / Tim & Peta Jalan: Pimpinan & Masa Depan"' },
    { from: 'data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi"', to: 'data-title="21 / Kemitraan: Peluang Kerja Sama & Apresiasi"' },
    { from: 'data-title="21 / Tanya Jawab: Pertanyaan Rekan Mahasiswa"', to: 'data-title="22 / Tanya Jawab: Pertanyaan Rekan Mahasiswa"' },
];

renumberMap.forEach(item => {
    if (!html.includes(item.from)) {
        console.error('Slide title not found:', item.from);
        process.exit(1);
    }
    html = html.replace(item.from, item.to);
});

// 3. Update counter totalSlideNum
html = html.replace('<span id="totalSlideNum">21</span>', '<span id="totalSlideNum">22</span>');

// 4. Update shortcut list in Help Modal to include 'V'
const helpRowBefore = `<div class="shortcut-row"><kbd>T</kbd> <span>Ganti Efek Transisi 3D Slide (Cube/Zoom/Slide)</span></div>`;
const helpRowAfter = `<div class="shortcut-row"><kbd>T</kbd> <span>Ganti Efek Transisi 3D Slide (Cube/Zoom/Slide)</span></div>\n                <div class="shortcut-row"><kbd>V</kbd> <span>Putar / Jeda Video Showcase (Slide 08)</span></div>`;

if (html.includes(helpRowBefore)) {
    html = html.replace(helpRowBefore, helpRowAfter);
}

// 5. Add matching web section in webScrollView
const targetWebBefore = `        <!-- 06 / BAGIAN ANALISIS 5W + 1H -->
        <section id="5w1h" class="section-pad">`;

const webSectionHtml = `        <!-- 08 / BAGIAN SHOWCASE VIDEO -->
        <section id="video-showcase" class="section-pad">
            <div class="container">
                <div class="section-header reveal">
                    <div class="section-header-top">
                        <div class="section-number">08 / SHOWCASE &amp; DEMONSTRASI</div>
                        <button class="section-ppt-jump" onclick="jumpToSlide(7)">Buka Slide Ini ▶</button>
                    </div>
                    <h2 class="section-title">
                        ZANTOVA in Action:
                        <br>
                        <span class="gradient-text">Showcase Video Platform.</span>
                    </h2>
                    <p class="section-description">
                        Saksikan video demonstrasi produk, teaser inovasi, dan visualisasi ekosistem ZANTOVA secara langsung dalam format layar sinematik 16:9.
                    </p>
                </div>
            </div>
        </section>

`;

if (!html.includes(targetWebBefore)) {
    console.error('Target web section before string not found!');
    process.exit(1);
}

html = html.replace(targetWebBefore, webSectionHtml + targetWebBefore);

// 6. Shift jumpToSlide(N) where N >= 7 to N + 1
// We do this by replacing in order from highest to lowest so we don't double replace
for (let n = 20; n >= 7; n--) {
    const re = new RegExp(`jumpToSlide\\(${n}\\)`, 'g');
    html = html.replace(re, `jumpToSlide(${n + 1})`);
}

// Save modified index.html
fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully updated index.html with Slide 08!');
