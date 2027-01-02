# w3.sh <ep> : tunggu CERITADONE ep (log baru) maks 570 dtk
cd /home/claude/you-tube/intinyaaje; for i in $(seq 56); do grep -q CERITADONE /tmp/r_$1.log && [ -f episodes/$1/$1-v2.mp4 ] && [ ! -d episodes/$1/fr ] && break; sleep 10; done; ls episodes/$1/fr 2>/dev/null | wc -l; tail -2 /tmp/r_$1.log; tail -1 /tmp/lr9.log; date -u
