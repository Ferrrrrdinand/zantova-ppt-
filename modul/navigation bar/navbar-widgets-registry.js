const w1 = require('./navbar-widgets-domain-1-to-5.js');
const w2 = require('./navbar-widgets-domain-6-to-10.js');
const { ALL_100_NAVBARS } = require('./all-navbar-themes-data.js');

const NAVBAR_WIDGET_REGISTRY = {
  ...w1,
  ...w2
};

console.log(`Total Widget Navbar Terdaftar: ${Object.keys(NAVBAR_WIDGET_REGISTRY).length}`);

// Validasi bahwa semua 100 tema navbar memiliki template widget
ALL_100_NAVBARS.forEach(t => {
  if (!NAVBAR_WIDGET_REGISTRY[t.effectKey]) {
    console.error(`[ERROR] Missing navbar widget for effectKey: ${t.effectKey} (Modul ${t.id})`);
  }
});

module.exports = NAVBAR_WIDGET_REGISTRY;
