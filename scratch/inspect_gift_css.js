const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const classes = ['gift-locked-stage', 'gift-box-card', 'gift-meter-details', 'gift-count-wrap', 'gift-count-val', 'gift-progress-track', 'gift-progress-bar', 'gift-ctrl-btn', 'gift-qr-card'];

classes.forEach(cls => {
    const idx = css.indexOf('.' + cls);
    if (idx !== -1) {
        console.log(`=== .${cls} ===`);
        console.log(css.substring(idx, idx + 250));
    } else {
        console.log(`✗ .${cls} NOT found`);
    }
});
