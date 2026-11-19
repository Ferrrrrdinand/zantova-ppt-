const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const ids = ['cara-kerja', 'produk', 'ekosistem', 'pasar', 'bisnis', 'tim-roadmap', 'the-ask'];

ids.forEach(id => {
    const idx = html.indexOf(`id="${id}"`);
    if (idx !== -1) {
        const headerStart = html.indexOf('<div class="section-header', idx);
        console.log(`=== HEADER FOR id="${id}" ===`);
        console.log(html.slice(headerStart, headerStart + 650));
    }
});
