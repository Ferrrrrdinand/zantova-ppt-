const fs = require('fs');
const js = fs.readFileSync('script.js', 'utf8');

const sIdx = js.indexOf('restartPresentation.addEventListener');
if (sIdx !== -1) {
    console.log(js.substring(sIdx - 50, sIdx + 400));
} else {
    console.log('addEventListener for restartPresentation not direct');
}
