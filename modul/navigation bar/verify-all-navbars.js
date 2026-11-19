const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { ALL_100_NAVBARS, DOMAINS } = require('./all-navbar-themes-data.js');

const BASE_DIR = path.resolve(__dirname);

console.log('=== MEMULAI VERIFIKASI LENGKAP 100 MODUL NAVIGATION BAR ===\n');

let totalErrors = 0;

// 1. Verifikasi Master Files
console.log('--- 1. Memeriksa File Master Bagan Navigation Bar ---');
const masterFiles = ['index.html', 'catalog.css', 'catalog.js', 'themes.json', 'PANDUAN_MODUL_NAVBAR_FUNGSIONAL.md'];
masterFiles.forEach(f => {
  const p = path.join(BASE_DIR, f);
  if (!fs.existsSync(p)) {
    console.error(`[ERROR] File master tidak ditemukan: ${f}`);
    totalErrors++;
  } else {
    const sz = fs.statSync(p).size;
    if (sz === 0) {
      console.error(`[ERROR] File master kosong: ${f}`);
      totalErrors++;
    } else {
      console.log(`[OK] Master ${f} (${sz} bytes)`);
    }
  }
});

// 2. Verifikasi themes.json
console.log('\n--- 2. Memeriksa Integritas Data themes.json ---');
try {
  const themes = JSON.parse(fs.readFileSync(path.join(BASE_DIR, 'themes.json'), 'utf8'));
  if (themes.length !== 100) {
    console.error(`[ERROR] themes.json memiliki ${themes.length} tema (seharusnya 100)`);
    totalErrors++;
  } else {
    console.log(`[OK] themes.json berisi tepat 100 tema navbar terstandarisasi`);
  }

  // Cek distribusi 10 bagan
  const domainCounts = {};
  themes.forEach(t => {
    domainCounts[t.domain] = (domainCounts[t.domain] || 0) + 1;
  });

  DOMAINS.forEach(d => {
    const c = domainCounts[d] || 0;
    if (c !== 10) {
      console.error(`[ERROR] Bagan "${d}" memiliki ${c} modul (seharusnya 10)`);
      totalErrors++;
    } else {
      console.log(`[OK] Bagan "${d}": 10 modul navbar`);
    }
  });
} catch (e) {
  console.error(`[ERROR] Gagal parsing themes.json:`, e);
  totalErrors++;
}

// 3. Verifikasi Semua 100 Folder dan File
console.log('\n--- 3. Memeriksa 100 Folder Modul & Validasi Sintaks JavaScript ---');
let checkedFolders = 0;
let checkedScripts = 0;

ALL_100_NAVBARS.forEach(m => {
  const folderName = `Module ${m.id} - ${m.name}`;
  const folderPath = path.join(BASE_DIR, folderName);

  if (!fs.existsSync(folderPath)) {
    console.error(`[ERROR] Folder tidak ditemukan: ${folderName}`);
    totalErrors++;
    return;
  }

  const htmlPath = path.join(folderPath, 'index.html');
  const cssPath = path.join(folderPath, 'style.css');
  const jsPath = path.join(folderPath, 'script.js');

  if (!fs.existsSync(htmlPath) || fs.statSync(htmlPath).size < 300) {
    console.error(`[ERROR] index.html bermasalah di ${folderName}`);
    totalErrors++;
  } else {
    const content = fs.readFileSync(htmlPath, 'utf8');
    if (!content.includes('id="navbar-root"')) {
      console.error(`[ERROR] id="navbar-root" hilang di ${folderName}`);
      totalErrors++;
    }
  }

  if (!fs.existsSync(cssPath) || fs.statSync(cssPath).size < 300) {
    console.error(`[ERROR] style.css bermasalah di ${folderName}`);
    totalErrors++;
  }

  if (!fs.existsSync(jsPath) || fs.statSync(jsPath).size < 50) {
    console.error(`[ERROR] script.js bermasalah di ${folderName}`);
    totalErrors++;
  } else {
    try {
      execSync(`node --check "${jsPath}"`, { stdio: 'pipe' });
      checkedScripts++;
    } catch (err) {
      console.error(`[ERROR] Sintaks JS error di ${folderName}/script.js:`, err.message);
      totalErrors++;
    }
  }

  checkedFolders++;
});

console.log(`\nSelesai memeriksa ${checkedFolders} folder dan ${checkedScripts} file script.js.`);

// 4. Verifikasi Sintaks catalog.js
try {
  execSync(`node --check "${path.join(BASE_DIR, 'catalog.js')}"`, { stdio: 'pipe' });
  console.log('[OK] Sintaks catalog.js valid tanpa error');
} catch (err) {
  console.error('[ERROR] Sintaks catalog.js error:', err.message);
  totalErrors++;
}

console.log('\n======================================================');
if (totalErrors === 0) {
  console.log('✅ HASIL VERIFIKASI: 100% SUKSES! TOTAL ERROR = 0');
  console.log('Seluruh 100 modul navbar berbasis bagan fungsi siap digunakan dan siap dijual.');
} else {
  console.error(`❌ HASIL VERIFIKASI: DITEMUKAN ${totalErrors} ERROR!`);
  process.exit(1);
}
console.log('======================================================');
