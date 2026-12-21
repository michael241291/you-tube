// e90 — Mobil masuk sungai: keluar lewat jendela (format D + kartu). Sumber: Gordon Giesbrecht (Univ. Manitoba) protokol S-W-C-O.
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const air=PR.flow(30,7,220);air.position.set(0,-0.6,-0.5);air.children[0].material.color.set('#7a6440');air.children[0].material.opacity=0.93;
 const tepi=add(new THREE.Group());for(const z of[-4.6]){const g=box(30,1.2,2.2,M('#6ab04c',.9));g.position.set(0,0,z);tepi.add(g)}{const r=box(5,1.2,3.0,M('#6ab04c',.9));r.position.set(-6.2,0,0);tepi.add(r)}
 const car=add(PR.carPro('#e67e22'));car.scale.setScalar(1.5);
 const spl=PR.drops(40,'#d6e9f5');
 const budi=add(PR.chibi(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642'}),1.3));
 const anak=add(PR.chibi(Bk.person({shirt:'#fdcb6e',pants:'#e17055',hair:'#1b1b1b',hairStyle:'spiky',skin:'#c68642'}),1.3));anak.scale.setScalar(0.7);
 const prof=add(PR.chibi(Bk.person({shirt:'#dfe6e9',pants:'#2d3436',hair:'#b2bec3',hairStyle:'short',skin:'#f2c79a'}),1.3));
 const pod=PR.podium('#dfe6e9',3);
 // kabin potongan (cutaway): lantai, kursi depan+belakang, setir, pintu jauh dengan kaca turun, sabuk
 const kab=add(new THREE.Group());const KM=M('#4b5563',.6),SM=M('#8395a7',.7);
 {const fl=box(2.6,0.1,1.3,KM);fl.position.y=0.3;kab.add(fl);const roof=box(2.6,0.08,1.3,M('#e67e22',.3,{metalness:.3}));roof.position.y=2.4;kab.add(roof);
  for(const x of[0.25,-0.75]){const s=box(0.55,0.14,0.55,SM);s.position.set(x,0.6,0);const b=box(0.12,0.7,0.55,SM);b.position.set(x-0.3,0.95,0);kab.add(s,b)}
  const wh=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.03,10,24),KM);wh.position.set(0.95,1.05,0);wh.rotation.y=Math.PI/2;wh.rotation.x=0.4;kab.add(wh);
  const dash=box(0.4,0.35,1.3,KM);dash.position.set(1.15,0.85,0);kab.add(dash);
  const dl=box(2.6,0.7,0.08,M('#e67e22',.3,{metalness:.3}));dl.position.set(0,0.7,-0.68);kab.add(dl);
  for(const x of[-1.27,1.27]){const p=box(0.08,1.35,0.08,M('#e67e22',.3));p.position.set(x,1.72,-0.68);kab.add(p)}}
 const kaca=add(box(2.45,1.25,0.03,new THREE.MeshPhysicalMaterial({color:'#bfe3ff',transmission:.6,roughness:.05,transparent:true,opacity:.45})));
 const sabuk=add(box(0.06,0.85,0.02,M('#111',.7)));
 const isi=add(box(2.5,1,1.2,new THREE.MeshStandardMaterial({color:'#3d7ea6',transparent:true,opacity:.5,depthWrite:false})));
 const luar=add(box(9,6,6,new THREE.MeshStandardMaterial({color:'#2e6f95',transparent:true,opacity:.18,depthWrite:false,side:THREE.BackSide})));
 const ar=[0,1,2].map(()=>PR.arrow('#74b9ff',0.7));const xm=B.mark(false),ok=B.mark(true);
 const hp=add(new THREE.Group());{const b=box(0.16,0.3,0.02,M('#1e272e',.3));const sc=box(0.14,0.27,0.004,M('#111',.2,{emissive:'#74b9ff',emissiveIntensity:.6}));sc.position.z=0.012;hp.add(b,sc)}
 const jam=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.08,32),M('#dfe6e9',.3,{metalness:.5}));f.rotation.x=Math.PI/2;const fc=new THREE.Mesh(new THREE.CircleGeometry(0.24,32),M('#fff',.4));fc.position.z=0.045;
  const hd=box(0.02,0.2,0.01,M('#d63031'));hd.geometry.translate(0,0.1,0);hd.position.z=0.06;const kn=box(0.08,0.08,0.08,M('#636e72'));kn.position.y=0.33;jam.add(f,fc,hd,kn);jam.userData.hd=hd}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tAir=T('air mulai'),tRef=T('refleks'),tDor=T('dorong pintu'),tSalah=T('salah'),tNahan=T('nahan'),tGor=T('gordon'),tSatu=T('satu menit'),tUrut=T('urutannya'),tSabuk=T('lepas sabuk'),tBuka=T('buka jendela'),tListrik=T('listriknya'),
  tAnak=T('keluarkan anak'),tLalu=T('lalu keluar'),tRenang=T('berenang'),tJangan=T('jangan nunggu'),tTel=T('sibuk telepon'),tSiapa=T('siapa yang'),tSab2=T('sabuk',I('kita cari'));
 const tepi2=add(box(5,1.2,2.4,M('#6ab04c',.9)));tepi2.position.set(-1.4,0,3.3);
 const banjir=(...ex)=>{S.background=new THREE.Color('#8fa3b3');show(B.skyRain,B.rain,air,tepi,...ex)};
 const kabin=(lvl,...ex)=>{PR.studio('#4a8db7','#0b2e4a');show(kab,kaca,isi,luar,...ex);kab.position.set(0,0,0);isi.position.set(0,0.35+lvl/2,0);isi.scale.y=Math.max(lvl,0.01);isi.visible=lvl>0.02;luar.position.set(0,1.5,0)};
 const duduk=(p,x,y=0.38)=>{p.position.set(x,y,0);p.rotation.set(0,Math.PI/2,0);Bk.pose(p,{lL:-1.5,lR:-1.5,aL:-1.0,aR:-1.0})};
 const steps=(n,t)=>{const L=['1. LEPAS SABUK','2. BUKA JENDELA','3. ANAK DULUAN','4. KELUAR'];for(let i=0;i<n;i++)pill(L[i],W/2,450+i*64,30,i==n-1?C.YEL:C.DARK,i==n-1?'#111':'#fff',1)};
 const scenes=[
  // 0: BYUR — mobil nyebur ke sungai
  {t0:0,noFlash:true,d3:(t)=>{banjir(car,spl);B.rain.run(t,0,0);air.run(t,0.6,2.4);const k=ez(cl(t/0.7));car.position.set(lerp(-4.0,-1.0,k)+Math.max(0,t-0.7)*0.3,lerp(0.75,-0.25,k),0);car.rotation.set(0,0,lerp(-0.45,-0.12,k)+0.03*Math.sin(t*3));
    spl.run(t,0.6,new THREE.Vector3(-1.0,0.1,0),{sp:2.4,dur:1.2,up:1.6,spread:2.2,grav:1.6});look([1.8,3.2,7.5],[-1.2,0.3,0],1.35);B.shake(t<1.1?1.5*(1-t/1.1):0,t)},
   ov:t=>{txt('BYUR!',W/2,520,150,'#fff',{a:fin(t,0.05)*(t<1.2?1:cl(1.8-t))})}},
  // 1: air masuk lewat bawah
  {t0:tAir,d3:(t)=>{kabin(lerp(0.02,0.28,cl((t-tAir)/1.4)),budi,sabuk);duduk(budi,0.3);Bk.expr(budi,'takut');kaca.position.set(0,1.72,-0.68);sabuk.position.set(0.32,1.15,0.2);sabuk.rotation.set(0.6,0,0.2);sabuk.visible=true;look([0.6,1.9,3.0],[0.1,1.6,0],1.85)},
   ov:t=>{P('AIR MASUK LEWAT BAWAH',520,40,C.DARK,'#fff',fin(t,tAir+.2))}},
  // 2: dorong pintu — gagal
  {t0:tRef,d3:(t)=>{kabin(0.35,budi,sabuk,xm,...ar);duduk(budi,0.3);budi.rotation.y=Math.PI;budi.position.z=-0.15;Bk.pose(budi,{lL:-1.5,lR:-1.5,aL:-1.5,aR:-1.5,lean:0.1});Bk.expr(budi,t>tNahan?'takut':'marah');kaca.position.set(0,1.72,-0.68);sabuk.visible=false;
    ar.forEach((a,i)=>{a.position.set(-0.6+i*0.6,1.5+0.2*(i%2),-1.5+0.08*Math.sin(t*8+i));a.rotation.set(Math.PI/2,0,0);sv(a,ez(cl((t-tNahan+0.2)/0.4)),0.8)});
    sv(xm,ez(cl((t-tSalah)/0.25)),0.5);xm.position.set(0.3,1.9,0.2);look([1.4,2.1,3.4],[0.1,1.6,-0.3],1.7);B.shake(t>tDor&&t<tSalah?0.6:0,t)},
   ov:t=>{P('DORONG PINTU?',520,44,C.DARK,'#fff',fin(t,tDor-.1));if(t>tSalah-.1)P('SALAH!',610,60,C.RED,'#fff',fin(t,tSalah-.1));if(t>tNahan-.1)P('AIR DI LUAR NAHAN PINTU',700,34,C.BLU,'#06121f',fin(t,tNahan-.1))}},
  // 3: peneliti + 1 menit
  {t0:tGor,d3:(t)=>{PR.studio('#ffeaa7','#fab1a0');show(pod,prof,jam);prof.position.set(-0.5,0,0);prof.rotation.y=0.4;Bk.pose(prof,{aR:-1.6,aRz:0.3});Bk.expr(prof,t>tSatu-.3?'kaget':'normal');
    jam.position.set(0.55,1.45,0.3);jam.rotation.y=-0.3;jam.userData.hd.rotation.z=-Math.max(0,t-tSatu+0.5)*1.8;look([0.3,1.5,3.2],[0.05,1.25,0],2.2)},
   ov:t=>{P('GORDON GIESBRECHT',480,40,C.DARK,'#fff',fin(t,tGor));P('150+ KALI UJI MOBIL TENGGELAM',555,30,C.BLU,'#06121f',fin(t,tGor+.8));if(t>tSatu-.3)txt('± 1 MENIT',W/2,1080,110,C.YEL,{a:fin(t,tSatu-.3)})}},
  // 4: lepas sabuk
  {t0:tUrut,d3:(t)=>{kabin(0.45,budi,sabuk);duduk(budi,0.3);budi.rotation.y=Math.PI/2;Bk.expr(budi,'bingung');kaca.position.set(0,1.72,-0.68);const k=ez(cl((t-tSabuk)/0.5));sabuk.visible=k<0.98;sabuk.position.set(0.32+k*0.5,1.15-k*0.3,0.2);sabuk.rotation.set(0.6,0,0.2+k*1.2);
    Bk.pose(budi,{lL:-1.5,lR:-1.5,aL:-1.0,aR:-1.0-k*0.8});look([0.7,1.8,2.3],[0.3,1.6,0],2.2)},
   ov:t=>{if(t>tSabuk-.2)steps(1,t)}},
  // 5: buka jendela
  {t0:tBuka,d3:(t)=>{kabin(0.55,budi);duduk(budi,0.3);budi.rotation.y=Math.PI*0.85;Bk.pose(budi,{lL:-1.5,lR:-1.5,aL:-1.6,aR:-0.6});Bk.expr(budi,'normal');const k=ez(cl((t-tBuka-0.2)/1.0));kaca.position.set(0,1.72-k*1.2,-0.68);look([0.6,1.9,2.8],[0,1.7,-0.4],1.9)},
   ov:t=>{steps(2,t);if(t>tListrik-.2)P('SELAGI LISTRIK MASIH NYALA',780,32,C.BLU,'#06121f',fin(t,tListrik-.2))}},
  // 6: anak duluan
  {t0:tAnak,d3:(t)=>{kabin(0.7,budi,anak);duduk(budi,0.55);budi.rotation.y=Math.PI*0.75;Bk.pose(budi,{lL:-1.5,lR:-1.5,aL:-2.2,aR:-2.2});Bk.expr(budi,'normal');kaca.position.set(0,0.6,-0.68);
    const k=ez(cl((t-tAnak-0.3)/1.3));anak.position.set(lerp(-0.75,-0.4,k),lerp(0.4,1.3,k)+Math.max(0,k-0.7)*1.5,lerp(0,-1.0,k));anak.rotation.set(-0.5*k,Math.PI,0);Bk.pose(anak,{aL:-2.6,aR:-2.6});Bk.expr(anak,'takut');look([0.9,2.0,3.4],[-0.1,1.7,-0.4],1.8)},
   ov:t=>{steps(3,t);if(t>T('paling besar')-.2)P('YANG PALING BESAR DULUAN',780,32,C.DARK,'#fff',fin(t,T('paling besar')-.2))}},
  // 7: keluar dan berenang ke atas
  {t0:tLalu,d3:(t)=>{kabin(0.9,budi);kaca.position.set(0,0.6,-0.68);const k=ez(cl((t-tLalu-0.2)/1.0));const u=Math.max(0,t-tRenang);budi.position.set(0,lerp(0.4,1.4,k)+u*0.9,lerp(0,-1.1,k));budi.rotation.set(-0.6*k,Math.PI,0);
    Bk.pose(budi,{aL:-2.8+0.4*Math.sin(t*9),aR:-2.8-0.4*Math.sin(t*9),lL:0.3*Math.sin(t*9),lR:-0.3*Math.sin(t*9)});Bk.expr(budi,'kaget');look([0.8,2.0+Math.max(0,t-tRenang)*0.6,3.6],[0,2.0+Math.max(0,t-tRenang)*0.6,-0.6],1.8)},
   ov:t=>{steps(4,t);if(t>tRenang-.2)P('BERENANG KE ATAS',780,36,C.BLU,'#06121f',fin(t,tRenang-.2))}},
  // 8: jangan nunggu / jangan telepon
  {t0:tJangan,d3:(t)=>{kabin(0.6,budi,hp,xm);duduk(budi,0.3);budi.rotation.y=Math.PI/2;Bk.pose(budi,{lL:-1.5,lR:-1.5,aR:-2.0,aL:-0.6});Bk.expr(budi,'bingung');kaca.position.set(0,1.72,-0.68);hp.position.set(0.6,1.55,0.15);hp.rotation.set(0,-Math.PI/2+0.4,0);
    sv(xm,ez(cl((t-tTel)/0.25)),0.4);xm.position.set(0.7,1.6,0.35);look([1.2,2.0,2.4],[0.4,1.7,0],2.0)},
   ov:t=>{P('JANGAN NUNGGU',520,44,C.RED,'#fff',fin(t,tJangan));if(t>tTel-.2)P('JANGAN SIBUK TELEPON',610,40,C.DARK,'#fff',fin(t,tTel-.2))}},
  // 9: siapa yang bener — selamat di tepi sungai
  {t0:tSiapa,d3:(t)=>{banjir(car,budi,anak,ok,tepi2);B.rain.run(t,0,0);air.run(t,0.6,2.0);car.position.set(0.6,-0.55,0);car.rotation.set(0,0,0.12);budi.position.set(-1.5,0.6,2.9);budi.rotation.y=0.3;anak.position.set(-0.9,0.6,3.0);anak.rotation.y=0.2;
    [budi,anak].forEach(p=>{Bk.pose(p,{aR:-2.6*Math.max(0,Math.sin(t*4)),aRz:0.3});Bk.expr(p,'senang')});ok.position.set(-1.2,2.5,2.9);sv(ok,ez(cl((t-tSiapa-0.3)/0.3)),0.45);look([-0.6,1.8,6.2],[-1.0,1.5,2.4],2.0)},
   ov:t=>{if(t<tSab2-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tSab2-0.2,card:['MOBIL TENGGELAM: KELUAR LEWAT JENDELA','SABUK, JENDELA, ANAK, KELUAR','WAKTUNYA SEKITAR 1 MENIT'],clips:[]};
}
