import sys;sys.path.insert(0,'/home/claude/you-tube/intinyaaje/tools/music');import compose as C
d=sys.argv[1];w=C.words(d);print(','.join(str(round(C.find(w,p)+.9,1)) for p in sys.argv[2:]))
