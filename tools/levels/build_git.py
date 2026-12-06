#!/usr/bin/env python3
"""Build modules/git.json (the Git tower) from tools/levels/git_*.py.

    python3 -m tools.levels.build_git
"""
import json
from pathlib import Path

from .git_l12 import LEVEL1, LEVEL2
from .git_l3 import LEVEL3
from .git_l4 import LEVEL4

ROOT = Path(__file__).resolve().parents[2]

SNAPSHOT = (
    "for d in /workspace/*/; do [ -d \"$d.git\" ] || continue; echo \"## $d\"; "
    "git -C \"$d\" status -sb 2>/dev/null | head -12; git -C \"$d\" log --oneline --graph --all -8 2>/dev/null; done; "
    "echo '## remotes'; ls /srv/git 2>/dev/null"
)

MODULE = {
    "schema": 2,
    "id": "git",
    "title": "Git",
    "tower": "The Git Tower",
    "order": 2,
    "summary": "Git from the official documentation and the Pro Git book, one concept per object: the three areas, commits, branches, history, remotes, undoing, rewriting, stash and tags, internals, team workflows and big repositories.",
    "sandbox": {"kind": "git", "snapshot": SNAPSHOT},
    "levels": [LEVEL1, LEVEL2, LEVEL3, LEVEL4],
}


def main():
    path = ROOT / "modules/git.json"
    path.write_text(json.dumps(MODULE, indent=1, ensure_ascii=False) + "\n")
    spots = [s for lv in MODULE["levels"] for ap in lv["apartments"] for r in ap["rooms"] for s in r["spots"]]
    tasks = [s["task"] for s in spots if s.get("task")]
    projects = [ap["project"] for lv in MODULE["levels"] for ap in lv["apartments"] if ap.get("project")]
    print(f"modules/git.json: {len(MODULE['levels'])} levels, {len(spots)} objects, {len(tasks)} tasks "
          f"({sum(t.get('kind') == 'fix' for t in tasks)} fix-it), {len(projects)} projects")


if __name__ == "__main__":
    main()
