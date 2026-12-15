// e82 — Lubang kecil di bawah gembok buat apa? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const om=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#a0673e'}));
 const anak=add(Bk.person({shirt:'#55efc4',pants:'#0984e3',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69'}));anak.scale.setScalar(0.8);
 const mkLock=(clear=false)=>{const g=new THREE.Group();const bm=clear?new THREE.MeshStandardMaterial({color:'#f6b93b',metalness:.5,roughness:.3,transparent:true,opacity:.35}):M('#f6b93b',.3,{metalness:.7});const b=box(0.8,0.9,0.36,bm);b.position.y=0;
  const sh=new THREE.Mesh(new THREE.TorusGeometry(0.28,0.06,10,24,Math.PI),M('#bdc3c7',.2,{metalness:.9}));sh.position.y=0.45;const l1=box(0.12,0.25,0.12,M('#bdc3c7',.2,{metalness:.9}));l1.position.set(-0.28,0.5,0);const l2=l1.clone();l2.position.x=0.28;
  const kh=box(0.08,0.02,0.2,M('#111'));kh.position.set(-0.12,-0.451,0);const dr=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.02,12),M('#111'));dr.position.set(0.2,-0.451,0);
  g.add(b,sh,l1,l2,kh,dr);g.userData={body:b,dr,kh};
  if(clear){const pins=new THREE.Group();for(let i=0;i<4;i++){const p=box(0.06,0.2,0.06,M('#b2bec3',.2,{metalness:.9}));p.position.set(-0.25+i*0.12,-0.1,0);pins.add(p)}g.add(pins);g.userData.pins=pins;const wat=box(0.76,1,0.32,new THREE.MeshStandardMaterial({color:'#0984e3',transparent:true,opacity:.6}));wat.position.y=-0.44;g.add(wat);g.userData.wat=wat;
   const rust=[];for(let i=0;i<8;i++){const r=box(0.12,0.08,0.02,M('#b33939',.9));r.position.set(-0.3+rnd(i)*0.6,-0.4+rnd(i*3)*0.5,0.17);g.add(r);rust.push(r)}g.userData.rust=rust}return g};
 const lock=add(mkLock(false)),big=add(mkLock(true));big.scale.setScalar(2.4);big.position.set(0,1.6,-40);
 const gate=add(new THREE.Group());{for(let i=0;i<8;i++){const b=box(0.06,1.8,0.06,M('#2d3436',.4,{metalness:.5}));b.position.set(-1.4+i*0.4,0.9,0);gate.add(b)}const t1=box(3.0,0.08,0.08,M('#2d3436'));t1.position.y=1.75;const t2=t1.clone();t2.position.y=0.15;const ch=box(0.06,0.5,0.06,M('#b2bec3',.3,{metalness:.8}));ch.position.set(0.15,1.2,0.06);gate.add(t1,t2,ch)}gate.position.set(0,0,-3.0);
 const drops=B.stream(30,'#74b9ff',0.03),drip=B.stream(12,'#74b9ff',0.04),oil=B.stream(14,'#e1b12c',0.03);
 const can=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.14,0.25,16),M('#c0392b',.4));const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.03,0.35,8),M('#bdc3c7',.3,{metalness:.8}));sp.position.set(0.12,0.2,0);sp.rotation.z=-0.9;can.add(b,sp)}
 const key=add(box(0.05,0.3,0.02,M('#bdc3c7',.2,{metalness:.9})));
 const xm=B.mark(false),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada yang'),tSiapa=T('siapa yang'),tAir=T('lubang itu jalan'),tHujan=T('kena hujan'),tKalau=T('kalau nggak'),tKarat=T('karat'),tMacet=T('macet'),tTapi=T('tapi tunggu'),tTetes=T('tetesin sedikit'),tJadi=WT(I('jadi lubang')),tSeret=T('gembok pagarmu');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const LP=new THREE.Vector3(0.15,0.75,-2.85);
 const onGate=()=>{lock.position.copy(LP);lock.scale.setScalar(0.32);lock.rotation.set(0,0,0)};
 const scenes=[
  // 0: gembok di pagar, kamera turun ke bawah gembok
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();S.background=null;show(B.street,B.skySun,B.cloudsG,gate,lock);onGate();const k=ez(cl(t/1.4));look([0.4,lerp(1.4,0.35,k),-1.6],[0.15,lerp(0.85,0.62,k),-2.85],lerp(2.2,1.2,k))}},
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,om,key);stand(om,0,0.4,-0.1);Bk.expr(om,'senang');Bk.pose(om,{aR:-1.6});key.position.set(-0.3,1.25,0.85);key.rotation.set(0,0,0.4);B.near(om,0.4,1.6,1.8,1.9)},ov:t=>P('KATANYA: LUBANG KUNCI CADANGAN',520,30,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,anak);stand(anak,0,0.4,0.1);Bk.expr(anak,'bingung');Bk.pose(anak,{aR:-1.6});B.near(anak,0.3,1.3,1.5,1.8,1.0)},ov:t=>P('ADA YANG BILANG: CACAT PABRIK',520,30,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,om,anak);stand(anak,-0.6,0.4,0.7);stand(om,0.7,0.4,-0.7);Bk.pose(anak,{});Bk.pose(om,{});Bk.expr(anak,'bingung');Bk.expr(om,'senang');Bk.idle(anak,t);Bk.idle(om,t,2);look([0,1.5,3.2],[0,1.15,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // air masuk lewat lubang kunci, keluar lewat lubang kecil
  {t0:tAir,d3:(t,lt)=>{S.background=new THREE.Color('#1e2a38');show(big,drops,drip);big.userData.wat.scale.y=0.08;big.userData.wat.position.y=-0.4;big.userData.rust.forEach(r=>r.visible=false);big.rotation.set(0.25,0.3*Math.sin(t*0.6),0);
    drops.run(t,new THREE.Vector3(0,3.6,-39.6),1.6,1.6);drip.run(t,new THREE.Vector3(0.48,0.5,-39.8),0.6,0.02);look([0,1.3,-35],[0,1.3,-40],1.9)},
   ov:t=>{P('LUBANG = JALAN KELUAR AIR',520,34,C.GRN,'#06210f',fin(t,tAir+.2));if(t>tHujan-.2)P('AIR HUJAN MASUK LEWAT LUBANG KUNCI',610,26,C.BLU,'#06121f',fin(t,tHujan-.2))}},
  // kalau nggak bisa keluar: ngendap, karat, macet
  {t0:tKalau,d3:(t,lt)=>{show(big,drops);const k=ez(cl((t-tKalau)/1.5));big.userData.wat.scale.y=lerp(0.08,0.6,k);big.userData.wat.position.y=-0.45+big.userData.wat.scale.y/2*0.95;const kr=cl((t-tKarat+0.2)/0.8);big.userData.rust.forEach((r,i)=>{r.visible=i<kr*8});
    big.userData.pins.children.forEach((p,i)=>p.position.y=-0.1+(t<tMacet?0.03*Math.sin(t*12+i):0));drops.run(t,new THREE.Vector3(0,3.6,-39.6),1.6,1.6);look([0,1.3,-35],[0,1.3,-40],1.9)},
   ov:t=>{P('AIR NGENDAP DI DALAM',520,32,C.DARK,'#fff',fin(t,tKalau+.2));if(t>tKarat-.2)P('KARAT',610,40,C.RED,'#fff',fin(t,tKarat-.2));if(t>tMacet-.2)P('SERET SAMPAI MACET',700,32,C.YEL,'#111',fin(t,tMacet-.2))}},
  // tapi tunggu: pintu pelumas
  {t0:tTapi,d3:(t,lt)=>{show(big,can,oil);big.userData.wat.scale.y=0.01;big.userData.rust.forEach(r=>r.visible=false);big.rotation.set(-0.5,0.2,0);can.scale.setScalar(2.4);can.position.set(1.0,-0.1,-39.3);can.rotation.set(0,0,2.4);
    if(t>tTetes)oil.run(t,new THREE.Vector3(0.48,0.2,-39.4),0.25,0.02);big.userData.pins.children.forEach((p,i)=>p.position.y=-0.1+(t>tTetes+0.6?0.06*Math.sin(t*8+i*1.3):0));look([0,0.6,-35.5],[0.2,0.9,-40],1.5)},
   ov:t=>{P('LUBANG JUGA PINTU PELUMAS',520,32,C.YEL,'#111',fin(t,tTapi+.2));if(t>tTetes-.2)P('TETESIN DIKIT, LANCAR LAGI',610,30,C.GRN,'#06210f',fin(t,tTetes-.2))}},
  // jadi: om buka gembok lancar
  {t0:tJadi,d3:(t,lt)=>{B.day();S.background=null;show(B.street,B.skySun,B.cloudsG,gate,lock,om,okm,can,oil);onGate();stand(om,0.85,-2.4,-2.2);Bk.pose(om,{aR:-1.5,aL:-1.3});Bk.expr(om,'senang');lock.rotation.x=t>tSeret?-0.6:0;
    can.scale.setScalar(1);can.visible=t>tSeret;can.position.set(0.2,0.55,-2.7);can.rotation.set(0,0,2.2);if(t>tSeret)oil.run(t,new THREE.Vector3(0.22,0.58,-2.82),0.12,0.01);okm.position.set(0.9,1.4,-2.4);okm.scale.setScalar(ez(cl((t-tJadi-0.4)/0.3))*0.4);look([-0.7,1.3,-0.9],[0.3,0.85,-2.7],1.6)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['LUBANG = SALURAN BUANG AIR','BIAR NGGAK KARAT & MACET','JUGA JALAN MASUK PELUMAS'],hook:{lines:['LUBANG KECIL','DI BAWAH GEMBOK?'],t1:tKata},clips:[]};
}
