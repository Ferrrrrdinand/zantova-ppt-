const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('webGiftLockedStage');
if (sIdx !== -1) {
    console.log('webGiftLockedStage found at:', sIdx);
    console.log(html.substring(sIdx - 300, sIdx + 2500));
} else {
    console.log('webGiftLockedStage NOT found');
}
