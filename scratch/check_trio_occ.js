const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = [];
let idx = 0;
while ((idx = html.indexOf('market-sizing-trio', idx)) !== -1) {
    matches.push(idx);
    idx += 'market-sizing-trio'.length;
}

console.log('Occurrences of market-sizing-trio:', matches.length);
matches.forEach((pos, i) => {
    console.log(`Match ${i + 1} at position ${pos}:`);
    console.log(html.substring(pos - 100, pos + 100));
});
