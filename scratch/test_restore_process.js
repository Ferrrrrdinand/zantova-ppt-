const fs = require('fs');

let html = fs.readFileSync('scratch/index.html.backup', 'utf8');

// 1. Get tidied topbar from current index.html
const curHtml = fs.readFileSync('index.html', 'utf8');
const curTopbarStart = curHtml.indexOf('<header class="ppt-topbar">');
const curTopbarEnd = curHtml.indexOf('</header>', curTopbarStart);
const tidiedTopbar = curHtml.substring(curTopbarStart, curTopbarEnd + 9);

// Replace topbar in backup
const bTopbarStart = html.indexOf('<header class="ppt-topbar">');
const bTopbarEnd = html.indexOf('</header>', bTopbarStart);
html = html.substring(0, bTopbarStart) + tidiedTopbar + html.substring(bTopbarEnd + 9);

// 2. Ensure bottombar counter is 21
html = html.replace(/<span id="totalSlideNum">\d+<\/span>/, '<span id="totalSlideNum">21</span>');

// 3. In floating FX dock, add fxBtnRemote if not present, and update Pena to (P)
html = html.replace(
  '<button type="button" class="fx-tool-btn" id="fxBtnDraw" title="Pena Layar &amp; Coretan (D)">\n                    <span class="fx-tool-icon">✏️</span>\n                    <span class="fx-tool-name">Pena (D)</span>\n                </button>',
  '<button type="button" class="fx-tool-btn" id="fxBtnDraw" title="Pena Layar &amp; Coretan (P)">\n                    <span class="fx-tool-icon">✏️</span>\n                    <span class="fx-tool-name">Pena (P)</span>\n                </button>'
);

if (!html.includes('id="fxBtnRemote"')) {
  const transTarget = '<button type="button" class="fx-tool-btn" id="fxBtnTransition" title="Ganti Mode Transisi 3D Slide (T)">\n                    <span class="fx-tool-icon">🔄</span>\n                    <span class="fx-tool-name" id="fxTransitionLabel">Transisi 3D</span>\n                </button>';
  const remoteBtn = `\n                <button type="button" class="fx-tool-btn fx-btn-remote" id="fxBtnRemote" title="Kendali Nirkabel dari HP / Tablet">\n                    <span class="fx-tool-icon">📱</span>\n                    <span class="fx-tool-name">Remote HP</span>\n                </button>`;
  html = html.replace(transTarget, transTarget + remoteBtn);
}

// 4. In help modal, ensure O is Otomatis, P is Pena, G is Grid
html = html.replace(
  '<span class="overview-hint">Pilih salah satu kartu slide untuk langsung melompat • Tekan \'O\' atau \'Esc\' untuk menutup</span>',
  '<span class="overview-hint">Pilih salah satu kartu slide untuk langsung melompat • Tekan \'G\' atau \'Esc\' untuk menutup</span>'
);

const oldShortcuts = `<div class="shortcuts-grid">
                <div class="shortcut-row"><kbd>→</kbd> / <kbd>Spasi</kbd> <span>Slide Berikutnya</span></div>
                <div class="shortcut-row"><kbd>←</kbd> / <kbd>PageUp</kbd> <span>Slide Sebelumnya</span></div>
                <div class="shortcut-row"><kbd>L</kbd> <span>Pointer Laser Virtual (Merah Neon)</span></div>
                <div class="shortcut-row"><kbd>S</kbd> <span>Spotlight Fokus Sinematik (Sorot Pembicara)</span></div>
                <div class="shortcut-row"><kbd>D</kbd> <span>Pena Layar (Coretan &amp; Highlight Bebas)</span></div>
                <div class="shortcut-row"><kbd>C</kbd> <span>Hapus Bersih Semua Coretan Layar</span></div>
                <div class="shortcut-row"><kbd>Z</kbd> <span>Kaca Pembesar (Zoom Loupe 2.5x)</span></div>
                <div class="shortcut-row"><kbd>H</kbd> <span>Selebrasi Partikel Hype (Confetti Momen Hebat)</span></div>
                <div class="shortcut-row"><kbd>B</kbd> <span>Blackout Layar (Fokuskan Audiens ke Pembicara)</span></div>
                <div class="shortcut-row"><kbd>W</kbd> <span>Whiteout Layar (Layar Putih Bersih)</span></div>
                <div class="shortcut-row"><kbd>T</kbd> <span>Ganti Efek Transisi 3D Slide (Cube/Zoom/Slide)</span></div>
                <div class="shortcut-row"><kbd>O</kbd> <span>Buka / Tutup Kisi Semua Slide</span></div>
                <div class="shortcut-row"><kbd>P</kbd> <span>Mulai / Hentikan Slideshow Otomatis</span></div>
                <div class="shortcut-row"><kbd>Esc</kbd> <span>Layar Penuh (Toggle Fullscreen) / Tutup Modal</span></div>
                <div class="shortcut-row"><kbd>?</kbd> <span>Tampilkan Panduan Pintasan Ini</span></div>
            </div>`;

const newShortcuts = `<div class="shortcuts-grid">
                <div class="shortcut-row"><kbd>→</kbd> / <kbd>Spasi</kbd> <span>Slide Berikutnya</span></div>
                <div class="shortcut-row"><kbd>←</kbd> / <kbd>PageUp</kbd> <span>Slide Sebelumnya</span></div>
                <div class="shortcut-row"><kbd>L</kbd> <span>Pointer Laser Virtual (Merah Neon)</span></div>
                <div class="shortcut-row"><kbd>S</kbd> <span>Spotlight Fokus Sinematik (Sorot Pembicara)</span></div>
                <div class="shortcut-row"><kbd>P</kbd> <span>Pena Layar (Coretan &amp; Highlight Bebas)</span></div>
                <div class="shortcut-row"><kbd>C</kbd> <span>Hapus Bersih Semua Coretan Layar</span></div>
                <div class="shortcut-row"><kbd>Z</kbd> <span>Kaca Pembesar (Zoom Loupe 2.5x)</span></div>
                <div class="shortcut-row"><kbd>H</kbd> <span>Selebrasi Partikel Hype (Confetti Momen Hebat)</span></div>
                <div class="shortcut-row"><kbd>B</kbd> <span>Blackout Layar (Fokuskan Audiens ke Pembicara)</span></div>
                <div class="shortcut-row"><kbd>W</kbd> <span>Whiteout Layar (Layar Putih Bersih)</span></div>
                <div class="shortcut-row"><kbd>T</kbd> <span>Ganti Efek Transisi 3D Slide (Cube/Zoom/Slide)</span></div>
                <div class="shortcut-row"><kbd>O</kbd> <span>Mulai / Hentikan Slideshow Otomatis</span></div>
                <div class="shortcut-row"><kbd>G</kbd> <span>Buka / Tutup Kisi Semua Slide (Grid)</span></div>
                <div class="shortcut-row"><kbd>Esc</kbd> <span>Layar Penuh (Toggle Fullscreen) / Tutup Modal</span></div>
                <div class="shortcut-row"><kbd>?</kbd> <span>Tampilkan Panduan Pintasan Ini</span></div>
            </div>`;

html = html.replace(oldShortcuts, newShortcuts);

// 5. Add presenterRemoteModal if not present
if (!html.includes('id="presenterRemoteModal"')) {
  const remoteModal = `\n\n    <!-- ================= MODAL PRESENTER REMOTE QR (HP & TABLET) ================= -->
    <div id="presenterRemoteModal" class="overview-modal" style="display: none;">
        <div class="overview-backdrop" id="closeRemoteBackdrop"></div>
        <div class="overview-content" style="max-width: 440px; text-align: center; border: 1px solid rgba(34, 211, 238, 0.4); box-shadow: 0 0 35px rgba(34, 211, 238, 0.2);">
            <div class="overview-header" style="justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 12px;">
                <div style="text-align: left;">
                    <h3 style="font-size: 15px; color: #FFF; display: flex; align-items: center; gap: 8px;">
                        <span>📱</span> Remote Presenter Nirkabel (HP &amp; Tablet)
                    </h3>
                    <span class="overview-hint" style="font-size: 11px; color: #94A3B8;">Kendalikan slide &amp; efek laptop bebas dari mana saja</span>
                </div>
                <button id="closeRemoteModalBtn" class="overview-close" style="font-size: 16px;">✕</button>
            </div>
            
            <div style="padding: 20px 10px 10px; display: flex; flex-direction: column; align-items: center; gap: 14px;">
                <div style="background: #FFFFFF; padding: 12px; border-radius: 16px; box-shadow: 0 0 25px rgba(34, 211, 238, 0.35); border: 2px solid #22D3EE;">
                    <img id="presenterRemoteQrImg" src="" alt="QR Presenter Remote" style="width: 210px; height: 210px; display: block; object-fit: contain;">
                </div>
                
                <p style="font-size: 12px; color: #E2E8F0; line-height: 1.5; margin: 0; max-width: 320px;">
                    Scan QR di atas dengan <strong>Kamera Smartphone / Tablet</strong> Anda. Anda bisa mengontrol slide dan efek FX sambil berjalan di panggung!
                </p>

                <div style="display: flex; gap: 8px; width: 100%; max-width: 320px; margin-top: 4px;">
                    <button type="button" id="btnCopyRemoteLink" class="button button-secondary" style="flex: 1; font-size: 12px; padding: 8px 12px; border-radius: 10px;">
                        📋 Salin Link
                    </button>
                    <a id="presenterRemoteDirectLink" href="presenter-remote.html" target="_blank" class="button button-primary" style="flex: 1; text-align: center; font-size: 12px; text-decoration: none; padding: 8px 12px; border-radius: 10px;">
                        Buka Tab Baru ↗
                    </a>
                </div>
            </div>
        </div>
    </div>`;

  const helpModalEnd = html.indexOf('</div>\n    </div>\n\n\n    <!-- ================= MODAL MASUK ADMINISTRATOR');
  if (helpModalEnd !== -1) {
    html = html.substring(0, helpModalEnd + 15) + remoteModal + html.substring(helpModalEnd + 15);
  } else {
    // fallback insert before presenterAuthModal
    const authStart = html.indexOf('<div id="presenterAuthModal"');
    html = html.substring(0, authStart) + remoteModal + '\n\n    ' + html.substring(authStart);
  }
}

fs.writeFileSync('scratch/restored_index.html', html, 'utf8');
console.log('Restored file written to scratch/restored_index.html, length:', html.length);

// Integrity checks
const slides = html.match(/<section class="presentation-slide/g) || [];
console.log('Presentation slides count:', slides.length);

const openDivs = (html.match(/<div[\s>]/g) || []).length;
const closeDivs = (html.match(/<\/div>/g) || []).length;
console.log('Divs:', openDivs, 'vs', closeDivs, 'diff:', openDivs - closeDivs);

const openSec = (html.match(/<section[\s>]/g) || []).length;
const closeSec = (html.match(/<\/section>/g) || []).length;
console.log('Sections:', openSec, 'vs', closeSec, 'diff:', openSec - closeSec);

// Check Slide 03 photo upload elements
console.log('Slide 03 photo upload check:');
console.log('laptopFileInput:', html.includes('id="laptopFileInput"'));
console.log('btnWebcamLaptop:', html.includes('id="btnWebcamLaptop"'));
console.log('audienceQrImage:', html.includes('id="audienceQrImage"'));
console.log('btnDemoSimulate:', html.includes('id="btnDemoSimulate"'));
console.log('btnDeletePhotosSlide03:', html.includes('id="btnDeletePhotosSlide03"'));

// Check Slide 20 photo display elements
console.log('Slide 20 photo display check:');
console.log('finalPhoto1:', html.includes('id="finalPhoto1"'));
console.log('finalPhoto2:', html.includes('id="finalPhoto2"'));
console.log('finalAudienceSpotlight:', html.includes('id="finalAudienceSpotlight"'));

// Check Topbar & Remote elements
console.log('Topbar & Remote check:');
console.log('pptSyncPill:', html.includes('id="pptSyncPill"'));
console.log('pptSystemRuntime:', html.includes('id="pptSystemRuntime"'));
console.log('btnOpenRemoteTop:', html.includes('id="btnOpenRemoteTop"'));
console.log('presenterRemoteModal:', html.includes('id="presenterRemoteModal"'));
console.log('fxBtnRemote:', html.includes('id="fxBtnRemote"'));
