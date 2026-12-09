// e68 Kabel putus di genangan banjir, aman pakai sandal karet? — arus menyebar di air, beda tegangan antar kaki (tegangan langkah)
import {makeB10} from '/episodes/_shared/b10.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const B=makeB10(K);const M=B.M;
 S.background=new THREE.Color('#4a5668');sun.intensity=1.3;sun.position.set(2,6,4);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:0.5,far:24});
 const hemi=new THREE.HemisphereLight('#c9d6ea','#3a3a2e',0.6);S.add(hemi);
 const ground=add(new THREE.Mesh(new THREE.PlaneGeometry(30,30),M('#555b61',.9)));ground.rotation.x=-Math.PI/2;ground.position.y=-0.3;
 const water=B.water(30,30,'#7a6a4c',.6);water.position.y=0.0;
 const rain=B.rain(500,10,12);
 // rumah2 latar
 const houses=add(new THREE.Group());[[-4,-5,'#d9c7a6'],[0,-6,'#c9d3c1'],[4,-5,'#e3c9b8']].forEach(([x,z,c])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.2,2),M(c,.8));b.position.set(x,0.8,z);const r=new THREE.Mesh(new THREE.ConeGeometry(2.1,1,4),M('#8b3a2a',.7));r.rotation.y=Math.PI/4;r.position.set(x,2.4,z);houses.add(b,r)});
 // tiang + kabel
 const pole=add(new THREE.Group());{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.12,5,10),M('#a3a8ad',.5,.4));p.position.y=2.2;const cb=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.08,0.08),M('#a3a8ad',.5,.4));cb.position.y=4.5;pole.add(p,cb);pole.position.set(2.2,-0.3,-1.5)}
 const TOP=new THREE.Vector3(1.7,4.2,-1.5);let cableMesh=null,ckey='';
 function cable(end){const k=end.toArray().map(v=>v.toFixed(2)).join();if(k===ckey)return;ckey=k;const mid=TOP.clone().lerp(end,0.5);mid.y-=0.4;mid.x-=0.3;const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([TOP,mid,end]),40,0.025,8,false);if(!cableMesh)cableMesh=add(new THREE.Mesh(g,M('#111',.5)));else{cableMesh.geometry.dispose();cableMesh.geometry=g}}
 const HIT=new THREE.Vector3(0.6,0.02,-0.6);
 // cincin tegangan di air
 const rings=add(new THREE.Group());const RC=['#ff2a2a','#ff7a1a','#ffd23f','#9be15d'];for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.RingGeometry(0.25+i*0.55,0.75+i*0.55,64),new THREE.MeshBasicMaterial({color:RC[i],transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=0.03;rings.add(r)}rings.position.copy(HIT);
 const setRings=(k,t)=>{rings.visible=k>0;rings.children.forEach((r,i)=>{r.material.opacity=k*(0.75-i*0.12)*(0.85+0.15*Math.sin(t*8+i));r.scale.setScalar(0.6+0.4*k)})};
 const spk=B.sparks(160,'#fff7c2',0.035);
 const minerals=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,6,5),new THREE.MeshBasicMaterial({color:'#ffe08a'}),160));const o=new THREE.Object3D();
 function minRun(t,k){for(let i=0;i<160;i++){o.position.set(HIT.x+(rnd(i)-.5)*4,-0.05+0.04*Math.sin(t*2+i),HIT.z+(rnd(i*3)-.5)*4);o.scale.setScalar(k);o.updateMatrix();minerals.setMatrixAt(i,o.matrix)}minerals.instanceMatrix.needsUpdate=true}
 const man=add(B.person('#2e86de','#34495e'));
 // sandal
 const sandals=[-1,1].map(s=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.03,0.28),M('#e74c3c',.6));add(m);return m});
 const dots=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.025,8,6),new THREE.MeshBasicMaterial({color:'#ffd23f'}),40));
 function legFlow(t,k,base){const A=base.clone().add(new THREE.Vector3(-0.09,0.02,0)),Bp=base.clone().add(new THREE.Vector3(-0.09,0.85,0)),Cp=base.clone().add(new THREE.Vector3(0.09,0.85,0)),D=base.clone().add(new THREE.Vector3(0.09,0.02,0));const pts=[A,Bp,Cp,D];
  for(let i=0;i<40;i++){if(k<=0){o.scale.setScalar(0)}else{const u=((i/40)+t*0.5)%1;const s=u*3;const j=Math.min(2,Math.floor(s));o.position.copy(pts[j]).lerp(pts[j+1],s-j);o.position.z+=0.12;o.scale.setScalar(1)}o.updateMatrix();dots.setMatrixAt(i,o.matrix)}dots.instanceMatrix.needsUpdate=true}
 const tFall=T('nyemplung'),tKata=T('katanya'),tSiapa=T('siapa yang'),tAir=T('air banjir'),tArus=T('arus dari'),tMakin=T('makin dekat'),tSan=T('sandal karet tipis'),tItu=T('itu sebabnya'),tJadi=WT(I('jadi jauhi')),tDan=T('dan jangan');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const scene0=(t,fallT)=>{show(ground,water,rain,houses,pole,cableMesh,rings,spk,man,...sandals,dots,minerals);minRun(t,0);rain.userData.run(t,0,-1);
  const k=ez((t-fallT+0.5)/0.5);const hang=new THREE.Vector3(1.4,2.2,-1.2);const end=hang.clone().lerp(HIT,k);end.x+=0.1*Math.sin(t*3)*(1-k);cable(end);
  const on=t>fallT;setRings(on?ez((t-fallT)/0.8):0,t);spk.userData.run(t,on?[HIT]:[],on?1:0,0.35);man.visible=false;sandals.forEach(s=>s.visible=false);legFlow(t,0,HIT)};
 const flash=(t,t0)=>{const f=cl(1-(t-t0)/0.25);if(f>0&&t>=t0){X.fillStyle=`rgba(200,230,255,${0.5*f})`;X.fillRect(0,0,W,H)}};
 const VW=(f=1.5)=>look([0.5,2.6,6.5],[0.8,0.8,-1],f);
 const stand=(x,z,spread=0.09)=>{man.visible=true;man.position.set(x,-0.35,z);man.userData.legL.rotation.z=spread>0.09?0.18:0;man.userData.legR.rotation.z=spread>0.09?-0.18:0;sandals.forEach((s,i)=>{s.visible=true;s.position.set(x+(i?1:-1)*(spread>0.09?0.24:0.09),-0.33,z+0.04)})};
 const shockGlow=(k,t)=>man.userData.mats.forEach(m=>m.emissiveIntensity=k*0.5*(0.6+0.4*Math.sin(t*40)));
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{scene0(t,tFall);shockGlow(0,t);VW(lerp(1.35,1.55,ez(t/3)))},ov:t=>flash(t,tFall)},
  {t0:tKata,d3:(t,lt)=>{scene0(t,0);stand(-1.0,0.6);shockGlow(0,t);look([-0.4,1.0,3.2],[-1.0,0.2,0.6],2.0)},ov:t=>{P('KATANYA: AMAN PAKAI SANDAL KARET',520,28,C.DARK,'#fff',fin(t,tKata))}},
  {t0:tSiapa,d3:(t,lt)=>{scene0(t,0);VW(1.6)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tAir,d3:(t,lt)=>{scene0(t,0);setRings(0,t);minRun(t,1);water.material.opacity=0.55;look([0.6,1.4,2.6],[0.6,0,-0.6],1.5)},ov:t=>{P('AIR BANJIR = KOTOR & BERMINERAL',520,28,C.DARK,'#fff',fin(t,tAir+.2));if(t>T('menghantarkan')-.2)P('BISA MENGHANTARKAN LISTRIK',610,30,C.YEL,'#111',fin(t,T('menghantarkan')-.2))}},
  {t0:tArus,d3:(t,lt)=>{scene0(t,0);water.material.opacity=0.6;const k=ez(lt/1.6);setRings(k,t);look([0.6,5.5,3.0],[0.6,0,-0.8],1.5)},ov:t=>{P('ARUS MENYEBAR DI AIR',520,32,C.RED,'#fff',fin(t,tArus+.2))}},
  {t0:tMakin,d3:(t,lt)=>{scene0(t,0);water.material.opacity=0.6;stand(-0.2,-0.2,0.25);legFlow(t,t>T('beda tegangan')?1:0,man.position.clone().setY(-0.33));shockGlow(t>T('kaki kiri')?0.6:0,t);look([-0.2,1.1,2.6],[-0.1,0.4,-0.3],2.0)},ov:t=>{P('MAKIN DEKAT KABEL',520,30,C.DARK,'#fff',fin(t,tMakin));if(t>T('beda tegangan')-.2)P('BEDA TEGANGAN KAKI KIRI & KANAN',610,28,C.RED,'#fff',fin(t,T('beda tegangan')-.2))}},
  {t0:tSan,d3:(t,lt)=>{scene0(t,0);stand(-0.2,-0.2,0.25);legFlow(t,1,man.position.clone().setY(-0.33));shockGlow(0.6,t);look([-0.1,0.6,2.0],[-0.2,0.0,-0.2],2.0)},ov:t=>{P('SANDAL TIPIS + BASAH',520,32,C.DARK,'#fff',fin(t,tSan));if(t>T('nggak bisa')-.2)P('NGGAK BISA DIANDALKAN',610,32,C.RED,'#fff',fin(t,T('nggak bisa')-.2))}},
  {t0:tItu,d3:(t,lt)=>{scene0(t,0);stand(-0.2,-0.2,0.25);legFlow(t,1,man.position.clone().setY(-0.33));shockGlow(1,t);spk.userData.run(t,[HIT,man.position.clone().setY(0.2)],1,0.3);VW(1.45)},ov:t=>{P('KESETRUM TANPA MENYENTUH KABEL',520,28,C.RED,'#fff',fin(t,tItu+.2))}},
  {t0:tJadi,d3:(t,lt)=>{scene0(t,t<tDan?0:tDan+1.6);if(t<tDan){const m=ez(lt/2);man.visible=true;man.position.set(lerp(-0.4,-3.2,m),-0.35,lerp(0,1.4,m));man.rotation.y=-0.9;B.walk(man,t,1-m*0.3);sandals.forEach(s=>s.visible=false);shockGlow(0,t)}VW(1.6)},ov:t=>{if(t>T('lapor')-.2&&t<tDan)txt('PLN 123',W/2,1150,84,C.YEL,{a:fin(t,T('lapor')-.2)})}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['JAUHI GENANGAN DEKAT KABEL PUTUS / TIANG','MATIKAN MCB RUMAH','LAPOR PLN 123'],hook:{lines:['KABEL PUTUS DI BANJIR','AMAN PAKAI SANDAL KARET?'],t1:tKata},clips:[]};
}
