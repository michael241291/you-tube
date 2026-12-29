import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {D,kam,sc,lab,teriak,s,solo,ramai,di,di2,Pm,Pg,Gm,Rs,L_,bimo,dul,rt,darmi,yati,karyo,sumi,pos,lihat,ngumpet,E,ns,pr,pm,at,rb,m,EXP}=L;
 const kA=D.kalengP('#7a8a94',22,1),kB=D.kalengP('#c0392b',22,0);const besarR=D.perahu(0),besarM=D.perahu(1),besarM2=D.perahu(1);
 const meja=K.add(new THREE.Group());meja.add(at(rb(3.6,.08,.9,m('#a9713f'),.02,.016),0,.70,0));for(const x of [-1.6,1.6])meja.add(at(rb(.10,.70,.10,m('#8a5a34'),.02,.014),x,.35,0));
 const rumah=(...c)=>{Rs(meja,...c);L_('ruang').lemari.visible=false;meja.position.set(0,0,.2)};
 const nyala=(t,x,o={})=>{L.senter([x,2.6,3.4],[x,.9,1.2],24)};
 const jj=(t)=>.06*Math.abs(Math.sin(t*4));
 const maling=(p,o={})=>(t,lt)=>{pos(Pm,o.st||'',dul);L_('pos').lampu.intensity=.9;const q=typeof p==='function'?p(t,lt):p;s(dul,q.x??0,q.z??1.55,{em:.10,res:1.7,...q},t);kam([o.cx||0,1.15,1.4],lerp(o.hv||2.5,o.hv2||2.3,ez(cl(lt/2))),0,.04,.1)};
 const S=[
 sc(0,(t,lt)=>{pos(Pg,'miring');const k=Math.floor(t*3);kam([0,.78,.72],lerp(2.2,1.7,ez(lt/4)),0,.12,.05)},{ov:di(['sembilan tahun perahunya','9 TAHUN NGGAK PERNAH ABSEN','#ffcf3f','#23150f',80])}),
 sc('tapi nggak ada',lihat(Pm,'miring',{hv:2.6,hv2:2.2}),{ov:lab('NGGAK ADA YANG LIHAT ADI','#8d5bb5','#fff',80)}),
 sc('biarin kata mbah',solo(Pg,sumi,{ex:'senyum',talk:1,hR:[90,530],pR:{k:'perahu',s:.8,miring:1},front:'R'},{hv:1.9}),{ov:di(['mungkin dia malu','"MUNGKIN DIA MALU"','#57c46a','#fff',84])}),
 sc('cuma bimo yang',solo(Pg,bimo,{ex:'curiga',hR:[44,560],front:'R',gx:.5},{hv:1.9,hv2:1.7})),
 sc('dia minjam dua',(t,lt)=>{rumah(bimo,kA,kB);kA.position.set(-.75,.74,.25);kB.position.set(.75,.74,.25);kA.scale.setScalar(1);kB.scale.setScalar(1);s(bimo,0,-.25,{ex:'curiga',gx:t>T('sama yang paling')?.8:-.8,gy:.5,dir:t>T('sama yang paling')?.4:-.4,y:.12,res:1.6},t);kam([0,1.2,.2],2.3,0,.12,.1)},{ov:di(['yang paling lama','PALING LAMA','#4e8fd1','#fff',84],['sama yang paling','PALING BARU','#ff6b57','#fff',84])}),
 sc('perahu yang lama',(t,lt)=>{rumah(besarR,kA);besarR.position.set(0,.75,.45);besarR.scale.setScalar(1.6);kA.position.set(-1.0,.74,.0);kA.scale.setScalar(.9);kam([0,1.0,.45],lerp(1.4,1.15,ez(lt/3)),0,.12,.1)},{ov:di(['lama rapi','PERAHU LAMA: RAPI','#57c46a','#fff',84],['ujungnya lancip','UJUNGNYA LANCIP','#57c46a','#fff',84])}),
 sc('perahu yang baru',(t,lt)=>{rumah(besarM,besarM2,kB);besarM.position.set(-.28,.75,.45);besarM.scale.setScalar(1.35);besarM.rotation.z=-.05;besarM2.position.set(.62,.75,.25);besarM2.scale.setScalar(1.25);besarM2.rotation.set(0,Math.PI*.12,.09);kB.position.set(-1.2,.74,-.02);kB.scale.setScalar(.9);kam([.1,1.0,.4],lerp(1.6,1.35,ez(lt/3)),0,.12,.1)},{ov:di(['baru miring','PERAHU BARU: MIRING','#ff6b57','#fff',84],['jarinya gede-gede','JARINYA GEDE-GEDE?','#ffcf3f','#23150f',84])}),
 sc('malam itu bimo',(t,lt)=>{ngumpet([[bimo,0,{ex:'curiga',gx:.4*Math.sin(t*2)}]],t);kam([0,1.3,1.6],1.9,0,.03,.1)}),
 sc('kali ini kopinya',(t,lt)=>{ngumpet([[bimo,0,{ex:'kaget',y:.16,hL:[-150,500],hR:[150,500],pL:{k:'kopi',s:.8},pR:{k:'kopi',s:.8},front:'LR',gx:.15*Math.sin(t*30)}]],t);kam([0,1.4,1.6],1.9,0,.03,.1)},{ov:di(['tiga gelas','KOPI 3 GELAS','#ffcf3f','#23150f',100])}),
 sc('jam dua ada',maling((t,lt)=>({x:lerp(-2.6,-.55,cl(lt/3)),y:jj(t),ex:'curiga',walk:t*6,dir:.5,gx:.6,hL:[-120,470],hR:[150,470],front:'LR',sil:.93}),{st:'ada',cx:-.4,hv:3.2,hv2:2.9}),{ov:di(['jam dua ada','02.00'],['jalan jinjit ke','SIAPA ITU?','#ff6b57','#fff',90])}),
 sc('nengok kiri nengok',maling((t,lt)=>({x:-.5,ex:'curiga',dir:t<T('nengok kanan')?-.8:.8,gx:t<T('nengok kanan')?-1:1,sil:.93}),{st:'ada',cx:-.2,hv:2.4,hv2:2.2})),
 sc('nasinya dibuka',maling((t,lt)=>({x:0,ex:'senang',nod:.10*Math.sin(t*16),hL:[-60,540],hR:[95,500+20*Math.sin(t*16)],pR:{k:'nasibuka',s:.8},front:'LR',sil:.88}),{hv:2.3,hv2:2.0}),{ov:L.bunyi('NYAM','#8dff9f',{n:5,d:.45,sz:84,t0:.9})}),
 sc('terus bungkusnya dilipat',maling((t,lt)=>({x:0,ex:'curiga',gy:.6,hL:[-60+10*Math.sin(t*12),540],hR:[70-10*Math.sin(t*12),540],pR:{k:t>T('dilipat lagi miring')+.6?'perahu':'bungkuskosong',s:.9,miring:1},front:'LR',sil:.88}),{hv:1.9,hv2:1.6}),{ov:di(['gagal','GAGAL','#ff6b57','#fff',100],['dilipat lagi miring','DILIPAT LAGI...'],['miring bimo','MIRING','#ff6b57','#fff',100])}),
 sc('bimo nyalain senter',(t,lt)=>{ngumpet([[bimo,0,{ex:'yakin',y:.14,hR:[130,480],pR:{k:'senter',s:1,on:1},front:'R'}]],t);kam([.1,1.38,1.6],1.9,0,.03,.1)}),
 sc('pak dul',(t,lt)=>{pos(Pm,'',dul);L_('pos').lampu.intensity=2;L.senter([.6,1.5,5],[0,1.2,1.5],12);s(dul,0,1.6,{em:.5,ex:'kaget',sweat:1,hL:[-150,430],hR:[150,470],pR:{k:'perahu',s:.8,miring:1},front:'LR',res:1.9},t);kam([0,1.3,1.6],lerp(2.2,1.7,ez(lt/.25)),0,.03,.1)},{ov:(t,lt)=>teriak('PAK DUL?!')(t,lt)}),
 ];return L.uji(S,t=>t<T('tapi nggak ada')?370:t<T('biarin kata mbah')?130:t<T('malam itu bimo')?430:121)}
