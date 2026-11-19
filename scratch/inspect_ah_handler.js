const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const sIdx = html.indexOf('function handleHeartTap');
if (sIdx !== -1) {
    console.log(html.substring(sIdx - 50, sIdx + 1500));
} else {
    const sIdx2 = html.indexOf('btnTapHeart.addEventListener');
    console.log(html.substring(sIdx2 - 100, sIdx2 + 1500));
}
