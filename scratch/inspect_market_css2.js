const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const idx = css.indexOf('.market-sizing-trio');
console.log(css.substring(idx + 1200, idx + 2400));
