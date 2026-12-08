// e61 HP narik petir? — klip petir asli di detik 0, lalu lapangan 3D: petir nyamber benda tertinggi, HP bukan penyebab
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 S.background=new THREE.Color('#1c2536');sun.intensity=0.9;sun.color.set('#c8d6ff');sun.position.set(-2,5,3);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:0.5,far:20});
 const hemi=new THREE.HemisphereLight('#9fb4ff','#1b2a1b',0.6);S.add(hemi);
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const grass=add(new THREE.Mesh(new THREE.PlaneGeometry(40,40),M('#2f5a2c',.95)));grass.rotation.x=-Math.PI/2;grass.receiveShadow=true;
 // pohon, tiang, orang
 const tree=add(new THREE.Group());{const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.18,2.4,12),M('#5a3d26',.9));tr.position.y=1.2;const f1=new THREE.Mesh(new THREE.SphereGeometry(1.0,20,14),M('#24562a',.9));f1.position.y=2.9;f1.scale.y=0.85;const f2=new THREE.Mesh(new THREE.SphereGeometry(0.7,16,12),M('#2c6631',.9));f2.position.set(0.5,2.5,0.3);tree.add(tr,f1,f2);tree.traverse(m=>{if(m.isMesh)m.castShadow=true});tree.position.set(-1.7,0,-1.5)}
 const pole=add(new THREE.Group());{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.08,4.2,10),M('#9aa0a8',.5,.4));p.position.y=2.1;const cb=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.06,0.06),M('#9aa0a8',.5,.4));cb.position.y=3.9;pole.add(p,cb);pole.position.set(1.7,0,-2.4)}
 function person(col){const g=new THREE.Group();const m=M(col,.6),sk=M('#c58c62',.6);const cap=(r,h,x,y,mat=m)=>{const c=new THREE.Mesh(new THREE.CapsuleGeometry(r,h,6,12),mat);c.position.set(x,y,0);c.castShadow=true;g.add(c);return c};
  cap(0.07,0.7,-0.09,0.45,M('#2b3a55',.7));cap(0.07,0.7,0.09,0.45,M('#2b3a55',.7));cap(0.17,0.45,0,1.15);const aL=cap(0.05,0.55,-0.24,1.15,sk);const aR=cap(0.05,0.4,0.2,1.2,sk);aR.rotation.x=-1.0;aR.position.set(0.2,1.25,0.15);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,14),sk);h.position.y=1.62;h.castShadow=true;g.add(h);const ph=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.14,0.01),M('#111',.3,0,{emissive:'#7fb4ff',emissiveIntensity:.8}));ph.position.set(0.2,1.38,0.32);ph.rotation.x=-0.6;g.add(ph);g.userData.phone=ph;return g}
 const man=add(person('#d35400'));man.position.set(0.3,0,0);
 const man2=add(person('#2e86de'));man2.position.set(-1.8,0,-0.9);
 // rumah + mobil kecil
 const house=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.6,1.6),M('#d9c7a6',.8));b.position.y=0.8;const r=new THREE.Mesh(new THREE.ConeGeometry(1.6,0.9,4),M('#8b3a2a',.7));r.rotation.y=Math.PI/4;r.position.y=2.05;const d=new THREE.Mesh(new THREE.PlaneGeometry(0.5,1.0),new THREE.MeshBasicMaterial({color:'#ffd27a'}));d.position.set(0,0.5,0.81);house.add(b,r,d);house.position.set(-3.0,0,-3.6);house.traverse(m=>{if(m.isMesh)m.castShadow=true})}
 const car=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.45,0.85),M('#c0392b',.3,.3));b.position.y=0.42;const t=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.38,0.8),M('#a8c8e8',.1,.2));t.position.set(-0.1,0.83,0);car.add(b,t);for(const x of [-0.6,0.6])for(const z of [-0.43,0.43]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.12,20),M('#111',.8));w.rotation.x=Math.PI/2;w.position.set(x,0.2,z);car.add(w)}car.position.set(2.0,0,0.2);car.rotation.y=-0.4;car.traverse(m=>{if(m.isMesh)m.castShadow=true})}
 // hujan
 const NR=500,rain=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.004,0.004,0.25,4),new THREE.MeshBasicMaterial({color:'#b8c8ff',transparent:true,opacity:.45}),NR);add(rain);const o=new THREE.Object3D();
 function rainRun(t,cx=0,cz=0){for(let i=0;i<NR;i++){const u=(t*1.4+rnd(i))%1;o.position.set(cx+(rnd(i*3)-.5)*9,6*(1-u),cz+(rnd(i*7)-.5)*7);o.rotation.z=0.12;o.updateMatrix();rain.setMatrixAt(i,o.matrix)}rain.instanceMatrix.needsUpdate=true}
 // petir: tabung zigzag (cache per target)
 const boltM=new THREE.MeshBasicMaterial({color:'#f2f6ff'}),glowM=new THREE.MeshBasicMaterial({color:'#7aa2ff',transparent:true,opacity:.35,depthWrite:false});
 const bolts={};function bolt(key,to,seed){if(!bolts[key]){const pts=[];const top=new THREE.Vector3(to.x+(rnd(seed)-.5)*3,9,to.z-1);for(let i=0;i<=14;i++){const k=i/14;const p=top.clone().lerp(to,k);if(i>0&&i<14){p.x+=(rnd(seed+i*3)-.5)*0.9*(1-k*0.6);p.z+=(rnd(seed+i*5)-.5)*0.5}pts.push(p)}
  const cu=new THREE.CatmullRomCurve3(pts,false,'catmullrom',0.1);const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TubeGeometry(cu,80,0.035,6,false),boltM),new THREE.Mesh(new THREE.TubeGeometry(cu,80,0.12,6,false),glowM));bolts[key]=add(g)}return bolts[key]}
 const boltL=new THREE.PointLight('#cfdcff',0,30);S.add(boltL);
 let flash=0;function strike(t,ts,key,to,seed){const lt=t-ts;const on=lt>=0&&lt<0.45&&(lt<0.12||(lt>0.2&&lt<0.32));const b=bolt(key,to,seed);b.visible=on;if(on){boltL.position.set(to.x,to.y+1.5,to.z+1);boltL.intensity=60;flash=Math.max(flash,lt<0.12?0.6:0.35)}return on}
 // HP + gelombang sinyal (close-up)
 const phoneG=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.74,0.04),M('#15171c',.3,.4));const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.32,0.66),new THREE.MeshBasicMaterial({color:'#2d5fa8'}));sc.position.z=0.021;phoneG.add(b,sc);phoneG.position.set(0,1.3,0)}
 const waves=add(new THREE.Group());for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.012,6,48,Math.PI*0.6),new THREE.MeshBasicMaterial({color:'#7fd3ff',transparent:true,opacity:.6}));r.rotation.z=Math.PI*0.2;waves.add(r)}waves.position.set(0,1.75,0);
 const waveRun=(t,k)=>waves.children.forEach((r,i)=>{const u=(t*0.6+i/4)%1;r.scale.setScalar(0.1+u*0.5*k);r.material.opacity=0.7*(1-u)});
 const tKata=T('katanya'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tPetir=T('petir nyari'),tSinyal=T('sinyal hp'),tOrang=T('orang kesambar'),tJadi=WT(I('jadi hp'));
 const field=(t)=>{show(grass,tree,pole,man,rain,house,car);Object.values(bolts).forEach(b=>b.visible=false);boltL.intensity=0;flash=0;rainRun(t);man.position.set(0.3,0,0);man2.visible=false};
 const VF=()=>look([0.5,2.6,6.5],[0,2.2,-1],1.75);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const fl=()=>{if(flash>0){X.fillStyle=`rgba(230,238,255,${flash})`;X.fillRect(0,0,W,H)}};
 const TOP=v=>new THREE.Vector3(...v);
 const scenes=[
  {t0:0,noFlash:true,clip:true,ov:t=>{}},
  {t0:2.4,d3:(t,lt)=>{show(phoneG,waves);Object.values(bolts).forEach(b=>b.visible=false);flash=0;waveRun(t,1);phoneG.rotation.y=0.3*Math.sin(t);strike(t,tKata+0.9,'ph',TOP([0,1.68,0]),11);look([0,1.4,1.6],[0,1.4,0],2.6)},ov:t=>{fl();P('KATANYA: HP NARIK PETIR',520,32,C.DARK,'#fff',fin(t,tKata));txt('?',W/2+260,760,140,C.YEL,{a:fin(t,T('narik')-.1)})}},
  {t0:tAda,d3:(t,lt)=>{field(t);man.position.set(0,0,1.5);look([0.6,1.6,4.2],[0,1.3,1.2],1.5)},ov:t=>{P('ADA JUGA YANG BILANG: MITOS',520,30,C.DARK,'#fff',fin(t,tAda));if(t>T('santai')-.2)P('SANTAI AJA',610,32,C.GRN,'#06210f',fin(t,T('santai')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{field(t);VF()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tPetir,d3:(t,lt)=>{field(t);strike(t,T('pohon')-0.05,'tr',TOP([-1.7,3.6,-1.5]),3);strike(t,T('tiang')-0.05,'po',TOP([1.7,4.2,-2.4]),7);strike(t,T('orang yang')+0.25,'mn',TOP([0.3,1.75,0]),5);VF()},ov:t=>{fl();P('JALAN TERCEPAT KE TANAH',520,30,C.DARK,'#fff',fin(t,tPetir+.3));if(t>T('benda paling')-.2)P('BENDA PALING TINGGI',610,32,C.YEL,'#111',fin(t,T('benda paling')-.2))}},
  {t0:tSinyal,d3:(t,lt)=>{show(phoneG,waves);Object.values(bolts).forEach(b=>b.visible=false);flash=0;waveRun(t,0.5);phoneG.rotation.y=0.2;look([0,1.4,1.6],[0,1.4,0],2.6)},ov:t=>{P('SINYAL HP',520,32,C.DARK,'#fff',fin(t,tSinyal));if(t>T('terlalu lemah')-.2)P('TERLALU LEMAH BUAT NARIK PETIR',610,30,C.BLU,'#06121f',fin(t,T('terlalu lemah')-.2))}},
  {t0:tOrang,d3:(t,lt)=>{field(t);const tb=T('berteduh');if(t<tb-0.2){man.position.set(0.3,0,0);strike(t,T('tempat terbuka')-0.1,'mn',TOP([0.3,1.75,0]),5)}else{man.position.set(-1.2,0,-1.0);strike(t,T('bawah pohon')-0.05,'tr',TOP([-1.7,3.6,-1.5]),3)}VF()},ov:t=>{fl();P('BUKAN KARENA HP-NYA',520,30,C.DARK,'#fff',fin(t,tOrang));if(t>T('tempat terbuka')-.2)P('TEMPAT TERBUKA',610,32,C.RED,'#fff',fin(t,T('tempat terbuka')-.2));if(t>T('berteduh')-.2)P('BERTEDUH DI BAWAH POHON',700,30,C.RED,'#fff',fin(t,T('berteduh')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{field(t);const m=ez((t-T('masuk ke'))/1.4);man.position.set(lerp(0.3,1.6,m),0,lerp(0,0.4,m));man.visible=m<0.97;look([1.0,2.4,6.0],[0.6,1.6,-0.6],1.7)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['HP NGGAK NARIK PETIR','BAHAYANYA: DI TEMPAT TERBUKA','MASUK RUMAH/MOBIL, JAUHI POHON'],hook:{lines:['HUJAN PETIR,','HP NARIK PETIR?'],t1:2.4},clips:[{t0:0,t1:2.45,src:'clip/v28067.mp4',ss:0.2}]};
}
