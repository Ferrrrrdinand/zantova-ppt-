const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const idx = js.indexOf('executeMasterResetAll');
console.log(js.substring(idx + 1500, idx + 3500));
