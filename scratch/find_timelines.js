const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

console.log('=== SEARCHING TIMELINE & YEAR OCCURRENCES IN index.html ===\n');

lines.forEach((line, idx) => {
    if (line.match(/202[6-9]|roadmap|timeline|peta jalan|fase 0|tonggak/i)) {
        console.log(`L${(idx + 1).toString().padStart(4, ' ')}: ${line.trim()}`);
    }
});
