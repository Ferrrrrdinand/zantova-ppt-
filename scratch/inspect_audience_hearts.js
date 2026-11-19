const fs = require('fs');
const html = fs.readFileSync('audience-hearts.html', 'utf8');

const matches = [];
const lines = html.split('\n');
lines.forEach((line, i) => {
    if (/1\.000|1000|TARGET|HEART|heart/i.test(line)) {
        matches.push(`L${i + 1}: ${line.trim()}`);
    }
});

console.log('audience-hearts.html matches:', matches.length);
matches.slice(0, 40).forEach(m => console.log(m));
