const fs = require('fs');

const files = ['index.html', 'script.js', 'audience-hearts.html'];

files.forEach(f => {
    const content = fs.readFileSync(f, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
        if (/btnGiftAdd|btnBoost|receiveGiftHeartTap|addHearts/i.test(line)) {
            console.log(`${f} L${idx + 1}: ${line.trim()}`);
        }
    });
});
