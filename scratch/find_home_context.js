const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// Look for #home in backup
const homeIdx = backup.indexOf('id="home"');
console.log('id="home" is at:', homeIdx);
console.log('500 chars before id="home":');
console.log(backup.substring(homeIdx - 500, homeIdx));
