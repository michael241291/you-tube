#!/bin/bash
# render berurutan sesuai /tmp/antri (satu nama per baris), berhenti di SELESAI
i=1; while true; do e=$(sed -n "${i}p" /tmp/antri 2>/dev/null); if [ -z "$e" ]; then sleep 5; continue; fi; [ "$e" = SELESAI ] && break; /home/claude/cerita.sh $e > /tmp/r_$e.log 2>&1; i=$((i+1)); done
