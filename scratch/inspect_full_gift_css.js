const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const sIdx = css.indexOf('.gift-locked-stage');
console.log(css.substring(sIdx, sIdx + 3000));
