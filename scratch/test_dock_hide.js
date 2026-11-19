const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const js = fs.readFileSync('script.js', 'utf8');
const remote = fs.readFileSync('presenter-remote.html', 'utf8');

console.log('--- TEST DOCK AUTO HIDE ---');
console.log('1. fxDockCloseBtn in HTML:', html.includes('id="fxDockCloseBtn"'));
console.log('2. btnToggleFxDockFromModal in HTML:', html.includes('id="btnToggleFxDockFromModal"'));
console.log('3. dock-remote-connected in CSS:', css.includes('.presenter-fx-dock.dock-remote-connected'));
console.log('4. fx-dock-close-btn in CSS:', css.includes('.fx-dock-close-btn'));
console.log('5. hidePresenterFxDock in JS:', js.includes('function hidePresenterFxDock'));
console.log('6. PRESENTER_CONNECTED in remote:', remote.includes('PRESENTER_CONNECTED'));
console.log('7. PRESENTER_CONNECTED in script.js:', js.includes('PRESENTER_CONNECTED'));
