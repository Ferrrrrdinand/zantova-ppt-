const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const slides = html.split('<section class="presentation-slide"');
console.log('Total slides found:', slides.length - 1);
slides.slice(1).forEach((s, idx) => {
    const endSec = s.indexOf('</section>');
    const content = s.substring(0, endSec);
    const titleMatch = content.match(/data-title="([^"]+)"/);
    const title = titleMatch ? titleMatch[1] : 'Slide ' + (idx + 1);
    const charCount = content.length;
    console.log(`Slide ${(idx + 1).toString().padStart(2, '0')}: chars=${charCount} | ${title}`);
});
