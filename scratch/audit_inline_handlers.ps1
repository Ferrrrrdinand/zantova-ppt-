$html = Get-Content -Raw "index.html"
$script = Get-Content -Raw "script.js"

$inlineMatches = [regex]::Matches($html, 'on[a-z]+\s*=\s*["'']([^"'']+)["'']')
$calledFuncs = @()

foreach ($m in $inlineMatches) {
    $code = $m.Groups[1].Value
    $funcMatches = [regex]::Matches($code, '([a-zA-Z0-9_\$]+)\s*\(')
    foreach ($fm in $funcMatches) {
        $calledFuncs += $fm.Groups[1].Value
    }
}

$calledFuncs = $calledFuncs | Sort-Object -Unique

Write-Host "Found inline handler function calls in index.html ($($calledFuncs.Count)):"
foreach ($fn in $calledFuncs) {
    # Check if window.$fn is defined or if it is built-in (alert, confirm, etc.)
    $isWindowExport = $script -match ('window\.' + [regex]::Escape($fn) + '\s*=')
    $isLocalFunc = $script -match ('function\s+' + [regex]::Escape($fn) + '\s*\(')
    Write-Host "  - $fn : windowExport=$isWindowExport, localFunc=$isLocalFunc"
}
