import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {C,B,P,kam,sc,lab,teriak,s,solo,ramai,di,di2,bunyi,lama,rt,darmi,yati,karyo,dul,sumi,bimo,ay,pos,pp,kertas,Ps,Pg,Pm,G,Gm,Wr,RK,PR,L_,eja,suratBesar,EXP}=L;const E={em:.52};const I=(a,b)=>T(a,K.I(b));
 const papan1=(n,o={})=>(t,lt)=>{(o.BG||Ps)();kertas(n);kam([2.45,1.45,.6],lerp(o.hv||2.4,o.hv2||1.9,ez(cl(lt/1.2))),0,.02,0)};
 const sr=B.plang('SUMUR',.95,.42),pn=B.plang('PINTU',.62,.28),kp=B.plang('KOPI',2.5,1.0,'#fff4d6','#c0392b');
 const S=[
 sc(0,(t,lt)=>{Ps(bimo);kertas(t>T('nempel pengumuman')?1:0);s(bimo,1.55,1.15,{ex:'yakin',dir:.5,gx:.7,hR:[190,360],front:'R',res:1.5},t);kam([2.0,1.35,.9],3.0,0,.03,.1)},{ov:di(['kursus membaca','KURSUS MEMBACA','#c0392b','#fff'],['gratis buat','GRATIS!','#57c46a','#fff',100])}),
 sc('malamnya kertas',papan1(0,{BG:Pm}),{ov:di(['itu hilang','HILANG','#ff6b57','#fff',100])}),
 sc('dia tempel lagi',(t,lt)=>papan1(t>T('hilang lagi')-.05?0:1)(t,lt+1),{ov:di(['hilang lagi','HILANG LAGI','#ff6b57','#fff',90])}),
 sc('yang ketiga',(t,lt)=>{Pm(bimo);kertas(1);s(bimo,-2.5,1.9,{...E,ex:'curiga',dir:.5,gx:.9,res:1.5},t);kam([-1.2,1.3,1.2],3.7,-.05,.04,.1)},{ov:di(['dari balik pohon','NGINTIP','#4e8fd1','#fff'])}),
 sc('jam sembilan',(t,lt)=>{Pm(rt);kertas(1);const n=t>T('nengok kiri')-.1,m=t>T('nengok kanan')-.1;s(rt,lerp(.2,1.55,ez(cl(lt/1.6))),1.2,{...E,ex:'curiga',walk:lt<1.6?t*8:0,dir:m?.7:n?-.7:.5,gx:m?.9:n?-.9:.5,res:1.5},t);kam([1.8,1.3,.9],3.2,0,.03,.1)},{ov:di(['jam sembilan','21.00'])}),
 sc('kertasnya dicabut',(t,lt)=>{Pm(rt);const b=t>T('dilipat')-.1,c=t>T('dimasukin ke')-.1;kertas(lt<.5?1:0);s(rt,1.45,1.3,{...E,ex:'curiga',dir:c?0:.4,gx:c?.7:.5,hR:c?[60,215]:lt<.5?[205,380]:[90,470],pR:lt<.5?null:{k:c?'kertas':'surat',s:c?.7:.8},hL:b&&!c?[-60,470]:null,front:'LR',res:1.7},t);kam([1.75,1.35,1.1],2.5,0,.02,.1)},{ov:di(['ke dalam peci','MASUK PECI','#ff6b57','#fff',90])}),
 sc('bimo bengong',(t,lt)=>{Pm(bimo);s(bimo,-2.5,1.9,{...E,ex:'kaget',dir:.3,gx:.7,res:1.9},t);kam([-2.4,1.3,1.9],2.0,0,.02,.1)}),
 sc('kalau pak rt',(t,lt)=>{Pm(bimo);s(bimo,-2.5,1.9,{...E,ex:'curiga',gy:-.4,hR:[44,560],front:'R',res:2},t);kam([-2.45,1.3,1.9],lerp(1.9,1.55,ez(cl(lt/3))),0,.02,.1)},{ov:di(['kertas mana','KOK DIA TAHU?','#ffcf3f','#23150f',90])}),
 sc('besoknya bimo',(t,lt)=>{G(bimo);s(bimo,lerp(-1.4,1.0,cl(lt/4)),1.6,{ex:'curiga',walk:t*6,dir:.3,gx:.9*Math.sin(t*2),res:1.5},t);kam([0,1.35,1.2],3.6,0,.05,.1)},{ov:di(['aneh semua','TULISANNYA ANEH','#ff6b57','#fff'])}),
 sc('di warung bu',(t,lt)=>{Wr(kp,darmi);kp.position.set(-.1,1.62,1.35);s(darmi,1.75,1.6,{ex:'senyum',dir:-.4,gx:-.6,res:1.4},t);kam([.15,1.35,1.2],lerp(3.8,3.1,ez(cl(lt/3))),0,.03,.1)}),
 sc('di sumur',(t,lt)=>{const w=L_('sumur');C.sia(w,sr);EXP(1.05);sr.position.set(0,.50,1.15);kam([0,1.0,.4],3.2,0,.12,.1)}),
 sc('di pintu',(t,lt)=>{const m=L_('muka');C.sia(m,pn);m.gembok.visible=false;EXP(1.05);pn.position.set(-.95,1.45,.12);kam([-.8,1.25,0],2.5,0,.03,.1)}),
 sc('dan ayamnya',(t,lt)=>{G(ay);s(ay,0,1.9,{k:2,ex:t>I('ayam siapa','tulisannya ayam')?'curiga':'normal',kalung:'AYAM',res:2},t);kam([0,.40,1.9],lerp(2.3,1.8,ez(cl(lt/2.4))),0,.03,.1)}),
 sc('siapa juga',(t,lt)=>{G(ay,bimo);s(ay,-.85,1.9,{k:1.7,ex:'curiga',kalung:'AYAM',res:1.8},t);s(bimo,.75,1.5,{ex:'curiga',dir:-.4,gx:-.6,gy:.5,hL:[-90,640],hR:[90,640],front:'LR',res:1.6},t);kam([0,.98,1.6],3.0,0,.04,.1)}),
 ];return C.uji(S)}
