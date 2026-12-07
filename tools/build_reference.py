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

K8S_SECTIONS = [
    ("basics", "Basics", "Create, list, change and delete objects"),
    ("workloads", "Workloads", "Roll out, scale and update"),
    ("troubleshoot", "Troubleshoot", "Logs, exec, describe, debug"),
    ("oneliners", "One-liners", "Small combinations used every day"),
    ("rescue", "Fix it", "When something is broken"),
    ("inspect", "Inspect", "Find out what is going on"),
    ("cluster", "Cluster & nodes", "Nodes, taints, drains"),
    ("config", "Config & access", "Contexts, RBAC checks, API discovery"),
    ("advanced", "Advanced", "Kustomize, diff, patch, replace"),
]
K8S_TOP = {
    "basics": "create get run expose delete apply explain edit label annotate",
    "workloads": "rollout scale autoscale set wait",
    "troubleshoot": "logs describe exec port-forward proxy cp attach debug events top",
    "cluster": "cluster-info cordon uncordon drain taint certificate",
    "config": "config auth api-resources api-versions version",
    "advanced": "kustomize diff patch replace",
}
K8S_COMMON = set("""create get run expose delete apply explain edit label annotate rollout scale autoscale set wait logs describe exec
port-forward cp debug events top cluster-info cordon uncordon drain taint config auth api-resources version diff patch""".split()) | {
    "create " + x for x in "deployment service namespace configmap secret job cronjob role rolebinding clusterrole clusterrolebinding serviceaccount ingress quota pdb".split()
} | {"rollout " + x for x in "status undo history restart pause resume".split()} | {
    "set " + x for x in "image env resources".split()} | {"config " + x for x in "get-contexts use-context set-context view current-context".split()} | {
    "auth can-i", "create secret generic", "create secret tls", "create secret docker-registry", "create service clusterip", "create service nodeport"}

def k8s_url(parts):
    """kubectl create deployment -> .../generated/kubectl_create/kubectl_create_deployment/"""
    base = "https://kubernetes.io/docs/reference/kubectl/generated/"
    return base + "".join("kubectl_" + "_".join(parts[: i + 1]) + "/" for i in range(len(parts))) if parts else base

OCP_SECTIONS = [
    ("basics", "Basics", "Log in, projects, create, list, change and delete"),
    ("apps", "Apps & routes", "new-app, expose, routes, oc set, rollouts"),
    ("builds", "Builds & images", "BuildConfigs, S2I, image streams, tags"),
    ("troubleshoot", "Troubleshoot", "Logs, rsh, rsync, debug, events"),
    ("oneliners", "One-liners", "Small combinations used every day"),
    ("rescue", "Fix it", "When something is broken"),
    ("security", "Security", "SCCs, roles, groups, can-i"),
    ("admin", "Cluster admin", "oc adm: operators, nodes, upgrades, must-gather"),
    ("config", "Config & API", "kubeconfig, API discovery, explain"),
    ("advanced", "Advanced", "Templates, kustomize, patch, replace, plugins"),
]
OCP_TOP = {
    "basics": "login logout whoami project projects new-project status get describe create delete apply edit label annotate",
    "apps": "new-app expose rollout rollback scale autoscale set wait run",
    "builds": "new-build start-build cancel-build import-image tag image registry",
    "troubleshoot": "logs exec rsh rsync debug port-forward proxy cp attach events",
    "security": "auth policy create-token",
    "admin": "adm cluster-info",
    "config": "config api-resources api-versions explain version extract completion",
    "advanced": "process kustomize diff patch replace plugin observe idle",
}
OCP_COMMON = set("""login logout whoami project projects new-project status get describe create delete apply edit label annotate
new-app expose rollout rollback scale set logs exec rsh rsync debug port-forward cp events new-build start-build cancel-build
import-image tag explain api-resources extract process patch version""".split()) | {
    "create " + x for x in "route deployment configmap secret quota serviceaccount".split()} | {
    "create route " + x for x in "edge passthrough reencrypt".split()} | {
    "set " + x for x in "env probe volumes triggers image serviceaccount resources".split()} | {
    "rollout " + x for x in "status undo history restart".split()} | {
    "adm " + x for x in "policy groups top must-gather inspect upgrade node-logs".split()} | {
    "adm policy " + x for x in "add-role-to-user add-role-to-group add-scc-to-user who-can remove-role-from-user add-cluster-role-to-user".split()} | {
    "adm groups new", "adm groups add-users", "adm top pod", "adm top node", "auth can-i", "image mirror", "registry login"}

TOOLS = {
    "docker": {"sections": DOCKER_SECTIONS, "top": DOCKER_TOP, "common": docker_common, "fallback": "system",
               "url": lambda parts: "https://docs.docker.com/reference/cli/docker/" + "/".join(parts) + ("/" if parts else "")},
    "kubernetes": {"sections": K8S_SECTIONS, "top": K8S_TOP, "common": lambda: K8S_COMMON, "fallback": "advanced", "url": k8s_url},
    "openshift": {"sections": OCP_SECTIONS, "top": OCP_TOP,
                  "sub": {"create route": "apps", "create deployment": "apps", "create imagestream": "builds", "create imagestreamtag": "builds",
                          "create build": "builds", "adm policy": "security", "adm groups": "security", "create role": "security",
                          "create rolebinding": "security", "create clusterrole": "security", "create clusterrolebinding": "security",
                          "create serviceaccount": "security", "adm top": "troubleshoot", "adm must-gather": "troubleshoot", "adm inspect": "troubleshoot"}, "common": lambda: OCP_COMMON, "fallback": "advanced",
                  "url": lambda parts: "https://docs.redhat.com/en/documentation/openshift_container_platform/latest/html/cli_tools/openshift-cli-oc"},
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
                "section": next((sec for pre, sec in cfg.get("sub", {}).items() if rel == pre or rel.startswith(pre + " ")),
                                section_of.get(path[0], cfg["fallback"])),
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
        "root": cli["root"].get("command", tool),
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
