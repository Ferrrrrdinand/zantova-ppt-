const fs = require('fs');
const path = require('path');

function searchDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(f => {
        const full = path.join(dir, f);
        if (f.startsWith('.') || f === 'node_modules') return;
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            if (f !== 'scratch') searchDir(full);
        } else if (f.endsWith('.html') || f.endsWith('.js')) {
            const content = fs.readFileSync(full, 'utf8');
            const matches = content.match(/(2026|2027|2028|FASE 0[1-4])/g);
            if (matches) {
                console.log(`${full}: ${matches.length} occurrences`);
            }
        }
    });
}

searchDir('.');
