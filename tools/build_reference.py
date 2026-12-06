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

SECTIONS = [  # order matters: keys 1-9 on the page jump to the first nine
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

TOP = {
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
SECTION_OF = {name: sec for sec, names in TOP.items() for name in names.split()}

# Commands you will actually type in a normal working week.
def common_set():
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


def url_for(cmd):
    parts = cmd.split()[1:]
    return "https://docs.docker.com/reference/cli/docker/" + "/".join(parts) + "/" if parts else "https://docs.docker.com/reference/cli/docker/"


def main(tool):
    cli = json.loads((ROOT / f"docs/reference/{tool}-cli.json").read_text())
    rec_path = ROOT / f"docs/reference/{tool}-recipes.json"
    recipes = json.loads(rec_path.read_text())["recipes"] if rec_path.exists() else []
    common = common_set()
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
                "section": SECTION_OF.get(path[0], "system"),
                "common": rel in common,
                "group": bool(sub.get("subcommands")),
                "url": url_for(sub["command"]),
                "options": [
                    {k: o[k] for k in ("flag", "short", "type", "description") if o.get(k)}
                    for o in sub.get("options", [])
                ],
            })
            walk(sub)

    walk(cli["root"])
    known = {s for s, *_ in SECTIONS}
    for r in recipes:
        assert r["section"] in known, r
    out = {
        "tool": tool,
        "client": cli.get("client"),
        "source": "https://docs.docker.com/reference/cli/docker/",
        "sections": [{"id": s, "title": t, "desc": d} for s, t, d in SECTIONS],
        "commands": commands,
        "recipes": recipes,
    }
    dest = ROOT / f"modules/reference/{tool}.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, indent=1) + "\n")
    print(f"{dest.relative_to(ROOT)}: {len(commands)} commands ({sum(c['common'] for c in commands)} common), {len(recipes)} recipes")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "docker")
