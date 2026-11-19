const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const sIdx = html.indexOf('milestone-track');
if (sIdx !== -1) {
    console.log(html.substring(sIdx - 50, sIdx + 500));
} else {
    console.log('milestone-track NOT found');
}
