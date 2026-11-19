const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const mainStart = backup.indexOf('<main class="ppt-slides-wrapper">');
const mainEnd = backup.indexOf('</main>', mainStart);

const beforeMain = backup.substring(0, mainStart);
const mainContent = backup.substring(mainStart, mainEnd + 7);
const afterMain = backup.substring(mainEnd + 7);

console.log('Before main length:', beforeMain.length);
console.log('Main content length:', mainContent.length);
console.log('After main length:', afterMain.length);

// Look for sections in afterMain
const secMatches = afterMain.match(/<section[^>]*id="([^"]*)"/g) || [];
console.log('Sections after main in backup:', secMatches);

// Check current afterMain
const current = fs.readFileSync('index.html', 'utf8');
const curMainStart = current.indexOf('<main class="ppt-slides-wrapper">');
const curMainEnd = current.indexOf('</main>', curMainStart);
const curAfterMain = current.substring(curMainEnd + 7);
const curSecMatches = curAfterMain.match(/<section[^>]*id="([^"]*)"/g) || [];
console.log('\nSections after main in current:', curSecMatches);
