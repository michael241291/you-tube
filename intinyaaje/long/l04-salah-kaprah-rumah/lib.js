// Pustaka objek 3D bersama untuk video panjang l04 "5 Salah Kaprah di Rumah" (landscape 1920x1080)
export function makeLib(K){
 const {THREE,add,lerp,ez,cl,rnd,pill,txt,C,X,W,H,fin}=K;
 const o=new THREE.Object3D();
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 // ruangan: lantai keramik, dinding belakang & samping, jendela, pintu
 function room({wall='#e9dcc7',floorC='#cfc6b8',win=true,door=false}={}){const g=add(new THREE.Group());
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,10),M(floorC,.8));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
  const tile=new THREE.GridHelper(10,25,'#b3aa9c','#b3aa9c');tile.position.y=0.002;g.add(tile);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(10,4),M(wall,.95));bw.position.set(0,2,-1.6);bw.receiveShadow=true;g.add(bw);
  const lw=new THREE.Mesh(new THREE.PlaneGeometry(6,4),M(wall,.95));lw.position.set(-3,2,1.4);lw.rotation.y=Math.PI/2;g.add(lw);
  let winG=null,doorG=null;
  if(win){winG=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.9,0.06),M('#8a5a36'));const gl=new THREE.Mesh(new THREE.PlaneGeometry(0.95,0.75),new THREE.MeshBasicMaterial({color:'#bfe3ff'}));gl.position.z=0.035;winG.add(fr,gl);
   const sash=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.76,0.04),new THREE.MeshPhysicalMaterial({color:'#dff2ff',transparent:true,opacity:.5,roughness:.1}));sash.position.set(-0.24,0,0.06);winG.add(sash);winG.userData.sash=sash;winG.position.set(1.2,1.7,-1.57);g.add(winG)}
  if(door){doorG=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(0.95,2.05,0.05),M('#6e4a2e'));fr.position.set(0,1.025,0);const hinge=new THREE.Group();hinge.position.set(-0.43,0,0.04);const leaf=new THREE.Mesh(new THREE.BoxGeometry(0.86,1.98,0.04),M('#a8754a'));leaf.position.set(0.43,0.99,0);hinge.add(leaf);const gap=new THREE.Mesh(new THREE.PlaneGeometry(0.86,1.98),new THREE.MeshBasicMaterial({color:'#cfeaff'}));gap.position.set(0,0.99,0.03);doorG.add(fr,gap,hinge);doorG.userData.hinge=hinge;doorG.position.set(-1.6,0,-1.57);g.add(doorG)}
  g.userData={winG,doorG};return g}
 const openWin=(r,k)=>{const w=r.userData.winG;if(w)w.userData.sash.position.x=-0.24+0.48*k};
 const openDoor=(r,k)=>{const d=r.userData.doorG;if(d)d.userData.hinge.rotation.y=-k*1.4};
 // meja dapur
 function counter(x=0,w=2.2){const g=add(new THREE.Group());const b=new THREE.Mesh(new THREE.BoxGeometry(w,0.85,0.7),M('#7b5a3e',.7));b.position.y=0.425;b.castShadow=b.receiveShadow=true;const top=new THREE.Mesh(new THREE.BoxGeometry(w+0.05,0.05,0.75),M('#3f4650',.35,.2));top.position.y=0.875;top.receiveShadow=true;g.add(b,top);g.position.x=x;return g}
 // kompor 2 tungku
 function stove(){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.1,0.42),M('#20242b',.35,.5));body.position.y=0.05;body.castShadow=true;g.add(body);
  const flames=[];for(const bx of [-0.18,0.18]){const bur=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.08,0.03,24),M('#555',.3,.7));bur.position.set(bx,0.115,0);g.add(bur);
   for(let i=0;i<10;i++){const fl=new THREE.Mesh(new THREE.ConeGeometry(0.013,0.06,6),new THREE.MeshBasicMaterial({color:'#4aa8ff',transparent:true,opacity:.85}));const a=i/10*6.28;fl.position.set(bx+0.065*Math.cos(a),0.15,0.065*Math.sin(a));g.add(fl);flames.push(fl)}}
  for(const kx of [-0.18,0.18]){const kn=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.03,16),M('#ddd'));kn.rotation.x=Math.PI/2;kn.position.set(kx,0.05,0.22);g.add(kn)}
  g.userData.flames=flames;return g}
 const stoveFlame=(s,t,on,side=null)=>s.userData.flames.forEach((f,i)=>{const sd=i<10?0:1;f.visible=on&&(side===null||side===sd);f.scale.y=0.8+0.3*Math.sin(t*22+i)});
 // wajan + minyak
 function wok(){const g=new THREE.Group();const pts=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;pts.push(new THREE.Vector2(0.001+Math.sin(a)*0.2,0.12-Math.cos(a)*0.12))}
  const body=new THREE.Mesh(new THREE.LatheGeometry(pts,40),M('#1d1f23',.45,.6,{side:THREE.DoubleSide}));body.castShadow=true;g.add(body);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.014,0.32,10),M('#2a1a10',.6));h.rotation.z=Math.PI/2;h.position.set(0.34,0.11,0);g.add(h);
  const oil=new THREE.Mesh(new THREE.CircleGeometry(0.155,40),M('#e2a019',.15,0,{emissive:'#7a4a00',emissiveIntensity:.4}));oil.rotation.x=-Math.PI/2;oil.position.y=0.05;g.add(oil);g.userData.oil=oil;return g}
 // api: partikel bola aditif
 function fireFx(N=220){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,depthWrite:false}),N);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);add(m);
  const c1=new THREE.Color('#ffe08a'),c2=new THREE.Color('#ff7a1a'),c3=new THREE.Color('#c2280f'),cc=new THREE.Color();
  m.userData.run=(t,{pos=[0,0,0],k=1,h=0.5,r=0.15,burst=0}={})=>{for(let i=0;i<N;i++){const u=(t*(1.2+burst)+rnd(i*3+1))%1;const a=rnd(i*5+2)*6.28;const rr=r*(0.3+rnd(i*7+3))*(1+u*(0.4+burst*3));
   o.position.set(pos[0]+Math.cos(a)*rr+0.03*Math.sin(t*9+i),pos[1]+u*h*(1+burst*2.2),pos[2]+Math.sin(a)*rr);o.scale.setScalar(k*(1.4-u)*(0.8+rnd(i)*0.8)*(1+burst*1.5));o.updateMatrix();m.setMatrixAt(i,o.matrix);
   cc.copy(c1).lerp(c2,cl(u*1.6)).lerp(c3,cl(u*2-1));m.setColorAt(i,cc)}m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true};return m}
 // gumpalan gas / uap / asap: bola transparan
 function cloud(N,color,{size=0.04,op=.5,add_=false}={}){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(size,10,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false,blending:add_?THREE.AdditiveBlending:THREE.NormalBlending}),N);add(m);return m}
 function cloudRun(m,f){const N=m.count;for(let i=0;i<N;i++){const r=f(i,o);if(r===false)o.scale.setScalar(0);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true}
 // tabung elpiji 3 kg (melon)
 function lpg(){const g=new THREE.Group();const prof=[[0,0],[0.2,0],[0.26,0.03],[0.3,0.12],[0.32,0.28],[0.3,0.44],[0.25,0.54],[0.14,0.6],[0.07,0.62],[0,0.62]].map(p=>new THREE.Vector2(p[0],p[1]));
  const sh=new THREE.Mesh(new THREE.LatheGeometry(prof,48),M('#3fa34d',.35,.2));sh.castShadow=true;g.add(sh);
  const foot=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.24,0.06,32,1,true),M('#3fa34d',.4,.2,{side:THREE.DoubleSide}));foot.position.y=0.02;g.add(foot);
  const collar=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.12,24,1,true),M('#3fa34d',.4,.2,{side:THREE.DoubleSide}));collar.position.y=0.66;g.add(collar);
  const valve=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.06,16),M('#c9a227',.3,.8));valve.position.y=0.64;g.add(valve);
  const reg=new THREE.Group();const rb=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.07,20),M('#d7dbe0',.3,.6));const rk=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.03,0.04),M('#c62828',.5));rk.position.set(0.06,0.02,0);reg.add(rb,rk);reg.position.y=0.7;g.add(reg);g.userData.reg=reg;
  g.scale.setScalar(0.75);return g}
 // stopkontak dinding + kontak T + steker
 function socketWall(){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.16,0.03),M('#f6f6f2',.4));g.add(p);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.02,24),M('#e2e2dc',.5));c.rotation.x=Math.PI/2;c.position.z=0.02;g.add(c);return g}
 function tPlug(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.11,0.11),M('#fbfbf7',.4));g.add(b);for(const [ax,ay,az,rx,ry] of [[0.056,0,0,0,Math.PI/2],[-0.056,0,0,0,-Math.PI/2],[0,0,0.056,0,0]]){const s=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.004,20),M('#e8e8e2',.5));s.rotation.set(Math.PI/2,0,0);if(ry)s.rotation.set(0,0,Math.PI/2);s.position.set(ax,ay,az);g.add(s)}return g}
 function plug(col='#2b2b2b'){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,0.07,20),M(col,.5));b.rotation.x=Math.PI/2;g.add(b);return g}
 // botol pembersih
 function bottle(col='#ffffff',cap='#1e6fd9',h=0.32){const g=new THREE.Group();const pts=[[0,0],[0.07,0],[0.075,0.02],[0.075,h*0.7],[0.05,h*0.85],[0.025,h*0.9],[0.025,h],[0,h]].map(p=>new THREE.Vector2(p[0],p[1]));const b=new THREE.Mesh(new THREE.LatheGeometry(pts,32),M(col,.35));b.castShadow=true;g.add(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.05,20),M(cap,.4));c.position.y=h+0.02;g.add(c);
  const lab=new THREE.Mesh(new THREE.CylinderGeometry(0.0765,0.0765,h*0.35,32,1,true),M(cap,.5,0,{side:THREE.DoubleSide}));lab.position.y=h*0.35;g.add(lab);return g}
 // genset
 function genset(){const g=new THREE.Group();const fm=M('#222',.4,.6);for(const [x,z] of [[-0.3,-0.2],[0.3,-0.2],[-0.3,0.2],[0.3,0.2]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.5,8),fm);p.position.set(x,0.25,z);g.add(p)}
  for(const y of [0.02,0.49])for(const z of [-0.2,0.2]){const r=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.6,8),fm);r.rotation.z=Math.PI/2;r.position.set(0,y,z);g.add(r)}
  const tank=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.14,0.34),M('#e0a32b',.4));tank.position.y=0.42;g.add(tank);const eng=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.25,0.3),M('#6b7078',.4,.5));eng.position.set(-0.1,0.18,0);g.add(eng);
  const alt=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.2,24),M('#e0a32b',.4));alt.rotation.z=Math.PI/2;alt.position.set(0.17,0.17,0);g.add(alt);
  const muf=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.14,16),M('#3a3a3a',.5,.6));muf.rotation.x=Math.PI/2;muf.position.set(-0.22,0.3,0.24);g.add(muf);g.userData.exhaust=new THREE.Vector3(-0.22,0.3,0.33);g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
 // judul bab
 function chapterTitle(t,t0,n,title,col=C.YEL){const a=fin(t,t0+0.1,.35)*(1-fin(t,t0+3.4,.4));if(a<=0)return;X.save();X.globalAlpha=a*0.55;X.fillStyle='#000';X.fillRect(0,0,W,H);X.restore();
  pill(n?`SALAH KAPRAH #${n}`:'5 SALAH KAPRAH',W/2,H/2-90,34,col,'#111',a);txt(title,W/2,H/2+10,82,'#fff',{a})}
 // ikon X merah / centang hijau
 function mark(ok,x,y,s,a){if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle=ok?C.GRN:C.RED;X.beginPath();X.arc(x,y,s,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=s*0.22;X.lineCap='round';X.beginPath();if(ok){X.moveTo(x-s*.45,y);X.lineTo(x-s*.1,y+s*.38);X.lineTo(x+s*.5,y-s*.4)}else{X.moveTo(x-s*.4,y-s*.4);X.lineTo(x+s*.4,y+s*.4);X.moveTo(x+s*.4,y-s*.4);X.lineTo(x-s*.4,y+s*.4)}X.stroke();X.restore()}
 return {o,M,room,openWin,openDoor,counter,stove,stoveFlame,wok,fireFx,cloud,cloudRun,lpg,socketWall,tPlug,plug,bottle,genset,chapterTitle,mark};
}
