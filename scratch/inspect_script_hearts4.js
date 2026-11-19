const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const idx = js.indexOf('function initGiftBoxRevealSystem');
console.log(js.substring(idx + 1800, idx + 4500));
