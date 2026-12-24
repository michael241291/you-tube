import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {sc,lab,kam,tr,Y,TM,TG,TS,TP,s,mbah,darmi,dul,rt,yati,karyo,sumi,mal,sia,lok,uji,EXP,papanHitung,kotak}=L;const gg=lok('gang');const w0=L.P.warga(1);
 const G=(...c)=>{mal(gg,...c);EXP(1.32)};const lari=(c,p)=>(t,lt)=>{G(c);s(c,lerp(-1.3,.1,ez(cl(lt/.8))),.3,{ex:'kaget',walk:lt<.8?t*12:0,dir:.4,...p,res:1.5},t);kam([0,1.25,.2],3.0,0,.05,.1)};
 const S=[
 sc(0,lari(darmi,{hR:[130,470],pR:{k:'centong',s:1.2},front:'R'})),
 sc('pak karyo keluar',lari(karyo,{hR:[150,600],pR:{k:'tangga',s:.75},front:'R'})),
 sc('bu yati keluar',lari(yati,{hL:[-125,170],hR:[60,560],front:'LR'})),
 sc('siapa yang matiin',(t,lt)=>{TG(darmi,karyo,yati,dul);s(dul,-1.6,2.3,{ex:'takut',dir:.6,gx:.8},t);[[karyo,.35],[darmi,1.15],[yati,1.95]].forEach(([c,x],i)=>s(c,x,2.4+(i%2)*.2,{ex:'marah',talk:i===1?1:0,dir:-.6,gx:-.8},t));kam([.15,1.3,2.3],3.7,0,.05,.1)}),
 sc('pak dul ngangkat',(t,lt)=>{TG(dul);const k=ez(cl(lt/1.5));s(dul,0,2.6,{ex:'takut',hR:[lerp(120,190,k),lerp(700,300,k)],front:'R',em:.6,res:1.9},t);kam([.1,1.3,2.6],1.9,0,.03,.1)}),
 sc('nyalain teriak',(t,lt)=>{TG(darmi,karyo,yati);[[karyo,-.85],[darmi,0],[yati,.85]].forEach(([c,x],i)=>s(c,x,2.6+(i===1?.2:0),{ex:'teriak',talk:1,hL:[-95,520],hR:[95,520],front:'LR',em:.6,res:1.7},t));kam([0,1.25,2.6],2.4,0,.03,.12)},{ov:(t,lt)=>{if(lt<2)L.teriak('nyalain!!',190,96)(t,lt)}}),
 sc('lampunya nyala lagi',(t,lt)=>{TM(darmi,karyo,yati,rt);const u=t>T('dan semua orang')-.1;[[karyo,-1.6,2.4],[darmi,.2,2.8],[yati,1.7,2.4]].forEach(([c,x,z],i)=>s(c,x+(u?.25*Math.sin(t*2+i*2):0),z,{y:u?-.22:0,ex:u?'senyum':'kaget',lean:u?.10*(i-1):0,gy:u?.9:0,gx:u?Math.sin(t*3+i):0,walk:u?t*5:0,hR:u?[110,740]:null,hL:u?[-110,740]:null},t));s(rt,-3.0,1.9,{ex:'curiga',dir:.6,gx:.7},t);kam([-.5,1.3,2.1],4.3,0,.06,.1)},{ov:(t,lt)=>{if(t>T('kucing')-.35)lab('"PUS... PUS..."')(t,t-T('kucing')+.35)}}),
 sc('pak rt curiga',(t,lt)=>{TM(rt);s(rt,0,2.5,{ex:'curiga',hR:[44,560],front:'R',res:1.9},t);kam([0,1.28,2.5],lerp(1.9,1.5,ez(lt/1.4)),0,.02,.08)}),
 sc('satu gang ini',(t,lt)=>{sia(gg,rt,dul,w0);EXP(1.05);s(rt,-1.2,.6,{ex:'sedih',hR:[110,640],pR:{k:'sapu',s:.9},front:'R'},t);s(dul,.2,.9,{ex:'silau',tilt:.08,hR:[110,640],pR:{k:'sapu',s:.9},front:'R'},t);s(w0,1.5,.6,{ex:'normal',hR:[90,560],pR:{k:'hp',s:1},front:'R',gy:.6},t);kam([.1,1.25,.6],4.2,0,.06,.1)},{ov:(t,lt)=>{if(t>T('tiga orang')-.05)lab('KERJA BAKTI: 3 ORANG','#4e8fd1','#fff')(t,t-T('tiga orang')+.05)}}),
 sc('kok urusan satu',(t,lt)=>{TM(rt);s(rt,-1.0,2.2,{ex:'curiga',dir:.4,gx:.5,gy:-.7,nod:-.08,res:1.5},t);kam([-.4,1.5,1.6],2.9,.05,.02,.12)}),
 sc('terus matanya',(t,lt)=>{TM(rt);s(rt,-.55,.1,{y:Y,ex:'kaget',dir:.6,gx:.8,res:1.6},t);kam([-.1,1.3,-.3],lerp(2.6,2.2,ez(lt/1.5)),.05,.03,.08)}),
 sc('angkanya dua ribu',(t,lt)=>{TM();kam([.15,1.42,-.84],lerp(1.3,.72,ez(cl(lt/1.4))),0,.02,.0)}),
 sc('meteran pak rt',(t,lt)=>{TM();tr.setel(Math.sin(t*9)>0?'30':'');kam([.15,1.42,-.84],.9,-.06,.02,0)},{ov:(t,lt)=>{lab('METERAN PAK RT','#4e8fd1','#fff',70)(t,lt);if(t>T('tit tit')-.05)L.tit()(t,t-T('tit tit')+.05)}}),
 sc('pak rt ngambil',(t,lt)=>{TM(rt);s(rt,0,2.5,{ex:'yakin',gy:.8,nod:.12,hL:[-50,600],hR:[60+10*Math.sin(t*14),580],pL:{k:'buku',s:1.2},front:'LR',res:1.7},t);kam([0,1.25,2.5],2.0,0,.03,.1)}),
 sc('lampu lima watt',(t,lt)=>{TM();kam([.15,1.9,.45],3.0,0,-.02,.0)},{ov:papanHitung([['LAMPU 5 WATT','lampu lima watt',300,84,'#ffcf3f'],['x 12 JAM','nyala dua belas',450,84],['= 0,06 kWh SEMALAM','semalam cuma',610,92,'#57c46a','#fff']])}),
 sc('jadi isi meteran',(t,lt)=>{TM();kam([.15,1.42,-.84],1.6,0,.02,0)},{ov:papanHitung([['2.190 : 0,06','jadi isi meteran',300,92,'#fff7e6'],['= 36.500 MALAM','tiga puluh enam ribu',460,92,'#ffcf3f'],['100 TAHUN!','seratus tahun',650,150,'#ff6b57','#fff']])}),
 sc('mbah ini siapa',(t,lt)=>{TM(rt,sumi);s(rt,-.95,.9,{y:Y,ex:'curiga',talk:1,dir:.5,gx:.6,hR:[170,470],front:'R',res:1.4},t);s(sumi,1.75,.32,{y:.30,duduk:1,ex:'normal',dir:-.4,gx:-.6,hR:[70,640],hL:[-70,640],pR:{k:'kopi',s:1},front:'LR'},t);kam([.5,1.3,.4],3.5,0,.05,.08)}),
 sc('mbah sumi cuma',(t,lt)=>{TM(sumi);const k=t>T('pln lagi')-.1;s(sumi,1.75,.32,{y:.30,duduk:1,ex:'senyum',talk:k?1:0,tilt:.06*Math.sin(t*2),hR:[70,k?640:520],hL:[-70,640],pR:{k:'kopi',s:1},front:'LR',res:1.8},t);kam([1.75,1.45,.32],1.9,0,.02,.08)}),
 ];return uji(S)}
