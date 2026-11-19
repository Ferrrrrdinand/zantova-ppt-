"use strict";
/**
 * ==============================================================================
 * ZANTOVA LOCAL OFFLINE PRESENTATION SERVER & HTTP BRIDGE (TYPESCRIPT)
 * ==============================================================================
 * Digunakan jika presentasi dilakukan di ruang kelas tanpa akses internet.
 * Menjalankan HTTP server lokal & static asset server secara bersamaan.
 *
 * Cara menjalankan:
 *   npm start (atau node src/server.ts)
 * atau double-click file:
 *   start-server.bat
 * ==============================================================================
 */
// @ts-ignore
const http = require('http');
// @ts-ignore
const fs = require('fs');
// @ts-ignore
const path = require('path');
// @ts-ignore
const os = require('os');
const PORT = 5500;
// Cari alamat IP Wi-Fi lokal laptop
function getLocalIpAddress() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        const netList = interfaces[name];
        if (netList) {
            for (const iface of netList) {
                if (iface.family === 'IPv4' && !iface.internal) {
                    return iface.address;
                }
            }
        }
    }
    return '127.0.0.1';
}
const localIp = getLocalIpAddress();
// Kamus MIME Types
const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.ts': 'application/typescript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf'
};
// Root directory proyek (satu tingkat di atas src/ jika dijalankan dari src/, atau root)
const projectRootDir = path.resolve(__dirname, '..');
// HTTP Static Server
const server = http.createServer((req, res) => {
    let reqUrl = (req.url || '/').split('?')[0];
    if (reqUrl === '/' || reqUrl === '') {
        reqUrl = '/index.html';
    }
    const safePath = path.normalize(decodeURIComponent(reqUrl)).replace(/^(\.\.[\/\\])+/, '');
    // Coba resolve dari project root directory terlebih dahulu
    let filePath = path.join(projectRootDir, safePath);
    if (!fs.existsSync(filePath)) {
        filePath = path.join(__dirname, safePath);
    }
    fs.stat(filePath, (err, stats) => {
        if (err || !stats || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
            res.end('404 Not Found: ' + reqUrl);
            return;
        }
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*'
        });
        const stream = fs.createReadStream(filePath);
        stream.pipe(res);
    });
});
server.listen(PORT, '0.0.0.0', () => {
    console.log('\n================================================================');
    console.log('🚀 ZANTOVA LOCAL SERVER (TYPESCRIPT) BERJALAN AKTIF!');
    console.log('================================================================');
    console.log(`💻 Laptop Presenter    : http://localhost:${PORT}/index.html`);
    console.log(`📱 Kamera HP Mahasiswa : http://${localIp}:${PORT}/audience-cam.html`);
    console.log(`💖 Misi Hati & Tanya   : http://${localIp}:${PORT}/audience-hearts.html`);
    console.log(`🎮 Remote Presenter    : http://${localIp}:${PORT}/presenter-remote.html`);
    console.log('================================================================\n');
});
// @ts-ignore
if (typeof module !== 'undefined' && module.exports) {
    // @ts-ignore
    module.exports = { server, getLocalIpAddress };
}
//# sourceMappingURL=server.js.map