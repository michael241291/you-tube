#!/bin/bash
# rr.sh <dir> : render semua frame, otomatis lanjut kalau browser mati (kehabisan memori). Keluar 1 kalau tetap gagal.
cd /home/claude/you-tube/intinyaaje; d=$1
for k in 1 2 3 4 5 6 7 8; do
 curl -s -o /dev/null http://127.0.0.1:8770/ || { setsid nohup python3 -m http.server 8770 --bind 127.0.0.1 >/dev/null 2>&1 & sleep 1; }
 o=$(RESUME=1 JPG=1 node engine3d/render.js $d 2>&1); n=$(echo "$o" | sed -n 's/^done //p'); echo "$o" | grep -E "^E" | sort | uniq -c | head -3
 if [ -n "$n" ] && [ "$(ls $d/fr | wc -l)" = "$n" ]; then echo "done $n"; exit 0; fi; echo "ulang $k ($(ls $d/fr | wc -l) frame)"; sleep 8; done; echo GAGAL_RENDER; exit 1
