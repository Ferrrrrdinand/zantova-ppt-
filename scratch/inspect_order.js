const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const mainEnd = backup.indexOf('</main>');
console.log('1. </main> at:', mainEnd);

const dock = backup.indexOf('id="presenterFxDock"');
console.log('2. presenterFxDock at:', dock);

const bottombar = backup.indexOf('class="ppt-bottombar"');
console.log('3. ppt-bottombar at:', bottombar);

const progress = backup.indexOf('id="slideProgressBar"');
console.log('4. slideProgressBar at:', progress);

const gridModal = backup.indexOf('id="overviewGridModal"');
console.log('5. overviewGridModal at:', gridModal);

const helpModal = backup.indexOf('id="helpModal"');
console.log('6. helpModal at:', helpModal);

const authModal = backup.indexOf('id="presenterAuthModal"');
console.log('7. presenterAuthModal at:', authModal);

const qrModal = backup.indexOf('id="qrHostModalBackdrop"');
console.log('8. qrHostModalBackdrop at:', qrModal);

const home = backup.indexOf('id="home"');
console.log('9. id="home" at:', home);

const qa = backup.indexOf('id="section-tanya-jawab"');
console.log('10. id="section-tanya-jawab" at:', qa);

const footer = backup.indexOf('<!-- FOOTER -->');
console.log('11. footer at:', footer);

const scripts = backup.indexOf('<script');
console.log('12. scripts at:', scripts);
