# Module format

A module is one JSON file in `modules/` (or imported from the Library page). One module = one tool = one palace.

```jsonc
{
  "schema": 1,
  "id": "git",                    // lowercase, digits, dashes; also the file name
  "title": "Git",
  "palace": "The Time Machine",   // the building/metaphor
  "order": 2,                     // position in the library (optional)
  "summary": "One or two sentences shown on the library card.",
  "layout": { "cols": 3 },        // floor-plan columns; rooms snake left-right, right-left
  "rooms": [
    {
      "id": "photo-album",        // unique within the module
      "place": "Photo Album",     // the location in the palace
      "concept": "Commits",       // what lives there
      "image": "A vivid, absurd scene that ties the place to the concept. `code` allowed.",
      "explain": "Prompt for the Explain step (optional).",
      "levels": {
        "basics":         { ...level },
        "under_the_hood": { ...level },
        "exam":           { ...level }
      }
    }
  ]
}
```

Any level may be left out. A level:

```jsonc
{
  "hook": "Optional one-liner shown on the Image step for this level.",
  "points":    ["Key fact. Use `backticks` for commands."],
  "commands":  [{ "cmd": "git commit -m 'msg'", "desc": "What it does." }],
  "mnemonics": [{ "cue": "Short hook", "meaning": "What it stands for." }],
  "cards":     [{ "q": "Question?", "a": "Answer." }],
  "tasks": [
    {
      "prompt":   "What to do in the lab.",
      "hint":     "Optional nudge.",
      "solution": "git commit -m 'first'",
      "setup":    "Optional command that prepares lab state (\"Prepare the lab\" button).",
      "timeout":  90,
      "check": {
        "output": "regex tested against the command's stdout+stderr (multiline)",
        "cmd":    "command run after yours to inspect lab state",
        "expect": "regex the check command's stdout must match"
      }
    }
  ]
}
```

How a task is judged:

1. Your command runs in the toolbox (`bash -lc`, working directory `/workspace`).
2. If `check.output` is set, it must match your output.
3. If `check.cmd` is set, it runs next and its output must match `check.expect`.
4. All present checks pass → the task is passed. With no `check`, the local model's verdict decides.
5. The local model always adds a short comment on your attempt.

Regexes are JavaScript regexes inside JSON strings, so backslashes are doubled: `"^1\\.1$"`.

Progress (cards, tasks, explanations, walks) is stored per module id in `data/progress.json`.
Re-importing a module with the same id replaces it and keeps your progress.
