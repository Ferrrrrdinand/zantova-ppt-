const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// Find all occurrences of '<section id="home"'
const homeIdx = backup.indexOf('<section id="home"');
console.log('homeIdx:', homeIdx);
console.log('Around home (previous 500 chars):');
console.log(backup.substring(homeIdx - 500, homeIdx + 200));
