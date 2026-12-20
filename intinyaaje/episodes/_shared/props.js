// Properti tambahan gaya blocky (e83+): mobil, pohon, petir, air mengalir, gunung, panah, papan angka
export function makeProps(K,B){
 const {THREE,S,add,rnd}=K;const M=B.M,box=B.box;
 const cs=g=>{g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g};
 function car(col='#c0392b'){const g=new THREE.Group();const b=box(1.8,0.45,0.85,M(col,.3,{metalness:.3}));b.position.y=0.42;const t=box(1.0,0.38,0.8,M('#a8c8e8',.1,{metalness:.2}));t.position.set(-0.1,0.83,0);g.add(b,t);
  const wh=[];for(const x of [-0.6,0.6])for(const z of [-0.43,0.43]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.12,20),M('#111',.8));w.rotation.x=Math.PI/2;w.position.set(x,0.2,z);g.add(w);wh.push(w)}
  const air=box(1.6,0.6,0.7,new THREE.MeshStandardMaterial({color:'#dff9fb',transparent:true,opacity:.0,depthWrite:false}));air.position.y=0.62;g.add(air);g.userData={body:b,top:t,air,wh};return cs(g)}
 function tree(){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.18,2.4,12),M('#5a3d26',.9));tr.position.y=1.2;const f1=new THREE.Mesh(new THREE.SphereGeometry(1.0,20,14),M('#24562a',.9));f1.position.y=2.9;f1.scale.y=0.85;const f2=new THREE.Mesh(new THREE.SphereGeometry(0.7,16,12),M('#2c6631',.9));f2.position.set(0.5,2.5,0.3);g.add(tr,f1,f2);return add(cs(g))}
 // petir: tabung zig-zag + cahaya
 const boltM=new THREE.MeshBasicMaterial({color:'#f2f6ff'}),glowM=new THREE.MeshBasicMaterial({color:'#7aa2ff',transparent:true,opacity:.35,depthWrite:false});
 const bolts={};function bolt(key,to,seed,top=9){if(!bolts[key]){const pts=[];const tp=new THREE.Vector3(to.x+(rnd(seed)-.5)*3,top,to.z-1);for(let i=0;i<=14;i++){const k=i/14;const p=tp.clone().lerp(to,k);if(i>0&&i<14){p.x+=(rnd(seed+i*3)-.5)*0.9*(1-k*0.6);p.z+=(rnd(seed+i*5)-.5)*0.5}pts.push(p)}
  const cu=new THREE.CatmullRomCurve3(pts,false,'catmullrom',0.1);const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TubeGeometry(cu,80,0.035,6,false),boltM),new THREE.Mesh(new THREE.TubeGeometry(cu,80,0.12,6,false),glowM));bolts[key]=add(g)}return bolts[key]}
 const boltL=new THREE.PointLight('#cfdcff',0,40);S.add(boltL);
 const st={flash:0};
 function strike(t,ts,key,to,seed,top){const lt=t-ts;const on=lt>=0&&lt<0.45&&(lt<0.12||(lt>0.2&&lt<0.32));const b=bolt(key,to,seed,top);b.visible=on;if(on){boltL.position.set(to.x,to.y+1.5,to.z+1);boltL.intensity=80;st.flash=Math.max(st.flash,lt<0.12?0.6:0.35)}return on}
 function boltsOff(){Object.values(bolts).forEach(b=>b.visible=false);boltL.intensity=0;st.flash=0}
 // air mengalir: lapisan biru transparan + garis buih yang bergerak (arah +x)
 function flow(w=14,d=8,n=160){const g=new THREE.Group();const wat=box(w,1,d,new THREE.MeshStandardMaterial({color:'#7f6a4a',transparent:true,opacity:.72,roughness:.2,metalness:.1,depthWrite:false}));wat.position.y=0.5;g.add(wat);
  const foam=new THREE.InstancedMesh(new THREE.BoxGeometry(0.35,0.012,0.05),new THREE.MeshBasicMaterial({color:'#efe6d2',transparent:true,opacity:.8}),n);g.add(foam);const o=new THREE.Object3D();
  g.userData={wat,foam,h:0.15};g.run=(t,h,sp=1.6)=>{g.userData.h=h;wat.scale.y=Math.max(h,0.001);wat.position.y=h/2;for(let i=0;i<n;i++){const u=((t*sp/w)+rnd(i))%1;o.position.set(-w/2+u*w,h+0.006,(rnd(i*7)-.5)*d*0.95);o.scale.set(0.6+rnd(i*3),1,1);o.updateMatrix();foam.setMatrixAt(i,o.matrix)}foam.instanceMatrix.needsUpdate=true};return add(g)}
 // gunung api blocky
 function volcano(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(4,3.2,7,1,true),M('#5d4037',.9));c.position.y=1.6;const top=new THREE.Mesh(new THREE.CylinderGeometry(0.9,0.9,0.1,7),M('#e74c3c',.5,{emissive:'#ff5e1a',emissiveIntensity:1}));top.position.y=2.75;
  const sea=box(60,0.2,60,M('#1e6f9f',.3));sea.position.y=-0.1;g.add(c,top,sea);return add(cs(g))}
 // panah 3D
 function arrow(col='#ffd23f',len=1){const g=new THREE.Group();const s=box(0.12,len,0.12,M(col,.4,{emissive:col,emissiveIntensity:.25}));s.position.y=len/2;const h=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.35,8),M(col,.4,{emissive:col,emissiveIntensity:.25}));h.position.y=len+0.17;g.add(s,h);return add(g)}
 // batang grafik
 function bar(col){const g=new THREE.Group();const b=box(0.8,1,0.8,M(col,.4));b.position.y=0.5;g.add(b);g.setH=h=>{g.scale.y=Math.max(h,0.001)};return add(g)}

 // latar studio gradien (gaya explainer): bersih, subjek menonjol
 const _grad={};function studio(top='#7fd3e6',bot='#2a8fb0'){const k=top+bot;if(!_grad[k]){const cv=document.createElement('canvas');cv.width=4;cv.height=256;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,4,256);
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;_grad[k]=tx}S.background=_grad[k]}
 // mobil detail: lampu, kaca gelap, bemper, spion, velg
 function carPro(col='#c0392b'){const g=new THREE.Group();const P=M(col,.25,{metalness:.35});const D=M('#1e272e',.15,{metalness:.4});const C=M('#bdc3c7',.3,{metalness:.6});
  const body=box(2.0,0.42,0.9,P);body.position.y=0.45;const hood=box(0.55,0.08,0.86,P);hood.position.set(0.72,0.69,0);const cab=box(1.05,0.4,0.82,P);cab.position.set(-0.12,0.86,0);
  const win=box(1.07,0.28,0.84,D);win.position.set(-0.12,0.88,0);const wsF=box(0.04,0.3,0.78,D);wsF.position.set(0.42,0.86,0);wsF.rotation.z=-0.5;
  const bf=box(0.08,0.16,0.92,C);bf.position.set(1.02,0.34,0);const bb=box(0.08,0.16,0.92,C);bb.position.set(-1.02,0.34,0);
  g.add(body,hood,cab,win,wsF,bf,bb);
  for(const z of [-0.32,0.32]){const hl=box(0.04,0.1,0.18,M('#fff7d6',.2,{emissive:'#fff2b0',emissiveIntensity:1.2}));hl.position.set(1.0,0.52,z);const tl=box(0.04,0.1,0.18,M('#ff3b30',.3,{emissive:'#ff2a1a',emissiveIntensity:.8}));tl.position.set(-1.0,0.52,z);
   const mi=box(0.1,0.08,0.06,P);mi.position.set(0.33,0.78,z*1.5);g.add(hl,tl,mi)}
  const dl=box(0.012,0.3,0.005,D);dl.position.set(-0.05,0.55,0.452);const dl2=dl.clone();dl2.position.z=-0.452;g.add(dl,dl2);
  const wh=[];for(const x of [-0.66,0.66])for(const z of [-0.44,0.44]){const w=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.14,24),M('#111',.85));const r=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.15,12),C);w.add(t,r);w.rotation.x=Math.PI/2;w.position.set(x,0.22,z);g.add(w);wh.push(w)}
  const air=box(1.8,0.6,0.75,new THREE.MeshStandardMaterial({color:'#dff9fb',transparent:true,opacity:0,depthWrite:false}));air.position.y=0.65;g.add(air);
  g.userData={body,win,air,wh};return cs(g)}
 // panggung bundar untuk latar studio
 function podium(col='#f1f2f6',r=3.2){const g=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.02,0.12,48),M(col,.55));g.position.y=-0.06;g.receiveShadow=true;return cs(add(g))}
 // kepala lebih besar untuk close-up ekspresif
 const chibi=(p,s=1.22)=>{p.userData.headG.scale.setScalar(s);return p};
 // tetes keringat / air mata
 function drops(n=10,col='#7ed6ff'){return B.burst(n,col,0.035)}
 return {car,carPro,tree,strike,boltsOff,st,flow,volcano,arrow,bar,cs,studio,chibi,drops,podium};
}
