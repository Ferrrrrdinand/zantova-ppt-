const fs = require('fs');

const remoteHtml = fs.readFileSync('presenter-remote.html', 'utf8');

// Check drawer count
const totalMatches = remoteHtml.match(/const totalSlides = (\d+);/);
console.log('Remote totalSlides:', totalMatches ? totalMatches[1] : 'NOT FOUND');

// Check SLIDE_TITLES
const titlesMatch = remoteHtml.match(/const SLIDE_TITLES = \[([\s\S]*?)\];/);
if (titlesMatch) {
    const titles = eval(`[${titlesMatch[1]}]`);
    console.log(`Remote SLIDE_TITLES count: ${titles.length}`);
    titles.forEach((t, i) => {
        console.log(`  ${(i + 1).toString().padStart(2, '0')}: ${t}`);
    });
    if (titles.length !== 22) {
        console.error('Expected 22 titles in SLIDE_TITLES!');
        process.exit(1);
    }
} else {
    console.error('SLIDE_TITLES not found!');
    process.exit(1);
}

// Check fxToggleVideo
if (!remoteHtml.includes('id="fxToggleVideo"')) {
    console.error('Missing fxToggleVideo button!');
    process.exit(1);
}
if (!remoteHtml.includes('PRESENTER_TOGGLE_VIDEO')) {
    console.error('Missing PRESENTER_TOGGLE_VIDEO command!');
    process.exit(1);
}

console.log('✓ Remote audit passed: 22 slides, video toggle button & command verified!');
