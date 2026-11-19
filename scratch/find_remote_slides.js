const fs = require('fs');
const content = fs.readFileSync('presenter-remote.html', 'utf8');

const matches = content.match(/Slide \d+/g) || [];
console.log('Matches:', matches.length);
console.log([...new Set(matches)]);

const scriptMatches = content.match(/slides\s*=\s*\[[\s\S]*?\];/);
if (scriptMatches) {
    console.log('Found slides array:');
    console.log(scriptMatches[0]);
}
