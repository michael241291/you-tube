#!/bin/bash
# tambal.sh <ep-dir> <video.mp4> "a-b c-d" : render ulang rentang detik, sambung hemat memori, suara tetap. LAND=1 untuk video panjang.
cd "$(dirname "$0")/.."; d=$1; v=$2; T=$(mktemp -d); X="-c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -threads 2"; N=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $v)
rm -rf $d/fr; prev=0; i=0; : > $T/l.txt
seg(){ [ $2 -gt $1 ] || return; i=$((i+1)); ffmpeg -v error -y -ss $(python3 -c "print(max(0,($1-.5)/30) if $1 else 0)") -i $v -frames:v $(($2-$1)) -an $X $T/s$i.mp4; echo "file '$T/s$i.mp4'" >> $T/l.txt; }
for r in $3; do fa=$(python3 -c "print(round(${r%-*}*30))"); fb=$(python3 -c "print(round(${r#*-}*30))"); FROM=$fa TO=$((fb-1)) JPG=1 node engine3d/render.js $d >/dev/null 2>&1
 seg $prev $fa; i=$((i+1)); ffmpeg -v error -y -framerate 30 -start_number $fa -i $d/fr/f_%05d.jpg -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -frames:v $((fb-fa)) $X $T/s$i.mp4; echo "file '$T/s$i.mp4'" >> $T/l.txt; prev=$fb; rm -rf $d/fr; done
seg $prev $N; ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -i $v -map 0:v -map 1:a -c copy -movflags +faststart $T/o.mp4 && M=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 $T/o.mp4) && echo "frame $N -> $M" && [ $N = $M ] && mv $T/o.mp4 $v; rm -rf $T
