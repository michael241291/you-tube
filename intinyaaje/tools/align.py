# python3 align.py <dir> [model]  -> dir/words.json (script tokens + times), dir/voice.mp3.asr.json, meta.json END
import sys,json,re,difflib,os,subprocess
from faster_whisper import WhisperModel
d=sys.argv[1].rstrip('/'); mdl=sys.argv[2] if len(sys.argv)>2 else 'medium'
src=f"{d}/tts.txt" if os.path.exists(f"{d}/tts.txt") else f"{d}/script.txt"
toks=open(src).read().split()
m=WhisperModel(mdl,device='cpu',compute_type='int8')
import numpy as np
pcm=np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",f"{d}/voice.mp3","-f","s16le","-ac","1","-ar","16000","-"]),np.int16).astype(np.float32)/32768
segs,_=m.transcribe(pcm,language='id',word_timestamps=True,beam_size=5,vad_filter=False)
aw=[(w.word.strip(),w.start,w.end) for s in segs for w in s.words]
json.dump(aw,open(f"{d}/voice.mp3.asr.json",'w'))
N=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
a=[N(t) for t in toks]; b=[N(w[0]) for w in aw]
T=[None]*len(toks)
for blk in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
  for k in range(blk.size): T[blk.a+k]=(aw[blk.b+k][1],aw[blk.b+k][2])
# interpolate gaps
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f"{d}/voice.mp3"]))
i=0
while i<len(T):
  if T[i] is None:
    j=i
    while j<len(T) and T[j] is None: j+=1
    s=T[i-1][1] if i>0 else 0.0; e=T[j][0] if j<len(T) else dur
    n=j-i
    for k in range(n): T[i+k]=(s+(e-s)*k/n, s+(e-s)*(k+1)/n)
    i=j
  else: i+=1
miss=sum(1 for x in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if x[0]!='equal')
json.dump([[t,round(x[0],2),round(x[1],2)] for t,x in zip(toks,T)],open(f"{d}/words.json",'w'),ensure_ascii=False)
json.dump({"END":round(dur+0.9,2),"CLIPS":[]},open(f"{d}/meta.json",'w'))
# QC report: differing spans
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
for op,i1,i2,j1,j2 in sm.get_opcodes():
  if op!='equal': print('QC',op,'| naskah:',' '.join(toks[i1:i2]),'| suara:',' '.join(w[0] for w in aw[j1:j2]),'| @%.1f'%(aw[j1][1] if j1<len(aw) else dur))
print('OK',d,'dur',round(dur,2),'tokens',len(toks),'asr',len(aw))
