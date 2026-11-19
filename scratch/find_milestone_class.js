const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const lines = html.split('\n');
lines.forEach((l, i) => {
    if (l.includes('milestone')) {
        console.log(`L${i + 1}: ${l}`);
    }
});
