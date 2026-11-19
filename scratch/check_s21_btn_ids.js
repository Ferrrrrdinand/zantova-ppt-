const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

['restartPresentation', 'gridFromClosing', 'exitToScrollView'].forEach(id => {
    const idx = js.indexOf(id);
    console.log(`${id}: found at index ${idx}`);
});
