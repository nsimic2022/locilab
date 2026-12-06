#!/usr/bin/env python3
"""Build the reference page data for a tower.

    python3 tools/build_reference.py docker

Reads docs/reference/<tool>-cli.json (made by docker_cli_inventory.py) and
docs/reference/<tool>-recipes.json, sorts every command into sections that
follow the tower's chapters, marks the commonly used ones, and writes
modules/reference/<tool>.json, which the platform serves at /api/reference/<tool>.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# ---------------------------------------------------------------- per-tool configuration
DOCKER_SECTIONS = [  # order matters: keys 1-9 on the page jump to the first nine
    ("containers", "Containers", "Run, inspect, enter and stop containers"),
    ("images", "Images", "Pull, tag, push, save and remove images"),
    ("build", "Build", "Dockerfiles, BuildKit and the build cache"),
    ("volumes", "Volumes", "Data that outlives a container"),
    ("networks", "Networks", "How containers find and reach each other"),
    ("compose", "Compose", "Multi-container apps from one YAML file"),
    ("oneliners", "One-liners", "Small combinations used every day"),
    ("debugging", "Debugging", "Find out why something does not work"),
    ("security", "Security", "Run containers with the least privilege"),
    ("cleanup", "Cleanup", "Get disk space back safely"),
    ("registry", "Registry", "Log in and share images"),
    ("system", "System", "Daemon info, events, contexts, plugins"),
    ("swarm", "Swarm", "Services, stacks, secrets across nodes"),
]

DOCKER_TOP = {
    "containers": "run exec ps container attach commit cp create diff export kill logs pause port rename restart rm start stats stop top unpause update wait",
    "images": "images image pull push tag rmi save load import history search manifest trust",
    "build": "build bake builder buildx",
    "volumes": "volume",
    "networks": "network",
    "compose": "compose",
    "registry": "login logout",
    "system": "system info version events inspect context plugin init debug scout",
    "swarm": "swarm node service stack secret config checkpoint",
}

def docker_common():
    raw = """run exec ps build pull push images login logout search version info inspect attach commit cp create diff
export history import kill load logs pause port rename restart rm rmi save start stats stop tag top unpause update wait events"""
    out = set(raw.split())
    pairs = """container ls,container prune,container inspect,container logs,container run,container exec,container rm,container stop,container start,container stats,
image ls,image prune,image inspect,image rm,image history,image tag,image pull,image push,image save,image load,
volume create,volume ls,volume inspect,volume rm,volume prune,
network create,network ls,network inspect,network rm,network connect,network disconnect,network prune,
system df,system prune,system info,system events,
builder prune,builder du,buildx build,buildx ls,buildx create,buildx use,buildx bake,buildx imagetools inspect,buildx du,buildx prune,
compose up,compose down,compose ps,compose logs,compose exec,compose run,compose build,compose pull,compose config,compose restart,compose stop,compose start,compose top,compose watch,compose ls,compose images,compose rm,compose cp,compose port,compose scale,
context ls,context use,context create,context inspect,manifest inspect"""
    out |= {p.strip() for p in pairs.replace("\n", "").split(",") if p.strip()}
    return out



GIT_SECTIONS = [
    ("basics", "Basics", "Create a repository, stage, commit, look at changes"),
    ("branches", "Branches", "Branch, switch, merge"),
    ("history", "History", "Read and search what happened"),
    ("remotes", "Remotes", "Clone, fetch, pull, push"),
    ("undo", "Undo", "Take changes back safely"),
    ("rewrite", "Rewrite", "Rebase, cherry-pick, amend"),
    ("oneliners", "One-liners", "Small combinations used every day"),
    ("rescue", "Rescue", "Get out of trouble"),
    ("inspect", "Inspect", "Find out what is going on"),
    ("stash", "Stash & worktrees", "Park work, work on two things at once"),
    ("tags", "Tags & releases", "Mark versions"),
    ("config", "Config & hooks", "Settings, aliases, attributes"),
    ("internals", "Internals", "Objects, refs and plumbing"),
    ("advanced", "Advanced", "Submodules, sparse checkout, bundles, patches"),
]
GIT_TOP = {
    "basics": "init add status commit diff rm mv restore show",
    "branches": "branch switch checkout merge merge-base",
    "history": "log blame reflog grep shortlog describe bisect range-diff whatchanged",
    "remotes": "clone remote fetch pull push ls-remote",
    "undo": "reset revert clean",
    "rewrite": "rebase cherry-pick cherry replace filter-branch",
    "stash": "stash worktree",
    "tags": "tag archive",
    "config": "config var help hook",
    "internals": "cat-file hash-object ls-tree ls-files rev-parse rev-list update-ref symbolic-ref write-tree read-tree commit-tree gc fsck count-objects prune repack pack-objects verify-pack show-ref for-each-ref check-ignore check-attr name-rev mktree update-index",
    "advanced": "submodule sparse-checkout bundle format-patch am apply notes rerere maintenance scalar fast-export fast-import send-email request-pull",
}
GIT_COMMON = set("""init clone add status commit diff log show restore rm mv branch switch checkout merge rebase cherry-pick
reset revert clean stash tag fetch pull push remote blame reflog grep bisect config cat-file ls-files worktree submodule
describe shortlog sparse-checkout check-ignore rev-parse archive""".split())

TOOLS = {
    "docker": {"sections": DOCKER_SECTIONS, "top": DOCKER_TOP, "common": docker_common, "fallback": "system",
               "url": lambda parts: "https://docs.docker.com/reference/cli/docker/" + "/".join(parts) + ("/" if parts else "")},
    "git": {"sections": GIT_SECTIONS, "top": GIT_TOP, "common": lambda: GIT_COMMON, "fallback": "advanced",
            "url": lambda parts: f"https://git-scm.com/docs/git-{parts[0]}" if parts else "https://git-scm.com/docs"},
}


def main(tool):
    cli = json.loads((ROOT / f"docs/reference/{tool}-cli.json").read_text())
    rec_path = ROOT / f"docs/reference/{tool}-recipes.json"
    recipes = json.loads(rec_path.read_text())["recipes"] if rec_path.exists() else []
    cfg = TOOLS[tool]
    section_of = {name: sec for sec, names in cfg["top"].items() for name in names.split()}
    common = cfg["common"]()
    commands = []

    def walk(node):
        for sub in node.get("subcommands", []):
            path = sub["command"].split()[1:]  # drop "docker"
            rel = " ".join(path)
            commands.append({
                "cmd": sub["command"],
                "usage": sub.get("usage", ""),
                "desc": sub.get("description", ""),
                "aliases": [a for a in sub.get("aliases", []) if a != sub["command"]],
                "section": section_of.get(path[0], cfg["fallback"]),
                "common": rel in common,
                "group": bool(sub.get("subcommands")),
                "url": cfg["url"](path),
                "options": [
                    {k: o[k] for k in ("flag", "short", "type", "description") if o.get(k)}
                    for o in sub.get("options", [])
                ],
            })
            walk(sub)

    walk(cli["root"])
    known = {s for s, *_ in cfg["sections"]}
    for r in recipes:
        assert r["section"] in known, r
    out = {
        "tool": tool,
        "client": cli.get("client"),
        "source": cli.get("source", "https://docs.docker.com/reference/cli/docker/"),
        "root": tool,
        "sections": [{"id": s, "title": t, "desc": d} for s, t, d in cfg["sections"]],
        "commands": commands,
        "recipes": recipes,
    }
    dest = ROOT / f"modules/reference/{tool}.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, indent=1) + "\n")
    print(f"{dest.relative_to(ROOT)}: {len(commands)} commands ({sum(c['common'] for c in commands)} common), {len(recipes)} recipes")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "docker")
