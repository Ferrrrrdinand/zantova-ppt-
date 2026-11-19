const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const slideRegex = /<section class="presentation-slide[^"]*"[^>]*data-title="([^"]*)"[\s\S]*?<\/section>/g;
let match;
let slideIndex = 1;

const targetSlides = [4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 17, 18, 19, 20, 21];

while ((match = slideRegex.exec(html)) !== null) {
    if (targetSlides.includes(slideIndex)) {
        console.log(`\n======================================================`);
        console.log(`SLIDE ${slideIndex.toString().padStart(2, '0')}: ${match[1]}`);
        console.log(`======================================================`);
        // Clean out svg, images, icons to see textual content
        let text = match[0]
            .replace(/<svg[\s\S]*?<\/svg>/g, '')
            .replace(/<img[^>]*>/g, '')
            .replace(/<button[^>]*>[\s\S]*?<\/button>/g, '')
            .replace(/<style[\s\S]*?<\/style>/g, '');
        
        // Extract meaningful text tags
        const lines = text.split('\n')
            .map(l => l.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
            .filter(l => l.length > 0);
        
        console.log(lines.slice(0, 30).join('\n'));
    }
    slideIndex++;
}
