// e87 — Cerita kejadian: dentuman Krakatau 1883 terdengar di Pulau Rodrigues (format E, tanpa kartu)
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 // Pulau Rodrigues: laut + pulau + pos polisi
 const pulau=add(new THREE.Group());{const sea=box(80,0.2,80,M('#1e88c7',.25));sea.position.y=-0.1;const isl=new THREE.Mesh(new THREE.CylinderGeometry(4.5,5.2,0.6,9),M('#e8d39a',.9));isl.position.y=0.1;const rum=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.8,0.3,9),M('#6ab04c',.9));rum.position.y=0.45;
  const pos=box(1.6,1.3,1.3,M('#f5f6fa',.7));pos.position.set(-1.2,1.25,-1.3);const atap=box(1.9,0.2,1.6,M('#b33939',.7));atap.position.set(-1.2,2.0,-1.3);const bendera=box(0.04,1.6,0.04,M('#555'));bendera.position.set(0.3,1.4,-1.8);
  pulau.add(sea,isl,rum,pos,atap,bendera);for(const [x,z] of [[2,0.5],[1.6,-2],[-2.6,1.2]]){const p=Bk.palm(x,z,2.2);p.position.y=0.6;pulau.add(p)}}
 const pol=add(Bk.person({shirt:'#2f3640',pants:'#2f3640',hair:'#2c1b10',hairStyle:'short',skin:'#8d5524',hat:'cap'}));
 const buku=add(new THREE.Group());{const a=box(0.32,0.03,0.24,M('#f5f6fa',.8));const c=box(0.34,0.02,0.26,M('#6d4c41'));c.position.y=-0.02;buku.add(a,c)}
 const pena=add(box(0.02,0.02,0.18,M('#2d3436')));
 // Krakatau
 const gun=PR.volcano();gun.position.set(0,0,-60);const abu=B.burst(90,'#57606f',0.35),lava=B.burst(40,'#ff6b35',0.15);
 const bendera=add(new THREE.Group());{const tg=box(0.06,2.4,0.06,M('#636e72'));tg.position.y=1.2;const m=box(1.2,0.36,0.03,M('#e74c3c',.6));m.position.set(0.62,2.2,0);const p=box(1.2,0.36,0.03,M('#f5f6fa',.6));p.position.set(0.62,1.84,0);bendera.add(tg,m,p)}bendera.position.set(1.4,2.6,-60);
 // peta: laut biru + daratan
 const peta=add(new THREE.Group());{const s=box(30,0.1,14,M('#1565c0',.4));peta.add(s);const sum=box(3.2,0.15,1.1,M('#6ab04c',.8));sum.position.set(10.2,0.05,-2.2);sum.rotation.y=-0.6;const jaw=box(4.2,0.15,0.8,M('#6ab04c',.8));jaw.position.set(12.6,0.05,0.6);jaw.rotation.y=-0.08;
  const aus=box(6,0.15,4.5,M('#d4a373',.8));aus.position.set(12,0.05,5.5);const afr=box(3,0.15,6,M('#d4a373',.8));afr.position.set(-13.8,0.05,-1);const mau=box(0.25,0.15,0.25,M('#6ab04c'));mau.position.set(-9.2,0.05,2.5);const rod=box(0.6,0.3,0.6,M('#ffd23f'));rod.position.set(-7.6,0.05,2.3);
  peta.add(sum,jaw,aus,afr,mau,rod)}peta.position.set(0,0,-120);
 const garis=[];for(let i=0;i<24;i++){const d=add(box(0.4,0.08,0.12,new THREE.MeshBasicMaterial({color:'#ffd23f'})));garis.push(d)}
 const A=new THREE.Vector3(11.2,0.2,-120.6),Bp=new THREE.Vector3(-7.6,0.2,-117.7);
 const titikK=add(new THREE.Mesh(new THREE.SphereGeometry(0.6,16,12),new THREE.MeshBasicMaterial({color:'#ff4d4d'})));titikK.position.copy(A);
 // barometer
 const baro=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.9,0.9,0.12,40),M('#f5f6fa',.4));f.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(0.9,0.08,10,40),M('#b8860b',.3,{metalness:.7}));
  baro.add(f,r);for(let i=0;i<11;i++){const a=-2.2+i*0.44;const tk=box(0.03,0.14,0.02,M('#2d3436'));tk.position.set(Math.sin(a)*0.72,Math.cos(a)*0.72,0.07);tk.rotation.z=-a;baro.add(tk)}
  const nd=box(0.04,0.7,0.02,M('#d63031'));nd.geometry.translate(0,0.33,0);nd.position.z=0.09;baro.add(nd);baro.userData.nd=nd}baro.position.set(0,1.6,-90);
 // bumi + gelombang
 const bumi=add(new THREE.Group());{const e=new THREE.Mesh(new THREE.SphereGeometry(1.6,40,28),M('#1e88c7',.5));const d1=new THREE.Mesh(new THREE.SphereGeometry(1.61,16,12,0.2,1.2,0.9,0.8),M('#6ab04c',.8));const d2=new THREE.Mesh(new THREE.SphereGeometry(1.61,16,12,2.2,1.0,0.6,1.0),M('#6ab04c',.8));bumi.add(e,d1,d2)}bumi.position.set(0,1.6,-100);
 const cincin=add(new THREE.Mesh(new THREE.TorusGeometry(1,0.08,8,64),new THREE.MeshBasicMaterial({color:'#ffd23f'})));
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tDi=T('di pulau'),tKep=T('kepala polisi'),tDen=T('dentuman'),tArah=T('dari arah'),tUlang=T('berulang sampai'),tPadahal=T('padahal di'),tSumber=T('sumbernya'),tHampir=T('hampir lima'),tKayak=T('itu kayak'),tGuin=T('guinness'),
  tBaro=T('barometer'),tGel=T('dan gelombang'),tSiapa=T('siapa yang'),tSuara=T('suara terkeras');
 const boom=(t,t0,per=1.6)=>{const u=t-t0;if(u<0)return 0;const ph=u%per;return ph<0.35?1-ph/0.35:0};
 const laut=(...ex)=>{B.day();S.background=null;show(B.skySun,B.cloudsG,pulau,...ex)};
 const tulis=(t)=>{pol.position.set(0.2,0.6,0.6);pol.rotation.set(0,0.3,0);Bk.pose(pol,{aL:-1.0,aR:-1.1+0.08*Math.sin(t*9)});buku.position.set(0.12,1.42,1.05);buku.rotation.set(0.5,0.3,0);pena.position.set(0.0,1.5,1.12);pena.rotation.set(0.2,0.5+0.1*Math.sin(t*9),0)};
 const scenes=[
  // 0: tanggal + Pulau Rodrigues
  {t0:0,noFlash:true,d3:(t)=>{laut(pol,buku,pena);tulis(t);Bk.expr(pol,'normal');const k=ez(cl(t/3));look([lerp(9,5.5,k),lerp(6,3.2,k),lerp(12,8,k)],[0,1,0],1.25)},
   ov:t=>{txt('27 AGUSTUS 1883',W/2,470,84,C.YEL,{a:fin(t,0.05)});P('PULAU RODRIGUES, DEKAT MAURITIUS',570,32,C.DARK,'#fff',fin(t,tDi))}},
  // kepala polisi menulis, dentuman
  {t0:tKep,d3:(t)=>{laut(pol,buku,pena);tulis(t);const b=boom(t,tDen-0.1);Bk.expr(pol,b>0.2?'kaget':'normal');Bk.pose(pol,{aL:-1.0,aR:-1.1,head:t>tArah?0.6:0});look([1.5,2.0,3.6],[0.1,1.25,0.6],2.4);B.shake(b,t)},
   ov:t=>{P('KEPALA POLISI MENULIS DI BUKU JAGA',520,30,C.DARK,'#fff',fin(t,tKep));if(t>tDen-.2)P('"DENTUMAN SEPERTI MERIAM BERAT"',610,34,C.YEL,'#111',fin(t,tDen-.2));if(t>tArah-.2)P('DARI ARAH TIMUR, SAMPAI JAM 3 SORE',700,30,C.RED,'#fff',fin(t,tArah-.2))}},
  // ke timur cuma laut
  {t0:tPadahal,d3:(t)=>{laut(pol);pol.position.set(2.5,0.6,1.5);pol.rotation.set(0,Math.PI/2,0);Bk.pose(pol,{aR:-1.6});Bk.expr(pol,'bingung');look([-2.5,2.8,4.5],[8,1.0,0],1.0)},
   ov:t=>P('DI TIMUR: CUMA LAUT',540,42,C.BLU,'#06121f',fin(t,tPadahal+.2))},
  // Krakatau meletus
  {t0:tSumber,d3:(t)=>{B.day();S.background=new THREE.Color('#57606f');show(B.skyRain,gun,abu,lava);abu.run(t,tSumber,new THREE.Vector3(0,2.8,-60),{sp:5,dur:2.4,up:2.2,spread:6.2,grav:0.2});lava.run(t,tSumber+0.4,new THREE.Vector3(0,2.8,-60),{sp:4,dur:1.4,up:1.6,spread:6.2,grav:2});
    look([0,3.2,-46],[0,3,-60],1.2);B.shake(boom(t,tSumber,1.2),t)},
   ov:t=>{P('SUMBERNYA: KRAKATAU',520,42,C.RED,'#fff',fin(t,tSumber+.3));P('SELAT SUNDA',610,36,C.DARK,'#fff',fin(t,tSumber+1.4))}},
  // peta: jarak
  {t0:tHampir,d3:(t)=>{S.background=new THREE.Color('#0d1b2a');show(peta,titikK,...garis);const k=ez(cl((t-tHampir)/1.6));garis.forEach((g,i)=>{const u=(i+0.5)/garis.length;g.visible=u<=k;g.position.copy(A).lerp(Bp,u);g.lookAt(Bp);g.rotateY(Math.PI/2)});
    look([1.8,16,-111],[1.8,0,-119.5],3.3)},
   ov:t=>{pill('RODRIGUES',W/2-250,1000,26,C.YEL,'#111',fin(t,tHampir));pill('KRAKATAU',W/2+260,880,26,C.RED,'#fff',fin(t,tHampir));P('± 4.800 KM',540,60,C.YEL,'#111',fin(t,tHampir+.6));if(t>tKayak-.2)P('KAYAK DARI SURABAYA KEDENGERAN SAMPAI SEOUL',640,28,C.DARK,'#fff',fin(t,tKayak-.2))}},
  // Guinness
  {t0:tGuin,d3:(t)=>{B.day();S.background=new THREE.Color('#57606f');show(B.skyRain,gun,abu);abu.run(t,tGuin-1,new THREE.Vector3(0,2.8,-60),{sp:4,dur:2.8,up:2.2,spread:6.2,grav:0.2});look([6,4,-48],[0,2.4,-60],1.3)},
   ov:t=>{P('GUINNESS WORLD RECORDS:',520,32,C.DARK,'#fff',fin(t,tGuin));P('LETUSAN YANG TERDENGAR PALING JAUH',610,32,C.YEL,'#111',fin(t,tGuin+.7))}},
  // barometer Batavia + gelombang keliling bumi
  {t0:tBaro,d3:(t)=>{S.background=new THREE.Color('#1e2a38');show(baro);const j=ez(cl((t-tBaro-0.7)/0.25));baro.userData.nd.rotation.z=lerp(0.6,-1.7,j)+(j>0.9?0.08*Math.sin(t*30)*Math.max(0,1-(t-tBaro-1)):0);look([0,1.6,-86.4],[0,1.6,-90],1.7)},
   ov:t=>P('BAROMETER DI BATAVIA MELONJAK',540,36,C.RED,'#fff',fin(t,tBaro+.3))},
  {t0:tGel,d3:(t)=>{S.background=new THREE.Color('#0d1b2a');show(bumi,cincin);bumi.rotation.y=t*0.3;const u=((t-tGel)*0.55)%1;const a=u*Math.PI;cincin.position.set(0,1.6+Math.cos(a)*1.62,-100);cincin.rotation.x=Math.PI/2;cincin.scale.setScalar(Math.max(0.02,Math.sin(a)*1.62));look([0,2.0,-93],[0,1.0,-100],1.8)},
   ov:t=>P('GELOMBANG TEKANAN KELILING BUMI BERKALI-KALI',540,28,C.YEL,'#111',fin(t,tGel+.2))},
  // slogan + bendera
  {t0:tSiapa,d3:(t)=>{B.day();S.background=null;show(B.skySun,B.cloudsG,gun,bendera);bendera.visible=t>tSuara-.3;look([6,4,-46],[0,2.6,-60],1.35)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('MERIAM ATAU GUNUNG?',W/2,550,50,'#fff',{a:fin(t,tSiapa+.8)});txt('KITA CARI INTINYA!',W/2,640,70,C.YEL,{a:fin(t,T('kita cari')-.1)});
    if(t>tSuara-.3)P('SUARA TERKERAS SEJARAH MODERN: DARI INDONESIA',740,26,C.RED,'#fff',fin(t,tSuara-.3))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,clips:[]};
}
