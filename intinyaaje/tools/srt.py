#!/usr/bin/env python3
"""words.json -> subtitle .srt (frasa 3-6 kata, putus di tanda baca)."""
import json,sys
ep=sys.argv[1];w=json.load(open(f'{ep}/words.json'));script=open(f'{ep}/script.txt').read().split()
def ts(t):h=int(t//3600);m=int(t%3600//60);s=t%60;return f"{h:02}:{m:02}:{int(s):02},{int(round((s%1)*1000)):03}".replace(',1000',',999')
out=[];cur=[]
for i,x in enumerate(w):
    tok=script[i] if i<len(script) else x[0]
    cur.append((tok,x[1],x[2]))
    if len(cur)>=6 or (len(cur)>=3 and tok[-1] in '.,!?:') :out.append(cur);cur=[]
if cur:out.append(cur)
lines=[]
for k,c in enumerate(out,1):
    end=c[-1][2] if k==len(out) else min(c[-1][2]+0.15,out[k][0][1])
    lines.append(f"{k}\n{ts(c[0][1])} --> {ts(end)}\n{' '.join(t for t,_,_ in c)}\n")
open(f'{ep}/subtitle.id.srt','w').write('\n'.join(lines));print(ep,len(out))
