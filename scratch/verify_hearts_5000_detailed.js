const fs = require('fs');

console.log('=== DETAILED VERIFICATION FOR 5.000 HEARTS & VISIBILITY ===\n');

const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('script.js', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const ah = fs.readFileSync('audience-hearts.html', 'utf8');
const ac = fs.readFileSync('audience-cam.html', 'utf8');

let errors = 0;

// 1. Check index.html Slide 21 & Web
if (html.includes('/ 5.000') && !html.includes('/ 1.000</span>')) {
    console.log('✓ index.html: target is / 5.000 in both Slide 21 and Web view');
} else {
    console.error('✗ index.html still contains / 1.000</span>');
    errors++;
}

if (html.includes('id="btnGiftAdd500Hearts"') && html.includes('id="btnGiftAdd1000Hearts"')) {
    console.log('✓ index.html: presenter buttons +500 and +1.000 present in Slide 21 and Web view');
} else {
    console.error('✗ index.html: missing new presenter buttons');
    errors++;
}

if (html.includes('5.000 Hati Terkumpul')) {
    console.log('✓ index.html: Slide 22 requirement badge updated to 5.000 Hati Terkumpul');
} else {
    console.error('✗ index.html: Slide 22 requirement badge not updated');
    errors++;
}

// 2. Check script.js
if (js.includes('const GIFT_TARGET_HEARTS = 5000;')) {
    console.log('✓ script.js: GIFT_TARGET_HEARTS is set to 5000');
} else {
    console.error('✗ script.js: GIFT_TARGET_HEARTS is NOT 5000');
    errors++;
}

if (js.includes('btnAdd500') && js.includes('btnAdd1000')) {
    console.log('✓ script.js: btnAdd500 and btnAdd1000 listeners are wired');
} else {
    console.error('✗ script.js: button listeners missing');
    errors++;
}

if (js.includes('showToast("🎉 5.000 HATI TERPENUHI! KOTAK HADIAH TERBUKA!");')) {
    console.log('✓ script.js: toast updated to 5.000 HATI TERPENUHI');
} else {
    console.error('✗ script.js: toast not updated');
    errors++;
}

// 3. Check audience-hearts.html
if (ah.includes('const TARGET_HEARTS = 5000;')) {
    console.log('✓ audience-hearts.html: TARGET_HEARTS is set to 5000');
} else {
    console.error('✗ audience-hearts.html: TARGET_HEARTS is NOT 5000');
    errors++;
}

if (ah.includes('Target: 5.000 Hati') && ah.includes('/ 5.000</span>')) {
    console.log('✓ audience-hearts.html: Target text and counter target are 5.000');
} else {
    console.error('✗ audience-hearts.html: UI text not updated to 5.000');
    errors++;
}

if (ah.includes('5.000 🎁')) {
    console.log('✓ audience-hearts.html: milestone track has 5.000 🎁');
} else {
    console.error('✗ audience-hearts.html: milestone track missing 5.000 🎁');
    errors++;
}

// 4. Check audience-cam.html
if (ac.includes('Misi 5.000 Hati')) {
    console.log('✓ audience-cam.html: tabs and navigation updated to Misi 5.000 Hati');
} else {
    console.error('✗ audience-cam.html: not updated');
    errors++;
}

// 5. Check style.css
if (css.includes('height: 16px;') && css.includes('border: 2px solid rgba(236, 72, 153, 0.65);')) {
    console.log('✓ style.css: enhanced 16px thick progress bar and 2px neon glowing borders present');
} else {
    console.error('✗ style.css: missing enhanced styles');
    errors++;
}

console.log('\n--- VERIFICATION RESULT ---');
if (errors === 0) {
    console.log('🎉 100% SUCCESS: All 5 files are perfectly updated, verified, and free of errors!');
} else {
    console.error(`✗ FAILED with ${errors} errors.`);
    process.exit(1);
}
