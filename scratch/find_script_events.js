const fs = require('fs');

const code = fs.readFileSync('script.js', 'utf8');
const lines = code.split('\n');

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('PRESENTER_') || lines[i].includes('addEventListener("key') || lines[i].includes("addEventListener('key")) {
        console.log(`Line ${i + 1}: ${lines[i].trim()}`);
    }
}
