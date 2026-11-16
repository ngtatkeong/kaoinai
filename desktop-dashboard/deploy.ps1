# Deploy kaoinai.com with post-deploy render verification and automatic rollback.
# Usage: powershell -File deploy.ps1 [-SiteDir I:\kaoinai-website] [-SkipBuild]
param(
  [string]$SiteDir = 'I:\kaoinai-website',
  [string]$Vps = 'root@187.77.154.93',
  [int]$SshPort = 51322,
  [string]$WebRoot = '/opt/kaionai-site',
  [string]$Staging = '/opt/kaionai-site-source/dist.tar.gz',
  [switch]$SkipBuild
)
$ErrorActionPreference = 'Stop'
Set-Location $SiteDir
$node = (Get-Command node).Source
# Native Windows OpenSSH is broken on this machine (exit 255, no output even for -V);
# use Git's ssh/scp, which are proven working here.
$gitBin = 'C:\Users\User\AppData\Roaming\kimi-desktop\daimon-bundle\runtime\git\usr\bin'
if (-not (Test-Path "$gitBin\ssh.exe")) {
  # fall back to a standard Git for Windows install
  $gitBin = 'C:\Program Files\Git\usr\bin'
}
$ssh = "$gitBin\ssh.exe"
$scp = "$gitBin\scp.exe"
# Git's ssh needs HOME to locate the known_hosts that already trusts the VPS
if (-not $env:HOME) { $env:HOME = $env:USERPROFILE }

function Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }

if (-not $SkipBuild) {
  Step 'Building production bundle'
  npm run build | Select-Object -Last 5
}

Step 'Packaging dist'
if (Test-Path dist.tar.gz) { Remove-Item dist.tar.gz -Force }
tar -czf dist.tar.gz -C dist .

Step 'Uploading to VPS (via /tmp to avoid sftp dest-open quirk)'
& $scp -P $SshPort dist.tar.gz "${Vps}:/tmp/dist.tar.gz"
if ($LASTEXITCODE -ne 0) { throw 'upload failed' }
Remove-Item dist.tar.gz -Force
& $ssh -p $SshPort $Vps "mv /tmp/dist.tar.gz $Staging"
if ($LASTEXITCODE -ne 0) { throw 'staging move failed' }

Step 'Backing up current web root and extracting new build'
# single-quoted segments keep $TS literal so remote bash expands it
$remote = 'TS=$(date +%Y%m%d-%H%M); cp -a ' + $WebRoot + ' ' + $WebRoot + '.bak-$TS'
$remote += ' && rm -rf ' + $WebRoot + '/assets && tar -xzf ' + $Staging + ' -C ' + $WebRoot + ' && echo $TS'
$ts = (& $ssh -p $SshPort $Vps $remote) | Select-Object -Last 1
if (-not $ts) { throw 'remote deploy step failed' }
Write-Host "Backup: $WebRoot.bak-$ts"

Step 'Verifying live site renders'
Start-Sleep -Seconds 3
& $node desktop-dashboard\verify-live.mjs 'https://kaoinai.com/'
if ($LASTEXITCODE -eq 0) {
  Step 'DEPLOY OK - live render check passed'
  "OK  $(Get-Date -Format o)  backup=$WebRoot.bak-$ts" | Out-File -Append -Encoding utf8 desktop-dashboard\deploy-history.log
  exit 0
}

Step 'RENDER CHECK FAILED - rolling back'
& $ssh -p $SshPort $Vps ('rm -rf ' + $WebRoot + ' && cp -a ' + $WebRoot + '.bak-' + $ts + ' ' + $WebRoot)
Start-Sleep -Seconds 3
& $node desktop-dashboard\verify-live.mjs 'https://kaoinai.com/'
if ($LASTEXITCODE -eq 0) {
  Write-Host 'Rollback successful - previous version restored' -ForegroundColor Green
  "ROLLBACK-OK  $(Get-Date -Format o)  restored=$WebRoot.bak-$ts" | Out-File -Append -Encoding utf8 desktop-dashboard\deploy-history.log
  exit 2
} else {
  Write-Host 'ROLLBACK DID NOT RESTORE A HEALTHY SITE - investigate manually' -ForegroundColor Red
  "ROLLBACK-FAIL  $(Get-Date -Format o)  backup=$WebRoot.bak-$ts" | Out-File -Append -Encoding utf8 desktop-dashboard\deploy-history.log
  exit 3
}
