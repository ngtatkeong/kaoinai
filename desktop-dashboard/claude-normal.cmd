@echo off
setlocal
title Claude Code (normal / Anthropic)

REM --- 1. clear every override the local-Qwen chain may have set ---
REM These only affect THIS process, so stock claude launched anywhere
REM else is unaffected by the local chain.
set "ANTHROPIC_BASE_URL="
set "ANTHROPIC_API_BASE_URL="
set "CLAUDE_AGENT_API_BASE_URL="
set "ANTHROPIC_AUTH_TOKEN="
set "ANTHROPIC_MODEL="
set "ANTHROPIC_SMALL_FAST_MODEL="
set "ANTHROPIC_DEFAULT_OPUS_MODEL="
set "ANTHROPIC_DEFAULT_SONNET_MODEL="
set "ANTHROPIC_DEFAULT_HAIKU_MODEL="
set "ANTHROPIC_DEFAULT_FABLE_MODEL="
set "CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT="

REM --- 2. if CCR gateway config is still active in settings.json, restore stock ---
set "SETTINGS=%USERPROFILE%\.claude\settings.json"
findstr /c:"ccr-claude-code-api-key" "%SETTINGS%" >nul 2>&1
if not errorlevel 1 (
  echo Detected CCR gateway config - restoring stock Claude settings...
  copy /y "%USERPROFILE%\.claude\settings.json.ccr-original" "%SETTINGS%" >nul
  echo Done. If Claude was open, close and reopen it.
  echo.
)

echo Claude Code is now using your normal Anthropic login.
echo.
call "C:\Users\User\AppData\Roaming\kimi-desktop\daimon-share\daimon\npm-global\claude.cmd"
