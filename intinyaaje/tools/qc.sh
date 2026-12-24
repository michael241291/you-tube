#!/bin/bash
e=$1; d=/home/claude/you-tube/intinyaaje/episodes/$e; v=$d/$e-v2.mp4
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v); echo "$e dur $dur"
ffmpeg -i $v -af volumedetect -vn -f null - 2>&1 | grep -oE "(mean|max)_volume: [-0-9.]+ dB"
rm -rf /tmp/qc; mkdir -p /tmp/qc; n=12
for i in $(seq 0 $((n-1))); do t=$(python3 -c "print(round(0.4+($dur-1.2)*$i/($n-1),2))"); ffmpeg -v error -y -ss $t -i $v -frames:v 1 -vf scale=270:480 /tmp/qc/f_$i.jpg; done
python3 -c "
from PIL import Image
S=Image.new('RGB',(270*6,480*2))
for i in range($n):S.paste(Image.open(f'/tmp/qc/f_{i}.jpg'),((i%6)*270,(i//6)*480))
S.save('/tmp/qc_$e.jpg')"
