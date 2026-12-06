#!/usr/bin/env python3
"""Loci Lab sandbox controller.

Runs in the toolbox and talks to the lab engine (an isolated Docker daemon).
For every lesson or task the platform asks for a *fresh sandbox*: a new small
container built from sandboxes/<kind>/, with the task's setup already applied.
The web terminal attaches to that sandbox, and "Check" runs the task's checks
inside it.

Published on 127.0.0.1 only (see docker-compose.yml): it runs any command it
is given, so never expose it further.

Endpoints
  GET  /health                 engine version, mirror, current sandbox
  POST /sandbox                {kind, setup, banner} -> start a fresh sandbox
  GET  /sandbox                current sandbox info
  DELETE /sandbox              remove the sandbox
  POST /exec                   {cmd, target: "sandbox"|"toolbox", timeout}
  GET  /history                last commands typed in the sandbox terminal
  POST /reset                  remove sandbox, keep the image cache
"""
import json
import os
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("EXEC_PORT", "7700"))
SANDBOX_DIR = os.environ.get("SANDBOX_DIR", "/opt/sandboxes")
SBX = "loci-sbx"
MIRROR = "loci-mirror"
MAX_OUT = 20000
LOCK = threading.Lock()
STATE = {"kind": None, "tag": None, "started": None, "banner": "", "preparing": False, "error": None}


def sh(args, timeout=60, input_text=None):
    """Run a command (list) and return a result dict."""
    try:
        p = subprocess.run(args, capture_output=True, text=True, timeout=timeout,
                           input=input_text, stdin=None if input_text is not None else subprocess.DEVNULL)
        return {"stdout": p.stdout[-MAX_OUT:], "stderr": p.stderr[-MAX_OUT:], "code": p.returncode, "timedOut": False}
    except subprocess.TimeoutExpired as e:
        out = e.stdout.decode() if isinstance(e.stdout, bytes) else (e.stdout or "")
        err = e.stderr.decode() if isinstance(e.stderr, bytes) else (e.stderr or "")
        return {"stdout": out[-MAX_OUT:], "stderr": (err + f"\n[timed out after {timeout}s]")[-MAX_OUT:],
                "code": 124, "timedOut": True}


def docker(*args, timeout=60, input_text=None):
    return sh(["docker", *args], timeout=timeout, input_text=input_text)


def sandbox_running():
    r = docker("inspect", "-f", "{{.State.Running}}", SBX, timeout=10)
    return r["code"] == 0 and r["stdout"].strip() == "true"


def load_config(kind):
    path = os.path.join(SANDBOX_DIR, kind, "sandbox.json")
    if not os.path.isfile(path):
        raise ValueError(f"unknown sandbox kind '{kind}'")
    with open(path) as f:
        return json.load(f)


def bridge_gateway():
    r = docker("network", "inspect", "bridge", "-f", "{{(index .IPAM.Config 0).Gateway}}", timeout=10)
    return r["stdout"].strip() or "172.17.0.1"


def ensure_mirror():
    """A pull-through cache of Docker Hub inside the engine, so fresh sandboxes pull images fast."""
    r = docker("inspect", "-f", "{{.State.Running}}", MIRROR, timeout=10)
    if r["code"] == 0 and r["stdout"].strip() == "true":
        return True
    docker("rm", "-f", MIRROR, timeout=20)
    r = docker("run", "-d", "--name", MIRROR, "--restart", "always", "-p", "5001:5000",
               "-e", "REGISTRY_PROXY_REMOTEURL=https://registry-1.docker.io",
               "-v", "loci-mirror:/var/lib/registry", "registry:2", timeout=300)
    return r["code"] == 0


def ensure_image(kind):
    img = f"loci/sbx-{kind}"
    if docker("image", "inspect", img, timeout=15)["code"] == 0:
        return img
    r = docker("build", "-t", img, os.path.join(SANDBOX_DIR, kind), timeout=1200)
    if r["code"] != 0:
        raise RuntimeError("building the sandbox image failed:\n" + (r["stderr"] or r["stdout"])[-3000:])
    return img


def start_sandbox(kind, setup="", banner="", tag=None):
    cfg = load_config(kind)
    with LOCK:
        STATE.update(preparing=True, error=None)
        t0 = time.time()
        try:
            img = ensure_image(kind)
            docker("rm", "-f", SBX, timeout=60)
            args = ["run", "-d", "--name", SBX, "--hostname", "sandbox"]
            if cfg.get("privileged"):
                args.append("--privileged")
            args.append(img)
            if cfg.get("mirror") and ensure_mirror():
                gw = bridge_gateway()
                args += [f"--registry-mirror=http://{gw}:5001", f"--insecure-registry={gw}:5001"]
            r = docker(*args, timeout=120)
            if r["code"] != 0:
                raise RuntimeError("starting the sandbox failed:\n" + r["stderr"][-2000:])
            ready = cfg.get("ready")
            if ready:
                deadline = time.time() + int(cfg.get("readyTimeout", 60))
                while time.time() < deadline:
                    if docker("exec", SBX, "sh", "-c", ready, timeout=15)["code"] == 0:
                        break
                    time.sleep(1)
                else:
                    raise RuntimeError("the sandbox did not become ready in time")
            if banner:
                docker("exec", "-i", SBX, "sh", "-c", "cat > /etc/lab-task", input_text=banner + "\n", timeout=15)
            setup_res = None
            if setup:
                setup_res = docker("exec", "-w", "/workspace", SBX, "bash", "-c", setup, timeout=600)
            STATE.update(kind=kind, tag=tag, started=time.time(), banner=banner)
            return {"ok": True, "seconds": round(time.time() - t0, 1), "setup": setup_res}
        except Exception as e:  # noqa: BLE001
            STATE["error"] = str(e)
            raise
        finally:
            STATE["preparing"] = False


def exec_in(target, cmd, timeout=60):
    timeout = max(1, min(int(timeout or 60), 600))
    if target == "toolbox":
        return sh(["bash", "-c", cmd], timeout=timeout)
    if not sandbox_running():
        return {"stdout": "", "stderr": "No sandbox is running. Press Start on the lesson or task.", "code": 125, "timedOut": False}
    return docker("exec", "-w", "/workspace", SBX, "bash", "-c", cmd, timeout=timeout)


def prewarm():
    """Background: wait for the engine, start the mirror, build every sandbox image."""
    for _ in range(120):
        if docker("info", timeout=10)["code"] == 0:
            break
        time.sleep(2)
    ensure_mirror()
    for kind in sorted(os.listdir(SANDBOX_DIR)) if os.path.isdir(SANDBOX_DIR) else []:
        if os.path.isfile(os.path.join(SANDBOX_DIR, kind, "Dockerfile")):
            try:
                ensure_image(kind)
                print(f"sandbox image ready: {kind}", flush=True)
            except Exception as e:  # noqa: BLE001
                print(f"sandbox image {kind} failed: {e}", flush=True)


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
        if n > 200_000:
            raise ValueError("body too large")
        return json.loads(self.rfile.read(n) or b"{}")

    def do_GET(self):
        if self.path == "/health":
            v = docker("version", "--format", "{{.Server.Version}}", timeout=8)
            m = docker("inspect", "-f", "{{.State.Running}}", MIRROR, timeout=8)
            self._send(200, {
                "ok": True,
                "engine": v["stdout"].strip() if v["code"] == 0 else None,
                "mirror": m["code"] == 0 and m["stdout"].strip() == "true",
                "sandbox": {"running": sandbox_running(), **STATE},
            })
        elif self.path == "/sandbox":
            self._send(200, {"running": sandbox_running(), **STATE})
        elif self.path == "/history":
            r = exec_in("sandbox", "tail -n 80 /root/.bash_history 2>/dev/null", 10)
            self._send(200, {"commands": [l for l in r["stdout"].splitlines() if l.strip()]})
        else:
            self._send(404, {"error": "not found"})

    def do_DELETE(self):
        if self.path == "/sandbox":
            docker("rm", "-f", SBX, timeout=60)
            STATE.update(kind=None, tag=None, started=None, banner="")
            self._send(200, {"ok": True})
        else:
            self._send(404, {"error": "not found"})

    def do_POST(self):
        try:
            body = self._body()
        except Exception as e:  # noqa: BLE001
            self._send(400, {"error": str(e)})
            return
        try:
            if self.path == "/sandbox":
                self._send(200, start_sandbox(str(body.get("kind") or "docker"), body.get("setup") or "", body.get("banner") or "", body.get("tag")))
            elif self.path == "/exec":
                cmd = str(body.get("cmd", "")).strip()
                if not cmd:
                    self._send(400, {"error": "empty command"})
                    return
                self._send(200, exec_in(body.get("target", "sandbox"), cmd, body.get("timeout", 60)))
            elif self.path == "/reset":
                docker("rm", "-f", SBX, timeout=60)
                STATE.update(kind=None, tag=None, started=None, banner="")
                if body.get("full"):
                    docker("image", "prune", "-af", timeout=300)
                self._send(200, {"ok": True, "stdout": "reset-done"})
            else:
                self._send(404, {"error": "not found"})
        except ValueError as e:
            self._send(400, {"error": str(e)})
        except Exception as e:  # noqa: BLE001
            self._send(500, {"error": str(e)})

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    threading.Thread(target=prewarm, daemon=True).start()
    print(f"sandbox controller on :{PORT}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
