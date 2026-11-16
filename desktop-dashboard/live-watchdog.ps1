# KaoinAI Live Site Watchdog
# Runs every 5 min via Task Scheduler. Probes https://kaoinai.com/ with a real
# headless-browser render check (verify-live.mjs), appends to live-watchdog.log,
# and writes site-status.html for the desktop hub tile.
$ErrorActionPreference = 'SilentlyContinue'
$dir  = $PSScriptRoot
$node = 'C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\command-process-owner\bin\node.cmd'
$log  = Join-Path $dir 'live-watchdog.log'

$out = & $node (Join-Path $dir 'verify-live.mjs') 'https://kaoinai.com/' | Out-String
$code = $LASTEXITCODE

$summary = ($out.Trim() -replace '\s+', ' ')
if ($summary.Length -gt 300) { $summary = $summary.Substring(0, 300) }
$ts = Get-Date -Format o
Add-Content -Path $log -Value ("{0} exit={1} {2}" -f $ts, $code, $summary)

# ---- parse probe result ----
$ok = $false; $scroll = $null; $sections = $null; $exc = 0; $checkedLocal = (Get-Date)
try {
    $j = $out | ConvertFrom-Json
    $ok = [bool]$j.ok
    $scroll = $j.scrollHeight
    $sections = $j.sections
    if ($j.exceptions) { $exc = @($j.exceptions).Count }
    if ($j.checkedAt) {
        $dt = [DateTime]::Parse($j.checkedAt, $null, [System.Globalization.DateTimeStyles]::RoundtripKind)
        $checkedLocal = $dt.ToLocalTime()
    }
} catch {}

# ---- standalone status page consumed by the hub iframe ----
$statusWord = if ($ok) { 'RENDERING' } else { 'DOWN' }
$color      = if ($ok) { '#2ea44f' } else { '#d64545' }
$detail     = if ($ok) {
    ("{0} sections | {1:n0} px | {2} JS exceptions" -f $sections, $scroll, $exc)
} else {
    "blank or broken render - run deploy.ps1 or restore a backup"
}
$html = @"
<!DOCTYPE html>
<html><head><meta charset="utf-8">
<meta http-equiv="refresh" content="300">
<style>
  body { margin:0; background:transparent; color:#e8ecf4;
         font-family:"Segoe UI",system-ui,sans-serif; }
  .box { padding:14px 18px; }
  .row { display:flex; align-items:center; gap:10px; }
  .dot { width:10px; height:10px; border-radius:50%; background:$color;
         box-shadow:0 0 8px $color; animation:blink 2s infinite; }
  @keyframes blink { 50% { opacity:.4; } }
  .st  { font-size:15px; font-weight:700; color:$color; letter-spacing:.4px; }
  .det { margin-top:6px; font-size:12.5px; color:#8a93a6; }
  .url { color:#5b8def; text-decoration:none; font-weight:600; }
</style></head><body>
<div class="box">
  <div class="row"><span class="dot"></span><span class="st">kaoinai.com $statusWord</span></div>
  <div class="det">$detail</div>
  <div class="det">Last render probe: $($checkedLocal.ToString('yyyy-MM-dd HH:mm:ss')) | auto every 5 min | <a class="url" href="https://kaoinai.com" target="_blank">open site</a></div>
</div>
</body></html>
"@
$html | Out-File -Encoding utf8 (Join-Path $dir 'site-status.html')

if ($code -ne 0) {
    Add-Content -Path $log -Value "ALERT: kaoinai.com failed render check - run deploy.ps1 or restore a backup"
}
exit $code
