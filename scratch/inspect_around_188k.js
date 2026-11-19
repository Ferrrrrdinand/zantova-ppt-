const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const endPresentation = backup.indexOf('id="presentation"');
console.log('presentation container at:', endPresentation);

// Look around 188809 in backup
console.log('Around 188809:');
console.log(backup.substring(188700, 191000));
