const fs = require('fs');

console.log('=== PREPARING CLEAN SLIDE 21 (BOX HATI & ALL QR CODES ONLY) ===\n');

let html = fs.readFileSync('index.html', 'utf8');
let css = fs.readFileSync('style.css', 'utf8');

// 1. Append new CSS classes for .all-qr-showcase-grid to style.css if not already present
const qrCssBlock = `
/* =========================================================
   SLIDE 21 / THE-ASK: ALL QR CODES & BOX HATI SHOWCASE
   ========================================================= */
.all-qr-showcase-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: clamp(12px, 1.4vw, 18px);
    width: 100%;
    margin-top: 14px;
}
@media (max-width: 900px) {
    .all-qr-showcase-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
@media (max-width: 540px) {
    .all-qr-showcase-grid {
        grid-template-columns: 1fr;
    }
}

.all-qr-card {
    background: rgba(15, 23, 42, 0.75);
    border: 1.5px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
}
.all-qr-card:hover {
    transform: translateY(-4px);
}
.all-qr-card.card-qr-hearts {
    border-color: rgba(236, 72, 153, 0.55);
    background: linear-gradient(180deg, rgba(236, 72, 153, 0.12) 0%, rgba(15, 23, 42, 0.9) 100%);
    box-shadow: 0 10px 25px rgba(236, 72, 153, 0.15);
}
.all-qr-card.card-qr-hearts:hover {
    border-color: #F472B6;
    box-shadow: 0 16px 35px rgba(236, 72, 153, 0.35);
}
.all-qr-card.card-qr-website {
    border-color: rgba(167, 139, 250, 0.45);
    background: linear-gradient(180deg, rgba(167, 139, 250, 0.1) 0%, rgba(15, 23, 42, 0.9) 100%);
}
.all-qr-card.card-qr-website:hover {
    border-color: #C4B5FD;
    box-shadow: 0 16px 35px rgba(167, 139, 250, 0.3);
}
.all-qr-card.card-qr-instagram {
    border-color: rgba(244, 114, 182, 0.45);
    background: linear-gradient(180deg, rgba(244, 114, 182, 0.1) 0%, rgba(15, 23, 42, 0.9) 100%);
}
.all-qr-card.card-qr-instagram:hover {
    border-color: #F472B6;
    box-shadow: 0 16px 35px rgba(244, 114, 182, 0.3);
}
.all-qr-card.card-qr-tiktok {
    border-color: rgba(6, 182, 212, 0.45);
    background: linear-gradient(180deg, rgba(6, 182, 212, 0.1) 0%, rgba(15, 23, 42, 0.9) 100%);
}
.all-qr-card.card-qr-tiktok:hover {
    border-color: #00F0FF;
    box-shadow: 0 16px 35px rgba(6, 182, 212, 0.3);
}

.all-qr-badge {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 3px 9px;
    border-radius: 999px;
    text-transform: uppercase;
}
.card-qr-hearts .all-qr-badge { background: rgba(236, 72, 153, 0.25); color: #F472B6; border: 1px solid rgba(236, 72, 153, 0.4); }
.card-qr-website .all-qr-badge { background: rgba(167, 139, 250, 0.2); color: #C4B5FD; }
.card-qr-instagram .all-qr-badge { background: rgba(244, 114, 182, 0.2); color: #F472B6; }
.card-qr-tiktok .all-qr-badge { background: rgba(6, 182, 212, 0.2); color: #67E8F9; }

.all-qr-img-box {
    width: clamp(86px, 7vw, 106px);
    height: clamp(86px, 7vw, 106px);
    background: #FFFFFF;
    border-radius: 12px;
    padding: 6px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}
.all-qr-img-box img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.all-qr-title {
    font-family: var(--font-heading);
    font-size: 12px;
    font-weight: 700;
    color: #FFFFFF;
    margin: 0;
}
.all-qr-subtitle {
    font-size: 10px;
    color: var(--neutral-muted);
    margin: 0;
    line-height: 1.3;
}
.all-qr-cta {
    font-size: 10px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    text-decoration: underline;
}
.card-qr-hearts .all-qr-cta { color: #F472B6; }
.card-qr-website .all-qr-cta { color: #C4B5FD; }
.card-qr-instagram .all-qr-cta { color: #F472B6; }
.card-qr-tiktok .all-qr-cta { color: #67E8F9; }

.slide21-bottom-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    flex-wrap: wrap;
    gap: 10px;
}
.slide21-brand-tag {
    font-size: 11px;
    color: var(--neutral-muted);
    letter-spacing: 0.08em;
    font-weight: 600;
}
.slide21-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}
`;

if (!css.includes('.all-qr-showcase-grid')) {
    css += qrCssBlock;
    fs.writeFileSync('style.css', css, 'utf8');
    console.log('✓ Added all-qr-showcase-grid CSS rules to style.css!');
} else {
    console.log('✓ all-qr-showcase-grid CSS already present in style.css.');
}

// 2. Build New Slide 21 (Presentation Mode)
const newSlide21HTML = `            <!-- SLIDE 21: KEMITRAAN & APRESIASI (BOX HATI & SELURUH CODE QR) -->
            <section class="presentation-slide" data-title="21 / Kemitraan: Peluang Kerja Sama & Apresiasi">
                <div class="slide-inner">
                    <div class="slide-header">
                        <div class="section-number-pill">20 / KEMITRAAN &amp; APRESIASI</div>
                        <h2 class="slide-heading">Buka Hadiah Kejutan &amp; Akses Seluruh Platform ZANTOVA</h2>
                        <p class="slide-subheading">Kumpulkan 5.000 hati bersama rekan mahasiswa untuk membuka kotak hadiah, dan scan seluruh QR code resmi ZANTOVA di bawah ini.</p>
                    </div>

                    <!-- ZONA MYSTERY GIFT & APRESIASI LIVE REKAN MAHASISWA -->
                    <div class="ask-audience-spotlight" id="finalAudienceSpotlight">
                        <!-- TAHAP 1: KOTAK HADIAH TERKUNCI (0 / 5.000 HATI) -->
                        <div class="gift-locked-stage" id="giftLockedStage">
                            <div class="gift-box-card" id="giftBoxCard">
                                <div class="gift-box-visual">
                                    <div class="gift-box-glow"></div>
                                    <div class="gift-emoji-wrap">
                                        <span class="gift-emoji" id="giftBoxEmoji">🎁</span>
                                    </div>
                                    <div class="gift-lock-badge" id="giftLockBadge">🔒</div>
                                </div>
                                <div class="gift-meter-details">
                                    <div class="gift-meter-title">PROGRESS PENGUMPULAN HATI AUDIENS</div>
                                    <div class="gift-count-wrap">
                                        <span class="gift-count-val" id="giftCurrentCount">0</span>
                                        <span class="gift-count-target">/ 5.000</span>
                                        <span class="gift-heart-pulse">❤️</span>
                                    </div>
                                    <div class="gift-progress-track">
                                        <div class="gift-progress-bar" id="giftProgressBar" style="width: 0%;"></div>
                                    </div>
                                    <div class="gift-status-label" id="giftStatusLabel">
                                        Menunggu kiriman hati dari para mahasiswa di ruangan...
                                    </div>
                                    <!-- KONTROL CADANGAN PRESENTER -->
                                    <div class="gift-presenter-actions">
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="btnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-danger" id="btnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- TAHAP 2: KOTAK HADIAH TERBUKA (MENAMPILKAN 2 FOTO MAHASISWA) -->
                        <div class="gift-unlocked-stage" id="giftUnlockedStage" style="display: none;">
                            <div class="gift-unlocked-banner">
                                <div class="unlocked-fanfare-icon">🎉</div>
                                <div class="unlocked-fanfare-text">
                                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                        <span class="spotlight-badge badge-green">✨ 5.000 HATI TERCAPAI! HADIAH TERBUKA</span>
                                    </div>
                                    <h3 class="spotlight-title">Apresiasi &amp; Sorotan Rekan Mahasiswa Terbuka!</h3>
                                    <p class="spotlight-subtitle">Dua rekan mahasiswa terpilih yang berpartisipasi live hari ini mendapatkan apresiasi spesial dari tim ZANTOVA.</p>
                                </div>
                            </div>

                            <div class="audience-cards-grid">
                                <!-- FRAME MAHASISWA 1 -->
                                <div class="audience-photo-card" id="finalCardSlot1">
                                    <div class="audience-photo-frame">
                                        <img id="finalPhoto1" src="assets/avatar-student-1.svg" alt="Slot Mahasiswa 1" class="audience-img">
                                        <span class="live-check-badge">✓</span>
                                        <button type="button" class="btn-slot-delete" id="btnDeletePhotoSlot1" title="Hapus Foto Slot 1">🗑️ Hapus</button>
                                    </div>
                                    <div class="audience-photo-info">
                                        <span class="audience-badge-tag tag-purple">PARTISIPAN KREATIF #1</span>
                                        <h4 id="finalName1" class="audience-name">Slot Mahasiswa #1</h4>
                                        <span id="finalMeta1" class="audience-meta">Standby • Menunggu Foto...</span>
                                    </div>
                                </div>

                                <!-- FRAME MAHASISWA 2 -->
                                <div class="audience-photo-card" id="finalCardSlot2">
                                    <div class="audience-photo-frame">
                                        <img id="finalPhoto2" src="assets/avatar-student-2.svg" alt="Slot Mahasiswa 2" class="audience-img">
                                        <span class="live-check-badge">✓</span>
                                        <button type="button" class="btn-slot-delete" id="btnDeletePhotoSlot2" title="Hapus Foto Slot 2">🗑️ Hapus</button>
                                    </div>
                                    <div class="audience-photo-info">
                                        <span class="audience-badge-tag tag-cyan">PARTISIPAN KREATIF #2</span>
                                        <h4 id="finalName2" class="audience-name">Slot Mahasiswa #2</h4>
                                        <span id="finalMeta2" class="audience-meta">Standby • Menunggu Foto...</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- SELURUH CODE QR (4 QR CARDS SHOWCASE) -->
                    <div class="all-qr-showcase-grid">
                        <!-- QR 1: MISI HATI 5.000 -->
                        <div class="all-qr-card card-qr-hearts">
                            <span class="all-qr-badge">💖 MISI HATI</span>
                            <div class="all-qr-img-box">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&amp;data=audience-hearts.html" alt="Scan QR Hati" class="gift-dynamic-qr" id="giftDeckQrImg">
                                <div class="gift-qr-scanner-line"></div>
                            </div>
                            <h4 class="all-qr-title">Tap 5.000 Hati</h4>
                            <p class="all-qr-subtitle">Scan di HP &amp; tap bersama hingga 5.000 hati</p>
                            <a href="audience-hearts.html" target="_blank" class="all-qr-cta">Buka Manual ↗</a>
                            <button type="button" class="btn-configure-qr-host" id="btnConfigureQrHostSlide20" style="font-size: 9.5px; padding: 2px 7px; margin-top: 2px;">⚙️ IP: <span class="current-qr-host-label">10.163.6.64:5501</span></button>
                        </div>

                        <!-- QR 2: WEBSITE RESMI -->
                        <a href="https://zantova.my.id/" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-website">
                            <span class="all-qr-badge">🌐 WEBSITE</span>
                            <div class="all-qr-img-box">
                                <img src="assets/qr-website-zantova.png" alt="Website Resmi ZANTOVA zantova.my.id">
                            </div>
                            <h4 class="all-qr-title">zantova.my.id</h4>
                            <p class="all-qr-subtitle">Platform resmi marketplace karya digital kreator</p>
                            <span class="all-qr-cta">Kunjungi Web ↗</span>
                        </a>

                        <!-- QR 3: INSTAGRAM -->
                        <a href="https://www.instagram.com/zantova.officiall?stkn=cm5naGQ1cHc2cGd6" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-instagram">
                            <span class="all-qr-badge">📸 INSTAGRAM</span>
                            <div class="all-qr-img-box">
                                <img src="assets/qr-instagram-zantova.jpg" alt="Instagram ZANTOVA @zantova.officiall">
                            </div>
                            <h4 class="all-qr-title">@zantova.officiall</h4>
                            <p class="all-qr-subtitle">Galeri karya, tips desain, dan pengumuman komunitas</p>
                            <span class="all-qr-cta">Follow IG ↗</span>
                        </a>

                        <!-- QR 4: TIKTOK -->
                        <a href="https://www.tiktok.com/@zantova.id?_r=1&amp;_t=ZS-99cXsbwW97h" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-tiktok">
                            <span class="all-qr-badge">🎵 TIKTOK</span>
                            <div class="all-qr-img-box">
                                <img src="assets/qr-tiktok-zantova.jpg" alt="TikTok ZANTOVA @zantova.id">
                            </div>
                            <h4 class="all-qr-title">@zantova.id</h4>
                            <p class="all-qr-subtitle">Video kreatif, tutorial aset, dan konten inspirasi</p>
                            <span class="all-qr-cta">Follow TikTok ↗</span>
                        </a>
                    </div>

                    <!-- FOOTER KONTROL DOCK SLIDE 21 -->
                    <div class="slide21-bottom-bar">
                        <span class="slide21-brand-tag">ZANTOVA • CIPTAKAN • BANGUN • BERDAYAKAN</span>
                        <div class="slide21-actions">
                            <button id="restartPresentation" class="button button-primary" style="padding: 6px 14px; font-size: 11px;">
                                ↺ Mulai Ulang (Slide 1)
                            </button>
                            <button id="gridFromClosing" class="button button-secondary" style="padding: 6px 14px; font-size: 11px;">
                                ⊞ Kisi Slide (O)
                            </button>
                            <button id="exitToScrollView" class="button button-ghost" style="padding: 6px 14px; font-size: 11px;">
                                📄 Tampilan Web
                            </button>
                        </div>
                    </div>
                </div>
            </section>`;

// Replace Slide 21 presentation
const s21Regex = /<!--\s*SLIDE 21:\s*KEMITRAAN[\s\S]*?<\/section>/;
if (!s21Regex.test(html)) {
    // Try data-title regex
    const altRegex = /<section class="presentation-slide"[^>]*data-title="21[\s\S]*?<\/section>/;
    if (altRegex.test(html)) {
        html = html.replace(altRegex, newSlide21HTML);
        console.log('✓ Replaced Slide 21 presentation using alt regex!');
    } else {
        console.error('Could not find Slide 21 presentation in index.html');
        process.exit(1);
    }
} else {
    html = html.replace(s21Regex, newSlide21HTML);
    console.log('✓ Replaced Slide 21 presentation slide in index.html!');
}

// 3. Build New Section #the-ask (Web Scroll View)
const newTheAskHTML = `        <section id="the-ask" class="section-pad bg-surface">
            <div class="container">
                <div class="section-header reveal">
                    <div class="section-header-top">
                        <div class="section-number">20 / KEMITRAAN &amp; APRESIASI</div>
                        <button class="section-ppt-jump" onclick="jumpToSlide(20)">Buka Slide Ini ▶</button>
                    </div>
                    <h2 class="section-title">
                        Buka Hadiah Kejutan
                        <br>
                        <span class="gradient-text">&amp; Akses Seluruh Platform ZANTOVA.</span>
                    </h2>
                    <p class="section-description">
                        Kumpulkan 5.000 hati bersama rekan mahasiswa untuk membuka kotak hadiah, dan scan seluruh QR code resmi ZANTOVA di bawah ini.
                    </p>
                </div>

                <!-- ZONA MYSTERY GIFT & APRESIASI LIVE REKAN MAHASISWA (WEB VIEW) -->
                <div class="ask-audience-spotlight" id="webFinalAudienceSpotlight">
                    <!-- TAHAP 1: KOTAK HADIAH TERKUNCI (0 / 5.000 HATI) -->
                    <div class="gift-locked-stage" id="webGiftLockedStage">
                        <div class="gift-box-card" id="webGiftBoxCard">
                            <div class="gift-box-visual">
                                <div class="gift-box-glow"></div>
                                <div class="gift-emoji-wrap">
                                    <span class="gift-emoji" id="webGiftBoxEmoji">🎁</span>
                                </div>
                                <div class="gift-lock-badge" id="webGiftLockBadge">🔒</div>
                            </div>
                            <div class="gift-meter-details">
                                <div class="gift-meter-title">PROGRESS PENGUMPULAN HATI AUDIENS</div>
                                <div class="gift-count-wrap">
                                    <span class="gift-count-val" id="webGiftCurrentCount">0</span>
                                    <span class="gift-count-target">/ 5.000</span>
                                    <span class="gift-heart-pulse">❤️</span>
                                </div>
                                <div class="gift-progress-track">
                                    <div class="gift-progress-bar" id="webGiftProgressBar" style="width: 0%;"></div>
                                </div>
                                <div class="gift-status-label" id="webGiftStatusLabel">
                                    Menunggu kiriman hati dari para mahasiswa di ruangan...
                                </div>
                                <!-- KONTROL CADANGAN PRESENTER -->
                                <div class="gift-presenter-actions">
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="webBtnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-danger" id="webBtnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- TAHAP 2: KOTAK HADIAH TERBUKA (MENAMPILKAN 2 FOTO MAHASISWA) -->
                    <div class="gift-unlocked-stage" id="webGiftUnlockedStage" style="display: none;">
                        <div class="gift-unlocked-banner">
                            <div class="unlocked-fanfare-icon">🎉</div>
                            <div class="unlocked-fanfare-text">
                                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                    <span class="spotlight-badge badge-green">✨ 5.000 HATI TERCAPAI! HADIAH TERBUKA</span>
                                </div>
                                <h3 class="spotlight-title">Apresiasi &amp; Sorotan Rekan Mahasiswa Terbuka!</h3>
                                <p class="spotlight-subtitle">Dua rekan mahasiswa terpilih yang berpartisipasi live hari ini mendapatkan apresiasi spesial dari tim ZANTOVA.</p>
                            </div>
                        </div>

                        <div class="audience-cards-grid">
                            <!-- FRAME MAHASISWA 1 -->
                            <div class="audience-photo-card" id="webFinalCardSlot1">
                                <div class="audience-photo-frame">
                                    <img id="webFinalPhoto1" src="assets/avatar-student-1.svg" alt="Slot Mahasiswa 1" class="audience-img">
                                    <span class="live-check-badge">✓</span>
                                    <button type="button" class="btn-slot-delete" id="webBtnDeletePhotoSlot1" title="Hapus Foto Slot 1">🗑️ Hapus</button>
                                </div>
                                <div class="audience-photo-info">
                                    <span class="audience-badge-tag tag-purple">PARTISIPAN KREATIF #1</span>
                                    <h4 id="webFinalName1" class="audience-name">Slot Mahasiswa #1</h4>
                                    <span id="webFinalMeta1" class="audience-meta">Standby • Menunggu Foto...</span>
                                </div>
                            </div>

                            <!-- FRAME MAHASISWA 2 -->
                            <div class="audience-photo-card" id="webFinalCardSlot2">
                                <div class="audience-photo-frame">
                                    <img id="webFinalPhoto2" src="assets/avatar-student-2.svg" alt="Slot Mahasiswa 2" class="audience-img">
                                    <span class="live-check-badge">✓</span>
                                    <button type="button" class="btn-slot-delete" id="webBtnDeletePhotoSlot2" title="Hapus Foto Slot 2">🗑️ Hapus</button>
                                </div>
                                <div class="audience-photo-info">
                                    <span class="audience-badge-tag tag-cyan">PARTISIPAN KREATIF #2</span>
                                    <h4 id="webFinalName2" class="audience-name">Slot Mahasiswa #2</h4>
                                    <span id="webFinalMeta2" class="audience-meta">Standby • Menunggu Foto...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- SELURUH CODE QR (4 QR CARDS SHOWCASE - WEB VIEW) -->
                <div class="all-qr-showcase-grid reveal">
                    <!-- QR 1: MISI HATI 5.000 -->
                    <div class="all-qr-card card-qr-hearts">
                        <span class="all-qr-badge">💖 MISI HATI</span>
                        <div class="all-qr-img-box">
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&amp;data=audience-hearts.html" alt="Scan QR Hati" class="gift-dynamic-qr" id="webGiftDeckQrImg">
                            <div class="gift-qr-scanner-line"></div>
                        </div>
                        <h4 class="all-qr-title">Tap 5.000 Hati</h4>
                        <p class="all-qr-subtitle">Scan di HP &amp; tap bersama hingga 5.000 hati</p>
                        <a href="audience-hearts.html" target="_blank" class="all-qr-cta">Buka Manual ↗</a>
                    </div>

                    <!-- QR 2: WEBSITE RESMI -->
                    <a href="https://zantova.my.id/" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-website">
                        <span class="all-qr-badge">🌐 WEBSITE</span>
                        <div class="all-qr-img-box">
                            <img src="assets/qr-website-zantova.png" alt="Website Resmi ZANTOVA zantova.my.id">
                        </div>
                        <h4 class="all-qr-title">zantova.my.id</h4>
                        <p class="all-qr-subtitle">Platform resmi marketplace karya digital kreator</p>
                        <span class="all-qr-cta">Kunjungi Web ↗</span>
                    </a>

                    <!-- QR 3: INSTAGRAM -->
                    <a href="https://www.instagram.com/zantova.officiall?stkn=cm5naGQ1cHc2cGd6" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-instagram">
                        <span class="all-qr-badge">📸 INSTAGRAM</span>
                        <div class="all-qr-img-box">
                            <img src="assets/qr-instagram-zantova.jpg" alt="Instagram ZANTOVA @zantova.officiall">
                        </div>
                        <h4 class="all-qr-title">@zantova.officiall</h4>
                        <p class="all-qr-subtitle">Galeri karya, tips desain, dan pengumuman komunitas</p>
                        <span class="all-qr-cta">Follow IG ↗</span>
                    </a>

                    <!-- QR 4: TIKTOK -->
                    <a href="https://www.tiktok.com/@zantova.id?_r=1&amp;_t=ZS-99cXsbwW97h" target="_blank" rel="noopener noreferrer" class="all-qr-card card-qr-tiktok">
                        <span class="all-qr-badge">🎵 TIKTOK</span>
                        <div class="all-qr-img-box">
                            <img src="assets/qr-tiktok-zantova.jpg" alt="TikTok ZANTOVA @zantova.id">
                        </div>
                        <h4 class="all-qr-title">@zantova.id</h4>
                        <p class="all-qr-subtitle">Video kreatif, tutorial aset, dan konten inspirasi</p>
                        <span class="all-qr-cta">Follow TikTok ↗</span>
                    </a>
                </div>

                <!-- FOOTER KONTROL DOCK WEB VIEW -->
                <div class="slide21-bottom-bar reveal">
                    <span class="slide21-brand-tag">ZANTOVA • CIPTAKAN • BANGUN • BERDAYAKAN</span>
                    <div class="slide21-actions">
                        <button id="footerLaunchPpt" class="button button-primary" style="padding: 6px 14px; font-size: 11px;">
                            Buka Seluruh 22 Slide PPT ▶
                        </button>
                        <button class="button button-secondary" onclick="jumpToSlide(20)" style="padding: 6px 14px; font-size: 11px;">
                            Tampilkan Slide Penutup ▶
                        </button>
                    </div>
                </div>
            </div>
        </section>`;

const theAskRegex = /<section id="the-ask"[\s\S]*?<\/section>/;
if (!theAskRegex.test(html)) {
    console.error('Could not find section #the-ask in index.html');
    process.exit(1);
}
html = html.replace(theAskRegex, newTheAskHTML);
console.log('✓ Replaced section #the-ask in index.html!');

// Write to index.html
fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully saved!');
