const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find Slide 06 in presentation slides
const s6Presentation = html.match(/<!--\s*SLIDE 06[\s\S]*?<\/section>/i) || html.match(/<section[^>]*data-title="06[^"]*"[\s\S]*?<\/section>/i);
console.log('=== SLIDE 06 PRESENTATION ===');
if (s6Presentation) {
    console.log(s6Presentation[0]);
} else {
    console.log('Slide 06 presentation not found');
}

// Find Section #peluang in webScrollView
const s6Web = html.match(/<!--\s*(?:SECTION|SEKSI)\s*0?6[\s\S]*?<\/section>/i) || html.match(/<section[^>]*id="peluang"[^>]*>[\s\S]*?<\/section>/i);
console.log('\n=== SLIDE 06 WEB SCROLL VIEW (#peluang) ===');
if (s6Web) {
    console.log(s6Web[0]);
} else {
    console.log('#peluang section not found');
}
