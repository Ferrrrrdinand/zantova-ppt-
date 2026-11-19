$html = Get-Content -Raw "index.html"

# Find all src and href attributes
$matches = [regex]::Matches($html, '(?:src|href)\s*=\s*["'']([^"'':#][^"'']*)["'']')

$files = @()
foreach ($m in $matches) {
    $val = $m.Groups[1].Value
    # Skip mailto, tel, javascript, http, data:
    if ($val -notmatch '^(http|https|data|mailto|tel|javascript):') {
        $files += $val
    }
}

$files = $files | Sort-Object -Unique

Write-Host "Checking local referenced files in index.html ($($files.Count))..."

$missing = @()
foreach ($f in $files) {
    $cleanPath = $f.Split('?')[0].Split('#')[0]
    if ($cleanPath.Trim() -eq "") { continue }
    
    $fullPath = Join-Path "f:\Save VS Code\ZANTOVA PPT" $cleanPath
    if (-not (Test-Path $fullPath)) {
        $missing += $cleanPath
        Write-Host "MISSING: $cleanPath"
    }
}

Write-Host "Done. Missing files count: $($missing.Count)"
