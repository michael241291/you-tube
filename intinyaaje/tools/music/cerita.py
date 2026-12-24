#!/usr/bin/env python3
"""Musik orisinal untuk format CERITA KAMPUNG. Pakai: cerita.py <ep> [seed]  (butuh <ep>/musik.json)
musik.json: {"bagian":[[t|"frasa","ngendap|hangat|lucu|diam"],...], "malam":[[t0,t1],...], "air":[[t0,t1],...]} ; waktu boleh angka atau frasa."""
import sys,json,os,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from compose import *
ep=sys.argv[1];SD=int(sys.argv[2]) if len(sys.argv)>2 else 3;rnd=random.Random(SD);GS=[0,-3,2,4,-1][SD%5];TF=[1,.94,1.07,.90][SD%4];MV=SD%3;J=json.load(open(ep+'/musik.json'));w=words(ep);END=float(json.load(open(ep+'/meta.json'))['END'])
def tt(x):
    if isinstance(x,(int,float)):return float(x)
    r=find(w,x);assert r is not None,x;return r
B=[(tt(a),m) for a,m in J['bagian']];B=[(t,m,(B[i+1][0] if i+1<len(B) else END)) for i,(t,m) in enumerate(B)]
ev=[]
def note(ch,n,t,d,v,lim):
    if t<lim and t<END:ev.append((t,'on',ch,n,int(v)));ev.append((min(lim,t+d),'off',ch,n,0))
for t0,m,t1 in B:
    if m=='diam':continue
    if m in('ngendap','lucu'):
        beat=60/((92 if m=='ngendap' else 116)*TF);root=50+GS;pr=[(0,'m'),(0,'m'),(5,'m'),(-5,'M')] if m=='ngendap' else [(0,'M'),(5,'M'),(7,'M'),(0,'M')]
        t=t0;b=0
        while t<t1:
            r,q=pr[b%4];R0=root+r;th=3 if q=='m' else 4
            for s,n in((0,R0-12),(1,R0-5),(2,R0-12),(3,R0-5)):note(0,n,t+s*beat,beat*.4,84,t1)       # pizzicato bas
            for s in(1.5,3.5):                                                                         # aksen
                for n in(R0+12,R0+12+th,R0+19):note(1,n,t+s*beat,beat*.22,58,t1)
            mel=[(0,24),(.5,24+th),(1,31),(2,30),(2.5,31),(3,24+th)] if b%2==0 else [(0,31),(.75,30),(1.5,24+th),(2.5,24)]
            if MV==1:mel=[(0,31),(.5,28 if q=='M' else 27),(1,24),(1.75,24),(2.5,26),(3,24+th)] if b%2==0 else [(0,24),(1,19),(1.5,24),(2.5,31),(3.25,24+th)]
            if MV==2:mel=[(0,24),(.33,26),(.66,24+th),(1.5,31),(2.5,24+th)] if b%2==0 else [(.5,31),(1,33),(1.5,31),(2,24+th),(3,24)]
            for s,n in mel:
                if rnd.random()<.9:note(2,R0+n-12,t+s*beat*(1+.0),beat*.5,72+rnd.randint(-8,8),t1)
            t+=4*beat;b+=1
    else:
        beat=60/(76*TF);root=55+GS;pr=[(0,'M'),(-3,'m'),(5,'M'),(7,'M')];t=t0;b=0
        while t<t1:
            r,q=pr[b%4];R0=root+r;th=3 if q=='m' else 4;c=[R0-12,R0-5,R0,R0+th,R0+7,R0+th]
            for i in range(8):note(3,c[i%6],t+i*beat/2,beat*1.2,64+rnd.randint(-6,6),t1)
            for n in(R0,R0+th,R0+7):note(4,n,t,4*beat*.98,46,t1)
            for s,n in([(0,19),(1.5,16+th-4),(2,12+th),(3,14)] if b%2==0 else [(0,12+th),(2,12)]):note(5,R0+n,t+s*beat,beat*1.3,56,t1)
            t+=4*beat;b+=1
mus=fluid(ev,{0:[45,32,45][SD%3],1:45,2:[12,13,11,71][SD%4],3:24,4:48,5:73},END)
n=int(END*SR)
board=Pedalboard([HighpassFilter(45),PeakFilter(cutoff_frequency_hz=3000,gain_db=-3,q=.8),Reverb(room_size=.4,wet_level=.16,dry_level=.9),Compressor(threshold_db=-18,ratio=2.5,attack_ms=12,release_ms=150),Limiter(threshold_db=-1.5)])
a=board(mus.astype(np.float32).T.copy(),SR).T;fo=int(1.2*SR);a[-fo:]*=np.linspace(1,0,fo)[:,None];a/=max(1e-6,np.abs(a).max())/.9
wavfile.write(ep+'/music.wav',SR,(a*32767).astype(np.int16))
s=np.zeros((n,2),np.float32)
def add(t,x,g):
    i=int(max(0,t)*SR);L=min(len(x),n-i)
    if L>0:s[i:i+L]+=g*(np.stack([x[:L]]*2,1) if x.ndim==1 else x[:L])
def env(L,f=.15):
    e=np.ones(L);k=min(int(f*SR),L//2);e[:k]=np.linspace(0,1,k);e[-k:]=np.linspace(1,0,k);return e
for a0,a1 in J.get('malam',[]):      # jangkrik
    a0,a1=tt(a0),tt(a1);x=np.arange(int((a1-a0)*SR))/SR;c=np.zeros(len(x))
    for f,rate,ph,g in((4300,2.3,0,1),(3900,1.7,.4,.6)):
        gate=((x*rate+ph)%1<.42)*(np.sin(2*np.pi*26*x)>0);gate=np.convolve(gate,np.ones(200)/200,'same');c+=g*np.sin(2*np.pi*f*x)*gate
    add(a0,c*env(len(x),.3),.030)
for a0,a1 in J.get('air',[]):        # air dituang
    a0,a1=tt(a0),tt(a1);L=int((a1-a0)*SR);nz=R.standard_normal(L);x=np.arange(L)/SR;y=bp(nz,500,3800)*(.7+.3*np.sin(2*np.pi*7*x)*np.sin(2*np.pi*2.3*x));add(a0,y*env(L),.17)
for a0,a1 in J.get('hujan',[]):      # hujan
    a0,a1=tt(a0),tt(a1);L=int((a1-a0)*SR);nz=np.random.default_rng(5).standard_normal((L,2));y=np.stack([bp(nz[:,i],600,7000) for i in (0,1)],1)*(1+.18*np.sin(2*np.pi*.23*np.arange(L)/SR))[:,None];add(a0,y*env(L,.8)[:,None],.060)
SFX["hiss"]=SFX.get("hiss");
for k,p,off,g in json.load(open(ep+'/sfx.json')):add(tt(p)+off,SFX[k](),g)
wavfile.write(ep+'/sfx.wav',SR,(np.clip(s,-1,1)*32767).astype(np.int16));print('ok cerita',END)
