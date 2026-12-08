// e62 Nolong orang kesetrum, tarik tangannya? — arus dapat jalan baru lewat penolong; matikan MCB / cabut / dorong kayu kering
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 S.background=new THREE.Color('#202838');sun.position.set(1.2,3.6,2.8);sun.intensity=1.8;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:12});
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const floor=add(new THREE.Mesh(new THREE.PlaneGeometry(10,10),M('#8d8478',.85)));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 const wall=add(new THREE.Mesh(new THREE.PlaneGeometry(10,7),M('#cfc3ad',.95)));wall.position.set(0,3.5,-0.8);wall.receiveShadow=true;
 const sock=add(new THREE.Mesh(new THREE.BoxGeometry(0.16,0.16,0.03),M('#f2f0ea',.4)));sock.position.set(-1.45,0.4,-0.78);
 // MCB
 const mcb=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.55,0.1),M('#e9e9e4',.4));mcb.add(b);const lv=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.14,0.06),M('#1f6fd1',.4));lv.position.set(0,0,0.07);mcb.add(lv);mcb.userData.lv=lv;mcb.position.set(1.45,1.5,-0.74)}
 const setMcb=k=>{mcb.userData.lv.position.y=lerp(0.08,-0.08,k);mcb.userData.lv.material.color.set(k>0.5?'#c62828':'#1f6fd1')};
 // orang dengan lengan berengsel di bahu
 function person(col,pants){const g=new THREE.Group();const m=M(col,.6,0,{emissive:'#4fb3ff',emissiveIntensity:0}),sk=M('#c58c62',.6,0,{emissive:'#4fb3ff',emissiveIntensity:0}),pm=M(pants,.7,0,{emissive:'#4fb3ff',emissiveIntensity:0});
  const cap=(r,h,x,y,mat,par=g)=>{const c=new THREE.Mesh(new THREE.CapsuleGeometry(r,h,6,12),mat);c.position.set(x,y,0);c.castShadow=true;par.add(c);return c};
  cap(0.07,0.7,-0.09,0.45,pm);cap(0.07,0.7,0.09,0.45,pm);cap(0.17,0.45,0,1.12,m);const h=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,14),sk);h.position.y=1.6;h.castShadow=true;g.add(h);
  const arm=(x)=>{const a=new THREE.Group();a.position.set(x,1.38,0);const c=cap(0.05,0.48,0,-0.28,sk,a);g.add(a);return a};
  g.userData={aR:arm(-0.24),aL:arm(0.24),mats:[m,sk,pm]};return g}
 const A=add(person('#2e8b57','#3b3b48')),B=add(person('#d35400','#2b3a55'));
 const glow=(p,k)=>p.userData.mats.forEach(m=>m.emissiveIntensity=k*0.55);
 // kabel dari stopkontak ke tangan
 let cableKey='';let cable=null;function setCable(end){const key=end.toArray().map(v=>v.toFixed(2)).join();if(key===cableKey)return;cableKey=key;if(cable){cable.geometry.dispose()}const cu=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.45,0.4,-0.74),new THREE.Vector3(-1.5,0.25,-0.3),new THREE.Vector3(-1.4,0.6,0.0),end]);const geo=new THREE.TubeGeometry(cu,40,0.018,8,false);if(!cable){cable=add(new THREE.Mesh(geo,M('#111',.5)))}else cable.geometry=geo}
 // percikan listrik biru
 const NS=160,spk=new THREE.InstancedMesh(new THREE.SphereGeometry(0.014,6,5),new THREE.MeshBasicMaterial({color:'#9fdcff'}),NS);add(spk);const o=new THREE.Object3D();
 function sparks(t,pts,k){for(let i=0;i<NS;i++){if(k<=0||!pts.length){o.scale.setScalar(0)}else{const p=pts[i%pts.length];const u=(t*4+rnd(i))%1;const a=rnd(i*3)*6.28,b=rnd(i*7)*3.14;const r=0.05+u*0.18;o.position.set(p.x+Math.cos(a)*Math.sin(b)*r,p.y+Math.cos(b)*r,p.z+Math.sin(a)*Math.sin(b)*r);o.scale.setScalar((1-u)*1.6*k)}o.updateMatrix();spk.setMatrixAt(i,o.matrix)}spk.instanceMatrix.needsUpdate=true}
 // jalur arus: titik kuning bergerak
 const ND=70,dots=new THREE.InstancedMesh(new THREE.SphereGeometry(0.026,8,6),new THREE.MeshBasicMaterial({color:'#ffd23f'}),ND);add(dots);
 function flow(t,path,k,from=0,to=ND){const segs=[];let tot=0;for(let i=0;i<path.length-1;i++){const d=path[i].distanceTo(path[i+1]);segs.push(d);tot+=d}
  for(let i=from;i<to;i++){if(k<=0){o.scale.setScalar(0)}else{let u=((i-from)/(to-from)+t*0.35)%1;u=u*Math.min(1,k*1.0001);let s=u*tot,j=0;while(j<segs.length-1&&s>segs[j]){s-=segs[j];j++}o.position.copy(path[j]).lerp(path[j+1],cl(s/segs[j]));o.position.z+=0.12;o.scale.setScalar(1)}o.updateMatrix();dots.setMatrixAt(i,o.matrix)}dots.instanceMatrix.needsUpdate=true}
 const kayu=add(new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.6,10),M('#9c6b3d',.8)));
 const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
 const AX=-0.4,BX0=1.6,BX=0.55;
 function pose(t,{bx=BX,grab=1,shock=1,shockB=0,free=0}={}){const j=shock>0?1:0;A.position.set(AX+(j?0.012*Math.sin(t*90):0),0,0);A.rotation.y=0.15;A.userData.aR.rotation.z=-1.3+(j?0.04*Math.sin(t*70):0);A.userData.aL.rotation.z=0.3;
  B.position.set(bx+(shockB?0.012*Math.sin(t*83):0),0,0.05);B.rotation.y=-0.15;B.userData.aL.rotation.z=0.15;B.userData.aR.rotation.z=lerp(-0.1,-0.62,grab);glow(A,shock*0.6*(0.6+0.4*Math.sin(t*40)));glow(B,shockB*0.6*(0.6+0.4*Math.sin(t*37)));
  const hand=V(-1.15,1.22,0.02).lerp(V(-1.6,0.9,0.5),free);setCable(hand);if(free>0)A.userData.aR.rotation.z=lerp(-1.3,-0.3,free)}
 const pathA=[V(-1.45,0.4),V(-1.4,0.6),V(-1.15,1.22),V(-0.64,1.38),V(-0.4,0.9),V(-0.49,0.05),V(-0.6,0.0)];
 const pathB=[V(-1.15,1.22),V(-0.64,1.38),V(-0.16,1.38),V(-0.0,0.88),V(0.31,1.38),V(0.55,0.9),V(0.64,0.05),V(0.8,0.0)];
 const tDetik=T('detik itu'),tKata=T('kata orang'),tSiapa=T('siapa yang'),tSelama=T('selama korban'),tBegitu=T('begitu kamu'),tOtot=T('ototmu'),tJadi=WT(I('jadi jangan')),tMcb=T('matikan mcb'),tCabut=T('cabut colokannya'),tKayu=T('dorong pakai');
 const base=()=>{show(floor,wall,sock,mcb,A,B,cable,spk,dots,kayu);kayu.visible=false;setMcb(0);flow(0,pathA,0)};
 const shake=(k,t)=>{if(k<=0)return;cam.position.x+=Math.sin(t*61)*0.02*k;cam.position.y+=Math.cos(t*47)*0.02*k};
 const VW=(f=2.2)=>look([0.2,1.4,3.2],[-0.35,1.0,0],f);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tT=T('tarik tangannya');
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{base();const g=ez((t-tT+0.2)/0.5);pose(t,{bx:lerp(BX0,BX,ez(t/1.1)),grab:g,shockB:t>tT+0.3?1:0});sparks(t,t>tT+0.3?[V(-1.15,1.22,0.02),V(0,0.88,0.05),V(0.3,1.3,0.05)]:[V(-1.15,1.22,0.02),V(-0.5,1.2,0.1)],1);VW(2.1);shake(t>tT+0.3?1:0.4,t)},ov:t=>{}},
  {t0:tDetik,d3:(t,lt)=>{base();pose(t,{shockB:1});sparks(t,[V(-1.15,1.22,0.02),V(0,0.88,0.05),V(0.3,1.3,0.05),V(0.55,1.0,0.1)],1);flow(t,pathB,1);look([0.3,1.3,2.6],[-0.2,1.0,0],2.0);shake(1,t)},ov:t=>{if(t>T('ikut kesetrum')-.2)P('KAMU IKUT KESETRUM',560,36,C.RED,'#fff',fin(t,T('ikut kesetrum')-.2))}},
  {t0:tKata,d3:(t,lt)=>{base();const g=ez((lt-0.3)/0.4);pose(t,{bx:lerp(BX0,BX,ez(lt/0.8)),grab:g,shockB:0});sparks(t,[V(-1.15,1.22,0.02)],1);VW()},ov:t=>{P('KATA ORANG: TARIK SECEPAT MUNGKIN',520,28,C.DARK,'#fff',fin(t,tKata));if(t>T('makin cepat')-.2)P('MAKIN CEPAT MAKIN SELAMAT',610,30,C.GRN,'#06210f',fin(t,T('makin cepat')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{base();pose(t,{bx:BX0,grab:0});sparks(t,[V(-1.15,1.22,0.02)],0.7);VW(2.4)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tSelama,d3:(t,lt)=>{base();pose(t,{bx:BX0,grab:0});B.visible=false;sparks(t,[V(-1.15,1.22,0.02)],0.6);flow(t,pathA,ez(lt/1.5));look([-0.2,1.2,2.6],[-0.8,0.85,0],1.9)},ov:t=>{P('KORBAN MASIH NEMPEL',520,30,C.DARK,'#fff',fin(t,tSelama));if(t>T('badannya')-.2)P('BADANNYA DIALIRI ARUS',610,32,C.YEL,'#111',fin(t,T('badannya')-.2))}},
  {t0:tBegitu,d3:(t,lt)=>{base();const g=ez(lt/0.5);pose(t,{grab:g,shockB:t>tBegitu+0.5?1:0});sparks(t,[V(0,0.88,0.05)],t>tBegitu+0.5?1:0);flow(t,pathB,t>T('arus dapat')-0.2?ez((t-T('arus dapat')+0.2)/1.5):0);look([0.3,1.2,2.8],[-0.2,0.9,0],2.0)},ov:t=>{if(t>T('arus dapat')-.2)P('ARUS DAPAT JALAN BARU',520,32,C.YEL,'#111',fin(t,T('arus dapat')-.2));if(t>T('lewat badan')-.2)P('LEWAT BADAN KAMU → LANTAI',610,30,C.RED,'#fff',fin(t,T('lewat badan')-.2))}},
  {t0:tOtot,d3:(t,lt)=>{base();pose(t,{shockB:1});sparks(t,[V(0,0.88,0.05),V(0.2,1.2,0.05)],1);flow(t,pathB,1);look([0.5,1.3,1.6],[0.0,1.0,0],2.7);shake(0.6,t)},ov:t=>{if(t>T('kaku')-.2)P('OTOT KAKU',520,34,C.DARK,'#fff',fin(t,T('kaku')-.2));if(t>T('susah lepas')-.2)P('TANGAN SUSAH LEPAS',610,32,C.RED,'#fff',fin(t,T('susah lepas')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{base();const off=t>tMcb+0.3;const fr=ez((t-tKayu-0.4)/0.5);pose(t,{bx:BX0,grab:0,shock:off||fr>0?0:1,free:t<tKayu?0:fr});setMcb(off?1:0);sparks(t,[V(-1.15,1.22,0.02)],off?0:1);
    if(t>tKayu-0.2){kayu.visible=true;const k=ez((t-tKayu+0.2)/0.8);kayu.position.set(lerp(-0.2,-1.0,k),1.15,0.45);kayu.rotation.set(0,0,Math.PI/2.2)}
    look([0.4,1.5,3.6],[0.0,1.1,-0.2],2.0)},ov:t=>{if(t<tMcb-.1)P('JANGAN PEGANG DENGAN TANGAN KOSONG',560,28,C.RED,'#fff',fin(t,tJadi+.3))}}
 ];
 return {scenes,cardAt:tMcb-.2,card:['JANGAN PEGANG KORBAN KESETRUM','MATIKAN MCB / CABUT COLOKAN','ATAU DORONG PAKAI KAYU KERING'],hook:{lines:['NOLONG ORANG KESETRUM','MALAH IKUT KESETRUM'],t1:tDetik},clips:[]};
}
