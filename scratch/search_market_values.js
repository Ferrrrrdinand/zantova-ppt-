const fs = require('fs');
const files = ['index.html', 'script.js', 'style.css'];

files.forEach(f => {
    if (fs.existsSync(f)) {
        const content = fs.readFileSync(f, 'utf8');
        const m1 = content.match(/\$1\.2B/g);
        const m2 = content.match(/\$45B/g);
        const m3 = content.match(/\$250B/g);
        const m4 = content.match(/15 – 25 Miliar/g);
        console.log(`${f}:`);
        console.log(`  $1.2B: ${m1 ? m1.length : 0}`);
        console.log(`  $45B: ${m2 ? m2.length : 0}`);
        console.log(`  $250B: ${m3 ? m3.length : 0}`);
        console.log(`  15 - 25 Miliar: ${m4 ? m4.length : 0}`);
    }
});
