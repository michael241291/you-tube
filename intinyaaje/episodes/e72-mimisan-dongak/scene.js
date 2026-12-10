// e72 — Mimisan, kepala didongakkan? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const anak=add(Bk.person({shirt:'#f1c40f',pants:'#2980b9',hair:'#2c1b10',hairStyle:'short',skin:'#e0ac69',shoes:'#e74c3c'}));anak.scale.setScalar(0.78);
 const nenek=add(Bk.person({shirt:'#8e44ad',pants:'#5d4037',hair:'#dfe6e9',hairStyle:'long',skin:'#c68642'}));
 const bapak=add(Bk.person({shirt:'#16a085',pants:'#2c3e50',hair:'#2c1b10',hairStyle:'short',skin:'#b9824a'}));
 const drip=B.stream(16,'#c0392b',0.016),drip2=B.stream(16,'#c0392b',0.016);
 const xm=B.mark(false),okm=B.mark(true);
 const bowl=add(new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.14,0.12,20),M('#ecf0f1',.4)));
 const tex=(s,bg,fg,w=512,h=192)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`900 ${h*0.6}px Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+6);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t};
 // gedung IGD
 const igd=add(new THREE.Group());{const b=box(4,3,2.4,M('#ffffff',.7));b.position.y=1.5;const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.8),new THREE.MeshBasicMaterial({map:tex('IGD','#c0392b','#fff')}));sg.position.set(0,2.6,1.22);
  const cr1=box(0.5,0.15,0.05,M('#e74c3c',.5,{emissive:'#e74c3c',emissiveIntensity:.5})),cr2=box(0.15,0.5,0.05,M('#e74c3c',.5,{emissive:'#e74c3c',emissiveIntensity:.5}));cr1.position.set(1.5,2.6,1.23);cr2.position.set(1.5,2.6,1.23);
  const dr=box(1.4,1.8,0.05,M('#81ecec',.2));dr.position.set(0,0.9,1.22);igd.add(b,sg,cr1,cr2,dr)}igd.position.set(0,0,-4.5);
 // jam dinding besar (10–15 menit)
 const clock=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.06,40),M('#ffffff',.4));f.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(0.5,0.05,8,40),M('#2d3436',.4));const hm=box(0.04,0.38,0.02,M('#e74c3c'));hm.position.set(0,0.19,0.05);const hp=new THREE.Group();hp.add(hm);hp.position.z=0.04;clock.add(f,r,hp);clock.userData.hp=hp}
 // penampang kepala samping: jalur darah hidung -> tenggorokan -> perut
 const sect=add(new THREE.Group());{const hd=box(2.2,2.2,0.6,M('#f0c08a',.7));hd.position.set(0,2.2,0);const nose=box(0.5,0.6,0.6,M('#f0c08a',.7));nose.position.set(1.3,2.0,0);const nk=box(0.8,1.4,0.6,M('#f0c08a',.7));nk.position.set(-0.2,0.6,0);
  const eye=box(0.22,0.22,0.05,M('#2d3436'));eye.position.set(0.8,2.6,0.33);sect.add(hd,nose,nk,eye);
  const pathM=M('#5a1a1a',.8);[[1.25,1.85,0.7,0.18],[0.65,1.75,0.7,0.18]].forEach(([x,y,w,h])=>{const b=box(w,h,0.62,pathM);b.position.set(x,y,0.01);sect.add(b)});const th=box(0.2,1.6,0.62,pathM);th.position.set(0.25,1.0,0.01);sect.add(th);
  const st=new THREE.Mesh(new THREE.SphereGeometry(0.45,16,12),M('#f8a5c2',.6));st.scale.set(1.2,0.8,0.5);st.position.set(0.1,-0.4,0);sect.add(st)}sect.position.set(0,0,-40);
 const PATH=[[1.5,1.85],[0.6,1.8],[0.25,1.7],[0.25,0.2],[0.1,-0.35]].map(([x,y])=>new THREE.Vector3(x,y,0.34));
 const NB=50,blood=new THREE.InstancedMesh(new THREE.SphereGeometry(0.07,8,6),new THREE.MeshBasicMaterial({color:'#e74c3c'}),NB);sect.add(blood);
 const bloodRun=(t,k)=>{for(let i=0;i<NB;i++){let u=((t*0.35+rnd(i))%1);const seg=u*(PATH.length-1);const j=Math.min(PATH.length-2,Math.floor(seg));const f=seg-j;o.position.lerpVectors(PATH[j],PATH[j+1],f);o.position.x+=(rnd(i*3)-.5)*0.06;o.scale.setScalar(i<k*NB?1:0);o.updateMatrix();blood.setMatrixAt(i,o.matrix)}blood.instanceMatrix.needsUpdate=true};
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tNenek=T('kata nenek'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tDua=T('bikin darah'),tMual=T('mual'),tBenar=T('yang benar'),tPencet=T('pencet hidung'),tSep=T('sepuluh sampai'),tTapi=T('tapi tunggu'),tBelum=T('belum selesai'),tIGD=T('ke igd'),tJadi=WT(I('jadi bukan')),tIngat=T('ingat ini');
 // posisi hidung anak (skala 0.78)
 const noseAt=(p,back=0,fwd=0)=>new THREE.Vector3(p.position.x+Math.sin(p.rotation.y)*(0.21+fwd*0.25),p.position.y+(1.56-back*0.08-fwd*0.12)*0.78,p.position.z+Math.cos(p.rotation.y)*(0.21+fwd*0.25));
 const headBack=(p,a)=>{p.userData.headG.rotation.x=-a};
 const sit=(p,lean=0)=>{Bk.pose(p,{lL:-1.5,lR:-1.5,lean});p.position.y=-0.22};
 const scenes=[
  // 0: anak mimisan
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.room,anak,drip);anak.position.set(0,0,-19.4);anak.rotation.y=0.2;headBack(anak,0);Bk.expr(anak,'kaget');Bk.pose(anak,{aL:-0.4,aR:-0.4});drip.run(t,noseAt(anak),0.2,0.01);B.near(anak,0.3,1.25,1.3,2.3,1.0)}},
  // disuruh dongak
  {t0:T('langsung')-0.1,d3:(t,lt)=>{show(B.room,anak,nenek,drip);anak.position.set(0,0,-19.4);anak.rotation.y=0.2;const k=ez(cl((t-T('dongak'))/0.4));headBack(anak,0.7*k);Bk.expr(anak,'takut');Bk.pose(anak,{aL:-0.4,aR:-0.4});
    nenek.position.set(-1.2,0,-19.9);nenek.rotation.y=0.6;Bk.pose(nenek,{aR:-2.8});Bk.expr(nenek,'normal');drip.run(t,noseAt(anak,k),0.15*(1-k)+0.04,0.01);look([0.5,1.4,-17.0],[-0.4,1.0,-19.5],1.5)}},
  // kata nenek
  {t0:tNenek,d3:(t,lt)=>{show(B.room,nenek);nenek.position.set(0,0,-19.6);nenek.rotation.y=0.15;Bk.expr(nenek,'senang');Bk.pose(nenek,{aR:-2.8,aL:0.1});B.near(nenek,0.4,1.6,1.8,1.8)},ov:t=>P('NENEK: DONGAK BIAR NGGAK KELUAR',520,30,C.BLU,'#06121f',fin(t,tNenek))},
  // ada juga: rebahan
  {t0:tAda,d3:(t,lt)=>{show(B.room,anak,bapak);headBack(anak,0);Bk.pose(anak,{});anak.rotation.order='YXZ';anak.rotation.set(-Math.PI/2,Math.PI/2,0);anak.position.set(-0.2,0.66,-22.15);Bk.expr(anak,'bingung');
    bapak.position.set(-2.4,0,-21.0);bapak.rotation.y=0.8;Bk.expr(bapak,'senang');Bk.pose(bapak,{aR:-1.4});look([1.4,2.3,-18.6],[-0.4,0.8,-21.6],1.05)},ov:t=>P('ADA JUGA: SURUH REBAHAN',520,32,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{anak.rotation.order='XYZ';anak.rotation.set(0,0,0);show(B.room,nenek,bapak);nenek.position.set(-0.7,0,-19.4);nenek.rotation.y=0.7;bapak.position.set(0.7,0,-19.4);bapak.rotation.y=-0.7;Bk.expr(nenek,'marah');Bk.expr(bapak,'bingung');Bk.idle(nenek,t);Bk.idle(bapak,t,2);look([0,1.6,-16.6],[0,1.25,-19.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // penampang: darah ke tenggorokan
  {t0:tDua-0.5,d3:(t,lt)=>{show(sect);S.background=new THREE.Color('#1e2a38');bloodRun(t,ez(cl((t-tDua+0.3)/1.2)));look([0.4,1.2,-34],[0.4,1.0,-40],1.25)},
   ov:t=>{P('DARAH NGALIR KE TENGGOROKAN',520,30,C.RED,'#fff',fin(t,tDua+.2));if(t>tMual-.2)P('KETELAN → MUAL, MUNTAH',610,32,C.DARK,'#fff',fin(t,tMual-.2))}},
  // yang benar: duduk condong ke depan + pencet
  {t0:tBenar,d3:(t,lt)=>{S.background=null;show(B.room,anak,drip2,bowl);anak.position.set(0,0,-19.3);anak.rotation.y=0.3;headBack(anak,0);const lean=0.35*ez(cl((t-T('condong'))/0.4));sit(anak,lean);const pin=t>tPencet;
    Bk.pose(anak,{lL:-1.5,lR:-1.5,lean,aR:pin?-2.5:-0.3,aRz:pin?0.35:0,aL:-0.4});anak.position.y=-0.22;Bk.expr(anak,pin?'normal':'sakit');const n=noseAt(anak,0,lean*2.4);bowl.position.set(n.x,0.36,n.z+0.05);drip2.run(t,n,pin?0.02:0.35,0.01);drip2.visible=!pin;
    if(t>tSep){show(B.room,anak,bowl,clock);clock.position.set(0.9,1.9,-23.1);clock.userData.hp.rotation.z=-(t-tSep)*2.2}look([0.9,1.25,-17.4],[0.3,0.75,-19.2],1.7)},
   ov:t=>{P('DUDUK, CONDONG KE DEPAN',520,32,C.GRN,'#06210f',fin(t,T('condong')-.2));if(t>tPencet-.2)P('PENCET BAGIAN LUNAK',610,32,C.YEL,'#111',fin(t,tPencet-.2));if(t>tSep-.2)P('10–15 MENIT',700,44,C.DARK,'#fff',fin(t,tSep-.2))}},
  // tapi tunggu: jangan dilepas-lepas
  {t0:tTapi,d3:(t,lt)=>{show(B.room,anak,xm);anak.position.set(0,0,-19.3);anak.rotation.y=0.3;const on=Math.sin(t*9)>0;Bk.pose(anak,{lL:-1.5,lR:-1.5,lean:0.3,aR:on?-2.5:-1.2,aRz:on?0.35:0.1,aL:-0.4});anak.position.y=-0.22;Bk.expr(anak,'bingung');
    xm.position.set(0.55,1.25,-18.9);xm.scale.setScalar(ez(cl((t-T('jangan dilepaslepas'))/0.3))*0.5);look([0.8,1.3,-17.6],[0.2,0.8,-19.2],1.6)},ov:t=>P('JANGAN DILEPAS-LEPAS',520,34,C.RED,'#fff',fin(t,tTapi+.3))},
  // belum selesai: > 15 menit -> IGD
  {t0:tBelum,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,igd,bapak,anak);const k=cl((t-tIGD+0.3)/1.5);bapak.position.set(-0.4,0,lerp(1.2,-1.0,k));anak.position.set(0.3,0,lerp(1.2,-1.0,k));bapak.rotation.y=anak.rotation.y=Math.PI;
    Bk.walk(bapak,t,k>0&&k<1?1:0.2,8);Bk.walk(anak,t,k>0&&k<1?1:0.2,9);headBack(anak,0);Bk.expr(anak,'sakit');Bk.expr(bapak,'takut');look([1.6,1.8,4.0],[0,1.4,-2.5],1.25)},
   ov:t=>{P('LEWAT 15 MENIT MASIH NGUCUR?',520,30,C.YEL,'#111',fin(t,tBelum+.3));if(t>tIGD-.2)P('LANGSUNG KE IGD',610,40,C.RED,'#fff',fin(t,tIGD-.2))}},
  // jadi: condong + pencet, senang; loop
  {t0:tJadi,d3:(t,lt)=>{show(B.room,anak,okm);anak.position.set(0,0,-19.3);anak.rotation.y=0.3;headBack(anak,0);Bk.pose(anak,{lL:-1.5,lR:-1.5,lean:0.35,aR:-2.5,aRz:0.35,aL:-0.4});anak.position.y=-0.22;Bk.expr(anak,'senang');
    okm.position.set(0.7,1.3,-18.9);okm.scale.setScalar(ez(cl((t-tJadi-0.5)/0.3))*0.5);okm.visible=t<tIngat;
    if(t>tIngat){show(B.room,anak,drip);sit(anak,0);anak.position.y=0;Bk.pose(anak,{aL:-0.4,aR:-0.4});Bk.expr(anak,'kaget');drip.run(t,noseAt(anak),0.2,0.01);B.near(anak,0.3,1.25,1.3,2.3,1.0)}else look([0.8,1.3,-17.6],[0.2,0.8,-19.2],1.6)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['JANGAN DONGAK, JANGAN REBAHAN','DUDUK, CONDONG KE DEPAN','PENCET HIDUNG 10–15 MENIT'],hook:{lines:['MIMISAN,','DONGAK KE ATAS?'],t1:tNenek},clips:[]};
}
