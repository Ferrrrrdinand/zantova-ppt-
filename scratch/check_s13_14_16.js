const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Check Slide 13, 14, 16
const slidesToCheck = ['13 / Target Pasar', '14 / Model Bisnis', '16 / Keuangan'];

slidesToCheck.forEach(st => {
    const idx = html.indexOf(`data-title="${st}`);
    if (idx !== -1) {
        console.log(`=== SLIDE ${st} ===`);
        console.log(html.substring(idx, idx + 800));
    }
});
