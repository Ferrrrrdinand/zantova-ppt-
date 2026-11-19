const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const sIdx = html.indexOf('const TARGET_HEARTS');
console.log(html.substring(sIdx - 50, sIdx + 1500));
