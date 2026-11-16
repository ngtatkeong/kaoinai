@echo off
setlocal
title Claude Code + Qwen3.5:27B (Unsloth)

REM --- 0. re-enable the watchdog so the gateway self-heals during local mode ---
schtasks /change /tn "KaoinAI CCR Gateway Watchdog" /enable >nul 2>&1

set MODEL=C:\Users\User\models\Qwen3.5-27B-UD-IQ3_XXS.gguf
set LLAMA=C:\Users\User\.unsloth\llama.cpp\build\bin\Release\llama-server.exe
set PORT=50282
set CCR=C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\ccr.cmd
set CCRBIN=C:\Users\User\AppData\Roaming\claude-code-router\bin

if not exist "%MODEL%" (
  echo [ERROR] Model not found: %MODEL%
  pause
  exit /b 1
)

REM --- 1. start llama-server if not already running ---
netstat -ano | findstr ":%PORT% " | findstr LISTENING >nul
if errorlevel 1 (
  echo Starting Unsloth llama-server ^(Qwen3.5-27B IQ3_XXS, 128k context^)...
  start "llama-server" /min "%LLAMA%" -m "%MODEL%" --port %PORT% --alias qwen3.5:27b -c 131072 --parallel 1 --cache-type-k q4_0 --cache-type-v q4_0 --jinja --flash-attn on --metrics --slot-save-path C:\Users\User\.unsloth\studio\cache\llama-slots
  echo Loading model into memory, please wait ^(first run takes ~1-2 min^)...
  :waitloop
  timeout /t 5 /nobreak >nul
  curl -s http://127.0.0.1:%PORT%/health | findstr "\"ok\"" >nul
  if errorlevel 1 goto waitloop
  echo Model ready.
) else (
  echo llama-server already running on port %PORT%.
)

REM --- 2. ensure CCR gateway (port 3456) is actually up ---
REM "ccr start" won't revive a dead gateway if the service manager (3458)
REM is still alive, so: if 3456 is dead, run the proven restart script
REM (full stop + detached hidden start + wait for 3456, 60s max).
netstat -ano | findstr ":3456 " | findstr LISTENING >nul
if errorlevel 1 (
  echo Starting CCR router service...
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ccr-restart.ps1"
  echo Gateway ready.
)

REM --- 3. fetch the current profile API key from CCR ---
set "ANTHROPIC_AUTH_TOKEN="
if exist "%CCRBIN%\ccr-claude-code-api-key-default-claude-code.cmd" (
  for /f "delims=" %%k in ('"%CCRBIN%\ccr-claude-code-api-key-default-claude-code.cmd"') do set "ANTHROPIC_AUTH_TOKEN=%%k"
)
if not defined ANTHROPIC_AUTH_TOKEN set "ANTHROPIC_AUTH_TOKEN=ccr-profile-JdOib0gqeRzGT1rRwWmnOwB5dmCd-Gs0"

REM --- 4. point Claude Code at the local gateway ---
set "ANTHROPIC_BASE_URL=http://127.0.0.1:3456"
set "ANTHROPIC_MODEL=qwen3.5:27b"
set "ANTHROPIC_SMALL_FAST_MODEL=qwen3.5:27b"
set "CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT=1"
set "NO_PROXY=127.0.0.1,localhost,::1"
set "no_proxy=127.0.0.1,localhost,::1"

echo.
echo Claude Code is now powered by your local Unsloth Qwen3.5-27B.
echo.

REM --- 5. self-heal claude.exe if a background update left it renamed ---
set "CLAUDEBIN=C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\node_modules\@anthropic-ai\claude-code\bin"
if not exist "%CLAUDEBIN%\claude.exe" (
  for %%f in ("%CLAUDEBIN%\claude.exe.old.*") do (
    echo Restoring claude.exe from %%~nxf ...
    ren "%%f" claude.exe
  )
)

call "C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\claude.cmd"
