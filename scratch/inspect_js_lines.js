const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const lines = js.split('\n');
lines.forEach((line, i) => {
    if ((/1\.000|1000|GIFT_TARGET/i.test(line)) && (i >= 2750 && i <= 3100)) {
        console.log(`L${i + 1}: ${line.trim()}`);
    }
});
