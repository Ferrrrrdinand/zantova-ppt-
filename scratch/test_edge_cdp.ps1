# Launch Edge with remote debugging
$edgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$profileDir = Join-Path $env:TEMP "edge_cdp_profile_$([System.Guid]::NewGuid().ToString('N'))"

$process = Start-Process -FilePath $edgePath -ArgumentList @(
    "--headless=new",
    "--remote-debugging-port=9222",
    "--user-data-dir=`"$profileDir`"",
    "--allow-file-access-from-files",
    "--disable-web-security",
    "file:///F:/Save%20VS%20Code/ZANTOVA%20PPT/index.html"
) -PassThru

Start-Sleep -Seconds 3

try {
    # Query targets
    $res = Invoke-RestMethod -Uri "http://127.0.0.1:9222/json"
    $wsUrl = $res[0].webSocketDebuggerUrl
    Write-Host "Connected to Edge CDP at: $wsUrl"

    $ws = New-Object System.Net.WebSockets.ClientWebSocket
    $ct = [System.Threading.CancellationToken]::None
    $task = $ws.ConnectAsync([System.Uri]$wsUrl, $ct)
    $task.Wait()

    # Function to send CDP command
    function Send-Cdp($ws, $id, $method, $params) {
        $msgObj = @{ id = $id; method = $method; params = $params }
        $json = ConvertTo-Json $msgObj -Compress
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $segment = [System.ArraySegment[byte]]::new($bytes)
        $ws.SendAsync($segment, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [System.Threading.CancellationToken]::None).Wait()
    }

    # Enable Console & Runtime
    Send-Cdp $ws 1 "Console.enable" @{}
    Send-Cdp $ws 2 "Runtime.enable" @{}

    # Buffer for messages
    $buffer = [byte[]]::new(65536)
    $endTime = (Get-Date).AddSeconds(5)

    $allLogs = @()

    while ((Get-Date) -lt $endTime) {
        $segment = [System.ArraySegment[byte]]::new($buffer)
        $recvTask = $ws.ReceiveAsync($segment, [System.Threading.CancellationToken]::None)
        if ($recvTask.Wait(1000)) {
            $result = $recvTask.Result
            if ($result.Count -gt 0) {
                $receivedText = [System.Text.Encoding]::UTF8.GetString($buffer, 0, $result.Count)
                $allLogs += $receivedText
            }
        }
    }

    # Evaluate some JS
    Send-Cdp $ws 10 "Runtime.evaluate" @{
        expression = "JSON.stringify({ title: document.title, totalSlides: document.querySelectorAll('.presentation-slide').length, activeSlide: document.querySelector('.presentation-slide.active')?.getAttribute('data-title'), isZantovaSyncReady: typeof window.ZantovaSync !== 'undefined' })"
        returnByValue = $true
    }

    $segment = [System.ArraySegment[byte]]::new($buffer)
    $recvTask = $ws.ReceiveAsync($segment, [System.Threading.CancellationToken]::None)
    if ($recvTask.Wait(3000)) {
        $result = $recvTask.Result
        $evalRes = [System.Text.Encoding]::UTF8.GetString($buffer, 0, $result.Count)
        Write-Host "Eval result: $evalRes"
    }

    Write-Host "=== CAPTURED LOGS ==="
    foreach ($log in $allLogs) {
        if ($log -match '"method":"(Console\.messageAdded|Runtime\.consoleAPICalled|Runtime\.exceptionThrown)"') {
            Write-Host $log
        }
    }

} finally {
    if ($process -and -not $process.HasExited) {
        $process.Kill()
    }
    Remove-Item -Path $profileDir -Recurse -Force -ErrorAction SilentlyContinue
}
