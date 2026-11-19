const fs = require('fs');

const current = fs.readFileSync('index.html', 'utf8');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

// 1. In current index.html, find where <main class="ppt-slides-wrapper"> starts and ends
const curMainStart = current.indexOf('<main class="ppt-slides-wrapper">');
const curMainEnd = current.indexOf('</main>', curMainStart);

// 2. In backup, get the original <main class="ppt-slides-wrapper">...</main>
const bMainStart = backup.indexOf('<main class="ppt-slides-wrapper">');
const bMainEnd = backup.indexOf('</main>', bMainStart);
const bMainContent = backup.substring(bMainStart, bMainEnd + 7);

// 3. In backup, find the web view sections
// From <!-- BANNER AJAKAN PPT INTERAKTIF --> or <!-- 01 / BAGIAN BERANDA (SAMPUL HERO) -->
// up to before the modals: <!-- ================= MODAL KISI IKHTISAR SLIDE ================= -->
const bHomeStart = backup.indexOf('<div class="banner-invite-container"');
const bWebStart = bHomeStart !== -1 ? bHomeStart : backup.indexOf('<!-- 01 / BAGIAN BERANDA (SAMPUL HERO) -->');
const bModalsStart = backup.indexOf('<!-- ================= MODAL KISI IKHTISAR SLIDE ================= -->');

console.log('bWebStart:', bWebStart);
console.log('bModalsStart:', bModalsStart);

const bWebContent = backup.substring(bWebStart, bModalsStart);

// 4. In current, find where web view sections start and where modals start
const cHomeStart = current.indexOf('<div class="banner-invite-container"');
const cWebStart = cHomeStart !== -1 ? cHomeStart : current.indexOf('<!-- 01 / BAGIAN BERANDA (SAMPUL HERO) -->');
const cModalsStart = current.indexOf('<!-- ================= MODAL KISI IKHTISAR SLIDE ================= -->');

console.log('cWebStart:', cWebStart);
console.log('cModalsStart:', cModalsStart);

// 5. Construct new index.html:
// Part A: from start of current up to curMainStart
let partA = current.substring(0, curMainStart);

// Part B: bMainContent (from backup)
let partB = bMainContent;

// Part C: between curMainEnd + 7 and cWebStart
let partC = current.substring(curMainEnd + 7, cWebStart);
// In partC, update totalSlideNum to 21
partC = partC.replace(/<span id="totalSlideNum">\d+<\/span>/, '<span id="totalSlideNum">21</span>');

// Part D: bWebContent (from backup)
let partD = bWebContent;

// Part E: from cModalsStart to end of current (has all modals including presenterRemoteModal, and scripts)
let partE = current.substring(cModalsStart);

const reconstructed = partA + partB + partC + partD + partE;

fs.writeFileSync('scratch/reconstructed_index.html', reconstructed, 'utf8');
console.log('Reconstructed written, length:', reconstructed.length);

// Verify reconstructed
const slides = reconstructed.match(/<section class="presentation-slide/g) || [];
console.log('Reconstructed presentation slides:', slides.length);

const openDivs = (reconstructed.match(/<div[\s>]/g) || []).length;
const closeDivs = (reconstructed.match(/<\/div>/g) || []).length;
console.log('Div balance:', openDivs, 'vs', closeDivs, 'diff:', openDivs - closeDivs);

const openSec = (reconstructed.match(/<section[\s>]/g) || []).length;
const closeSec = (reconstructed.match(/<\/section>/g) || []).length;
console.log('Section balance:', openSec, 'vs', closeSec, 'diff:', openSec - closeSec);
