const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('<section id="kemitraan"');
const endIdx = html.indexOf('</section>', sIdx + 100);

console.log('=== SECTION #kemitraan ===');
console.log(html.substring(sIdx, sIdx + 3500));
