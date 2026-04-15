#Requires -Version 5.1
<#
.SYNOPSIS
  Build, lint, and smoke checks for Whilber-AI. Writes a timestamped report under logs/reports/.

.PARAMETER ProjectRoot
  Path to repo root (folder with package.json). Default: parent of scripts/.

.PARAMETER SkipBuild
  Skip npm run build (faster if you just re-test).

.PARAMETER HttpPort
  If set, probe http://127.0.0.1:PORT/ after checks (expects Next running).

.EXAMPLE
  .\Run-DeploymentChecks.ps1
  .\Run-DeploymentChecks.ps1 -HttpPort 3001
  .\Run-DeploymentChecks.ps1 -ProjectRoot C:\apps\whilber-ai -HttpPort 3001
#>
param(
  [string]$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path,
  [switch]$SkipBuild,
  [int]$HttpPort = 0
)

$ErrorActionPreference = "Continue"
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$reportDir = Join-Path $ProjectRoot "logs\reports"
New-Item -ItemType Directory -Force -Path $reportDir | Out-Null
$reportFile = Join-Path $reportDir "deployment-check-$stamp.txt"
New-Item -ItemType File -Path $reportFile -Force | Out-Null

function Add-Line($s) {
  Write-Host $s
  Add-Content -LiteralPath $reportFile -Value $s -Encoding utf8
}

Add-Line "=== Whilber-AI deployment check ==="
Add-Line "UTC: $([DateTime]::UtcNow.ToString('o'))"
Add-Line "Local: $(Get-Date -Format 'o')"
Add-Line "ProjectRoot: $ProjectRoot"
Add-Line "Machine: $env:COMPUTERNAME"
Add-Line "User: $env:USERNAME"
Add-Line ""

$pkg = Join-Path $ProjectRoot "package.json"
if (-not (Test-Path $pkg)) {
  Add-Line "ERROR: package.json not found at $ProjectRoot"
  exit 1
}

Push-Location $ProjectRoot
try {
  $env:Path = "C:\Program Files\nodejs;" + $env:Path
  Add-Line "--- node / npm ---"
  Add-Line "$(node -v 2>&1)"
  Add-Line "$(npm -v 2>&1)"
  Add-Line ""

  Add-Line "--- .env present ---"
  Add-Line ("Test-Path .env: " + (Test-Path ".env"))
  Add-Line ""

  if (-not $SkipBuild) {
    Add-Line "--- npm run build ---"
    npm run build 2>&1 | ForEach-Object { Add-Line $_ }
    $buildExit = $LASTEXITCODE
    Add-Line "npm run build exit code: $buildExit"
    if ($buildExit -ne 0) { Add-Line "BUILD FAILED" }
    Add-Line ""
  }

  Add-Line "--- .next production artifact ---"
  $bid = Join-Path $ProjectRoot ".next\BUILD_ID"
  Add-Line ("BUILD_ID exists: " + (Test-Path $bid))
  if (Test-Path $bid) { Add-Line ("BUILD_ID: " + (Get-Content $bid -Raw).Trim()) }
  Add-Line ""

  Add-Line "--- npm run lint ---"
  npm run lint 2>&1 | ForEach-Object { Add-Line $_ }
  Add-Line "lint exit code: $LASTEXITCODE"
  Add-Line ""

  if ($HttpPort -gt 0) {
    Add-Line "--- HTTP probe 127.0.0.1:$HttpPort ---"
    try {
      $r = Invoke-WebRequest -Uri "http://127.0.0.1:$HttpPort/" -UseBasicParsing -TimeoutSec 15
      Add-Line "Status: $($r.StatusCode) $($r.StatusDescription)"
      Add-Line "Content-Length: $($r.RawContentLength)"
    }
    catch {
      Add-Line "HTTP probe FAILED: $($_.Exception.Message)"
    }
    Add-Line ""
  }

  Add-Line "--- IIS web.config hint (if path exists) ---"
  $wc = "C:\sites\whilber-ai\web.config"
  if (Test-Path $wc) {
    Add-Line "Found: $wc"
    Select-String -Path $wc -Pattern "127.0.0.1:\d+" -AllMatches | ForEach-Object { Add-Line $_.Line.Trim() }
  }
  else {
    Add-Line "No $wc on this machine (OK if not Windows IIS host)."
  }
  Add-Line ""

  Add-Line "=== END Report file: $reportFile ==="
}
finally {
  Pop-Location
}

Write-Host "`nReport saved: $reportFile" -ForegroundColor Green
exit 0
