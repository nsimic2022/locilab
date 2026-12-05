#!/usr/bin/env bash
set -e

# First start: copy the practice files into the shared workspace.
if [ -z "$(ls -A /workspace 2>/dev/null)" ]; then
  cp -r /opt/seed/. /workspace/
fi

python3 /opt/lab/exec_server.py &

# -W makes the terminal writable (ttyd is read-only by default).
exec ttyd -W -p 7681 -t titleFixed="Loci Lab terminal" -t fontSize=15 bash -l
