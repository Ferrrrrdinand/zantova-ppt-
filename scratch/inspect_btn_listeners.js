const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

console.log(js.substring(4850, 5200));
