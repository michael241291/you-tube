cd /home/claude/you-tube/intinyaaje; export GEM_STYLE="$(cat tools/gemtts/style_cerita.txt)" GEM_MODELS=${GM:-gemini-3.8-flash-lite-tts,gemini-3.8-flash-tts}
for d in "$@"; do [ -s $d/voice.mp3 ] || { python3 tools/gemtts/bagi.py $d; r=$?; [ $r = 3 ] && exit 3; [ $r != 0 ] && { echo GAGAL $d $r; continue; }; rm -f $d/words.json; }
 [ -s $d/words.json ] || python3 tools/align.py $d 2>&1 | tail -3; done; echo TTSDONE
