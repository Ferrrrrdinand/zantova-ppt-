const w1 = require('./widgets-domain-1-to-5.js');
const w2 = require('./widgets-domain-6-to-10.js');
const { ALL_100_THEMES } = require('./all-themes-data.js');

const WIDGET_REGISTRY = {
  ...w1,
  ...w2
};

console.log(`Total Widget Terdaftar: ${Object.keys(WIDGET_REGISTRY).length}`);

// Validasi bahwa semua 100 tema memiliki template widget
ALL_100_THEMES.forEach(t => {
  if (!WIDGET_REGISTRY[t.effectKey]) {
    console.error(`[ERROR] Missing widget for effectKey: ${t.effectKey} (Modul ${t.id})`);
  }
});

module.exports = WIDGET_REGISTRY;
