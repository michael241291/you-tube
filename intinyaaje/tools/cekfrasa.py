# python3 tools/cekfrasa.py episodes/<ep> : cek semua frasa sc()/T() di scene.js + musik/sfx ada di words.json, dan urutan adegan maju
import json,re,sys
e=sys.argv[1];w=json.load(open(e+'/words.json'));n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower());W=[n(a[0]).replace(' ','') for a in w]
def cari(p):
    q=n(p).split()
    for i in range(len(W)-len(q)+1):
        if W[i:i+len(q)]==q: return w[i][1]
s=open(e+'/scene.js').read();bad=0;prev=-1
for m in re.finditer(r"\b(sc|T)\('([^']+)'",s):
    t=cari(m[2])
    if t is None: print('TIDAK ADA:',m[1],m[2]);bad=1
    elif m[1]=='sc':
        if t<=prev: print('MUNDUR:',m[2],t,'<=',prev)
        prev=t
for f,k in (('musik.json',None),('sfx.json',None)):
    try: d=json.load(open(f'{e}/{f}'))
    except FileNotFoundError: continue
    for x in ([b[0] for b in d['bagian']]+[y for p in d['malam']+d['air'] for y in p] if f=='musik.json' else [y[1] for y in d]):
        if isinstance(x,str) and cari(x) is None: print('cek',f,x)
print('OK' if not bad else 'PERBAIKI')
