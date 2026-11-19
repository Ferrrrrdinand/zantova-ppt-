const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const s21Idx = html.indexOf('data-title="21');
console.log(html.substring(s21Idx + 1800, s21Idx + 4500));
