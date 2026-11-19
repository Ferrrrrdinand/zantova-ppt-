const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

let start = -1;
let end = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Kanvas Bisnis: Grafik BMC')) {
        start = i;
        break;
    }
}
for (let i = start; i < lines.length; i++) {
    if (lines[i].includes('</section>')) {
        end = i;
        break;
    }
}

console.log(`Slide 15 lines: ${start + 1} to ${end + 1} (Total: ${end - start + 1} lines)`);
console.log('First 20 lines:');
for (let i = start; i < start + 25 && i <= end; i++) {
    console.log(`${i + 1}: ${lines[i]}`);
}
