const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const startIdx = css.indexOf('.market-opportunity-deck');
const endIdx = css.indexOf('/* --- SLIDE 05: THE BIG IDEA --- */');

console.log('Start index:', startIdx, 'End index:', endIdx);
console.log('Current market opportunity CSS block:\n');
console.log(css.substring(startIdx, endIdx));
