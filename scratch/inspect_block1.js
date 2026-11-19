const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

function printLines(start, end) {
    for (let i = start - 1; i < end; i++) {
        console.log(`${(i + 1).toString().padStart(5, ' ')}: ${lines[i]}`);
    }
}

console.log('=== SLIDE 01 ===');
printLines(426, 462);

console.log('=== SECTION HOME ===');
printLines(2824, 2857);
