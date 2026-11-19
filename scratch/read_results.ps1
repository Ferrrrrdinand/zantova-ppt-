$out = & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --allow-file-access-from-files --virtual-time-budget=6000 --dump-dom "file:///F:/Save%20VS%20Code/ZANTOVA%20PPT/scratch/test_harness.html"
$m = [regex]::Match($out, '<pre id="test-results">([\s\S]*?)</pre>')
if ($m.Success) {
    Write-Host ($m.Groups[1].Value -replace '<br>', "`n")
} else {
    Write-Host "Tag not found in DOM dump"
}
