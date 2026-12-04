// l04 bab 3 — colokan bertumpuk, "aman selama MCB nggak turun"
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd,loadImg}=K;
 const L=makeLib(K);const {o}=L;
 loadImg('p4805387',`/${K.EP}/img/p4805387.jpg`);
 S.background=new THREE.Color('#2a2f38');sun.position.set(1.5,3,4);Object.assign(sun.shadow.camera,{left:-2,right:2,top:3,bottom:-1,near:0.5,far:12});
 const wallM=L.M('#d9cbb4',.95);const wall=add(new THREE.Mesh(new THREE.PlaneGeometry(8,5),wallM));wall.position.set(0,1.5,-0.02);wall.receiveShadow=true;
 const flo=add(new THREE.Mesh(new THREE.PlaneGeometry(8,6),L.M('#bdb3a3',.8)));flo.rotation.x=-Math.PI/2;flo.position.z=2;
 const sock=add(L.socketWall());sock.position.set(0,0.9,0);
 // menara kontak T
 const tower=add(new THREE.Group());const Ts=[];const tPos=[[0,0.9,0.1],[0,0.9,0.22],[0.11,0.9,0.22],[-0.11,0.9,0.22],[0.11,1.01,0.22],[0,0.9,0.34]];
 tPos.forEach((p,i)=>{const t=L.tPlug();t.position.set(...p);t.children[0].material=t.children[0].material.clone();tower.add(t);Ts.push(t)});
 const plugsG=new THREE.Group();tower.add(plugsG);const cables=[];
 const ends=[[0.25,0.9,0.22,1.1,0.0,0.35],[-0.25,0.9,0.22,-1.1,0.0,0.4],[0.11,1.15,0.22,0.5,0.0,0.5],[0.25,1.01,0.22,0.8,0.0,0.3],[-0.11,1.01,0.22,-0.6,0.0,0.5],[0,0.9,0.48,0.1,0.0,0.7]];
 ends.forEach((e,i)=>{const p=L.plug(['#2b2b2b','#f2f2f2','#2b2b2b','#3a3a3a','#e6e6e6','#2b2b2b'][i]);p.position.set(e[0],e[1],e[2]);p.lookAt(e[3],e[4],e[5]);plugsG.add(p);const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(e[0],e[1],e[2]),new THREE.Vector3((e[0]+e[3])/2+(e[3]-e[0])*0.1,e[1]*0.45,(e[2]+e[5])/2),new THREE.Vector3(e[3],e[4],e[5])]);const cb=new THREE.Mesh(new THREE.TubeGeometry(cv,30,0.012,6),L.M(i%2?'#eee':'#222',.5));tower.add(cb);cables.push(cv)});
 const glow=new THREE.Mesh(new THREE.SphereGeometry(0.22,24,16),new THREE.MeshBasicMaterial({color:'#ff5a1f',transparent:true,opacity:0,depthWrite:false}));glow.position.set(0,0.95,0.22);tower.add(glow);
 const curr=L.cloud(90,'#ffd23f',{size:0.012,op:1});
 function flow(t,k,sp=0.6){L.cloudRun(curr,(i,o)=>{const cv=cables[i%cables.length];const u=1-((t*sp+rnd(i*3+1))%1);cv.getPointAt(u,o.position);o.scale.setScalar(k)})}
 const smoke=L.cloud(60,'#6f737a',{size:0.04,op:.4});const fire=L.fireFx(120);
 function heat(t,k,burn=0){Ts.forEach((tp,i)=>{const m=tp.children[0].material;m.color.set(new THREE.Color('#fbfbf7').lerp(new THREE.Color(burn>0.5?'#3a2a20':'#e7b07a'),cl(k*(i<3?1:0.6))));m.emissive=new THREE.Color('#ff4a10');m.emissiveIntensity=k*0.35*(i<3?1:0.5)});glow.material.opacity=k*(0.2+0.06*Math.sin(t*8));
  L.cloudRun(smoke,(i,o)=>{const u=(t*0.3+rnd(i*3+1))%1;o.position.set((rnd(i*5)-.5)*0.15,0.95+u*0.7,0.22+(rnd(i*7)-.5)*0.1);o.scale.setScalar(burn*(0.6+u*2))});fire.userData.run(t,{pos:[0,0.97,0.22],k:burn>0.6?(burn-0.6)*2:0,h:0.25,r:0.06})}
 // panel MCB
 const mcb=add(new THREE.Group());const box=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.42,0.08),L.M('#eeeeea',.4));mcb.add(box);const lever=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.1,0.04),L.M('#1e6fd9',.4));lever.position.set(0,0.03,0.05);mcb.add(lever);const win_=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.2),L.M('#cfd6de',.3));win_.position.z=0.041;mcb.add(win_);mcb.position.set(-0.9,1.75,0.05);mcb.userData.lever=lever;
 // stopkontak baru + terminal SNI
 const sock2=add(L.socketWall());sock2.position.set(0.7,0.9,0);const strip=add(new THREE.Group());const sb=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.05,0.1),L.M('#f4f4f0',.4));strip.add(sb);for(let i=0;i<3;i++){const h=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.005,16),L.M('#d8d8d2'));h.position.set(-0.13+i*0.13,0.027,0);strip.add(h)}const swi=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.02,0.05),L.M('#d32f2f'));swi.position.set(0.21,0.03,0);strip.add(swi);strip.position.set(-0.55,0.6,0.06);strip.rotation.x=Math.PI/2;
 const single=add(L.plug('#2b2b2b'));single.position.set(0.7,0.9,0.06);single.lookAt(0.7,0.2,1);
 // batang perbandingan batas (2D)
 function bars(t,t0,a){if(a<=0)return;const x0=W/2-420,y0=310;X.save();X.globalAlpha=a;X.fillStyle='rgba(13,16,24,.9)';X.beginPath();X.roundRect(x0-40,y0-50,920,280,24);X.fill();
  const row=(y,lab,w,col)=>{X.fillStyle='#fff';X.font=`800 26px Poppins`;X.textAlign='left';X.textBaseline='middle';X.fillText(lab,x0,y);X.fillStyle='rgba(255,255,255,.15)';X.fillRect(x0+330,y-16,480,32);X.fillStyle=col;X.fillRect(x0+330,y-16,480*w,32)};
  row(y0,'BATAS MCB',0.9,C.BLU);row(y0+70,'BATAS KONTAK T MURAH',0.45,C.YEL);const g=ez((t-t0)/2.5)*0.7;row(y0+140,'ARUS TOTAL',g,g>0.45?C.RED:C.GRN);X.restore()}
 const tKata=T('kata orang'),tMasalah=T('masalahnya'),tMCBb=T('mcb baru'),tTapi=T('tapi kontak'),tTambah=T('ditambah lagi'),tTitik=T('di titik'),tJadiC=T('jadi colokan'),tApal=T('apalagi kalau'),tBenar=T('yang benar'),tPakai=T('pakai terminal'),tMinta=T('minta teknisi'),tMCBt=T('mcb yang turun justru'),tKalau=T('kalau colokan'),tJadi=WT(I('jadi mcb yang'));
 const base=(t)=>{show(wall,flo,sock,tower,curr,smoke,fire,mcb);heat(t,0,0);flow(t,0);mcb.userData.lever.position.y=0.03};
 const VT=()=>look([0.55,1.15,1.0],[0,0.95,0.2],1.3);const VW=()=>look([0.4,1.3,2.2],[-0.2,1.1,0],1.15);
 const scenes=[
  {t0:0,d3:(t,lt)=>{base(t);flow(t,1);VT()},ov:t=>L.chapterTitle(t,0,3,'COLOKAN NUMPUK, ASAL MCB NGGAK TURUN')},
  {t0:3.6,d3:(t,lt)=>{base(t);flow(t,1);tower.rotation.y=Math.sin(t*0.3)*0.2;VT()},ov:t=>{pill('STOPKONTAK CUMA SATU, ALAT BANYAK',W/2,150,30,C.DARK,'#fff',fin(t,3.6));if(t>T('jadilah colokan')-.2)pill('KONTAK T DITUMPUK KONTAK T',W/2,240,32,C.YEL,'#111',fin(t,T('jadilah colokan')-.2))}},
  {t0:tKata,photo:'p4805387',ov:t=>pill('KATA ORANG: AMAN, SELAMA LISTRIK NGGAK TURUN',W/2,150,30,C.DARK,'#fff',fin(t,tKata))},
  {t0:tMasalah,d3:(t,lt)=>{base(t);flow(t,0.7);VW()},ov:t=>{pill('MCB MELINDUNGI KABEL INSTALASI RUMAH',W/2,150,30,C.BLU,'#06121f',fin(t,T('pengaman di')-.2));if(t>tMCBb-.2)pill('BARU TURUN KALAU ARUS TOTAL LEWAT BATAS',W/2,240,28,C.DARK,'#fff',fin(t,tMCBb-.2))}},
  {t0:tTapi,d3:(t,lt)=>{base(t);flow(t,1);heat(t,0.3*ez(lt/3),0);VW()},ov:t=>bars(t,tTapi+0.5,fin(t,tTapi))},
  {t0:tTambah,d3:(t,lt)=>{base(t);flow(t,1,0.8);heat(t,ez((t-tTitik)/2),0);VT()},ov:t=>{pill('SAMBUNGAN LONGGAR = HAMBATAN',W/2,150,32,C.DARK,'#fff',fin(t,tTambah+.2));if(t>tTitik-.2)pill('PANAS MENUMPUK DI TITIK SAMBUNGAN',W/2,240,30,C.RED,'#fff',fin(t,tTitik-.2))}},
  {t0:tJadiC,d3:(t,lt)=>{base(t);flow(t,1,0.8);heat(t,1,ez(lt/2.5));look([0.35,1.25,1.2],[-0.3,1.15,0],1.25)},ov:t=>{pill('COLOKAN MELELEH & TERBAKAR',W/2,150,32,C.RED,'#fff',fin(t,tJadiC+.2));if(t>T('sementara mcb')-.2)pill('MCB TETAP TENANG',W/2,240,32,C.BLU,'#06121f',fin(t,T('sementara mcb')-.2))}},
  {t0:tApal,d3:(t,lt)=>{base(t);flow(t,1,1);heat(t,0.7,0);VT()},ov:t=>{pill('APALAGI ALAT BERDAYA BESAR',W/2,150,32,C.YEL,'#111',fin(t,tApal+.2));const it=[['setrika','SETRIKA'],['rice','RICE COOKER'],['dispenser','DISPENSER'],['kulkas','KULKAS']];it.forEach(([w,s],i)=>{if(t>T(w)-.2)pill(s,W/2-390+i*260,240,28,C.DARK,'#fff',fin(t,T(w)-.2))})}},
  {t0:tBenar,d3:(t,lt)=>{show(wall,flo,sock,sock2,single,strip,mcb);sock2.visible=t>tMinta-.2;single.position.set(0,0.9,0.06);look([0.2,0.95,1.2],[0.08,0.8,0],1.05)},ov:t=>{pill('YANG BENAR',W/2,150,34,C.GRN,'#06210f',fin(t,tBenar));if(t>T('satu stopkontak')-.2)pill('1. SATU STOPKONTAK, SATU ALAT BESAR',W/2,240,28,C.DARK,'#fff',fin(t,T('satu stopkontak')-.2));if(t>tPakai-.2)pill('2. TERMINAL BERLOGO SNI, JANGAN TUMPUK KONTAK T',W/2,330,26,C.DARK,'#fff',fin(t,tPakai-.2));if(t>tMinta-.2)pill('3. KURANG TITIK? MINTA TEKNISI TAMBAH STOPKONTAK',W/2,420,26,C.DARK,'#fff',fin(t,tMinta-.2))}},
  {t0:tMCBt,d3:(t,lt)=>{show(wall,flo,mcb);mcb.userData.lever.position.y=lerp(0.03,-0.03,ez(lt/0.6));look([-0.7,1.8,0.8],[-0.9,1.75,0.05],1.1)},ov:t=>{pill('MCB TURUN = SEDANG BEKERJA',W/2,150,32,C.GRN,'#06210f',fin(t,tMCBt+.1));if(t>T('jangan diakali')-.3){pill('JANGAN DIAKALI',W/2,240,34,C.RED,'#fff',fin(t,T('jangan diakali')-.3))}}},
  {t0:tKalau,d3:(t,lt)=>{base(t);heat(t,0.6,0.25);VT()},ov:t=>{pill('COLOKAN PANAS / BAU PLASTIK TERBAKAR',W/2,150,30,C.RED,'#fff',fin(t,tKalau+.1));if(t>T('cabut')-.2)pill('CABUT!',W/2,240,40,C.YEL,'#111',fin(t,T('cabut')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);flow(t,1);heat(t,0.4,0);VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,shift:0,card:['MCB NGGAK TURUN BUKAN JAMINAN AMAN','COLOKAN NUMPUK BISA PANAS DULUAN','SATU STOPKONTAK, SATU ALAT BESAR'],clips:[]};
}
