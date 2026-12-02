// e54 Baju hitam pudar — zat pewarna menyerap cahaya; UV memutus ikatan; deterjen & gesekan ikut berperan; jemur terbalik di tempat teduh
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p7702757','p963150'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#8ec5ea');
 Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});sun.position.set(-2.5,4.5,3);
 const o=new THREE.Object3D();
 const ground=add(new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.MeshStandardMaterial({color:'#9cc47a',roughness:1})));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
 // jemuran
 const yard=add(new THREE.Group());const poleM=new THREE.MeshStandardMaterial({color:'#8a6a4a',roughness:.8});
 for(const x of [-1.3,1.3]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,2.1,12),poleM);p.position.set(x,1.05,0);p.castShadow=true;yard.add(p)}
 const line=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,2.6,6),new THREE.MeshStandardMaterial({color:'#eee'}));line.rotation.z=Math.PI/2;line.position.y=1.95;yard.add(line);
 // kaos
 const sh=new THREE.Shape();const P=[[-0.18,0.45],[-0.42,0.32],[-0.52,0.1],[-0.36,0.02],[-0.3,0.14],[-0.3,-0.45],[0.3,-0.45],[0.3,0.14],[0.36,0.02],[0.52,0.1],[0.42,0.32],[0.18,0.45]];sh.moveTo(...P[0]);P.slice(1).forEach(p=>sh.lineTo(...p));sh.quadraticCurveTo(0,0.33,-0.18,0.45);
 const shirtM=new THREE.MeshStandardMaterial({color:'#121214',roughness:.9});
 const shirt=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.025,bevelEnabled:true,bevelThickness:0.01,bevelSize:0.01,bevelSegments:2}),shirtM);shirt.castShadow=true;shirt.position.set(0,1.5,0);yard.add(shirt);
 const seam=new THREE.LineSegments(new THREE.EdgesGeometry(shirt.geometry,30),new THREE.LineBasicMaterial({color:'#555',transparent:true,opacity:0}));shirt.add(seam);
 for(const x of [-0.25,0.25]){const pin=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.1,0.03),new THREE.MeshStandardMaterial({color:'#ff5a7a'}));pin.position.set(x,1.95,0.02);yard.add(pin)}
 const setFade=k=>shirtM.color.set(new THREE.Color('#121214').lerp(new THREE.Color('#6b6a72'),k));
 // atap teduh
 const roof=add(new THREE.Mesh(new THREE.BoxGeometry(3.2,0.06,1.6),new THREE.MeshStandardMaterial({color:'#c7714a',roughness:.7})));roof.position.set(0,2.5,0.1);roof.castShadow=true;
 // matahari + sinar UV
 const sunB=add(new THREE.Mesh(new THREE.SphereGeometry(0.35,32,16),new THREE.MeshBasicMaterial({color:'#ffe27a'})));sunB.position.set(-1.0,2.9,-1.2);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(0.6,32,16),new THREE.MeshBasicMaterial({color:'#fff1a8',transparent:true,opacity:.35,depthWrite:false}));sunB.add(halo);
 const NU=60,uv=add(new THREE.InstancedMesh(new THREE.BoxGeometry(0.014,0.014,0.14),new THREE.MeshBasicMaterial({color:'#b36bff'}),NU));
 function uvRain(t,k,block=0){const tgt=new THREE.Vector3(0,1.5,0.05);for(let i=0;i<NU;i++){const u=(t*0.8+rnd(i*3+1))%1;const end=tgt.clone().add(new THREE.Vector3((rnd(i*5+2)-.5)*0.8,(rnd(i*7+3)-.5)*0.8,0));const p=new THREE.Vector3().lerpVectors(sunB.position,end,u);let vis=k;if(block&&p.y<2.55&&p.y>2.2)vis=0;if(block&&u>0.75)vis=0;o.position.copy(p);o.lookAt(end);o.scale.setScalar(vis);o.updateMatrix();uv.setMatrixAt(i,o.matrix)}uv.instanceMatrix.needsUpdate=true}
 // mikro: serat kain + molekul pewarna
 const micro=add(new THREE.Group());const fiber=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,2.6,32),new THREE.MeshStandardMaterial({color:'#e9e4da',roughness:.8}));fiber.rotation.z=Math.PI/2;micro.add(fiber);
 const dyes=[];const dM=new THREE.MeshStandardMaterial({color:'#1b1b2a',roughness:.4}),gM=new THREE.MeshStandardMaterial({color:'#a7a3ad',roughness:.5});
 for(let k=0;k<7;k++){const g=new THREE.Group();const atoms=[];for(let a=0;a<5;a++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,10),dM);s.position.set((a-2)*0.08,0,0);g.add(s);atoms.push(s)}
  const bonds=[];for(let a=0;a<4;a++){const b=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.08,8),new THREE.MeshStandardMaterial({color:'#ffd23f',emissive:'#664d00'}));b.rotation.z=Math.PI/2;b.position.set((a-1.5)*0.08,0,0);g.add(b);bonds.push(b)}
  const ang=k/7*6.28;g.position.set((k-3)*0.34,Math.cos(ang)*0.2,Math.sin(ang)*0.2+0.05);g.rotation.set(ang,0,0.3*rnd(k));micro.add(g);dyes.push({g,atoms,bonds,k})}
 // cahaya masuk & ditelan
 const NL=50,lit=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.02,8,6),new THREE.MeshBasicMaterial({color:'#fff6c8'}),NL));
 const NP=30,phot=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.035,10,8),new THREE.MeshBasicMaterial({color:'#b36bff'}),NP));
 function microAnim(t,{absorb=0,uvk=0,broken=0}){dyes.forEach(({g,atoms,bonds,k})=>{const b=cl((broken*7-k)*1.0);bonds.forEach((bo,i)=>{bo.visible=b<0.5||i%2});atoms.forEach((a,i)=>{a.material=b>0.5?gM:dM;a.position.x=(i-2)*0.08*(1+0.6*b)+0.02*b*Math.sin(t*3+i);a.position.y=0.03*b*Math.cos(t*2+i)})});
  for(let i=0;i<NL;i++){const u=(t*0.7+rnd(i*3+1))%1;const tx=(rnd(i*5+2)-.5)*2.2;o.position.set(tx+0.6*(1-u),1.2-1.1*u,0.6*(1-u)+0.15);o.scale.setScalar(absorb*(u<0.92?1:0));o.updateMatrix();lit.setMatrixAt(i,o.matrix)}lit.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NP;i++){const u=(t*0.9+rnd(i*7+5))%1;const tx=(i%7-3)*0.34;o.position.set(tx-0.8*(1-u),1.3*(1-u)+0.1,0.5*(1-u)+0.1);o.scale.setScalar(uvk*(u<0.95?1:0));o.updateMatrix();phot.setMatrixAt(i,o.matrix)}phot.instanceMatrix.needsUpdate=true}
 // busa cuci
 const NB=70,foam=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.04,10,8),new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.7,roughness:.1}),NB));
 function foamAnim(t,k){for(let i=0;i<NB;i++){const u=(t*0.3+rnd(i*3+2))%1;o.position.set((rnd(i*5+1)-.5)*1.1,1.1+u*0.9,0.08+rnd(i*7)*0.1);o.scale.setScalar(k*(0.5+rnd(i)*1.2)*(1-u*0.5));o.updateMatrix();foam.setMatrixAt(i,o.matrix)}foam.instanceMatrix.needsUpdate=true}
 // jam 2D
 function clock(cx,cy,h,a){X.save();X.globalAlpha=a;X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(cx,cy,80,0,7);X.fill();X.lineWidth=8;X.strokeStyle='#1b2230';X.stroke();X.strokeStyle=C.RED;X.lineWidth=8;X.beginPath();X.moveTo(cx,cy);const an=-Math.PI/2+h/12*6.283;X.lineTo(cx+Math.cos(an)*60,cy+Math.sin(an)*60);X.stroke();X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tWarna=T('warna di kain'),tSinar=T('sinar matahari membawa'),tBegitu=T('begitu ikatannya'),tKain=T('kain hitam dan'),tDet=T('deterjen dan gesekan'),tTapi=T('tapi jemur'),tJadi=WT(I('jadi baju hitam'));
 const Y=()=>look([0.6,1.6,3.2],[0,1.45,0],1.25);
 const M=()=>look([0.3,0.7,2.4],[0,0.05,0],1.75);
 const scenes=[
  {t0:0,photo:'p7702757',ov:t=>pill('KAOS HITAM JADI ABU-ABU',W/2,520,32,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{show(yard,ground,sunB,uv);setFade(0);uvRain(t,0);shirt.rotation.y=0.1*Math.sin(t);Y()},ov:t=>{pill('KATA ORANG: SALAH DETERJEN',W/2,520,30,C.DARK,'#fff',fin(t,tKata));if(t>T('mah aman')-.3)pill('JEMUR MAH AMAN',W/2,610,32,C.GRN,'#06210f',fin(t,T('mah aman')-.3))}},
  {t0:tAda,photo:'p963150',ov:t=>pill('KATA LAINNYA: KUALITAS JELEK',W/2,520,30,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(yard,ground,sunB);setFade(0.3);shirt.rotation.y=0.1*Math.sin(t);Y()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#c0306a',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tWarna,d3:(t,lt)=>{show(micro,lit);microAnim(t,{absorb:ez((t-T('menyerap cahaya')+.3)/0.8)});micro.rotation.y=-0.2;M()},ov:t=>{pill('ZAT PEWARNA',W/2,520,34,C.DARK,'#fff',fin(t,T('zat pewarna')-.2));if(t>T('menyerap cahaya')-.3)pill('MENYERAP CAHAYA',W/2,610,32,C.YEL,'#111',fin(t,T('menyerap cahaya')-.3))}},
  {t0:tSinar,d3:(t,lt)=>{show(micro,phot);const kb=ez((t-T('memutus ikatan')+.3)/1.8);microAnim(t,{uvk:1,broken:kb});micro.rotation.y=-0.2;M()},ov:t=>{pill('SINAR ULTRAVIOLET (UV)',W/2,520,30,'#b36bff','#fff',fin(t,T('sinar ultraviolet')-.2));if(t>T('memutus ikatan')-.3)pill('MEMUTUS IKATAN PEWARNA',W/2,610,30,C.RED,'#fff',fin(t,T('memutus ikatan')-.3))}},
  {t0:tBegitu,d3:(t,lt)=>{show(micro,phot);microAnim(t,{uvk:0.4,broken:1});micro.rotation.y=-0.2+lt*0.05;M()},ov:t=>{pill('NGGAK BISA MENYERAP LAGI',W/2,520,30,C.DARK,'#fff',fin(t,tBegitu+.3));if(t>T('warnanya memudar')-.3)pill('WARNA MEMUDAR',W/2,610,34,C.RED,'#fff',fin(t,T('warnanya memudar')-.3))}},
  {t0:tKain,d3:(t,lt)=>{show(yard,ground,sunB,uv);setFade(0.1+0.3*ez(lt/4));uvRain(t,1);Y()},ov:t=>{pill('KAIN GELAP MENYERAP PALING BANYAK',W/2,520,26,C.DARK,'#fff',fin(t,tKain+.2));if(t>T('paling kelihatan')-.3)pill('PUDARNYA PALING KELIHATAN',W/2,610,28,C.YEL,'#111',fin(t,T('paling kelihatan')-.3))}},
  {t0:tDet,d3:(t,lt)=>{show(yard,ground,foam);setFade(0.3);foamAnim(t,1);shirt.rotation.y=0.15*Math.sin(t*2);Y()},ov:t=>{pill('DETERJEN & GESEKAN',W/2,520,32,C.BLU,'#06121f',fin(t,tDet+.1));if(t>T('ikut berperan')-.3)pill('IKUT BERPERAN',W/2,610,32,C.DARK,'#fff',fin(t,T('ikut berperan')-.3));if(t>T('kualitas pewarna')-.3)pill('+ KUALITAS PEWARNA',W/2,700,30,C.DARK,'#fff',fin(t,T('kualitas pewarna')-.3))}},
  {t0:tTapi,d3:(t,lt)=>{show(yard,ground,sunB,uv);setFade(0.35+0.35*ez(lt/3));uvRain(t,1);Y()},ov:t=>{pill('JEMUR BERJAM-JAM DI TERIK',W/2,520,30,C.RED,'#fff',fin(t,tTapi+.1));clock(W/2,700,6*ez((t-tTapi)/3),fin(t,tTapi+.3));if(t>T('mempercepatnya')-.3)pill('MEMPERCEPAT PUDAR',W/2,830,30,C.DARK,'#fff',fin(t,T('mempercepatnya')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{const shade=t>T('jemur terbalik')-.3;show(yard,ground,sunB,uv,...(shade?[roof]:[]));setFade(shade?0.05:0.5);seam.material.opacity=shade?0.9:0;uvRain(t,1,shade?1:0);Y()},ov:t=>{if(t>T('jemur terbalik')-.3)pill('JEMUR TERBALIK, DI TEMPAT TEDUH',W/2,1180,28,C.GRN,'#06210f',fin(t,T('jemur terbalik')-.3))}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['PUDAR KARENA SINAR UV','BUKAN CUMA SALAH DETERJEN','JEMUR TERBALIK DI TEMPAT TEDUH'],clips:[]};
}
