#!/usr/bin/env python3
"""Build modules/openshift.json (the OpenShift tower) from tools/levels/ocp_*.py.

    python3 -m tools.levels.build_openshift
"""
import json
from pathlib import Path

from .ocp_l12 import LEVEL1, LEVEL2
from .ocp_l3 import LEVEL3

ROOT = Path(__file__).resolve().parents[2]

SNAPSHOT = (
    "echo \"user: $(oc whoami 2>/dev/null)  project: $(oc project -q 2>/dev/null)\"; "
    "echo '## lab projects'; oc get projects --no-headers 2>/dev/null | grep '^lab-'; "
    "for p in $(oc get projects -o name 2>/dev/null | sed 's#.*/##' | grep '^lab-'); do "
    "echo \"## $p\"; oc get deploy,svc,route,bc,is,pods,cm,quota -n $p --no-headers 2>/dev/null | grep -v kube-root-ca | head -25; done"
)


def main():
    module = {
        "schema": 2,
        "id": "openshift",
        "title": "OpenShift",
        "tower": "The OpenShift Tower",
        "order": 4,
        "summary": "OpenShift from the Red Hat documentation, one concept per object, practised on your own OpenShift Local (CRC): oc and projects, apps and routes, builds and image streams, security constraints and RBAC, operators, templates and Helm, and troubleshooting.",
        "sandbox": {"kind": "openshift", "snapshot": SNAPSHOT},
        "levels": [LEVEL1, LEVEL2, LEVEL3],
    }
    path = ROOT / "modules/openshift.json"
    path.write_text(json.dumps(module, indent=1, ensure_ascii=False) + "\n")
    spots = [s for lv in module["levels"] for ap in lv["apartments"] for r in ap["rooms"] for s in r["spots"]]
    tasks = [s["task"] for s in spots if s.get("task")]
    projects = [ap["project"] for lv in module["levels"] for ap in lv["apartments"] if ap.get("project")]
    print(f"modules/openshift.json: {len(module['levels'])} levels, {len(spots)} objects, {len(tasks)} tasks "
          f"({sum(t.get('kind') == 'fix' for t in tasks)} fix-it), {len(projects)} projects")


if __name__ == "__main__":
    main()
