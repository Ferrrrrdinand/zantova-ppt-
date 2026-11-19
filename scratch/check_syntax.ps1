$errors = @()
$tokens = @()
$ast = [System.Management.Automation.Language.Parser]::ParseFile('F:\Save VS Code\ZANTOVA PPT\server.ps1', [ref]$tokens, [ref]$errors)
foreach ($t in $tokens) {
    if ($t.Kind -eq 'StringLiteral' -or $t.Kind -eq 'StringExpandable') {
        Write-Host "String at Line $($t.Extent.StartLineNumber): $($t.Text)"
    }
}
Write-Host "Errors: $($errors.Count)"
foreach ($e in $errors) {
    Write-Host "Err: Line $($e.Extent.StartLineNumber), Col $($e.Extent.StartColumnNumber): $($e.Message)"
}
