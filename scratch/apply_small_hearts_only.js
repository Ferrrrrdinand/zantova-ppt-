const fs = require('fs');

console.log('=== APPLYING +1, +5, +10 HEARTS BUTTONS ONLY ===\n');

// 1. UPDATE index.html
let html = fs.readFileSync('index.html', 'utf8');

const oldSlide21Btns = `<div class="gift-presenter-actions">
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="btnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-danger" id="btnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                    </div>`;

const newSlide21Btns = `<div class="gift-presenter-actions">
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd1Heart" title="Tambah 1 Hati">+1 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd5Hearts" title="Tambah 5 Hati">+5 Hati</button>
                                        <button type="button" class="gift-ctrl-btn" id="btnGiftAdd10Hearts" title="Tambah 10 Hati">+10 Hati</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="btnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                        <button type="button" class="gift-ctrl-btn gift-btn-danger" id="btnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                    </div>`;

if (!html.includes(oldSlide21Btns)) {
    console.error('Could not find oldSlide21Btns in index.html');
    process.exit(1);
}
html = html.replace(oldSlide21Btns, newSlide21Btns);
console.log('✓ Slide 21 buttons updated to +1, +5, +10 Hati!');

const oldWebBtns = `<div class="gift-presenter-actions">
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd100Hearts" title="Tambah 100 Hati">+100 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd500Hearts" title="Tambah 500 Hati">+500 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd1000Hearts" title="Tambah 1.000 Hati">+1.000 Hati</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="webBtnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-danger" id="webBtnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                </div>`;

const newWebBtns = `<div class="gift-presenter-actions">
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd1Heart" title="Tambah 1 Hati">+1 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd5Hearts" title="Tambah 5 Hati">+5 Hati</button>
                                    <button type="button" class="gift-ctrl-btn" id="webBtnGiftAdd10Hearts" title="Tambah 10 Hati">+10 Hati</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-unlock" id="webBtnGiftInstantUnlock" title="Buka Hadiah Sekarang">⚡ Buka Hadiah</button>
                                    <button type="button" class="gift-ctrl-btn gift-btn-danger" id="webBtnGiftMasterReset" title="Reset Seluruh Hati ke 0 (Perlu PIN)">🗑️ Reset (PIN)</button>
                                </div>`;

if (!html.includes(oldWebBtns)) {
    console.error('Could not find oldWebBtns in index.html');
    process.exit(1);
}
html = html.replace(oldWebBtns, newWebBtns);
console.log('✓ Web view #the-ask buttons updated to +1, +5, +10 Hati!');

fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ index.html successfully saved!');

// 2. UPDATE script.js
let js = fs.readFileSync('script.js', 'utf8');

const oldJsBtns = `        const btnAdd50 = document.getElementById("btnGiftAdd50Hearts");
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

const newJsBtns = `        // Tombol Tambah Hati Presenter: +1, +5, +10 Hati (Sesuai Permintaan User)
        const btnAdd1 = document.getElementById("btnGiftAdd1Heart");
        if (btnAdd1) btnAdd1.addEventListener("click", () => receiveGiftHeartTap(1));

        const webBtnAdd1 = document.getElementById("webBtnGiftAdd1Heart");
        if (webBtnAdd1) webBtnAdd1.addEventListener("click", () => receiveGiftHeartTap(1));

        const btnAdd5 = document.getElementById("btnGiftAdd5Hearts");
        if (btnAdd5) btnAdd5.addEventListener("click", () => receiveGiftHeartTap(5));

        const webBtnAdd5 = document.getElementById("webBtnGiftAdd5Hearts");
        if (webBtnAdd5) webBtnAdd5.addEventListener("click", () => receiveGiftHeartTap(5));

        const btnAdd10 = document.getElementById("btnGiftAdd10Hearts");
        if (btnAdd10) btnAdd10.addEventListener("click", () => receiveGiftHeartTap(10));

        const webBtnAdd10 = document.getElementById("webBtnGiftAdd10Hearts");
        if (webBtnAdd10) webBtnAdd10.addEventListener("click", () => receiveGiftHeartTap(10));`;

if (!js.includes(oldJsBtns)) {
    console.error('Could not find oldJsBtns in script.js');
    process.exit(1);
}
js = js.replace(oldJsBtns, newJsBtns);
fs.writeFileSync('script.js', js, 'utf8');
console.log('✓ script.js button listeners updated to +1, +5, +10 Hati!');

// 3. UPDATE audience-hearts.html
let ah = fs.readFileSync('audience-hearts.html', 'utf8');

// Update labels
ah = ah.replace(/<span>⚡ Tap Cepat \(\+25\)<\/span>/g, '<span>⚡ Tap Cepat (+5)</span>');
ah = ah.replace(/<span>🚀 Turbo Tap \(\+100\)<\/span>/g, '<span>🚀 Turbo Tap (+10)</span>');

// Update JS handlers
ah = ah.replace(/addHearts\(25\);/g, 'addHearts(5);');
ah = ah.replace(/addHearts\(100\);/g, 'addHearts(10);');

fs.writeFileSync('audience-hearts.html', ah, 'utf8');
console.log('✓ audience-hearts.html tap buttons updated to +5 and +10!');

console.log('\n🎉 ALL CHANGES APPLIED CLEANLY!');
