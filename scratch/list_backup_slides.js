const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// List all slides with data-title and IDs
const lines = backup.split('\n');
let slideNum = 0;
lines.forEach((l, i) => {
  if (l.includes('class="presentation-slide')) {
    slideNum++;
    const titleMatch = l.match(/data-title="([^"]*)"/);
    const idMatch = l.match(/id="([^"]*)"/);
    console.log(`Slide ${slideNum.toString().padStart(2, '0')}: ${titleMatch ? titleMatch[1] : 'NO TITLE'} (id: ${idMatch ? idMatch[1] : 'none'}) [line ${i+1}]`);
  }
});
console.log('Total slides in backup:', slideNum);
