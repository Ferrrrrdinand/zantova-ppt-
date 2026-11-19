const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const sIdx = css.indexOf('.gift-progress-track');
console.log(css.substring(sIdx, sIdx + 2000));
