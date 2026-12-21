// e92 — Banjir masuk rumah: matikan MCB dulu (format A + kartu). Sumber: PLN (imbauan saat banjir, call center 123), PLN UID.
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const ani=add(PR.chibi(Bk.person({shirt:'#a29bfe',pants:'#6c5ce7',hair:'#1b1b1b',hairStyle:'long',skin:'#e0ac69'}),1.3));
 const air=add(box(8.8,1,6.2,new THREE.MeshStandardMaterial({color:'#5f8fae',transparent:true,opacity:.72,roughness:.15,metalness:.1,depthWrite:false})));
 const setAir=h=>{air.visible=h>0.005;air.scale.y=Math.max(h,0.001);air.position.set(0,h/2,0)};
 // kipas berdiri
 const kipas=add(new THREE.Group());{const base=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.28,0.05,24),M('#dfe6e9',.4));const tiang=box(0.05,1.0,0.05,M('#dfe6e9',.4));tiang.position.y=0.5;const mot=box(0.18,0.18,0.22,M('#dfe6e9',.4));mot.position.set(0,1.05,-0.05);
  const cage=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.015,8,32),M('#b2bec3',.4,{metalness:.6}));cage.position.set(0,1.05,0.1);const bl=new THREE.Group();for(let i=0;i<3;i++){const b=box(0.1,0.26,0.01,M('#74b9ff',.3));b.position.y=0.13;const p=new THREE.Group();p.add(b);p.rotation.z=i*2.09;bl.add(p)}bl.position.set(0,1.05,0.08);
  const kab=box(0.03,0.03,1.6,M('#2d3436'));kab.position.set(0.4,0.02,-0.6);kab.rotation.y=0.5;kipas.add(base,tiang,mot,cage,bl,kab);kipas.userData.bl=bl}
 // stop kontak + colokan
 const stop=add(new THREE.Group());{const p=box(0.24,0.16,0.04,M('#f5f6fa',.5));const h1=box(0.03,0.03,0.02,M('#2d3436'));h1.position.set(-0.04,0,0.025);const h2=h1.clone();h2.position.x=0.04;stop.add(p,h1,h2)}
 const colok=add(new THREE.Group());{const b=box(0.1,0.12,0.12,M('#2d3436',.5));const kb=box(0.03,0.03,0.6,M('#2d3436'));kb.position.z=0.36;colok.add(b,kb)}
 // panel MCB / kWh
 const mcb=add(new THREE.Group());{const b=box(0.6,0.8,0.14,M('#dfe6e9',.5));const scr=box(0.4,0.12,0.02,M('#0b3d2e',.3,{emissive:'#1abc9c',emissiveIntensity:.6}));scr.position.set(0,0.2,0.08);
  const sw=box(0.12,0.2,0.04,M('#2d3436',.4));sw.position.set(0,-0.12,0.08);const lev=box(0.06,0.12,0.06,M('#d63031',.4));lev.geometry.translate(0,0.05,0);lev.position.set(0,-0.12,0.12);mcb.add(b,scr,sw,lev);mcb.userData={lev,scr}}
 // TV + meja tinggi
 const tv=add(new THREE.Group());{const b=box(1.1,0.65,0.08,M('#2d3436',.4));b.position.y=0.4;const sc=box(1.0,0.56,0.01,M('#111',.2,{emissive:'#74b9ff',emissiveIntensity:.3}));sc.position.set(0,0.4,0.045);tv.add(b,sc)}
 const lemari=add(box(1.4,1.2,0.6,M('#a0522d',.6)));
 const lampu=add(new THREE.Mesh(new THREE.SphereGeometry(0.15,20,14),M('#fff',.2,{emissive:'#fff3c4',emissiveIntensity:1.5})));
 const zap=PR.drops(26,'#fff35c');
 const hp=add(new THREE.Group());{const b=box(0.3,0.56,0.03,M('#1e272e',.3));const sc=box(0.27,0.5,0.005,M('#111',.2,{emissive:'#2ecc71',emissiveIntensity:.5}));sc.position.z=0.018;hp.add(b,sc)}
 const xm=B.mark(false),ok=B.mark(true);const pod=PR.podium('#dfe6e9',3);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tBanjir=T('banjir masuk'),tCabut=T('mau cabut'),tStop=T('stop'),tAirL=T('air itu'),tPLN=T('menurut pln'),tMat=T('matikan mcb'),tPusat=T('itu pusat'),tBaru=T('baru setelah'),tNaik=T('naikkan'),tAlat=T('alat yang'),tJangan=T('jangan disentuh'),
  tKalau=T('kalau listrik'),tLapor=T('lapor ke'),tSetelah=T('setelah banjir'),tKering=T('pastikan'),tSiapa=T('siapa yang'),tAkhir=T('banjir masuk',I('kita cari'));
 const dark=on=>{B.night();PR.studio(on?'#34495e':'#1c2541','#0b1022');lampu.material.emissiveIntensity=on?1.5:0};
 const rumah=(h,on,...ex)=>{show(B.room,air,lampu,...ex);setAir(h);dark(on);lampu.position.set(0,3.3,0)};
 const kipasAt=()=>{kipas.position.set(-0.9,0,0.2);kipas.rotation.y=0.3};
 const scenes=[
  // 0: kaki basah — air sudah di mata kaki, kipas terendam
  {t0:0,noFlash:true,d3:(t)=>{rumah(lerp(0.08,0.16,cl(t/3)),true,ani,kipas);kipasAt();kipas.userData.bl.rotation.z=t*12;ani.position.set(0.5,0,0.6);ani.rotation.y=-0.4;Bk.pose(ani,{head:-0.3+0.1*Math.sin(t*2)});Bk.expr(ani,t>1.8?'kaget':'tidur');
    const k=ez(cl(t/2.6));look([lerp(1.5,1.0,k),lerp(1.4,1.9,k),lerp(3.2,3.8,k)],[0.2,lerp(0.85,1.1,k),0.5],lerp(1.55,1.7,k))},
   ov:t=>{txt('02.00 PAGI',W/2,480,64,'#fff',{a:fin(t,0.1)});if(t>tBanjir-.2)P('BANJIR MASUK RUMAH!',590,48,C.RED,'#fff',fin(t,tBanjir-.2))}},
  // 1: mau cabut kipas — STOP, percikan
  {t0:tCabut,d3:(t)=>{rumah(0.18,true,ani,kipas,zap,stop,colok);kipasAt();kipas.userData.bl.rotation.z=t*12;stop.position.set(-1.6,0.35,-3.15);colok.position.set(-1.6,0.35,-3.05);
    const k=ez(cl((t-tCabut)/0.8));ani.position.set(lerp(0.5,-0.4,k),0,lerp(0.6,0.5,k));ani.rotation.y=lerp(-0.4,-1.2,k);Bk.pose(ani,{aR:-1.2*k,aL:t>tStop?-0.4:0,lean:0.15*k});Bk.expr(ani,t>tStop?'takut':'bingung');
    zap.run(t,tStop-0.05,new THREE.Vector3(-0.7,0.2,0.3),{sp:2.5,dur:0.6,up:0.8,spread:1.2,grav:1});look([-1.0,1.6,3.4],[-0.4,0.9,0.3],1.7)},
   ov:t=>{if(t>tStop-.1){const s=lerp(1.5,1,ez(cl((t-tStop+.1)/0.2)));X.save();X.translate(W/2,1030);X.scale(s,s);txt('STOP!',0,0,150,C.RED,{a:fin(t,tStop-.1)});X.restore()}if(t>tAirL-.2)P('AIR MENGHANTARKAN LISTRIK',700,36,C.DARK,'#fff',fin(t,tAirL-.2))}},
  // 2: PLN — matikan MCB
  {t0:tPLN,d3:(t)=>{const off=t>tMat+0.3;rumah(0.18,!off,ani,mcb);mcb.position.set(2.0,1.6,-3.1);mcb.userData.lev.rotation.x=off?Math.PI*0.75:0;mcb.userData.scr.material.emissiveIntensity=off?0:0.6;
    ani.position.set(2.75,0,-2.55);ani.rotation.y=Math.PI*1.25;Bk.pose(ani,{aR:t>tMat?-2.4:-0.3,aRz:0.1});Bk.expr(ani,'normal');look([1.1,1.8,-0.4],[2.2,1.4,-3.0],1.45)},
   ov:t=>{P('MENURUT PLN, LANGKAH PERTAMA:',480,32,C.DARK,'#fff',fin(t,tPLN));if(t>tMat-.2)txt('MATIKAN MCB',W/2,580,92,C.YEL,{a:fin(t,tMat-.2)});if(t>tPusat-.2)P('PUSAT LISTRIK SELURUH RUMAH',690,34,C.BLU,'#06121f',fin(t,tPusat-.2))}},
  // 3: cabut colokan, naikkan elektronik
  {t0:tBaru,d3:(t)=>{rumah(0.18,false,ani,stop,colok,tv,lemari);B.night();stop.position.set(-1.0,0.9,-3.15);const k=ez(cl((t-T('cabut colokan'))/0.4));colok.position.set(-1.0,0.9,-3.05+k*0.35);
    lemari.position.set(0.8,0.6,-2.8);const kt=ez(cl((t-tNaik)/0.9));tv.position.set(lerp(-0.2,0.8,kt),lerp(0.05,1.22,kt),lerp(-2.4,-2.8,kt));ani.position.set(-1.5,0,-2.3);ani.rotation.y=Math.PI*0.8;Bk.pose(ani,{aL:-1.4,aR:-1.4-kt*0.8});Bk.expr(ani,'normal');
    look([0.9,1.8,0.8],[0.0,0.9,-2.8],1.5)},
   ov:t=>{if(t>T('cabut colokan')-.2)P('2. CABUT COLOKAN',480,40,C.DARK,'#fff',fin(t,T('cabut colokan')-.2));if(t>tNaik-.2)P('3. NAIKKAN ELEKTRONIK',560,40,C.DARK,'#fff',fin(t,tNaik-.2))}},
  // 4: alat terendam jangan disentuh
  {t0:tAlat,d3:(t)=>{PR.studio('#2d3436','#000000');show(air,kipas,xm);setAir(0.35);air.scale.x=0.4;air.scale.z=0.4;kipas.position.set(0,0,0);kipas.rotation.y=0;kipas.userData.bl.rotation.z=0;sv(xm,ez(cl((t-tJangan)/0.25)),0.55);xm.position.set(0.5,1.3,0.4);look([0.4,1.0,2.2],[0,0.7,0],1.3)},
   ov:t=>{P('ALAT YANG TERENDAM?',480,44,C.DARK,'#fff',fin(t,tAlat));if(t>tJangan-.2)txt('JANGAN DISENTUH',W/2,580,80,C.RED,{a:fin(t,tJangan-.2)})}},
  // 5: lapor PLN 123
  {t0:tKalau,d3:(t)=>{PR.studio('#55efc4','#00a383');show(pod,hp);air.scale.x=air.scale.z=1;hp.position.set(0,1.2,0);hp.rotation.set(0,0.25*Math.sin(t*1.4),0);look([0,1.25,1.6],[0,1.2,0],1.4)},
   ov:t=>{P('LISTRIK SEKITAR BELUM PADAM?',480,36,C.DARK,'#fff',fin(t,tKalau));if(t>tLapor-.2){txt('PLN',W/2,840,60,'#fff',{a:fin(t,tLapor-.2)});txt('123',W/2,940,120,C.YEL,{a:fin(t,tLapor+.4)})}}},
  // 6: setelah surut — tunggu kering
  {t0:tSetelah,d3:(t)=>{rumah(0,true,ani,kipas,mcb);B.day();PR.studio('#74b9ff','#2d5f8a');lampu.material.emissiveIntensity=0;kipasAt();kipas.userData.bl.rotation.z=0;mcb.position.set(2.0,1.6,-3.1);mcb.userData.lev.rotation.x=Math.PI*0.75;mcb.userData.scr.material.emissiveIntensity=0;
    ani.position.set(0.6,0,0.2);ani.rotation.y=-0.6;Bk.pose(ani,{aR:-1.6,aRz:0.2});Bk.expr(ani,t>tKering?'normal':'bingung');look([1.4,1.8,3.4],[0.3,1.0,-0.5],1.6)},
   ov:t=>{P('BANJIR SURUT?',480,44,C.DARK,'#fff',fin(t,tSetelah));if(t>T('jangan langsung')-.2)P('JANGAN LANGSUNG DINYALAKAN',560,36,C.RED,'#fff',fin(t,T('jangan langsung')-.2));if(t>tKering-.2)P('PASTIKAN SEMUA KERING DULU',640,36,C.GRN,'#06210f',fin(t,tKering-.2))}},
  // 7: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{rumah(0.18,false,ani,mcb,ok);mcb.position.set(2.0,1.6,-3.1);mcb.userData.lev.rotation.x=Math.PI*0.75;mcb.userData.scr.material.emissiveIntensity=0;ani.position.set(1.0,0,-2.2);ani.rotation.y=0.3;Bk.pose(ani,{aR:-2.6*Math.max(0,Math.sin(t*3)),aRz:0.3});Bk.expr(ani,'senang');
    ok.position.set(2.6,2.4,-2.9);sv(ok,ez(cl((t-tSiapa-0.3)/0.3)),0.4);look([1.0,1.8,0.6],[1.6,1.3,-2.7],1.45)},
   ov:t=>{if(t<tAkhir-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tAkhir-0.2,card:['BANJIR MASUK: MATIKAN MCB DULU','CABUT COLOKAN, NAIKKAN ELEKTRONIK','DARURAT? PLN 123'],clips:[]};
}
