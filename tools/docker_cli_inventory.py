#!/usr/bin/env python3
"""Collect every Docker CLI command, its usage, aliases and options from the CLI itself.

Walks `docker --help` recursively (including the compose and buildx plugins) and
writes:
  docs/reference/docker-cli.json   machine-readable inventory
  docs/reference/docker-cli.md     human-readable reference

Run on any machine with Docker installed:  python3 tools/docker_cli_inventory.py
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "reference")
SECTION = re.compile(r"^([A-Z][A-Za-z ]*Commands|Commands|Subcommands):\s*$")
CMD_LINE = re.compile(r"^\s{2,}([a-z][a-z0-9-]*)\*?\s{2,}(.+)$")
OPT_LINE = re.compile(r"^\s+(?:(-\w),\s+)?(--[a-z0-9-]+)(?:\s+([a-zA-Z<>\[\]|.]+))?\s{2,}(.*)$")


def helptext(path):
    p = subprocess.run(["docker", *path, "--help"], capture_output=True, text=True, timeout=30)
    return p.stdout or p.stderr


def parse(path, depth=0):
    text = helptext(path)
    lines = text.splitlines()
    node = {"command": "docker " + " ".join(path) if path else "docker", "usage": "", "description": "",
            "aliases": [], "options": [], "subcommands": []}
    section = None
    desc_lines = []
    for i, ln in enumerate(lines):
        if ln.startswith("Usage:"):
            node["usage"] = ln.split("Usage:", 1)[1].strip()
            continue
        if ln.startswith("Aliases:"):
            node["aliases"] = [a.strip() for a in lines[i + 1].split(",")] if i + 1 < len(lines) else []
            section = "aliases"
            continue
        if SECTION.match(ln):
            section = "commands"
            continue
        if re.match(r"^(Options|Flags|Global Options):\s*$", ln):
            section = "global" if ln.startswith("Global") else "options"
            continue
        if re.match(r"^[A-Z][A-Za-z ]+:\s*$", ln):
            section = "other"
            continue
        if section is None and node["usage"] and ln.strip() and not desc_lines and not ln.startswith(" "):
            desc_lines.append(ln.strip())
        if section == "commands":
            m = CMD_LINE.match(ln)
            if m and depth < 3:
                name = m.group(1)
                if name == "help":
                    continue
                child = parse(path + [name], depth + 1)
                if not child["description"]:
                    child["description"] = m.group(2).strip()
                node["subcommands"].append(child)
        elif section == "options":
            m = OPT_LINE.match(ln)
            if m:
                short, long_, typ, desc = m.groups()
                node["options"].append({"flag": long_, "short": short or "", "type": typ or "", "description": desc.strip()})
            elif node["options"] and ln.startswith(" " * 20) and ln.strip():
                node["options"][-1]["description"] += " " + ln.strip()
    node["description"] = desc_lines[0] if desc_lines else ""
    return node


def flatten(node, out):
    out.append(node)
    for c in node["subcommands"]:
        flatten(c, out)
    return out


def to_md(root, version):
    rows = [n for n in flatten(root, []) if n["command"] != "docker"]
    md = [f"# Docker CLI reference (generated)", "",
          f"Generated from `docker --help` (client {version}) by `tools/docker_cli_inventory.py`. "
          f"{len(rows)} commands. Official pages: https://docs.docker.com/reference/cli/docker/", ""]
    md.append("| Command | What it does |")
    md.append("|---|---|")
    for n in rows:
        md.append(f"| `{n['command']}` | {n['description'].replace('|', '/')} |")
    md.append("")
    for n in rows:
        md.append(f"## {n['command']}")
        md.append("")
        if n["description"]:
            md.append(n["description"])
            md.append("")
        if n["usage"]:
            md.append(f"```\n{n['usage']}\n```")
        if n["aliases"]:
            md.append(f"Aliases: {', '.join('`' + a + '`' for a in n['aliases'])}")
            md.append("")
        if n["options"]:
            md.append("| Option | Type | Description |")
            md.append("|---|---|---|")
            for o in n["options"]:
                flag = f"{o['short']}, {o['flag']}" if o["short"] else o["flag"]
                md.append(f"| `{flag}` | {o['type']} | {o['description'].replace('|', '/')} |")
            md.append("")
    return "\n".join(md)


if __name__ == "__main__":
    version = subprocess.run(["docker", "version", "--format", "{{.Client.Version}}"], capture_output=True, text=True).stdout.strip()
    root = parse([])
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "docker-cli.json"), "w") as f:
        json.dump({"client": version, "root": root}, f, indent=1)
    with open(os.path.join(OUT, "docker-cli.md"), "w") as f:
        f.write(to_md(root, version))
    allc = flatten(root, [])
    print(f"client {version}: {len(allc) - 1} commands, {sum(len(n['options']) for n in allc)} options", file=sys.stderr)
