// e64 Makanan panas nggak boleh masuk kulkas? — zona bahaya 5–60°C, >2 jam di suhu ruang bakteri berlipat, bagi ke wadah kecil
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 S.background=new THREE.Color('#e9e2d6');sun.position.set(1.5,4,3);sun.intensity=2.2;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(12,12),M('#cbbfae',.9)));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const wall=add(new THREE.Mesh(new THREE.PlaneGeometry(12,6),M('#efe7da',.95)));wall.position.set(0,3,-1.2);
 const table=add(new THREE.Group());{const top=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.06,0.9),M('#a0714a',.6));top.position.y=0.76;top.castShadow=top.receiveShadow=true;table.add(top);for(const x of [-0.72,0.72])for(const z of [-0.38,0.38]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.76,0.06),M('#7a5232',.7));l.position.set(x,0.38,z);table.add(l)}table.position.set(-0.6,0,0)}
 // panci sayur
 const pot=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.2,0.24,36,1,true),M('#c9ced6',.25,.9,{side:THREE.DoubleSide}));b.position.y=0.12;const bt=new THREE.Mesh(new THREE.CircleGeometry(0.2,36),M('#c9ced6',.25,.9));bt.rotation.x=-Math.PI/2;bt.position.y=0.005;const soup=new THREE.Mesh(new THREE.CircleGeometry(0.21,36),M('#e0a53a',.3,0,{emissive:'#6a3a00',emissiveIntensity:.2}));soup.rotation.x=-Math.PI/2;soup.position.y=0.2;
  for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.012,8,16,Math.PI),M('#333',.5));h.position.set(s*0.25,0.2,0);h.rotation.y=Math.PI/2;pot.add(h)}
  for(let i=0;i<10;i++){const v=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.03,0.04),M(i%2?'#f08a24':'#7cc35a',.6));v.position.set((rnd(i)-.5)*0.3,0.205,(rnd(i*3)-.5)*0.3);pot.add(v)}
  b.castShadow=true;pot.add(b,bt,soup)}
 // uap
 const NS=70,steam=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.35,depthWrite:false}),NS);add(steam);const o=new THREE.Object3D();
 function steamRun(t,k,p){for(let i=0;i<NS;i++){const u=(t*0.4+rnd(i))%1;o.position.set(p.x+(rnd(i*3)-.5)*0.3+0.05*Math.sin(t+i),p.y+0.22+u*0.6,p.z+(rnd(i*5)-.5)*0.3);o.scale.setScalar(k*(0.6+u*2)*(1-u));o.updateMatrix();steam.setMatrixAt(i,o.matrix)}steam.instanceMatrix.needsUpdate=true}
 // bakteri: bola hijau berbintil
 const NB=260,bac=new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.012,0.02,4,8),new THREE.MeshStandardMaterial({color:'#5cbf3a',roughness:.4,emissive:'#1f5a10',emissiveIntensity:.3}),NB);add(bac);
 function bacRun(t,n,p,spread=0.2){for(let i=0;i<NB;i++){if(i<n){const a=rnd(i*3)*6.28,r=Math.sqrt(rnd(i*5))*spread;o.position.set(p.x+Math.cos(a)*r,p.y+0.215+rnd(i*7)*0.02,p.z+Math.sin(a)*r);o.rotation.set(rnd(i)*3,t*0.5+i,rnd(i*9)*3);o.scale.setScalar(cl((n-i)/3))}else o.scale.setScalar(0);o.updateMatrix();bac.setMatrixAt(i,o.matrix)}bac.instanceMatrix.needsUpdate=true}
 // kulkas
 const fr=add(new THREE.Group());const frM=M('#f4f6f8',.3,.1);{const sh=[];const back=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.04),frM);back.position.set(0,0.85,-0.33);const l=new THREE.Mesh(new THREE.BoxGeometry(0.04,1.7,0.7),frM);l.position.set(-0.38,0.85,0);const r=l.clone();r.position.x=0.38;const tp=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.04,0.7),frM);tp.position.set(0,1.68,0);const bt=tp.clone();bt.position.y=0.02;
  const inner=new THREE.Mesh(new THREE.BoxGeometry(0.72,1.6,0.02),new THREE.MeshBasicMaterial({color:'#d8ecff'}));inner.position.set(0,0.85,-0.31);fr.add(back,l,r,tp,bt,inner);for(const y of [0.5,0.95,1.3]){const s=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.015,0.6),new THREE.MeshPhysicalMaterial({color:'#e6f4ff',transparent:true,opacity:.5,roughness:.1}));s.position.set(0,y,0);fr.add(s)}
  const hinge=new THREE.Group();hinge.position.set(0.4,0,0.35);const door=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.05),frM);door.position.set(-0.4,0.85,0.02);const hd=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.4,0.04),M('#9aa3ad',.3,.8));hd.position.set(-0.72,1.0,0.07);hinge.add(door,hd);fr.add(hinge);fr.userData.hinge=hinge;fr.position.set(0.75,0,-0.75);fr.traverse(m=>{if(m.isMesh)m.castShadow=true})}
 const coldL=new THREE.PointLight('#bfe0ff',0,3);coldL.position.set(0.75,1.2,-0.5);S.add(coldL);
 const openFr=k=>{fr.userData.hinge.rotation.y=k*1.7;coldL.intensity=k*2};
 // wadah kecil
 const boxes=[0,1,2].map(i=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.09,0.15),new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.6,roughness:.1}));b.position.y=0.045;const s=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.06,0.13),M('#e0a53a',.3));s.position.y=0.035;const lid=new THREE.Mesh(new THREE.BoxGeometry(0.21,0.015,0.16),M('#3a8fd8',.4));lid.position.y=0.095;g.add(b,s,lid);add(g);return g});
 const tSay=T('itu cara'),tKata=T('katanya'),tSiapa=T('siapa yang'),tBak=T('bakteri paling'),tMak=T('makanan yang'),tKul=T('kulkas zaman'),tJadi=WT(I('jadi makanan')),tBagi=T('bagi ke');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const TP=new THREE.Vector3(-0.6,0.79,0);
 const room=()=>{show(floor,wall,table,pot,steam,bac,fr,...boxes);boxes.forEach(b=>b.visible=false);openFr(0);pot.position.copy(TP);pot.scale.setScalar(1);bacRun(0,0,TP)};
 const VT=(f=1.6)=>look([0.1,1.4,1.6],[-0.5,0.85,0],f);const VR=(f=1.7)=>look([0.4,1.5,2.6],[0.1,0.9,-0.3],f);
 // jam & termometer (2D)
 function clock(t,h,a,x=W/2,y=820){if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.arc(x,y,90,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=6;X.beginPath();X.arc(x,y,78,0,7);X.stroke();
  const ang=h*Math.PI*2/12*12;X.lineCap='round';X.lineWidth=7;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(h/12*6.283)*45,y-Math.cos(h/12*6.283)*45);X.stroke();X.lineWidth=4;X.strokeStyle=C.YEL;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(ang)*65,y-Math.cos(ang)*65);X.stroke();X.restore();txt(`+${h.toFixed(1)} JAM`,x,y+130,40,'#fff',{a})}
 function thermo(t,v,a){if(a<=0)return;const x=W/2-310,y0=1200,y1=640,val=y=>lerp(y0,y1,(y+10)/90);X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.roundRect(x-110,y1-60,220,y0-y1+130,30);X.fill();
  X.fillStyle='rgba(255,255,255,.2)';X.fillRect(x-14,y1,28,y0-y1);X.fillStyle='rgba(255,77,77,.85)';X.fillRect(x-30,val(60),60,val(5)-val(60));X.fillStyle='#fff';X.fillRect(x-8,val(v),16,y0-val(v));X.beginPath();X.arc(x,y0+16,24,0,7);X.fill();X.restore();
  [[60,'60°'],[5,'5°']].forEach(([d,s])=>txt(s,x-62,val(d),26,'#fff',{a}));txt('ZONA',x+62,val(40),22,C.RED,{a});txt('BAHAYA',x+62,val(30),22,C.RED,{a})}
 const scenes=[
  {t0:0,noFlash:true,clip:true},
  {t0:tSay,d3:(t,lt)=>{room();steamRun(t,0.3,TP);bacRun(t,Math.round(lerp(4,200,ez(lt/2))),TP);VT(1.5)},ov:(t,lt)=>{P('CARA TERCEPAT BIKIN BASI',520,32,C.RED,'#fff',fin(t,tSay+.2));clock(t,lerp(0,8,ez(lt/2)),fin(t,tSay+.2),W/2+300,780)}},
  {t0:tKata,d3:(t,lt)=>{room();const k=ez((lt-0.2)/0.8);openFr(k);steamRun(t,1,pot.position);const m=ez((lt-0.8)/1.4);pot.position.set(lerp(TP.x,0.75,m),lerp(TP.y,0.97,m),lerp(TP.z,-0.75,m));VR()},ov:t=>{P('KATANYA: MAKANAN PANAS MASUK KULKAS',520,26,C.DARK,'#fff',fin(t,tKata));if(t>T('bikin cepat')-.2)P('BIKIN BASI & KULKAS RUSAK',610,30,C.GRN,'#06210f',fin(t,T('bikin cepat')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{room();steamRun(t,1,TP);VR(1.9)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#c0306a',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tBak,d3:(t,lt)=>{room();steamRun(t,0.6,TP);bacRun(t,Math.round(lerp(6,120,ez(lt/3.5))),TP);look([0.0,1.25,0.7],[-0.65,0.8,0],2.1)},ov:(t,lt)=>{P('BAKTERI PALING CEPAT BERKEMBANG',520,28,C.DARK,'#fff',fin(t,tBak));thermo(t,lerp(80,30,ez(lt/3)),fin(t,T('suhu hangat')-.2));if(t>T('lima sampai')-.2)P('5–60°C',610,40,C.RED,'#fff',fin(t,T('lima sampai')-.2))}},
  {t0:tMak,d3:(t,lt)=>{room();steamRun(t,0.2,TP);bacRun(t,Math.round(lerp(20,260,ez((lt-1)/3))),TP);VT(1.55)},ov:(t,lt)=>{P('DI SUHU RUANG > 2 JAM',520,32,C.DARK,'#fff',fin(t,tMak+.2));clock(t,lerp(0,2,ez(lt/2.2)),fin(t,tMak+.2),W/2+300,780);if(t>T('berlipatlipat')-.3)P('BAKTERI BERLIPAT-LIPAT',610,32,C.RED,'#fff',fin(t,T('berlipatlipat')-.3))}},
  {t0:tKul,d3:(t,lt)=>{room();openFr(1-ez((lt-1.6)/0.8));pot.position.set(0.75,0.97,-0.75);steamRun(t,0.7*(1-ez(lt/3)),pot.position);VR(1.6)},ov:t=>{P('KULKAS SEKARANG KUAT',520,32,C.BLU,'#06121f',fin(t,tKul));if(t>T('cuma kerjanya')-.2)P('CUMA KERJA SEDIKIT LEBIH BERAT',610,28,C.DARK,'#fff',fin(t,T('cuma kerjanya')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{room();const sp=t>tBagi-0.2;openFr(sp?1:0.0);if(!sp){pot.position.copy(TP);steamRun(t,0.8,TP)}else{pot.visible=false;steamRun(t,0.4,TP);boxes.forEach((b,i)=>{b.visible=true;const m=ez((t-tBagi-0.3-i*0.35)/0.9);b.position.set(lerp(-0.85+i*0.25,0.62+i*0.13,m),lerp(0.79,[0.52,0.97,1.32][i]+0.01,m),lerp(0,-0.72,m))})}VR(1.75)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['MAKANAN PANAS BOLEH MASUK KULKAS','YANG BIKIN BASI: DIBIARKAN DI LUAR','BAGI KE WADAH KECIL, MAKS 2 JAM'],hook:{lines:['SAYUR DIBIARIN SEMALAMAN','BIAR DINGIN DULU?'],t1:tSay},clips:[{t0:0,t1:tSay+0.05,src:'clip/v2642.mp4',ss:2}]};
}
