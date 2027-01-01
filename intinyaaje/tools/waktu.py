# python3 tools/waktu.py <dir> [fraksi...] : daftar detik contoh per adegan (buat still)
import json,re,sys
d=sys.argv[1];F=[float(x) for x in sys.argv[2:]] or [.72]
w=json.load(open(d+'/words.json'));n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower());W=[n(a[0]).replace(' ','') for a in w];s=open(d+'/scene.js').read();ts=[0]
for m in re.finditer(r"\bsc\('([^']+)'",s):
    q=n(m[1]).split();ts.append(next(w[i][1] for i in range(len(W)) if W[i:i+len(q)]==q))
ts.append(w[-1][2]);print(','.join(f'{a+(b-a)*f:.1f}' for a,b in zip(ts,ts[1:]) for f in F))
