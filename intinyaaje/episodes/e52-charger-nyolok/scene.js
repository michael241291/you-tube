// e52 Charger nyolok tanpa HP — rangkaian siaga, listrik kecil (~0,5 W, ~Rp500/bulan), charger murahan bisa panas
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p1794616','p3509490'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#4d6d86');
 Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:0.5,far:12});sun.position.set(1.5,3,4);
 const o=new THREE.Object3D();
 // dinding + stopkontak
 const wall=add(new THREE.Mesh(new THREE.PlaneGeometry(8,6),new THREE.MeshStandardMaterial({color:'#5f8199',roughness:.95})));wall.position.set(0,1,-0.02);wall.receiveShadow=true;
 const plate=add(new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.04),new THREE.MeshStandardMaterial({color:'#fbfbf8',roughness:.4})));plate.position.set(0,1,0);plate.castShadow=true;
 const sock=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.03,40),new THREE.MeshStandardMaterial({color:'#e7e7e2',roughness:.5}));sock.rotation.x=Math.PI/2;sock.position.z=0.03;plate.add(sock);
 // kepala charger (cangkang bisa transparan)
 const ch=add(new THREE.Group());const shellM=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.35,transparent:true,opacity:1});
 const shell=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,0.32),shellM);shell.position.z=0.16;shell.castShadow=true;ch.add(shell);
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry),new THREE.LineBasicMaterial({color:'#9aa3ad',transparent:true,opacity:0}));edges.position.copy(shell.position);ch.add(edges);
 const port=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.04,0.01),new THREE.MeshStandardMaterial({color:'#222'}));port.position.set(0,0,0.325);ch.add(port);
 // isi: papan sirkuit, trafo, kapasitor, chip
 const inside=new THREE.Group();ch.add(inside);inside.position.z=0.16;
 const pcb=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.012,0.27),new THREE.MeshStandardMaterial({color:'#1f7a4a',roughness:.5}));pcb.position.y=-0.1;inside.add(pcb);
 const coil=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.022,12,24),new THREE.MeshStandardMaterial({color:'#c77a2a',metalness:.6,roughness:.4}));coil.position.set(-0.05,-0.04,0.02);inside.add(coil);
 const capM=new THREE.MeshStandardMaterial({color:'#2b3e8f',roughness:.4});for(const [x,z] of [[0.06,-0.06],[0.07,0.05]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.09,16),capM);c.position.set(x,-0.05,z);inside.add(c)}
 const chip=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.012,0.05),new THREE.MeshStandardMaterial({color:'#111'}));chip.position.set(-0.04,-0.088,-0.08);inside.add(chip);
 inside.visible=false;
 ch.position.set(0,1,0.04);
 // kabel menjuntai
 const cab=new THREE.CatmullRomCurve3([new THREE.Vector3(0,1,0.37),new THREE.Vector3(0,0.95,0.5),new THREE.Vector3(0.05,0.5,0.45),new THREE.Vector3(0.2,0.1,0.4),new THREE.Vector3(0.5,0.0,0.4)]);
 const cable=add(new THREE.Mesh(new THREE.TubeGeometry(cab,60,0.012,8,false),new THREE.MeshStandardMaterial({color:'#f5f5f5',roughness:.4})));
 // aliran listrik dari dinding masuk charger
 const flowPath=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.6,1.0,0.01),new THREE.Vector3(-0.6,1.0,0.01),new THREE.Vector3(-0.1,1.0,0.05),new THREE.Vector3(0,1.0,0.12),new THREE.Vector3(-0.03,0.96,0.18)]);
 const wire=add(new THREE.Mesh(new THREE.TubeGeometry(flowPath,40,0.012,6,false),new THREE.MeshStandardMaterial({color:'#c77a2a',transparent:true,opacity:.6})));
 const NE=40,el=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.02,8,6),new THREE.MeshBasicMaterial({color:'#ffcc33'}),NE));
 function flow(t,n,sp){for(let i=0;i<NE;i++){const u=(t*sp+i/NE)%1;flowPath.getPointAt(u,o.position);o.scale.setScalar(i<n?1:0);o.updateMatrix();el.setMatrixAt(i,o.matrix)}el.instanceMatrix.needsUpdate=true}
 // panas + percikan (charger rusak)
 const glow=new THREE.Mesh(new THREE.SphereGeometry(0.32,24,16),new THREE.MeshBasicMaterial({color:'#ff5a1f',transparent:true,opacity:0,depthWrite:false}));glow.position.z=0.16;ch.add(glow);
 const NS=50,sp=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.01,6,4),new THREE.MeshBasicMaterial({color:'#ffd23f'}),NS));
 function sparks(t,k){for(let i=0;i<NS;i++){const u=(t*1.6+rnd(i*3+1))%1;const a=rnd(i*5+2)*6.28;o.position.set(0.15*Math.cos(a)*(1+u),1+0.15*Math.sin(a)*(1+u)-0.3*u*u,0.33+0.1*u);o.scale.setScalar(k*(1-u));o.updateMatrix();sp.setMatrixAt(i,o.matrix)}sp.instanceMatrix.needsUpdate=true}
 const reset=()=>{shellM.opacity=1;shellM.color.set('#ffffff');shellM.emissive=new THREE.Color('#000');edges.material.opacity=0;inside.visible=false;glow.material.opacity=0;flow(0,0,0);sparks(0,0)};
 const cut=(k)=>{shellM.opacity=lerp(1,0.15,k);edges.material.opacity=k;inside.visible=k>0.05;shellM.depthWrite=k<0.5};
 // meteran watt 2D
 function meter(cx,cy,val,max,label,a){X.save();X.globalAlpha=a;X.fillStyle='rgba(20,24,32,.92)';X.beginPath();X.roundRect(cx-170,cy-120,340,200,26);X.fill();X.strokeStyle='#3a4352';X.lineWidth=18;X.beginPath();X.arc(cx,cy+30,110,Math.PI,2*Math.PI);X.stroke();X.strokeStyle=C.YEL;X.beginPath();X.arc(cx,cy+30,110,Math.PI,Math.PI+Math.PI*val/max);X.stroke();X.fillStyle='#fff';X.font='800 54px Poppins, sans-serif';X.textAlign='center';X.fillText(label,cx,cy+20);X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tDalam=T('di dalam kepala'),tWalau=T('walaupun hpnya'),tTapi=T('tapi jumlahnya'),tSebulan=T('kalau dihitung'),tWaspada=T('yang lebih perlu'),tJadi=WT(I('jadi charger tanpa'));
 const V=()=>look([0.9,1.15,2.0],[0,0.88,0],1.35);
 const scenes=[
  {t0:0,photo:'p3509490',ov:t=>pill('CHARGER DIBIARKAN NYOLOK',W/2,520,32,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{reset();show(wall,plate,ch,cable);V()},ov:t=>pill('KATA ORANG: TOKEN CEPAT HABIS',W/2,520,28,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p1794616',ov:t=>pill('KATA LAINNYA: NGGAK MAKAN LISTRIK',W/2,520,26,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{reset();show(wall,plate,ch,cable);look([1.2,1.2,2.0],[0,0.9,0],1.35)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tDalam,d3:(t,lt)=>{reset();show(wall,plate,ch,cable);cut(ez(lt/1));look([0.7,1.25,0.9],[0,1.0,0.15],1.6)},ov:t=>{pill('DI DALAM CHARGER',W/2,520,32,C.DARK,'#fff',fin(t,tDalam+.1));if(t>T('mengubah listrik')-.3)pill('LISTRIK RUMAH → LISTRIK KECIL',W/2,610,28,C.BLU,'#06121f',fin(t,T('mengubah listrik')-.3))}},
  {t0:tWalau,d3:(t,lt)=>{reset();show(wall,plate,ch,cable,wire,el);cut(1);flow(t,10,0.35);look([0.8,1.3,1.4],[-0.3,1.0,0.1],1.9)},ov:t=>{pill('TANPA HP: TETAP SIAGA',W/2,520,30,C.DARK,'#fff',fin(t,tWalau+.2));if(t>T('tetap ada listrik')-.3)pill('ADA LISTRIK YANG LEWAT',W/2,610,30,C.YEL,'#111',fin(t,T('tetap ada listrik')-.3))}},
  {t0:tTapi,d3:(t,lt)=>{reset();show(wall,plate,ch,cable,wire,el);cut(1);flow(t,6,0.25);look([0.8,1.3,1.4],[-0.3,1.0,0.1],2.1)},ov:t=>{pill('KECIL SEKALI',W/2,520,34,C.GRN,'#06210f',fin(t,tTapi+.1));if(t>T('setengah watt')-.4)meter(W/2,1150,0.5,10,'± 0,5 WATT',fin(t,T('setengah watt')-.4))}},
  {t0:tSebulan,d3:(t,lt)=>{reset();show(wall,plate,ch,cable,wire,el);flow(t,6,0.25);V()},ov:t=>{pill('NYOLOK SEBULAN PENUH',W/2,520,30,C.DARK,'#fff',fin(t,tSebulan+.1));if(t>T('lima ratus')-.5)pill('± RP500',W/2,640,64,C.YEL,'#111',fin(t,T('lima ratus')-.5))}},
  {t0:tWaspada,d3:(t,lt)=>{reset();show(wall,plate,ch,cable,sp);const k=ez((t-T('bisa panas')+.3)/1);shellM.color.set(new THREE.Color('#ffffff').lerp(new THREE.Color('#ffb08a'),k));glow.material.opacity=k*(0.25+0.08*Math.sin(t*9));sparks(t,k);look([0.9,1.15,1.7],[0,0.95,0],1.4)},ov:t=>{pill('CHARGER MURAHAN / RUSAK',W/2,520,30,C.RED,'#fff',fin(t,tWaspada+.2));if(t>T('bisa panas')-.3)pill('BISA PANAS & BERBAHAYA',W/2,610,30,C.DARK,'#fff',fin(t,T('bisa panas')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{reset();show(wall,plate,ch,cable);look([1.0,1.1,2.0],[0,0.85,0],1.55)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['CHARGER NYOLOK: LISTRIK KECIL','± RP500 SEBULAN','TETAP CABUT DEMI KEAMANAN'],clips:[]};
}
