# Desktop Dashboard & Operations Monitoring (`desktop-dashboard`)

## Overview
Local operations monitoring, hardware telemetry collection, live deployment watchdogs, and headless browser smoke test probes supporting the KaoinAI infrastructure.

## Interface
- `pc_metrics.py`:
  - `collect()`: Compiles hardware utilization metrics dictionary (`cpu`, `mem`, `disk`, `gpu`).
  - `cpu_percent()`: System-wide CPU utilization delta calculated via `kernel32.GetSystemTimes`.
  - `mem_percent()`: Physical RAM utilization collected via `kernel32.GlobalMemoryStatusEx`.
  - `disk_percent()`: Primary disk (`C:\`) volume usage via `kernel32.GetDiskFreeSpaceExW`.
  - `gpu_stats()`: NVIDIA GPU telemetry (temperature, utilization, VRAM usage) collected via `nvidia-smi`.
  - HTTP Server: Exposes `GET /pc.json` bound to `127.0.0.1:7517`.
- `verify-live.mjs`:
  - Headless Chrome/Edge Chrome DevTools Protocol (CDP) verification probe.
  - Validates `https://kaoinai.com/` for page scroll height (`> 5000px`), section elements count (`>= 5`), and zero runtime JavaScript exceptions.
- `watchdog.ps1` / `live-watchdog.ps1`: Automated PowerShell health monitors polling local service gateways and logging status.
- `deploy.ps1`: Remote deployment script synchronizing production assets to VPS hosting.

## Invariants
- `pc_metrics.py` MUST strictly bind to localhost (`127.0.0.1`) on port `7517` to prevent external exposure.
- `verify-live.mjs` MUST exit with code `0` on successful smoke test assertion and `1` on any failure or unhandled exception.
- All watchdog processes MUST append output to designated `.log` files without interrupting live runtime processes.

## Side Effects
- Binds TCP listening socket on port `7517` (`pc_metrics.py`).
- Spawns headless Google Chrome or Microsoft Edge processes via CDP (`verify-live.mjs`).
- Executes system command `nvidia-smi` to query GPU state.
- Writes execution logs to `watchdog.log`, `live-watchdog.log`, and `deploy-history.log`.

## Verification
- Run: `python -m py_compile desktop-dashboard/pc_metrics.py`
