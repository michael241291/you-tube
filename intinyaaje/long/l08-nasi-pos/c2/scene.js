import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {D,P,kam,sc,lab,s,solo,ramai,di,di2,Pm,Pg,Gm,Rs,Rm,L_,bimo,dul,rt,darmi,yati,karyo,sumi,pos,lihat,ngumpet,E,pm,Y,at,rb,m}=L;
 const kl=[0,1,2,3,4].map(i=>D.kalengP(['#c0392b','#2f7f7a','#e8a93a','#4e8fd1','#8d5bb5'][i],22,0));const kt=P.kunti();const ks=L.kasur('#58a868');
 const meja=K.add(new THREE.Group());meja.add(at(rb(3.6,.08,.9,m('#a9713f'),.02,.016),0,.70,0));for(const x of [-1.6,1.6])meja.add(at(rb(.10,.70,.10,m('#8a5a34'),.02,.014),x,.35,0));
 const rumah=(...c)=>{Rs(meja,...c);L_('ruang').lemari.visible=false;meja.position.set(0,0,.2)};
 const kal=(i,x,y=.74,z=.2,k=1)=>{kl[i].position.set(x,y,z);kl[i].scale.setScalar(k);kl[i].tutup.visible=false};
 const S=[
 sc(0,(t,lt)=>{ngumpet([[bimo,0,{ex:'kaget',gx:.2*Math.sin(t*2)}]],t);kam([0,1.3,1.6],lerp(1.8,1.5,ez(lt/2)),0,.03,.1)},{ov:di(['niat banget melek','NIAT MELEK','#57c46a','#fff',100])}),
 sc('tapi jam dua',(t,lt)=>{ngumpet([[bimo,0,{ex:t>T('matanya kalah')?'tidur':'silau',nod:.10+.05*Math.sin(t*2)}]],t);kam([0,1.3,1.6],1.6,0,.03,.1)},{ov:(t,lt)=>{if(t>T('matanya kalah'))L.zzz(1080,330)(t);else lab('02.05')(t,lt)}}),
 sc('pas dia kebangun',(t,lt)=>{const a=T('nasinya sudah habis')-.1;if(t>a)lihat(Pm,'miring',{hv:2.6,hv2:1.9})(t,t-a);else{ngumpet([[bimo,0,{ex:'kaget'}]],t);kam([0,1.3,1.6],1.5,0,.03,.1)}},{ov:di(['nasinya sudah habis','HABIS!','#ff6b57','#fff',130])}),
 sc('bungkusnya masih',lihat(Pm,'miring',{hv:1.7,hv2:1.2,el:.16}),{ov:di(['jadi perahu','PERAHU KERTAS'])}),
 sc('kecil miring sebelah',lihat(Pm,'miring',{hv:1.05,hv2:.9,cy:.68,el:.12}),{ov:di(['miring sebelah','MIRING SEBELAH','#4e8fd1','#fff',84])}),
 sc('nggak ada suara',(t,lt)=>{Gm();kam([lerp(-.4,.4,lt/3.4),1.6,0],3.8,0,.05,.1)},{ov:di(['nggak ada suara','NGGAK ADA SUARA MOTOR','#23150f','#fff',74],['nggak ada jejak','NGGAK ADA JEJAK KAKI','#23150f','#fff',74])}),
 sc('paginya mbah sumi',(t,lt)=>{const b=t>T('ngambil perahu')+.3;pos(Pg,b?'':'miring',sumi);s(sumi,-.55,1.5,{ex:'senyum',dir:.4,gx:.6,gy:.5,hR:b?[120,520]:[190,560],pR:b?{k:'perahu',s:.8,miring:1}:null,front:'R',res:1.7},t);kam([-.1,1.1,1.2],2.5,0,.05,.1)},{ov:di(['paginya mbah sumi','MBAH SUMI','#57c46a','#fff',90])}),
 sc('dielus-elus',solo(Pg,sumi,(t)=>({ex:'senyum',gy:.6,hL:[-20+16*Math.sin(t*4),520],hR:[70,540],pR:{k:'perahu',s:.9,miring:1},front:'RL'}),{hv:1.8,hv2:1.6})),
 sc('terus dimasukin',(t,lt)=>{rumah(sumi,kl[0]);kal(0,.45,.74,.25,1.1);s(sumi,-.45,-.35,{ex:'senyum',dir:.4,gx:.6,gy:.6,hR:[210,lerp(420,520,cl(lt/1))],pR:lt<1.1?{k:'perahu',s:.8,miring:1}:null,front:'R',res:1.6},t);kam([.05,1.15,.2],2.2,0,.14,.1)},{ov:di(['kaleng biskuit','KALENG BISKUIT'])}),
 sc('bimo ngintip',solo(Pg,bimo,{ex:'curiga',dir:.4,gx:.7,gy:.5},{hv:1.8})),
 sc('isinya perahu semua',(t,lt)=>{rumah(kl[0]);kal(0,0,.74,.2,1.3);kam([0,1.18,.2],lerp(1.7,1.3,ez(lt/2.4)),0,.62,0)},{ov:di(['ratusan','RATUSAN','#ff6b57','#fff',120])}),
 sc('itu baru kaleng',(t,lt)=>{rumah(yati,...kl);kl.forEach((q,i)=>{if(i){kal(i,-1.25+(i-1)*.60,.74,-.02,.72);q.tutup.visible=true}});kal(0,-.35,.74,.42,1.0);s(yati,1.35,.0,{ex:'normal',talk:1,dir:-.4,gx:-.6,hL:[-170,470],front:'L',res:1.5},t);kam([.1,1.15,.3],2.3,0,.16,.1)},{ov:di(['itu baru kaleng tahun','ITU BARU TAHUN INI','#ffcf3f','#23150f',84])}),
 sc('bimo makin nggak',(t,lt)=>{Rm(bimo,ks);L_('ruang').lemari.visible=false;ks.position.set(-.35,0,-.9);s(bimo,.45,-.82,{...E,y:.95,rz:1.57,ex:'kaget',res:1.5},t);kam([-.1,1.05,-.6],2.3,0,.14,.1)},{ov:di(['bisa tidur','NGGAK BISA TIDUR','#8d5bb5','#fff',84])}),
 sc('tuyul nggak doyan',(t,lt)=>{Gm(L.pg);L.pg.position.set(0,0,2.0);kam([0,1.3,1.6],2.0,0,.03,.1)},{ov:(t,lt)=>{X.save();X.beginPath();X.rect(0,0,W,806);X.clip();X.translate(W/2,630);X.scale(2.3,2.3);L.tuyul(X,t);X.restore();lab('TUYUL? NGGAK DOYAN TELUR','#57c46a','#fff',76)(t,lt)}}),
 sc('kuntilanak nggak',(t,lt)=>{Gm(kt);s(kt,0,1.6,{...E,y:.12+.05*Math.sin(t*2),ex:'normal',hL:[-60,560],hR:[60,560],pR:{k:'bungkuskosong',s:.8},front:'LR',res:1.7},t);kam([0,1.25,1.6],2.5,0,.03,.1)},{ov:lab('KUNTILANAK? NGGAK BISA MELIPAT','#8d5bb5','#fff',68)}),
 sc('maling nggak mungkin',lihat(Pm,'ada',{hv:2.2,hv2:1.6}),{ov:lab('MALING? CUMA 1 NASI?','#ff6b57','#fff',84)}),
 sc('jadi dia mulai',solo(Pg,bimo,(t)=>({ex:'yakin',gy:.5,hL:[-60,560],hR:[60+10*Math.sin(t*12),540],pL:{k:'buku',s:1.1},pR:{k:'pena',s:.8},front:'LR'}),{hv:1.9})),
 sc('senin yang masak',(t,lt)=>{pos(Pg,'',bimo);s(bimo,1.35,1.4,{ex:t>T('ternyata ada jadwalnya')?'kaget':'yakin',dir:-.4,gx:-.6,res:1.5},t);kam([.2,1.3,.8],2.7,0,.04,.1)},{ov:L.kertas([['senin yang masak','SENIN — Bu Darmi',-120,58],['selasa bu yati','SELASA — Bu Yati',-28,58],['rabu mbah sumi','RABU — Mbah Sumi',64,58],['tiap sabtu ada','SABTU + KERUPUK',206,64,'#c0392b'],['ternyata ada jadwalnya','JADWAL NASI',-212,66,'#2f7f7a']],{h:640,w:760,y:440,gelap:0})}),
 sc('kerupuk',solo(Pg,bimo,{ex:'curiga',talk:0},{hv:1.7}),{ov:lab('KERUPUK?!')}),
 ];return L.uji(S,t=>t<T('tapi jam dua')?115:t<T('paginya mbah sumi')?126:370)}
