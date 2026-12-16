// Pustaka l05 "Kenapa kereta kita mentok 120 km/jam?" — gaya blocky, landscape 1920x1080
import {makeBlk} from '/episodes/_shared/blk.js';
export function makeLib(K){
 const {THREE,S,add,lerp,ez,cl,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 // langit ikut kamera + tanah rumput luas (anak dari langit, jadi selalu tampil di adegan luar)
 for(const sk of [B.skySun,B.skyNight,B.skyRain]){sk.scale.setScalar(4.6);sk.frustumCulled=false;
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(900/4.6,900/4.6),M('#8cc152',.95));gr.rotation.x=-Math.PI/2;gr.position.y=-0.03/4.6;gr.receiveShadow=true;gr.frustumCulled=false;sk.add(gr);
  const fol=(r,sc,cam)=>{sk.position.set(cam.position.x,0,cam.position.z);sk.updateMatrixWorld(true)};sk.onBeforeRender=fol;gr.onBeforeRender=fol}
 // rel lurus sepanjang z: gauge dalam meter (1.067 / 1.435), panjang L, mulai z0 ke arah -z
 function track(g=1.067,L=120,z0=40,{ballast=true,col='#b2bec3'}={}){const t=add(new THREE.Group());if(ballast){const b=box(g+1.6,0.12,L,M('#7f8c8d',.9));b.position.set(0,0.06,z0-L/2);t.add(b)}
  for(const x of [-g/2,g/2]){const r=box(0.07,0.12,L,M(col,.3,{metalness:.8}));r.position.set(x,0.18,z0-L/2);t.add(r)}
  for(let i=0;i<L;i+=0.7){const s=box(g+0.7,0.06,0.2,M('#6d4c41',.9));s.position.set(0,0.13,z0-i);t.add(s)}t.userData.g=g;return t}
 // rel berkelok (tikungan) di bidang xz dari titik-titik
 function curvyTrack(pts,g=1.067){const t=add(new THREE.Group());const cv=new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,0,z)));const N=Math.floor(cv.getLength()/0.6);
  for(let i=0;i<N;i++){const u=i/N;const p=cv.getPointAt(u),tg=cv.getTangentAt(u);const a=Math.atan2(tg.x,tg.z);const s=box(g+0.7,0.06,0.2,M('#6d4c41',.9));s.position.set(p.x,0.13,p.z);s.rotation.y=a;t.add(s);
   for(const sd of [-1,1]){const r=box(0.07,0.1,0.66,M('#b2bec3',.3,{metalness:.8}));r.position.set(p.x+Math.cos(a)*sd*g/2,0.18,p.z-Math.sin(a)*sd*g/2);r.rotation.y=a;t.add(r)}}t.userData.curve=cv;return t}
 function loco(col='#ecf0f1',stripe='#e67e22',g=1.067){const m=new THREE.Group();const body=box(2.2,2.2,5,M(col,.5));body.position.set(0,1.6,-2.5);const st=box(2.22,0.35,5.02,M(stripe,.5));st.position.set(0,1.2,-2.5);const cab=box(2.2,0.8,1.2,M('#2c3e50',.3));cab.position.set(0,2.6,-0.7);
  const win=box(1.6,0.5,0.05,M('#74b9ff',.1));win.position.set(0,2.6,-0.07);const lamp=box(0.35,0.2,0.05,M('#fffbe0',.2,{emissive:'#fff3b0',emissiveIntensity:1}));lamp.position.set(0,2.2,0.01);m.add(body,st,cab,win,lamp);
  for(const z of [-1,-4])for(const x of [-g/2,g/2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.12,20),M('#2d3436',.5,{metalness:.6}));w.rotation.z=Math.PI/2;w.position.set(x,0.45,z);m.add(w)}
  const pl=box(2.3,0.7,0.12,M('#c0392b',.4,{metalness:.5}));pl.position.set(0,0.42,0.35);pl.rotation.x=-0.55;m.add(pl);return m}
 function coach(col='#dfe6e9',stripe='#0984e3',len=6,g=1.067){const m=new THREE.Group();const b=box(2.1,2.0,len,M(col,.5));b.position.set(0,1.5,-len/2);const st=box(2.12,0.25,len+0.02,M(stripe,.5));st.position.set(0,1.0,-len/2);m.add(b,st);
  for(let i=0;i<5;i++){const w=box(2.13,0.45,0.7,M('#2d3436',.2));w.position.set(0,1.85,-0.8-i*(len-1.6)/4);m.add(w)}for(const z of [-0.9,-len+0.9])for(const x of [-g/2,g/2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.35,0.1,16),M('#2d3436',.5,{metalness:.6}));w.rotation.z=Math.PI/2;w.position.set(x,0.4,z);m.add(w)}return m}
 function wagon(len=5,g=1.067){const m=new THREE.Group();const b=box(2.0,1.4,len,M('#8d6e63',.8));b.position.set(0,1.3,-len/2);const c=box(1.9,0.4,len-0.2,M('#2d3436',.9));c.position.set(0,2.1,-len/2);m.add(b,c);for(const z of [-0.8,-len+0.8])for(const x of [-g/2,g/2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.33,0.1,16),M('#2d3436',.5));w.rotation.z=Math.PI/2;w.position.set(x,0.38,z);m.add(w)}return m}
 // rangkaian: lokomotif + n kereta/gerbong
 function trainSet(n=3,{col,stripe,freight=false,g=1.067}={}){const t=add(new THREE.Group());const l=loco(col,stripe,g);t.add(l);let z=-5.3;for(let i=0;i<n;i++){const c=freight?wagon(5,g):coach(col||'#dfe6e9',stripe||'#0984e3',6,g);c.position.z=z;t.add(c);z-=freight?5.3:6.3}return t}
 // Whoosh: badan putih ramping + hidung runcing
 function whoosh(n=3,g=1.435){const t=add(new THREE.Group());for(let i=0;i<n;i++){const c=new THREE.Group();const b=box(2.3,2.2,7,M('#f5f6fa',.3));b.position.set(0,1.5,-3.5);const st=box(2.32,0.2,7.02,M('#e74c3c',.4));st.position.set(0,1.0,-3.5);const st2=box(2.32,0.08,7.02,M('#2d3436',.4));st2.position.set(0,1.25,-3.5);c.add(b,st,st2);
   for(let k=0;k<6;k++){const w=box(2.33,0.4,0.8,M('#2d3436',.2));w.position.set(0,1.85,-0.8-k*1.1);c.add(w)}
   if(i==0){const nose=new THREE.Mesh(new THREE.ConeGeometry(1.15,3.2,4,1),M('#f5f6fa',.3));nose.rotation.x=Math.PI/2;nose.rotation.y=Math.PI/4;nose.scale.set(1,1,0.75);nose.position.set(0,1.35,1.5);const wd=box(1.4,0.35,0.05,M('#2d3436',.1));wd.position.set(0,2.15,0.6);wd.rotation.x=-0.6;c.add(nose,wd)}
   c.position.z=-i*7.2;t.add(c)}return t}
 // bukit kotak & pegunungan
 function hills(n=10,cx=0,cz=-30,spread=40,col='#78e08f'){const g=add(new THREE.Group());for(let i=0;i<n;i++){const h=3+rnd(i*3)*6,w=6+rnd(i*7)*8;const b=box(w,h,w,M(i%2?col:'#6ab04c',.9));b.position.set(cx+(rnd(i)-.5)*spread,h/2,cz+(rnd(i*5)-.5)*spread);g.add(b);const top=box(w*0.6,1,w*0.6,M('#badc58',.9));top.position.set(b.position.x,h+0.5,b.position.z);g.add(top)}return g}
 function viaduct(L=80,z0=20,h=6){const g=add(new THREE.Group());const d=box(4,0.6,L,M('#dfe6e9',.7));d.position.set(0,h,z0-L/2);g.add(d);for(let z=0;z<L;z+=8){const p=box(1.2,h,1.2,M('#b2bec3',.8));p.position.set(0,h/2,z0-z);g.add(p)}return g}
 function crossing(){const g=add(new THREE.Group());const road=box(6,0.05,4,M('#4b4b4b',.8));road.position.y=0.03;g.add(road);for(const x of [-2.7,2.7]){const s=box(0.4,0.06,0.4,M('#f5f6fa'));}
  const post=box(0.2,1.2,0.2,M('#2d3436'));post.position.set(-2.2,0.6,2.2);const arm=new THREE.Group();const a=box(3.4,0.12,0.12,M('#e74c3c'));a.position.x=1.7;for(let i=0;i<4;i++){const s=box(0.4,0.125,0.125,M('#ffffff'));s.position.x=0.4+i*0.85;arm.add(s)}arm.add(a);arm.position.set(-2.2,1.15,2.2);g.add(post,arm);g.userData.arm=arm;return g}
 function station(){const g=add(new THREE.Group());const pf=box(3,0.9,18,M('#dfe6e9',.7));pf.position.set(3.2,0.45,-6);const roof=box(3.2,0.15,14,M('#e17055',.6));roof.position.set(3.2,3.5,-6);g.add(pf,roof);for(let z=0;z<14;z+=3.5){const p=box(0.15,2.6,0.15,M('#636e72'));p.position.set(2.2,2.2,-12+z);g.add(p)}return g}
 // meteran lebar rel (dua panah + teks di layar ditangani ov)
 function gaugeBar(g,col='#f1c40f'){const m=add(new THREE.Group());const b=box(g,0.05,0.05,M(col,.3,{emissive:col,emissiveIntensity:.6}));m.add(b);for(const x of [-g/2,g/2]){const e=box(0.05,0.25,0.05,M(col,.3,{emissive:col,emissiveIntensity:.6}));e.position.x=x;m.add(e)}return m}
 const coins=B.burst(80,'#f1c40f',0.06),dust=B.burst(60,'#b2bec3',0.06),smoke=B.burst(60,'#dfe6e9',0.1);
 const near=B.near;
 return {B,Bk,M,box,o,track,curvyTrack,loco,coach,wagon,trainSet,whoosh,hills,viaduct,crossing,station,gaugeBar,coins,dust,smoke,near};
}
