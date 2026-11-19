const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

console.log('Total length of backup:', backup.length);
console.log('Last 2000 chars of backup:');
console.log(backup.substring(backup.length - 2000));
