const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('script.js', 'utf8');

console.log('=== BUTTONS IN HTML AROUND GIFT ===');
const m = html.match(/class="[^"]*gift-[^"]*"[\s\S]*?<\/div>/g);
const s21Idx = html.indexOf('data-title="21');
console.log(html.substring(s21Idx, s21Idx + 2500));
