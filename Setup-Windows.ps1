# Run from the extracted project; no previous project files are changed.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
function Confirm-Native($message) {
    if ($LASTEXITCODE -ne 0) { throw "$message (exit code: $LASTEXITCODE)" }
}
Write-Host "EduManage - Week 4 setup" -ForegroundColor Cyan
$root = $PSScriptRoot
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend"
$envFile = Join-Path $backend ".env"

if (-not (Get-Command node.exe -ErrorAction SilentlyContinue) -or -not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
    throw "Node.js and npm are required. Install Node.js 24, then run this script again."
}

# Reuse the user's Task 3 credentials locally without printing them.
if (-not (Test-Path $envFile)) {
    $task3 = Join-Path $root "..\..\Task-3\student-management-api\.env"
    $task4 = Join-Path $root "..\student-management-system\backend\.env"
    if (Test-Path $task3) {
        Copy-Item -LiteralPath $task3 -Destination $envFile
        Write-Host "Reused local Task 3 database settings (not displayed)."
    } elseif ((Test-Path $task4) -and (Resolve-Path $task4).Path -ne $envFile) {
        Copy-Item -LiteralPath $task4 -Destination $envFile
        Write-Host "Reused local Task 4 database settings (not displayed)."
    } else {
        Copy-Item -LiteralPath (Join-Path $backend ".env.example") -Destination $envFile
        throw "Open backend\.env and enter your existing local student_app MySQL password, then rerun setup. Do not share it in chat."
    }
}

$contents = [IO.File]::ReadAllText($envFile)
# Enforce a separate database, localhost server and known port only in this copy.
foreach ($line in @("DB_NAME=student_management_fullstack", "PORT=5000", "HOST=127.0.0.1")) {
    $key = ($line -split "=", 2)[0]
    $pattern = "(?m)^\s*" + [regex]::Escape($key) + "\s*=.*$"
    if ([regex]::IsMatch($contents, $pattern)) {
        $contents = [regex]::Replace($contents, $pattern, $line)
    } else {
        $contents = $contents.TrimEnd() + [Environment]::NewLine + $line + [Environment]::NewLine
    }
}
[IO.File]::WriteAllText($envFile, $contents, (New-Object System.Text.UTF8Encoding($false)))

$service = Get-Service -Name MySQL80 -ErrorAction SilentlyContinue
if ($service -and $service.Status -ne "Running") {
    throw "MySQL80 is stopped. Start it using Windows Services, then run setup again."
}

Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
Push-Location $backend
try {
    & npm.cmd ci --no-audit --no-fund
    Confirm-Native "Backend dependency installation failed"
    & node.exe utils/checkDb.js
    $databaseReady = $LASTEXITCODE -eq 0
} finally { Pop-Location }

if (-not $databaseReady) {
    $mysqlCommand = Get-Command mysql.exe -ErrorAction SilentlyContinue
    $mysql = if ($mysqlCommand) { $mysqlCommand.Source } else { Join-Path $env:ProgramFiles "MySQL\MySQL Server 8.0\bin\mysql.exe" }
    if (-not (Test-Path $mysql)) { throw "mysql.exe was not found. Add MySQL to PATH or use MySQL Workbench to run backend/database/schema.sql and the grant shown in README.md." }
    $schema = [IO.File]::ReadAllText((Join-Path $backend "database\schema.sql"))
    $grant = "GRANT SELECT, INSERT, UPDATE, DELETE ON student_management_fullstack.* TO 'student_app'@'localhost';"
    Write-Host "You will be prompted for your MySQL ROOT password locally." -ForegroundColor Yellow
    Write-Host "This creates the separate Task 4 schema if needed and grants student_app CRUD permissions."
    & $mysql -u root -p --execute="$schema`n$grant"
    Confirm-Native "MySQL setup failed. Verify the root password and existing student_app account"
    Push-Location $backend
    try {
        & node.exe utils/checkDb.js
        Confirm-Native "Application database connection failed. Check backend\.env"
    } finally { Pop-Location }
}

Write-Host "Installing and building React..." -ForegroundColor Cyan
Push-Location $frontend
try {
    & npm.cmd ci --no-audit --no-fund
    Confirm-Native "Frontend dependency installation failed"
    & npm.cmd run build
    Confirm-Native "Frontend production build failed"
} finally { Pop-Location }

Write-Host "Testing MySQL CRUD with a temporary synthetic record..." -ForegroundColor Cyan
Push-Location $backend
try {
    & npm.cmd run test:integration
    Confirm-Native "Database integration test failed"
} finally { Pop-Location }

Write-Host ""
Write-Host "Setup completed. Starting the application..." -ForegroundColor Green
& (Join-Path $root "Run-Windows.ps1")
