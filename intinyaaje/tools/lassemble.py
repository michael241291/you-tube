#!/usr/bin/env python3
"""Rakit video panjang cerita kampung: lassemble.py <folder long> <hasil.mp4> [seed]
Tiap bab c0..cN punya voice.mp3, words.json, meta.json, cN.mp4, musik.json, sfx.json (frasa relatif bab). Musik & efek dibuat sekali untuk film utuh."""
import json,os,subprocess,sys,glob
H=os.path.abspath(sys.argv[1]);OUT=sys.argv[2];SEED=sys.argv[3] if len(sys.argv)>3 else '6';R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));F=H+'/full';os.makedirs(F,exist_ok=True)
sys.path.insert(0,R+'/tools/music');import compose as CP
run=lambda c:subprocess.run(c,check=True)
CH=sorted([os.path.basename(p) for p in glob.glob(H+'/c[0-9]')]);ENDS=[json.load(open(f'{H}/{c}/meta.json'))['END'] for c in CH];OFF=[sum(ENDS[:i]) for i in range(len(CH))];TOT=sum(ENDS);n=len(CH)
fc=''.join(f'[{i}:a]apad=whole_dur={ENDS[i]},atrim=0:{ENDS[i]},asetpts=PTS-STARTPTS[a{i}];' for i in range(n))+''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1[o]'
run(['ffmpeg','-v','error','-y',*sum([['-i',f'{H}/{c}/voice.mp3'] for c in CH],[]),'-filter_complex',fc,'-map','[o]','-ar','44100','-b:a','192k',f'{F}/voice.mp3'])
W=[];tx=[];mu={'bagian':[],'malam':[],'air':[],'hujan':[]};sx=[]
for i,c in enumerate(CH):
  d=f'{H}/{c}';w=CP.words(d);o=OFF[i]
  def tt(x):
    if isinstance(x,(int,float)):return min(float(x),ENDS[i])+o
    r=CP.find(w,x);assert r is not None,(c,x);return r+o
  W+=[[a,round(b+o,2),round(e+o,2)] for a,b,e in json.load(open(d+'/words.json'))];tx.append(open(d+'/script.txt').read().strip())
  m=json.load(open(d+'/musik.json'))
  mu['bagian']+=[[round(tt(a),2),b] for a,b in m['bagian']]
  for k in('malam','air','hujan'):mu[k]+=[[round(tt(a),2),round(tt(b),2)] for a,b in m.get(k,[])]
  sx+=[[k,round(tt(p),2),of,g] for k,p,of,g in json.load(open(d+'/sfx.json'))]
json.dump(W,open(F+'/words.json','w'),ensure_ascii=False);open(F+'/script.txt','w').write(' '.join(tx)+'\n');json.dump({'END':round(TOT,2),'CLIPS':[]},open(F+'/meta.json','w'));json.dump(mu,open(F+'/musik.json','w'));json.dump(sx,open(F+'/sfx.json','w'))
if '--cek' in sys.argv:print('cek OK',TOT);sys.exit()
run(['python3',R+'/tools/music/cerita.py',F,SEED])
open(F+'/list.txt','w').write(''.join(f"file '{H}/{c}/{c}.mp4'\n" for c in CH))
run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',F+'/list.txt','-c','copy',F+'/video.mp4'])
run(['python3',R+'/tools/music/remix.py',F,F+'/video.mp4',OUT,'0.26'])
print('OK',round(TOT,1),[round(o,1) for o in OFF])
