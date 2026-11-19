const fs = require('fs');
const remoteHtml = fs.readFileSync('presenter-remote.html', 'utf8');

const matches = remoteHtml.match(/data-slide-index="(\d+)"[^>]*>([\s\S]*?)<\/button>/g) || [];
console.log(`Found ${matches.length} slide buttons in presenter-remote.html:`);
matches.slice(0, 25).forEach(m => {
    console.log(m.replace(/\s+/g, ' '));
});
