#Requires -Version 5.1
<#
.SYNOPSIS
  Smoke-test HTTPS, security headers, and SEO endpoints for production (Cloudflare + IIS + Next).

.PARAMETER BaseUrl
  Canonical site URL, e.g. https://whilber-ai.com
#>
param(
  [Parameter(Mandatory = $false)]
  [string]$BaseUrl = "https://whilber-ai.com"
)

$ErrorActionPreference = "Stop"
$u = $BaseUrl.TrimEnd("/")

function Test-Get([string]$Path, [string]$Description) {
  $url = "$u$Path"
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -MaximumRedirection 5 -TimeoutSec 30
    $ok = $r.StatusCode -ge 200 -and $r.StatusCode -lt 400
    if ($ok) {
      Write-Host "[OK] $Description ($url) -> $($r.StatusCode)" -ForegroundColor Green
    }
    else {
      Write-Host "[WARN] $Description ($url) -> $($r.StatusCode)" -ForegroundColor Yellow
    }
    return $r
  }
  catch {
    Write-Host "[FAIL] $Description ($url) $($_.Exception.Message)" -ForegroundColor Red
    return $null
  }
}

Write-Host "Probing $u ..." -ForegroundColor Cyan

$indexRes = Test-Get "/" "Homepage"
if ($indexRes) {
  if ($u.StartsWith("https://")) {
    $sts = $indexRes.Headers["Strict-Transport-Security"]
    if ($sts) {
      Write-Host "       Strict-Transport-Security: $sts" -ForegroundColor Gray
    }
    else {
      Write-Host "       (no Strict-Transport-Security: set NEXT_PUBLIC_SITE_URL=https://... and rebuild)" -ForegroundColor Yellow
    }
  }
}

$null = Test-Get "/robots.txt" "robots.txt"
$null = Test-Get "/sitemap.xml" "sitemap.xml"
$null = Test-Get "/manifest.webmanifest" "Web manifest"
$null = Test-Get "/rss.xml" "RSS feed"

Write-Host "Done." -ForegroundColor Cyan
