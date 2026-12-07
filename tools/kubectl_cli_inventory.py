#!/usr/bin/env python3
"""Collect every kubectl command, its usage and options from kubectl itself.

Walks `kubectl --help` recursively and writes docs/reference/kubernetes-cli.json in the
same shape as docker-cli.json. kubectl can run anywhere, e.g. inside the sandbox:

    KUBECTL="docker exec loci-sbx kubectl" python3 tools/kubectl_cli_inventory.py

(the CI job for the Kubernetes tower does exactly that and uploads the file).
"""
import json
import os
import re
import shlex
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KUBECTL = shlex.split(os.environ.get("KUBECTL", "kubectl"))
# the same walker reads oc (a kubectl with OpenShift commands): NAME=oc OUT=openshift SOURCE=...
NAME = os.environ.get("NAME", "kubectl")
OUT = os.environ.get("OUT", "kubernetes")
SOURCE = os.environ.get("SOURCE", "https://kubernetes.io/docs/reference/kubectl/generated/")
CMD = re.compile(r"^\s{2}([a-z][a-z0-9-]*)\s{2,}(.+)$")
FLAG = re.compile(r"^\s{4}(?:(-\w), )?(--[a-z0-9-]+)(?:=(.*?))?:\s*$")
SKIP = {"completion", "plugin", "alpha"}


def helptext(path):
    p = subprocess.run([*KUBECTL, *path, "--help"], capture_output=True, text=True, timeout=30)
    return p.stdout or p.stderr


def parse(path):
    lines = helptext(path).splitlines()
    node = {"command": NAME + " " + " ".join(path) if path else NAME, "usage": "", "description": "",
            "aliases": [], "options": [], "subcommands": []}
    if lines:
        node["description"] = lines[0].strip()
    section, subs = None, []
    i = 0
    while i < len(lines):
        ln = lines[i]
        if section == "Aliases" and ln.strip() and not ln.strip().endswith(":"):
            # kubectl prints aliases unindented: "poddisruptionbudget, pdb"
            names = [a.strip() for a in ln.split(",") if a.strip()]
            node["aliases"] = [NAME + " " + " ".join(path[:-1] + [a]) for a in names if path and a != path[-1]]
            section = "Aliases-done"
        elif ln and not ln[0].isspace():
            section = ln.rstrip(":")
        elif section == "Usage" and ln.strip():
            node["usage"] = ln.strip()
        elif section and ("Commands" in section) and (m := CMD.match(ln)):
            subs.append(m.group(1))
        elif section == "Options" and (m := FLAG.match(ln)):
            desc = lines[i + 1].strip() if i + 1 < len(lines) else ""
            node["options"].append({"flag": m.group(2), "short": m.group(1) or "", "type": "", "default": m.group(3) or "", "description": desc})
        i += 1
    for s in subs:
        if s in SKIP or (not path and s == "help"):
            continue
        node["subcommands"].append(parse(path + [s]))
    return node


def main():
    version = subprocess.run([*KUBECTL, "version", "--client", "-o", "json"], capture_output=True, text=True).stdout
    try:
        version = json.loads(version)["clientVersion"]["gitVersion"]
    except Exception:  # noqa: BLE001
        version = "unknown"
    root = parse([])
    out = {"client": version, "source": SOURCE, "root": root}
    os.makedirs(os.path.join(ROOT, "docs", "reference"), exist_ok=True)
    with open(os.path.join(ROOT, "docs", "reference", f"{OUT}-cli.json"), "w") as f:
        json.dump(out, f, indent=1)
    n = 0

    def count(nd):
        nonlocal n
        n += 1
        for c in nd["subcommands"]:
            count(c)
    count(root)
    print(f"{NAME} {version}: {n - 1} commands")


if __name__ == "__main__":
    main()
