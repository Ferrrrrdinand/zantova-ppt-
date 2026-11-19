const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const mainEnd = backup.indexOf('</main>');
console.log('Text right after </main> (first 1000 chars):');
console.log(backup.substring(mainEnd, mainEnd + 1000));
