const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const slides = html.split('<section class="presentation-slide"');
slides.slice(1).forEach((s, idx) => {
    const titleMatch = s.match(/data-title="([^"]+)"/);
    console.log(`${idx + 1}: ${titleMatch ? titleMatch[1] : ''}`);
});
