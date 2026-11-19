$lines = Get-Content "script.js"
$html = Get-Content -Raw "index.html"

Write-Host "Auditing addEventListener calls in script.js..."

for ($i = 0; $i -lt $lines.Length; $i++) {
    $line = $lines[$i]
    if ($line -match '([a-zA-Z0-9_\$]+)\.addEventListener\(') {
        $varName = $matches[1]
        $lineNum = $i + 1
        
        # Skip window, document, etc.
        if ($varName -in @('window', 'document', 'self', 'globalThis', 'btn', 'item', 'el', 'element', 'dot', 'card', 'tab', 'tag', 'slide', 'btnEl', 'colorBtn', 'input', 'node', 'checkbox', 'button', 'zone', 'chip', 'pill', 'opt', 'icon', 'link', 'col', 'row', 'box', 'tr', 'td', 'th', 'toggle', 'target', 'form', 'label', 's', 'd', 'e')) {
            continue
        }
        
        # Check previous 10 lines for "if ($varName)"
        $hasGuard = $false
        $start = [Math]::Max(0, $i - 12)
        for ($j = $start; $j -lt $i; $j++) {
            if ($lines[$j] -match "if\s*\(\s*$([regex]::Escape($varName))(\s*&&|\s*\))") {
                $hasGuard = $true
                break
            }
        }
        
        if (-not $hasGuard) {
            # Find declaration of $varName
            $decl = ""
            for ($k = 0; $k -lt $i; $k++) {
                if ($lines[$k] -match "(const|let|var)\s+$([regex]::Escape($varName))\s*=\s*(.*);") {
                    $decl = $matches[2]
                }
            }
            Write-Host "Line $lineNum : $varName.addEventListener | Decl: $decl"
        }
    }
}
