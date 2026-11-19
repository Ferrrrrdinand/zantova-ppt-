const fs = require('fs');
let preview = fs.readFileSync('previews/preview_slide20_fix.html', 'utf8');
if (!preview.includes('id="slide20Partnership"')) {
    preview = preview.replace('data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi"', 'id="slide20Partnership" data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi"');
    fs.writeFileSync('previews/preview_slide20_fix.html', preview);
    console.log('Added id slide20Partnership to preview_slide20_fix.html');
} else {
    console.log('Already has id slide20Partnership');
}
