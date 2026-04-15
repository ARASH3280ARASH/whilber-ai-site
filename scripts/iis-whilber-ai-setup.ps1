#Requires -RunAsAdministrator
<#
.SYNOPSIS
  IIS for whilber-ai.com + www — reverse proxy to Next.js (default port 3000).
  Run ON THE VPS (Administrator PowerShell).

.PARAMETER PfxPath / PfxPassword
  Cloudflare Origin (or other) cert as .pfx for HTTPS. Omit for HTTP-only pass.
#>
param(
  [string]$SitePhysicalPath = "C:\sites\whilber-ai",
  [int]$NextJsListenPort = 3000,
  [string]$PfxPath = "",
  [SecureString]$PfxPassword = $null,
  [ValidateSet("apex", "www", "none")]
  [string]$CanonicalHost = "www"
)

$ErrorActionPreference = "Stop"
$SiteName = "whilber-ai"
$IisAppId = "{4dc3e181-e14b-4a21-b022-59fc669b0914}"

function Write-Step($m) { Write-Host "`n=== $m ===" -ForegroundColor Cyan }

Write-Step "Step 0 - Admin check"
if (-not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
  throw "Run PowerShell as Administrator."
}
Write-Host "OK. OS build: $([System.Environment]::OSVersion.Version)"

Write-Step "Step 1 - Install IIS Windows Client or Server"
if (-not (Get-Service W3SVC -ErrorAction SilentlyContinue)) {
  if (Get-Command Install-WindowsFeature -ErrorAction SilentlyContinue) {
    Write-Host "Using Install-WindowsFeature (Server)..."
    Install-WindowsFeature Web-Server, Web-WebServer, Web-Common-Http, Web-Default-Doc, Web-Dir-Browsing, Web-Http-Errors, Web-Static-Content, Web-Http-Logging, Web-Request-Monitor, Web-Http-Tracing, Web-Filtering, Web-Mgmt-Console -IncludeManagementTools
  }
  else {
    Write-Host "Using Enable-WindowsOptionalFeature (Client/Win11)..."
    @(
      "IIS-WebServerRole", "IIS-WebServer", "IIS-CommonHttpFeatures", "IIS-HttpErrors",
      "IIS-HttpLogging", "IIS-RequestFiltering", "IIS-StaticContent", "IIS-DefaultDocument",
      "IIS-DirectoryBrowsing", "IIS-WebServerManagementTools", "IIS-ManagementConsole"
    ) | ForEach-Object {
      $st = Get-WindowsOptionalFeature -Online -FeatureName $_ -ErrorAction SilentlyContinue
      if ($st -and $st.State -ne "Enabled") {
        Enable-WindowsOptionalFeature -Online -FeatureName $_ -NoRestart -All | Out-Null
      }
    }
  }
  Start-Service W3SVC
}
Get-Service W3SVC | Format-List Name, Status, StartType

Write-Step "Step 2 - List existing IIS sites"
Import-Module WebAdministration -ErrorAction Stop
Get-Website | ForEach-Object {
  $bn = (Get-WebBinding -Name $_.Name | ForEach-Object { "$($_.protocol) $($_.bindingInformation)" }) -join " | "
  "$($_.Name) | $($_.State) | $bn"
}

Write-Step "Step 3 - URL Rewrite and ARR"
$rewriteDll = "${env:ProgramFiles}\IIS\Rewrite\rewrite.dll"
$arrDll = "${env:ProgramFiles}\IIS\Application Request Routing\arr.dll"
$rewriteMsi = "$env:TEMP\rewrite_amd64_en-US.msi"
$arrMsi = "$env:TEMP\requestRouter_amd64.msi"
if (-not (Test-Path $rewriteDll)) {
  Write-Host "Downloading URL Rewrite 2.1..."
  # Microsoft rotated CDN paths; older GUIDs return 404
  Invoke-WebRequest -Uri "https://download.microsoft.com/download/1/2/8/128E2E22-C1B9-44A4-BE2A-5859ED1D4592/rewrite_amd64_en-US.msi" -OutFile $rewriteMsi -UseBasicParsing
  Start-Process msiexec.exe -ArgumentList "/i `"$rewriteMsi`" /qn" -Wait -NoNewWindow
}
if (-not (Test-Path $arrDll)) {
  Write-Host "Downloading ARR 3.0..."
  Invoke-WebRequest -Uri "https://download.microsoft.com/download/e/9/8/e9849d6a-020e-47e4-9fd0-a023e99b54eb/requestRouter_amd64.msi" -OutFile $arrMsi -UseBasicParsing
  Start-Process msiexec.exe -ArgumentList "/i `"$arrMsi`" /qn" -Wait -NoNewWindow
}
try {
  Set-WebConfigurationProperty -PSPath "MACHINE/WEBROOT/APPHOST" -Filter "system.webServer/proxy" -Name "enabled" -Value "True"
  Write-Host "ARR proxy enabled."
}
catch { Write-Host "ARR proxy toggle: $($_.Exception.Message) (may need IIS restart after ARR install)." -ForegroundColor Yellow }
iisreset /noforce 2>$null | Out-Null
Start-Sleep -Seconds 2

Write-Step "Step 4 - Physical path and web.config reverse proxy"
New-Item -ItemType Directory -Force -Path $SitePhysicalPath | Out-Null
# Single-quoted here-string so {R:1} and $ are not parsed by PowerShell
$webConfig = @'
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="ReverseProxyToNext" stopProcessing="true">
          <match url="(.*)" />
          <action type="Rewrite" url="http://127.0.0.1:__PORT__/{R:1}" />
        </rule>
      </rules>
    </rewrite>
    <httpProtocol>
      <customHeaders>
        <remove name="X-Powered-By" />
      </customHeaders>
    </httpProtocol>
  </system.webServer>
</configuration>
'@
$webConfig = $webConfig.Replace("__PORT__", [string]$NextJsListenPort)
Set-Content -Path (Join-Path $SitePhysicalPath "web.config") -Value $webConfig -Encoding UTF8

Write-Step "Step 5 - IIS site whilber-ai HTTP bindings on port 80"
if (Get-Website -Name $SiteName -ErrorAction SilentlyContinue) {
  Stop-Website -Name $SiteName -ErrorAction SilentlyContinue
  Get-WebBinding -Name $SiteName | ForEach-Object {
    Remove-WebBinding -Name $SiteName -BindingInformation $_.bindingInformation -Protocol $_.protocol -ErrorAction SilentlyContinue
  }
  Set-ItemProperty "IIS:\Sites\$SiteName" -Name physicalPath -Value $SitePhysicalPath
  New-WebBinding -Name $SiteName -Protocol http -Port 80 -HostHeader "whilber-ai.com" -IPAddress "*"
  New-WebBinding -Name $SiteName -Protocol http -Port 80 -HostHeader "www.whilber-ai.com" -IPAddress "*"
}
else {
  New-Website -Name $SiteName -PhysicalPath $SitePhysicalPath -Port 80 -HostHeader "whilber-ai.com" -ApplicationPool "DefaultAppPool"
  New-WebBinding -Name $SiteName -Protocol http -Port 80 -HostHeader "www.whilber-ai.com" -IPAddress "*"
}
Start-Website -Name $SiteName
Get-WebBinding -Name $SiteName | Format-Table protocol, bindingInformation -AutoSize

Write-Step "Step 6 - Firewall TCP 80 and 443"
$rules = @(
  @{ Name = "Whilber HTTP 80"; Port = 80 },
  @{ Name = "Whilber HTTPS 443"; Port = 443 }
)
foreach ($r in $rules) {
  if (-not (Get-NetFirewallRule -DisplayName $r.Name -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -DisplayName $r.Name -Direction Inbound -Action Allow -Protocol TCP -LocalPort $r.Port | Out-Null
  }
}
Get-NetFirewallRule -DisplayName "Whilber*" -ErrorAction SilentlyContinue | Format-Table DisplayName, Enabled, Direction -AutoSize

Write-Step "Step 7 - HTTPS requires PFX"
if ($PfxPath -and (Test-Path $PfxPath)) {
  if (-not $PfxPassword) { throw "Provide -PfxPassword (SecureString) with the PFX." }
  $cert = Import-PfxCertificate -FilePath $PfxPath -CertStoreLocation Cert:\LocalMachine\My -Password $PfxPassword
  $thumb = $cert.Thumbprint
  Write-Host "Certificate thumbprint: $thumb"
  Get-WebBinding -Name $SiteName | Where-Object { $_.protocol -eq "https" } | ForEach-Object {
    Remove-WebBinding -Name $SiteName -BindingInformation $_.bindingInformation -Protocol https -ErrorAction SilentlyContinue
  }
  New-WebBinding -Name $SiteName -Protocol https -Port 443 -HostHeader "whilber-ai.com" -IPAddress "*"
  New-WebBinding -Name $SiteName -Protocol https -Port 443 -HostHeader "www.whilber-ai.com" -IPAddress "*"
  foreach ($h in @("whilber-ai.com", "www.whilber-ai.com")) {
    $hp = "${h}:443"
    netsh http delete sslcert "hostnameport=$hp" 2>$null | Out-Null
    $out = netsh http add sslcert "hostnameport=$hp" "certhash=$thumb" "certstorename=MY" "appid=$IisAppId"
    Write-Host "netsh sslcert $hp : $out"
  }
  Get-WebBinding -Name $SiteName | Where-Object { $_.protocol -eq "https" } | Format-Table protocol, bindingInformation -AutoSize
}
else {
  Write-Host "HTTPS skipped. After Cloudflare Origin PFX:" -ForegroundColor Yellow
  Write-Host "  .\iis-whilber-ai-setup.ps1 -PfxPath C:\certs\origin.pfx -PfxPassword (Read-Host -AsSecureString)" -ForegroundColor Yellow
}

Write-Step "Step 8 - Local probe Next.js on configured port"
try {
  $r = Invoke-WebRequest -Uri "http://127.0.0.1/" -Headers @{ Host = "whilber-ai.com" } -UseBasicParsing -TimeoutSec 8
  Write-Host "HTTP via IIS proxy: $($r.StatusCode)"
}
catch { Write-Host "HTTP probe failed: $($_.Exception.Message)" -ForegroundColor Yellow }

Write-Step ('Step 9 - Canonical redirect preference: ' + $CanonicalHost)
Write-Host "Configure in Cloudflare (Bulk Redirects or Page Rules) OR add IIS rewrite after HTTPS works - see DEPLOYMENT-IIS.md"

Write-Host "`nDone. Site path: $SitePhysicalPath | IIS name: $SiteName" -ForegroundColor Green
