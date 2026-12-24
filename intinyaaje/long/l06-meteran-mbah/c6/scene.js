import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {sc,lab,kam,tr,Y,PD,TM,TG,TS,TP,s,darmi,dul,rt,yati,karyo,sumi,sia,mal,lok,uji,EXP,hujan,lama,pj}=L;const gg=lok('gang');const pos=L.P.warga(0),sayur=L.P.sayur();
 const rj=(k)=>(t,lt)=>hujan(t,k);
 const lima=(t,f)=>[[yati,-1.75],[rt,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.5+(i%2)*.15,{em:.42,res:1.2,...f(i,c)},t));
 const duduk=(p,t)=>s(sumi,1.85,.32,{y:.30,duduk:1,dir:-.4,gx:-.5,hL:[-60,640],hR:[60,640],front:'LR',em:.40,res:1.6,...p},t);
 // jalan lewat tikungan dekat selokan, disinari lampu teras
 const lewat=(c,jam,p)=>[(t,lt)=>{TM(c);tr.setel('24');const x=lerp(5.7,2.7,cl(lt/(p.d||3)));s(c,x,2.9,{ex:'takut',walk:t*(p.v||9),dir:-.6,gx:-.6,gy:p.gy??.4,em:.46,res:1.5,...p.set},t);kam([3.5,1.15,2.2],4.0,.0,.10,.1)},{ov:(t,lt)=>{lama(t,lt);if(lt<2)lab(jam)(t,lt)}}];
 const S=[
 sc(0,(t,lt)=>{PD(yati,rt,karyo,darmi,dul);lima(t,()=>({ex:'kaget'}));kam([0,1.35,2.4],lerp(4.0,3.5,ez(lt/1.4)),0,.04,.1)},{ov:rj(1)}),
 sc('ternyata dua belas',(t,lt)=>{TS(pos,sumi);tr.setel('24');s(pos,-.35,1.9,{ex:'senyum',dir:.4,gx:.5,hR:[190,520],pR:{k:'amplop',s:.95},front:'R',em:.4,res:1.5},t);s(sumi,.75,1.7,{ex:'normal',dir:-.4,gx:-.5,em:.4,res:1.5},t);kam([.2,1.28,1.7],2.8,0,.04,.1)},{ov:(t,lt)=>{lama(t,lt);if(t>T('salah rumah')-.05)lab('SALAH RUMAH','#4e8fd1','#fff')(t,t-T('salah rumah')+.05)}}),
 sc('surat itu sampai',(t,lt)=>{TS(sumi);tr.setel('24');duduk({ex:'normal',gy:.8,nod:.12,dir:0,gx:0,hL:[-80,560],hR:[80,560],pL:{k:'amplop',s:1},res:1.8,em:.4},t);kam([1.75,1.35,.32],2.1,0,.03,.08)},{ov:lama}),
 sc('dia baca sendirian',(t,lt)=>{TM(sumi);tr.setel('24');duduk({ex:'sedih',gy:.8,nod:.12,dir:0,gx:0,hL:[-70,560],hR:[70,560],pL:{k:'kertas',s:1.4},res:1.6,em:.4},t);kam([1.2,1.3,.4],lerp(2.8,3.2,ez(lt/2)),0,.04,.08)},{ov:lama}),
 sc('dia nangis sendirian',(t,lt)=>{TM(sumi);tr.setel('24');duduk({ex:'haru',gy:.8,nod:.16,dir:0,gx:0,res:1.4,em:.4},t);kam([.6,1.35,.6],lerp(3.6,5.0,ez(lt/2)),0,.05,.08)},{ov:lama}),
 sc('terus suratnya',(t,lt)=>{const b=t>T('dan dia taruh')-.1;if(!b){TS(sumi);tr.setel('24');duduk({ex:'yakin',gy:.8,nod:.1,dir:0,gx:0,hL:[-70+20*Math.sin(t*8),560],hR:[70,560],pR:{k:'amplop',s:1,lem:1},res:1.8,em:.4},t);kam([1.8,1.35,.32],2.1,0,.03,.08)}else{sia(gg,sumi);EXP(1.02);const k=ez(cl((t-T('dan dia taruh'))/1.0));s(sumi,1.75,-.6,{y:-.18*k,ex:'sedih',dir:-.4,gy:.8,lean:-.12*k,hL:[-150,lerp(600,790,k)],pL:{k:'amplop',s:.9},front:'L',em:.4,res:1.5},t);kam([1.35,1.05,-.8],3.0,0,.06,.1)}},{ov:lama}),
 sc('mbah lihat muka',(t,lt)=>{PD(sumi);duduk({ex:'senyum',talk:1,res:2},t);kam([1.85,1.42,.32],1.6,0,.02,.06)},{ov:rj(.35)}),
 sc('kalian kelihatan',(t,lt)=>{sia(gg,yati,rt,karyo,darmi);EXP(1.02);[[yati,-1.4],[rt,-.45],[karyo,.45],[darmi,1.4]].forEach(([c,x],i)=>s(c,x,.8,{ex:'takut',gy:.4,em:.4,res:1.2,...(c===rt?{hL:[-60,570],pL:{k:'amplop',s:.8},front:'L'}:{})},t));kam([0,1.3,.7],3.5,0,.04,.1)},{ov:lama}),
 sc('jadi mbah diam',(t,lt)=>{PD(sumi);duduk({ex:'senyum',talk:lt<1?1:0,res:2},t);kam([1.85,1.42,.32],lerp(1.5,1.3,ez(lt/1.4)),0,.02,.06)},{ov:rj(.35)}),
 sc('tapi mbah',(t,lt)=>{PD(darmi);s(darmi,0,2.4,{ex:'haru',talk:1,hR:[80,500],front:'R',em:.45,res:1.9},t);kam([0,1.3,2.4],1.7,0,.02,.08)},{ov:rj(.6)}),
 sc('mbah sumi nunjuk',(t,lt)=>{PD(sumi);const k=ez(cl(lt/.7));s(sumi,2.3,1.35,{y:Y,ex:'yakin',dir:.5,gx:.7,hR:[lerp(120,230,k),lerp(640,470,k)],front:'R',em:.45,res:1.6},t);kam([2.8,1.25,1.3],2.8,0,.05,.08)},{ov:rj(.6)}),
 sc('di situ ada selokan',(t,lt)=>{PD();kam([lerp(3.6,4.3,ez(lt/3)),.5,3.0],3.0,-.1,.42,.1)},{ov:(t,lt)=>{hujan(t,.8);if(t>T('selokan dalam')-.05)lab('SELOKAN DALAM','#ff6b57','#fff')(t,t-T('selokan dalam')+.05)}}),
 sc('minggu itu',(t,lt)=>{TM(sumi);tr.setel('24');s(sumi,-.35,.85,{y:Y,ex:'sedih',dir:.2,em:.42,res:1.6},t);kam([-.1,1.4,.6],2.7,0,.03,.08)},{ov:lama}),
 sc('tangan mbah sudah',(t,lt)=>{TM(sumi);tr.setel('24');const k=ez(cl(lt/1.2));s(sumi,-.35,.85,{y:Y,ex:'sedih',dir:.5,gx:.5,hR:[lerp(120,190,k),lerp(700,420,k)],front:'R',em:.42,res:1.8},t);kam([-.15,1.42,.7],2.0,0,.02,.06)},{ov:lama}),
 sc('terus ada yang lewat',(t,lt)=>{TM(sumi);tr.setel('24');s(sumi,-.35,.85,{y:Y,ex:'kaget',dir:.6,gx:1,hR:[190,420],front:'R',em:.42,res:1.8},t);kam([-.15,1.42,.7],lerp(2.0,1.7,ez(lt/.6)),0,.02,.06)},{ov:lama}),
 sc('bu darmi gendong',...lewat(darmi,'JAM 2 PAGI',{d:5,set:{hL:[-70,600],hR:[80,600],pR:{k:'bayi',s:.95},front:'LR',sweat:1}})),
 sc('besoknya pak karyo',...lewat(karyo,'PULANG LEMBUR',{v:6,gy:.6,set:{ex:'silau',hR:[110,650],pR:{k:'ember',s:.8,air:false},front:'R'}})),
 sc('besoknya lagi tukang',...lewat(sayur,'JAM 3 PAGI',{v:8,set:{ex:'normal',hR:[80,560],pR:{k:'jagung',s:1},hL:[-60,570],front:'LR'}})),
 sc('semuanya selamat',(t,lt)=>{TM(darmi,karyo,sayur);tr.setel('24');[[sayur,2.2],[karyo,3.0],[darmi,5.5]].forEach(([c,x],i)=>s(c,x-.15*lt,2.9-(i%2)*.4,{ex:'senyum',walk:t*7+i,dir:-.5,em:.46,res:1.2},t));kam([3.0,1.3,1.8],5.4,-.05,.10,.1)},{ov:(t,lt)=>{lama(t,lt)}}),
 sc('anak mbah memang',(t,lt)=>{PD(sumi);duduk({ex:'haru',talk:1,res:2.1},t);kam([1.85,1.43,.32],lerp(1.6,1.35,ez(lt/2)),0,.02,.05)},{ov:rj(.3)}),
 sc('tapi tiap malam',(t,lt)=>{PD(sumi);duduk({ex:'senyum',talk:t<T('lewat sini')+.5?1:0,res:2.1},t);kam([1.85,1.43,.32],lerp(1.35,1.15,ez(lt/4)),0,.02,.05)},{ov:rj(.3)}),
 ];return uji(S)}
