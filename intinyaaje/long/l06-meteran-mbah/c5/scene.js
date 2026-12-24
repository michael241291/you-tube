import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {sc,lab,kam,tr,Y,HJ,PD,s,bul,bin,darmi,dul,rt,yati,karyo,sumi,mal,lok,uji,EXP,hujan,pj}=L;const gg=lok('gang');
 const G=(...c)=>{mal(gg,...c);bul.visible=false;bin.visible=false;EXP(1.12)};const hj=(f)=>(t,lt)=>{hujan(t);f&&f(t,lt)};
 const kilat=(t,a)=>{const u=t-a;if(u>0&&u<.5){X.save();X.fillStyle=`rgba(220,232,255,${.55*Math.max(0,1-u/.5)*(Math.sin(u*40)>-.3?1:.3)})`;X.fillRect(0,0,W,H);X.restore()}};
 const lari=(c,p)=>(t,lt)=>{G(c);const {x0=-1.5,x1=.1,...q}=p(t,lt);s(c,lerp(x0,x1,ez(cl(lt/.9))),.5,{walk:lt<.9?t*12:0,dir:.4,em:.42,res:1.5,...q},t);kam([.05,1.28,.4],2.7,0,.04,.1)};
 const lima=(t,f)=>[[yati,-1.75],[rt,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.5+(i%2)*.15,{em:.42,res:1.2,...f(i,c)},t));
 const duduk=(p,t)=>s(sumi,1.85,.32,{y:.30,duduk:1,dir:-.4,gx:-.5,hL:[-60,640],hR:[60,640],front:'LR',em:.40,res:1.6,...p},t);
 const S=[
 sc(0,(t,lt)=>{HJ();kam([.2,1.5,.6],lerp(6.6,5.6,ez(lt/3)),.05,.07,.1)},{ov:hj((t)=>kilat(t,T('anginnya kencang')))}),
 sc('jam sembilan malam',(t,lt)=>{const m=t>T('mati lampu')-.05;if(m)PD();else HJ();kam([.2,1.5,.6],5.6,.05,.07,.1)},{ov:hj((t,lt)=>{if(t>T('mati lampu')-.05)lab('MATI LAMPU','#23150f','#fff')(t,t-T('mati lampu')+.05)})}),
 sc('gelap semua',(t,lt)=>{G();EXP(.8);kam([0,1.5,-.6],6.0,0,.06,.1)},{ov:hj()}),
 sc('termasuk lampu teras',(t,lt)=>{PD();kam([.15,2.15,.45],lerp(2.0,1.35,ez(lt/4)),.05,-.04,.02)},{ov:hj((t,lt)=>{if(t>T('pertama kalinya')-.05)lab('PERTAMA KALI DALAM 20 TAHUN','#ff6b57','#fff',70)(t,t-T('pertama kalinya')+.05)})}),
 sc('semua pintu kebuka',(t,lt)=>{G(yati,rt,darmi,karyo);[[yati,-3.6],[karyo,-2.2],[darmi,.3],[rt,1.8]].forEach(([c,x],i)=>{const u=ez(cl((lt-.1)/.35));s(c,x+.5*u,-1.05+.5*u,{ex:'kaget',hL:[-140,430],hR:[140,430],front:'LR',em:.42},t)});kam([-.6,1.4,-.8],4.6,0,.06,.1)},{ov:hj((t)=>kilat(t,T('semua pintu kebuka')))}),
 sc('bu darmi bawa',lari(darmi,(t,lt)=>{const m=t>T('langsung mati')-.05;return {ex:m?'kaget':'yakin',hR:[130,470],pR:{k:'lilin',s:1.3,on:!m},front:'R'}}),{ov:hj()}),
 sc('pak rt bawa',lari(rt,(t,lt)=>{const m=t>T('baterainya habis')-.05;return {ex:m?'sedih':'yakin',hR:[150,520+(m?20*Math.sin(t*30):0)],pR:{k:'senter',s:1.1,on:!m},front:'R'}}),{ov:hj()}),
 sc('pak karyo bongkar',lari(karyo,()=>({ex:'yakin',hL:[-64,620],hR:[64,620],pR:{k:'aki',s:1.1},front:'LR'})),{ov:hj()}),
 sc('pak dul bawa',lari(dul,(t,lt)=>{const m=t>T('tapi lupa')-.05;return {ex:m?'senyum':'yakin',hR:[130,520],pR:{k:'payung',s:.9},front:'R'}}),{ov:hj((t,lt)=>{if(t>T('lupa dibuka')-.05)lab('PAYUNG: TERTUTUP','#4e8fd1','#fff')(t,t-T('lupa dibuka')+.05)})}),
 sc('mereka lari ke',(t,lt)=>{const st=t>T('terus berhenti')-.1;PD(yati,rt,karyo,darmi,dul);const u=ez(cl(lt/2.2));lima(t,(i)=>({ex:st?'kaget':'takut',walk:st?0:t*12+i,dir:.3,gx:.6,sweat:1}));kam([lerp(-.6,.2,u),1.35,2.3],lerp(4.6,3.9,u),0,.05,.1)},{ov:hj()}),
 sc('di situ mbah',(t,lt)=>{PD(sumi);duduk({ex:'normal',gx:-.2,dir:0,em:.30},t);kam([1.5,1.3,.4],lerp(3.8,2.4,ez(lt/3)),-.04,.04,.08)},{ov:(t,lt)=>hujan(t,.5)}),
 sc('pak rt nggak kuat',(t,lt)=>{PD(rt);s(rt,0,2.5,{ex:'haru',em:.45,res:1.9},t);kam([0,1.28,2.5],lerp(2.0,1.6,ez(lt/1.5)),0,.02,.08)},{ov:hj()}),
 sc('dia ngeluarin amplop',(t,lt)=>{PD(rt);const k=ez(cl(lt/1));s(rt,0,2.5,{ex:'sedih',gy:.7,nod:.1,hL:[-80,lerp(700,540,k)],hR:[80,lerp(700,540,k)],pL:{k:'amplop',s:1.1},front:'LR',em:.45,res:1.8},t);kam([0,1.2,2.5],1.9,0,.03,.08)},{ov:hj((t,lt)=>{if(t>T('dua belas tahun')-.05)lab('12 TAHUN DI LACI')(t,t-T('dua belas tahun')+.05)})}),
 sc('mbah katanya',(t,lt)=>{PD(rt,sumi);duduk({ex:'normal'},t);s(rt,.35,1.25,{y:Y,ex:'haru',talk:1,dir:.5,gx:.6,hL:[-20,560],hR:[110,560],pR:{k:'amplop',s:.95},front:'LR',em:.45,res:1.5},t);kam([1.1,1.3,.8],2.7,0,.04,.1)},{ov:(t,lt)=>hujan(t,.45)}),
 sc('mbah sumi lihat',(t,lt)=>{PD(sumi);duduk({ex:'normal',gy:.7,nod:.08,res:2},t);kam([1.85,1.42,.32],lerp(2.0,1.5,ez(lt/2.5)),0,.02,.06)},{ov:(t,lt)=>hujan(t,.35)}),
 sc('terus dia bilang',(t,lt)=>{PD(sumi);duduk({ex:'senyum',talk:t>T('itu surat')-.1?1:0,gy:.3,res:2},t);kam([1.85,1.42,.32],1.5,0,.02,.06)},{ov:(t,lt)=>hujan(t,.35)}),
 sc('lemnya masih',(t,lt)=>{PD(rt);s(rt,.35,1.25,{y:Y,ex:'kaget',dir:.4,gx:.5,hL:[-20,560],hR:[110,560],pR:{k:'amplop',s:1.05,lem:1},front:'LR',em:.45,res:1.9},t);kam([.4,1.35,1.25],2.0,0,.02,.08)},{ov:(t,lt)=>hujan(t,.35)}),
 sc('dulu mbah yang',(t,lt)=>{PD(sumi);duduk({ex:'senyum',talk:lt<1.2?1:0,res:2.2},t);kam([1.85,1.44,.32],lerp(1.5,1.15,ez(lt/1.6)),0,.01,.05)},{ov:(t,lt)=>hujan(t,.35)}),
 ];return uji(S)}
