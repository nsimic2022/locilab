#!/usr/bin/env bash
# What the web terminal runs: a shell inside the current sandbox.
# If no sandbox is running yet, a fresh practice sandbox is created first,
# so commands always run where the practice files (/workspace) live.

running() { docker inspect -f '{{.State.Running}}' loci-sbx 2>/dev/null | grep -q true; }

if ! running; then
  printf '\n  \033[1mPreparing a fresh practice sandbox…\033[0m\n'
  printf '  (the very first one builds its image, 1-3 minutes; later ones take seconds)\n\n'
  banner=$'\n  \033[1;31mPractice:\033[0m a fresh sandbox, just for you. Break anything.\n  Practice files are in /workspace. Tasks in Loci Lab start their own fresh sandbox.\n'
  body=$(python3 -c 'import json,sys; print(json.dumps({"kind":"docker","banner":sys.argv[1],"tag":"practice","fresh":True}))' "$banner")
  if ! out=$(curl -sS --max-time 1500 -X POST -H 'Content-Type: application/json' -d "$body" http://127.0.0.1:7700/sandbox 2>&1) || ! running; then
    printf '  \033[31mCould not start a sandbox:\033[0m %s\n\n' "$out"
    printf '  You are in the toolbox shell instead (no practice files here).\n\n'
    exec bash -l
  fi
fi
# tmux (invisible) lets Loci Lab paste commands at your prompt; older sandbox images fall back to plain bash.
exec docker exec -it -e TERM=xterm-256color -w /workspace loci-sbx \
  sh -c 'if command -v tmux >/dev/null; then exec tmux new-session -A -s lab -c /workspace bash -l; else exec bash -l; fi'
