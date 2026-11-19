const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('data-title="16 / Keuangan');
console.log(html.substring(idx, idx + 2200));
