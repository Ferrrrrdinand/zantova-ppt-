const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const sIdx = html.indexOf('<script>');
console.log(html.substring(sIdx, sIdx + 2000));
