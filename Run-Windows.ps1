$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (-not (Test-Path "backend\.env") -or -not (Test-Path "frontend\dist\index.html")) {
    throw "First run Setup-Windows.ps1 to configure and build EduManage."
}
$listener = Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue
if ($listener) {
    throw "Port 5000 is already in use. Stop your old Task 3 or Task 4 server with Ctrl+C, then rerun this script."
}
Write-Host "Open http://127.0.0.1:5000 in your browser once the server is running." -ForegroundColor Green
Write-Host "Keep this terminal open. Press Ctrl+C when finished."
Push-Location backend
try {
    & npm.cmd start
    if ($LASTEXITCODE -ne 0) { throw "EduManage server did not start." }
} finally { Pop-Location }
