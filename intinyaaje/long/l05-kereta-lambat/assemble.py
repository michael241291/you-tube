#!/usr/bin/env python3
"""Rakit l05: c0..c7 (render 3D 1920x1080) -> satu video + suara + backsound orisinal (compose.py) -> l05-kereta-lambat-final.mp4"""
import json,os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(os.path.join(H,'..','..'));F=os.path.join(H,'full');os.makedirs(F,exist_ok=True)
sys.path.insert(0,os.path.join(R,'tools','music'));import compose as CP
run=lambda c:subprocess.run(c,check=True)
CH=[f'c{i}' for i in range(8)];ENDS=[json.load(open(f'{H}/{c}/meta.json'))['END'] for c in CH];OFF=[sum(ENDS[:i]) for i in range(8)];TOT=sum(ENDS)
# suara penuh (tiap bab diberi jeda sampai END-nya)
ins=sum([['-i',f'{H}/{c}/voice.mp3'] for c in CH],[])
fc=''.join(f'[{i}:a]apad=whole_dur={ENDS[i]}[a{i}];' for i in range(8))+''.join(f'[a{i}]' for i in range(8))+'concat=n=8:v=0:a=1[o]'
run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',fc,'-map','[o]','-ar','44100','-b:a','192k',f'{F}/voice.mp3'])
W=[];txt=[]
for i,c in enumerate(CH):
  W+=[[w,round(a+OFF[i],2),round(b+OFF[i],2)] for w,a,b in json.load(open(f'{H}/{c}/words.json'))];txt.append(open(f'{H}/{c}/script.txt').read().strip())
json.dump(W,open(f'{F}/words.json','w'),ensure_ascii=False);open(f'{F}/script.txt','w').write(' '.join(txt)+'\n')
json.dump({'END':round(TOT,2),'CLIPS':[]},open(f'{F}/meta.json','w'))
# transisi bab: whoosh pelan di awal tiap bab
json.dump([['whoosh',p,-0.35,0.3] for p in ['ceritanya dimulai','lalu apa hubungannya','masalah kedua','masalah ketiga','masalah keempat','lalu kenapa nggak']],open(f'{F}/sfx.json','w'))
# "Jadi" (jeda musik + resolusi tenang) harus di bab penutup c7, bukan "jadi" pertama di paruh kedua
of=CP.find
CP.find=lambda w,p,after=0.0:of(w,p,OFF[7]-0.5) if p=='jadi' else of(w,p,after)
print(CP.compose(F,'penasaran',5))
lst=f'{F}/list.txt';open(lst,'w').write(''.join(f"file '{H}/{c}/{c}.mp4'\n" for c in CH))
run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy',f'{F}/video.mp4'])
run(['python3',os.path.join(R,'tools','music','remix.py'),F,f'{F}/video.mp4',f'{H}/l05-kereta-lambat-final.mp4','0.16'])
print('OK',TOT,[round(o,1) for o in OFF])
