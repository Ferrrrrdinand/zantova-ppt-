const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const s6Idx = html.indexOf('data-title="06');
console.log('Index of data-title="06":', s6Idx);
if (s6Idx !== -1) {
    console.log(html.substring(s6Idx - 100, s6Idx + 2000));
}
