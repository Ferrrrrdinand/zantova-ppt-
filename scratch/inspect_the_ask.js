const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('<section id="the-ask"');
const endIdx = html.indexOf('</section>', sIdx);

console.log('=== SECTION #the-ask ===');
console.log(html.substring(sIdx, endIdx + 10));
