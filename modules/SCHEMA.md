# Tower format (schema 2)

A module is one JSON file in `modules/`: **one tower = one tool**. Read [`docs/LOCI-RULES.md`](../docs/LOCI-RULES.md) first; the platform rejects towers that break its mechanical rules.

```jsonc
{
  "schema": 2,
  "id": "docker",                      // lowercase, digits, dashes; also the file name
  "title": "Docker",
  "tower": "The Docker Tower",
  "order": 1,                          // position in the library
  "summary": "Shown on the library card.",
  "sandbox": {
    "kind": "docker",                  // folder in sandboxes/ with Dockerfile + sandbox.json
    "snapshot": "docker ps -a; ..."    // shown to the tutor when grading a task
  },
  "levels": [                          // top of the tower first; level N holds N apartments
    { "id": "level-1", "name": "Foundations", "apartments": [ { ...apartment } ] },
    { "id": "level-2", "name": "Images",      "apartments": [ { ... }, { ... } ] }
  ]
}
```

## Apartment (one chapter)

```jsonc
{
  "id": "workshop",
  "name": "The Workshop",
  "entrance": "a sliding barn door smelling of pine",
  "summary": "One sentence about the chapter.",
  "color": "#3d5a80",                  // roof colour in the 3D tower (optional)
  "seed": "",                          // change to get a different floor plan (optional)
  "rooms": [ { ...room } ],            // 3-6 rooms; the floor plan is generated from these
  "project": { ...task, "title": "...", "intro": "..." }   // optional multi-step task
}
```

## Room (one topic)

```jsonc
{ "id": "workbench", "name": "Workbench", "size": 3, "spots": [ { ...object } ] }
```

`size` is a relative floor area (1-3). Spots are walked in file order.

## Object (one concept = one lesson)

```jsonc
{
  "id": "from",                        // unique in the tower; also the id of its task
  "object": "Granite anvil",           // unique in the tower
  "icon": "chest",                     // picture from platform/public/icons.js
  "colors": ["#6c757d", "#343a40"],    // main + accent colour of the picture
  "concept": "FROM sets the base image every Dockerfile builds on",
  "senses": [                          // at least 6 different senses, max 15 words each
    { "sense": "sight",  "text": "A grey granite anvil, chiselled 'FROM' on its side" },
    { "sense": "sound",  "text": "A dull, deep CLANG when your hammer hits it" }
    // sight | sound | touch | smell | taste | weight | motion | scale | temperature
  ],
  "link": "Everything is hammered out on top of the anvil: FROM is the base you build on.",
  "body": "2-5 sentences from the official docs, max 120 words. `code` allowed.",
  "commands": [ { "cmd": "FROM python:3.12-alpine", "desc": "..." } ],   // max 2
  "cards": [ { "q": "...", "a": "..." } ],                                 // 2-4
  "source": "https://docs.docker.com/reference/dockerfile/#from",
  "explain": "Optional prompt for the Explain step.",
  "task": { ...task }                                                       // optional
}
```

## Task

```jsonc
{
  "prompt": "Build the Dockerfile in /workspace/web as web:1.0.",
  "hint": "docker build -t <name:tag> <folder>",
  "solution": "docker build -t web:1.0 /workspace/web",
  "setup": "optional bash run in the fresh sandbox before you start",
  "kind": "fix (optional): setup breaks something, the prompt describes the symptom",
  "checks": [
    { "desc": "Image web:1.0 exists",
      "cmd": "docker image inspect web:1.0 --format ok",
      "expect": "^ok$",
      "verify": "docker image ls web:1.0",
      "see": "a row for web:1.0" }
  ]
}
```

How a task runs:

1. **Start fresh sandbox** builds a new container from `sandboxes/<kind>/` (practice files in `/workspace`), runs `setup`, and the terminal opens inside it.
2. You work in the terminal.
3. **Check it yourself** lists every check with `verify` (a readable command the learner runs, with ▶ Terminal) and `see` (what its output should show). `cmd` stays the strict machine check; `verify` falls back to `cmd` when missing.
4. **Check** runs every `checks[].cmd` inside the sandbox; its output must match `expect` (a JavaScript regex; backslashes doubled in JSON).
5. The local model then reads your terminal history, the sandbox state (`sandbox.snapshot`) and the check results, and comments.

Apartment projects use the id `project-<apartment id>`.

Progress is stored per tower in `data/progress.json`. Re-importing a tower with the same id keeps progress for objects whose ids did not change.
