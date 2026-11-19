const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

const slideIndices = [];
lines.forEach((line, idx) => {
    if (line.includes('<section class="presentation-slide')) {
        const match = line.match(/data-title="([^"]*)"/);
        slideIndices.push({
            line: idx + 1,
            title: match ? match[1] : 'NO_TITLE',
            raw: line.trim()
        });
    }
});

console.log(`Total presentation slides found: ${slideIndices.length}`);
slideIndices.forEach((s, i) => {
    console.log(`${(i + 1).toString().padStart(2, '0')} | Line ${s.line.toString().padStart(4, ' ')} | ${s.title}`);
});
