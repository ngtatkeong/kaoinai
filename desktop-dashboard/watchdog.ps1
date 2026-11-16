# KaoinAI CCR Gateway Watchdog
# Runs every 5 min via Task Scheduler. If gateway port 3456 is dead,
# restarts ccr fully detached (hidden window) and logs the action.
# Never touches llama-server on 50282 (must stay in the user's GPU session).
$ErrorActionPreference = 'SilentlyContinue'
$dir  = $PSScriptRoot
$log  = Join-Path $dir "watchdog.log"
$ccr  = "C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\ccr.cmd"

function Log($msg) {
    Add-Content -Path $log -Value ("{0}  {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $msg)
}

$up = Get-NetTCPConnection -State Listen -LocalPort 3456
if ($up) { exit 0 }   # healthy, nothing to do

Log "gateway DOWN - healing"

# Step 0: kill any zombie ccr node processes (stale managers block gateway spawn)
Get-CimInstance Win32_Process |
    Where-Object { $_.Name -match '^(node|cmd)\.exe$' -and $_.CommandLine -match 'claude-code-router' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep 2

& $ccr stop 2>&1 | Out-Null
Start-Sleep 3
$argLine = '/c ""' + $ccr + '" start --no-open >> "' + (Join-Path $dir "ccr-gateway.log") + '" 2>&1"'
Start-Process -FilePath "cmd.exe" -ArgumentList $argLine -WindowStyle Hidden
for ($i = 0; $i -lt 90; $i++) {
    Start-Sleep 2
    $up = Get-NetTCPConnection -State Listen -LocalPort 3456
    if ($up) { Log ("healed, gateway pid " + $up.OwningProcess); exit 0 }
}
Log "HEAL FAILED - gateway did not come up within 60s"
exit 1
