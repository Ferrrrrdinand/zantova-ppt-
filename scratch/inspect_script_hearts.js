const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const idx = js.indexOf('GIFT_TARGET_HEARTS');
if (idx !== -1) {
    console.log('=== SCRIPT.JS GIFT LOGIC (Lines around GIFT_TARGET_HEARTS) ===');
    console.log(js.substring(idx - 200, idx + 2500));
} else {
    console.log('GIFT_TARGET_HEARTS not found in script.js');
}
