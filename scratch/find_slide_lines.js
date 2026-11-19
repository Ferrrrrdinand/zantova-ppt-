const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

console.log('--- PRESENTATION SLIDES ---');
lines.forEach((line, idx) => {
    if (line.includes('class="presentation-slide')) {
        console.log(`Line ${(idx + 1).toString().padStart(5, ' ')}: ${line.trim().slice(0, 110)}`);
    }
});

console.log('\n--- WEB SCROLL SECTIONS ---');
lines.forEach((line, idx) => {
    if (line.includes('<section class="web-doc-section"') || line.includes('web-doc-section')) {
        console.log(`Line ${(idx + 1).toString().padStart(5, ' ')}: ${line.trim().slice(0, 110)}`);
    }
});
