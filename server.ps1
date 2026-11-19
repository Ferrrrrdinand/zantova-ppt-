<#
==============================================================================
ZANTOVA LOCAL OFFLINE PRESENTATION SERVER (POWERSHELL EDITION)
==============================================================================
Server HTTP lokal mandiri tanpa perlu instalasi Node.js tambahan.
Dijalankan secara otomatis saat start-server.bat diklik jika Node.js belum ada.
==============================================================================
#>

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$PORT = 5500
$ROOT = $PSScriptRoot

# Cari alamat IP Wi-Fi lokal
function Get-LocalIp {
    $ip = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi*','Ethernet*' -ErrorAction SilentlyContinue |
           Where-Object { $_.IPAddress -notlike '169.254*' -and $_.IPAddress -ne '127.0.0.1' } |
           Select-Object -First 1).IPAddress
    if (-not $ip) {
        $ip = '127.0.0.1'
    }
    return $ip
}

$localIp = Get-LocalIp

$MIME_TYPES = @{
    '.html'  = 'text/html; charset=UTF-8'
    '.css'   = 'text/css; charset=UTF-8'
    '.js'    = 'application/javascript; charset=UTF-8'
    '.json'  = 'application/json; charset=UTF-8'
    '.png'   = 'image/png'
    '.jpg'   = 'image/jpeg'
    '.jpeg'  = 'image/jpeg'
    '.gif'   = 'image/gif'
    '.svg'   = 'image/svg+xml'
    '.ico'   = 'image/x-icon'
    '.webp'  = 'image/webp'
    '.mp4'   = 'video/mp4'
    '.webm'  = 'video/webm'
    '.woff2' = 'font/woff2'
    '.woff'  = 'font/woff'
    '.ttf'   = 'font/ttf'
}

# Cari port yang tersedia (mulai dari 5500 hingga 5510)
$started = $false
for ($p = $PORT; $p -le 5510; $p++) {
    $listener = New-Object System.Net.HttpListener
    $testPrefixes = @("http://localhost:$p/", "http://127.0.0.1:$p/")
    if ($localIp -ne '127.0.0.1') {
        $testPrefixes += "http://${localIp}:$p/"
    }
    foreach ($pre in $testPrefixes) {
        try { $listener.Prefixes.Add($pre) } catch {}
    }
    try {
        $listener.Start()
        $PORT = $p
        $started = $true
        break
    } catch {
        try {
            $listener.Close()
            $listener = New-Object System.Net.HttpListener
            $listener.Prefixes.Add("http://localhost:$p/")
            $listener.Prefixes.Add("http://127.0.0.1:$p/")
            $listener.Start()
            $PORT = $p
            $started = $true
            break
        } catch {
            try { $listener.Close() } catch {}
        }
    }
}

if (-not $started) {
    Write-Host "[ERROR] Tidak dapat membuka port 5500-5510. Pastikan tidak ada firewall yang memblokir." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "[OK] ZANTOVA LOCAL SERVER (POWERSHELL) BERJALAN AKTIF!" -ForegroundColor Green
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "[LAPTOP] Laptop Presenter      : http://localhost:$PORT/index.html" -ForegroundColor White
Write-Host "[KAMERA] Kamera HP Mahasiswa  : http://${localIp}:$PORT/audience-cam.html" -ForegroundColor Yellow
Write-Host "[MISI]   Misi Hati & Tanya   : http://${localIp}:$PORT/audience-hearts.html" -ForegroundColor Magenta
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "Tekan [Ctrl + C] untuk menghentikan server.`n" -ForegroundColor DarkGray

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response

        $urlPath = $req.Url.AbsolutePath
        if ($urlPath -eq "/" -or $urlPath -eq "") {
            $urlPath = "/index.html"
        }

        # Decode URL
        $decoded = [System.Uri]::UnescapeDataString($urlPath).TrimStart('/')
        $filePath = [System.IO.Path]::Combine($ROOT, $decoded)

        if ([System.IO.File]::Exists($filePath)) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($MIME_TYPES.ContainsKey($ext)) { $MIME_TYPES[$ext] } else { 'application/octet-stream' }

            $res.ContentType = $contentType
            $res.StatusCode = 200
            $res.AddHeader('Access-Control-Allow-Origin', '*')

            try {
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            } catch {}
        } else {
            $res.StatusCode = 404
            $res.ContentType = 'text/plain; charset=UTF-8'
            $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
            $res.ContentLength64 = $msg.Length
            $res.OutputStream.Write($msg, 0, $msg.Length)
        }

        try {
            $res.Close()
        } catch {}
    }
} finally {
    if ($listener -and $listener.IsListening) {
        $listener.Stop()
        $listener.Close()
    }
}
