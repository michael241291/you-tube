// e48 Motor injeksi perlu dipanasin? — mesin cutaway: oli turun ke bak, pompa oli naik ke atas, digeber = gesekan, injektor, asap knalpot
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p3713480','p8192323'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#e7e9ee');
 Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:0.5,far:12});sun.position.set(1.8,4,2.6);
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.MeshStandardMaterial({color:'#d9dce3',roughness:.9})));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const eng=add(new THREE.Group());
 const glass=(c='#cfe3ff',op=.16)=>new THREE.MeshPhysicalMaterial({color:c,roughness:.1,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false});
 const metal=new THREE.MeshStandardMaterial({color:'#b8bec8',metalness:.85,roughness:.3});
 const dark=new THREE.MeshStandardMaterial({color:'#5b6270',metalness:.6,roughness:.4});
 const oilM=new THREE.MeshPhysicalMaterial({color:'#e2a019',roughness:.1,transmission:0,transparent:true,opacity:.9,emissive:'#6a4200',emissiveIntensity:.4});
 // blok mesin transparan
 const crankcase=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.5,0.6),glass('#d6e4f5',.18));crankcase.position.y=0.27;eng.add(crankcase);
 const edges=(m)=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:'#7d8aa0'}));e.position.copy(m.position);eng.add(e)};edges(crankcase);
 const cyl=new THREE.Mesh(new THREE.CylinderGeometry(0.21,0.21,0.62,40,1,true),glass('#d6e4f5',.2));cyl.position.y=0.83;eng.add(cyl);
 const head=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.22,0.5),glass('#d6e4f5',.2));head.position.y=1.25;eng.add(head);edges(head);
 // oli di bak bawah
 const sump=new THREE.Mesh(new THREE.BoxGeometry(0.94,1,0.54),oilM);eng.add(sump);
 const setSump=h=>{sump.scale.y=h;sump.position.y=0.03+h/2};
 // lapisan oli di dinding silinder
 const filmM=new THREE.MeshStandardMaterial({color:'#e2a019',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,emissive:'#7a4d00',emissiveIntensity:.5});
 const film=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.6,40,1,true),filmM);film.position.y=0.83;eng.add(film);
 // piston, stang, kruk
 const piston=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.16,40),metal);piston.castShadow=true;eng.add(piston);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(0.19,0.008,8,40),dark);ring.rotation.x=Math.PI/2;piston.add(ring);ring.position.y=0.05;
 const rod=new THREE.Mesh(new THREE.BoxGeometry(0.06,1,0.05),dark);eng.add(rod);
 const crank=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.08,32),metal);crank.rotation.x=Math.PI/2;crank.position.set(0,0.3,0);eng.add(crank);
 const pin=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.14,12),dark);pin.rotation.x=Math.PI/2;eng.add(pin);
 // klep
 const valves=[-0.1,0.1].map(x=>{const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.22,8),metal);st.position.y=0.11;const d=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.04,0.02,20),metal);g.add(st,d);g.position.set(x,1.15,0);eng.add(g);return g});
 const vFilmM=filmM.clone();const vFilm=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.2,0.48),vFilmM);vFilm.position.y=1.25;eng.add(vFilm);
 let ph=0,lastT=0;
 function run(t,hz){const dt=cl(t-lastT,0,0.05);lastT=t;ph+=dt*hz*6.283;const a=ph;const r=0.12;const px=r*Math.sin(a),py=0.3+r*Math.cos(a);pin.position.set(px,py,0.06);crank.rotation.y=0;crank.rotation.z=-a;
  const pyP=py+Math.sqrt(0.5*0.5-px*px)+0.02;piston.position.set(0,pyP,0);const mx=px/2,my=(py+pyP)/2;rod.position.set(mx,my,0.03);rod.scale.y=Math.hypot(px,pyP-py);rod.rotation.z=Math.atan2(px,pyP-py);
  valves.forEach((v,i)=>{v.position.y=1.15-0.03*Math.max(0,Math.sin(a/2+i*Math.PI))})}
 // jalur oli: dari bak naik di samping, masuk kepala silinder
 const path=new THREE.CatmullRomCurve3([new THREE.Vector3(0.38,0.08,0.18),new THREE.Vector3(0.44,0.3,0.2),new THREE.Vector3(0.44,0.9,0.2),new THREE.Vector3(0.4,1.25,0.2),new THREE.Vector3(0.15,1.3,0.15),new THREE.Vector3(-0.15,1.28,0)]);
 const tube=new THREE.Mesh(new THREE.TubeGeometry(path,60,0.025,8,false),glass('#ffffff',.35));eng.add(tube);
 const NO=70,oilP=new THREE.InstancedMesh(new THREE.SphereGeometry(0.022,8,6),oilM,NO);eng.add(oilP);const o=new THREE.Object3D();
 function oilFlow(t,k,speed=0.35){for(let i=0;i<NO;i++){const u=(t*speed+i/NO)%1;const vis=u<k?1:0;path.getPointAt(u,o.position);o.scale.setScalar(vis);o.updateMatrix();oilP.setMatrixAt(i,o.matrix)}oilP.instanceMatrix.needsUpdate=true}
 // tetes oli turun (semalaman)
 const ND=40,drips=new THREE.InstancedMesh(new THREE.SphereGeometry(0.02,8,6),oilM,ND);eng.add(drips);
 function drip(t,k){for(let i=0;i<ND;i++){const u=(t*0.4+rnd(i))%1;const a=rnd(i+1)*6.28,rr=0.12+rnd(i+2)*0.08;o.position.set(rr*Math.cos(a),lerp(1.2,0.1,u),rr*Math.sin(a));o.scale.setScalar(k);o.updateMatrix();drips.setMatrixAt(i,o.matrix)}drips.instanceMatrix.needsUpdate=true}
 // percikan gesekan
 const NS=60,spark=new THREE.InstancedMesh(new THREE.SphereGeometry(0.012,6,4),new THREE.MeshBasicMaterial({color:'#ff6a2a'}),NS);eng.add(spark);
 function sparks(t,k){for(let i=0;i<NS;i++){const u=(t*2+rnd(i))%1;const a=rnd(i+1)*6.28;const y=piston.position.y+(rnd(i+2)-.5)*0.1;o.position.set((0.2+u*0.12)*Math.cos(a),y+u*0.05,(0.2+u*0.12)*Math.sin(a));o.scale.setScalar(k*(1-u));o.updateMatrix();spark.setMatrixAt(i,o.matrix)}spark.instanceMatrix.needsUpdate=true}
 // injektor + semprotan bensin
 const inj=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.02,0.22,12),new THREE.MeshStandardMaterial({color:'#2f3a4d',metalness:.5,roughness:.4}));inj.position.set(-0.45,1.42,0);inj.rotation.z=-0.9;eng.add(inj);
 const intake=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.4,16,1,true),glass('#ffffff',.3));intake.position.set(-0.43,1.25,0);intake.rotation.z=Math.PI/2+0.4;eng.add(intake);
 const NF=80,fuel=new THREE.InstancedMesh(new THREE.SphereGeometry(0.009,6,4),new THREE.MeshBasicMaterial({color:'#7fd4ff'}),NF);eng.add(fuel);
 function spray(t,k){for(let i=0;i<NF;i++){const u=(t*1.5+rnd(i))%1;const sp=(rnd(i+1)-.5)*0.5*u,sz=(rnd(i+2)-.5)*0.25*u;o.position.set(-0.38+u*0.25+sp*0.2,1.34-u*0.12+sp*0.2,sz);o.scale.setScalar(k*(u<0.95?1:0));o.updateMatrix();fuel.setMatrixAt(i,o.matrix)}fuel.instanceMatrix.needsUpdate=true}
 // knalpot + asap
 const exh=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.3,1.25,-0.05),new THREE.Vector3(0.6,1.2,-0.1),new THREE.Vector3(0.75,0.5,-0.1),new THREE.Vector3(1.2,0.25,-0.1)]),40,0.032,10,false),dark);eng.add(exh);
 const NK=90,smoke=new THREE.InstancedMesh(new THREE.SphereGeometry(0.05,10,8),new THREE.MeshStandardMaterial({color:'#9aa0a8',transparent:true,opacity:.6,depthWrite:false}),NK);eng.add(smoke);
 function smokeAnim(t,k){for(let i=0;i<NK;i++){const u=(t*0.35+rnd(i))%1;o.position.set(1.22+u*0.9+(rnd(i+1)-.5)*0.3*u,0.25+u*0.8+(rnd(i+2)-.5)*0.2*u,-0.1+(rnd(i+3)-.5)*0.4*u);o.scale.setScalar(k*(0.5+u*2.2));o.updateMatrix();smoke.setMatrixAt(i,o.matrix)}smoke.instanceMatrix.needsUpdate=true}
 const reset=()=>{oilFlow(0,0);drip(0,0);sparks(0,0);spray(0,0);smokeAnim(0,0);filmM.opacity=0;vFilmM.opacity=0;cyl.material.color.set('#d6e4f5');cyl.material.opacity=.2};
 // jam 2D
 function clock(cx,cy,r,min,col){X.save();X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(cx,cy,r,0,7);X.fill();X.lineWidth=8;X.strokeStyle='#1b2230';X.stroke();X.fillStyle=col;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r-10,-Math.PI/2,-Math.PI/2+min/60*6.283);X.fill();X.restore()}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tSemalam=T('semalaman motor'),tAtas=T('bagian atas'),tHidup=T('waktu mesin hidup'),tGeber=T('kalau langsung digeber'),tInj=T('sistem injeksi'),tOli=T('tapi soal oli'),tMasalah=T('masalahnya dipanasin'),tAsap=T('dan asapnya'),tJadi=WT(I('jadi motor injeksi'));
 const V=[0.9,0.95,2.0],TG=[0.15,0.72,0];
 const scenes=[
  {t0:0,photo:'p3713480',ov:t=>{pill('DIPANASIN 10 MENIT?',W/2,520,34,C.DARK,'#fff',fin(t,.3));if(t>T('sepuluh menit')-.2){const k=ez((t-T('sepuluh menit')+.2)/1.2);clock(W/2,760,90,10*k,C.YEL)}}},
  {t0:tKata,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.2);run(t,1.4);eng.rotation.y=-0.35+lt*0.05;look(V,TG,2.35)},ov:t=>pill('KATA ORANG: INJEKSI NGGAK PERLU',W/2,520,28,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p8192323',ov:t=>{pill('KATA LAINNYA: HARUS LAMA',W/2,520,30,C.DARK,'#fff',fin(t,tAda));if(t>T('sambil digeber')-.2)pill('SAMBIL DIGEBER',W/2,610,34,C.RED,'#fff',fin(t,T('sambil digeber')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.2);run(t,1.4);eng.rotation.y=-0.6+lt*0.2;look(V,TG,2.35)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#e0a100',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tSemalam,d3:(t,lt)=>{reset();show(eng,floor);const k=ez(lt/3);setSump(lerp(0.08,0.2,k));drip(t,1-ez((lt-3)/0.5));filmM.opacity=lerp(.35,.05,k);vFilmM.opacity=lerp(.4,.03,k);run(t,0);eng.rotation.y=-0.35;look(V,TG,2.35)},ov:t=>{pill('SEMALAMAN DIAM',W/2,520,32,C.DARK,'#fff',fin(t,tSemalam+.2));if(t>T('oli turun')-.2)pill('OLI TURUN KE BAWAH',W/2,610,32,C.YEL,'#111',fin(t,T('oli turun')-.2))}},
  {t0:tAtas,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.2);filmM.opacity=.08;vFilmM.opacity=.03;run(t,0);eng.rotation.y=-0.35;look([0.6,1.2,1.4],[0,1.0,0],2.2)},ov:t=>{pill('ATAS: PISTON & KLEP',W/2,520,32,C.DARK,'#fff',fin(t,tAtas+.2));if(t>T('lapisan oli tipis')-.2)pill('CUMA LAPISAN OLI TIPIS',W/2,610,32,C.RED,'#fff',fin(t,T('lapisan oli tipis')-.2))}},
  {t0:tHidup,d3:(t,lt)=>{reset();show(eng,floor);const k=ez((t-T('pompa oli')+.2)/2.5);setSump(lerp(0.2,0.15,k));oilFlow(t,k*1.2);filmM.opacity=lerp(.05,.32,ez((t-T('pompa oli')-1)/3));vFilmM.opacity=lerp(.03,.4,ez((t-T('pompa oli')-1)/3));run(t,1.4);eng.rotation.y=-0.35;look(V,TG,2.35)},ov:t=>{pill('POMPA OLI → NAIK KE ATAS',W/2,520,30,C.YEL,'#111',fin(t,T('pompa oli')-.2));if(t>T('butuh waktu')-.2)pill('BUTUH WAKTU SEBENTAR',W/2,610,32,C.DARK,'#fff',fin(t,T('butuh waktu')-.2))}},
  {t0:tGeber,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.2);filmM.opacity=.08;run(t,7);sparks(t,1);cyl.material.color.set('#ff6a4a');cyl.material.opacity=.25+.1*Math.sin(t*20);eng.rotation.y=-0.35;look([0.7,1.0,1.6],[0,0.85,0],2.2)},ov:t=>{pill('LANGSUNG DIGEBER',W/2,520,34,C.RED,'#fff',fin(t,tGeber));if(t>T('belum terlindungi')-.3)pill('GESEKAN BELUM TERLINDUNG',W/2,610,30,C.DARK,'#fff',fin(t,T('belum terlindungi')-.3))}},
  {t0:tInj,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.2);filmM.opacity=.3;spray(t,1);run(t,1.4);eng.rotation.y=0.25;look([-0.4,1.4,1.5],[-0.25,1.15,0],2.1)},ov:t=>{pill('INJEKSI: ATUR BENSIN SAAT DINGIN',W/2,520,28,C.BLU,'#06121f',fin(t,tInj+.2));if(t>T('gampang jalan')-.2)pill('MOTOR GAMPANG JALAN',W/2,610,32,C.GRN,'#06210f',fin(t,T('gampang jalan')-.2))}},
  {t0:tOli,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.17);oilFlow(t,1);filmM.opacity=.3;vFilmM.opacity=.3;run(t,1.4);eng.rotation.y=-0.35+lt*0.1;look(V,TG,2.35)},ov:t=>{pill('SOAL OLI',W/2,520,34,C.YEL,'#111',fin(t,tOli+.1));if(t>T('sama saja')-.3)pill('INJEKSI = KARBURATOR',W/2,610,32,C.DARK,'#fff',fin(t,T('sama saja')-.3))}},
  {t0:tMasalah,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.17);oilFlow(t,1);filmM.opacity=.3;vFilmM.opacity=.35;run(t,1.4);smokeAnim(t,ez((t-tAsap+.3)/1));eng.rotation.y=-0.2;look([0.9,1.1,2.6],[0.75,0.75,0],2.0)},ov:t=>{pill('KELAMAAN = BUANG BENSIN',W/2,520,30,C.RED,'#fff',fin(t,T('kelamaan')-.2));if(t>tAsap-.2)pill('ASAP JANGAN DIHIRUP DI DALAM RUMAH',W/2,610,26,C.DARK,'#fff',fin(t,tAsap-.2))}},
  {t0:tJadi,d3:(t,lt)=>{reset();show(eng,floor);setSump(0.17);oilFlow(t,1);filmM.opacity=.3;vFilmM.opacity=.35;run(t,1.4);eng.rotation.y=-0.35+lt*0.05;look(V,TG,2.5)},ov:t=>{if(t>T('cukup satu')-.2&&t<tJadi+2.2){clock(W/2,1150,70,5*ez((t-T('cukup satu')+.2)/1),C.GRN)}}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['TETAP PERLU DIPANASIN','CUKUP 1–5 MENIT, LANGSAM','JANGAN LANGSUNG DIGEBER'],clips:[]};
}
