#!/usr/bin/env bash
# What the web terminal runs: a shell inside the current sandbox.
if docker inspect -f '{{.State.Running}}' loci-sbx 2>/dev/null | grep -q true; then
  exec docker exec -it -e TERM=xterm-256color -w /workspace loci-sbx bash -l
fi
printf '\n  \033[1mNo sandbox yet.\033[0m Open a lesson or task in Loci Lab and press \033[1mStart\033[0m.\n'
printf '  A fresh sandbox is built for every task; this terminal then opens inside it.\n\n'
printf '  (This is the toolbox shell; it talks to the lab engine, not to your machine.)\n\n'
exec bash -l
