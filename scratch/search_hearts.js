const fs = require('fs');

const files = ['index.html', 'script.js', 'style.css', 'audience-hearts.html', 'audience-cam.html', 'presenter-remote.html', 'zantofa-sync.js', 'zantova-sync.js', 'server.js'];

files.forEach(f => {
    if (fs.existsSync(f)) {
        const content = fs.readFileSync(f, 'utf8');
        const matches = [];
        
        // check for 1000, 1.000, giftCurrentCount, giftProgressBar, target
        const re = /(?:1\.000|1000|giftCurrentCount|giftProgressBar|GIFT_TARGET|TARGET_HEART|heartTarget)/gi;
        let m;
        let count = 0;
        while ((m = re.exec(content)) !== null) {
            count++;
            if (count <= 10) {
                const start = Math.max(0, m.index - 50);
                const end = Math.min(content.length, m.index + 60);
                matches.push(`  L${content.substring(0, m.index).split('\n').length}: ...${content.substring(start, end).replace(/\n/g, ' ')}...`);
            }
        }
        if (count > 0) {
            console.log(`=== ${f} (${count} matches) ===`);
            matches.forEach(m => console.log(m));
            if (count > 10) console.log(`  ... and ${count - 10} more`);
        }
    }
});
