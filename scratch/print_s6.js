const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const startTag = '<section class="presentation-slide" data-title="06 / Peluang: Potensi Pasar Global">';
const startIdx = html.indexOf(startTag);
const endIdx = html.indexOf('</section>', startIdx);

console.log('CURRENT SLIDE 06 IN index.html:');
console.log(html.substring(startIdx, endIdx + 10));
