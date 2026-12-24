import {lib} from '/long/l06-meteran-mbah/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {sc,lab,kam,tr,Y,HJ,PD,TM,TG,TS,TP,s,darmi,dul,rt,rt2,yati,karyo,sumi,sia,mal,lok,uji,EXP,hujan,lama,pj,tit,papanHitung}=L;const gg=lok('gang');const muda=L.P.muda();
 const rj=(k)=>(t,lt)=>hujan(t,k);
 const lima=(t,f)=>[[yati,-1.75],[rt,-.85],[karyo,0],[darmi,.85],[dul,1.75]].forEach(([c,x],i)=>s(c,x,2.5+(i%2)*.15,{em:.42,res:1.2,...f(i,c)},t));
 const duduk=(p,t)=>s(sumi,1.85,.32,{y:.30,duduk:1,dir:-.4,gx:-.5,hL:[-60,640],hR:[60,640],front:'LR',em:.46,res:1.6,...p},t);
 // lampu teras semua rumah
 const lt_=new THREE.Group();K.add(lt_);[-7.2+1.3,-3+1.3,1.2+1.3-.2,5.4+1.2].forEach(x=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshBasicMaterial({color:'#fff3c0'}));b.position.set(x,2.28,-.7);const h=new THREE.Mesh(new THREE.SphereGeometry(.30,16,12),new THREE.MeshBasicMaterial({color:'#ffd670',transparent:true,opacity:.26,depthWrite:false}));h.position.copy(b.position);lt_.add(b,h)});[-5.0,-1.0,3.2].forEach(x=>{const p=new THREE.PointLight('#ffcf80',7,8,1.3);p.position.set(x,2.1,.2);lt_.add(p)});
 const S=[
 sc(0,(t,lt)=>{PD(yati,rt,karyo,darmi,dul);lima(t,()=>({ex:'tunduk'}));kam([0,1.35,2.4],lerp(3.6,4.4,ez(lt/3)),0,.05,.1)},{ov:rj(1)}),
 sc('yang nangis paling',(t,lt)=>{PD(dul);s(dul,0,2.5,{ex:'haru',talk:1,tilt:.08*Math.sin(t*14),hL:[-125,400],hR:[125,400],front:'LR',em:.45,res:1.9},t);kam([0,1.3,2.5],1.8,0,.02,.08)},{ov:(t,lt)=>{hujan(t,.8);if(lt>.2&&lt<2.4)L.teriak('HUAAA!',200,120,'#8fd4ff')(t,lt-.2)}}),
 sc('pak karyo nyambungin',(t,lt)=>{const n=t>T('dan teras itu')-.05;if(n)HJ(karyo);else PD(karyo);if(n)tr.nyala(.85,.8);tr.setel('');s(karyo,.0,.95,{y:Y,ex:n?'senyum':'yakin',gy:n?-.8:.6,nod:n?-.1:.1,hL:[-64,620],hR:[64,620],pR:{k:'aki',s:1.1},front:'LR',em:.45,res:1.7},t);kam([.1,1.45,.7],2.7,0,.02,.1)},{ov:(t,lt)=>{hujan(t,.4)}}),
 sc('terus soal token',(t,lt)=>{HJ(rt2,sumi);tr.nyala(.85,.8);duduk({ex:'normal'},t);s(rt2,.35,1.25,{y:Y,ex:'curiga',talk:1,dir:.5,gx:.6,hR:[95+16*Math.sin(t*9),420],front:'R',res:1.5},t);kam([1.1,1.3,.8],2.7,0,.04,.1)},{ov:rj(.35)}),
 sc('ya tahu',(t,lt)=>{HJ(sumi);tr.nyala(.85,.8);duduk({ex:'senyum',talk:1,res:2},t);kam([1.85,1.42,.32],1.6,0,.02,.06)},{ov:rj(.3)}),
 sc('tiap malam ada',(t,lt)=>{TM();kam([.15,1.42,-.84],1.2,0,.02,0)},{ov:(t,lt)=>{const a=T('tat tit');if(t>a-.05&&t<a+1.7)tit()(t,t-a+.05)}}),
 sc('masa nggak dengar',(t,lt)=>{HJ(sumi);tr.nyala(.85,.8);duduk({ex:'senang',res:2},t);kam([1.85,1.42,.32],1.6,0,.02,.06)},{ov:rj(.3)}),
 sc('uangnya kan sudah',(t,lt)=>{HJ(sumi);tr.nyala(.85,.8);duduk({ex:'senyum',talk:1,hR:[90,520],pR:{k:'uang',s:1.1},res:1.9},t);kam([1.85,1.4,.32],1.9,0,.02,.08)},{ov:(t,lt)=>{hujan(t,.3);if(t>T('dua puluh ribu')-.05)lab('KAS RT: +20.000','#57c46a','#fff')(t,t-T('dua puluh ribu')+.05)}}),
 sc('pak rt langsung',(t,lt)=>{HJ(rt2);tr.nyala(.85,.8);const k=ez(cl((lt-.2)/.35));s(rt2,.35,1.6,{y:lerp(0,-.55,k),ex:'kaget',hL:[-125,480],hR:[125,480],front:'LR',res:1.8},t);kam([.35,lerp(1.25,.85,k),1.5],2.3,0,.04,.08)},{ov:rj(.4)}),
 sc('sejak malam itu',(t,lt)=>{mal(gg,lt_,yati,darmi);EXP(1.3);s(yati,-2.2,-.3,{ex:'senyum',res:1.1},t);s(darmi,1.6,-.3,{ex:'senyum',res:1.1},t);kam([-.6,1.5,-.6],lerp(4.6,6.6,ez(lt/3)),0,.07,.1)}),
 sc('satu lampu lima',(t,lt)=>{mal(gg,lt_);EXP(1.3);kam([-.6,1.6,-.6],4.4,0,.05,.1)},{ov:papanHitung([['1 LAMPU 5 WATT','satu lampu lima',300,84,'#ffcf3f'],['SEMALAM < Rp100','semalam nggak sampai',470,104,'#57c46a','#fff']])}),
 sc('dan nggak ada lagi',(t,lt)=>{TM(karyo);s(karyo,lerp(5.6,3.0,cl(lt/3)),2.9,{ex:'senyum',walk:t*7,dir:-.5,gx:-.5,em:.46,res:1.4},t);kam([3.6,1.15,2.2],4.0,0,.10,.1)}),
 sc('meterannya masih',(t,lt)=>{TM();kam([.15,1.42,-.84],lerp(1.4,1.0,ez(lt/2.4)),0,.02,0)}),
 sc('kata pak dul',(t,lt)=>{TM(dul);s(dul,-.2,2.4,{ex:'yakin',talk:1,dir:.3,hL:[-110,480],front:'L',res:1.8},t);kam([-.1,1.3,2.4],2.0,0,.02,.1)},{ov:(t,lt)=>{if(t>T('seratus tujuh puluh')-.05)lab('MBAH HARUS SAMPAI 178 TAHUN','#ffcf3f','#23150f',66)(t,t-T('seratus tujuh puluh')+.05)}}),
 sc('boleh kata mbah',(t,lt)=>{TM(sumi,dul);duduk({ex:t>T('asal kamu')?'curiga':'senang',talk:1},t);s(dul,.45,1.2,{y:Y,ex:t>T('asal kamu')?'takut':'senyum',dir:.5,gx:.6,res:1.4},t);kam([1.15,1.3,.7],2.8,0,.04,.1)}),
 sc('malam berikutnya',(t,lt)=>{TM(muda);s(muda,lerp(5.4,2.2,ez(cl(lt/2.6))),2.8,{ex:'sedih',walk:lt<2.6?t*8:0,dir:-.5,gx:-.6,gy:lt<2.6?.4:-.5,res:1.4},t);kam([2.6,1.3,1.9],lerp(4.4,3.6,ez(lt/3)),0,.08,.1)}),
 sc('permisi mbah',(t,lt)=>{TM(muda);s(muda,.2,2.4,{ex:t>T('untung')-.1?'senyum':'sedih',talk:1,dir:-.2,gy:t>T('untung')-.1?-.7:0,hR:[90,560],front:'R',res:1.8},t);kam([.2,1.32,2.4],2.1,0,.02,.1)}),
 sc('mbah sumi buka',(t,lt)=>{TM(sumi,muda);s(sumi,-1.1,.55,{y:Y,ex:'senyum',dir:.4,gx:.6,hR:[150,560],front:'R',res:1.4},t);s(muda,.75,1.3,{y:Y,ex:'haru',dir:-.4,gx:-.6,res:1.4},t);kam([-.15,1.35,.8],3.1,0,.04,.1)}),
 sc('masuk dulu',(t,lt)=>{TM(sumi);s(sumi,-.75,.95,{y:Y,ex:'senyum',talk:t<T('hangat')?1:0,dir:.2,hR:[90,540],pR:{k:'kopi',s:1.1},front:'R',res:2},t);kam([-.7,1.42,.9],1.7,0,.02,.07)}),
 sc('tehnya masih',(t,lt)=>{TM(sumi,muda);s(sumi,-1.05,.45,{y:Y,ex:'senyum',res:1.1},t);s(muda,-.25,.6,{y:Y,ex:'senyum',res:1.1},t);kam([.2,1.7,.6],lerp(3.4,6.6,ez(cl(lt/2.6))),.03,.07,.12)}),
 ];return uji(S)}
