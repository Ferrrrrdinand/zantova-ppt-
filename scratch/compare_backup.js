const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const mainStart = backup.indexOf('<main class="ppt-slides-wrapper">');
const mainEnd = backup.indexOf('</main>', mainStart);
console.log('Backup:');
console.log('mainStart:', mainStart, 'mainEnd:', mainEnd);

const current = fs.readFileSync('index.html', 'utf8');
const curMainStart = current.indexOf('<main class="ppt-slides-wrapper">');
const curMainEnd = current.indexOf('</main>', curMainStart);
console.log('\nCurrent:');
console.log('curMainStart:', curMainStart, 'curMainEnd:', curMainEnd);

// Check total slides in backup
const bMatches = backup.match(/<section class="presentation-slide/g) || [];
console.log('Backup presentation slides:', bMatches.length);

const cMatches = current.match(/<section class="presentation-slide/g) || [];
console.log('Current presentation slides:', cMatches.length);

// Check web sections in backup
const bWeb = backup.match(/<section class="web-section/g) || [];
console.log('Backup web sections:', bWeb.length);

const cWeb = current.match(/<section class="web-section/g) || [];
console.log('Current web sections:', cWeb.length);

// Check totalSlideNum in backup
const bCounter = backup.match(/<span id="totalSlideNum">(\d+)<\/span>/);
console.log('Backup totalSlideNum:', bCounter ? bCounter[1] : 'none');
