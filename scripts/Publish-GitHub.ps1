#Requires -Version 5.1
<#
.SYNOPSIS
  Pushes this repository to origin after you create the GitHub repo (if it does not exist yet).

.DESCRIPTION
  Opens the new-repository page with the suggested name, then runs a normal git push so
  Git Credential Manager or your browser login can supply credentials. No token is stored in the remote URL.
#>
param()
$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot

$createUrl = "https://github.com/new?name=whilber-ai-site&visibility=public"
Write-Host "If the repo is not created yet, use this link (then return here):"
Write-Host $createUrl
Write-Host ""
& "$PSScriptRoot\Ensure-GitHubRepo.ps1"
Write-Host "Pushing branch main to origin..."
git push -u origin main
