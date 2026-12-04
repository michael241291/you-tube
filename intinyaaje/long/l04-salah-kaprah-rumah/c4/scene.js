// l04 bab 4 — mencampur pemutih dengan pembersih asam
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd,loadImg}=K;
 const L=makeLib(K);const {o}=L;
 loadImg('p4017614',`/${K.EP}/img/p4017614.jpg`);
 S.background=new THREE.Color('#2a2f38');sun.position.set(1.2,3.2,2.6);Object.assign(sun.shadow.camera,{left:-2,right:2,top:3,bottom:-1,near:0.5,far:12});
 // kamar mandi: dinding keramik biru, lantai, jendela kecil tinggi, exhaust
 const bath=add(new THREE.Group());const tileC=document.createElement('canvas');tileC.width=tileC.height=256;const tg=tileC.getContext('2d');tg.fillStyle='#bfe0ea';tg.fillRect(0,0,256,256);tg.strokeStyle='#e9f5f8';tg.lineWidth=6;for(let i=0;i<=256;i+=64){tg.beginPath();tg.moveTo(i,0);tg.lineTo(i,256);tg.stroke();tg.beginPath();tg.moveTo(0,i);tg.lineTo(256,i);tg.stroke()}
 const tex=new THREE.CanvasTexture(tileC);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(6,4);tex.colorSpace=THREE.SRGBColorSpace;
 const bw=new THREE.Mesh(new THREE.PlaneGeometry(4,2.6),new THREE.MeshStandardMaterial({map:tex,roughness:.3}));bw.position.set(0,1.3,-1);bath.add(bw);
 const lw=new THREE.Mesh(new THREE.PlaneGeometry(3,2.6),new THREE.MeshStandardMaterial({map:tex,roughness:.3}));lw.position.set(-1.4,1.3,0.4);lw.rotation.y=Math.PI/2;bath.add(lw);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(4,3),L.M('#9fb4b8',.6));fl.rotation.x=-Math.PI/2;fl.position.z=0.4;fl.receiveShadow=true;bath.add(fl);
 const win=new THREE.Group();const wf=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.3,0.04),L.M('#8a5a36'));const wg=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.22),new THREE.MeshBasicMaterial({color:'#cfeaff'}));wg.position.z=0.025;const flap=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.22,0.02),new THREE.MeshPhysicalMaterial({color:'#e8f4ff',transparent:true,opacity:.6}));flap.position.z=0.04;flap.geometry.translate(0,0.11,0);flap.position.y=-0.11;win.add(wf,wg,flap);win.position.set(0.6,2.15,-0.98);bath.add(win);
 const exh=new THREE.Group();const eb=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.28,0.04),L.M('#f2f2ee',.4));const eblades=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.11,0.005),L.M('#9aa',.4));b.position.y=0.06;const p=new THREE.Group();p.rotation.z=i/4*6.28;p.add(b);eblades.add(p)}eblades.position.z=0.025;exh.add(eb,eblades);exh.position.set(-0.4,2.15,-0.98);bath.add(exh);
 const bucket=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.3,32,1,true),L.M('#e0574a',.5,0,{side:THREE.DoubleSide}));bucket.position.set(0,0.15,0);bucket.castShadow=true;bath.add(bucket);
 const liq=new THREE.Mesh(new THREE.CircleGeometry(0.18,32),new THREE.MeshStandardMaterial({color:'#d9e6c4',roughness:.1}));liq.rotation.x=-Math.PI/2;liq.position.set(0,0.22,0);bath.add(liq);
 const bl=add(L.bottle('#ffffff','#1e6fd9',0.34)),ac=add(L.bottle('#ff7fb0','#7a1f45',0.3));
 const stream=L.cloud(60,'#e8f6ff',{size:0.012,op:.9});const gas=L.cloud(220,'#c9e04a',{size:0.06,op:.28});const water=L.cloud(70,'#59b6ff',{size:0.014,op:.9});
 function pour(t,b,k,col){L.cloudRun(stream,(i,o)=>{if(k<=0)return false;const u=(t*1.5+i/60)%1;const s=b.position.clone();s.y+=0.32;o.position.set(lerp(s.x+0.08,0,u),lerp(s.y,0.24,u*u),lerp(s.z,0,u));o.scale.setScalar(1)});stream.material.color.set(col)}
 function gasRun(t,k,h=1.8,out=0){L.cloudRun(gas,(i,o)=>{const u=(t*0.18+rnd(i*3+1))%1;let x=(rnd(i*5)-.5)*0.4*(1+u*4),y=0.25+u*h,z=(rnd(i*7)-.5)*0.4*(1+u*3);if(out>0){const v=u*out;x=lerp(x,0.6,v);y=lerp(y,2.15,v);z=lerp(z,-1,v)}o.position.set(x,y,z);o.scale.setScalar(k*(0.5+u*2))})}
 // molekul
 const mol=add(new THREE.Group());const sph=(c,r)=>new THREE.Mesh(new THREE.SphereGeometry(r,24,16),L.M(c,.3));
 const naocl=new THREE.Group();const a1=sph('#8e7cc3',0.12),a2=sph('#e53935',0.1),a3=sph('#7cb342',0.13);a1.position.x=-0.22;a3.position.x=0.22;naocl.add(a1,a2,a3);naocl.position.set(-0.8,1.3,0);
 const hp=new THREE.Group();const h1=sph('#ffffff',0.08);hp.add(h1);hp.position.set(0.8,1.3,0);
 const cl2=new THREE.Group();const c1=sph('#9ccc3a',0.15),c2=sph('#9ccc3a',0.15);c1.position.x=-0.13;c2.position.x=0.13;cl2.add(c1,c2);cl2.position.set(0,1.3,0);mol.add(naocl,hp,cl2);
 const tKe=T('kelihatannya'),tPadahal=T('padahal'),tPem=T('pemutih pakaian mengandung'),tBanyak=T('banyak pembersih'),tBegitu=T('begitu keduanya'),tBPOM=T('badan pom'),tKamar=T('kamar mandi biasanya'),tAmon=T('campuran pemutih'),tBenar=T('yang benar'),tGanti=T('kalau mau'),tBuka=T('buka pintu'),tTerl=T('kalau terlanjur'),tJadi=WT(I('jadi jangan pernah'));
 const base=(t)=>{show(bath,bl,ac,stream,gas,water);bl.position.set(-0.35,0,0.2);ac.position.set(0.35,0,0.2);bl.rotation.set(0,0,0);ac.rotation.set(0,0,0);pour(t,bl,0,'#fff');gasRun(t,0);L.cloudRun(water,()=>false);flap.rotation.x=0;eblades.rotation.z=0};
 const VW=()=>look([0.5,1.15,1.9],[0,0.6,-0.2],1.15);const VB=()=>look([0.3,0.75,1.0],[0,0.3,0],1.25);
 const scenes=[
  {t0:0,d3:(t,lt)=>{base(t);VW()},ov:t=>L.chapterTitle(t,0,4,'CAMPUR PEMUTIH BIAR MAKIN BERSIH')},
  {t0:3.6,d3:(t,lt)=>{base(t);const p1=ez((t-T('pemutih pakaian dicampur'))/0.6);bl.position.set(lerp(-0.35,-0.12,p1),lerp(0,0.35,p1),0);bl.rotation.z=-1.6*p1;pour(t,bl,p1>0.9?1:0,'#f4fbff');if(t>T('pembersih lantai')){const p2=ez((t-T('pembersih lantai'))/0.6);ac.position.set(lerp(0.35,0.12,p2),lerp(0,0.32,p2),0);ac.rotation.z=1.6*p2}VB()},ov:t=>{pill('KAMAR MANDI BERKERAK & BERLUMUT',W/2,150,30,C.DARK,'#fff',fin(t,3.6));if(t>T('pemutih pakaian dicampur')-.2)pill('PEMUTIH + PEMBERSIH LANTAI / TOILET',W/2,240,30,C.YEL,'#111',fin(t,T('pemutih pakaian dicampur')-.2))}},
  {t0:tKe,photo:'p4017614',ov:t=>{pill('DUA PEMBERSIH KUAT = LEBIH BERSIH?',W/2,150,30,C.DARK,'#fff',fin(t,tKe));if(t>tPadahal-.2){pill('PADAHAL BERBAHAYA',W/2,240,34,C.RED,'#fff',fin(t,tPadahal-.2));L.mark(false,W/2+250,240,30,fin(t,tPadahal))}}},
  {t0:tPem,d3:(t,lt)=>{show(mol);naocl.visible=true;hp.visible=t>tBanyak-.2;cl2.visible=false;naocl.position.x=-0.8;hp.position.x=0.8;naocl.rotation.y=t*0.5;look([0,1.5,2.2],[0,1.3,0],1.0)},ov:t=>{pill('PEMUTIH: NATRIUM HIPOKLORIT',W/2-420,240,28,'#8e7cc3','#fff',fin(t,tPem+.4));if(t>tBanyak-.2)pill('PEMBERSIH KERAMIK & TOILET: ASAM',W/2+400,240,28,'#ff7fb0','#111',fin(t,tBanyak-.2))}},
  {t0:tBegitu,d3:(t,lt)=>{show(mol);const k=ez(lt/1.2);naocl.visible=k<0.95;hp.visible=k<0.95;naocl.position.x=lerp(-0.8,-0.1,k);hp.position.x=lerp(0.8,0.1,k);cl2.visible=k>0.6;cl2.scale.setScalar(ez((k-0.6)/0.4));cl2.rotation.y=t*0.6;look([0,1.5,2.2],[0,1.3,0],1.0)},ov:t=>{if(t>T('gas klorin')-.3)pill('TERBENTUK GAS KLORIN — BERACUN',W/2,150,34,'#9ccc3a','#111',fin(t,T('gas klorin')-.3))}},
  {t0:tBPOM,d3:(t,lt)=>{base(t);gasRun(t,1,1.5);VW()},ov:t=>{pill('PERINGATAN BADAN POM',W/2,150,32,C.DARK,'#fff',fin(t,tBPOM));const it=[['hidung','IRITASI HIDUNG & TENGGOROKAN'],['mata berair','MATA BERAIR'],['sesak','SESAK NAPAS'],['tercekik','RASA TERCEKIK']];it.forEach(([w,s],i)=>{if(t>T(w)-.2)pill(s,W/2,240+i*80,28,C.RED,'#fff',fin(t,T(w)-.2))})}},
  {t0:tKamar,d3:(t,lt)=>{base(t);gasRun(t,1.4,2.2);VW()},ov:t=>{pill('RUANG SEMPIT, VENTILASI KECIL',W/2,150,30,C.DARK,'#fff',fin(t,tKamar+.2));if(t>T('cepat terkumpul')-.3)pill('GAS CEPAT TERKUMPUL',W/2,240,32,C.YEL,'#111',fin(t,T('cepat terkumpul')-.3));if(t>tAmon-.2)pill('PEMUTIH + AMONIA: SAMA BAHAYANYA',W/2,330,30,C.RED,'#fff',fin(t,tAmon-.2))}},
  {t0:tBenar,d3:(t,lt)=>{base(t);ac.visible=t<tGanti;if(t>tGanti){L.cloudRun(water,(i,o)=>{const u=(t*1.2+rnd(i*3+1))%1;o.position.set((rnd(i*5)-.5)*0.6,1.0-u*0.98,0.1+(rnd(i*7)-.5)*0.3);o.scale.setScalar(1)})}const ob=ez((t-tBuka)/0.8);flap.rotation.x=-0.9*ob;eblades.rotation.z=t>tBuka?-t*14:0;VW()},
   ov:t=>{pill('YANG BENAR',W/2,150,34,C.GRN,'#06210f',fin(t,tBenar));const st=[[T('pakai satu'),'1. SATU PRODUK DALAM SATU WAKTU'],[tGanti,'2. GANTI PRODUK? BILAS DULU SAMPAI BERSIH'],[tBuka,'3. BUKA PINTU/JENDELA ATAU NYALAKAN EXHAUST'],[T('baca label'),'4. BACA LABEL KEMASAN']];st.forEach(([t0,s],i)=>{if(t>t0-.2)pill(s,W/2,240+i*80,28,C.DARK,'#fff',fin(t,t0-.2))})}},
  {t0:tTerl,d3:(t,lt)=>{base(t);gasRun(t,0.8,2.0,ez(lt/2));flap.rotation.x=-0.9;eblades.rotation.z=-t*14;VW()},ov:t=>{pill('TERLANJUR BAU MENYENGAT & SESAK?',W/2,150,30,C.RED,'#fff',fin(t,tTerl+.1));if(t>T('segera keluar')-.2)pill('SEGERA KELUAR KE UDARA SEGAR',W/2,240,32,C.GRN,'#06210f',fin(t,T('segera keluar')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);ac.visible=true;flap.rotation.x=-0.9;eblades.rotation.z=-t*14;VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,shift:0,card:['JANGAN CAMPUR PEMUTIH','DENGAN PEMBERSIH LAIN','HASILNYA GAS BERACUN, BUKAN LEBIH BERSIH'],clips:[]};
}
