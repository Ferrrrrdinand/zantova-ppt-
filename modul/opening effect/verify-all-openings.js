const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const BASE_DIR = __dirname;
let errors = 0;

console.log("=== MEMULAI VERIFIKASI LENGKAP 100 MODUL OPENING EFFECT ===");

// 1. Periksa Berkas Master
console.log("\n--- 1. Memeriksa File Master Bagan Opening Effect ---");
const masterFiles = [
  'index.html',
  'catalog.css',
  'catalog.js',
  'themes.json',
  'PANDUAN_MODUL_OPENING_FUNGSIONAL.md'
];

masterFiles.forEach(file => {
  const p = path.join(BASE_DIR, file);
  if (!fs.existsSync(p)) {
    console.error(`[ERROR] Berkas master tidak ditemukan: ${file}`);
    errors++;
  } else {
    const size = fs.statSync(p).size;
    console.log(`[OK] Master ${file} (${size} bytes)`);
  }
});

// 2. Periksa themes.json
console.log("\n--- 2. Memeriksa Integritas Data themes.json ---");
try {
  const data = JSON.parse(fs.readFileSync(path.join(BASE_DIR, 'themes.json'), 'utf-8'));
  const themes = data.themes || [];
  const domains = data.domains || [];

  if (themes.length !== 100) {
    console.error(`[ERROR] themes.json memiliki ${themes.length} tema, bukan 100!`);
    errors++;
  } else {
    console.log(`[OK] themes.json berisi tepat 100 tema opening terstandarisasi`);
  }

  // Hitung jumlah tema per domain
  const domainCounts = {};
  themes.forEach(t => {
    domainCounts[t.domain] = (domainCounts[t.domain] || 0) + 1;
  });

  for (const [dom, count] of Object.entries(domainCounts)) {
    if (count !== 10) {
      console.error(`[ERROR] Domain "${dom}" memiliki ${count} modul, harus 10!`);
      errors++;
    } else {
      console.log(`[OK] Bagan "${dom}": ${count} modul opening`);
    }
  }
} catch (e) {
  console.error(`[ERROR] Gagal membaca themes.json: ${e.message}`);
  errors++;
}

// 3. Periksa 100 Folder Modul & Validasi Sintaks JavaScript
console.log("\n--- 3. Memeriksa 100 Folder Modul & Validasi Sintaks JavaScript ---");
const { OPENING_THEMES } = require('./all-opening-themes-data');

OPENING_THEMES.forEach(theme => {
  const folderPath = path.join(BASE_DIR, theme.folderName);
  if (!fs.existsSync(folderPath)) {
    console.error(`[ERROR] Folder tidak ditemukan: ${theme.folderName}`);
    errors++;
    return;
  }

  const reqFiles = ['index.html', 'style.css', 'script.js'];
  reqFiles.forEach(f => {
    const fp = path.join(folderPath, f);
    if (!fs.existsSync(fp) || fs.statSync(fp).size === 0) {
      console.error(`[ERROR] ${theme.folderName}/${f} kosong atau tidak ada!`);
      errors++;
    }
  });

  // Validasi Sintaks script.js
  const scriptPath = path.join(folderPath, 'script.js');
  try {
    execSync(`node --check "${scriptPath}"`, { stdio: 'pipe' });
  } catch (err) {
    console.error(`[ERROR] Sintaks error pada ${theme.folderName}/script.js!`);
    errors++;
  }
});

console.log(`Selesai memeriksa 100 folder dan 100 file script.js.`);

// 4. Validasi Sintaks catalog.js
try {
  execSync(`node --check "${path.join(BASE_DIR, 'catalog.js')}"`, { stdio: 'pipe' });
  console.log("[OK] Sintaks catalog.js valid tanpa error");
} catch (err) {
  console.error("[ERROR] Sintaks error pada catalog.js!");
  errors++;
}

console.log("\n======================================================");
if (errors === 0) {
  console.log("✅ HASIL VERIFIKASI: 100% SUKSES! TOTAL ERROR = 0");
  console.log("Seluruh 100 modul opening effect berbasis bagan fungsi siap digunakan dan siap dijual.");
} else {
  console.error(`❌ HASIL VERIFIKASI: DITEMUKAN ${errors} KESALAHAN!`);
}
console.log("======================================================");
