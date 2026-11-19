const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const idx = js.indexOf('function executeMasterResetAll');
console.log(js.substring(idx, idx + 1600));
