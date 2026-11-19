const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

function printLines(start, end) {
    for (let i = start - 1; i < end; i++) {
        console.log(`${(i + 1).toString().padStart(5, ' ')}: ${lines[i]}`);
    }
}

console.log('=== SLIDE 04 ===');
printLines(651, 694);

console.log('=== SLIDE 05 ===');
printLines(695, 746);

console.log('=== SECTION HOOK ===');
printLines(3043, 3090);

console.log('=== SECTION MASALAH ===');
printLines(3091, 3151);
