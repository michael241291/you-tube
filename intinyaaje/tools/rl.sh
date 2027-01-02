#!/bin/bash
# rl.sh <ep> : lembar QC 36 gambar
e=$1; d=/home/claude/you-tube/intinyaaje/episodes/$e; v=$d/$e-v2.mp4; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v)
ffmpeg -v error -y -i $v -vf "fps=36/$D,scale=216:-1,tile=12x3" -frames:v 1 /tmp/m.jpg; ffmpeg -hide_banner -i $v -vn -af ebur128=framelog=quiet -f null - 2>&1 | grep "I:"; echo $D
