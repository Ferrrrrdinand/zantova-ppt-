const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const sIdx = html.indexOf('function tapHeart');
if (sIdx !== -1) {
    console.log(html.substring(sIdx - 50, sIdx + 1500));
} else {
    // search for btnTapHeart.addEventListener
    const idx2 = html.indexOf('btnTapHeart');
    console.log(html.substring(idx2 - 50, idx2 + 1500));
}
