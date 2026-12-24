import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {sc,lab,kam,tr,Y,TM,TG,TS,TP,s,mbah,darmi,dul,rt,yati,karyo,sumi,mal,lok,uji,EXP}=L;const gg=lok('gang');
 const S=[
 sc(0,(t,lt)=>{TM();kam([.15,1.36,-.84],lerp(.95,1.5,ez(lt/4.5)),.10,.03,.02)},{ov:(t,lt)=>{if(t>T('seratus tahun')-.05)lab('CUKUP 100 TAHUN','#ff6b57','#fff',96)(t,t-T('seratus tahun')+.05)}}),
 sc('padahal mbah',(t,lt)=>{TM(sumi);mbah(-.45,.55,{y:Y,ex:'senyum',gx:.3,dir:.2},t);kam([-.05,1.25,.2],2.6,.06,.04,.05)}),
 sc('umurnya sudah',(t,lt)=>{TM(sumi);s(sumi,1.75,.32,{y:.30,duduk:1,ex:'senyum',hR:[70,640],hL:[-70,640],pR:{k:'kopi',s:1},front:'LR'},t);kam([1.2,1.25,.2],lerp(3.0,3.8,ez(lt/4)),-.10,.05,.05)},{ov:(t,lt)=>{if(t>T('tujuh puluh')-.05)lab('78 TAHUN')(t,t-T('tujuh puluh')+.05)}}),
 sc('di rumahnya ada',(t,lt)=>{TM();kam([.15,2.2,.45],lerp(2.6,1.5,ez(lt/3)),.05,-.06,.02)}),
 sc('nyala dari magrib',(t,lt)=>{const u=((t-T('nyala dari magrib'))/.75)|0;if(u%2){TP();}else{TM()}kam([.2,1.5,.6],6.2,.05,.07,.1)},{ov:(t,lt)=>{if(t>T('sudah dua puluh')-.05)lab('SUDAH 20 TAHUN','#ffcf3f','#23150f',92)(t,t-T('sudah dua puluh')+.05)}}),
 sc('dan di gang itu',(t,lt)=>{TM(darmi,rt,yati,karyo);[[yati,-1.5,2.6],[rt,-.5,2.9],[karyo,.5,2.9],[darmi,1.5,2.6]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'yakin',hL:[-60,600],hR:[60,600],front:'LR',dir:(i<2?.3:-.3)},t));kam([0,1.35,2.6],3.9,0,.04,.12)}),
 sc('jangan ada yang',(t,lt)=>{TM(darmi,rt,yati,karyo);[[yati,-1.5,2.6],[rt,-.5,2.9],[karyo,.5,2.9],[darmi,1.5,2.6]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'marah',hL:[-60,600],hR:[60,600],front:'LR'},t));kam([0,1.35,2.6],lerp(3.5,3.0,ez(lt/2)),0,.04,.12)},{ov:lab('JANGAN DIMATIIN!','#ff6b57','#fff')}),
 sc('pak dul nggak tahu',(t,lt)=>{TM(dul);s(dul,lerp(-2.6,-.6,cl(lt/2.4)),2.7,{ex:'senyum',walk:t*8,dir:.5,hR:[120,580],pR:{k:'senter',s:1,on:1},front:'R'},t);kam([-.6,1.25,2.2],3.4,.0,.05,.1)}),
 sc('malam itu giliran',(t,lt)=>{TM(dul);s(dul,-.55,1.9,{ex:t>T('mubazir')-.2?'yakin':'curiga',talk:t>T('mubazir')-.2?1:0,gy:-.8,nod:-.1,dir:.4,hR:[60,520],front:'R',res:1.6},t);kam([-.2,1.45,1.6],2.5,.05,.02,.1)},{ov:(t,lt)=>{if(t>T('mubazir')-.05)lab('MUBAZIR')(t,t-T('mubazir')+.05)}}),
 sc('klik',(t,lt)=>{(lt<.18?TM:TG)(dul);s(dul,-.35,.2,{y:Y,ex:'senyum',dir:.5,gx:.6,hR:[185,420],front:'R',em:.35,res:1.5},t);kam([-.1,1.4,.1],2.5,.04,.03,.08)},{ov:(t,lt)=>{if(lt>.1&&lt<1)L.teriak('KLIK!',230,140)(t,lt-.1)}}),
 sc('dan belum sampai',(t,lt)=>{const k=t>T('semua pintu')-.1;mal(gg,...(k?[yati,rt,karyo,darmi]:[]));EXP(1.25);if(k)[[yati,-3.6],[karyo,-2.2],[darmi,.3],[rt,1.8]].forEach(([c,x],i)=>{const u=ez(cl((t-T('semua pintu')-.0*i+.1)/.35));s(c,x+.55*u,-1.05+.5*u,{ex:'kaget',hL:[-140,430],hR:[140,430],front:'LR',res:1.1},t)});kam([-.6,1.4,-.8],k?4.6:lerp(7.0,6.2,ez(lt/1.5)),0,.06,.1)}),
 ];return uji(S)}
