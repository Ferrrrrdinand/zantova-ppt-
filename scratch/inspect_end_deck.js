const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

for (let i = 2590; i < 2700 && i < lines.length; i++) {
    console.log(`${i + 1}: ${lines[i]}`);
}
