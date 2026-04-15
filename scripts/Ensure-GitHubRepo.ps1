#Requires -Version 5.1
<#
.SYNOPSIS
  Creates github.com/ARASH3280ARASH/whilber-ai-site if it does not exist (requires API token).

.DESCRIPTION
  Uses GH_TOKEN or GITHUB_TOKEN (classic PAT with "repo" scope, or fine-grained with Contents+Metadata read/write).
  Creates a public repository under the authenticated account. The account must be ARASH3280ARASH or the remote URL must be updated to match the token owner.
#>
param(
  [string] $Owner = "ARASH3280ARASH",
  [string] $Name = "whilber-ai-site"
)
$ErrorActionPreference = "Stop"
$token = $env:GH_TOKEN
if (-not $token) { $token = $env:GITHUB_TOKEN }
if (-not $token) {
  Write-Host "No GH_TOKEN or GITHUB_TOKEN set; skipping API repo creation."
  exit 0
}

$headers = @{
  Authorization = "Bearer $token"
  Accept          = "application/vnd.github+json"
  "X-GitHub-Api-Version" = "2022-11-28"
}

$check = "https://api.github.com/repos/$Owner/$Name"
try {
  Invoke-RestMethod -Uri $check -Headers $headers -Method Get -TimeoutSec 30 | Out-Null
  Write-Host "Repository $Owner/$Name already exists."
  exit 0
} catch {
  $code = $_.Exception.Response.StatusCode.value__
  if ($code -ne 404) { throw $_ }
}

$body = @{
  name        = $Name
  description = "Whilber-AI: Persian RTL site — AI/ML services, LLM, MLOps, data, blog, admin (Next.js 15)."
  private     = $false
  auto_init   = $false
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Headers $headers -Method Post -Body $body -ContentType "application/json" -TimeoutSec 60
Write-Host "Created https://github.com/$Owner/$Name"
