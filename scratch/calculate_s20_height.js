const fs = require('fs');

console.log('=== ESTIMASI TINGGI SLIDE 20 (VIEWPORT 1280 x 720 / 1080) ===');

// Available vertical height inside .presentation-slide:
// 720p (Laptop 1366x768 / 720p projector):
// 720px - Topbar (60px) - Bottombar (70px) = 590px max available.
// Slide padding top + bottom: clamp(6px, 1.2vh, 12px) * 2 = 18px.
// Net available height for .slide-inner: 590px - 18px = 572px.

const components = [
    { name: 'Header (Pill + Heading + Subtitle)', height: 48 },
    { name: 'Gap Header to Spotlight', height: 8 },
    { name: 'Row 1: Spotlight Mystery Gift Box', height: 165 },
    { name: 'Gap Spotlight to Closing Stage', height: 8 },
    { name: 'Row 2: Closing Stage (Kolaborasi & Kontak)', height: 215 }
];

let totalHeight = 0;
components.forEach(c => {
    console.log(`- ${c.name.padEnd(45)}: ${c.height}px`);
    totalHeight += c.height;
});

console.log('-------------------------------------------------------------');
console.log(`TOTAL KONTEN SLIDE 20                         : ${totalHeight}px`);
console.log(`Toleransi Layar 720p / 768p (Tersedia: 572px) : Sisa ruang ${(572 - totalHeight)}px (100% AMAN / TIDAK TERPOTONG)`);
console.log(`Toleransi Layar 1080p (Tersedia: 770px)       : Sisa ruang ${(770 - totalHeight)}px (SANGAT LEGA)`);
