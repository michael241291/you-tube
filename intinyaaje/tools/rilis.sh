#!/bin/bash
# rilis.sh <ep> <detik cover> : sampul, salin -v5, commit, push, cek URL
cd /home/claude/you-tube/intinyaaje; e=$1; d=episodes/$e
ffmpeg -v error -y -ss $2 -i $d/$e-v2.mp4 -frames:v 1 -q:v 3 $d/cover.jpg; mv $d/$e-v2.mp4 $d/$e-v5.mp4; rm -rf $d/st $d/*-v1.mp4
cd ..; git add intinyaaje/engine3d intinyaaje/tools intinyaaje/remake intinyaaje/$d; git -c user.name=claude commit -q -m "Cerita kampung: $e

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018uoJ3aVRyRsDiQJQkJ9bgM"
git push -q origin HEAD:main 2>&1 | tail -2; git show --stat HEAD --format=%h | tail -20
for f in $e-v5.mp4 cover.jpg subtitle.id.srt; do for i in 1 2 3 4 5 6; do c=$(curl -s -o /dev/null -w "%{http_code}" -I "https://raw.githubusercontent.com/michael241291/you-tube/main/intinyaaje/$d/$f"); [ $c = 200 ] && break; sleep 5; done; echo $f $c; done
