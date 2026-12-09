// Aset bersama batch 10 (e65–e70): jalan, hujan, motor, mobil, orang, genangan, percikan, bintang tanya
export function makeB10(K){
 const {THREE,S,add,lerp,ez,cl,rnd}=K;
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const o=new THREE.Object3D();
 function road(w=7,len=60){const g=add(new THREE.Group());const r=new THREE.Mesh(new THREE.PlaneGeometry(w,len),M('#2c3037',.35,.1));r.rotation.x=-Math.PI/2;r.receiveShadow=true;g.add(r);
  const side=new THREE.Mesh(new THREE.PlaneGeometry(40,len),M('#3d4a3a',.9));side.rotation.x=-Math.PI/2;side.position.y=-0.01;g.add(side);
  for(let i=-15;i<15;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.12,1.4),M('#e8e8e0',.5));s.rotation.x=-Math.PI/2;s.position.set(0,0.004,i*3);g.add(s)}
  for(const x of [-w/2+0.15,w/2-0.15]){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.1,len),M('#e8e8e0',.5));s.rotation.x=-Math.PI/2;s.position.set(x,0.004,0);g.add(s)}return g}
 function rain(n=600,sx=10,sz=14){const r=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.005,0.005,0.3,4),new THREE.MeshBasicMaterial({color:'#c4d2ff',transparent:true,opacity:.4}),n);add(r);
  r.userData.run=(t,cx=0,cz=0,cy=0,sp=1.6)=>{for(let i=0;i<n;i++){const u=(t*sp+rnd(i))%1;o.position.set(cx+(rnd(i*3)-.5)*sx,cy+7*(1-u),cz+(rnd(i*7)-.5)*sz);o.rotation.set(0,0,0.1);o.scale.setScalar(1);o.updateMatrix();r.setMatrixAt(i,o.matrix)}r.instanceMatrix.needsUpdate=true};return r}
 // lampu kendaraan: emissive yang bisa dikedipkan + sprite cahaya
 const lampMat=(c)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0,roughness:.3});
 const gcv=document.createElement('canvas');gcv.width=gcv.height=64;{const g=gcv.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.25,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}
 const gtex=new THREE.CanvasTexture(gcv);
 const glowOf=(m,c,sz)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gtex,color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.setScalar(sz);sp.position.copy(m.position);m.parent.add(sp);m.userData.glow=sp};
 function car(col='#c0392b'){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.42,1.9),M(col,.3,.3));b.position.y=0.42;const t=new THREE.Mesh(new THREE.BoxGeometry(0.82,0.36,1.0),M('#22303c',.1,.3));t.position.set(0,0.8,0.05);g.add(b,t);
  for(const x of [-0.42,0.42])for(const z of [-0.62,0.62]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.14,20),M('#111',.8));w.rotation.z=Math.PI/2;w.position.set(x,0.2,z);g.add(w)}
  const L={};const mk=(name,c,x,y,z,sx=0.16,sy=0.08)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,0.03),lampMat(c));m.position.set(x,y,z);g.add(m);L[name]=m;glowOf(m,c,name[0]=='f'?0.9:0.55)};
  mk('rl','#ff8a00',-0.34,0.5,-0.96);mk('rr','#ff8a00',0.34,0.5,-0.96);mk('tl','#ff2020',-0.2,0.52,-0.96,0.1);mk('tr','#ff2020',0.2,0.52,-0.96,0.1);
  mk('fl','#fff4cc',-0.3,0.45,0.96,0.18);mk('fr','#fff4cc',0.3,0.45,0.96,0.18);mk('sl','#ff8a00',-0.42,0.45,0.94,0.06);mk('sr','#ff8a00',0.42,0.45,0.94,0.06);
  g.userData.L=L;g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
 function moto(col='#1e5fa8'){const g=new THREE.Group();const wh=z=>{const w=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.06,12,28),M('#1d1f24',.8));w.rotation.y=Math.PI/2;w.position.set(0,0.27,z);g.add(w)};wh(-0.5);wh(0.5);
  const b=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.2,0.8),M(col,.35,.2));b.position.set(0,0.52,-0.05);const s=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.07,0.5),M('#222',.7));s.position.set(0,0.66,-0.2);
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.55,8),M('#333',.5));bar.rotation.z=Math.PI/2;bar.position.set(0,0.88,0.42);g.add(b,s,bar);
  const L={};const mk=(n,c,x,y,z,s=0.05)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(s,s,0.03),lampMat(c));m.position.set(x,y,z);g.add(m);L[n]=m;glowOf(m,c,0.4)};
  mk('rl','#ff8a00',-0.12,0.6,-0.5);mk('rr','#ff8a00',0.12,0.6,-0.5);mk('tl','#ff2020',0,0.62,-0.5,0.07);mk('fl','#fff4cc',0,0.75,0.5,0.09);
  g.userData.L=L;g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
 // atur lampu: mode 'hazard' | 'left' | 'right' | 'off'; head = lampu utama
 function lights(v,t,{mode='off',head=0,tail=0}={}){const L=v.userData.L;const on=Math.floor(t*2.6)%2==0?1:0;
  const set=(k,x)=>{if(L[k]){L[k].material.emissiveIntensity=x;if(L[k].userData.glow)L[k].userData.glow.material.opacity=Math.min(1,x/2.5)}};
  set('rl',(mode=='hazard'||mode=='left')?on*3:0);set('rr',(mode=='hazard'||mode=='right')?on*3:0);set('sl',(mode=='hazard'||mode=='left')?on*3:0);set('sr',(mode=='hazard'||mode=='right')?on*3:0);
  set('tl',tail*2.2);set('tr',tail*2.2);set('fl',head*2.5);set('fr',head*2.5)}
 function person(col,pants='#2b3a55'){const g=new THREE.Group();const m=M(col,.6,0,{emissive:'#4fb3ff',emissiveIntensity:0}),sk=M('#c58c62',.6,0,{emissive:'#4fb3ff',emissiveIntensity:0}),pm=M(pants,.7,0,{emissive:'#4fb3ff',emissiveIntensity:0});
  const cap=(r,h,x,y,mat,par=g)=>{const c=new THREE.Mesh(new THREE.CapsuleGeometry(r,h,6,12),mat);c.position.set(x,y,0);c.castShadow=true;par.add(c);return c};
  const legL=new THREE.Group();legL.position.set(-0.09,0.82,0);cap(0.07,0.7,0,-0.4,pm,legL);const legR=legL.clone();legR.position.x=0.09;g.add(legL,legR);
  cap(0.17,0.45,0,1.12,m);const h=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,14),sk);h.position.y=1.6;h.castShadow=true;g.add(h);
  const arm=(x)=>{const a=new THREE.Group();a.position.set(x,1.38,0);cap(0.05,0.48,0,-0.28,sk,a);g.add(a);return a};
  g.userData={aR:arm(-0.24),aL:arm(0.24),legL,legR,mats:[m,sk,pm],head:h};return g}
 function walk(p,t,k=1){const s=Math.sin(t*6)*0.45*k;p.userData.legL.rotation.x=s;p.userData.legR.rotation.x=-s;p.userData.aR.rotation.x=-s*0.8;p.userData.aL.rotation.x=s*0.8}
 // percikan / partikel serbaguna
 function sparks(n,col,size=0.016){const sp=new THREE.InstancedMesh(new THREE.SphereGeometry(size,6,5),new THREE.MeshBasicMaterial({color:col}),n);add(sp);
  sp.userData.run=(t,pts,k=1,R=0.2)=>{for(let i=0;i<n;i++){if(k<=0||!pts.length)o.scale.setScalar(0);else{const p=pts[i%pts.length];const u=(t*4+rnd(i))%1;const a=rnd(i*3)*6.28,b=rnd(i*7)*3.14;const r=0.04+u*R;o.position.set(p.x+Math.cos(a)*Math.sin(b)*r,p.y+Math.cos(b)*r,p.z+Math.sin(a)*Math.sin(b)*r);o.scale.setScalar((1-u)*1.6*k)}o.updateMatrix();sp.setMatrixAt(i,o.matrix)}sp.instanceMatrix.needsUpdate=true};return sp}
 function water(w=20,d=20,col='#6f6146',op=.8){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshPhysicalMaterial({color:col,roughness:.12,transparent:true,opacity:op}));m.rotation.x=-Math.PI/2;add(m);return m}
 return {M,road,rain,car,moto,lights,person,walk,sparks,water,lampMat};
}
