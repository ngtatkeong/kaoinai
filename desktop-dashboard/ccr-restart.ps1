# ccr-restart.ps1 — reliable ccr gateway restart (called by claude-qwen.cmd)
# Stops ccr completely (including zombie node processes), then starts it fully
# detached in a hidden window so closing any visible window cannot kill the
# gateway, and waits for port 3456.
$ccr = "C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\ccr.cmd"
$logDir = $PSScriptRoot

Get-CimInstance Win32_Process |
    Where-Object { $_.Name -match '^(node|cmd)\.exe$' -and $_.CommandLine -match 'claude-code-router' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep 2
& $ccr stop 2>&1 | Out-Null
Start-Sleep 3
$stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Add-Content -Path (Join-Path $logDir "ccr-gateway.log") -Value "=== restart $stamp ==="
$argLine = '/c ""' + $ccr + '" start --no-open >> "' + (Join-Path $logDir "ccr-gateway.log") + '" 2>&1"'
Start-Process -FilePath "cmd.exe" -ArgumentList $argLine -WindowStyle Hidden
for ($i = 0; $i -lt 90; $i++) {
    Start-Sleep 2
    $up = Get-NetTCPConnection -State Listen -LocalPort 3456 -ErrorAction SilentlyContinue
    if ($up) { Write-Host "gateway up (pid $($up.OwningProcess))"; exit 0 }
}
Write-Host "gateway failed to start within 180s"
exit 1
