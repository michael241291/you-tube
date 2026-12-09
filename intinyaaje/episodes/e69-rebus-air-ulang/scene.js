// e69 Air direbus 2 kali jadi racun? — yang menguap airnya, mineral tetap; sedikit lebih pekat, terlalu kecil untuk berbahaya
import {makeLib} from '/long/l04-salah-kaprah-rumah/lib.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const L=makeLib(K);const M=L.M;
 S.background=new THREE.Color('#e9e2d6');sun.position.set(1.5,4,3);sun.intensity=2.0;
 const room=L.room({wall:'#e9dcc6',door:false,win:true});const ctr=L.counter(0.6,2.0);ctr.position.z=-1.2;
 const stv=add(L.stove());stv.position.set(0.3,0.9,-1.2);
 // teko kaca
 const ket=add(new THREE.Group());const glass=new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.22,roughness:.05,side:THREE.DoubleSide,depthWrite:false});
 {const b=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.36,0.5,40,1,true),glass);b.position.y=0.25;const bt=new THREE.Mesh(new THREE.CircleGeometry(0.36,40),M('#9aa3ad',.3,.8));bt.rotation.x=-Math.PI/2;bt.position.y=0.005;
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.31,0.31,0.03,40),M('#555',.4,.5));lid.position.y=0.515;const kn=new THREE.Mesh(new THREE.SphereGeometry(0.04,12,8),M('#222',.5));kn.position.y=0.55;
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.07,0.32,16,1,true),glass);sp.position.set(0.38,0.38,0);sp.rotation.z=-0.9;const hd=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.025,8,24,Math.PI),M('#333',.5));hd.position.set(-0.36,0.28,0);hd.rotation.z=Math.PI/2;ket.add(b,bt,lid,kn,sp,hd)}
 const wM=new THREE.MeshPhysicalMaterial({color:'#7cc0ff',transparent:true,opacity:.45,roughness:.05,depthWrite:false});const wat=new THREE.Mesh(new THREE.CylinderGeometry(0.29,0.34,1,40),wM);ket.add(wat);
 const setLevel=h=>{wat.scale.y=h;wat.position.y=h/2+0.01};
 // mineral (oranye) & molekul air menguap (biru)
 const NMIN=24,mins=new THREE.InstancedMesh(new THREE.SphereGeometry(0.026,8,6),new THREE.MeshBasicMaterial({color:'#e8650a'}),NMIN);ket.add(mins);
 const NV=80,vap=new THREE.InstancedMesh(new THREE.SphereGeometry(0.016,8,6),new THREE.MeshBasicMaterial({color:'#2f8cff'}),NV);ket.add(vap);
 const bub=new THREE.InstancedMesh(new THREE.SphereGeometry(0.02,8,6),new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.6}),60);ket.add(bub);const o=new THREE.Object3D();
 function inside(t,h,{boil=1,vapK=0,minK=1}={}){for(let i=0;i<NMIN;i++){const a=rnd(i)*6.28,r=Math.sqrt(rnd(i*3))*0.25;o.position.set(Math.cos(a)*r+0.01*Math.sin(t*3+i),0.03+rnd(i*5)*(h-0.05)+0.01*Math.cos(t*2+i),Math.sin(a)*r);o.scale.setScalar(minK);o.updateMatrix();mins.setMatrixAt(i,o.matrix)}mins.instanceMatrix.needsUpdate=true;
  for(let i=0;i<60;i++){const u=(t*1.2+rnd(i))%1;const a=rnd(i*7)*6.28,r=rnd(i*9)*0.25;o.position.set(Math.cos(a)*r,0.02+u*h,Math.sin(a)*r);o.scale.setScalar(boil*(0.25+0.6*u));o.updateMatrix();bub.setMatrixAt(i,o.matrix)}bub.instanceMatrix.needsUpdate=true;
  for(let i=0;i<NV;i++){const u=(t*0.6+rnd(i*2))%1;const a=rnd(i*11)*6.28,r=rnd(i*13)*0.22*(1-u*0.3);o.position.set(Math.cos(a)*r+u*0.1*Math.sin(t+i),h+u*1.2,Math.sin(a)*r);o.scale.setScalar(vapK*(1-u*0.5));o.updateMatrix();vap.setMatrixAt(i,o.matrix)}vap.instanceMatrix.needsUpdate=true}
 const steam=L.cloud(80,'#ffffff',{size:0.05,op:.35});
 function steamRun(t,k){L.cloudRun(steam,(i,oo)=>{const u=(t*0.45+rnd(i))%1;oo.position.set(ket.position.x+0.45+u*0.3+0.06*Math.sin(t*2+i),ket.position.y+0.55+u*0.9,ket.position.z+(rnd(i*3)-.5)*0.2);oo.scale.setScalar(k*(0.6+u*2.2)*(1-u))})}
 ket.position.set(0.3,1.02,-1.2);
 const tKata=T('katanya'),tSiapa=T('siapa yang'),tIsu=T('isu ini'),tFakta=T('faktanya'),tMin=T('mineral di'),tUntuk=T('untuk air'),tPakar=T('pakar kimia'),tJadi=WT(I('jadi merebus')),tSantai=T('jadi santai');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const base=(t)=>{show(room,ctr,stv,ket,steam);L.stoveFlame(stv,t,true);wM.color.set('#7cc0ff')};
 const VK=(f=1.9)=>look([0.5,1.45,0.6],[0.3,1.25,-1.2],f);
 function chat(t,a){if(a<=0)return;const x=W/2,y=800;X.save();X.globalAlpha=a;X.fillStyle='#e7ffdb';X.beginPath();X.roundRect(x-330,y-110,660,200,28);X.fill();X.restore();
  txt('AIR DIREBUS ULANG = RACUN!!',x,y-50,34,'#b00020',{a});txt('Bikin kanker. SEBARKAN!',x,y+5,30,'#333',{a});txt('Diteruskan berkali-kali',x,y+55,22,'#777',{a})}
 function gauge(t,v,a){if(a<=0)return;const x0=W/2-320,w=640,y=860;X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.roundRect(x0-30,y-90,w+60,190,24);X.fill();
  X.fillStyle='rgba(255,255,255,.2)';X.fillRect(x0,y-14,w,28);X.fillStyle='#ff4d4d';X.fillRect(x0+w*0.85,y-14,w*0.15,28);X.fillStyle='#5ad1ff';X.fillRect(x0,y-14,w*v,28);X.restore();
  txt('KADAR MINERAL',W/2,y-55,26,'#fff',{a});txt('AIR MINUM BIASA',x0+120,y+52,22,'#5ad1ff',{a});txt('BAHAYA',x0+w*0.92,y+52,22,'#ff4d4d',{a})}
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{base(t);setLevel(0.36);inside(t,0.36,{boil:1});steamRun(t,1);look([0.6,1.35,0.3],[0.3,1.3,-1.2],lerp(1.6,1.9,ez(t/4)))}},
  {t0:tKata,d3:(t,lt)=>{base(t);setLevel(0.36);inside(t,0.36);steamRun(t,1);wM.color.set('#9fd36a');VK(1.9)},ov:t=>{P('KATANYA: JADI RACUN',520,34,C.RED,'#fff',fin(t,tKata));if(t>T('bikin kanker')-.2)P('BIKIN KANKER',610,34,C.DARK,'#fff',fin(t,T('bikin kanker')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{base(t);wM.color.set('#7cc0ff');setLevel(0.36);inside(t,0.36);steamRun(t,0.8);look([1.0,1.6,1.4],[0.3,1.1,-1.2],1.6)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#c0306a',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tIsu,d3:(t,lt)=>{base(t);setLevel(0.36);inside(t,0.36);steamRun(t,0.6);VK(2.1)},ov:t=>{chat(t,fin(t,tIsu));[['ARSENIK','arsenik'],['NITRAT','nitrat'],['FLUORIDA','fluorida']].forEach(([s,w],i)=>{const tt=T(w)-.15;if(t>tt)pill(s,W/2-260+i*260,560,30,C.DARK,'#fff',fin(t,tt))})}},
  {t0:tFakta,d3:(t,lt)=>{base(t);setLevel(0.36);inside(t,0.36,{vapK:t>T('menguap')-.3?1:0});steamRun(t,0.4);look([0.35,1.4,0.15],[0.3,1.28,-1.2],1.75)},ov:t=>{if(t>T('menguap')-.3)P('YANG MENGUAP: AIRNYA',520,34,C.BLU,'#06121f',fin(t,T('menguap')-.3))}},
  {t0:tMin,d3:(t,lt)=>{base(t);const h=lerp(0.36,0.31,ez((t-T('pekat'))/1.5));setLevel(h);inside(t,h,{vapK:1});steamRun(t,0.4);look([0.35,1.4,0.15],[0.3,1.28,-1.2],1.75)},ov:t=>{P('MINERAL NGGAK BERTAMBAH',520,32,C.YEL,'#111',fin(t,tMin));if(t>T('pekat')-.2)P('CUMA SEDIKIT LEBIH PEKAT',610,32,C.DARK,'#fff',fin(t,T('pekat')-.2))}},
  {t0:tUntuk,d3:(t,lt)=>{base(t);setLevel(0.31);inside(t,0.31,{vapK:0.5});steamRun(t,0.5);VK(2.0)},ov:(t,lt)=>{gauge(t,lerp(0.12,0.14,ez(lt/1.5)),fin(t,tUntuk));if(t>T('terlalu kecil')-.2)P('TERLALU KECIL UNTUK JADI RACUN',560,30,C.GRN,'#06210f',fin(t,T('terlalu kecil')-.2))}},
  {t0:tPakar,d3:(t,lt)=>{base(t);setLevel(0.31);inside(t,0.31);steamRun(t,0.5);VK(2.0)},ov:t=>{P('PAKAR KIMIA:',520,32,C.DARK,'#fff',fin(t,tPakar));if(t>T('tidak berdasar')-.2)P('KLAIM TIDAK BERDASAR',610,34,C.GRN,'#06210f',fin(t,T('tidak berdasar')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);const boil=t>tSantai?1:0.3;setLevel(0.36);inside(t,0.36,{boil});steamRun(t,boil);look([0.9,1.6,1.4],[0.3,1.15,-1.2],1.55)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['MEREBUS AIR DUA KALI ITU AMAN','PAKAI SUMBER AIR BERSIH','BERSIHKAN KERAK TEKO RUTIN'],hook:{lines:['AIR DIREBUS 2 KALI','JADI RACUN?'],t1:tKata},clips:[]};
}
