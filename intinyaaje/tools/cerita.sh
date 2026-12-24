#!/bin/bash
# cerita.sh <ep> : render + musik cerita -> -v2.mp4
cd /home/claude/you-tube/intinyaaje; e=$1; d=episodes/$e; s=$(date +%s); rm -rf $d/fr $d/st
curl -s -o /dev/null http://127.0.0.1:8770/ || { setsid nohup python3 -m http.server 8770 --bind 127.0.0.1 >/dev/null 2>&1 & sleep 1; }
JPG=1 node engine3d/render.js $d 2>&1 | grep -E "^E|done"
python3 engine3d/build.py $d $d/$e-v1.mp4 >/dev/null && python3 tools/music/cerita.py $d $(echo $e | tr -dc 0-9 | head -c 3) && python3 tools/music/remix.py $d $d/$e-v1.mp4 $d/$e-v2.mp4 0.30 | tail -1
python3 tools/srt.py $d >/dev/null 2>&1; rm -rf $d/fr; echo "CERITADONE $(( $(date +%s)-s ))s"
