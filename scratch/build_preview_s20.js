const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const s20Start = html.indexOf('<section class="presentation-slide" data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi">');
const s20End = html.indexOf('</section>', s20Start);
const s20Content = html.substring(s20Start, s20End + 10);

let preview = fs.readFileSync('previews/preview_slide20_fix.html', 'utf8');
preview = preview.replace('<section class="presentation-slide" id="slide20Partnership" data-title="20 / Kemitraan: Peluang Kerja Sama & Apresiasi">\n            <!-- Isi Slide 20 akan dimuat di sini -->\n        </section>', s20Content);
fs.writeFileSync('previews/preview_slide20_fix.html', preview);
console.log('Preview updated, size:', preview.length);
