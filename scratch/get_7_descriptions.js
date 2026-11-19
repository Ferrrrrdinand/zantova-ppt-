const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const ids = ['cara-kerja', 'produk', 'ekosistem', 'pasar', 'bisnis', 'tim-roadmap', 'the-ask'];

ids.forEach(id => {
    const idx = html.indexOf(`id="${id}"`);
    if (idx !== -1) {
        const descStart = html.indexOf('<p class="section-description">', idx);
        const descEnd = html.indexOf('</p>', descStart);
        console.log(`=== ${id} ===`);
        console.log(html.slice(descStart, descEnd + 4));
    }
});
