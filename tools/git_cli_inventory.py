#!/usr/bin/env python3
"""Collect every Git command, its synopsis and options from git itself.

Reads `git help -a` for the command list and descriptions, then `git <cmd> -h`
for each command's usage lines and options. Writes docs/reference/git-cli.json
in the same shape as docker-cli.json, so tools/build_reference.py can use it.

    python3 tools/git_cli_inventory.py
"""
import json
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "reference")
CMD = re.compile(r"^\s{3}([a-z][a-z0-9-]*)\s{2,}(.+)$")
OPT = re.compile(r"^\s{4}(?:(-[A-Za-z0-9]),\s+)?(--(?:\[no-\])?[a-z0-9][a-z0-9-]*)(?:[ =\[]+(<[^>]+>|\S+?)\]?)?\s{2,}(.+)$")
SHORT = re.compile(r"^\s{4}(-[A-Za-z0-9])(?:\s+(<[^>]+>))?\s{2,}(.+)$")
SKIP_GROUPS = ("Low-level", "Interacting with Others", "External commands", "Command Aliases")


def run(*args):
    p = subprocess.run(["git", *args], capture_output=True, text=True, timeout=30, env={**os.environ, "GIT_PAGER": "cat", "LANG": "C"})
    return (p.stdout or "") + (p.stderr or "")


def main():
    version = run("--version").strip().split()[-1]
    commands, group = [], ""
    for ln in run("help", "-a").splitlines():
        if ln and not ln.startswith(" "):
            group = ln.strip()
            continue
        m = CMD.match(ln)
        if m and not group.startswith(("External", "Command Aliases", "Developer-facing", "User-facing")):
            commands.append((m.group(1), m.group(2), group))
    nodes = []
    for name, desc, grp in commands:
        if name in ("citool", "gui", "gitk", "difftool", "mergetool", "instaweb"):
            continue
        text = run(name, "-h")
        usage = [ln.split("usage:", 1)[1].strip() if "usage:" in ln else ln.strip() for ln in text.splitlines()[:8] if ln.strip().startswith(("usage:", "or:"))]
        opts = []
        for ln in text.splitlines():
            m = OPT.match(ln)
            if m:
                opts.append({"flag": m.group(2).replace("[no-]", ""), "short": m.group(1) or "", "type": (m.group(3) or "").strip("<>=[]"), "description": m.group(4).strip()})
                continue
            m = SHORT.match(ln)
            if m:
                opts.append({"flag": m.group(1), "short": "", "type": (m.group(2) or "").strip("<>"), "description": m.group(3).strip()})
        nodes.append({"command": f"git {name}", "usage": " | ".join(u.replace("usage: ", "") for u in usage)[:300] or f"git {name}", "description": desc, "group": grp,
                      "aliases": [], "options": opts, "subcommands": []})
    out = {"client": version, "source": "https://git-scm.com/docs", "root": {"command": "git", "subcommands": nodes}}
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "git-cli.json"), "w") as f:
        json.dump(out, f, indent=1)
    print(f"git {version}: {len(nodes)} commands, {sum(len(n['options']) for n in nodes)} options")


if __name__ == "__main__":
    main()
