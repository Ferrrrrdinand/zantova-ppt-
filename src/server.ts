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
const http: typeof import('http') = require('http');
// @ts-ignore
const fs: typeof import('fs') = require('fs');
// @ts-ignore
const path: typeof import('path') = require('path');
// @ts-ignore
const os: typeof import('os') = require('os');

const PORT: number = 5500;

// Cari alamat IP Wi-Fi lokal laptop
function getLocalIpAddress(): string {
    const interfaces: NodeJS.Dict<import('os').NetworkInterfaceInfo[]> = os.networkInterfaces();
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

const localIp: string = getLocalIpAddress();

// Kamus MIME Types
const MIME_TYPES: Record<string, string> = {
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
const projectRootDir: string = path.resolve(__dirname, '..');

// HTTP Static Server
const server: import('http').Server = http.createServer((req: import('http').IncomingMessage, res: import('http').ServerResponse): void => {
    let reqUrl: string = (req.url || '/').split('?')[0];
    if (reqUrl === '/' || reqUrl === '') {
        reqUrl = '/index.html';
    }

    const safePath: string = path.normalize(decodeURIComponent(reqUrl)).replace(/^(\.\.[\/\\])+/, '');
    
    // Coba resolve dari project root directory terlebih dahulu
    let filePath: string = path.join(projectRootDir, safePath);
    if (!fs.existsSync(filePath)) {
        filePath = path.join(__dirname, safePath);
    }

    fs.stat(filePath, (err: NodeJS.ErrnoException | null, stats?: import('fs').Stats): void => {
        if (err || !stats || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
            res.end('404 Not Found: ' + reqUrl);
            return;
        }

        const ext: string = path.extname(filePath).toLowerCase();
        const contentType: string = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, {
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*'
        });

        const stream: import('fs').ReadStream = fs.createReadStream(filePath);
        stream.pipe(res);
    });
});

server.listen(PORT, '0.0.0.0', (): void => {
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
