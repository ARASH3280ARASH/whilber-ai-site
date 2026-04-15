#Requires -Version 5.1
<#
.SYNOPSIS
  Start Next.js production server on port 3001 (IIS reverse proxy). Run from repo root on VPS.

.PARAMETER Port
  Default 3001 for IIS web.config targeting 3001.
#>
param([int]$Port = 3001)

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $root
$env:Path = "C:\Program Files\nodejs;" + $env:Path
$env:NODE_ENV = "production"
if (-not $env:NEXT_PUBLIC_SITE_URL) {
  $env:NEXT_PUBLIC_SITE_URL = "https://whilber-ai.com"
}

if (-not (Test-Path (Join-Path $root ".next\BUILD_ID"))) {
  Write-Host "No production build. Run: npm run build" -ForegroundColor Red
  exit 1
}

Write-Host "Starting Next.js on port $Port (NODE_ENV=production)..." -ForegroundColor Cyan
& node (Join-Path $root "node_modules\next\dist\bin\next") start -p $Port
