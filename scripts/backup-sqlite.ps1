# Backs up the SQLite file used by Prisma. Schedule with Task Scheduler on Windows Server.
param(
  [string]$ProjectRoot = (Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)),
  [string]$BackupRoot = "C:\backups\whilber-ai"
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path $BackupRoot | Out-Null

$dbRel = "prisma\dev.db"
$envFile = Join-Path $ProjectRoot ".env"
if (Test-Path $envFile) {
  foreach ($line in Get-Content $envFile) {
    if ($line -match '^\s*DATABASE_URL\s*=\s*"(file:[^"]+)"') {
      $raw = $Matches[1]
      if ($raw -match '^file:\./(.+)$') {
        $dbRel = Join-Path "prisma" ($Matches[1] -replace '/', '\')
      }
      elseif ($raw -match '^file:(/.+\.db)$') {
        $dbRel = $Matches[1]
      }
      break
    }
  }
}

$dbPath = if ([System.IO.Path]::IsPathRooted($dbRel)) { $dbRel } else { Join-Path $ProjectRoot $dbRel }
if (-not (Test-Path $dbPath)) {
  Write-Error "Database file not found: $dbPath"
}

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$dest = Join-Path $BackupRoot "db-$stamp.sqlite"
Copy-Item -LiteralPath $dbPath -Destination $dest -Force
Write-Host "Backed up to $dest"

# Optional: remove backups older than 30 days
Get-ChildItem $BackupRoot -Filter "db-*.sqlite" |
  Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } |
  Remove-Item -Force
