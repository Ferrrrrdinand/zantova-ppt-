const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('webGiftLockedStage');
console.log('webGiftLockedStage is at index:', sIdx);
if (sIdx !== -1) {
    const secStart = html.lastIndexOf('<section', sIdx);
    const secEnd = html.indexOf('</section>', sIdx);
    console.log('Enclosing section:');
    console.log(html.substring(secStart, secStart + 250));
}
