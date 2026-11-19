const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

let start = -1;
let end = -1;

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('data-title="16 / Keuangan: Memecah Modal Hingga Profit"')) {
        start = i;
        break;
    }
}

if (start !== -1) {
    for (let i = start + 1; i < lines.length; i++) {
        if (lines[i].includes('</section>')) {
            end = i;
            break;
        }
    }
}

console.log(`Slide 16 found at lines: ${start + 1} to ${end + 1} (${end - start + 1} lines)`);
for (let i = start; i <= end; i++) {
    console.log(`${i + 1}: ${lines[i]}`);
}
