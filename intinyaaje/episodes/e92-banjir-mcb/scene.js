// e92 — Banjir masuk rumah: matikan MCB dulu (format A + kartu). Sumber: PLN (matikan MCB saat air masuk, call center 123); CDC & ESFI (jangan sentuh MCB dengan tangan basah / berdiri di air).
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const ani=add(PR.chibi(Bk.person({shirt:'#a29bfe',pants:'#6c5ce7',hair:'#1b1b1b',hairStyle:'long',skin:'#e0ac69'}),1.3));
 // rumah: ruang dipindah ke dekat kamera (default blk.js z=-20!), diberi perabot
 B.room.position.set(0,0,0);
 const isiRumah=new THREE.Group();B.room.add(isiRumah);
 {const jd=box(1.3,1.1,0.05,M('#7f5539',.6));jd.position.set(-2.9,2.5,-3.17);const kc=box(1.14,0.94,0.03,M('#16263f',.15,{metalness:.3}));kc.position.set(-2.9,2.5,-3.13);const p1=box(0.05,0.94,0.05,M('#7f5539',.6));p1.position.set(-2.9,2.5,-3.1);
  const les=box(9,0.12,0.04,M('#b08968',.7));les.position.set(0,0.06,-3.17);const lm=box(0.9,1.5,0.4,M('#a47148',.7));lm.position.set(1.0,0.75,-2.95);isiRumah.add(jd,kc,p1,les,lm);
  for(let i=0;i<3;i++){const d=box(0.8,0.38,0.03,M('#c08552',.6));d.position.set(1.0,0.3+i*0.45,-2.74);const h=box(0.16,0.04,0.04,M('#f1c40f',.3,{metalness:.6}));h.position.set(1.0,0.3+i*0.45,-2.71);isiRumah.add(d,h)}
  const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.1,0.22,16),M('#e76f51',.7));pot.position.set(1.0,1.61,-2.95);isiRumah.add(pot);for(let i=0;i<5;i++){const d=box(0.07,0.34,0.03,M('#2a9d8f',.7));d.position.set(1.0+Math.sin(i*1.3)*0.09,1.86,-2.95+Math.cos(i*1.3)*0.06);d.rotation.z=Math.sin(i*1.3)*0.5;isiRumah.add(d)}}
 // tangga ke lantai atas (tempat kering)
 const tangga=add(new THREE.Group());for(let i=0;i<4;i++){const st=box(1.7,0.3*(i+1),0.55,M(i%2?'#c9a27a':'#d4b08c',.8));st.position.set(0,0.15*(i+1),-0.55*i);tangga.add(st)}
 const NX=36,NZ=26;const ag=new THREE.PlaneGeometry(9,6.4,NX,NZ);ag.rotateX(-Math.PI/2);
 const air=add(new THREE.Mesh(ag,new THREE.MeshStandardMaterial({color:'#8c7a57',transparent:true,opacity:.86,roughness:.12,metalness:.25,flatShading:true})));
 const setAir=(h,t=0)=>{air.visible=h>0.005;air.position.set(0,h,0);const p=ag.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,0.022*Math.sin(x*3.1+t*2.6)+0.018*Math.sin(z*4.3-t*2.1)+0.012*Math.sin((x+z)*6+t*3.4))}p.needsUpdate=true;ag.computeVertexNormals()};
 // barang hanyut
 const sandal=[0,1].map(i=>{const g=new THREE.Group();const a=box(0.16,0.04,0.36,M('#3a86ff',.6));const b=box(0.15,0.03,0.05,M('#ffffff',.6));b.position.set(0,0.05,-0.04);g.add(a,b);return add(g)});
 const ember=add(new THREE.Group());{const e=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.15,0.3,20),M('#ff595e',.4));const r=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.018,8,24),M('#c1121f',.4));r.rotation.x=Math.PI/2;r.position.y=0.15;ember.add(e,r)}
 const hanyut=(h,t)=>{sandal.forEach((g,i)=>{g.position.set(1.0+i*0.45+0.1*Math.sin(t*0.8+i),h+0.02+0.02*Math.sin(t*2.4+i*2),1.35-i*0.3);g.rotation.set(0.08*Math.sin(t*2+i),0.6+i*0.9+0.25*Math.sin(t*0.7),0.1*Math.sin(t*2.3+i))});ember.position.set(-1.7+0.12*Math.sin(t*0.6),h+0.06+0.02*Math.sin(t*2.1),-0.7);ember.rotation.set(0.12*Math.sin(t*1.7),t*0.2,0.16*Math.sin(t*2))};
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
 const tBanjir=T('banjir masuk'),tCabut=T('dia langsung'),tStop=T('stop'),tAirL=T('air itu'),tPLN=T('menurut pln'),tMat=T('matikan mcb'),tSy=T('tapi ada'),tTg=T('tangan'),tKk=T('kaki',I('tangan')),tLt=T('lantai'),tKal=T('kalau meterannya'),tNekat=T('jangan nekat'),tMen=T('menjauh'),tTel=T('telepon pln'),t123=T('seratus dua'),
  tMati=T('listrik sudah mati'),tCol=T('cabut colokan'),tNaik=T('naikkan'),tAlat=T('alat yang'),tJangan=T('jangan disentuh'),tSet=T('setelah banjir'),tJL=T('jangan langsung'),tKering=T('pastikan'),tSiapa=T('siapa yang'),tAkhir=T('tempatnya');
 const pl=add(new THREE.PointLight('#ffd9a0',0,14,1.6));pl.position.set(0,3.3,-0.6);const senter=add(new THREE.PointLight('#cfe3ff',0,9,1.5));
 const malam=on=>{B.night();S.environmentIntensity=on?0.34:0.3;PR.studio('#22304f','#0b1022');lampu.material.emissiveIntensity=on?1.8:0;lampu.position.set(0,3.6,-1.2);pl.visible=true;pl.intensity=on?10:0;senter.visible=!on;senter.intensity=on?0:8;senter.position.set(0.3,2.2,0.8)};
 const rumah=(h,on,t,...ex)=>{show(B.room,air,lampu,...ex);setAir(h,t);malam(on)};
 const METER=[2.75,1.75,-3.08];const meter=(off)=>{mcb.position.set(...METER);mcb.scale.setScalar(1.15);mcb.userData.lev.rotation.x=off?Math.PI*0.75:0;mcb.userData.scr.material.emissiveIntensity=off?0:0.9};
 const kipasAt=(t,nyala)=>{kipas.position.set(-0.95,0,0.1);kipas.rotation.y=0.35;kipas.userData.bl.rotation.z=nyala?t*12:0};
 const cek=(s,x,y,a)=>pill('✓ '+s,x,y,38,C.GRN,'#06210f',a);
 const scenes=[
  // 0: bangun, kaki basah, barang hanyut
  {t0:0,noFlash:true,d3:(t)=>{const h=lerp(0.2,0.3,cl(t/4));rumah(h,true,t,ani,kipas,ember,...sandal);hanyut(h,t);kipasAt(t,true);ani.position.set(0.25,0,0.35);ani.rotation.y=0.12;Bk.pose(ani,{aL:t>1.8?-0.5:0,aR:t>1.8?-0.5:0,aLz:t>1.8?0.5:0,aRz:t>1.8?0.5:0});Bk.expr(ani,t>1.7?'kaget':'tidur');
    const k=ez(cl(t/2.4));look([lerp(0.9,0.5,k),lerp(1.7,2.0,k),lerp(3.3,3.9,k)],[0.1,lerp(1.35,1.45,k),0.1],lerp(1.75,1.95,k))},
   ov:t=>{txt('02.00 PAGI',W/2,470,60,'#fff',{a:fin(t,0.05)});if(t>tBanjir-.2)P('BANJIR MASUK RUMAH!',570,48,C.RED,'#fff',fin(t,tBanjir-.2))}},
  // 1: mau cabut kipas — STOP
  {t0:tCabut,d3:(t)=>{rumah(0.3,true,t,ani,kipas,zap,ember,...sandal);hanyut(0.3,t);kipasAt(t,true);const k=ez(cl((t-tCabut)/1.0));const mundur=ez(cl((t-tStop)/0.35));
    ani.position.set(lerp(lerp(0.9,-0.05,k),0.35,mundur),0,0.45);ani.rotation.y=lerp(-0.2,-0.95,k);Bk.pose(ani,{aR:-1.35*k*(1-mundur),aL:-1.35*k*(1-mundur),aLz:mundur*0.7,aRz:mundur*0.7,lean:0.12*k*(1-mundur)-0.1*mundur});Bk.expr(ani,t>tStop?'takut':'bingung');
    zap.run(t,tStop-0.05,new THREE.Vector3(-0.8,0.35,0.35),{sp:2.6,dur:0.9,up:0.9,spread:6,grav:1.2});look([0.7,2.0,3.9],[-0.15,1.4,0.2],1.85);B.shake(t>tStop&&t<tStop+0.4?1.2:0,t)},
   ov:t=>{if(t>tStop-.1){const s=lerp(1.6,1,ez(cl((t-tStop+.1)/0.2)));X.save();X.translate(W/2,520);X.scale(s,s);txt('STOP!',0,0,150,C.RED,{a:fin(t,tStop-.1)});X.restore()}if(t>tAirL-.2)P('AIR MENGHANTARKAN LISTRIK',650,38,C.DARK,'#fff',fin(t,tAirL-.2))}},
  // 2: MCB (close-up, lantai KERING, tanpa air)
  {t0:tPLN,d3:(t)=>{const off=t>tMat+0.45;rumah(0,!off,t,ani,mcb);meter(off);const k=ez(cl((t-tMat+0.3)/0.5));ani.position.set(1.75,0,-2.55);ani.rotation.y=1.75;Bk.pose(ani,{aR:0,aL:-1.75*k,aLz:-0.25*k,head:0.25});Bk.expr(ani,'normal');look([3.0,2.2,0.3],[2.25,1.95,-2.9],1.75)},
   ov:t=>{P('LANGKAH PERTAMA (PLN)',470,34,C.DARK,'#fff',fin(t,tPLN));if(t>tMat-.2)txt('MATIKAN MCB',W/2,565,92,C.YEL,{a:fin(t,tMat-.2)})}},
  // 3: syarat: tangan, kaki, lantai kering
  {t0:tSy,d3:(t)=>{rumah(0,true,t,ani,mcb);meter(false);ani.position.set(2.2,0,-1.9);ani.rotation.y=-0.25;const tg=t>tTg&&t<tKk+0.2;Bk.pose(ani,{aL:tg?-1.5:-0.2,aR:tg?-1.5:-0.2,lR:t>tKk&&t<tLt?-0.5:0});Bk.expr(ani,'normal');look([1.8,2.0,2.0],[2.2,1.6,-2.0],1.85)},
   ov:t=>{P('SYARATNYA: HARUS KERING',470,42,C.YEL,'#111',fin(t,tSy));if(t>tTg-.1)cek('TANGAN',W/2,560,fin(t,tTg-.1));if(t>tKk-.1)cek('KAKI',W/2,632,fin(t,tKk-.1));if(t>tLt-.1)cek('LANTAI DEPAN METERAN',W/2,704,fin(t,tLt-.1))}},
  // 4: meteran dikepung air — jangan nekat
  {t0:tKal,d3:(t)=>{const h=lerp(0.75,1.05,cl((t-tKal)/2.5));rumah(h,true,t,mcb,xm,ember);hanyut(h,t);ember.position.set(1.7,h+0.05,-1.7);meter(false);sv(xm,ez(cl((t-tNekat)/0.25)),1.0);xm.position.set(2.75,1.8,-2.7);look([1.5,2.2,1.6],[2.5,1.45,-3.0],1.25)},
   ov:t=>{P('METERAN DIKEPUNG AIR?',470,42,C.DARK,'#fff',fin(t,tKal));if(t>tNekat-.15)txt('JANGAN NEKAT',W/2,570,88,C.RED,{a:fin(t,tNekat-.15)})}},
  // 5: menjauh ke tangga, telepon PLN 123
  {t0:tMen,d3:(t)=>{rumah(0.55,true,t,tangga,ani,hp,ember);hanyut(0.55,t);tangga.position.set(-2.6,0,0.2);const k=ez(cl((t-tMen)/0.8));ani.position.set(-2.6,lerp(0.9,1.2,k),lerp(-0.75,-1.35,k));ani.rotation.y=0.35;const c=t>tTel-0.3;Bk.pose(ani,{aL:c?-2.35:0,aLz:c?0.15:0});Bk.expr(ani,c?'normal':'takut');
    hp.visible=c;hp.scale.setScalar(0.62);hp.position.set(-2.12,2.35,-1.15);hp.rotation.set(0,1.1,0.1);look([-1.5,3.0,3.3],[-2.45,2.55,-1.0],1.6)},
   ov:t=>{P('NAIK KE TEMPAT KERING',470,40,C.DARK,'#fff',fin(t,tMen));if(t>tTel-.2)txt('PLN 123',W/2,575,110,C.YEL,{a:fin(t,tTel-.1)})}},
  // 6: listrik mati → cabut colokan, naikkan elektronik (lantai kering)
  {t0:tMati,d3:(t)=>{rumah(0,false,t,ani,stop,colok,tv);stop.position.set(0.33,1.15,-3.15);stop.scale.setScalar(1.7);colok.scale.setScalar(1.5);const k=ez(cl((t-tCol-0.1)/0.4));colok.position.set(0.33,1.15,-3.0+k*0.5);
    const kt=ez(cl((t-tNaik)/0.9));tv.position.set(lerp(0.15,1.0,kt),lerp(0.02,1.52,kt)+0.25*Math.sin(Math.PI*kt),lerp(-1.9,-2.8,kt));ani.position.set(lerp(-0.45,0.1,kt),0,-1.75);ani.rotation.y=lerp(2.3,2.2,kt);Bk.pose(ani,{aL:-1.2-kt*0.7,aR:-1.2-kt*0.7});Bk.expr(ani,'normal');look([0.9,2.2,2.3],[0.35,1.6,-2.6],1.45)},
   ov:t=>{P('LISTRIK SUDAH MATI?',470,40,C.DARK,'#fff',fin(t,tMati));if(t>tCol-.2)P('CABUT COLOKAN',550,42,C.BLU,'#06121f',fin(t,tCol-.2));if(t>tNaik-.2)P('NAIKKAN ELEKTRONIK',632,42,C.BLU,'#06121f',fin(t,tNaik-.2))}},
  // 7: alat terendam
  {t0:tAlat,d3:(t)=>{rumah(0.55,false,t,kipas,xm,ember,...sandal);hanyut(0.55,t);kipas.position.set(0,0,0.2);kipas.rotation.y=0.1;kipas.userData.bl.rotation.z=0.4;kipas.rotation.z=0.06*Math.sin(t*1.5);sv(xm,ez(cl((t-tJangan)/0.25)),0.8);xm.position.set(0,1.1,0.6);look([0.4,1.7,3.2],[0,1.1,0],1.6)},
   ov:t=>{kipas.rotation.z=0;P('ALAT YANG TERENDAM?',470,44,C.DARK,'#fff',fin(t,tAlat));if(t>tJangan-.2)txt('JANGAN DISENTUH',W/2,570,80,C.RED,{a:fin(t,tJangan-.2)})}},
  // 8: surut, pagi, tunggu kering
  {t0:tSet,d3:(t)=>{show(B.room,ani,kipas,ember,lampu,...sandal);hanyut(0.03,0);ember.position.y=0.15;ember.rotation.set(0,0,0);B.day();S.environmentIntensity=0.75;pl.visible=false;senter.visible=false;PR.studio('#9bd4ff','#4f8fc0');lampu.material.emissiveIntensity=0;lampu.position.set(0,3.6,-1.2);kipasAt(0,false);ani.position.set(0.35,0,0.2);ani.rotation.y=-0.45;Bk.pose(ani,{aR:t<tJL+0.4?-1.2:-0.2,aL:-0.1});Bk.expr(ani,t>tKering?'senang':'bingung');look([0.5,2.1,3.9],[-0.2,1.6,0.1],1.95)},
   ov:t=>{P('BANJIR SURUT?',470,44,C.DARK,'#fff',fin(t,tSet));if(t>tJL-.2)P('JANGAN LANGSUNG DINYALAKAN',552,36,C.RED,'#fff',fin(t,tJL-.2));if(t>tKering-.2)P('PASTIKAN KERING DULU',630,40,C.GRN,'#06210f',fin(t,tKering-.2))}},
  // 9: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{rumah(0.55,true,t,tangga,ani,ember);hanyut(0.55,t);tangga.position.set(-2.6,0,0.2);ani.position.set(-2.6,1.2,-1.35);ani.rotation.y=0.3;Bk.pose(ani,{aL:t>tAkhir?-2.6-0.25*Math.sin(t*7):-0.3,aLz:0.25});Bk.expr(ani,t>tAkhir?'senang':'bingung');look([-1.5,3.0,3.3],[-2.45,2.6,-1.0],1.65)},
   ov:t=>{if(t<tAkhir-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tAkhir-0.2,card:['TEMPAT KERING: MATIKAN MCB','SUDAH KEBANJIRAN: JANGAN SENTUH','TELEPON PLN 123'],clips:[]};
}
