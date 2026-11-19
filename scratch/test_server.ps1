$serverProcess = Start-Process powershell -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "server.ps1" -PassThru
Start-Sleep -Seconds 2

try {
    $res = Invoke-WebRequest -Uri "http://localhost:5500/index.html" -UseBasicParsing -TimeoutSec 5
    Write-Host "HTTP Status:" $res.StatusCode
    Write-Host "Content-Type:" $res.Headers["Content-Type"]
    Write-Host "Server Response Length:" $res.RawContentLength
} catch {
    Write-Host "Server test failed:" $_.Exception.Message
} finally {
    if ($serverProcess -and -not $serverProcess.HasExited) {
        Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue
    }
}
