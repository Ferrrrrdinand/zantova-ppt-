$subFiles = @("audience-cam.html", "audience-hearts.html", "presenter-remote.html")

foreach ($sub in $subFiles) {
    $content = Get-Content -Raw $sub
    $matches = [regex]::Matches($content, '(?:src|href)\s*=\s*["'']([^"'':#][^"'']*)["'']')
    $missing = @()
    foreach ($m in $matches) {
        $val = $m.Groups[1].Value
        if ($val -notmatch '^(http|https|data|mailto|tel|javascript):') {
            $cleanPath = $val.Split('?')[0].Split('#')[0]
            if ($cleanPath.Trim() -eq "") { continue }
            $fullPath = Join-Path "f:\Save VS Code\ZANTOVA PPT" $cleanPath
            if (-not (Test-Path $fullPath)) {
                $missing += $cleanPath
            }
        }
    }
    Write-Host "$sub : missing files = $($missing.Count)"
    foreach ($m in $missing) { Write-Host "   -> $m" }
}
