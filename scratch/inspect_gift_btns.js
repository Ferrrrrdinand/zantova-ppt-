const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const sIdx = js.indexOf('btnGiftAdd');
if (sIdx !== -1) {
    console.log(js.substring(sIdx - 50, sIdx + 1200));
} else {
    console.log('btnGiftAdd not found');
}
