#!/usr/bin/env python3
"""End-to-end test of every task in a tower against a real Docker engine.

Needs a running platform (PLATFORM_URL, default http://127.0.0.1:4321) and sandbox
controller (TOOLBOX_URL, default http://127.0.0.1:7700). For each task it:

  1. starts the task the way the UI does (sandbox wiped, task setup run);
  2. runs the checks and expects at least one to FAIL (the task is not solved by itself);
  3. types the solution into the shell history and runs it;
  4. runs the checks again and expects ALL to pass (retries a few times for slow starts);
  5. runs every "Check it yourself" command and fails on unknown commands or bad flags.

    python3 tools/test_tasks.py docker              # every task
    python3 tools/test_tasks.py docker gate,ps      # only tasks whose id contains one of these

Writes a Markdown report to $GITHUB_STEP_SUMMARY when set, and exits 1 on any failure.
"""
import json
import os
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLATFORM = os.environ.get("PLATFORM_URL", "http://127.0.0.1:4321")
TOOLBOX = os.environ.get("TOOLBOX_URL", "http://127.0.0.1:7700")
BAD_VERIFY = ("unknown flag", "unknown shorthand flag", "unknown command", "is not a docker command",
              "template parsing error", "invalid reference format", "command not found", "requires at least", "accepts ")


def post(url, body, timeout=900):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        return {"error": f"HTTP {e.code}: {e.read().decode()[:500]}"}


def sbx(cmd, timeout=600):
    return post(f"{TOOLBOX}/exec", {"cmd": cmd, "timeout": timeout}, timeout + 30)


def tasks_of(m):
    for lv in m["levels"]:
        for ap in lv["apartments"]:
            for room in ap["rooms"]:
                for s in room["spots"]:
                    if s.get("task"):
                        yield s["id"], s["task"]
            if ap.get("project"):
                yield f"project-{ap['id']}", ap["project"]


def wait_ready():
    for _ in range(180):
        try:
            with urllib.request.urlopen(f"{PLATFORM}/api/health", timeout=5) as r:
                if r.status == 200:
                    return
        except Exception:
            pass
        time.sleep(2)
    sys.exit("platform did not come up")


def run_task(mid, tid, task):
    notes, ok = [], True
    t0 = time.time()
    r = post(f"{PLATFORM}/api/sandbox", {"moduleId": mid, "taskId": tid})
    if r.get("error") or not r.get("ok"):
        return False, [f"start failed: {r.get('error') or r}"], 0
    if r.get("setup") and r["setup"].get("code") not in (0, None):
        notes.append(f"setup exit {r['setup']['code']}: {(r['setup'].get('stderr') or '')[-300:]}")
        ok = False
    pre = post(f"{PLATFORM}/api/check", {"moduleId": mid, "taskId": tid})
    if pre.get("pass"):
        ok = False
        notes.append("checks already pass before the solution: the task solves itself")
    hist = task["solution"].replace("'", "'\\''")
    sbx(f"printf '%s\\n' '{hist}' >> /root/.bash_history")
    sol = sbx(task["solution"], 600)
    if sol.get("code") != 0:
        notes.append(f"solution exit {sol.get('code')}: {(sol.get('stderr') or sol.get('stdout') or '')[-400:]}")
    post_ = {}
    for attempt in range(4):
        time.sleep(2 + attempt * 2)
        post_ = post(f"{PLATFORM}/api/check", {"moduleId": mid, "taskId": tid})
        if post_.get("pass"):
            break
    if not post_.get("pass"):
        ok = False
        for c in post_.get("checks", []):
            if not c["pass"]:
                notes.append(f"check failed after the solution: {c['desc']} (got: {c['got']!r})")
    for c in task.get("checks", []):
        v = c.get("verify")
        if not v:
            continue
        out = sbx(v, 30)
        text = (out.get("stdout", "") + out.get("stderr", "")).strip()
        bad = out.get("code") == 127 or any(b in text for b in BAD_VERIFY)
        if bad:
            ok = False
            notes.append(f"verify command broken: `{v}` -> {text[-200:]!r}")
    return ok, notes, round(time.time() - t0, 1)


def main():
    mid = sys.argv[1] if len(sys.argv) > 1 else "docker"
    only = [x for x in (sys.argv[2] if len(sys.argv) > 2 else "").split(",") if x]
    m = json.loads((ROOT / f"modules/{mid}.json").read_text())
    wait_ready()
    # the first start builds the sandbox image and pulls; give it a separate, generous go
    first = post(f"{PLATFORM}/api/sandbox", {"moduleId": mid, "fresh": True, "lessonId": next(tasks_of(m))[0]}, 1800)
    print("first sandbox:", {k: first.get(k) for k in ("ok", "seconds", "error")}, flush=True)
    rows, failed = [], 0
    for tid, task in tasks_of(m):
        if only and not any(o in tid for o in only):
            continue
        ok, notes, secs = run_task(mid, tid, task)
        failed += not ok
        print(f"{'PASS' if ok else 'FAIL'} {tid} ({secs}s)", flush=True)
        for n in notes:
            print("     ", n, flush=True)
        rows.append((tid, ok, secs, notes))
    report = [f"## {mid}: {len(rows) - failed}/{len(rows)} tasks pass", "", "| Task | Result | Time | Notes |", "|---|---|---|---|"]
    for tid, ok, secs, notes in rows:
        report.append(f"| `{tid}` | {'✅' if ok else '❌'} | {secs}s | {'<br>'.join(n.replace('|', '\\|') for n in notes)} |")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as f:
            f.write("\n".join(report) + "\n")
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / f"data/test-{mid}.json").write_text(json.dumps([{"task": t, "ok": o, "seconds": s, "notes": n} for t, o, s, n in rows], indent=1))
    print(f"\n{len(rows) - failed}/{len(rows)} tasks pass")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
