const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('<section')) {
        console.log(`Line ${(idx + 1).toString().padStart(5, ' ')}: ${line.trim().slice(0, 110)}`);
    }
});
