// e78 — Pelat besi di depan lokomotif buat apa? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const anak=add(Bk.person({shirt:'#f1c40f',pants:'#2980b9',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69'}));anak.scale.setScalar(0.8);
 const om=add(Bk.person({shirt:'#6c5ce7',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#a0673e',hat:'cap'}));
 const rider=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#111',hairStyle:'short',skin:'#c68642',hat:'helmet'}));
 const mtr=add(B.moto('#0984e3'));
 // rel panjang di sepanjang z (lokomotif jalan ke +z)
 const track=add(new THREE.Group());{const bal=box(2.6,0.12,200,M('#7f8c8d',.9));bal.position.set(0,0.06,-60);track.add(bal);for(const x of [-0.53,0.53]){const r=box(0.08,0.12,200,M('#b2bec3',.3,{metalness:.8}));r.position.set(x,0.18,-60);track.add(r)}
  for(let i=0;i<200;i++){const s=box(1.8,0.06,0.22,M('#6d4c41',.9));s.position.set(0,0.13,40-i);track.add(s)}}
 const mkLoco=(pilot=true)=>{const g=new THREE.Group();const body=box(2.2,2.2,5,M('#ecf0f1',.5));body.position.set(0,1.6,-2.5);const stripe=box(2.22,0.35,5.02,M('#e67e22',.5));stripe.position.set(0,1.2,-2.5);const cab=box(2.2,0.8,1.2,M('#2c3e50',.3));cab.position.set(0,2.6,-0.7);
  const win=box(1.6,0.5,0.05,M('#74b9ff',.1));win.position.set(0,2.6,-0.07);const lamp=box(0.35,0.2,0.05,M('#fffbe0',.2,{emissive:'#fff3b0',emissiveIntensity:1}));lamp.position.set(0,2.2,0.01);g.add(body,stripe,cab,win,lamp);
  for(const z of [-1,-4]){for(const x of [-0.53,0.53]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.12,20),M('#2d3436',.5,{metalness:.6}));w.rotation.z=Math.PI/2;w.position.set(x,0.45,z);g.add(w)}}
  if(pilot){const pl=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.7,0.12),M('#c0392b',.4,{metalness:.5}));pl.position.set(0,0.42,0.35);pl.rotation.x=-0.55;g.add(pl);g.userData.pilot=pl}
  const bumper=box(2.2,0.3,0.3,M('#2d3436'));bumper.position.set(0,0.95,0.1);g.add(bumper);return g};
 const loco=add(mkLoco(true)),loco2=add(mkLoco(false));
 const rocks=[];for(let i=0;i<6;i++){const r=add(box(0.25+rnd(i)*0.15,0.2,0.25,M(i==5?'#8d5524':'#636e72',.8)));rocks.push(r)}
 const car=add(new THREE.Group());{const b=box(1.8,0.6,3.6,M('#f1c40f',.4));b.position.y=0.55;const t=box(1.6,0.5,1.8,M('#f1c40f',.4));t.position.set(0,1.1,-0.2);const w=box(1.62,0.35,1.6,M('#74b9ff',.1));w.position.set(0,1.12,-0.2);car.add(b,t,w);for(const [x,z] of [[-0.9,1.1],[0.9,1.1],[-0.9,-1.1],[0.9,-1.1]]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.2,16),M('#111'));wh.rotation.z=Math.PI/2;wh.position.set(x,0.3,z);car.add(wh)}}
 const gate=add(new THREE.Group());{const p=box(0.2,1.2,0.2,M('#2d3436'));p.position.y=0.6;const arm=new THREE.Group();const a=box(3.2,0.12,0.12,M('#e74c3c'));a.position.x=1.6;for(let i=0;i<4;i++){const s=box(0.4,0.125,0.125,M('#ffffff'));s.position.x=0.4+i*0.8;arm.add(s)}arm.add(a);arm.position.y=1.15;gate.add(p,arm);gate.userData.arm=arm}
 const dust=B.burst(60,'#b2bec3',0.06),xm=B.mark(false),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada yang'),tSiapa=T('siapa yang'),tNama=T('namanya'),tSupaya=T('supaya'),tAnjlok=T('anjlok'),tTapi=T('tapi tunggu'),tKai=T('menurut kai'),tLima=T('lima ratus'),tMobil=T('mobil yang'),tHancur=T('hancur'),tJadi=WT(I('jadi pelat')),tPalang=T('palang turun');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const rockSet=(t,t0,z0)=>{rocks.forEach((r,i)=>{const x=(i-2.5)*0.25;const hit=loco.position.z+0.4>z0;const u=hit?Math.min(1,(loco.position.z+0.4-z0)/1.5):0;const side=i%2?1:-1;r.position.set(x+side*u*2.2,0.28+Math.sin(u*Math.PI)*0.6,z0+u*0.6);r.rotation.set(u*4,i,u*3)})};
 const scenes=[
  // 0: lokomotif datang, pelat menyapu batu
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,track,loco,...rocks);B.street.position.set(0,0,-14);loco.position.set(0,0,-6+t*3.2);rockSet(t,0,-1.5);look([3.2,1.6,3.5],[0,1.0,-1.5],2.9)}},
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,track,loco,anak);loco.position.set(0,0,-3);stand(anak,2.2,1.6,-0.9);Bk.expr(anak,'senang');Bk.pose(anak,{aR:-2.2,aRz:0.2});look([3.6,1.6,4.4],[1.4,1.1,0.4],2.4)},ov:t=>P('KATANYA: CUMA HIASAN',520,34,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,om);stand(om,2.4,2.4,-0.3);Bk.expr(om,'marah');Bk.pose(om,{aR:-1.6});B.near(om,0.4,1.6,1.8,1.9)},ov:t=>P('ADA YANG BILANG: BUAT NYERUDUK MOBIL',520,28,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,anak,om);stand(anak,1.6,2.4,0.7);stand(om,3.0,2.4,-0.7);Bk.pose(anak,{});Bk.pose(om,{});Bk.expr(anak,'bingung');Bk.expr(om,'marah');Bk.idle(anak,t);Bk.idle(om,t,2);look([2.3,1.5,5.2],[2.3,1.15,2.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // penghalau rintangan menyapu batu & kayu
  {t0:tNama,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,track,loco,...rocks);loco.position.set(0,0,-4+(t-tNama)*1.6);rockSet(t,tNama,-1);loco.userData.pilot.material.emissive.set('#c0392b');loco.userData.pilot.material.emissiveIntensity=0.3+0.3*Math.sin(t*6);look([2.6,1.2,1.8],[0,0.6,-1.2],2.6)},
   ov:t=>{P('PENGHALAU RINTANGAN',520,36,C.DARK,'#fff',fin(t,tNama+.3));if(t>T('batu')-.2)P('BATU, KAYU, HEWAN',610,32,C.YEL,'#111',fin(t,T('batu')-.2))}},
  // tanpa pelat: batu masuk roda -> anjlok
  {t0:tSupaya,d3:(t,lt)=>{loco.userData.pilot.material.emissiveIntensity=0;show(B.street,B.skySun,B.cloudsG,track,loco2,rocks[0],xm,dust);const k=cl((t-tAnjlok+0.4)/0.6);loco2.position.set(lerp(0,0.6,k),0,-4+Math.min(t-tSupaya,1.2)*1.6);loco2.rotation.z=-0.25*k;rocks[0].position.set(0.5,0.25,-1.4);rocks[0].rotation.set(0,0,0);
    dust.run(t,tAnjlok,new THREE.Vector3(0.5,0.3,-1.6),{sp:1.4,up:0.6,dur:1});xm.position.set(-1.2,2.6,-1.4);xm.scale.setScalar(k*0.7);look([4.2,1.6,1.6],[0,0.9,-2],2.4);B.shake(k>0&&k<1?1:0,t)},
   ov:t=>{P('TANPA PELAT: BATU MASUK BAWAH RODA',520,28,C.DARK,'#fff',fin(t,tSupaya+.2));if(t>tAnjlok-.3)P('KERETA BISA ANJLOK',610,36,C.RED,'#fff',fin(t,tAnjlok-.3))}},
  // tapi tunggu: jarak berhenti ±500 m
  {t0:tTapi,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,track,loco);loco2.rotation.z=0;const k=ez(cl((t-tLima+0.6)/1.6));loco.position.set(0,0,lerp(30,-40,k));look([6,10,lerp(34,-30,k)],[0,0.5,lerp(28,-38,k)],3.4)},
   ov:t=>{P('PELAT ITU BUKAN BUAT MOBIL',520,32,C.RED,'#fff',fin(t,tTapi+.2));if(t>tKai-.2)P('KAI: 100 KM/JAM BUTUH ± 500 M BUAT BERHENTI',610,26,C.YEL,'#111',fin(t,tKai-.2))}},
  // mobil nyangkut: hancur (tanpa korban terlihat)
  {t0:tMobil,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,track,loco,car,dust);const v=cl((t-tHancur+0.5)/0.5);car.position.set(lerp(0,2.4,v),v*0.4,0.5);car.rotation.set(0,Math.PI/2+v*1.2,v*0.6);loco.position.set(0,0,lerp(-10,-0.4,cl((t-tMobil)/(tHancur-tMobil))));
    dust.run(t,tHancur,new THREE.Vector3(0,0.6,0.4),{sp:2,up:0.6,dur:1.1,spread:6});look([5.5,2.4,5.5],[0,0.9,-1],2.0);B.shake(t>tHancur&&t<tHancur+0.5?1.5:0,t)},ov:t=>{if(t>tHancur-.1)P('MOBIL TETAP HANCUR',520,38,C.RED,'#fff',fin(t,tHancur-.1))}},
  // jadi: palang turun, motor berhenti
  {t0:tJadi,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,track,gate,rider,mtr,okm);gate.position.set(-1.6,0,2.6);gate.rotation.y=0;const k=ez(cl((t-tPalang+0.3)/0.8));gate.userData.arm.rotation.z=lerp(1.4,0,k);
    mtr.position.set(-2.4,0,4.4);mtr.rotation.set(0,Math.PI,0);rider.position.set(-2.4,0.17,4.55);rider.rotation.set(0,Math.PI,0);Bk.pose(rider,{lL:-1.4,lR:-1.4,aL:-1.2,aR:-1.2});Bk.expr(rider,'senang');okm.position.set(-1.6,2.3,4.4);okm.scale.setScalar(k*0.5);look([-0.2,2.2,8.2],[-1.6,1.0,3.4],2.2)},
   ov:t=>{if(t>tPalang-.2)P('PALANG TURUN, BERHENTI',520,36,C.GRN,'#06210f',fin(t,tPalang-.2))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['PELAT = PENGHALAU RINTANGAN','LINDUNGI RODA DARI BATU & KAYU','100 KM/JAM BUTUH ± 500 M BERHENTI'],hook:{lines:['PELAT BESI DEPAN','KERETA BUAT APA?'],t1:tKata},clips:[]};
}
