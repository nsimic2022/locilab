"""Small builders that keep tower content readable in Python and emit schema-2 JSON."""

SENSE_ORDER = ["sight", "sound", "touch", "smell", "taste", "weight", "motion", "scale", "temperature"]


def check(desc, cmd, expect, verify, see):
    """cmd/expect: the strict machine check. verify/see: what a person types and looks for."""
    return {"desc": desc, "cmd": cmd, "expect": expect, "verify": verify, "see": see}


def task(prompt, hint, solution, checks, setup=""):
    t = {"prompt": prompt, "hint": hint, "solution": solution, "checks": checks}
    if setup:
        t["setup"] = setup
    return t


def fix(prompt, hint, solution, checks, setup):
    """A break-fix task: setup breaks something, the learner finds out what and repairs it."""
    t = task(prompt, hint, solution, checks, setup)
    t["kind"] = "fix"
    return t


def spot(id, obj, icon, colors, concept, senses, link, body, commands, cards, source, task=None):
    s = {
        "id": id,
        "object": obj,
        "icon": icon,
        "colors": colors,
        "concept": concept,
        "senses": [{"sense": k, "text": senses[k]} for k in SENSE_ORDER if k in senses],
        "link": link,
        "body": body,
        "commands": [{"cmd": c, "desc": d} for c, d in commands],
        "cards": [{"q": q, "a": a} for q, a in cards],
        "source": source,
    }
    if task:
        s["task"] = task
    return s


# ---- Git tower helpers
import shlex as _shlex


def mk(path, *msgs, origin=None):
    """Shell for a practice repo at /workspace/PATH (or an absolute path) with one commit per message."""
    p = path if path.startswith("/") else f"/workspace/{path}"
    o = f"--bare-origin {origin} " if origin else ""
    return f"mkrepo {o}{p} " + " ".join(_shlex.quote(m) for m in msgs)


def g(repo, args):
    """git -C /workspace/REPO ARGS"""
    return f"git -C /workspace/{repo} {args}"
