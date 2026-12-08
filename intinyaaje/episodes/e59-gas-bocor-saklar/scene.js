// e59 Gas elpiji bocor, nyalain lampu? — hook ledakan di detik 0, percikan saklar, gas berat ngumpul di bawah, campuran pas -> nyambar
import {makeLib} from '/long/l04-salah-kaprah-rumah/lib.js';
export default async function(K){
 const {THREE,S,sun,cam,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const L=makeLib(K);const {o}=L;
 S.background=new THREE.Color('#1a2030');sun.position.set(1.5,3.8,2.6);sun.intensity=1.6;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});
 const room=L.room({wall:'#d8cdb8',door:true,win:true});
 const ctr=L.counter(0.7,2.2);ctr.position.z=-1.2;
 const stv=L.stove();stv.position.set(0.5,0.9,-1.2);add(stv);
 const tank=add(L.lpg());tank.position.set(2.05,0,-1.05);
 // saklar dinding
 const sw=add(new THREE.Group());const plate=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.22,0.03),L.M('#f4f2ec',.4));const lever=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.1,0.03),L.M('#e6e3da',.35));lever.position.z=0.025;sw.add(plate,lever);sw.position.set(-0.7,1.35,-1.58);
 const setSw=k=>{lever.rotation.x=lerp(0.35,-0.35,k)};
 // lampu
 const lampM=new THREE.MeshStandardMaterial({color:'#fff8e0',emissive:'#ffd66b',emissiveIntensity:0});const lamp=add(new THREE.Mesh(new THREE.SphereGeometry(0.09,20,14),lampM));lamp.position.set(0.2,2.55,-0.3);
 const lampL=new THREE.PointLight('#ffd27a',0,6);lampL.position.copy(lamp.position);S.add(lampL);
 // awan gas (hijau pucat, berat: dari bawah naik)
 const gas=L.cloud(260,'#5fd16a',{size:0.11,op:.16});
 const SWP=new THREE.Vector3(-0.7,1.35,-1.5),TP=new THREE.Vector3(2.05,0.55,-1.05);
 function gasRun(t,fill,{burn=0,from=SWP}={}){L.cloudRun(gas,(i,o)=>{const r1=rnd(i*3+1),r2=rnd(i*5+2),r3=rnd(i*7+3);const h=0.08+fill*1.9;
  const tx=lerp(-2.8,2.8,r1),tz=lerp(-1.5,1.3,r3),ty=0.05+Math.pow(r2,1.6)*h;const sp=cl(fill*2.2-rnd(i*13)*0.8);
  o.position.set(lerp(TP.x,tx,sp)+0.05*Math.sin(t*0.7+i),lerp(TP.y,ty,sp),lerp(TP.z,tz,sp));
  const burnt=burn>0&&o.position.distanceTo(from)<burn*6;o.scale.setScalar(burnt?0:(sp>0.02||i<20?1+0.3*Math.sin(t+i):0))})}
 // api yang merambat ikut awan gas
 const fire=L.fireFx(600);
 function fireRun(t,burn,from=SWP,k=1){const R=burn*6;fire.visible=burn>0;if(burn<=0)return;for(let i=0;i<fire.count;i++){const a=rnd(i*3)*6.28,b=rnd(i*5)*3.14,rr=R*(0.55+0.45*rnd(i*7));o.position.set(from.x+Math.cos(a)*Math.sin(b)*rr,Math.max(0.05,from.y+Math.cos(b)*rr*0.6),from.z+Math.abs(Math.sin(a)*Math.sin(b))*rr);o.scale.setScalar(k*(0.8+2.2*Math.pow(rnd(i*11),2))*(1+0.3*Math.sin(t*20+i)));o.updateMatrix();fire.setMatrixAt(i,o.matrix);
  const c=new THREE.Color('#ffe08a').lerp(new THREE.Color('#ff5a12'),rnd(i*17));fire.setColorAt(i,c)}fire.instanceMatrix.needsUpdate=true;fire.instanceColor.needsUpdate=true}
 const boomL=new THREE.PointLight('#ff8a2a',0,12);S.add(boomL);
 // close-up saklar: tutup transparan + kontak tembaga + percikan di celah
 const box=add(new THREE.Group());const glassM=new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.22,roughness:.15,depthWrite:false,side:THREE.DoubleSide});
 const shell=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.4,0.36),glassM);box.add(shell);const edge=new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry),new THREE.LineBasicMaterial({color:'#aeb6c4'}));box.add(edge);
 const back=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.4,0.04),L.M('#2b303a',.7));back.position.z=-0.18;box.add(back);
 const cu=L.M('#d08a3c',.25,.9);const cA=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.07,0.16),cu);cA.position.set(0.05,-0.12,0);const nub=new THREE.Mesh(new THREE.SphereGeometry(0.05,16,12),L.M('#e8c07a',.2,1));nub.position.set(-0.13,-0.07,0);box.add(cA,nub);
 const armG=new THREE.Group();armG.position.set(0.28,0.25,0);const arm=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.06,0.16),cu);arm.position.x=-0.22;const nub2=nub.clone();nub2.position.set(-0.41,-0.05,0);armG.add(arm,nub2);box.add(armG);
 const lev=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.26,0.1),L.M('#f3f1ea',.35));lev.position.set(0.3,0.5,0.22);box.add(lev);
 const kab1=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.6,10),L.M('#c62828',.5));kab1.position.set(0.3,-0.55,0);const kab2=kab1.clone();kab2.material=L.M('#1e1e1e',.5);kab2.position.set(0.3,0.55,0);box.add(kab1,kab2);box.position.set(0,1.3,0);
 const setArm=k=>{armG.rotation.z=lerp(-0.55,0,k);lev.rotation.x=lerp(0.3,-0.3,k)};
 const spk=L.cloud(90,'#ff9800',{size:0.022,op:1});
 function spark(t,k,pos,sz=1){L.cloudRun(spk,(i,o)=>{if(k<=0)return false;const u=(t*3+rnd(i))%1;const a=rnd(i*3)*6.28,b=rnd(i*7)*3.14;const r=u*0.35*k;o.position.set(pos.x+Math.cos(a)*Math.sin(b)*r,pos.y+Math.cos(b)*r,pos.z+Math.sin(a)*Math.sin(b)*r);o.scale.setScalar((1-u)*1.4*sz)})}
 // bar campuran
 const tKlik=T('satu klik'),tAda=T('ada yang bilang'),tSiapa=T('siapa yang'),tTiap=T('tiap saklar'),tGas2=T('gas elpiji lebih'),tBegitu=T('begitu campuran'),tPerc2=T('percikan sekecil'),tJadi=WT(I('jadi kalau tercium'));
 const tLampu=T('nyalain lampu');
 const base=(t)=>{show(room,ctr,stv,tank,sw,lamp,gas,fire,spk);L.stoveFlame(stv,t,false);L.openDoor(room,0);L.openWin(room,0);setSw(0);lampM.emissiveIntensity=0;lampL.intensity=0;boomL.intensity=0;fire.visible=false;spark(0,0,SWP);tank.position.set(2.05,0,-1.05);tank.userData.reg&&(tank.userData.reg.visible=true)};
 const shake=(k,t)=>{if(k<=0)return;cam.position.x+=Math.sin(t*61)*0.04*k;cam.position.y+=Math.cos(t*47)*0.04*k};
 const VW=()=>look([0.3,1.5,3.0],[0.1,1.0,-0.6],1.55);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const BW=[0.02,0.1];// ambang nyala LPG kira-kira 2%-10%
 function mixBar(t,v,a){if(a<=0)return;const x0=W/2-330,w=660,y=820;X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.roundRect(x0-20,y-70,w+40,150,24);X.fill();
  const zx=x0+w*0.15,zw=w*0.5;X.fillStyle='#ff7a1a';X.fillRect(zx,y-14,zw,28);X.fillStyle='rgba(255,255,255,.25)';X.fillRect(x0,y-14,w,28);X.fillStyle='#ff7a1a';X.fillRect(zx,y-14,zw,28);
  const px=x0+w*v;X.fillStyle='#fff';X.beginPath();X.moveTo(px,y-22);X.lineTo(px-14,y-44);X.lineTo(px+14,y-44);X.fill();X.restore();
  txt('GAS SEDIKIT',x0+50,y+46,22,'#fff',{a});txt('ZONA NYAMBAR',zx+zw/2,y+46,24,'#ffb36b',{a});txt('KEBANYAKAN',x0+w-60,y+46,22,'#fff',{a});txt('CAMPURAN GAS : UDARA',W/2,y-48,26,'#fff',{a})}
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{base(t);gasRun(t,0.55);const k=cl((t-tLampu)/0.15);setSw(k);if(k>0){spark(t,1,SWP.clone().setZ(-1.52),3);lampM.emissiveIntensity=2*k;lampL.intensity=3*k}look([-0.2,1.5,0.6],[-0.7,1.2,-1.5],lerp(1.5,1.1,ez(t/2.4)))},ov:t=>{}},
  {t0:tKlik,noFlash:true,d3:(t,lt)=>{base(t);setSw(1);const b=ez(lt/1.3);gasRun(t,0.55,{burn:b});fireRun(t,b);boomL.position.copy(SWP);boomL.intensity=40*(1-ez((lt-1.2)/1.5));VW();shake(1-ez(lt/1.6),t)},ov:(t,lt)=>{const f=cl(1-lt/0.5);if(f>0){X.fillStyle=`rgba(255,190,90,${0.85*f})`;X.fillRect(0,0,W,H)}P('SATU KLIK = DAPUR MELEDAK',560,36,C.RED,'#fff',fin(t,tKlik+.3))}},
  {t0:tAda,d3:(t,lt)=>{base(t);L.stoveFlame(stv,t,true);look([0.9,1.5,0.6],[0.5,0.95,-1.2],1.7)},ov:t=>{P('ADA YANG BILANG: LEBAY',520,32,C.DARK,'#fff',fin(t,tAda));P('YANG BAHAYA CUMA API KOMPOR',610,30,C.GRN,'#06210f',fin(t,T('yang bahaya')-.1))}},
  {t0:tSiapa,d3:(t,lt)=>{base(t);gasRun(t,0.4+0.05*Math.sin(t));VW()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tTiap,d3:(t,lt)=>{show(box,spk);const k=(Math.floor(lt/0.9)%2==0)?ez((lt%0.9)/0.15):1-ez((lt%0.9)/0.15);setArm(k);spark(t,Math.floor(lt/0.9)%2==0&&(lt%0.9)>0.1&&(lt%0.9)<0.55?1:0,new THREE.Vector3(-0.13,1.2,0.05));box.rotation.y=0.35+0.15*Math.sin(t*0.5);look([0.2,1.4,1.6],[0,1.25,0],1.85)},ov:t=>{P('DI DALAM SAKLAR',520,30,C.DARK,'#fff',fin(t,tTiap));if(t>T('percikan')-.2)P('TIAP DITEKAN = PERCIKAN API',610,32,C.YEL,'#111',fin(t,T('percikan')-.2))}},
  {t0:tGas2,d3:(t,lt)=>{base(t);gasRun(t,0.05+0.6*ez(lt/5));look([0.8,1.2,2.4],[0.6,0.5,-0.8],1.6)},ov:t=>{P('LEBIH BERAT DARI UDARA',520,32,C.DARK,'#fff',fin(t,T('lebih berat')-.1));if(t>T('ngumpul')-.2)P('NGUMPUL DI BAWAH',610,32,C.YEL,'#111',fin(t,T('ngumpul')-.2));if(t>T('memenuhi')-.2)P('PELAN-PELAN MEMENUHI DAPUR',700,30,C.RED,'#fff',fin(t,T('memenuhi')-.2))}},
  {t0:tBegitu,d3:(t,lt)=>{base(t);const b=t>tPerc2+0.6?ez((t-tPerc2-0.6)/1.4):0;setSw(t>tPerc2+0.4?1:0);if(t>tPerc2+0.4&&t<tPerc2+0.9)spark(t,1,SWP);gasRun(t,0.7,{burn:b});fireRun(t,b);boomL.position.copy(SWP);boomL.intensity=30*b*(1-ez((t-tPerc2-2)/1));VW();shake(b>0&&b<1?1:0,t)},ov:(t,lt)=>{const v=cl(lt/2.2)*0.4;mixBar(t,v,fin(t,tBegitu)*(t<tPerc2+0.6?1:cl(1-(t-tPerc2-0.6)/0.3)));if(t>T('pas')-.2)P('CAMPURAN PAS',560,32,C.RED,'#fff',fin(t,T('pas')-.2));if(t>tPerc2+0.6)P('PERCIKAN KECIL = NYAMBAR SEMUA',560,30,C.RED,'#fff',fin(t,tPerc2+0.6))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);const k=ez((lt-0.8)/1.2);L.openDoor(room,k);L.openWin(room,k);gasRun(t,0.4*(1-ez((lt-1)/5)));if(tank.userData.reg)tank.userData.reg.visible=t<T('lepas regulator')+.3;const m=ez((t-T('bawa tabungnya'))/1.6);tank.position.set(lerp(2.05,-1.6,m),0,lerp(-1.05,-1.9,m));VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['GAS BOCOR? JANGAN SENTUH SAKLAR','BUKA PINTU & JENDELA, LEPAS REGULATOR','BAWA TABUNG KELUAR'],hook:{lines:['GAS BOCOR, NYALAIN LAMPU?','1 KLIK = MELEDAK'],t1:tKlik-0.05},clips:[]};
}
