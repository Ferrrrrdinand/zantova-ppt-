const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

function showAround(target, label) {
    const idx = html.indexOf(target);
    if (idx !== -1) {
        console.log(`=== ${label} ===`);
        console.log(html.slice(idx, idx + 300));
    } else {
        console.log(`=== ${label} NOT FOUND ===`);
    }
}

showAround('id="cara-kerja"', 'Section cara-kerja');
showAround('id="produk"', 'Section produk');
showAround('id="ekosistem"', 'Section ekosistem');
showAround('id="pasar"', 'Section pasar');
showAround('id="bisnis"', 'Section bisnis');
showAround('id="tim-roadmap"', 'Section tim-roadmap');
showAround('id="the-ask"', 'Section the-ask');
