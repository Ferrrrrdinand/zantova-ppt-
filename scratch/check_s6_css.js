const fs = require('fs');
const css = fs.readFileSync('style.css', 'utf8');

const classes = ['market-opportunity-deck', 'market-sizing-trio', 'sizing-card', 'tam-card', 'sam-card', 'som-card', 'sizing-pill', 'sizing-value', 'sizing-label', 'opportunity-meta-row', 'opp-metric-box', 'source-footnote'];

classes.forEach(cls => {
    const idx = css.indexOf('.' + cls);
    if (idx !== -1) {
        console.log(`=== .${cls} ===`);
        console.log(css.substring(idx, idx + 350));
    } else {
        console.log(`✗ .${cls} NOT FOUND in style.css`);
    }
});
