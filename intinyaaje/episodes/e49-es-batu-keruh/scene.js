// e49 Es batu keruh vs es kristal bening — beku dari luar ke dalam, gelembung terdorong ke tengah; pabrik: beku satu arah + air dialirkan
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p2769457','p8236115'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#123553');
 Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:0.5,far:12});sun.position.set(1.5,4,2.5);
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshStandardMaterial({color:'#1d4a72',roughness:.8})));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const iceM=()=>new THREE.MeshPhysicalMaterial({color:'#eaf6ff',roughness:.06,transmission:.92,thickness:.6,ior:1.31,transparent:true,opacity:.85,clearcoat:1});
 const o=new THREE.Object3D();
 // kubus es: kulit es + inti (air / keruh) + gelembung
 function cube(cloudy){const g=new THREE.Group();const shell=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.6,0.6),iceM());shell.castShadow=true;g.add(shell);const se=new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry),new THREE.LineBasicMaterial({color:'#bfe3ff',transparent:true,opacity:.6}));g.add(se);
  const core=new THREE.Mesh(new THREE.SphereGeometry(0.17,24,16),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:cloudy?.75:0,roughness:1,depthWrite:false}));core.scale.set(1,1.25,1);g.add(core);
  const bub=new THREE.InstancedMesh(new THREE.SphereGeometry(0.012,8,6),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.3}),cloudy?90:0);
  for(let i=0;i<(cloudy?90:0);i++){const r=Math.cbrt(rnd(i))*0.2,a=rnd(i+1)*6.28,b=Math.acos(2*rnd(i+2)-1);o.position.set(r*Math.sin(b)*Math.cos(a),r*Math.cos(b)*1.2,r*Math.sin(b)*Math.sin(a));o.scale.setScalar(0.6+rnd(i+3));o.updateMatrix();bub.setMatrixAt(i,o.matrix)}g.add(bub);g.userData={shell,core};return g}
 const cloudyC=add(cube(true)),clearC=add(cube(false));
 // air dalam gelas (udara terlarut + mineral)
 const glassM=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.05,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false});
 const cup=add(new THREE.Group());const cupB=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.36,1.1,48,1,true),glassM);cupB.position.y=0.55;cup.add(cupB);
 const water=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.355,0.95,48),new THREE.MeshPhysicalMaterial({color:'#9fd3ff',transparent:true,opacity:.35,roughness:.05,depthWrite:false}));water.position.y=0.48;cup.add(water);
 const NA=140,air=new THREE.InstancedMesh(new THREE.SphereGeometry(0.013,8,6),new THREE.MeshStandardMaterial({color:'#ffffff'}),NA);cup.add(air);
 const NM=40,mins=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.016),new THREE.MeshStandardMaterial({color:'#c89b5a'}),NM);cup.add(mins);
 function cupAnim(t,k){for(let i=0;i<NA;i++){const a=rnd(i)*6.28+t*0.2*(rnd(i+5)-.5),r=Math.sqrt(rnd(i+1))*0.33;o.position.set(r*Math.cos(a),0.06+rnd(i+2)*0.85+0.02*Math.sin(t*2+i),r*Math.sin(a));o.scale.setScalar(k*(0.5+rnd(i+3)));o.updateMatrix();air.setMatrixAt(i,o.matrix)}air.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NM;i++){const a=rnd(i+40)*6.28+t*0.15,r=Math.sqrt(rnd(i+41))*0.33;o.position.set(r*Math.cos(a),0.06+rnd(i+42)*0.85,r*Math.sin(a));o.rotation.set(t+i,t*0.7,0);o.scale.setScalar(k);o.updateMatrix();mins.setMatrixAt(i,o.matrix)}mins.instanceMatrix.needsUpdate=true}
 // kubus besar membeku (potongan): kulit es tumbuh ke dalam, air menyusut, gelembung terdorong ke tengah
 const fz=add(new THREE.Group());const F=1.0;
 const fShell=new THREE.Mesh(new THREE.BoxGeometry(F,F,F),new THREE.MeshPhysicalMaterial({color:'#dff2ff',roughness:.1,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));fz.add(fShell);fz.add(new THREE.LineSegments(new THREE.EdgesGeometry(fShell.geometry),new THREE.LineBasicMaterial({color:'#bfe3ff'})));
 const fWater=new THREE.Mesh(new THREE.BoxGeometry(F*0.96,F*0.96,F*0.96),new THREE.MeshPhysicalMaterial({color:'#4fa8ec',transparent:true,opacity:.55,roughness:.05,depthWrite:false}));fz.add(fWater);
 const fEdge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(F*0.96,F*0.96,F*0.96)),new THREE.LineBasicMaterial({color:'#ffffff'}));fz.add(fEdge);
 const NB=220,fBub=new THREE.InstancedMesh(new THREE.SphereGeometry(0.018,8,6),new THREE.MeshStandardMaterial({color:'#ffffff'}),NB);fz.add(fBub);
 const NMm=50,fMin=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.02),new THREE.MeshStandardMaterial({color:'#c89b5a'}),NMm);fz.add(fMin);
 const fCore=new THREE.Mesh(new THREE.SphereGeometry(0.2,24,16),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));fz.add(fCore);
 // s: ukuran air tersisa (1 = belum beku, ~0.25 = sisa di tengah)
 function freeze(t,s,core){fWater.scale.setScalar(Math.max(s,0.001));fEdge.scale.setScalar(Math.max(s,0.001));fWater.material.opacity=s>0.27?.55:0;fEdge.visible=s>0.27;
  for(let i=0;i<NB;i++){const h=F*0.46;const p0=[(rnd(i*7+11)-.5)*2*h,(rnd(i*13+5)-.5)*2*h,(rnd(i*17+3)-.5)*2*h];const ss=Math.max(s,0.22);o.position.set(p0[0]*ss+0.01*Math.sin(t*3+i),p0[1]*ss,p0[2]*ss);o.scale.setScalar(0.7+rnd(i+3)*0.8);o.updateMatrix();fBub.setMatrixAt(i,o.matrix)}fBub.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NMm;i++){const h=F*0.46;const ss=Math.max(s,0.22);o.position.set((rnd(i*7+601)-.5)*2*h*ss,(rnd(i*11+613)-.5)*2*h*ss,(rnd(i*19+629)-.5)*2*h*ss);o.rotation.set(i,i*2,0);o.scale.setScalar(1);o.updateMatrix();fMin.setMatrixAt(i,o.matrix)}fMin.instanceMatrix.needsUpdate=true;
  fCore.material.opacity=core*0.7}
 // panah dingin dari luar ke dalam
 const arrows=[];const arM=new THREE.MeshBasicMaterial({color:'#2f7fd1'});
 for(const d of [[1,0,0],[-1,0,0],[0,1,0],[0,0,1]]){const g=new THREE.Group();const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.25,8),arM);sh.position.y=0.125;const hd=new THREE.Mesh(new THREE.ConeGeometry(0.055,0.12,12),arM);hd.position.y=-0.03;hd.rotation.x=Math.PI;g.add(sh,hd);const v=new THREE.Vector3(...d);g.position.copy(v.clone().multiplyScalar(0.72));g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);fz.add(g);arrows.push(g)}
 // pabrik: beku dari bawah ke atas, air dialirkan, gelembung lepas ke atas
 const fac=add(new THREE.Group());const tankM=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.05,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false});
 const tank=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,0.8),tankM);tank.position.y=0.6;fac.add(tank);const tEdge=new THREE.LineSegments(new THREE.EdgesGeometry(tank.geometry),new THREE.LineBasicMaterial({color:'#7d9bb5'}));tEdge.position.y=0.6;fac.add(tEdge);
 const coldPlate=new THREE.Mesh(new THREE.BoxGeometry(1.25,0.08,0.85),new THREE.MeshStandardMaterial({color:'#2f7fd1',metalness:.4,roughness:.3}));coldPlate.position.y=-0.04;fac.add(coldPlate);
 const fIce=new THREE.Mesh(new THREE.BoxGeometry(1.16,1,0.76),iceM());fac.add(fIce);
 const fW=new THREE.Mesh(new THREE.BoxGeometry(1.16,1,0.76),new THREE.MeshPhysicalMaterial({color:'#4fa8ec',transparent:true,opacity:.4,depthWrite:false}));fac.add(fW);
 const NF=120,flow=new THREE.InstancedMesh(new THREE.SphereGeometry(0.014,6,4),new THREE.MeshBasicMaterial({color:'#e9f6ff'}),NF);fac.add(flow);
 const NU=80,up=new THREE.InstancedMesh(new THREE.SphereGeometry(0.018,8,6),new THREE.MeshStandardMaterial({color:'#ffffff'}),NU);fac.add(up);
 function factory(t,k){const h=lerp(0.05,0.8,k);fIce.scale.y=h;fIce.position.y=h/2;fW.scale.y=1.1-h;fW.position.y=h+(1.1-h)/2;
  for(let i=0;i<NF;i++){const u=(t*0.5+rnd(i))%1;o.position.set(lerp(-0.56,0.56,u),h+0.02+rnd(i+1)*(1.08-h),(rnd(i+2)-.5)*0.7);o.scale.setScalar(1);o.updateMatrix();flow.setMatrixAt(i,o.matrix)}flow.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NU;i++){const u=(t*0.6+rnd(i+9))%1;o.position.set((rnd(i+10)-.5)*1.1,h+u*(1.4-h),(rnd(i+11)-.5)*0.7);o.scale.setScalar(u<0.85?1:0);o.updateMatrix();up.setMatrixAt(i,o.matrix)}up.instanceMatrix.needsUpdate=true}
 // ikon kimia dicoret
 function noChem(x,y,a){X.save();X.globalAlpha=a;X.fillStyle='#fff';X.beginPath();X.arc(x,y,70,0,7);X.fill();X.font="64px sans-serif";X.textAlign='center';X.textBaseline='middle';X.fillText('🧪',x,y+4);X.strokeStyle=C.RED;X.lineWidth=12;X.beginPath();X.arc(x,y,64,0,7);X.stroke();X.beginPath();X.moveTo(x-45,y-45);X.lineTo(x+45,y+45);X.stroke();X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tAir=T('air keran'),tFreezer=T('di freezer'),tLuar=T('lapisan luar'),tUdara=T('udara dan mineral'),tItulah=T('itulah gelembung'),tPabrik=T('pabrik es kristal'),tJadiG=T('jadi gelembung udaranya'),tJadi=WT(I('jadi es keruh'));
 const pair=(t)=>{cloudyC.position.set(-0.5,0.3,0.1);clearC.position.set(0.5,0.3,-0.1);cloudyC.rotation.y=0.5+t*0.2;clearC.rotation.y=-0.5-t*0.2};
 const scenes=[
  {t0:0,photo:'p2769457',ov:t=>pill('ES RUMAH KOK KERUH?',W/2,520,34,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{show(cloudyC,floor);cloudyC.position.set(0,0.3,0);cloudyC.rotation.set(0,0.6+lt*0.25,0);look([0.6,0.9,1.4],[0,0.32,0],2.4)},ov:t=>pill('KATA ORANG: AIRNYA KOTOR',W/2,520,30,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p8236115',ov:t=>pill('KATA LAINNYA: ES BENING PAKAI KIMIA',W/2,520,28,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(cloudyC,clearC,floor);pair(lt);look([0.3,1.0,1.8],[0,0.3,0],2.48)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tAir,d3:(t,lt)=>{show(cup,floor,air,mins);cupAnim(t,ez((t-T('udara terlarut')+.3)/1));mins.visible=t>T('sedikit mineral')-.3;cup.rotation.y=lt*0.1;look([0.4,1.0,1.6],[0,0.5,0],2.56)},ov:t=>{pill('KELIHATAN JERNIH',W/2,520,32,C.DARK,'#fff',fin(t,tAir+.2));if(t>T('udara terlarut')-.3)pill('ADA UDARA TERLARUT',W/2,610,30,C.BLU,'#06121f',fin(t,T('udara terlarut')-.3));if(t>T('sedikit mineral')-.3)pill('+ SEDIKIT MINERAL',W/2,700,30,C.YEL,'#111',fin(t,T('sedikit mineral')-.3))}},
  {t0:tFreezer,d3:(t,lt)=>{show(fz,floor);fz.position.set(0,0.55,0);fz.rotation.set(0,0.6,0);const s=lerp(1,0.6,ez((t-T('dari luar')+.3)/(tUdara-T('dari luar'))));freeze(t,s,0);arrows.forEach(a=>a.visible=true);look([0.7,1.1,1.8],[0,0.55,0],2.56)},ov:t=>{pill('BEKU DARI LUAR KE DALAM',W/2,520,30,C.BLU,'#06121f',fin(t,T('dari luar')-.2));if(t>tLuar-.2)pill('LUAR: AIR PALING MURNI',W/2,610,30,C.GRN,'#06210f',fin(t,tLuar-.2))}},
  {t0:tUdara,d3:(t,lt)=>{show(fz,floor);fz.position.set(0,0.55,0);fz.rotation.set(0,0.6+lt*0.05,0);const s=lerp(0.6,0.22,ez(lt/(tItulah-tUdara)));freeze(t,s,ez((lt-(tItulah-tUdara)+0.6)/0.6));arrows.forEach(a=>a.visible=true);look([0.7,1.1,1.8],[0,0.55,0],2.4)},ov:t=>{pill('UDARA & MINERAL KE TENGAH',W/2,520,30,C.YEL,'#111',fin(t,tUdara+.2));if(t>T('terperangkap')-.2)pill('TERPERANGKAP',W/2,610,34,C.RED,'#fff',fin(t,T('terperangkap')-.2))}},
  {t0:tItulah,d3:(t,lt)=>{show(fz,floor);fz.position.set(0,0.55,0);fz.rotation.set(0,0.65+lt*0.2,0);freeze(t,0.22,1);arrows.forEach(a=>a.visible=false);look([0.7,1.1,1.8],[0,0.55,0],2.25)},ov:t=>pill('GELEMBUNG = PUTIH KERUH',W/2,520,32,C.DARK,'#fff',fin(t,tItulah+.2))},
  {t0:tPabrik,d3:(t,lt)=>{show(fac,floor);fac.rotation.y=-0.35;factory(t,ez(lt/(tJadiG-tPabrik)));look([0.5,1.2,2.0],[0,0.55,0],2.48)},ov:t=>{pill('ES KRISTAL: BEKU PELAN SATU ARAH',W/2,520,28,C.BLU,'#06121f',fin(t,tPabrik+.3));if(t>T('terus dialirkan')-.3)pill('AIRNYA TERUS DIALIRKAN',W/2,610,30,C.DARK,'#fff',fin(t,T('terus dialirkan')-.3))}},
  {t0:tJadiG,d3:(t,lt)=>{show(clearC,floor);clearC.position.set(0,0.3,0);clearC.rotation.set(0,0.6+lt*0.3,0);look([0.6,0.9,1.4],[0,0.32,0],2.4)},ov:t=>{pill('GELEMBUNG SEMPAT LEPAS',W/2,520,30,C.GRN,'#06210f',fin(t,tJadiG+.2));if(t>T('tanpa bahan kimia')-.3)noChem(W/2,760,fin(t,T('tanpa bahan kimia')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{show(cloudyC,clearC,floor);pair(lt);look([0.3,1.0,1.8],[0,0.3,0],2.71)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['ES KERUH = GELEMBUNG UDARA','BUKAN TANDA AIRNYA KOTOR','ES BENING BUKAN KIMIA'],clips:[]};
}
