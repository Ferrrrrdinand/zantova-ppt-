const fs = require('fs');
const backup = fs.readFileSync('scratch/index.html.backup', 'utf8');

const mainEnd = backup.indexOf('</main>');
const afterMain = backup.substring(mainEnd + 7);

// Find where the web sections start and end
const webContainerStart = afterMain.indexOf('<div class="web-scroll-container');
const modalsStart = afterMain.indexOf('<!-- ================= MODAL KISI');
console.log('webContainerStart:', webContainerStart);
console.log('modalsStart:', modalsStart);

if (webContainerStart !== -1 && modalsStart !== -1) {
  const webContent = afterMain.substring(webContainerStart, modalsStart);
  console.log('Web content length in backup:', webContent.length);
  // List all sections inside webContent
  const secMatches = webContent.match(/<section[^>]*id="([^"]*)"/g) || [];
  console.log('Web sections in backup:', secMatches);
}
