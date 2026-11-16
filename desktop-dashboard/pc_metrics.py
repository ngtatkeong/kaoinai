"""KaoinAI Hub local PC metrics endpoint.

Serves http://127.0.0.1:7474/pc.json with CPU / memory / disk / GPU stats.
Pure stdlib (ctypes + nvidia-smi). Started automatically at Windows login
via the Startup folder shortcut. Safe: binds to localhost only.
"""

import ctypes
import json
import subprocess
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

PORT = 7517


class FILETIME(ctypes.Structure):
    _fields_ = [("dwLowDateTime", ctypes.c_uint32),
                ("dwHighDateTime", ctypes.c_uint32)]


class MEMORYSTATUSEX(ctypes.Structure):
    _fields_ = [("dwLength", ctypes.c_ulong),
                ("dwMemoryLoad", ctypes.c_ulong),
                ("ullTotalPhys", ctypes.c_ulonglong),
                ("ullAvailPhys", ctypes.c_ulonglong),
                ("ullTotalPageFile", ctypes.c_ulonglong),
                ("ullAvailPageFile", ctypes.c_ulonglong),
                ("ullTotalVirtual", ctypes.c_ulonglong),
                ("ullAvailVirtual", ctypes.c_ulonglong),
                ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]


kernel32 = ctypes.windll.kernel32
_last_cpu = None


def _ft(f):
    return (f.dwHighDateTime << 32) + f.dwLowDateTime


def cpu_percent():
    """System-wide CPU % via GetSystemTimes deltas."""
    global _last_cpu
    idle, kern, user = FILETIME(), FILETIME(), FILETIME()
    if not kernel32.GetSystemTimes(ctypes.byref(idle), ctypes.byref(kern), ctypes.byref(user)):
        return None
    cur = (_ft(idle), _ft(kern), _ft(user))
    if _last_cpu is None:
        _last_cpu = cur
        time.sleep(0.25)
        return cpu_percent()
    di = cur[0] - _last_cpu[0]
    dk = cur[1] - _last_cpu[1]
    du = cur[2] - _last_cpu[2]
    _last_cpu = cur
    total = dk + du  # kern time includes idle time on Windows
    if total <= 0:
        return None
    return round((total - di) * 100.0 / total, 1)


def mem_percent():
    m = MEMORYSTATUSEX()
    m.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
    if not kernel32.GlobalMemoryStatusEx(ctypes.byref(m)):
        return None
    return int(m.dwMemoryLoad)


def disk_percent():
    free = ctypes.c_ulonglong()
    total = ctypes.c_ulonglong()
    ok = kernel32.GetDiskFreeSpaceExW("C:\\", None, ctypes.byref(total), ctypes.byref(free))
    if not ok or total.value == 0:
        return None
    return round((total.value - free.value) * 100.0 / total.value, 1)


def gpu_stats():
    """NVIDIA GPU via nvidia-smi; None when the driver is unreachable."""
    try:
        p = subprocess.run(
            ["nvidia-smi", "--query-gpu=utilization.gpu,memory.used,memory.total,temperature.gpu",
             "--format=csv,noheader,nounits"],
            capture_output=True, text=True, timeout=5)
        if p.returncode != 0 or not p.stdout.strip():
            return None
        util, used, total, temp = [x.strip() for x in p.stdout.strip().split(",")[:4]]
        return {"util": float(util), "memUsed": float(used),
                "memTotal": float(total), "temp": float(temp)}
    except Exception:
        return None


def collect():
    return {
        "cpu": cpu_percent(),
        "mem": mem_percent(),
        "disk": disk_percent(),
        "gpu": gpu_stats(),
        "ts": time.time(),
    }


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] != "/pc.json":
            self.send_response(404)
            self.end_headers()
            return
        body = json.dumps(collect()).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def main():
    srv = HTTPServer(("127.0.0.1", PORT), Handler)
    print(f"pc metrics on http://127.0.0.1:{PORT}/pc.json")
    srv.serve_forever()


if __name__ == "__main__":
    main()
