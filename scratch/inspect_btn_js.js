const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const sIdx = js.indexOf('const btnAdd100 =');
console.log(js.substring(sIdx - 100, sIdx + 700));
