// e79 — Habis sikat gigi, jus jeruk jadi pahit? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const dina=add(Bk.person({shirt:'#a29bfe',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));
 const kak=add(Bk.person({shirt:'#00cec9',pants:'#636e72',hair:'#2c1b10',hairStyle:'spiky',skin:'#c68642'}));
 const ibu=add(Bk.person({shirt:'#fd79a8',pants:'#6d4c41',hair:'#2c1b10',hairStyle:'long',skin:'#b9824a'}));
 // kamar mandi kecil (z=-60)
 const bath=add(new THREE.Group());{const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,6),M('#dfe6e9',.4));fl.rotation.x=-Math.PI/2;bath.add(fl);const wl=new THREE.Mesh(new THREE.PlaneGeometry(6,4),M('#81ecec',.4));wl.position.set(0,2,-1.6);bath.add(wl);
  const sink=box(1.0,0.2,0.6,M('#ffffff',.3));sink.position.set(0,1.0,-1.25);const ped=box(0.3,1.0,0.3,M('#ffffff',.3));ped.position.set(0,0.5,-1.3);const mir=box(0.9,0.9,0.04,M('#c7ecee',.05,{metalness:.6}));mir.position.set(0,2.0,-1.57);bath.add(sink,ped,mir)}bath.position.set(0,0,-60);
 const brush=add(new THREE.Group());{const h=box(0.04,0.28,0.04,M('#0984e3'));const hd=box(0.05,0.07,0.06,M('#ffffff'));hd.position.y=0.17;brush.add(h,hd)}
 const glass=add(new THREE.Group());{const g=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.07,0.22,16),new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.05,transparent:true,opacity:.4}));const j=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.17,16),M('#ffa502',.4));j.position.y=-0.02;glass.add(g,j)}
 const tube=add(new THREE.Group());{const tb=box(0.5,1.4,0.24,M('#ffffff',.4));const cap=box(0.24,0.2,0.2,M('#d63031',.4));cap.position.y=0.8;const st=box(0.51,0.4,0.25,M('#0984e3',.5));tube.add(tb,cap,st)}
 const foam=B.burst(40,'#ffffff',0.03);
 // lidah besar (z=-40)
 const tongue=add(new THREE.Group());{const tg=box(3.2,0.4,2.4,M('#ff7675',.7));tongue.add(tg);tongue.userData.sweet=[];tongue.userData.bitter=[];
  for(let i=0;i<10;i++){const sw=box(0.22,0.14,0.22,M('#fd79a8',.4,{emissive:'#e84393',emissiveIntensity:.8}));sw.position.set(-1.2+(i%5)*0.6,0.27,-0.6+Math.floor(i/5)*0.5);tongue.add(sw);tongue.userData.sweet.push(sw)}
  for(let i=0;i<6;i++){const bt=box(0.22,0.14,0.22,M('#00b894',.4,{emissive:'#00b894',emissiveIntensity:0.05}));bt.position.set(-1.0+(i%3)*1.0,0.27,0.55+Math.floor(i/3)*0.45);tongue.add(bt);tongue.userData.bitter.push(bt)}
  const shield=box(3.1,0.05,1.1,new THREE.MeshStandardMaterial({color:'#fdcb6e',transparent:true,opacity:.6}));shield.position.set(0,0.4,0.8);tongue.add(shield);tongue.userData.shield=shield}tongue.position.set(0,1,-40);
 const NB=60,bub=new THREE.InstancedMesh(new THREE.SphereGeometry(0.1,10,8),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.85}),NB);tongue.add(bub);
 const bubRun=(t,k)=>{for(let i=0;i<NB;i++){o.position.set(-1.5+rnd(i)*3,0.3+rnd(i*3)*0.25+0.04*Math.sin(t*4+i),-1.1+rnd(i*7)*2.2);o.scale.setScalar(i<k*NB?0.6+rnd(i*5)*0.8:0);o.updateMatrix();bub.setMatrixAt(i,o.matrix)}bub.instanceMatrix.needsUpdate=true};
 const bars=add(new THREE.Group());const bS=box(0.7,1,0.5,M('#fd79a8',.4)),bB=box(0.7,1,0.5,M('#00b894',.4));bS.position.x=-0.6;bB.position.x=0.6;bars.add(bS,bB);bars.position.set(0,0,-50);
 const clock=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.05,32),M('#ffffff',.4));f.rotation.x=Math.PI/2;const hp=new THREE.Group();const hm=box(0.03,0.3,0.02,M('#e74c3c'));hm.position.y=0.15;hp.add(hm);hp.position.z=0.04;clock.add(f,hp);clock.userData.hp=hp}
 const okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada yang'),tSiapa=T('siapa yang'),tSls=T('banyak odol'),tManis=T('sensor rasa'),tRusak=T('merusak'),tHilang=T('manisnya hilang'),tTapi=T('tapi tunggu'),tKumur=T('kumur'),tJadi=WT(I('jadi bukan')),tMau=T('mau minum');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const hand=(p,side=1)=>new THREE.Vector3(p.position.x+side*0.3,1.62,p.position.z+0.3);
 const scenes=[
  // 0: sikat gigi lalu minum jus -> pahit
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();S.background=null;show(bath,dina,brush,glass,foam);stand(dina,0,-59.3,0);const drink=t>1.2;if(!drink){Bk.pose(dina,{aR:-2.5,aRz:0.4});brush.visible=true;glass.visible=false;brush.position.set(0.06+0.04*Math.sin(t*25),1.55,-59.05);brush.rotation.set(0,0,1.4);foam.run(t,0,new THREE.Vector3(0.05,1.55,-59.0),{sp:0.3,up:0.2,dur:0.6,spread:5,grav:0.6});Bk.expr(dina,'senang')}
    else{brush.visible=false;glass.visible=true;Bk.pose(dina,{aR:-2.4,aRz:0.3});glass.position.set(0.1,1.6,-59.0);glass.rotation.z=0.6;Bk.expr(dina,t>1.7?'sakit':'normal')}look([0.4,1.9,-57.4],[0,1.55,-59.3],1.7);B.shake(t>1.7&&t<2.1?0.8:0,t)}},
  {t0:tKata,d3:(t,lt)=>{show(B.room,kak,glass);stand(kak,0,-19.6,0.1);Bk.expr(kak,'bingung');Bk.pose(kak,{aR:-1.5});glass.rotation.z=0;glass.position.set(-0.32,1.2,-19.2);B.near(kak,0.4,1.6,1.8,1.9)},ov:t=>P('KATANYA: JERUKNYA BASI',520,32,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.room,ibu,tube);stand(ibu,-0.3,-19.6,0.2);Bk.expr(ibu,'senang');Bk.pose(ibu,{aR:-1.5});tube.position.set(0.7,1.4,-19.3);tube.rotation.set(0,-0.3,0.2+0.1*Math.sin(t*3));look([0.4,1.6,-16.8],[0.2,1.25,-19.5],2.1)},ov:t=>P('ADA YANG BILANG: ODOLNYA KEBANYAKAN',520,28,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.room,kak,ibu);stand(kak,-0.7,-19.6,0.7);stand(ibu,0.7,-19.6,-0.7);Bk.pose(kak,{});Bk.pose(ibu,{});Bk.expr(kak,'bingung');Bk.expr(ibu,'senang');Bk.idle(kak,t);Bk.idle(ibu,t,2);look([0,1.6,-16.8],[0,1.25,-19.6],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // lidah: busa SLS menekan sensor manis, merusak lapisan peredam pahit
  {t0:tSls,d3:(t,lt)=>{S.background=new THREE.Color('#2d1b2e');show(tongue);const kb=ez(cl((t-tSls-0.3)/0.8));bubRun(t,kb);const ks=ez(cl((t-tManis)/0.8));tongue.userData.sweet.forEach(s=>s.material.emissiveIntensity=lerp(0.8,0.02,ks));
    const kr=ez(cl((t-tRusak)/0.8));tongue.userData.shield.material.opacity=lerp(0.6,0,kr);tongue.userData.shield.scale.x=lerp(1,0.3,kr);tongue.userData.bitter.forEach(b=>b.material.emissiveIntensity=lerp(0.05,1.0,kr));look([0,3.4,-35.5],[0,1.1,-40],1.6)},
   ov:t=>{P('SLS = BAHAN PEMBUSA ODOL',520,32,C.DARK,'#fff',fin(t,tSls+.2));if(t>tManis-.2)P('SENSOR MANIS DITEKAN',610,30,C.RED,'#fff',fin(t,tManis-.2));if(t>tRusak-.2)P('PEREDAM PAHIT RUSAK',700,30,C.YEL,'#111',fin(t,tRusak-.2))}},
  // grafik manis turun, pahit naik
  {t0:tHilang,d3:(t,lt)=>{show(bars);const k=ez(cl((t-tHilang)/0.8));bS.scale.y=lerp(2,0.3,k);bS.position.y=bS.scale.y/2;bB.scale.y=lerp(0.3,2,k);bB.position.y=bB.scale.y/2;look([0,1.5,-45.5],[0,1.1,-50],2.0)},
   ov:t=>{txt('MANIS',W/2-120,1090,40,'#fd79a8',{a:fin(t,tHilang)});txt('ASAM & PAHIT',W/2+120,1090,40,'#3ddc84',{a:fin(t,tHilang)})}},
  // tapi tunggu: sementara, kumur
  {t0:tTapi,d3:(t,lt)=>{S.background=null;show(bath,dina,glass,clock);stand(dina,0,-59.3,0);Bk.pose(dina,{aR:-2.4,aRz:0.3});glass.position.set(0.1,1.6,-59.0);glass.rotation.z=0.5;glass.children[1].material.color.set('#dff9fb');Bk.expr(dina,'normal');dina.userData.headG.rotation.z=t>tKumur?0.15*Math.sin(t*14):0;
    clock.position.set(0.8,2.1,-61.5);clock.userData.hp.rotation.z=-(t-tTapi)*2.5;look([0.4,1.9,-57.2],[0.2,1.7,-59.6],1.9)},ov:t=>{P('EFEKNYA SEMENTARA',520,34,C.GRN,'#06210f',fin(t,tTapi+.2));if(t>tKumur-.2)P('KUMUR AIR PUTIH, TUNGGU SEBENTAR',610,28,C.DARK,'#fff',fin(t,tKumur-.2))}},
  // jadi: minum dulu baru sikat
  {t0:tJadi,d3:(t,lt)=>{show(bath,dina,glass,brush,okm);stand(dina,0,-59.3,0);glass.children[1].material.color.set('#ffa502');const first=t<tMau+0.9;Bk.pose(dina,{aR:-2.4,aRz:0.3});glass.visible=first;brush.visible=!first;glass.position.set(0.1,1.6,-59.0);glass.rotation.z=0.5;brush.position.set(0.06+0.04*Math.sin(t*25),1.55,-59.05);brush.rotation.set(0,0,1.4);Bk.expr(dina,'senang');
    okm.position.set(0.7,2.1,-59.0);okm.scale.setScalar(ez(cl((t-tJadi-0.4)/0.3))*0.45);look([0.4,1.9,-57.4],[0,1.55,-59.3],1.9)},ov:t=>{if(t>tMau-.1)P('MINUM DULU, BARU SIKAT GIGI',700,32,C.YEL,'#111',fin(t,tMau-.1))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['BUSA ODOL (SLS) TEKAN RASA MANIS','PAHIT & ASAM JADI NONJOL','EFEKNYA SEMENTARA'],hook:{lines:['HABIS SIKAT GIGI,','JUS JERUK PAHIT?'],t1:tKata},clips:[]};
}
