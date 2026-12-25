"""python3 bagi.py <dir> : narasi dipecah kalau kena SAFETY. Simpan potongan _v/<id>.mp3, gabung ke voice.mp3 (jeda 0,28 dtk). 429 -> berhenti, jalankan lagi nanti."""
import sys,os,re,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));d=sys.argv[1].rstrip('/');V=d+'/_v';os.makedirs(V,exist_ok=True)
N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'narrate.py')
sents=[s for s in re.split(r'(?<=[.?!])\s+',open(d+'/script.txt').read().strip()) if s]
def buat(i,j):
    tag=f'{i:02d}_{j:02d}';mp=f'{V}/{tag}.mp3'
    if os.path.exists(mp): return [mp]
    p=f'{V}/{tag}';mark=f'{V}/{tag}.gagal'
    if not os.path.exists(mark):
        os.makedirs(p,exist_ok=True);open(p+'/script.txt','w').write(' '.join(sents[i:j])+'\n')
        r=subprocess.run(['python3',N,p,mp],capture_output=True,text=True).stdout;print(tag,r.strip().split('\n')[0][:420],flush=True)
        if os.path.exists(mp): return [mp]
        if ' 429 ' in r: print('KUOTA HABIS');sys.exit(3)
        open(mark,'w').write(r)
    if j-i<2: print('mentok di',sents[i]);sys.exit(4)
    w=[len(s.split()) for s in sents[i:j]];h=sum(w)/2;c=0;k=i+1
    for q,x in enumerate(w):
        c+=x
        if c>=h: k=min(max(i+q+1,i+1),j-1);break
    return buat(i,k)+buat(k,j)
L=buat(0,len(sents));inp=sum([['-i',x] for x in L],[]);n=len(L)
fc=''.join(f'[{i}:a]apad=pad_dur=0.28[a{i}];' for i in range(n-1))+f'[{n-1}:a]anull[a{n-1}];'+''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',fc,'-map','[o]','-ar','44100','-b:a','160k',d+'/voice.mp3'],check=True)
if os.path.exists(d+'/voice.mp3.asr.json'):os.remove(d+'/voice.mp3.asr.json')
print('OK',d,n,'potong')
