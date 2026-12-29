#!/bin/bash
# qcl.sh <mp4> n kolom -> /tmp/m.jpg
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $1); rm -f /tmp/q_*.jpg
for i in $(seq 0 $(($2-1))); do t=$(python3 -c "print(($i+.5)*$D/$2)"); ffmpeg -v error -y -ss $t -i $1 -frames:v 1 -vf scale=426:-1 /tmp/q_$(printf %03d $i).jpg; done; montage /tmp/q_*.jpg -tile $3x -geometry +3+3 -quality 85 /tmp/m.jpg
