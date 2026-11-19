const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Check Slide 15
const s15Match = html.match(/<section class="presentation-slide"[^>]*data-title="15 \/ Kanvas Bisnis: Grafik BMC"[\s\S]*?<\/section>/);
if (s15Match) {
    console.log('Slide 15 length in chars:', s15Match[0].length);
    console.log('Includes bmc-simple-flow:', s15Match[0].includes('bmc-simple-flow'));
    console.log('Includes bmc-simple-grid:', s15Match[0].includes('bmc-simple-grid'));
    console.log('Includes bmc-simple-finance:', s15Match[0].includes('bmc-simple-finance'));
} else {
    console.error('Slide 15 not found!');
}

// Check Web section
const webBmcMatch = html.match(/<section id="bmc"[\s\S]*?<\/section>/);
if (webBmcMatch) {
    console.log('Web section #bmc length in chars:', webBmcMatch[0].length);
    console.log('Includes bmc-simple-flow in web view:', webBmcMatch[0].includes('bmc-simple-flow'));
} else {
    console.error('Web section #bmc not found!');
}
