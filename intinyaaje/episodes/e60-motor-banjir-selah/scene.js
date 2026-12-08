// e60 Motor mogok habis banjir, diselah? — hydrolock: air di ruang bakar, piston nabrak air, stang seher bengkok
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 S.background=new THREE.Color('#dfe6ee');
 Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});sun.position.set(1.8,4,2.6);
 const M=(c,r=.5,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const glass=(c='#d6e4f5',op=.18)=>new THREE.MeshPhysicalMaterial({color:c,roughness:.1,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false});
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(14,14),M('#cfd5dc',.9)));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 // ===== mesin cutaway
 const eng=add(new THREE.Group());const metal=M('#b8bec8',.3,.85),dark=M('#5b6270',.4,.6);
 const cc=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.5,0.6),glass());cc.position.y=0.27;eng.add(cc);
 const ed=m=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:'#7d8aa0'}));e.position.copy(m.position);eng.add(e)};ed(cc);
 const cyl=new THREE.Mesh(new THREE.CylinderGeometry(0.21,0.21,0.62,40,1,true),glass('#d6e4f5',.22));cyl.position.y=0.83;eng.add(cyl);
 const head=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.22,0.5),glass('#d6e4f5',.22));head.position.y=1.25;eng.add(head);ed(head);
 const oilM=M('#e2a019',.15,0,{emissive:'#6a4200',emissiveIntensity:.4,transparent:true,opacity:.9});const sump=new THREE.Mesh(new THREE.BoxGeometry(0.94,0.1,0.54),oilM);sump.position.y=0.07;eng.add(sump);
 const piston=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.16,40),metal);piston.castShadow=true;eng.add(piston);
 const crank=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.08,32),metal);crank.rotation.x=Math.PI/2;crank.position.set(0,0.3,0);eng.add(crank);
 const pin=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.14,12),dark);pin.rotation.x=Math.PI/2;eng.add(pin);
 const rodM=M('#5b6270',.4,.6,{emissive:'#ff1a00',emissiveIntensity:0});const rA=new THREE.Mesh(new THREE.BoxGeometry(0.06,1,0.05),rodM),rB=rA.clone();eng.add(rA,rB);
 const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
 const seg=(m,a,b)=>{const d=new THREE.Vector3().subVectors(b,a);m.position.copy(a).addScaledVector(d,.5).setZ(0.03);m.scale.y=d.length();m.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize())};
 // busi di kepala silinder
 const busi=new THREE.Group();const cer=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,0.16,20),M('#f4f4f0',.3));cer.position.y=0.1;const hex=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.04,6),metal);const thr=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.08,16),metal);thr.position.y=-0.06;busi.add(cer,hex,thr);busi.position.set(0,1.38,0);eng.add(busi);
 // air di ruang bakar
 const waterM=new THREE.MeshPhysicalMaterial({color:'#2f8cff',roughness:.1,transparent:true,opacity:.55,depthWrite:false});
 const wcyl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,1,40),waterM);eng.add(wcyl);
 const setWater=(h)=>{wcyl.visible=h>0.005;wcyl.scale.y=Math.max(h,0.001);wcyl.position.y=1.14-h/2};
 // saluran masuk (saringan udara) + tetesan air
 const intake=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.8,16,1,true),glass('#ffffff',.3));intake.rotation.z=Math.PI/2.6;intake.position.set(-0.55,1.3,0);eng.add(intake);
 const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(0.025,10,8),new THREE.MeshStandardMaterial({color:'#2f8cff',roughness:.1}),40);eng.add(drops);const o=new THREE.Object3D();
 function dropRun(t,k,mode='in'){for(let i=0;i<40;i++){const u=(t*0.8+rnd(i))%1;if(k<=0){o.scale.setScalar(0)}else if(mode=='in'){o.position.set(lerp(-0.92,-0.12,u),lerp(1.48,1.18,u)+0.02*Math.sin(i),(rnd(i*3)-.5)*0.04);o.scale.setScalar(1)}else{const a=rnd(i*5)*6.28;o.position.set(Math.cos(a)*u*0.25,1.4+u*0.6-u*u*0.4,Math.sin(a)*u*0.25);o.scale.setScalar(1-u)}o.updateMatrix();drops.setMatrixAt(i,o.matrix)}drops.instanceMatrix.needsUpdate=true}
 const LR=0.5,CR=0.12;
 // a: sudut engkol; lim: batas atas piston (y tengah piston), perm: bengkok permanen 0..1
 function engine(a,{lim=9,perm=0}={}){const px=CR*Math.sin(a),py=0.3+CR*Math.cos(a);pin.position.set(px,py,0.06);crank.rotation.z=-a;
  const yFree=py+Math.sqrt(LR*LR-px*px)+0.02;const y=Math.min(yFree,lim);piston.position.set(0,y,0);
  const P1=V(px,py),P2=V(0,y-0.02);const d=P1.distanceTo(P2);let off=Math.sqrt(Math.max(0,LR*LR/4-d*d/4));off=Math.max(off,perm*0.07);
  const mid=P1.clone().add(P2).multiplyScalar(.5);const dir=P2.clone().sub(P1).normalize();const nrm=V(-dir.y,dir.x);mid.addScaledVector(nrm,off);seg(rA,P1,mid);seg(rB,mid,P2);
  rodM.emissiveIntensity=cl(off/0.05)*0.8;return off}
 // ===== motor + banjir
 const moto=add(new THREE.Group());const wh=x=>{const w=new THREE.Mesh(new THREE.TorusGeometry(0.28,0.07,14,32),M('#1d1f24',.8));w.position.set(x,0.33,0);w.castShadow=true;const rim=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.04,24),M('#9aa3ad',.3,.8));rim.rotation.x=Math.PI/2;rim.position.copy(w.position);moto.add(w,rim)};wh(-0.62);wh(0.62);
 const bodyM=M('#c62828',.35,.2);const b1=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.22,0.26),bodyM);b1.position.set(-0.05,0.62,0);b1.rotation.z=-0.12;const seat=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.08,0.28),M('#222',.7));seat.position.set(-0.25,0.78,0);
 const fork=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.7,10),M('#9aa3ad',.3,.8));fork.position.set(0.55,0.7,0);fork.rotation.z=0.35;const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.6,10),M('#333',.5));bar.rotation.x=Math.PI/2;bar.position.set(0.45,1.03,0);
 const lampF=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),M('#fff6d0',.2,0,{emissive:'#ffe9a0',emissiveIntensity:.3}));lampF.position.set(0.58,0.9,0);const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.05,0.6,14),M('#777',.3,.8));ex.rotation.z=Math.PI/2.2;ex.position.set(-0.35,0.36,0.17);
 moto.add(b1,seat,fork,bar,lampF,ex);moto.traverse(m=>{if(m.isMesh)m.castShadow=true});
 const flood=add(new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshPhysicalMaterial({color:'#7a6a4a',roughness:.15,transparent:true,opacity:.78})));flood.rotation.x=-Math.PI/2;
 const rip=add(new THREE.Group());for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,0.01,6,48),new THREE.MeshBasicMaterial({color:'#e8dcc0',transparent:true,opacity:.5}));r.rotation.x=Math.PI/2;rip.add(r)}
 const ripRun=t=>rip.children.forEach((r,i)=>{const u=(t*0.5+i/3)%1;r.scale.setScalar(0.3+u*1.4);r.material.opacity=0.5*(1-u)});
 // busi close-up (besar)
 const big=add(new THREE.Group());{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.16,0.6,24),M('#f4f4f0',.3));c.position.y=0.4;const h=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.14,6),metal);const th=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.32,20),metal);th.position.y=-0.23;const el=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.1,0.03),metal);el.position.set(0.05,-0.43,0);big.add(c,h,th,el);big.position.set(0,1.0,0)}
 const bdrops=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshPhysicalMaterial({color:'#7cc0ff',roughness:.05,transparent:true,opacity:.8}),24);add(bdrops);
 for(let i=0;i<24;i++){o.position.set((rnd(i)-.5)*0.24,0.55+(rnd(i*3)-.5)*0.6,0.13+rnd(i*7)*0.03);o.scale.setScalar(0.6+rnd(i*9));o.updateMatrix();bdrops.setMatrixAt(i,o.matrix)}
 const tBesok=T('besoknya'),tKata=T('kata orang'),tSiapa=T('siapa yang'),tLewat=T('lewat knalpot'),tMasalah=T('masalahnya'),tPiston=T('piston naik'),tStang=T('stang sehernya'),tBengkok=T('bengkok'),tJadi=WT(I('jadi motor'));
 const shake=(k,t)=>{if(k<=0)return;cam.position.x+=Math.sin(t*61)*0.03*k;cam.position.y+=Math.cos(t*47)*0.03*k};
 const VE=(f=1.75)=>look([0.55,1.0,1.6],[0,0.8,0],f);
 const VM=()=>look([1.6,1.1,2.4],[0,0.5,0],1.45);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const engOnly=()=>{show(eng,floor);busi.position.y=1.38;busi.visible=true;dropRun(0,0);setWater(0)};
 // selah: engkol diputar cepat; t0 = saat mulai
 const hit=(t,t0,hz=2.2)=>{const a=Math.PI+Math.max(0,t-t0)*hz*6.283;return a};
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{engOnly();setWater(0.26);const a=Math.min(hit(t,0.25,1.1),Math.PI*2+0.0);const off=engine(a,{lim:0.8,perm:t>1.0?1:0});VE(1.55);shake(t>0.75&&t<1.4?1:0,t)},ov:(t)=>{const f=cl(1-Math.abs(t-0.95)/0.2);if(f>0){X.fillStyle=`rgba(255,40,20,${0.35*f})`;X.fillRect(0,0,W,H)}}},
  {t0:tBesok-0.6,d3:(t,lt)=>{show(moto,flood,rip,floor);moto.position.set(0,-0.05,0);moto.rotation.y=-0.3;flood.position.set(0,0.42,0);flood.scale.setScalar(1);rip.position.set(0,0.43,0);ripRun(t);VM()},ov:t=>{P('BESOKNYA, KATA BENGKEL:',520,30,C.DARK,'#fff',fin(t,tBesok));if(t>T('turun mesin')-.2)P('TURUN MESIN',610,40,C.RED,'#fff',fin(t,T('turun mesin')-.2))}},
  {t0:tKata,d3:(t,lt)=>{show(big,bdrops,floor);big.rotation.y=t*0.4;bdrops.rotation.y=t*0.4;look([0.4,1.2,1.3],[0,1.0,0],2.1)},ov:t=>{P('KATA ORANG: CUMA BUSI BASAH',520,30,C.DARK,'#fff',fin(t,tKata));if(t>T('diselah terus')-.2)P('DISELAH TERUS NANTI NYALA',610,30,C.GRN,'#06210f',fin(t,T('diselah terus')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{show(moto,flood,rip,floor);moto.position.set(0,-0.05,0);moto.rotation.y=-0.3+0.1*lt;flood.position.set(0,0.42,0);flood.scale.setScalar(1);rip.position.set(0,0.43,0);ripRun(t);VM()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#c0306a',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tLewat,d3:(t,lt)=>{engOnly();dropRun(t,1,'in');setWater(0.03+0.22*ez((t-T('air bisa'))/2.2));engine(Math.PI);look([0.2,1.2,1.7],[-0.25,1.0,0],1.6)},ov:t=>{P('LEWAT KNALPOT / SARINGAN UDARA',520,28,C.DARK,'#fff',fin(t,tLewat));if(t>T('ruang bakar')-.3)P('AIR MASUK RUANG BAKAR',610,32,C.BLU,'#06121f',fin(t,T('ruang bakar')-.3))}},
  {t0:tMasalah,d3:(t,lt)=>{engOnly();setWater(0.26);const a=Math.PI+Math.PI*0.85*ez(lt/1.4);engine(a,{lim:0.8});VE(1.5)},ov:t=>{P('UDARA BISA DIMAMPATKAN',520,28,C.DARK,'#fff',fin(t,tMasalah));if(t>T('air nggak')-.2)P('AIR NGGAK BISA',610,36,C.RED,'#fff',fin(t,T('air nggak')-.2))}},
  {t0:tPiston,d3:(t,lt)=>{engOnly();setWater(0.26);const tc=T('nabrak');const a=t<tc?Math.PI+Math.PI*0.7*ez((t-tPiston)/(tc-tPiston)):Math.PI*1.7+(Math.PI*0.3+0.6)*ez((t-tc)/((tStang+0.1)-tc));engine(Math.min(a,Math.PI*2+0.6),{lim:0.8,perm:t>tStang?1:0});VE(t>tStang-.3?1.35:1.6);shake(t>tc&&t<tc+0.4||t>tStang&&t<tStang+0.5?1:0,t)},ov:t=>{P('PISTON NAIK',520,30,C.DARK,'#fff',fin(t,tPiston));if(t>T('nabrak')-.1)P('NABRAK AIR = KAYAK TEMBOK',610,30,C.BLU,'#06121f',fin(t,T('nabrak')-.1));if(t>tStang-.1)P('STANG SEHER',700,32,C.YEL,'#111',fin(t,tStang-.1));if(t>tBengkok-.1)txt('BENGKOK!',W/2,820,110,C.RED,{a:fin(t,tBengkok-.1,.15)})}},
  {t0:tJadi,d3:(t,lt)=>{const tb=T('buka busi'),tbg=T('buang airnya');if(t<tb-0.3){show(moto,flood,floor);const m=ez((t-T('dorong'))/1.6);moto.position.set(lerp(0,2.2,m),-0.05+0.05*m,0);flood.position.set(-3.2,0.42,0);flood.scale.setScalar(0.5);moto.rotation.y=0;look([2.4,1.2,3.2],[1.2,0.5,0],1.3)}else{engOnly();setWater(0.26*(1-ez((t-tbg)/1.6)));busi.position.y=1.38+0.5*ez((t-tb+0.3)/0.6);dropRun(t,t>tbg?1:0,'out');engine(Math.PI+(t-tbg)*1.5,{lim:0.8});look([0.6,1.3,1.8],[0,1.0,0],1.65)}}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['MOTOR HABIS BANJIR: JANGAN DISELAH','DORONG KE TEMPAT KERING, BUKA BUSI','BUANG AIRNYA, CEK OLI DULU'],hook:{lines:['MOTOR HABIS BANJIR','DISELAH = TURUN MESIN?'],t1:tBesok-0.6},clips:[]};
}
