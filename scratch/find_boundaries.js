const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// Boundaries of main
const mainStart = backup.indexOf('<main class="ppt-slides-wrapper">');
const mainEnd = backup.indexOf('</main>', mainStart);
console.log('mainStart:', mainStart);
console.log('mainEnd:', mainEnd);

// Boundaries of what's between main and web
// After main: dock, bottombar, etc.
const dockStart = backup.indexOf('<!-- FLOATING PRESENTER FX SUITE DOCK', mainEnd);
const bottombarStart = backup.indexOf('<!-- BILAH NAVIGASI BAWAH PRESENTASI -->', mainEnd);
const endPresentation = backup.indexOf('</div>\n\n\n    <!-- ================= MODAL KISI', mainEnd);
console.log('dockStart:', dockStart);
console.log('bottombarStart:', bottombarStart);
console.log('endPresentation:', endPresentation);

// Web view container start in backup
const bannerStart = backup.indexOf('<!-- BANNER AJAKAN PPT INTERAKTIF -->');
console.log('bannerStart:', bannerStart);

// Where do web sections end in backup?
const footerStart = backup.indexOf('<!-- FOOTER -->', bannerStart);
const modalsStart = backup.indexOf('<!-- ================= MODAL KISI', footerStart);
console.log('footerStart:', footerStart);
console.log('modalsStart:', modalsStart);
