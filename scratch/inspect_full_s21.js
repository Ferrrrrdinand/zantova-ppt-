const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const s21Idx = html.indexOf('data-title="21');
const endS21 = html.indexOf('</section>', s21Idx);

console.log('=== FULL SLIDE 21 IN index.html ===');
console.log(html.substring(s21Idx - 50, endS21 + 10));
