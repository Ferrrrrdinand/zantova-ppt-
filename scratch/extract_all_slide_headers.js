const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Match all presentation slides
const slideRegex = /<section class="presentation-slide[^"]*"[^>]*data-title="([^"]*)"[\s\S]*?<\/section>/g;
let match;
let slideIndex = 1;

while ((match = slideRegex.exec(html)) !== null) {
    const title = match[1];
    const slideContent = match[0];
    
    // Extract pill, heading, subheading
    const pill = slideContent.match(/<div class="section-number-pill">([\s\S]*?)<\/div>/);
    const heading = slideContent.match(/<h2 class="slide-heading">([\s\S]*?)<\/h2>/) || slideContent.match(/<h1 class="cover-main-title">([\s\S]*?)<\/h1>/);
    const subheading = slideContent.match(/<p class="slide-subheading">([\s\S]*?)<\/p>/) || slideContent.match(/<p class="cover-subtext">([\s\S]*?)<\/p>/);

    console.log(`=== SLIDE ${slideIndex.toString().padStart(2, '0')}: ${title} ===`);
    if (pill) console.log(`  Pill: ${pill[1].trim()}`);
    if (heading) console.log(`  Heading: ${heading[1].replace(/<[^>]+>/g, '').trim()}`);
    if (subheading) console.log(`  Subheading: ${subheading[1].replace(/<[^>]+>/g, '').trim()}`);
    console.log('');
    slideIndex++;
}
