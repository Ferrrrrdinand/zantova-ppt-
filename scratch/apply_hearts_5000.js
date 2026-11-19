const fs = require('fs');

console.log('=== EXECUTING HEARTS TARGET 5000 & VISIBILITY UPGRADE ===\n');

// 1. UPDATE style.css
let css = fs.readFileSync('style.css', 'utf8');

const oldCssTarget = `.gift-locked-stage {
    display: flex;
    flex-direction: column;
    gap: 16px;
    animation: fadeIn 0.4s ease-out;
}

.gift-locked-header {
    text-align: left;
}

.gift-interactive-grid {
    display: grid;
    grid-template-columns: 1fr 220px;
    gap: 18px;
    align-items: stretch;
}

.gift-box-card {
    background: linear-gradient(145deg, rgba(22, 18, 42, 0.85) 0%, rgba(14, 20, 36, 0.9) 100%);
    border: 1px solid rgba(236, 72, 153, 0.35);
    border-radius: 18px;
    padding: 18px 20px;
    display: flex;
    align-items: center;
    gap: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), 0 0 25px rgba(236, 72, 153, 0.18);
    position: relative;
    overflow: hidden;
}

.gift-box-visual {
    position: relative;
    width: 90px;
    height: 90px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.gift-box-glow {
    position: absolute;
    inset: -10px;
    background: radial-gradient(circle, rgba(236, 72, 153, 0.45) 0%, rgba(139, 92, 246, 0.3) 50%, transparent 75%);
    border-radius: 50%;
    animation: giftGlowPulse 2s infinite alternate;
}

@keyframes giftGlowPulse {
    0% { transform: scale(0.9); opacity: 0.6; }
    100% { transform: scale(1.15); opacity: 1; }
}

.gift-emoji-wrap {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
}

.gift-emoji {
    font-size: 56px;
    display: inline-block;
    animation: giftBounce 2s infinite ease-in-out;
    filter: drop-shadow(0 0 15px rgba(236, 72, 153, 0.5));
}

@keyframes giftBounce {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-8px) rotate(3deg); }
}

.gift-lock-badge {
    position: absolute;
    bottom: -4px;
    right: -6px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #0F172A;
    border: 2px solid #F59E0B;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    box-shadow: 0 0 10px rgba(245, 158, 11, 0.5);
    z-index: 3;
}

.gift-meter-details {
    flex: 1;
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.gift-meter-title {
    font-family: var(--font-heading);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #F472B6;
}

.gift-count-wrap {
    display: flex;
    align-items: baseline;
    gap: 4px;
}

.gift-count-val {
    font-family: 'Sora', sans-serif;
    font-size: 32px;
    font-weight: 800;
    color: #FFF;
    line-height: 1;
    text-shadow: 0 0 20px rgba(236, 72, 153, 0.7);
}

.gift-count-target {
    font-family: 'Space Grotesk', monospace;
    font-size: 15px;
    font-weight: 700;
    color: #94A3B8;
}

.gift-heart-pulse {
    font-size: 22px;
    margin-left: 6px;
    animation: pulseHeart 1.2s infinite ease-in-out;
}

.gift-progress-track {
    width: 100%;
    height: 10px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.12);
    position: relative;
    margin: 4px 0;
}

.gift-progress-bar {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, #8B5CF6 0%, #EC4899 60%, #F59E0B 100%);
    border-radius: 999px;
    box-shadow: 0 0 14px rgba(236, 72, 153, 0.8);
    transition: width 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.gift-status-label {
    font-size: 11px;
    color: #CBD5E1;
    margin-top: 2px;
}

.gift-presenter-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
}

.gift-ctrl-btn {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: #CBD5E1;
    font-family: var(--font-heading);
    font-size: 10.5px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.gift-ctrl-btn:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #FFF;
}

.gift-btn-unlock {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(236, 72, 153, 0.25));
    border-color: #F59E0B;
    color: #FCD34D;
}

.gift-btn-unlock:hover {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.4), rgba(236, 72, 153, 0.4));
    color: #FFF;
    box-shadow: 0 0 15px rgba(245, 158, 11, 0.4);
}

/* QR Panel on the right */
.gift-qr-card {
    background: rgba(18, 26, 46, 0.75);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 18px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
}

.gift-qr-inner {
    position: relative;
    width: 110px;
    height: 110px;
    border-radius: 12px;
    overflow: hidden;
    background: #FFF;
    padding: 6px;
    box-shadow: 0 0 15px rgba(139, 92, 246, 0.3);
}`;

const newCssReplacement = `.gift-locked-stage {
    display: flex;
    flex-direction: column;
    gap: 16px;
    animation: fadeIn 0.4s ease-out;
}

.gift-locked-header {
    text-align: left;
}

.gift-interactive-grid {
    display: grid;
    grid-template-columns: 1fr 240px;
    gap: 20px;
    align-items: stretch;
}

.gift-box-card {
    background: linear-gradient(135deg, rgba(38, 18, 64, 0.95) 0%, rgba(14, 20, 48, 0.95) 100%);
    border: 2px solid rgba(236, 72, 153, 0.65);
    border-radius: 22px;
    padding: clamp(18px, 2vw, 24px);
    display: flex;
    align-items: center;
    gap: clamp(16px, 2vw, 26px);
    box-shadow: 0 16px 45px rgba(0, 0, 0, 0.6), 
                0 0 35px rgba(236, 72, 153, 0.35), 
                inset 0 0 30px rgba(236, 72, 153, 0.12);
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
}

.gift-box-card:hover {
    border-color: #F472B6;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), 
                0 0 45px rgba(236, 72, 153, 0.5), 
                inset 0 0 35px rgba(236, 72, 153, 0.18);
}

.gift-box-visual {
    position: relative;
    width: 100px;
    height: 100px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.gift-box-glow {
    position: absolute;
    inset: -14px;
    background: radial-gradient(circle, rgba(236, 72, 153, 0.65) 0%, rgba(139, 92, 246, 0.4) 50%, transparent 75%);
    border-radius: 50%;
    animation: giftGlowPulse 2s infinite alternate;
}

@keyframes giftGlowPulse {
    0% { transform: scale(0.92); opacity: 0.7; }
    100% { transform: scale(1.2); opacity: 1; }
}

.gift-emoji-wrap {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
}

.gift-emoji {
    font-size: 64px;
    display: inline-block;
    animation: giftBounce 2s infinite ease-in-out;
    filter: drop-shadow(0 0 20px rgba(236, 72, 153, 0.85));
}

@keyframes giftBounce {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-8px) rotate(3deg); }
}

.gift-lock-badge {
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #0F172A;
    border: 2px solid #F59E0B;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    box-shadow: 0 0 14px rgba(245, 158, 11, 0.7);
    z-index: 3;
}

.gift-meter-details {
    flex: 1;
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.gift-meter-title {
    font-family: var(--font-heading);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #F472B6;
    text-transform: uppercase;
}

.gift-count-wrap {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin: 3px 0;
}

.gift-count-val {
    font-family: 'Sora', sans-serif;
    font-size: clamp(34px, 3.2vw, 46px);
    font-weight: 900;
    color: #FFF;
    line-height: 1;
    text-shadow: 0 0 25px rgba(236, 72, 153, 0.95), 0 0 50px rgba(236, 72, 153, 0.55);
    letter-spacing: -0.5px;
}

.gift-count-target {
    font-family: 'Space Grotesk', monospace;
    font-size: clamp(16px, 1.6vw, 22px);
    font-weight: 800;
    color: #F472B6;
    opacity: 0.95;
}

.gift-heart-pulse {
    font-size: 26px;
    margin-left: 6px;
    animation: pulseHeart 1.2s infinite ease-in-out;
    filter: drop-shadow(0 0 12px rgba(244, 63, 94, 0.85));
}

.gift-progress-track {
    width: 100%;
    height: 16px;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 999px;
    overflow: hidden;
    border: 1.5px solid rgba(244, 114, 182, 0.45);
    position: relative;
    margin: 6px 0;
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.6);
}

.gift-progress-bar {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, #8B5CF6 0%, #EC4899 45%, #F43F5E 75%, #00F0FF 100%);
    border-radius: 999px;
    box-shadow: 0 0 20px rgba(236, 72, 153, 0.95), 0 0 35px rgba(0, 240, 255, 0.6);
    transition: width 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.gift-status-label {
    font-size: 12px;
    font-weight: 500;
    color: #E2E8F0;
    margin-top: 3px;
}

.gift-presenter-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
    flex-wrap: wrap;
}

.gift-ctrl-btn {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #FFF;
    font-family: var(--font-heading);
    font-size: 11px;
    font-weight: 700;
    padding: 6px 14px;
    border-radius: 9px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.gift-ctrl-btn:hover {
    background: rgba(236, 72, 153, 0.25);
    border-color: #EC4899;
    box-shadow: 0 0 12px rgba(236, 72, 153, 0.5);
    transform: translateY(-1px);
}

.gift-btn-unlock {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.35), rgba(236, 72, 153, 0.35));
    border-color: #F59E0B;
    color: #FDE68A;
}

.gift-btn-unlock:hover {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.5), rgba(236, 72, 153, 0.5));
    color: #FFF;
    box-shadow: 0 0 18px rgba(245, 158, 11, 0.6);
}

/* QR Panel on the right */
.gift-qr-card {
    background: linear-gradient(145deg, rgba(20, 28, 54, 0.85) 0%, rgba(15, 23, 42, 0.95) 100%);
    border: 2px solid rgba(0, 240, 255, 0.45);
    border-radius: 22px;
    padding: 16px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
    box-shadow: 0 14px 35px rgba(0, 0, 0, 0.5), 0 0 25px rgba(0, 240, 255, 0.2);
    transition: all 0.3s ease;
}

.gift-qr-card:hover {
    border-color: #00F0FF;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.6), 0 0 35px rgba(0, 240, 255, 0.35);
}

.gift-qr-inner {
    position: relative;
    width: 120px;
    height: 120px;
    border-radius: 14px;
    overflow: hidden;
    background: #FFF;
    padding: 7px;
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.4);
}`;

if (css.includes(oldCssTarget)) {
    css = css.replace(oldCssTarget, newCssReplacement);
    fs.writeFileSync('style.css', css, 'utf8');
    console.log('✓ style.css successfully upgraded with bright & visible gift styles!');
} else {
    console.error('Could not find oldCssTarget in style.css');
    process.exit(1);
}

// 2. UPDATE script.js
let js = fs.readFileSync('script.js', 'utf8');

// Replace GIFT_TARGET_HEARTS = 1000 with 5000
js = js.replace(/const GIFT_TARGET_HEARTS = 1000;/g, 'const GIFT_TARGET_HEARTS = 5000;');

// Update comments and strings in script.js
js = js.replace(/MYSTERY GIFT BOX & 1\.000 HEARTS/g, 'MYSTERY GIFT BOX & 5.000 HEARTS');
js = js.replace(/DENGAN 1\.000 HATI SLIDE 20/g, 'DENGAN 5.000 HATI SLIDE 20');
js = js.replace(/✅ Syarat 1\.000 Hati Terpenuhi — Forum Tanya Jawab Terbuka/g, '✅ Syarat 5.000 Hati Terpenuhi — Forum Tanya Jawab Terbuka');
js = js.replace(/🎉 1\.000 Hati Telah Terpenuhi! Menunggu Pertanyaan Masuk\.\.\./g, '🎉 5.000 Hati Telah Terpenuhi! Menunggu Pertanyaan Masuk...');
js = js.replace(/Misi 1\.000 hati dari slide sebelumnya telah tercapai! Rekan mahasiswa tidak perlu tap hati lagi/g, 'Misi 5.000 hati dari slide sebelumnya telah tercapai! Rekan mahasiswa tidak perlu tap hati lagi');
js = js.replace(/Progress: \${formatted} \/ 1\.000 Hati/g, 'Progress: ${formatted} / 5.000 Hati');
js = js.replace(/Menunggu 1\.000 Hati Terkumpul \(\${formatted} \/ 1\.000 ❤️\)\.\.\./g, 'Menunggu 5.000 Hati Terkumpul (${formatted} / 5.000 ❤️)...');
js = js.replace(/Target 1\.000 hati sedang berjalan di Slide 21 \(terkumpul <strong>\${formatted}<\/strong> \/ 1\.000 ❤️\)\. Begitu slide sebelumnya mencapai 1\.000/g, 'Target 5.000 hati sedang berjalan di Slide 21 (terkumpul <strong>${formatted}</strong> / 5.000 ❤️). Begitu slide sebelumnya mencapai 5.000');
js = js.replace(/showToast\("🎉 1\.000 HATI TERPENUHI! KOTAK HADIAH TERBUKA!"\);/g, 'showToast("🎉 5.000 HATI TERPENUHI! KOTAK HADIAH TERBUKA!");');
js = js.replace(/misi 1\.000 hati telah tercapai/g, 'misi 5.000 hati telah tercapai');
js = js.replace(/🎉 1\.000 Hati Berhasil Terkumpul! Kotak Hadiah Terbuka!/g, '🎉 5.000 Hati Berhasil Terkumpul! Kotak Hadiah Terbuka!');
js = js.replace(/Terkumpul \${formatted} dari 1\.000 hati! Terus tap untuk membuka kotak hadiah!/g, 'Terkumpul ${formatted} dari 5.000 hati! Terus tap untuk membuka kotak hadiah!');
js = js.replace(/showToast\("🔄 Seluruh 1\.000 Hati & Foto Mahasiswa Direset! Sinyal reset dikirim ke seluruh HP mahasiswa\."\);/g, 'showToast("🔄 Seluruh 5.000 Hati & Foto Mahasiswa Direset! Sinyal reset dikirim ke seluruh HP mahasiswa.");');

// Add listeners for new buttons (+500, +1000) while keeping fallback
const btnOldSection = `        const btnAdd50 = document.getElementById("btnGiftAdd50Hearts");
        if (btnAdd50) btnAdd50.addEventListener("click", () => receiveGiftHeartTap(50));

        const webBtnAdd50 = document.getElementById("webBtnGiftAdd50Hearts");
        if (webBtnAdd50) webBtnAdd50.addEventListener("click", () => receiveGiftHeartTap(50));

        const btnAdd100 = document.getElementById("btnGiftAdd100Hearts");
        if (btnAdd100) btnAdd100.addEventListener("click", () => receiveGiftHeartTap(100));

        const webBtnAdd100 = document.getElementById("webBtnGiftAdd100Hearts");
        if (webBtnAdd100) webBtnAdd100.addEventListener("click", () => receiveGiftHeartTap(100));`;

const btnNewSection = `        const btnAdd50 = document.getElementById("btnGiftAdd50Hearts");
        if (btnAdd50) btnAdd50.addEventListener("click", () => receiveGiftHeartTap(50));

        const webBtnAdd50 = document.getElementById("webBtnGiftAdd50Hearts");
        if (webBtnAdd50) webBtnAdd50.addEventListener("click", () => receiveGiftHeartTap(50));

        const btnAdd100 = document.getElementById("btnGiftAdd100Hearts");
        if (btnAdd100) btnAdd100.addEventListener("click", () => receiveGiftHeartTap(100));

        const webBtnAdd100 = document.getElementById("webBtnGiftAdd100Hearts");
        if (webBtnAdd100) webBtnAdd100.addEventListener("click", () => receiveGiftHeartTap(100));

        const btnAdd500 = document.getElementById("btnGiftAdd500Hearts");
        if (btnAdd500) btnAdd500.addEventListener("click", () => receiveGiftHeartTap(500));

        const webBtnAdd500 = document.getElementById("webBtnGiftAdd500Hearts");
        if (webBtnAdd500) webBtnAdd500.addEventListener("click", () => receiveGiftHeartTap(500));

        const btnAdd1000 = document.getElementById("btnGiftAdd1000Hearts");
        if (btnAdd1000) btnAdd1000.addEventListener("click", () => receiveGiftHeartTap(1000));

        const webBtnAdd1000 = document.getElementById("webBtnGiftAdd1000Hearts");
        if (webBtnAdd1000) webBtnAdd1000.addEventListener("click", () => receiveGiftHeartTap(1000));`;

if (js.includes(btnOldSection)) {
    js = js.replace(btnOldSection, btnNewSection);
    console.log('✓ script.js button listeners updated!');
} else {
    console.warn('⚠️ Warning: btnOldSection not found in script.js');
}

fs.writeFileSync('script.js', js, 'utf8');
console.log('✓ script.js successfully saved!');

// 3. UPDATE index.html
let html = fs.readFileSync('index.html', 'utf8');

// Update Slide 21 and Web Kemitraan
html = html.replace(/<!-- TAHAP 1: KOTAK HADIAH TERKUNCI \(0 \/ 1\.000 HATI\) -->/g, '<!-- TAHAP 1: KOTAK HADIAH TERKUNCI (0 / 5.000 HATI) -->');
html = html.replace(/mengumpulkan <strong>1\.000 Hati<\/strong>\. Kotak hadiah akan otomatis terbuka!/g, 'mengumpulkan <strong>5.000 Hati</strong>. Kotak hadiah akan otomatis terbuka!');
html = html.replace(/<span class="gift-count-target">\/ 1\.000<\/span>/g, '<span class="gift-count-target">/ 5.000</span>');
html = html.replace(/Scan di HP &amp; tap 1\.000 hati untuk membuka kotak hadiah/g, 'Scan di HP &amp; tap bersama hingga 5.000 hati untuk membuka hadiah!');
html = html.replace(/✨ 1\.000 HATI TERCAPAI! HADIAH TERBUKA/g, '✨ 5.000 HATI TERCAPAI! HADIAH TERBUKA');

// Update buttons in Slide 21
const oldSlideBtns = `<button type="button" class="gift-ctrl-btn" id="btnGiftAdd50Hearts" title="Tambah 50 Hati">+50 Hati</button>
                                            <button type="button" class="gift-ctrl-btn" id="btnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                            <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="btnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                            <button type="button" class="gift-ctrl-btn gift-btn-danger" id="btnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>`;

const newSlideBtns = `<button type="button" class="gift-ctrl-btn" id="btnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                            <button type="button" class="gift-ctrl-btn" id="btnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                            <button type="button" class="gift-ctrl-btn" id="btnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                            <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="btnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                            <button type="button" class="gift-ctrl-btn gift-btn-danger" id="btnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>`;

if (html.includes(oldSlideBtns)) {
    html = html.replace(oldSlideBtns, newSlideBtns);
    console.log('✓ Slide 21 presenter buttons updated to +100, +500, +1000!');
}

// Update buttons in Web View #kemitraan
const oldWebBtns = `<button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd50Hearts" title="Tambah 50 Hati">+50 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="webBtnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-danger" id="webBtnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>`;

const newWebBtns = `<button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="webBtnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-danger" id="webBtnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>`;

if (html.includes(oldWebBtns)) {
    html = html.replace(oldWebBtns, newWebBtns);
    console.log('✓ Web #kemitraan presenter buttons updated to +100, +500, +1000!');
}

// Update Slide 22 QA references to 5.000
html = html.replace(/misi 1\.000 hati ❤️\./g, 'misi 5.000 hati ❤️.');
html = html.replace(/❤️ Syarat: 1\.000 Hati Terkumpul/g, '❤️ Syarat: 5.000 Hati Terkumpul');

fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully saved!');

// 4. UPDATE audience-hearts.html
let ahHtml = fs.readFileSync('audience-hearts.html', 'utf8');

ahHtml = ahHtml.replace(/Misi 1\.000 Hati/g, 'Misi 5.000 Hati');
ahHtml = ahHtml.replace(/MISI 1\.000 HATI/g, 'MISI 5.000 HATI');
ahHtml = ahHtml.replace(/Target: 1\.000 Hati/g, 'Target: 5.000 Hati');
ahHtml = ahHtml.replace(/1\.000 Hati ❤️/g, '5.000 Hati ❤️');
ahHtml = ahHtml.replace(/<span class="heart-count-target">\/ 1\.000<\/span>/g, '<span class="heart-count-target">/ 5.000</span>');
ahHtml = ahHtml.replace(/1\.000 Hati Berhasil Terkumpul!/g, '5.000 Hati Berhasil Terkumpul!');
ahHtml = ahHtml.replace(/const TARGET_HEARTS = 1000;/g, 'const TARGET_HEARTS = 5000;');

// Update milestone steps in audience-hearts.html
const oldMilestones = `<div class="milestone-track">
                    <span class="milestone-step">250</span>
                    <span class="milestone-step">500</span>
                    <span class="milestone-step">750</span>
                    <span class="milestone-step highlight">1.000 🎁</span>
                </div>`;

const newMilestones = `<div class="milestone-track">
                    <span class="milestone-step">1.000</span>
                    <span class="milestone-step">2.500</span>
                    <span class="milestone-step">4.000</span>
                    <span class="milestone-step highlight">5.000 🎁</span>
                </div>`;

if (ahHtml.includes(oldMilestones)) {
    ahHtml = ahHtml.replace(oldMilestones, newMilestones);
    console.log('✓ audience-hearts.html milestones updated (1.000, 2.500, 4.000, 5.000)!');
}

// Update tap buttons in audience-hearts.html: +1, +25, +100
const oldTapBtns = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                        <button type="button" id="btnBoost10" class="btn-boost-tap">
                            <span>⚡ Tap Cepat (+10)</span>
                        </button>
                        <button type="button" id="btnBoost50" class="btn-boost-tap btn-turbo">
                            <span>🚀 Turbo Tap (+50)</span>
                        </button>
                    </div>`;

const newTapBtns = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                        <button type="button" id="btnBoost10" class="btn-boost-tap">
                            <span>⚡ Tap Cepat (+25)</span>
                        </button>
                        <button type="button" id="btnBoost50" class="btn-boost-tap btn-turbo">
                            <span>🚀 Turbo Tap (+100)</span>
                        </button>
                    </div>`;

if (ahHtml.includes(oldTapBtns)) {
    ahHtml = ahHtml.replace(oldTapBtns, newTapBtns);
    console.log('✓ audience-hearts.html tap buttons updated to +25 & +100!');
}

// Update JS listeners for +25 and +100
ahHtml = ahHtml.replace(/addHearts\(10\);/g, 'addHearts(25);');
ahHtml = ahHtml.replace(/addHearts\(50\);/g, 'addHearts(100);');

fs.writeFileSync('audience-hearts.html', ahHtml, 'utf8');
console.log('✓ audience-hearts.html successfully saved!');

// 5. UPDATE audience-cam.html
let acHtml = fs.readFileSync('audience-cam.html', 'utf8');
acHtml = acHtml.replace(/💖 Misi 1\.000 Hati/g, '💖 Misi 5.000 Hati');
acHtml = acHtml.replace(/Lanjut ke Misi 1\.000 Hati &amp; Tanya Jawab/g, 'Lanjut ke Misi 5.000 Hati &amp; Tanya Jawab');
fs.writeFileSync('audience-cam.html', acHtml, 'utf8');
console.log('✓ audience-cam.html successfully saved!');

console.log('\n🎉 ALL UPDATES APPLIED CLEANLY!');
