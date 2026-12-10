// Set bersama gaya "blocky" (e71+): lampu, jalan kampung, ruangan rumah, motor kotak, partikel, helper kamera.
import {makeBlocky} from '/engine3d/blocky.js';
export function makeBlk(K){
 const {THREE,S,cam,sun,add,look,lerp,ez,cl,rnd}=K;
 const Bk=makeBlocky(K);const M=Bk.M;const box=Bk.box;
 K.R.toneMapping=THREE.NeutralToneMapping||THREE.NoToneMapping;K.R.toneMappingExposure=1.0;
 sun.position.set(3,8,5);sun.intensity=1.8;Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:0.5,far:30});
 const hemi=new THREE.HemisphereLight('#dfe9ff','#4a4030',0.95);S.add(hemi);
 const skySun=Bk.sky('#3d9bff','#d6efff'),skyNight=Bk.sky('#0b1640','#3a4f8c'),skyRain=Bk.sky('#5f7590','#b9c7d6');const cloudsG=Bk.clouds(10);
 const o=new THREE.Object3D();
 // ===== jalan kampung (z=0)
 const street=add(new THREE.Group());{const g=new THREE.Mesh(new THREE.PlaneGeometry(60,60),M('#6c7480',.5));g.rotation.x=-Math.PI/2;g.receiveShadow=true;street.add(g);
  const side=new THREE.Mesh(new THREE.PlaneGeometry(60,4),M('#9aa0a6',.8));side.rotation.x=-Math.PI/2;side.position.set(0,0.005,-3.2);street.add(side);
  for(let i=0;i<20;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.12),M('#f5f6fa',.8));s.rotation.x=-Math.PI/2;s.position.set(-24+i*2.6,0.006,1.6);street.add(s)}
  const cols=['#f6b93b','#78e08f','#82ccdd','#f8a5c2','#e55039','#fad390'];for(let i=0;i<9;i++){const x=-16+i*4;const h=2.6+rnd(i)*1.2;const b=box(3.4,h,2.4,M(cols[i%6],.8));b.position.set(x,h/2,-6);street.add(b);
   const roof=box(3.8,0.3,2.8,M('#b33939',.7));roof.position.set(x,h+0.15,-6);street.add(roof);const d=box(0.8,1.4,0.05,M('#6d4c41'));d.position.set(x-0.6,0.7,-4.78);street.add(d);const w=box(0.9,0.7,0.05,M('#bde0fe',.2));w.position.set(x+0.8,1.4,-4.78);street.add(w)}
  // warung + terpal + spanduk
  const tarp=box(3.2,0.08,1.6,M('#3867d6',.6));tarp.position.set(3.5,2.1,-3.6);tarp.rotation.x=0.15;street.add(tarp);for(const x of [2.0,5.0]){const p=box(0.1,2.1,0.1,M('#555'));p.position.set(x,1.05,-2.9);street.add(p)}
  const meja=box(2.6,0.8,0.7,M('#c8a165',.8));meja.position.set(3.5,0.4,-3.4);street.add(meja);for(let i=0;i<6;i++){const j=box(0.18,0.3,0.18,M(['#e74c3c','#f1c40f','#2ecc71'][i%3],.5));j.position.set(2.5+i*0.4,0.95,-3.4);street.add(j)}
  street.add(Bk.palm(-7,-3.6,3.6));street.add(Bk.palm(9,-3.8,3.2));street.add(Bk.bunting(-6,6,3.3,-2.6,20))}
 // ===== ruangan rumah (pusat z=-20)
 const room=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.PlaneGeometry(12,12),M('#d7b98e',.8));f.rotation.x=-Math.PI/2;f.receiveShadow=true;room.add(f);
  const w1=new THREE.Mesh(new THREE.PlaneGeometry(12,4.5),M('#f3e5c8',.9));w1.position.set(0,2.2,-3.2);room.add(w1);const w2=w1.clone();w2.rotation.y=Math.PI/2;w2.position.set(-4.5,2.2,0);room.add(w2);const w3=w1.clone();w3.rotation.y=-Math.PI/2;w3.position.set(4.5,2.2,0);room.add(w3);
  const sofa=box(2.6,0.5,0.9,M('#c0392b',.8));sofa.position.set(-1.2,0.25,-2.2);room.add(sofa);const sb=box(2.6,0.6,0.2,M('#a93226',.8));sb.position.set(-1.2,0.75,-2.6);room.add(sb);
  const frame=box(1.0,0.7,0.05,M('#2980b9',.5));frame.position.set(1.4,2.3,-3.15);room.add(frame);const jam=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,0.05,24),M('#fff'));jam.rotation.x=Math.PI/2;jam.position.set(-1.2,2.8,-3.15);room.add(jam)}room.position.set(0,0,-20);
 // ===== motor kotak
 function moto(col='#e74c3c'){const g=new THREE.Group();const wh=z=>{const w=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.08,10,24),M('#1d1f24',.8));w.rotation.y=Math.PI/2;w.position.set(0,0.3,z);g.add(w);const r=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.06,12),M('#bbb',.3));r.rotation.z=Math.PI/2;r.position.set(0,0.3,z);g.add(r)};wh(-0.6);wh(0.6);
  const body=box(0.36,0.3,1.0,M(col,.4));body.position.set(0,0.62,0);g.add(body);const seat=box(0.34,0.1,0.6,M('#222',.7));seat.position.set(0,0.82,-0.15);g.add(seat);
  const front=box(0.32,0.5,0.2,M(col,.4));front.position.set(0,0.75,0.5);front.rotation.x=-0.3;g.add(front);const bar=box(0.8,0.06,0.06,M('#333'));bar.position.set(0,1.08,0.52);g.add(bar);
  const lamp=box(0.2,0.12,0.06,M('#fffbe0',.2,{emissive:'#fff3b0',emissiveIntensity:.6}));lamp.position.set(0,0.9,0.63);g.add(lamp);
  const exh=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,0.7,12),M('#9aa0a6',.25,{metalness:.8}));exh.rotation.x=Math.PI/2;exh.position.set(-0.24,0.38,-0.45);g.add(exh);g.userData.exh=exh;return g}
 // ===== partikel serbaguna
 function burst(n,col,size=0.03){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(size,6,5),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9}),n);add(m);
  m.run=(t,t0,from,{sp=1.5,dur=1,up=0.4,spread=1.4,grav=0.6,dir=null}={})=>{const u=t-t0;for(let i=0;i<n;i++){const v=u-rnd(i*17)*dur*0.5;if(v<0||v>dur){o.scale.setScalar(0)}else{const a=(rnd(i)-.5)*spread+(dir??0),b=(rnd(i*3)-.5)*0.9,s=sp*(0.5+rnd(i*5));o.position.set(from.x+Math.sin(a)*s*v,from.y+(b+up)*s*v-grav*v*v,from.z+Math.cos(a)*s*v);o.scale.setScalar(1-v/dur)}o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true};return m}
 // aliran (air dari keran dsb): titik turun di garis
 function stream(n,col,size=0.025){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(size,6,5),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.75}),n);add(m);
  m.run=(t,from,len=1,w=0.04)=>{for(let i=0;i<n;i++){const u=(t*2.2+rnd(i))%1;o.position.set(from.x+(rnd(i*3)-.5)*w,from.y-u*len,from.z+(rnd(i*7)-.5)*w);o.scale.setScalar(1);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true};return m}
 // hujan
 const NR=600,rain=new THREE.InstancedMesh(new THREE.BoxGeometry(0.012,0.32,0.012),new THREE.MeshBasicMaterial({color:'#e3ecff',transparent:true,opacity:.55}),NR);add(rain);
 rain.run=(t,cx=0,cz=0)=>{for(let i=0;i<NR;i++){const u=(t*1.7+rnd(i))%1;o.position.set(cx+(rnd(i*3)-.5)*10,6*(1-u),cz+(rnd(i*7)-.5)*9);o.rotation.set(0,0,0.12);o.updateMatrix();rain.setMatrixAt(i,o.matrix)}rain.instanceMatrix.needsUpdate=true};
 // tanda silang / centang 3D besar
 function mark(ok){const g=new THREE.Group();const m=M(ok?'#2ecc71':'#e74c3c',.4,{emissive:ok?'#1e8449':'#922b21',emissiveIntensity:.4});
  if(ok){const a=box(0.14,0.4,0.14,m);a.position.set(-0.12,-0.05,0);a.rotation.z=0.7;const b=box(0.14,0.8,0.14,m);b.position.set(0.14,0.08,0);b.rotation.z=-0.6;g.add(a,b)}else{const a=box(0.14,0.9,0.14,m);a.rotation.z=0.78;const b=box(0.14,0.9,0.14,m);b.rotation.z=-0.78;g.add(a,b)}add(g);return g}
 // kamera
 const near=(p,dx=0.6,dy=1.55,dz=1.6,f=1.9,ty=1.25)=>look([p.position.x+dx,p.position.y+dy,p.position.z+dz],[p.position.x,p.position.y+ty,p.position.z],f);
 const shake=(k,t)=>{if(k>0){cam.position.x+=Math.sin(t*61)*0.02*k;cam.position.y+=Math.cos(t*47)*0.02*k}};
 const day=()=>{S.background=null;sun.intensity=1.9;hemi.intensity=1.0};const night=()=>{S.background=null;sun.intensity=0.5;hemi.intensity=0.55};
 const setCol=(p,c)=>{const u=p.userData;[u.torso,u.aL.children[0],u.aR.children[0]].forEach(m=>m.material.color.set(c))};
 return {Bk,M,box,hemi,skySun,skyNight,skyRain,cloudsG,street,room,moto,burst,stream,rain,mark,near,shake,day,night,setCol,o};
}
