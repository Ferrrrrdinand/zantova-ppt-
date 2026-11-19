$html = Get-Content -Raw "index.html"
$idsToCheck = @(
  'fxBtnLaser','fxBtnSpotlight','fxBtnDraw','fxBtnClearDraw','fxBtnLoupe','fxBtnHype','fxBtnBlackout','fxBtnTransition',
  'toggleSpotlight','toggleDraw','triggerHype','toggleBlackout','toggleLaser','toggleSound','toggleAutoplay','openGrid',
  'openHelp','toggleFullscreen','closePresentation','closeGridBtn','closeGridBackdrop','closeHelpBtn','closeHelpBackdrop',
  'deckMainVideo','presentation','btnOpenAuthModal','btnWebOpenAuthModal','btnSubmitPresenterLogin','btnCancelAuthModal',
  'btnClosePresenterModal','btnLogoutPresenter','btnSimulateQuestion','webBtnSimulateQuestion','btnClearQuestions',
  'webBtnClearQuestions','closeRemoteModalBtn','closeRemoteBackdrop','btnCloseQrHostModal','pptSystemRuntime','webSystemRuntime'
)

$missing = @()
foreach ($id in $idsToCheck) {
  $pattern = 'id\s*=\s*["'']' + [regex]::Escape($id) + '["'']'
  if (-not ($html -match $pattern)) {
    $missing += $id
    Write-Host "NOT FOUND: $id"
  }
}
Write-Host "Done. Missing count: $($missing.Count)"
