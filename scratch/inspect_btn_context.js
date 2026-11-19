const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('btnGiftAdd100Hearts');
console.log('Slide 21 button context:');
console.log(html.substring(sIdx - 150, sIdx + 500));

const sIdx2 = html.indexOf('webBtnGiftAdd100Hearts');
console.log('\nWeb view button context:');
console.log(html.substring(sIdx2 - 150, sIdx2 + 500));
