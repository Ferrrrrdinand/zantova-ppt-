const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// Check Slide 03
const s3Start = backup.indexOf('data-title="03 / Interaktif: Live Selfie Mahasiswa"');
const s3End = backup.indexOf('</section>', s3Start);
console.log('--- SLIDE 03 ---');
console.log(backup.substring(s3Start - 30, s3End + 10));

// Check Slide 20
const s20Start = backup.indexOf('data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi"');
const s20End = backup.indexOf('</section>', s20Start);
console.log('\n--- SLIDE 20 ---');
console.log(backup.substring(s20Start - 30, s20End + 10));
