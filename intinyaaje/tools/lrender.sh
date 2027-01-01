#!/bin/bash
# lrender.sh <folder long> : antre bab dari /tmp/lq (satu bab per baris, akhiri SELESAI)
cd /home/claude/you-tube/intinyaaje; L=$1; i=1
while true; do c=$(sed -n "${i}p" /tmp/lq 2>/dev/null); [ -z "$c" ] && { sleep 5; continue; }; [ "$c" = SELESAI ] && break; d=$L/$c; s=$(date +%s); rm -rf $d/fr $d/st
 curl -s -o /dev/null http://127.0.0.1:8770/ || { setsid nohup python3 -m http.server 8770 --bind 127.0.0.1 >/dev/null 2>&1 & sleep 1; }
 LAND=1 bash tools/rr.sh $d || { echo "$c GAGAL"; i=$((i+1)); continue; }
 ffmpeg -v error -y -framerate 30 -i $d/fr/f_%05d.jpg -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 $d/$c.mp4 && rm -rf $d/fr; echo "$c SELESAI $(( $(date +%s)-s ))s"; i=$((i+1)); done; echo RENDERDONE
