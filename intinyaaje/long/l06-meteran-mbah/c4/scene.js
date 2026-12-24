import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {sc,lab,kam,tr,Y,TM,TG,TS,TP,s,mbah,darmi,dul,rt,rt2,yati,karyo,sumi,sia,mal,uji,EXP,kendi,lama,kapal}=L;const sl=L.P.slamet();
 const baris=(L_,z,f)=>(t)=>L_.forEach(([c,x,dz=0],i)=>s(c,x,z+dz,f(i,c,t),t));
 const kas=(c)=>c===yati||c===darmi?-1:1;
 const S=[
 sc(0,(t,lt)=>{TM(rt2);s(rt2,0,2.6,{ex:'haru',talk:1,hR:[70,560],hL:[-70,560],pR:{k:'topi',s:1.3,c:'#1d1d26'},front:'LR',res:1.8},t);kam([0,1.3,2.6],1.9,0,.02,.08)}),
 sc('saya juga kata',(t,lt)=>{TM(darmi,karyo,yati);[[karyo,-.95],[darmi,0],[yati,.95]].forEach(([c,x],i)=>s(c,x,2.6+(i===1?.15:0),{ex:'haru',talk:Math.sin(t*4+i*2)>0?1:0,hR:[90,470],front:'R',res:1.6},t));kam([0,1.28,2.6],2.7,0,.03,.1)}),
 sc('ternyata bertahun-tahun',(t,lt)=>{TM(rt2,darmi,karyo,yati);[[yati,-1.5],[rt2,-.5],[karyo,.5],[darmi,1.5]].forEach(([c,x],i)=>s(c,x,2.5,{ex:'senyum',dir:i<2?.4:-.4,gx:i<2?.7:-.7,hR:[70,540],pR:{k:'kertas',s:1.1},front:'R',res:1.3},t));kam([0,1.3,2.4],lerp(4.0,3.5,ez(lt/4)),0,.04,.1)},{ov:(t,lt)=>{if(t>T('nggak ada satu')-.05)lab('NGGAK ADA YANG NGAKU','#ffcf3f','#23150f',76)(t,t-T('nggak ada satu')+.05)}}),
 sc('cuma pak dul',(t,lt)=>{TM(dul);s(dul,0,2.6,{ex:'curiga',gx:.8*Math.sin(t*3),hR:[44,560],front:'R',res:1.8},t);kam([0,1.28,2.6],2.0,0,.02,.08)}),
 sc('emangnya lampu itu',(t,lt)=>{TM(dul);s(dul,-.6,2.2,{ex:'normal',talk:1,gy:-.7,nod:-.08,dir:.4,hR:[190,330],front:'R',res:1.6},t);kam([-.1,1.55,1.8],2.8,.04,.0,.1)}),
 sc('semua diam',(t,lt)=>{TM(rt2,darmi,karyo,yati,dul);[[yati,-1.75],[rt2,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.4,{ex:c===dul?'kaget':'tunduk',res:1.2},t));kam([0,1.3,2.4],3.9,0,.04,.1)}),
 sc('akhirnya pak karyo',(t,lt)=>{TM(karyo);s(karyo,0,2.6,{ex:'sedih',talk:lt>.5?1:0,res:1.9},t);kam([0,1.28,2.6],lerp(2.0,1.6,ez(lt/2)),0,.02,.08)}),
 sc('mbah sumi punya',(t,lt)=>{TS(sumi,sl);tr.setel('18');s(sumi,-.42,1.7,{ex:'senyum',dir:.4,gx:.6,hR:[190,560],front:'R',em:.4,res:1.6},t);s(sl,.42,1.7,{ex:'senang',dir:-.3,gx:-.4,em:.4,res:1.6},t);kam([0,1.28,1.6],2.6,0,.04,.1)},{ov:(t,lt)=>{lama(t,lt);if(t>T('slamet')-.05)lab('SLAMET','#4e8fd1','#fff')(t,t-T('slamet')+.05)}}),
 sc('dua puluh tahun lalu',(t,lt)=>{TS(sumi,sl);tr.setel('18');s(sumi,-1.1,.7,{y:Y,ex:'sedih',dir:.5,gx:.7,em:.4},t);s(sl,lerp(-.1,.7,ez(cl(lt/2.4))),2.3,{ex:'senyum',walk:lt<2.4?t*7:0,dir:.5,hR:[130,690],pR:{k:'koper',s:.85},front:'R',em:.4,res:1.4},t);kam([.0,1.3,1.6],3.5,0,.05,.1)},{ov:lama}),
 sc('sebelum berangkat',(t,lt)=>{TS(sl);tr.setel('18');s(sl,-.2,2.2,{ex:'senyum',talk:1,dir:-.4,gx:-.6,hL:[-190,330],hR:[110,700],pR:{k:'koper',s:.8},front:'LR',em:.4,res:1.7},t);kam([-.1,1.35,2.0],2.4,.05,.02,.1)},{ov:lama}),
 sc('lampu teras jangan',(t,lt)=>{TS(sumi,sl);tr.setel('18');tr.nyala(1,.6);s(sumi,-.55,1.5,{ex:'haru',dir:.4,gx:.6,gy:-.4,em:.4,res:1.4},t);s(sl,.55,1.6,{ex:'senyum',talk:1,dir:-.3,gx:-.4,hL:[-160,300],front:'L',em:.4,res:1.4},t);kam([.05,1.55,1.2],2.9,0,.02,.1)},{ov:(t,lt)=>{lama(t,lt);if(t>T('nggak salah rumah')-.05)lab('"BIAR AKU NGGAK SALAH RUMAH"','#fff7e6','#23150f',66)(t,t-T('nggak salah rumah')+.05)}}),
 sc('sejak malam itu',(t,lt)=>{TM(sumi);s(sumi,1.85,.32,{y:.30,duduk:1,ex:'normal',dir:-.4,gx:-.7,hL:[-60,640],hR:[60,640],front:'LR'},t);kam([.95,1.55,.4],lerp(2.8,3.8,ez(lt/3)),0,.03,.05)},{ov:lama}),
 sc('tapi dua belas',(t,lt)=>{TS(rt);s(rt,0,2.4,{ex:t>T('ke rumah pak')?'kaget':'normal',gy:.7,nod:.1,hL:[-80,540],hR:[80,540],pL:{k:'amplop',s:1},front:'LR',em:.4,res:1.8},t);kam([0,1.25,2.4],2.0,0,.03,.08)},{ov:lama}),
 sc('kapalnya hilang',(t,lt)=>{TM();kam([0,1.4,0],4,0,.05)},{ov:(t,lt)=>kapal(t,cl(lt/3.2)*.99+.0)}),
 sc('slamet nggak akan',(t,lt)=>{TM();kam([0,1.4,0],4,0,.05)},{ov:(t,lt)=>kapal(t,1)}),
 sc('dan sampai malam',(t,lt)=>{TM(rt2,darmi,karyo,yati,dul);[[yati,-1.75],[rt2,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.4,{ex:c===dul?'haru':'tunduk',res:1.2},t));kam([0,1.3,2.4],lerp(4.2,3.5,ez(lt/4)),0,.04,.1)}),
 sc('jadi mereka cuma',(t,lt)=>{TM(rt2,darmi,karyo,yati,dul);[[yati,-1.75],[rt2,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.4,{ex:'haru',gy:-.9,nod:-.12,res:1.2},t));kam([0,1.5,2.0],3.9,0,.0,.12)}),
 sc(T('lampunya',K.I('jadi mereka cuma')),(t,lt)=>{TM();kam([.15,2.2,.45],lerp(2.0,1.2,ez(lt/2)),.05,-.05,.02)}),
 ];return uji(S)}
