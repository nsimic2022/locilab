#!/usr/bin/env python3
"""Merge the Python-authored levels into modules/docker.json.

Levels 1-3 live directly in the JSON. Levels written in tools/levels/docker_level*.py
replace any level with the same id, so re-running is safe.

    python3 -m tools.levels.build_docker
"""
import importlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PATH = ROOT / "modules/docker.json"
LEVELS = ["docker_level4", "docker_level5"]


def main():
    m = json.loads(PATH.read_text())
    for name in LEVELS:
        try:
            mod = importlib.import_module(f"tools.levels.{name}")
        except ModuleNotFoundError as e:
            if e.name == f"tools.levels.{name}":
                continue
            raise
        lv = mod.LEVEL
        m["levels"] = [x for x in m["levels"] if x["id"] != lv["id"]] + [lv]
    m["levels"].sort(key=lambda x: int(x["id"].split("-")[1]))
    PATH.write_text(json.dumps(m, indent=1, ensure_ascii=False) + "\n")
    n = sum(len(r["spots"]) for lv in m["levels"] for ap in lv["apartments"] for r in ap["rooms"])
    print(f"{PATH.relative_to(ROOT)}: {len(m['levels'])} levels, {n} objects")


if __name__ == "__main__":
    main()
