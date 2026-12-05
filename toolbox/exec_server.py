#!/usr/bin/env python3
"""Tiny exec API for the Loci Lab platform.

The platform sends the command you typed for a task; this server runs it in
bash inside the toolbox and returns stdout, stderr and the exit code. It is
published on 127.0.0.1 only (see docker-compose.yml): never expose it further,
it runs any command it is given.
"""
import json
import os
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

WORKDIR = os.environ.get("LAB_WORKDIR", "/workspace")
PORT = int(os.environ.get("EXEC_PORT", "7700"))
MAX_OUT = 20000
MAX_TIMEOUT = 120


def run(cmd, timeout=30):
    timeout = max(1, min(int(timeout or 30), MAX_TIMEOUT))
    try:
        p = subprocess.run(
            ["bash", "-lc", cmd],
            cwd=WORKDIR if os.path.isdir(WORKDIR) else None,
            capture_output=True,
            text=True,
            timeout=timeout,
            stdin=subprocess.DEVNULL,
        )
        return {
            "stdout": p.stdout[-MAX_OUT:],
            "stderr": p.stderr[-MAX_OUT:],
            "code": p.returncode,
            "timedOut": False,
        }
    except subprocess.TimeoutExpired as e:
        out = e.stdout.decode() if isinstance(e.stdout, bytes) else (e.stdout or "")
        err = e.stderr.decode() if isinstance(e.stderr, bytes) else (e.stderr or "")
        return {
            "stdout": out[-MAX_OUT:],
            "stderr": (err + f"\n[timed out after {timeout}s - interactive commands like `-it` belong in the Terminal tab]")[-MAX_OUT:],
            "code": 124,
            "timedOut": True,
        }


RESET_SCRIPT = r"""
docker rm -f $(docker ps -aq) 2>/dev/null
docker network prune -f >/dev/null 2>&1
docker volume prune -af >/dev/null 2>&1
if [ "$FULL" = "1" ]; then docker system prune -af >/dev/null 2>&1; fi
echo reset-done
"""


class Handler(BaseHTTPRequestHandler):
    def _send(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > 100_000:
            raise ValueError("body too large")
        return json.loads(self.rfile.read(n) or b"{}")

    def do_GET(self):
        if self.path == "/health":
            r = run("docker version --format '{{.Server.Version}}'", 8)
            self._send(200, {"ok": True, "docker": r["stdout"].strip() if r["code"] == 0 else None})
        else:
            self._send(404, {"error": "not found"})

    def do_POST(self):
        try:
            body = self._body()
        except Exception as e:  # noqa: BLE001
            self._send(400, {"error": str(e)})
            return
        if self.path == "/exec":
            cmd = str(body.get("cmd", "")).strip()
            if not cmd:
                self._send(400, {"error": "empty command"})
                return
            self._send(200, run(cmd, body.get("timeout", 30)))
        elif self.path == "/reset":
            full = "1" if body.get("full") else "0"
            self._send(200, run(f"FULL={full}\n" + RESET_SCRIPT, 120))
        else:
            self._send(404, {"error": "not found"})

    def log_message(self, fmt, *args):  # quieter logs
        pass


if __name__ == "__main__":
    print(f"exec server on :{PORT}, workdir {WORKDIR}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
