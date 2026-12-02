// e53 Isi nitrogen anti kempes? — angin biasa ~78% N2; O2 & uap air merembes lebih gampang; tes setahun beda ~1,3 psi; paku/pentil tetap bikin kempes
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p840706','p1836962'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#2b3442');
 Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});sun.position.set(2,4,4);
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshStandardMaterial({color:'#3a4554',roughness:.9})));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const o=new THREE.Object3D();
 const R0=0.5,r0=0.17;
 function tire(){const g=new THREE.Group();
  const rub=new THREE.Mesh(new THREE.TorusGeometry(R0,r0+0.03,32,96),new THREE.MeshPhysicalMaterial({color:'#2a2a2e',roughness:.8,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide}));g.add(rub);
  const tread=new THREE.Mesh(new THREE.TorusGeometry(R0,r0+0.035,6,96),new THREE.MeshBasicMaterial({color:'#15161a',wireframe:true,transparent:true,opacity:.25}));g.add(tread);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(R0-r0,R0-r0,0.2,64,1,true),new THREE.MeshStandardMaterial({color:'#c9ced6',metalness:.85,roughness:.25,side:THREE.DoubleSide}));rim.rotation.x=Math.PI/2;g.add(rim);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.24,24),rim.material);hub.rotation.x=Math.PI/2;g.add(hub);
  for(let k=0;k<5;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(0.03,R0-r0-0.06,0.03),rim.material);const a=k/5*6.28;sp.position.set(Math.cos(a)*(R0-r0)/2,Math.sin(a)*(R0-r0)/2,0);sp.rotation.z=a-Math.PI/2;g.add(sp)}
  const valve=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.09,10),new THREE.MeshStandardMaterial({color:'#222'}));valve.position.set(0,-(R0-r0)+0.02,0.06);g.add(valve);
  // molekul
  const N=120;const mol=new THREE.InstancedMesh(new THREE.SphereGeometry(0.022,10,8),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.3}),N);mol.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);g.add(mol);
  g.position.y=R0+r0+0.04;g.userData={mol,rub,N};return g}
 const tA=add(tire()),tB=add(tire());
 const cN=new THREE.Color('#4da3ff'),cO=new THREE.Color('#ff5a5a'),cH=new THREE.Color('#7ef0ff');
 // kind: 0=N2 1=O2 2=H2O ; pureN: persentase N2 ; esc: laju merembes; leak: kebocoran besar (paku)
 function gas(g,t,{pureN=false,esc=0,leak=0,hl=0}={}){const {mol,N}=g.userData;for(let i=0;i<N;i++){const q=rnd(i*13+7);const kind=pureN?(q<0.97?0:1):(q<0.78?0:(q<0.95?1:2));
  const th=rnd(i*3+1)*6.28+t*0.25*(rnd(i*5+2)-.5)*2;const ph=rnd(i*7+3)*6.28+t*1.5*(rnd(i*11+4)-.5);let rr=Math.sqrt(rnd(i*17+5))*r0*0.85;let sc=kind===0?1.15:kind===1?1:0.7;
  const escapes=kind>0&&esc>0&&rnd(i*19+6)<0.6;if(escapes){const u=(t*0.18*esc+rnd(i*23+8))%1;rr=lerp(rr,r0+0.25,ez(u));sc*=1-u*0.6}
  if(leak>0){const u=(t*0.6+rnd(i*29+9))%1;if(rnd(i*31+1)<leak){const a=0.25;const px=Math.cos(a)*(R0+r0+u*0.7),py=Math.sin(a)*(R0+r0+u*0.7);o.position.set(px,py,(rnd(i)-.5)*0.2*u);o.scale.setScalar(sc*(1-u));o.updateMatrix();mol.setMatrixAt(i,o.matrix);mol.setColorAt(i,kind===0?cN:kind===1?cO:cH);continue}}
  o.position.set(Math.cos(th)*(R0+rr*Math.cos(ph)),Math.sin(th)*(R0+rr*Math.cos(ph)),rr*Math.sin(ph));const dim=hl&&kind===0?0.6:1;o.scale.setScalar(sc*dim);o.updateMatrix();mol.setMatrixAt(i,o.matrix);
  const col=(kind===0?cN:kind===1?cO:cH).clone();if(hl&&kind===0)col.multiplyScalar(0.45);mol.setColorAt(i,col)}
  mol.instanceMatrix.needsUpdate=true;mol.instanceColor.needsUpdate=true}
 // paku
 const nail=add(new THREE.Group());const nm=new THREE.MeshStandardMaterial({color:'#9aa0a8',metalness:.9,roughness:.3});const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.006,0.3,10),nm);const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.012,16),nm);hd.position.y=0.15;nail.add(sh,hd);
 // gauge 2D
 function gauge(cx,cy,val,lab,col,a){X.save();X.globalAlpha=a;X.fillStyle='rgba(255,255,255,.96)';X.beginPath();X.arc(cx,cy,120,0,7);X.fill();X.lineWidth=10;X.strokeStyle='#1b2230';X.stroke();
  for(let k=0;k<=6;k++){const an=Math.PI*0.75+k/6*Math.PI*1.5;X.strokeStyle='#1b2230';X.lineWidth=4;X.beginPath();X.moveTo(cx+Math.cos(an)*95,cy+Math.sin(an)*95);X.lineTo(cx+Math.cos(an)*110,cy+Math.sin(an)*110);X.stroke()}
  const an=Math.PI*0.75+cl((val-20)/15)*Math.PI*1.5;X.strokeStyle=col;X.lineWidth=8;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(an)*92,cy+Math.sin(an)*92);X.stroke();
  X.fillStyle='#1b2230';X.font='800 40px Poppins, sans-serif';X.textAlign='center';X.fillText(val.toFixed(1).replace('.',','),cx,cy+62);X.font='700 22px Poppins, sans-serif';X.fillText('PSI',cx,cy+90);
  X.fillStyle=col;X.font='800 30px Poppins, sans-serif';X.fillText(lab,cx,cy-140);X.restore()}
 function bar78(cx,cy,a){X.save();X.globalAlpha=a;const w=560,h=56;X.fillStyle='rgba(20,24,32,.9)';X.beginPath();X.roundRect(cx-w/2-16,cy-h/2-60,w+32,h+90,20);X.fill();X.fillStyle='#4da3ff';X.fillRect(cx-w/2,cy-h/2,w*0.78,h);X.fillStyle='#ff5a5a';X.fillRect(cx-w/2+w*0.78,cy-h/2,w*0.21,h);X.fillStyle='#7ef0ff';X.fillRect(cx-w/2+w*0.99,cy-h/2,w*0.01,h);
  X.fillStyle='#fff';X.font='800 30px Poppins, sans-serif';X.textAlign='left';X.fillText('NITROGEN 78%',cx-w/2,cy-h/2-14);X.textAlign='right';X.fillStyle='#ff8a8a';X.fillText('OKSIGEN 21%',cx+w/2,cy-h/2-14);X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tUdara=T('udara yang kita'),tSisa=T('sisanya kebanyakan'),tMolekul=T('molekul oksigen'),tIsi=T('isi nitrogen murni'),tTes=T('dalam tes'),tTetap=T('ban tetap bisa'),tJadi=WT(I('jadi nitrogen memang'));
 const one=(g)=>{tA.position.x=0;g.rotation.set(0,-0.25,0)};
 const VS=()=>look([0.6,1.0,2.0],[0,0.75,0],2.6);
 const scenes=[
  {t0:0,photo:'p840706',ov:t=>pill('ISI NITROGEN, LEBIH MAHAL',W/2,520,32,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{show(tA,floor);one(tA);tA.rotation.y=-0.25+lt*0.1;gas(tA,t,{pureN:true});VS()},ov:t=>pill('KATA ORANG: NGGAK BAKAL KEMPES',W/2,520,28,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p1836962',ov:t=>pill('KATA LAINNYA: AKAL-AKALAN BENGKEL',W/2,520,26,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(tA,tB,floor);tA.position.x=-0.62;tB.position.x=0.62;tA.rotation.set(0,0.3,0);tB.rotation.set(0,-0.3,0);gas(tA,t);gas(tB,t,{pureN:true});look([0,1.1,2.6],[0,0.7,0],2.6)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tUdara,d3:(t,lt)=>{show(tA,floor);one(tA);gas(tA,t);VS()},ov:t=>{pill('ANGIN BIASA',W/2,520,34,C.DARK,'#fff',fin(t,tUdara+.2));if(t>T('tujuh puluh')-.4)bar78(W/2,700,fin(t,T('tujuh puluh')-.4))}},
  {t0:tSisa,d3:(t,lt)=>{show(tA,floor);one(tA);gas(tA,t,{hl:1});VS()},ov:t=>{if(t>T('oksigen plus')-.3)pill('OKSIGEN',W/2-140,520,32,'#ff5a5a','#fff',fin(t,T('oksigen plus')-.3));if(t>T('uap air')-.3)pill('UAP AIR',W/2+140,520,32,'#7ef0ff','#06121f',fin(t,T('uap air')-.3))}},
  {t0:tMolekul,d3:(t,lt)=>{show(tA,floor);one(tA);tA.rotation.y=-0.1;gas(tA,t,{hl:1,esc:1});look([0.35,1.25,1.0],[0.05,1.12,0],2.5)},ov:t=>{pill('LEBIH GAMPANG MEREMBES',W/2,520,30,C.RED,'#fff',fin(t,tMolekul+.4));if(t>T('pelanpelan')-.3)pill('LEWAT KARET, PELAN-PELAN',W/2,610,28,C.DARK,'#fff',fin(t,T('pelanpelan')-.3))}},
  {t0:tIsi,d3:(t,lt)=>{show(tA,floor);one(tA);gas(tA,t,{pureN:true,esc:1});VS()},ov:t=>pill('NITROGEN MURNI: LEBIH SEDIKIT YANG MEREMBES',W/2,520,22,C.BLU,'#06121f',fin(t,tIsi+.2))},
  {t0:tTes,d3:(t,lt)=>{show(tA,tB,floor);tA.position.x=-0.62;tB.position.x=0.62;tA.rotation.set(0,0.3,0);tB.rotation.set(0,-0.3,0);gas(tA,t,{esc:0.6});gas(tB,t,{pureN:true,esc:0.6});look([0,1.6,2.6],[0,1.25,0],2.6)},ov:t=>{pill('TES SETAHUN, MULAI 30 PSI',W/2,520,28,C.DARK,'#fff',fin(t,tTes+.2));const k=ez((t-tTes-0.8)/3);gauge(W/2-200,760,30-3.5*k,'ANGIN',C.RED,fin(t,tTes+.5));gauge(W/2+200,760,30-2.2*k,'NITROGEN',C.BLU,fin(t,tTes+.5));if(t>T('bedanya kecil')-.3)pill('BEDA CUMA ± 1,3 PSI',W/2,1020,32,C.YEL,'#111',fin(t,T('bedanya kecil')-.3))}},
  {t0:tTetap,d3:(t,lt)=>{show(tB,nail,floor);tB.position.x=0;tB.rotation.set(0,-0.25,0);const k=ez((t-T('tertusuk paku')+.4)/0.6);nail.position.set(Math.cos(0.25)*(R0+r0+0.25-0.2*k)+0.0,tB.position.y+Math.sin(0.25)*(R0+r0+0.25-0.2*k),0.02);nail.rotation.set(0,0,0.25-Math.PI/2);nail.visible=t>T('tertusuk paku')-.4;gas(tB,t,{pureN:true,leak:k*0.5+(t>T('pentil bocor')-.3?0.15:0)});VS()},ov:t=>{pill('PENTIL BOCOR',W/2,520,32,C.RED,'#fff',fin(t,T('pentil bocor')-.3));if(t>T('tertusuk paku')-.3)pill('TERTUSUK PAKU',W/2,610,32,C.RED,'#fff',fin(t,T('tertusuk paku')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{show(tA,tB,floor);nail.visible=false;tA.position.x=-0.62;tB.position.x=0.62;tA.rotation.set(0,0.3,0);tB.rotation.set(0,-0.3,0);gas(tA,t);gas(tB,t,{pureN:true});look([0,1.1,2.6],[0,0.7,0],2.8)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['NITROGEN BOCOR LEBIH LAMBAT','TAPI BUKAN ANTI KEMPES','CEK TEKANAN BAN RUTIN'],clips:[]};
}
