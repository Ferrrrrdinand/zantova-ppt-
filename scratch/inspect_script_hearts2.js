const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const idx = js.indexOf('GIFT_TARGET_HEARTS');
console.log(js.substring(idx + 2200, idx + 4500));
