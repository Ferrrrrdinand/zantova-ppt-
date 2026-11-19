const fs = require('fs');
const script = fs.readFileSync('script.js', 'utf8');

const lines = script.split('\n');
lines.forEach((l, i) => {
  if (/\b21\b|\b22\b/.test(l) && !l.includes('2026') && !l.includes('px') && !l.includes('rgb') && !l.includes('rgba') && !l.includes('//') && !l.includes('220')) {
    console.log((i+1) + ': ' + l.trim());
  }
});
