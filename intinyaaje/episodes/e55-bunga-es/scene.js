// e55 Bunga es di freezer — uap air dari udara dapur masuk saat pintu dibuka, membeku di dinding dingin; karet pintu & makanan panas; es jadi selimut, freezer kerja keras
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p4743231','p5219982'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#f0dcc4');
 Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});sun.position.set(2,4,4);
 const o=new THREE.Object3D();
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshStandardMaterial({color:'#d9b996',roughness:.9})));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const wallB=add(new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshStandardMaterial({color:'#f3e3cf',roughness:.95})));wallB.position.set(0,3,-1.2);
 // kulkas
 const fr=add(new THREE.Group());const bodyM=new THREE.MeshStandardMaterial({color:'#7fb6d6',roughness:.35,metalness:.1});
 const body=new THREE.Mesh(new THREE.BoxGeometry(0.95,1.3,0.75),bodyM);body.position.y=0.65;body.castShadow=true;fr.add(body);
 const H0=1.3,FH=0.55,FW=0.95,FD=0.75,th=0.05;// freezer di atas
 const fz=new THREE.Group();fz.position.y=H0;fr.add(fz);
 const panel=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),bodyM);m.position.set(x,y,z);m.castShadow=true;fz.add(m);return m};
 panel(FW,th,FD,0,th/2,0);panel(FW,th,FD,0,FH-th/2,0);panel(th,FH,FD,-FW/2+th/2,FH/2,0);panel(th,FH,FD,FW/2-th/2,FH/2,0);panel(FW,FH,th,0,FH/2,-FD/2+th/2);
 const innerM=new THREE.MeshStandardMaterial({color:'#dfe9f2',roughness:.6});const inner=new THREE.Mesh(new THREE.BoxGeometry(FW-2*th,FH-2*th,FD-th),new THREE.MeshStandardMaterial({color:'#dfe9f2',roughness:.6,side:THREE.BackSide}));inner.position.set(0,FH/2,th/2);fz.add(inner);
 // pintu freezer (engsel kiri)
 const hinge=new THREE.Group();hinge.position.set(-FW/2,FH/2,FD/2);fz.add(hinge);const door=new THREE.Mesh(new THREE.BoxGeometry(FW,FH,0.05),bodyM);door.position.set(FW/2,0,0.025);door.castShadow=true;hinge.add(door);
 const handle=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.25,0.04),new THREE.MeshStandardMaterial({color:'#e8edf2',metalness:.7,roughness:.3}));handle.position.set(FW-0.08,0,0.06);hinge.add(handle);
 const gasket=new THREE.Mesh(new THREE.TorusGeometry(0.36,0.012,6,4),new THREE.MeshStandardMaterial({color:'#333',emissive:'#ff2a2a',emissiveIntensity:0}));gasket.rotation.z=Math.PI/4;gasket.scale.set(1.25,0.7,1);gasket.position.set(FW/2,0,-0.005);hinge.add(gasket);
 const bodyDoor=new THREE.Mesh(new THREE.BoxGeometry(FW,1.25,0.05),bodyM);bodyDoor.position.set(0,0.65,FD/2+0.025);fr.add(bodyDoor);
 const setDoor=k=>{hinge.rotation.y=-k*1.9};
 // lapisan bunga es: kulit tebal + kristal
 const frostM=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.9,transparent:true,opacity:.95});
 const fl=[];const fpanel=(w,h,d,x,y,z,ax)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),frostM);m.position.set(x,y,z);m.userData={ax,base:m.position.clone()};fz.add(m);fl.push(m)};
 fpanel(FW-2*th,0.01,FD-th,0,th,th/2,'y');fpanel(FW-2*th,0.01,FD-th,0,FH-th,th/2,'-y');fpanel(0.01,FH-2*th,FD-th,-FW/2+th,FH/2,th/2,'x');fpanel(0.01,FH-2*th,FD-th,FW/2-th,FH/2,th/2,'-x');fpanel(FW-2*th,FH-2*th,0.01,0,FH/2,-FD/2+th,'z');
 const NC=260,cry=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.018),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.3}),NC);fz.add(cry);
 function frost(k){const d=k*0.07;fl.forEach(m=>{const {ax,base}=m.userData;m.visible=k>0.01;const s=Math.max(d,0.001)/0.01;if(ax==='y'||ax==='-y'){m.scale.y=s;m.position.y=base.y+(ax==='y'?1:-1)*d/2}else if(ax==='x'||ax==='-x'){m.scale.x=s;m.position.x=base.x+(ax==='x'?1:-1)*d/2}else{m.scale.z=s;m.position.z=base.z+d/2}});
  for(let i=0;i<NC;i++){const f=Math.floor(rnd(i*3+1)*5);const a=rnd(i*5+2),b=rnd(i*7+3);const iw=FW-2*th,ih=FH-2*th,id=FD-th;let p;
   if(f===0)p=[(a-.5)*iw,th+d,th/2+(b-.5)*id];else if(f===1)p=[(a-.5)*iw,FH-th-d,th/2+(b-.5)*id];else if(f===2)p=[-FW/2+th+d,th+a*ih,th/2+(b-.5)*id];else if(f===3)p=[FW/2-th-d,th+a*ih,th/2+(b-.5)*id];else p=[(a-.5)*iw,th+b*ih,-FD/2+th+d];
   o.position.set(...p);o.rotation.set(a*6,b*6,0);o.scale.setScalar(k>0.02?(0.6+rnd(i)*1.2)*Math.min(1,k*3):0);o.updateMatrix();cry.setMatrixAt(i,o.matrix)}cry.instanceMatrix.needsUpdate=true}
 // makanan beku
 const food=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.12,0.22),new THREE.MeshStandardMaterial({color:'#d9534f',roughness:.6}));food.position.set(0.12,th+0.14,0.02);fz.add(food);
 // uap air (udara dapur)
 const NV=140,vap=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.016,8,6),new THREE.MeshBasicMaterial({color:'#4fb3ff',transparent:true,opacity:.85}),NV));
 function vapor(t,inflow){for(let i=0;i<NV;i++){const u=(t*0.25+rnd(i*3+1))%1;let x,y,z;const enter=rnd(i*7+2)<inflow;
  if(enter){const sx=(rnd(i*5+3)-.5)*1.4,sy=1.1+rnd(i*11+4)*0.9,sz=1.2;const tx=(rnd(i*13+5)-.5)*0.7,ty=H0+0.08+rnd(i*17+6)*0.4,tz=-0.15+(rnd(i*19+7)-.5)*0.4;x=lerp(sx,tx,u);y=lerp(sy,ty,u);z=lerp(sz,tz,u);o.scale.setScalar(u<0.9?1:0)}
  else{x=(rnd(i*5+3)-.5)*2.4+0.1*Math.sin(t+i);y=0.4+rnd(i*11+4)*2.0+0.08*Math.sin(t*0.7+i*2);z=0.5+rnd(i*13+5)*1.2;o.scale.setScalar(1)}
  o.position.set(x,y,z);o.updateMatrix();vap.setMatrixAt(i,o.matrix)}vap.instanceMatrix.needsUpdate=true}
 // panci panas beruap
 const pot=add(new THREE.Group());const pm=new THREE.MeshStandardMaterial({color:'#b8bec6',metalness:.8,roughness:.3});const pb=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.11,0.12,24),pm);pot.add(pb);
 const NStm=40,stm=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.6,depthWrite:false}),NStm);pot.add(stm);
 function steam(t){for(let i=0;i<NStm;i++){const u=(t*0.4+rnd(i*3+1))%1;o.position.set((rnd(i*5)-.5)*0.15+0.05*Math.sin(t*2+i),0.07+u*0.4,(rnd(i*7)-.5)*0.15);o.scale.setScalar(0.6+u*1.5);o.updateMatrix();stm.setMatrixAt(i,o.matrix)}stm.instanceMatrix.needsUpdate=true}
 // panah dingin dari dinding ke makanan
 const arrows=[];const aM=new THREE.MeshBasicMaterial({color:'#2f7fd1',transparent:true,opacity:1});
 for(const [x,y,z,ry] of [[-0.3,0.27,0.0,-Math.PI/2],[0,0.42,-0.15,0],[0.35,0.3,0.0,Math.PI/2]]){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.12,8),aM);s.rotation.z=Math.PI/2;s.position.x=-0.06;const h=new THREE.Mesh(new THREE.ConeGeometry(0.03,0.06,10),aM);h.rotation.z=-Math.PI/2;h.position.x=0.03;g.add(s,h);g.position.set(x,y,z);g.rotation.set(0,0,ry===0?-Math.PI/2:0);if(ry===Math.PI/2)g.rotation.y=Math.PI;fz.add(g);arrows.push(g)}
 const setArrows=(v,k)=>{arrows.forEach(a=>a.visible=v);aM.opacity=k};
 const reset=()=>{setDoor(0);frost(0);setArrows(false,1);gasket.material.emissiveIntensity=0;vapor(0,0)};
 function counter(cx,cy,n,a){X.save();X.globalAlpha=a;X.fillStyle='rgba(20,24,32,.9)';X.beginPath();X.roundRect(cx-150,cy-50,300,100,24);X.fill();X.fillStyle='#fff';X.font='800 44px Poppins, sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('BUKA ×'+n,cx,cy+2);X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tUdara=T('udara di dapur'),tSetiap=T('setiap kali'),tUap=T('uap airnya'),tMakin=T('makin sering'),tKaret=T('karet pintu'),tLapis=T('lapisan es'),tJadi=WT(I('jadi bunga es'));
 const VW=()=>look([1.0,1.7,2.6],[0,1.3,0],2.3);
 const VI=()=>look([0.45,1.8,1.5],[0,1.66,0],2.0);
 const scenes=[
  {t0:0,photo:'p4743231',ov:t=>pill('BUNGA ES TEBAL',W/2,520,34,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{reset();show(fr,floor,wallB);setDoor(1);frost(1);VI()},ov:t=>pill('KATA ORANG: TANDA DINGIN MAKSIMAL',W/2,520,26,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p5219982',ov:t=>pill('KATA LAINNYA: KULKAS RUSAK',W/2,520,30,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{reset();show(fr,floor,wallB);VW()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#1f6fc0',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tUdara,d3:(t,lt)=>{reset();show(fr,floor,wallB,vap);vapor(t,0);VW()},ov:t=>{pill('UDARA DAPUR: HANGAT & LEMBAP',W/2,520,28,C.DARK,'#fff',fin(t,tUdara+.2));if(t>T('penuh uap')-.3)pill('PENUH UAP AIR',W/2,610,32,C.BLU,'#06121f',fin(t,T('penuh uap')-.3))}},
  {t0:tSetiap,d3:(t,lt)=>{reset();show(fr,floor,wallB,vap);setDoor(ez(lt/0.8));vapor(t,0.7*ez((lt-0.5)/0.8));VW()},ov:t=>pill('PINTU DIBUKA → UDARA MASUK',W/2,520,30,C.DARK,'#fff',fin(t,tSetiap+.2))},
  {t0:tUap,d3:(t,lt)=>{reset();show(fr,floor,wallB,vap);setDoor(1);vapor(t,0.9);frost(0.25*ez(lt/3));VI()},ov:t=>{pill('KETEMU DINDING SANGAT DINGIN',W/2,520,28,C.BLU,'#06121f',fin(t,tUap+.2));if(t>T('kristal es')-.4)pill('MEMBEKU JADI KRISTAL ES',W/2,610,30,C.DARK,'#fff',fin(t,T('kristal es')-.4))}},
  {t0:tMakin,d3:(t,lt)=>{reset();show(fr,floor,wallB,vap);const cyc=(lt%1.4)/1.4;setDoor(Math.sin(cyc*Math.PI));vapor(t,0.6);frost(0.25+0.6*ez(lt/(tKaret-tMakin)));VI()},ov:t=>{pill('MAKIN SERING & LAMA DIBUKA',W/2,520,28,C.DARK,'#fff',fin(t,tMakin+.2));counter(W/2,1150,1+Math.floor((t-tMakin)/1.4),fin(t,tMakin+.3))}},
  {t0:tKaret,d3:(t,lt)=>{reset();show(fr,floor,wallB,vap,pot);setDoor(0.8);frost(0.85);gasket.material.emissiveIntensity=0.9+0.3*Math.sin(t*6);pot.position.set(0.75,1.35,0.6);steam(t);pot.visible=t>T('makanan panas')-.3;vapor(t,0.3);VW()},ov:t=>{pill('KARET PINTU NGGAK RAPAT',W/2,520,30,C.RED,'#fff',fin(t,tKaret+.1));if(t>T('makanan panas')-.3)pill('MAKANAN PANAS LANGSUNG MASUK',W/2,610,28,C.DARK,'#fff',fin(t,T('makanan panas')-.3))}},
  {t0:tLapis,d3:(t,lt)=>{reset();show(fr,floor,wallB);setDoor(1);frost(1);setArrows(true,lerp(1,0.15,ez((t-T('menghalangi')+.3)/1)));VI()},ov:t=>{pill('ES JADI SELIMUT',W/2,520,34,C.DARK,'#fff',fin(t,tLapis+.2));if(t>T('menghalangi')-.3)pill('DINGIN SUSAH SAMPAI KE MAKANAN',W/2,610,26,C.BLU,'#06121f',fin(t,T('menghalangi')-.3));if(t>T('kerja lebih keras')-.4)pill('FREEZER KERJA LEBIH KERAS',W/2,700,28,C.RED,'#fff',fin(t,T('kerja lebih keras')-.4))}},
  {t0:tJadi,d3:(t,lt)=>{reset();show(fr,floor,wallB);setDoor(0.9);frost(lerp(1,0,ez((t-T('cairkan rutin')+.3)/1.2)));VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['BUNGA ES = UAP AIR MEMBEKU','BUKAN TANDA DINGIN MAKSIMAL','JARANG BUKA PINTU, CAIRKAN RUTIN'],clips:[]};
}
