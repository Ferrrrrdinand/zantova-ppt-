const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

function printRange(start, end, label) {
    console.log(`=== ${label} (Lines ${start}-${end}) ===`);
    for (let i = start - 1; i < end; i++) {
        console.log(`${(i + 1).toString().padStart(4, ' ')}: ${lines[i]}`);
    }
}

printRange(450, 460, 'Slide 01 Footer Meta');
printRange(972, 983, 'Slide 09 5W+1H WHEN');
printRange(3335, 3345, 'Section 5W1H WHEN');
printRange(2008, 2038, 'Slide 16 Profit Phases');
printRange(2255, 2315, 'Slide 19 Traksi');
printRange(4700, 4755, 'Section Traksi');
printRange(2392, 2425, 'Slide 20 Roadmap');
printRange(4848, 4880, 'Section Tim-Roadmap');
