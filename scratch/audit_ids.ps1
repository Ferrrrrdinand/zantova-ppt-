$script = Get-Content -Raw "script.js"
$html = Get-Content -Raw "index.html"

$matches = [regex]::Matches($script, 'document\.getElementById\(["'']([^"'']+)["'']\)')
$ids = @()
foreach ($m in $matches) {
    $ids += $m.Groups[1].Value
}
$ids = $ids | Sort-Object -Unique

Write-Host "Total unique getElementById in script.js: $($ids.Count)"

$missing = @()
foreach ($id in $ids) {
    $pattern = 'id\s*=\s*["'']' + [regex]::Escape($id) + '["'']'
    if (-not ($html -match $pattern)) {
        $missing += $id
    }
}

Write-Host "Missing IDs in index.html ($($missing.Count)):"
foreach ($m in $missing) {
    Write-Host "  - $m"
}
