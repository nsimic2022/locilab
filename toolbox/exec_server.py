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
  POST /type                   {text} -> paste into the terminal's tmux session (not run)
"""
import hashlib
import json
import os
import socket
import struct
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


def lab_gateway():
    """The host as seen from the lab network: the toolbox's default gateway.

    A sandbox reaches services on the host (e.g. OpenShift Local through ./lab connect-openshift) there."""
    try:
        with open("/proc/net/route") as f:
            for line in f.readlines()[1:]:
                parts = line.split()
                if parts[1] == "00000000":
                    return socket.inet_ntoa(struct.pack("<L", int(parts[2], 16)))
    except (OSError, IndexError, ValueError):
        pass
    return ""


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


def context_hash(kind):
    """Fingerprint of sandboxes/<kind>/: any change there means a new image."""
    h = hashlib.sha256()
    base = os.path.join(SANDBOX_DIR, kind)
    for root, dirs, files in sorted(os.walk(base)):
        dirs.sort()
        for f in sorted(files):
            fp = os.path.join(root, f)
            h.update(os.path.relpath(fp, base).encode() + b"\0")
            with open(fp, "rb") as fh:
                h.update(fh.read())
    return h.hexdigest()[:12]


def ensure_image(kind):
    """Build loci/sbx-<kind>:<hash> once; rebuild automatically after the sandbox files change."""
    repo = f"loci/sbx-{kind}"
    img = f"{repo}:{context_hash(kind)}"
    if docker("image", "inspect", img, timeout=15)["code"] == 0:
        return img
    r = docker("build", "-t", img, os.path.join(SANDBOX_DIR, kind), timeout=1200)
    if r["code"] != 0:
        raise RuntimeError("building the sandbox image failed:\n" + (r["stderr"] or r["stdout"])[-3000:])
    old = docker("images", repo, "--format", "{{.Repository}}:{{.Tag}}", timeout=15)["stdout"].split()
    stale = [t for t in old if t != img]
    if stale:
        docker("rmi", *stale, timeout=120)  # fails harmlessly while an old sandbox still uses it
    return img


SPARE = "loci-spare"
SPARE_LOCK = threading.Lock()
SPARE_STATE = {"kind": None, "ready": False}


def create_container(name, kind, cfg):
    """Start a sandbox container under `name` and wait until its inner daemon answers."""
    img = ensure_image(kind)
    docker("rm", "-fv", name, timeout=60)
    args = ["run", "-d", "--name", name, "--hostname", "sandbox"]
    if cfg.get("privileged"):
        args.append("--privileged")
    for path in cfg.get("volumes", []):  # anonymous volumes: a real filesystem, not overlay (k3s needs that)
        args += ["-v", path]
    mirror = cfg.get("mirror") and ensure_mirror()
    if mirror and cfg.get("mirrorEnv"):  # e.g. k3s reads the mirror from an environment variable
        args += ["-e", f"{cfg['mirrorEnv']}=http://{bridge_gateway()}:5001"]
    for var in cfg.get("env", []):  # settings from the host's .env, e.g. OpenShift credentials
        if os.environ.get(var):
            args += ["-e", f"{var}={os.environ[var]}"]
    if cfg.get("gatewayEnv"):
        args += ["-e", f"{cfg['gatewayEnv']}={lab_gateway()}"]
    args.append(img)
    if mirror and not cfg.get("mirrorEnv"):  # dockerd takes it as flags
        gw = bridge_gateway()
        args += [f"--registry-mirror=http://{gw}:5001", f"--insecure-registry={gw}:5001"]
    r = docker(*args, timeout=120)
    if r["code"] != 0:
        raise RuntimeError("starting the sandbox failed:\n" + r["stderr"][-2000:])
    ready = cfg.get("ready")
    if ready:
        deadline = time.time() + int(cfg.get("readyTimeout", 60))
        while time.time() < deadline:
            if docker("exec", name, "sh", "-c", ready, timeout=15)["code"] == 0:
                break
            time.sleep(1)
        else:
            why = docker("exec", name, "sh", "-c", "cat /etc/lab-error 2>/dev/null", timeout=10)["stdout"].strip()
            raise RuntimeError("the sandbox did not become ready in time" + (f": {why}" if why else ""))


def warm_spare(kind):
    """Background: keep one ready sandbox waiting, with common images already pulled."""
    if not SPARE_LOCK.acquire(blocking=False):
        return
    try:
        SPARE_STATE.update(kind=kind, ready=False)
        cfg = load_config(kind)
        create_container(SPARE, kind, cfg)
        pull = cfg.get("pullCmd", "docker pull -q {image}")
        for image in cfg.get("preload", []):
            docker("exec", SPARE, "sh", "-c", pull.format(image=image), timeout=600)
        SPARE_STATE.update(kind=kind, ready=True)
        print(f"spare sandbox ready ({kind})", flush=True)
    except Exception as e:  # noqa: BLE001
        print(f"spare sandbox failed: {e}", flush=True)
        SPARE_STATE.update(ready=False)
    finally:
        SPARE_LOCK.release()


def spare_running():
    r = docker("inspect", "-f", "{{.State.Running}}", SPARE, timeout=10)
    return r["code"] == 0 and r["stdout"].strip() == "true"


LAST_KIND_FILE = "/tmp/loci-last-kind"


def last_kind():
    """The kind of the most recent sandbox (the terminal reopens the tower you were working in)."""
    try:
        with open(LAST_KIND_FILE) as f:
            k = f.read().strip()
            return k if k and os.path.isdir(os.path.join(SANDBOX_DIR, k)) else "docker"
    except OSError:
        return "docker"


def start_sandbox(kind, setup="", banner="", tag=None, fresh=False):
    """Reuse the running sandbox (wiped clean in a second or two) unless a fresh one is asked for.

    kind "auto" means: the same kind as last time (docker when there was none)."""
    if kind == "auto":
        kind = last_kind()
    cfg = load_config(kind)
    with LOCK:
        STATE.update(preparing=True, error=None)
        t0 = time.time()
        try:
            reused = False
            if not fresh and STATE.get("kind") == kind and sandbox_running() and cfg.get("reset"):
                r = docker("exec", SBX, "sh", "-c", cfg["reset"], timeout=180)
                reused = r["code"] == 0
            if reused:
                pass
            elif (docker("rm", "-fv", SBX, timeout=60) or True) and SPARE_STATE["ready"] and SPARE_STATE["kind"] == kind and spare_running():
                # instant: the waiting spare becomes the sandbox
                SPARE_STATE.update(ready=False)
                if docker("rename", SPARE, SBX, timeout=20)["code"] != 0:
                    create_container(SBX, kind, cfg)
            else:
                create_container(SBX, kind, cfg)
            if not reused and cfg.get("resetOnStart") and cfg.get("reset"):
                # the sandbox talks to a cluster that outlives it: clear what earlier tasks left there
                docker("exec", SBX, "sh", "-c", cfg["reset"], timeout=180)
            if not reused:
                threading.Thread(target=warm_spare, args=(kind,), daemon=True).start()
            if banner:
                docker("exec", "-i", SBX, "sh", "-c", "cat > /etc/lab-task", input_text=banner + "\n", timeout=15)
            setup_res = None
            if setup:
                setup_res = docker("exec", "-w", "/workspace", SBX, "bash", "-c", setup, timeout=600)
            if reused:
                # the open terminal gets a brand-new shell: right folder, empty history, new task banner
                docker("exec", SBX, "sh", "-c", "tmux respawn-pane -k -c /workspace -t lab 2>/dev/null || true", timeout=10)
            STATE.update(kind=kind, tag=tag, started=time.time(), banner=banner)
            try:
                with open(LAST_KIND_FILE, "w") as f:
                    f.write(kind)
            except OSError:
                pass
            return {"ok": True, "kind": kind, "reused": reused, "seconds": round(time.time() - t0, 1), "setup": setup_res}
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
                if kind == "docker":
                    warm_spare(kind)
            except Exception as e:  # noqa: BLE001
                print(f"sandbox image {kind} failed: {e}", flush=True)


def type_into_terminal(text):
    """Paste text at the prompt of the web terminal (tmux session "lab" in the sandbox).

    Bracketed paste puts even several lines on the prompt without running them:
    the learner reads the command and presses Enter."""
    text = text.strip("\n")
    if not text:
        raise ValueError("nothing to type")
    if not sandbox_running():
        return {"ok": False, "error": "No sandbox is running yet. Open the terminal first."}
    r = docker("exec", SBX, "tmux", "set-buffer", "-b", "loci", "--", text, timeout=10)
    if r["code"] == 0:
        r = docker("exec", SBX, "tmux", "paste-buffer", "-p", "-d", "-b", "loci", "-t", "lab", timeout=10)
    if r["code"] != 0:
        return {"ok": False, "error": "The terminal is not ready for typing (reopen it, or copy instead).", "details": (r.get("stderr") or "")[:300]}
    return {"ok": True}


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
                "spare": SPARE_STATE,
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
            docker("rm", "-fv", SBX, timeout=60)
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
                self._send(200, start_sandbox(str(body.get("kind") or "docker"), body.get("setup") or "", body.get("banner") or "", body.get("tag"), bool(body.get("fresh"))))
            elif self.path == "/exec":
                cmd = str(body.get("cmd", "")).strip()
                if not cmd:
                    self._send(400, {"error": "empty command"})
                    return
                self._send(200, exec_in(body.get("target", "sandbox"), cmd, body.get("timeout", 60)))
            elif self.path == "/type":
                self._send(200, type_into_terminal(str(body.get("text", ""))))
            elif self.path == "/reset":
                docker("rm", "-fv", SBX, SPARE, timeout=60)
                SPARE_STATE.update(ready=False)
                docker("volume", "prune", "-f", timeout=120)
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
