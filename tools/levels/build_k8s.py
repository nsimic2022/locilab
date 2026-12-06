#!/usr/bin/env python3
"""Build modules/kubernetes.json (the Kubernetes tower) from tools/levels/k8s_*.py.

    python3 -m tools.levels.build_k8s
"""
import importlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

SNAPSHOT = (
    "kubectl get ns --no-headers 2>/dev/null | grep -vE '^kube-' ; "
    "echo '## workloads'; kubectl get deploy,sts,ds,job,cronjob,pods -A --no-headers 2>/dev/null | grep -v kube-system | head -40; "
    "echo '## network and config'; kubectl get svc,ing,netpol,cm,secret,pvc -A --no-headers 2>/dev/null | grep -vE 'kube-system|kube-root-ca|kubernetes ' | head -30; "
    "echo '## context namespace'; kubectl config view --minify -o jsonpath='{..namespace}'"
)


def levels():
    out = []
    for mod, names in (("k8s_l12", ("LEVEL1", "LEVEL2")), ("k8s_l3", ("LEVEL3",)), ("k8s_l4", ("LEVEL4",))):
        try:
            m = importlib.import_module(f"tools.levels.{mod}")
        except ModuleNotFoundError as e:
            if e.name == f"tools.levels.{mod}":
                continue
            raise
        out += [getattr(m, n) for n in names]
    return out


def main():
    module = {
        "schema": 2,
        "id": "kubernetes",
        "title": "Kubernetes",
        "tower": "The Kubernetes Tower",
        "order": 3,
        "summary": "Kubernetes from the official documentation, one concept per object, practised on a real one-node cluster: architecture and kubectl, Pods and workloads, Services and networking, configuration and storage, scheduling, security, troubleshooting and packaging.",
        "sandbox": {"kind": "kubernetes", "snapshot": SNAPSHOT},
        "levels": levels(),
    }
    path = ROOT / "modules/kubernetes.json"
    path.write_text(json.dumps(module, indent=1, ensure_ascii=False) + "\n")
    spots = [s for lv in module["levels"] for ap in lv["apartments"] for r in ap["rooms"] for s in r["spots"]]
    tasks = [s["task"] for s in spots if s.get("task")]
    projects = [ap["project"] for lv in module["levels"] for ap in lv["apartments"] if ap.get("project")]
    print(f"modules/kubernetes.json: {len(module['levels'])} levels, {len(spots)} objects, {len(tasks)} tasks "
          f"({sum(t.get('kind') == 'fix' for t in tasks)} fix-it), {len(projects)} projects")


if __name__ == "__main__":
    main()
