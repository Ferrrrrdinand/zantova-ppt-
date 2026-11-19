const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// Find slide 03 in backup
const s3Idx = backup.indexOf('03 / Interaktif: Live Selfie Mahasiswa');
if (s3Idx !== -1) {
  const start = backup.lastIndexOf('<section class="presentation-slide', s3Idx);
  const end = backup.indexOf('</section>', s3Idx);
  console.log('Slide 03 in backup:');
  console.log(backup.substring(start, end + 10));
} else {
  console.log('Slide 03 title not found directly');
}
