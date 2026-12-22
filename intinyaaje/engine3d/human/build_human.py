"""Pahat manusia dari nol (SDF -> marching cubes), 100% buatan sendiri, tanpa aset luar.
python3 build_human.py  -> *.bin + index.json (dibaca human.js)"""
import numpy as np, json, os
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
np.random.seed(7)
V=lambda *a:np.array(a,np.float32)
def ell(P,c,r):
    q=(P-V(*c));r=V(*r);k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/(r*r),axis=-1);return k0*(k0-1)/np.maximum(k1,1e-6)
def cone(P,a,b,ra,rb):
    a=V(*a);b=V(*b);ab=b-a;t=np.clip(((P-a)@ab)/(ab@ab),0,1);return np.linalg.norm(P-a-t[...,None]*ab,axis=-1)-(ra+(rb-ra)*t)
def sph(P,c,r):return np.linalg.norm(P-V(*c),axis=-1)-r
def su(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def ss(a,b,k):h=np.clip(.5-.5*(a+b)/k,0,1);return a+(-b-a)*h+k*h*(1-h)   # a minus b
def si(a,b,k):return -su(-a,-b,k)
def noise(P,f,seed=0):
    r=np.random.RandomState(seed);o=0
    for i in range(5):
        d=r.normal(size=3);d/=np.linalg.norm(d);o=o+np.sin((P@d.astype(np.float32))*f*(1+.45*i)+r.rand()*6.28)/(1+.5*i)
    return o/3
def grid(lo,hi,h):
    ax=[np.arange(l,u+h,h,dtype=np.float32) for l,u in zip(lo,hi)];return np.stack(np.meshgrid(*ax,indexing='ij'),-1)
def mesh(f,lo,hi,h):
    P=grid(lo,hi,h);d=f(P);d=gaussian_filter(d,.6)
    v,t,n,_=marching_cubes(d,0,spacing=(h,)*3);v=v+V(*lo);return v.astype(np.float32),t.astype(np.uint32),(-n).astype(np.float32)
# ================= KEPALA (asal = tengah kepala; dipasang di y=1.565)
def head(P,g):
    f=g=='f';x=np.abs(P[...,0]);Q=np.stack([x,P[...,1],P[...,2]],-1)
    d=ell(P,(0,.036,-.014),(.0775,.086,.095))
    d=su(d,ell(P,(0,-.036,.016),(.049 if f else .055,.062 if f else .065,.062)),.030)
    d=su(d,sph(P,(0,-.084 if f else -.087,.050),.0165 if f else .021),.032)
    if not f:d=su(d,sph(Q,(.038,-.062,.010),.018),.03)
    d=su(d,sph(Q,(.036,-.026,.049),.0225 if f else .023),.026)
    d=su(d,cone(Q,(.014,.034,.076),(.046,.030,.060),.006 if f else .009,.007),.026)
    d=ss(d,sph(Q,(.0345,.001,.103),.0235),.020)
    d=su(d,cone(P,(0,.008,.079),(0,-.021,.0915),.0048,.0070 if f else .0082),.014)
    d=su(d,sph(P,(0,-.0255,.0935),.0088 if f else .0108),.008)
    d=su(d,sph(Q,(.0098,-.0285,.0850),.0066 if f else .0082),.007)
    d=ss(d,sph(Q,(.0052,-.0352,.0915),.0027),.004)
    d=su(d,ell(P,(0,-.055,.064),(.025,.017,.018)),.016)
    d=ss(d,cone(P,(0,-.037,.0860),(0,-.044,.0850),.0016,.0022),.005)
    d=su(d,ss(ell(Q,(.0800,-.004,-.010),(.0080,.029,.018)),ell(Q,(.0905,-.001,-.006),(.008,.020,.011)),.005),.009)
    d=su(d,cone(P,(0,-.06,-.022),(0,-.215,-.035),.041 if f else .052,.047 if f else .060),.025)
    return d
def strands(P,amp,fr):
    # helai: alur mengikuti arah sisir dari belahan
    th=np.arctan2(P[...,0]-.012,P[...,2]+.02);w=noise(P,40,11)*1.6
    return amp*(np.sin(th*fr+w*2)+.6*np.sin(th*fr*2.3+w*3+1))
def hair_bun(P):      # rambut diikat cepol
    d=ell(P,(0,.041,-.018),(.0875,.0935,.103))+strands(P,.0011,34)
    d=su(d,ell(P,(0,-.030,-.045),(.074,.060,.070)),.03)
    d=ss(d,ell(P,(0,-.040,.098),(.0705,.108,.080)),.010)
    d=ss(d,ell(P,(0,-.115,.02),(.09,.070,.085)),.012)
    d=ss(d,ell(np.abs(P)*V(1,0,0)+P*V(0,1,1),(.084,-.010,-.004),(.020,.034,.025)),.008)
    B=P-V(0,.075,-.118);an=np.arctan2(B[...,0],B[...,1]);bun=ell(P,(0,.075,-.118),(.044,.042,.036))+.0022*np.sin(an*3+np.linalg.norm(B[...,:2],axis=-1)*190)
    d=su(d,bun,.010)
    for sx in(1,-1):d=su(d,cone(P,(sx*.0735,.020,.030),(sx*.0745,-.050,.034),.0042,.0014),.004)
    return d
def hair_long(P):
    d=ell(P,(0,.041,-.016),(.0885,.093,.106));w=.006*np.sin(P[...,1]*34+P[...,0]*12)
    d=su(d,ell(P,(0,-.060,-.038),(.098,.165,.074)),.035)+w*np.clip(-P[...,1]*9,0,1)*.6+strands(P,.0014,30)
    d=np.maximum(d,-(P[...,1]+.205-.02*np.cos(P[...,0]*18)))
    d=ss(d,ell(P,(.004,-.035,.100),(.0690,.110,.084)),.012)
    d=ss(d,ell(P,(0,-.17,.066),(.066,.12,.078)),.02)
    d=ss(d,cone(P,(.018,.139,-.02),(.018,.112,.09),.0028,.003),.012)
    return d
def hair_short(P):
    w=noise(P,55,4)
    d=ell(P,(0,.044,-.018),(.085,.093,.103))
    top=ell(P,(.010,.108,.030),(.060,.030,.052))+.0040*np.sin(P[...,0]*150+w*4+P[...,2]*35)
    d=su(d,top,.022)
    d=ss(d,ell(P,(0,-.030,.104),(.0705,.095,.080)),.008)
    d=si(d,-(P[...,1]+.006+np.clip(-P[...,2]-.03,0,1)*1.1),.012)
    d=ss(d,ell(np.abs(P)*V(1,0,0)+P*V(0,1,1),(.084,-.010,-.006),(.018,.034,.024)),.006)
    return d+.0012*np.sin(P[...,0]*260+w*5)*np.clip(P[...,1]*10,0,1)+.0008*noise(P,200,3)
def hijab(P):
    th=np.arctan2(P[...,0],P[...,2]);y=P[...,1]
    d=ell(P,(0,.040,-.014),(.092,.099,.110))
    d=su(d,ell(P,(0,-.055,.004),(.095,.082,.092)),.03)
    d=su(d,cone(P,(0,-.10,-.012),(0,-.17,-.015),.072,.086),.03)
    d=su(d,ell(P,(0,-.245,-.012),(.185,.085,.125)),.045)
    d=ss(d,ell(P,(0,-.014,.104),(.0625,.082,.074)),.005)
    fold=np.clip(-(y+.075)*12,0,1)
    d=d+fold*(.0040*np.sin(y*150+5*np.sin(th*1.6+.6)+th*2.2)+.0028*np.sin(th*13+y*28))
    d=d+.0012*np.sin(th*9+y*40)
    return np.maximum(d,-(y+.325-.05*np.cos(th)))
# ================= BADAN (pose A, lengan 42 derajat)
A=np.radians(27);DX,DY=np.sin(A),-np.cos(A)
def joints(g):
    f=g=='f';sx=.146 if f else .166;sy=1.375 if f else 1.395
    S=(sx,sy,-.012);E=(sx+DX*.262,sy+DY*.262,-.018);Wr=(E[0]+DX*.235,E[1]+DY*.235,-.006)
    hx=.082 if f else .088
    return dict(S=S,E=E,W=Wr,H=(hx,.885,0),K=(hx+.004,.48,.006),An=(hx+.006,.085,-.012))
def ab(P):return np.stack([np.abs(P[...,0]),P[...,1],P[...,2]],-1)
def arm_skin(P,g):
    j=joints(g);Q=ab(P);f=g=='f';k=1 if f else 1.17
    d=cone(Q,j['S'],j['E'],.043*k,.033*k)
    m=(np.array(j['S'])*.55+np.array(j['E'])*.45);d=su(d,sph(Q,(m[0],m[1],m[2]+.008),.036*k),.03)
    d=su(d,cone(Q,j['E'],j['W'],.034*k,.0215*k),.02)
    a=np.array(j['E'])*.72+np.array(j['W'])*.28;d=su(d,sph(Q,tuple(a),.0325*k),.03)
    return d
def leg_skin(P,g):
    j=joints(g);Q=ab(P);k=1 if g=='f' else 1.08
    d=cone(Q,j['H'],j['K'],.078*k,.050*k);d=su(d,cone(Q,j['K'],j['An'],.046*k,.030*k),.03)
    d=su(d,ell(Q,(j['K'][0],.355,-.018),(.046*k,.115,.050*k)),.03);return d
def foot(P,g):
    j=joints(g);Q=ab(P);x=j['An'][0]+.004;k=1 if g=='f' else 1.1
    d=cone(Q,(x-.002,.10,-.014),(x,.048,-.02),.031*k,.033*k);d=su(d,cone(Q,(x,.034,-.03),(x+.004,.026,.085),.031*k,.029*k),.035)
    for i in range(5):
        xx=x-.026*k+i*.0135*k;z=.128-.0085*i-(0.0 if i else .002);d=su(d,cone(Q,(xx+.002,.020,.085),(xx,.0145,z),.0125 if i==0 else .0095,.0118 if i==0 else .0078),.008)
    return np.maximum(d,-(P[...,1]-.012))
def sandal(P,g):
    j=joints(g);Q=ab(P);x=j['An'][0]+.004;q=Q.copy()
    e=np.minimum(ell(Q*V(1,0,1),(x+.004,0,.070),(.050,1,.075)),ell(Q*V(1,0,1),(x,0,-.030),(.040,1,.052)));e=su(e,cone(Q*V(1,0,1),(x,0,-.03),(x+.002,0,.06),.036,.040),.02)
    d=np.maximum(e,np.abs(P[...,1]-.006)-.0075)
    st=np.minimum(cone(Q,(x-.013,.034,.092),(x-.044,.014,.012),.0058,.007),cone(Q,(x-.013,.034,.092),(x+.044,.014,.004),.0058,.007));return su(d,st,.004)
def shoe(P,g):
    j=joints(g);Q=ab(P);x=j['An'][0]+.004
    d=cone(Q,(x,.045,-.03),(x+.004,.034,.095),.043,.040);d=su(d,cone(Q,(x-.002,.10,-.014),(x,.05,-.02),.041,.042),.03);return np.maximum(d,-(P[...,1]-.0))
def torso(P,g):
    f=g=='f';Q=ab(P)
    if f:
        d=ell(P,(0,1.215,-.006),(.139,.19,.098));d=su(d,ell(P,(0,1.03,.0),(.118,.13,.086)),.06);d=su(d,ell(P,(0,.90,-.006),(.156,.115,.112)),.07)
        d=su(d,ell(Q,(.060,1.225,.062),(.058,.056,.050)),.05);d=su(d,cone(Q,(0,1.372,-.022),(.140,1.366,-.014),.050,.047),.05)
    else:
        d=ell(P,(0,1.215,-.004),(.168,.205,.116));d=su(d,ell(P,(0,1.02,.004),(.148,.15,.108)),.08);d=su(d,ell(P,(0,.90,-.002),(.155,.11,.112)),.06)
        d=su(d,cone(Q,(0,1.385,-.024),(.156,1.380,-.014),.054,.050),.06)
    return d
def folds(P,j,amp=.0035):
    y=P[...,1];ax=np.abs(P[...,0])
    w=np.exp(-((y-1.00)/.07)**2);n=amp*w*np.sin(y*120+7*np.sin(P[...,0]*14)+3*np.sin(P[...,2]*20))
    n=n+amp*.55*noise(P,42,5)+amp*.45*np.exp(-((ax-.16)/.05)**2)*np.sin((ax*.7+y)*150)
    return n
def sleeve(P,g,L):
    j=joints(g);Q=ab(P);S=np.array(j['S']);E=np.array(j['E']);W_=np.array(j['W']);k=1 if g=='f' else 1.13
    ln=.262;t=(Q-V(*S))@V(DX,DY,0)
    if L<=1: e=S+(E-S)*L;d=cone(Q,tuple(S),tuple(e),.050*k,.064*k)
    else: d=cone(Q,tuple(S),tuple(E),.051*k,.047*k);d=su(d,cone(Q,tuple(E),tuple(E+(W_-E)*(L-1)),.047*k,.036*k),.02)
    end=ln*min(L,1)+.235*max(L-1,0);d=np.maximum(d,t-end)
    inner=arm_skin(P,g)-.006;cav=np.maximum(inner,-(t-end+.03));d=np.maximum(d,-cav)
    d=d+(.0022*np.sin(t*170+4*np.sin(P[...,2]*40)))*np.clip(1-abs(t-ln)/.06,0,1)*(L>1)
    return d
def neckhole(P,d,w,dp,v=False):
    c=ell(P,(0,1.452,.012),(w,.052,w*.86));
    if v:c=su(c,cone(P,(0,1.43,.05),(0,1.335,.10),.030,.008),.02)
    return np.maximum(d,-c)
def tshirt(P,g,L=.62,bottom=.835,v=False):
    j=joints(g);d=torso(P,g)-.011;Q=ab(P)
    rx,rz=(.150,.112) if g=='f' else (.160,.120);yy=P[...,1];cy=np.maximum((np.sqrt((P[...,0]/rx)**2+(P[...,2]/rz)**2)-1)*rz,yy-1.02);d=su(d,cy,.05)
    d=su(d,sleeve(P,g,L),.035)
    y=P[...,1];d=d-np.clip((1.02-y),0,.2)*.03
    d=np.maximum(d,bottom-y);d=np.maximum(d,-np.maximum((np.sqrt((P[...,0]/rx)**2+(P[...,2]/rz)**2)-1)*rz+.010,y-bottom-.03))
    d=neckhole(P,d,.072 if g=='f' else .073,0,v);return d+folds(P,j)*.9
def daster(P,g):
    j=joints(g);y=P[...,1];th=np.arctan2(P[...,0],P[...,2]);d=torso(P,g)-.013;d=su(d,sleeve(P,g,.60),.035)
    k=np.clip((1.06-y)/.66,0,1);rx=.135+.115*k**.9;rz=.103+.095*k**.9;q=np.sqrt((P[...,0]/rx)**2+((P[...,2]+.002)/rz)**2);s=(q-1)*rz
    s=s+(.010*k)*np.sin(th*9+1.3*np.sin(y*7))+.004*k*np.sin(th*17+y*9);s=np.maximum(s,y-1.10)
    d=su(d,s,.05);bt=.42;d=np.maximum(d,bt-y)
    inn=np.maximum((q-1)*rz+.021+(.010*k)*np.sin(th*9+1.3*np.sin(y*7)),y-.62);d=np.maximum(d,-np.maximum(inn,-(y-.40)*0-1))
    d=neckhole(P,d,.080,0);return d+folds(P,j)*.8
def pants(P,g,end=.075):
    j=joints(g);Q=ab(P);f=g=='f';y=P[...,1];k=1 if f else 1.06
    d=ell(P,(0,.915,-.004),(.158 if f else .160,.105,.116));H,Kn,An=j['H'],j['K'],j['An']
    d=su(d,cone(Q,(H[0],.87,-.004),Kn,.088*k,.062*k),.03);d=su(d,cone(Q,Kn,(An[0],end,-.008),.062*k,.052*k),.03)
    d=np.maximum(d,-np.maximum(-(np.abs(P[...,0])-.004)*-1*0+(.0035-np.abs(P[...,0]))*-1,y-.80)) if False else d
    d=ss(d,cone(P,(0,.79,0),(0,.05,0),.004,.026),.014)
    d=np.maximum(d,end-y);d=np.maximum(d,y-.99)
    n=.0045*np.exp(-((y-.48)/.07)**2)*np.sin(y*130+6*np.sin(P[...,0]*30))+.004*np.exp(-((y-.12)/.06)**2)*np.sin(y*170+5*np.sin(P[...,2]*30))+.0018*noise(P,38,8)
    return d+n
def rok(P):   # gamis/rok panjang
    y=P[...,1];th=np.arctan2(P[...,0],P[...,2]);k=np.clip((1.02-y)/.94,0,1);rx=.150+.085*k;rz=.112+.085*k
    q=np.sqrt((P[...,0]/rx)**2+(P[...,2]/rz)**2);s=(q-1)*rz+(.012*k)*np.sin(th*8+1.5*np.sin(y*5))+.004*k*np.sin(th*19+y*6)
    d=np.maximum(np.maximum(s,y-1.02),.075-y);return d
# tangan kanan lokal: pergelangan di asal, jari ke -y, telapak ke +x (menghadap badan utk sisi -x), jempol ke +z
def hand(P):
    d=cone(P,(0,.03,0),(0,-.015,0),.0225,.020)
    d=su(d,ell(P,(0,-.052,.0),(.0145,.042,.036)),.018)
    F=[(-.026,-.082,.052),(-.0095,-.088,.062),(.0075,-.088,.066),(.0235,-.083,.060)]
    for i,(z,y0,L) in enumerate(F):
        a=(.0,y0,z);m=(.006,y0-L*.52,z*1.10);e=(.018,y0-L*.97,z*1.12);r=.0085 if i else .0072
        d=su(d,cone(P,(0,y0+.02,z*.92),a,r*1.1,r*1.04),.010);d=su(d,cone(P,a,m,r*1.02,r*.95),.003);d=su(d,cone(P,m,e,r*.95,r*.80),.003)
    d=su(d,cone(P,(.004,-.022,.018),(.012,-.052,.043),.0125,.0105),.012);d=su(d,cone(P,(.012,-.052,.043),(.018,-.080,.052),.0102,.0082),.004)
    return d
# ================= tulang & bobot
def bones(g):
    j=joints(g);B=[('hips',(0,.93,0),(0,.90,0),.13),('spine',(0,1.02,0),(0,1.08,0),.11),('chest',(0,1.16,0),(0,1.33,-.01),.115),('neck',(0,1.42,-.02),(0,1.50,-.015),.05)]
    for s,n in((1,'L'),(-1,'R')):
        f=lambda p:(p[0]*s,p[1],p[2])
        B+=[('armU'+n,f(j['S']),f(j['E']),.042),('armF'+n,f(j['E']),f(j['W']),.032),('legU'+n,f(j['H']),f(j['K']),.075),('legF'+n,f(j['K']),f(j['An']),.047),('foot'+n,f(j['An']),f((j['An'][0]+.004,.03,.09)),.035)]
    return B
def weights(v,g,mode=''):
    B=bones(g);D=[]
    for n,a,b,r in B:
        a=np.array(a);b=np.array(b);ab_=b-a;t=np.clip((v-a)@ab_/(ab_@ab_),0,1);D.append(np.linalg.norm(v-a-t[:,None]*ab_,axis=1)-r)
    D=np.stack(D,1);nm=[b[0] for b in B]
    for i,n in enumerate(nm):
        if n.endswith('L'):D[:,i]+=np.clip(-v[:,0]*8,0,1)
        if n.endswith('R'):D[:,i]+=np.clip(v[:,0]*8,0,1)
        if n.startswith('leg') and v[:,1].max()>1:D[:,i]+=np.clip((v[:,1]-.80)*3,0,1)
    W=np.exp(-(D-D.min(1,keepdims=True))/(.022))
    if mode=='skirt':
        y=v[:,1];k=np.clip((.92-y)/.35,0,1)*.62;s=np.clip(.5+v[:,0]*5,0,1);T=np.zeros_like(W);T[:,nm.index('hips')]=1-k;T[:,nm.index('legUL')]=k*s;T[:,nm.index('legUR')]=k*(1-s)
        m=np.clip((.98-y)/.06,0,1)[:,None];W=W/W.sum(1,keepdims=True)*(1-m)+T*m
    ix=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,ix,1);w/=w.sum(1,keepdims=True);return ix.astype(np.uint8),w.astype(np.float32)
OUT={};here=os.path.dirname(os.path.abspath(__file__))
def save(name,v,t,n,**ex):
    parts=[v.tobytes(),n.tobytes(),t.tobytes()];e={}
    for k,a in ex.items():
        if isinstance(a,np.ndarray):parts.append(a.tobytes());e[k]=[a.dtype.name,int(a.shape[1]) if a.ndim>1 else 1]
    pad=[p+b'\0'*(-len(p)%4) for p in parts];open(f'{here}/{name}.bin','wb').write(b''.join(pad))
    OUT[name]=dict(nv=len(v),nt=len(t),ex=e,**{k:a for k,a in ex.items() if not isinstance(a,np.ndarray)});print(name,len(v),len(t),flush=True)
def ao(f,v,n):   # oklusi kasar dari SDF
    o=np.zeros(len(v),np.float32)
    for d in(.008,.02,.04):o+=np.clip(d-f((v+n*d).astype(np.float32)),0,d)/d
    return np.clip(1-o/3*1.05,.25,1).astype(np.float32)
if __name__=='__main__':
    for g in 'fm':
        fh=lambda P:head(P,g);v,t,n=mesh(fh,(-.105,-.225,-.125),(.105,.14,.128),.0023)
        # peta kedalaman muka utk mulut & alis
        gx=np.linspace(-.07,.07,57,dtype=np.float32);gy=np.linspace(-.11,.07,73,dtype=np.float32);Z=np.zeros((73,57))
        zz=np.linspace(.0,.125,251,dtype=np.float32);G=np.stack(np.meshgrid(gy,gx,zz,indexing='ij'),-1);dd=fh(np.stack([G[...,1],G[...,0],G[...,2]],-1));ins=dd<0;Z=np.where(ins.any(2),zz[250-ins[:,:,::-1].argmax(2)],0)
        y=v[:,1];z=v[:,2];x=np.abs(v[:,0])
        jaw=np.zeros_like(v);k=np.clip((-.052-y)/.022,0,1)*np.clip((z+.01)/.05,0,1)*np.clip((y+.17)/.05,0,1);jaw[:,1]=-.020*k;jaw[:,2]=-.005*k
        ck=np.exp(-(((x-.037)/.020)**2+((y+.030)/.020)**2))*np.clip(z/.04,0,1);cheek=np.zeros_like(v);cheek[:,1]=.006*ck;cheek[:,2]=.0045*ck;cheek[:,0]=np.sign(v[:,0])*.002*ck
        blush=np.exp(-(((x-.040)/.020)**2+((y+.027)/.019)**2))*np.clip(z/.04,0,1);nose=np.exp(-((x/.016)**2+((y+.026)/.012)**2+((z-.095)/.016)**2));ear=np.clip((x-.077)/.006,0,1)
        col=np.stack([ao(fh,v,n),np.clip(blush*.85+nose*.5+ear*.7,0,1),np.zeros(len(v))],1).astype(np.float32)
        save('head_'+g,v,t,n,jaw=jaw.astype(np.float32),cheek=cheek.astype(np.float32),col=col,zmap=[[round(float(a),4) for a in r] for r in Z])
        for nm,f,lo,hi,h in [('arm',lambda P:arm_skin(P,g),(-.66,.90,-.08),(.66,1.46,.08),.006),('leg',lambda P:leg_skin(P,g),(-.2,.05,-.1),(.2,.97,.1),.007),('foot',lambda P:foot(P,g),(-.17,-.0,-.085),(.17,.15,.16),.0035),('sandal',lambda P:sandal(P,g),(-.17,-.012,-.1),(.17,.05,.165),.0035),('shoe',lambda P:shoe(P,g),(-.17,-.01,-.1),(.17,.15,.15),.004)]:
            v,t,n=mesh(f,lo,hi,h);i,w=weights(v,g);save(nm+'_'+g,v,t,n,si=i,sw=w,ao=ao(f,v,n))
        for nm,f,lo,hi in [('tshirt',lambda P:tshirt(P,g),(-.42,.80,-.17),(.42,1.47,.17)),('kemeja',lambda P:tshirt(P,g,1.86,.82,True),(-.62,.80,-.17),(.62,1.47,.17)),('pants',lambda P:pants(P,g),(-.22,.05,-.15),(.22,1.02,.15)),('shorts',lambda P:pants(P,g,.44),(-.22,.42,-.15),(.22,1.02,.15))]:
            v,t,n=mesh(f,lo,hi,.0062);i,w=weights(v,g);save(nm+'_'+g,v,t,n,si=i,sw=w,ao=ao(f,v,n))
        if g=='f':
            for nm,f,lo,hi,md in [('daster_f',lambda P:daster(P,g),(-.42,.40,-.24),(.42,1.47,.24),'skirt'),('rok_f',rok,(-.27,.06,-.23),(.27,1.03,.23),'skirt')]:
                v,t,n=mesh(f,lo,hi,.0068);i,w=weights(v,g,md);save(nm,v,t,n,si=i,sw=w,ao=ao(f,v,n))
        json.dump
    for nm,f,lo,hi,h in [('hair_bun',hair_bun,(-.11,-.12,-.17),(.11,.155,.12),.0024),('hair_long',hair_long,(-.125,-.23,-.14),(.125,.155,.12),.0026),('hair_short',hair_short,(-.11,-.13,-.14),(.11,.16,.12),.0024),('hijab',hijab,(-.21,-.33,-.16),(.21,.16,.13),.0036),('hand',hand,(-.03,-.17,-.045),(.045,.055,.075),.0021)]:
        v,t,n=mesh(f,lo,hi,h);save(nm,v,t,n,ao=ao(f,v,n))
    json.dump(dict(meshes=OUT,bones={g:[[n,list(map(float,a)),list(map(float,b))] for n,a,b,r in bones(g)] for g in 'fm'},armAngle=float(A)),open(f'{here}/index.json','w'))
