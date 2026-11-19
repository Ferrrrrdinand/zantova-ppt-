// Registry Penggabung Seluruh 100 Widget Opening Effect
const { WIDGETS_DOMAIN_1_TO_5 } = require('./opening-widgets-domain-1-to-5');
const { WIDGETS_DOMAIN_6_TO_10 } = require('./opening-widgets-domain-6-to-10');
const { OPENING_THEMES } = require('./all-opening-themes-data');

const OPENING_WIDGETS_REGISTRY = {
  ...WIDGETS_DOMAIN_1_TO_5,
  ...WIDGETS_DOMAIN_6_TO_10
};

// Validasi Kelengkapan 100 Widget
const totalRegistered = Object.keys(OPENING_WIDGETS_REGISTRY).length;
console.log(`Total Widget Terdaftar: ${totalRegistered} / 100`);

const missingKeys = [];
OPENING_THEMES.forEach(theme => {
  if (!OPENING_WIDGETS_REGISTRY[theme.effectKey]) {
    missingKeys.push({ id: theme.id, num: theme.num, title: theme.title, effectKey: theme.effectKey });
  }
});

if (missingKeys.length > 0) {
  console.error("PERINGATAN: Ada effectKey yang belum terdaftar!", missingKeys);
} else {
  console.log("SEMPURNA: Seluruh 100 effectKey terdaftar 100%!");
}

module.exports = { OPENING_WIDGETS_REGISTRY };
