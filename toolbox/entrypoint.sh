#!/usr/bin/env bash
set -e
python3 /opt/lab/exec_server.py &
# -W: writable terminal. Each browser connection runs shell.sh, which opens the current sandbox.
exec ttyd -W -p 7681 -t titleFixed="Loci Lab sandbox" -t fontSize=15 -t disableLeaveAlert=true /opt/lab/shell.sh
