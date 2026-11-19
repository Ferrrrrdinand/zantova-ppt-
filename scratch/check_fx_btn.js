const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const idx = backup.indexOf('id="fxBtnTransition"');
console.log(backup.substring(idx - 100, idx + 250));
