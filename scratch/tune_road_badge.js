const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Fine-tune road-badge font-size for longer badge words
html = html.replace(
    `<div class="road-badge">AWAL 2026</div>`,
    `<div class="road-badge" style="font-size: clamp(16px, 1.5vw, 21px); letter-spacing: -0.01em;">AWAL 2026</div>`
);
html = html.replace(
    `<div class="road-badge active-badge">SEKARANG</div>`,
    `<div class="road-badge active-badge" style="font-size: clamp(16px, 1.5vw, 21px); letter-spacing: -0.01em;">SEKARANG</div>`
);

// Apply to Section Tim-Roadmap as well if exists
html = html.replace(
    `<div class="road-badge">AWAL 2026</div>`,
    `<div class="road-badge" style="font-size: clamp(16px, 1.5vw, 21px); letter-spacing: -0.01em;">AWAL 2026</div>`
);
html = html.replace(
    `<div class="road-badge active-badge">SEKARANG</div>`,
    `<div class="road-badge active-badge" style="font-size: clamp(16px, 1.5vw, 21px); letter-spacing: -0.01em;">SEKARANG</div>`
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('✓ Road-badge font size tuned cleanly!');
