// l04 bab 2 — cium bau gas lalu nyalakan lampu / kipas
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd,loadImg}=K;
 const L=makeLib(K);const {o}=L;
 loadImg('p2257',`/${K.EP}/img/p2257.jpg`);
 S.background=new THREE.Color('#2a2f38');sun.position.set(2,3.5,3);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:12});
 const room=L.room({wall:'#dfe6d6',door:true});const ctr=L.counter(0.6,1.8);
 const stove=add(L.stove());stove.position.set(0.8,0.9,-0.05);
 const tank=add(L.lpg());tank.position.set(-0.65,0,0.4);
 const hose=add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.63,0.55,0.4),new THREE.Vector3(-0.45,0.75,0.42),new THREE.Vector3(-0.2,0.93,0.25),new THREE.Vector3(0.55,0.95,0.0)]),40,0.012,8),L.M('#e8e2d0',.5)));
 // saklar + lampu + kipas
 const sw=add(new THREE.Group());const sp=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.16,0.02),L.M('#f6f6f2',.4));const sb=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.07,0.02),L.M('#e2e2dc',.4));sb.position.z=0.015;sw.add(sp,sb);sw.position.set(-0.8,1.35,-1.58);
 const lamp=add(new THREE.Group());const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),new THREE.MeshStandardMaterial({color:'#fff6d0',emissive:'#ffd66b',emissiveIntensity:0}));const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.5,6),L.M('#222'));cord.position.y=0.3;lamp.add(bulb,cord);lamp.position.set(0.2,2.4,-0.3);
 const fan=add(new THREE.Group());const fb=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.14,0.04,24),L.M('#3b5ea8',.5));const fp=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,1.0,8),L.M('#ccc',.3,.6));fp.position.y=0.5;const fh=new THREE.Group();fh.position.y=1.05;const hub=new THREE.Mesh(new THREE.SphereGeometry(0.04,12,8),L.M('#3b5ea8'));fh.add(hub);
 const blades=new THREE.Group();for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.16,0.005),L.M('#9fd0ff',.4));b.position.y=0.09;const p=new THREE.Group();p.rotation.z=i/3*6.28;p.add(b);blades.add(p)}blades.position.z=0.05;fh.add(blades);const cage=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.005,6,32),L.M('#ccc',.3,.6));cage.position.z=0.05;fh.add(cage);fan.add(fb,fp,fh);fan.position.set(-1.3,0,0.3);fan.rotation.y=0.5;
 // gas elpiji (hijau-kuning), mengendap dekat lantai
 const gas=L.cloud(260,'#b9e05a',{size:0.06,op:.28});
 function gasRun(t,{k=1,h=0.45,spread=2.6,flowOut=0}={}){L.cloudRun(gas,(i,o)=>{let x=-0.4+(rnd(i*3+1)-.5)*spread,z=0.1+(rnd(i*5+2)-.5)*1.6,y=0.05+rnd(i*7+3)*h;x+=0.05*Math.sin(t*0.6+i);if(flowOut>0){const u=((t*0.35+rnd(i*11))%1)*flowOut;const tx=i%2?-1.6:1.2,ty=i%2?0.6:1.6,tz=-1.65;x=lerp(x,tx,u);y=lerp(y,ty,u*u);z=lerp(z,tz,u)}o.position.set(x,y,z);o.scale.setScalar(k*(0.8+rnd(i)*1.2))})}
 const spark=L.cloud(40,'#ffe25a',{size:0.012,op:1});
 function sparkRun(t,k){L.cloudRun(spark,(i,o)=>{const u=(t*3+rnd(i*3+1))%1;const a=rnd(i*5)*6.28;o.position.set(-0.8+Math.cos(a)*0.06*u,1.35+Math.sin(a)*0.06*u,-1.55+0.04*u);o.scale.setScalar(k*(1-u)*1.5)})}
 const fire=L.fireFx(200);
 const tSalah=T('salah kaprah'),tPagi=T('pagipagi'),tLampu=T('menyalakan lampu'),tKipas=T('menyalakan kipas'),tIni=T('ini salah'),tGas=T('gas elpiji'),tBau=T('bau menyengat itu'),tBerat=T('elpiji juga'),tSaklar=T('saat saklar'),tKalau=T('kalau campuran'),tLedak=T('menyulut ledakan'),tBenar=T('yang benar'),tMatikan=T('matikan kompor'),tBuka=T('buka pintu'),tLepas=T('lepaskan regulator'),tBawa=T('lalu bawa'),tHub=T('kalau masih'),tESDM=T('kementerian esdm juga'),tJadi=WT(I('jadi kalau tercium'));
 const base=(t)=>{show(room,ctr,stove,tank,hose,sw,lamp,fan,gas,spark,fire);L.stoveFlame(stove,t,false);bulb.material.emissiveIntensity=0;L.openDoor(room,0);L.openWin(room,0);tank.position.set(-0.65,0,0.4);tank.userData.reg.position.y=0.7;sparkRun(t,0);fire.userData.run(t,{k:0});blades.rotation.z=0};
 const VW=()=>look([0.6,1.6,2.6],[-0.2,0.9,-0.4],1.25);
 const scenes=[
  {t0:0,d3:(t,lt)=>{base(t);gasRun(t,{k:0.8});VW()},ov:t=>L.chapterTitle(t,0,2,'BAU GAS? NYALAKAN LAMPU & KIPAS')},
  {t0:tPagi,d3:(t,lt)=>{base(t);gasRun(t,{k:1});const on=t>tLampu+.3;bulb.material.emissiveIntensity=on?2:0;if(t>tKipas+.3)blades.rotation.z=-t*12;VW()},ov:t=>{pill('TERCIUM BAU GAS MENYENGAT',W/2,150,32,C.DARK,'#fff',fin(t,T('tercium bau')));if(t>tLampu-.2)pill('NYALAKAN LAMPU / KIPAS?',W/2,240,32,C.YEL,'#111',fin(t,tLampu-.2));if(t>tIni-.2){pill('SALAH SATU YANG PALING BERBAHAYA',W/2,330,30,C.RED,'#fff',fin(t,tIni-.2));L.mark(false,W/2+330,330,30,fin(t,tIni))}}},
  {t0:tGas,d3:(t,lt)=>{base(t);gasRun(t,{k:0.6});tank.rotation.y=lt*0.3;look([-0.25,0.75,1.3],[-0.65,0.42,0.4],2.0)},ov:t=>{pill('ELPIJI ASLINYA TIDAK BERBAU',W/2,150,32,C.DARK,'#fff',fin(t,tGas+.2));if(t>tBau-.2)pill('BAU SENGAJA DITAMBAHKAN SEBAGAI PENANDA BOCOR',W/2,240,28,C.YEL,'#111',fin(t,tBau-.2))}},
  {t0:tBerat,d3:(t,lt)=>{base(t);const k=ez(lt/3);gasRun(t,{k:1,h:lerp(1.6,0.35,k)});VW()},ov:t=>{pill('ELPIJI LEBIH BERAT DARI UDARA',W/2,150,32,C.DARK,'#fff',fin(t,tBerat+.1));if(t>T('mengumpul')-.3)pill('TURUN & MENGUMPUL DEKAT LANTAI',W/2,240,30,C.GRN,'#06210f',fin(t,T('mengumpul')-.3))}},
  {t0:tSaklar,d3:(t,lt)=>{base(t);gasRun(t,{k:1,h:1.4});sparkRun(t,t>T('percikan listrik')-.3?1:0);look([-0.45,1.45,-0.9],[-0.8,1.35,-1.55],1.2)},ov:t=>{pill('SAKLAR DITEKAN / KIPAS DINYALAKAN',W/2,150,30,C.DARK,'#fff',fin(t,tSaklar+.1));if(t>T('percikan listrik')-.3)pill('MUNCUL PERCIKAN LISTRIK KECIL',W/2,240,30,C.YEL,'#111',fin(t,T('percikan listrik')-.3))}},
  {t0:tKalau,d3:(t,lt)=>{base(t);gasRun(t,{k:1.3,h:1.6});const b=t>tLedak?ez((t-tLedak)/0.4):0;sparkRun(t,1);fire.userData.run(t,{pos:[-0.8,1.2,-1.4],k:b*1.6,h:0.8,r:0.4,burst:b});VW()},ov:(t)=>{pill('GAS + UDARA CUKUP PEKAT',W/2,150,32,C.DARK,'#fff',fin(t,tKalau+.2));if(t>tLedak-.2){pill('PERCIKAN KECIL BISA MENYULUT LEDAKAN',W/2,240,30,C.RED,'#fff',fin(t,tLedak-.2));const f=Math.max(0,1-(t-tLedak)/0.6);if(f>0&&t>tLedak){X.fillStyle=`rgba(255,170,60,${0.45*f})`;X.fillRect(0,0,W,H)}}}},
  {t0:tBenar,d3:(t,lt)=>{base(t);const ob=ez((t-tBuka)/1.0);L.openDoor(room,ob);L.openWin(room,ob);gasRun(t,{k:1,h:0.45,flowOut:ob});tank.userData.reg.position.y=0.7+0.35*ez((t-tLepas)/0.8);hose.visible=t<tLepas;const mv=ez((t-tBawa-0.2)/2.0);tank.position.set(lerp(-0.65,-1.5,mv),0,lerp(0.4,-1.0,mv));VW()},
   ov:t=>{pill('YANG BENAR (PERTAMINA & ESDM)',W/2,150,30,C.GRN,'#06210f',fin(t,tBenar));if(t>T('jangan menyalakan api')-.2)pill('JANGAN NYALAKAN API / LISTRIK APA PUN',W/2,240,30,C.RED,'#fff',fin(t,T('jangan menyalakan api')-.2));
    const st=[[tMatikan,'1. MATIKAN KOMPOR'],[tBuka,'2. BUKA PINTU & JENDELA'],[tLepas,'3. LEPAS REGULATOR'],[tBawa,'4. BAWA TABUNG KE TEMPAT TERBUKA']];st.forEach(([t0,s],i)=>{if(t>t0-.2)pill(s,W/2,330+i*80,28,C.DARK,'#fff',fin(t,t0-.2))})}},
  {t0:tHub,d3:(t,lt)=>{base(t);L.openDoor(room,1);L.openWin(room,1);tank.position.set(-1.5,0,-1.0);tank.userData.reg.position.y=1.05;hose.visible=false;gasRun(t,{k:0.4,h:0.4,flowOut:1});VW()},ov:t=>{pill('MASIH BOCOR?',W/2,150,32,C.DARK,'#fff',fin(t,tHub));pill('AGEN RESMI / CALL CENTER PERTAMINA 135',W/2,240,32,C.YEL,'#111',fin(t,T('call center')-.3))}},
  {t0:tESDM,d3:(t,lt)=>{base(t);const ob=ez((t-T('buka dulu'))/1.0);L.openDoor(room,ob);L.openWin(room,ob);gasRun(t,{k:0.7,h:0.4,flowOut:ob});VW()},ov:t=>{pill('SETIAP BANGUN TIDUR',W/2,150,32,C.DARK,'#fff',fin(t,T('setiap bangun')-.2));if(t>T('buka dulu')-.2)pill('BUKA PINTU & JENDELA DULU, BARU NYALAKAN',W/2,240,28,C.GRN,'#06210f',fin(t,T('buka dulu')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);L.openDoor(room,1);L.openWin(room,1);gasRun(t,{k:0.3,h:0.3,flowOut:1});VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,shift:0,card:['BAU GAS: JANGAN SENTUH SAKLAR','PERCIKAN KECIL BISA MENYULUT','BUKA PINTU & JENDELA DULU'],clips:[]};
}
