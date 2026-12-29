// Satu pintu: const L=makeSet(K) -> C + B + D + latar siap pakai
import {makeCerita} from '/engine3d/cerita.js';import {makeBarang} from '/engine3d/barang.js';import {makeBarang2} from '/engine3d/barang2.js';
export function makeSet(K){const C=makeCerita(K),B=makeBarang(K,C),D=makeBarang2(K,C,B);const EXP=B.EXP;const g={};const L_=n=>g[n]||(g[n]=C.lok(n));
 const G=(...c)=>{C.sia(L_('gang'),...c);EXP(1.05)},Gm=(...c)=>{C.mal(L_('gang'),...c);EXP(1.55)};
 const Te=(...c)=>{const r=L_('teras');C.sia(r,...c);r.nyala(0);r.meter.visible=false;EXP(1.05)},Tm=(...c)=>{const r=L_('teras');C.mal(r,...c);r.nyala(1);r.meter.visible=false;EXP(1.35)};
 const Ps=(...c)=>{const p=L_('pos');C.sia(p,...c);p.lampu.intensity=0;EXP(1.05)},Pg=(...c)=>{const p=L_('pos');C.pagi(p,...c);p.lampu.intensity=0;EXP(1.1)},Pm=(...c)=>{const p=L_('pos');C.mal(p,...c);p.lampu.intensity=3.4;EXP(1.45)};
 const Wr=(...c)=>{const w=L_('warung');C.sia(w,...c);w.bakwan.forEach(b=>b.visible=true);EXP(1.05)};
 const Mk=(...c)=>{const k=L_('muka');C.sia(k,...c);k.gembok.visible=false;EXP(1.05)},Mm=(...c)=>{const k=L_('muka');C.mal(k,...c);k.gembok.visible=false;EXP(1.55)};
 const Rs=(...c)=>{const r=L_('ruang');C.dalam('siang',r,...c);r.kipas.visible=false;r.lemari.visible=true;r.lemari.position.set(-1.35,0,-1.5);r.kompor.visible=false;EXP(1.05)},Rm=(...c)=>{Rs(...c);C.Km.mode('malam');EXP(1.6)};
 const zzz=(x=330,y=820)=>(t)=>{const X=K.X;X.save();X.font='900 90px Poppins';X.fillStyle='#fff';X.strokeStyle='#23150f';X.lineWidth=16;X.lineJoin='round';for(let i=0;i<3;i++){const u=(t*.5+i/3)%1;X.globalAlpha=1-u;X.strokeText('Z',x+u*120,y-u*240);X.fillText('Z',x+u*120,y-u*240)}X.restore()};
 return {C,B,D,...C,...B,...D,L_,G,Gm,Te,Tm,Ps,Pg,Pm,Wr,Mk,Mm,Rs,Rm,zzz}}
