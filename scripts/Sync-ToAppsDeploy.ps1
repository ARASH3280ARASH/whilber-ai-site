#Requires -Version 5.1
<#
.SYNOPSIS
  Copy latest site from this repo folder to C:\apps\whilber-ai (IIS deploy path).
  Skips node_modules, .next, .git — does NOT overwrite destination .env.

.EXAMPLE
  # Run from repo root or scripts\ (Administrator not required)
  .\scripts\Sync-ToAppsDeploy.ps1
  .\scripts\Sync-ToAppsDeploy.ps1 -Destination "D:\sites\whilber-ai"
#>
param(
  [string]$Destination = "C:\apps\whilber-ai"
)

$src = Resolve-Path (Join-Path $PSScriptRoot "..")
if (-not (Test-Path (Join-Path $src "package.json"))) {
  throw "package.json not found above scripts folder."
}
New-Item -ItemType Directory -Force -Path $Destination | Out-Null

Write-Host "Copying:`n  $src`n  -> $Destination" -ForegroundColor Cyan
robocopy $src $Destination /E /R:2 /W:2 /NFL /NDL /NJH /NJS `
  /XD node_modules .next .git coverage `
  /XF .env

$code = $LASTEXITCODE
if ($code -ge 8) {
  Write-Host "robocopy failed with exit $code" -ForegroundColor Red
  exit $code
}
Write-Host "robocopy OK (exit $code). Files copied; .env on server was not replaced." -ForegroundColor Green
Write-Host "Next on server: cd $Destination; npm ci; npx prisma generate; npx prisma db push; npm run build; pm2 restart whilber-ai" -ForegroundColor Yellow
