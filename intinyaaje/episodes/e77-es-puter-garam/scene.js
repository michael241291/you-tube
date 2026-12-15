// e77 — Es puter ditaburin garam? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const pak=add(Bk.person({shirt:'#ffffff',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#b9824a',hat:'cap'}));
 const anak=add(Bk.person({shirt:'#fd79a8',pants:'#0984e3',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));anak.scale.setScalar(0.8);
 const ibu=add(Bk.person({shirt:'#00b894',pants:'#6d4c41',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}));
 // gerobak + tong kayu + tabung logam
 const mkTub=()=>{const g=new THREE.Group();const tub=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.36,0.7,24,1,true),M('#a0522d',.8,{side:THREE.DoubleSide}));tub.position.y=0.35;const bot=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.04,24),M('#8d5524'));
  const can=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.75,24),M('#dfe6e9',.15,{metalness:.85}));can.position.y=0.42;const ice=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.34,0.62,24),M('#dff9fb',.3,{transparent:true,opacity:.55}));ice.position.y=0.32;
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.21,0.21,0.04,24),M('#b2bec3',.2,{metalness:.8}));lid.position.y=0.8;const hd=box(0.05,0.12,0.05,M('#2d3436'));hd.position.set(0.12,0.86,0);lid.add(hd);hd.position.y=0.06;
  g.add(tub,bot,ice,can,lid);g.userData={can,lid,ice};return g};
 const cart=add(new THREE.Group());{const b=box(1.4,0.6,0.8,M('#e17055',.6));b.position.y=0.75;cart.add(b);for(const x of [-0.5,0.5]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.06,8,20),M('#2d3436'));w.position.set(x,0.25,0.42);cart.add(w)}
  const roof=box(1.6,0.06,1.0,M('#fdcb6e',.7));roof.position.y=2.0;cart.add(roof);for(const x of [-0.7,0.7]){const p=box(0.05,0.95,0.05,M('#636e72'));p.position.set(x,1.5,0.4);cart.add(p)}}cart.position.set(0,0,0);
 const tub=mkTub();tub.position.set(0,1.05,0);cart.add(tub);
 const bigTub=add(mkTub());bigTub.scale.setScalar(2.6);bigTub.position.set(0,0,-40);bigTub.children[0].material=new THREE.MeshStandardMaterial({color:'#a0522d',roughness:.8,transparent:true,opacity:.3,side:THREE.DoubleSide});bigTub.userData.ice.material.opacity=0.8;
 const salt=B.burst(70,'#ffffff',0.025),heat=B.burst(60,'#ff7f50',0.05),coldP=B.burst(50,'#74b9ff',0.04);
 const cone=add(new THREE.Group());{const c=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.22,12),M('#e1b12c',.7));c.rotation.x=Math.PI;const s=new THREE.Mesh(new THREE.SphereGeometry(0.09,14,10),M('#ff9ff3',.5));s.position.y=0.14;cone.add(c,s)}
 const thermo=add(new THREE.Group());{const tb=box(0.16,1.8,0.16,M('#ffffff',.3));tb.position.y=0.9;const fill=box(0.1,1,0.17,M('#0984e3',.3,{emissive:'#0984e3',emissiveIntensity:.3}));thermo.add(tb,fill);thermo.userData.fill=fill}thermo.position.set(1.6,0,-40);
 const xm=B.mark(false);
 const blk=add(new THREE.Group());for(let i=0;i<5;i++){const c=box(0.22,0.18,0.2,M('#dff9fb',.2));c.position.set((i%3)*0.24-0.24,Math.floor(i/3)*0.18,0);c.rotation.y=i;blk.add(c)}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada yang'),tSiapa=T('siapa yang'),tGaram=T('garamnya bukan'),tMinus=T('minus dua'),tNyedot=T('dingin itu'),tBeku=T('cepat beku'),tTapi=T('tapi tunggu'),tBong=T('bongkahan'),tJadi=WT(I('jadi garam')),tMakanya=T('makanya');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const spin=(t,sp=6)=>{tub.userData.can.rotation.y=t*sp;tub.userData.lid.rotation.y=t*sp};
 const scenes=[
  // 0: tabur garam
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,cart,pak,salt);stand(pak,1.05,0.1,-0.7);Bk.pose(pak,{aR:-1.9+0.4*Math.sin(t*8),aL:-0.3});Bk.expr(pak,'senang');spin(t,2);salt.run(t,0.2,new THREE.Vector3(0.15,2.0,-0.2),{sp:0.5,up:-0.2,dur:1.0,spread:2,grav:1.2});look([1.2,2.2,2.8],[0.5,1.4,0],2.0)}},
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,anak,cone);stand(anak,0,0.4,0.1);Bk.expr(anak,'bingung');Bk.pose(anak,{aR:-1.6});cone.position.set(-0.17,1.12,0.75);B.near(anak,0.3,1.3,1.5,1.8,1.0)},ov:t=>P('KATANYA: BIAR ASIN GURIH',520,32,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,ibu);stand(ibu,0,0.4,-0.1);Bk.expr(ibu,'senang');Bk.pose(ibu,{aR:-1.5});B.near(ibu,0.4,1.6,1.8,1.9)},ov:t=>P('ADA YANG BILANG: BIAR AWET',520,30,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,anak,ibu);stand(anak,-0.6,0.4,0.7);stand(ibu,0.7,0.4,-0.7);Bk.pose(anak,{});Bk.pose(ibu,{});Bk.expr(anak,'bingung');Bk.expr(ibu,'senang');Bk.idle(anak,t);Bk.idle(ibu,t,2);look([0,1.5,3.2],[0,1.15,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // penampang tong: garam di es luar tabung, termometer turun
  {t0:tGaram,d3:(t,lt)=>{S.background=new THREE.Color('#1e2a38');show(bigTub,thermo,salt);bigTub.userData.can.rotation.y=t;salt.run(t,tGaram,new THREE.Vector3(0.7,2.4,-39.6),{sp:0.6,up:-0.3,dur:1.2,spread:2,grav:1});const k=ez(cl((t-tMinus+0.3)/1.0));thermo.userData.fill.scale.y=lerp(0.9,0.15,k);thermo.userData.fill.position.y=thermo.userData.fill.scale.y/2+0.05;
    look([0.4,2.4,-34.5],[0.4,1.1,-40],1.9)},ov:t=>{P('GARAM UNTUK ES DI LUAR TABUNG',520,30,C.DARK,'#fff',fin(t,tGaram+.2));if(t>tMinus-.2)P('± −20 °C',610,46,C.BLU,'#06121f',fin(t,tMinus-.2))}},
  // panas adonan tersedot ke es
  {t0:tNyedot,d3:(t,lt)=>{show(bigTub,heat,coldP);bigTub.userData.can.rotation.y=t;bigTub.userData.can.material.color.set(t>tBeku?'#ffd1e8':'#dfe6e9');heat.run(t,tNyedot,new THREE.Vector3(0,1.1,-39.3),{sp:1.2,up:0,dur:0.9,spread:6,grav:0});coldP.run(t,tNyedot,new THREE.Vector3(0.9,1.4,-39.3),{sp:0.6,up:-0.2,dur:1.2,spread:2,dir:-1.6});look([0,2.0,-35],[0,1.1,-40],1.9)},
   ov:t=>{P('PANAS ADONAN DISEDOT ES',520,32,C.RED,'#fff',fin(t,tNyedot+.2));if(t>tBeku-.2)P('CEPAT BEKU',610,40,C.GRN,'#06210f',fin(t,tBeku-.2))}},
  // tapi tunggu: harus diputar
  {t0:tTapi,d3:(t,lt)=>{S.background=null;B.day();show(B.street,B.skySun,B.cloudsG,cart,pak,blk,xm);stand(pak,1.05,0.1,-0.7);Bk.pose(pak,{aR:-1.7,aRz:0.3*Math.sin(t*10)});Bk.expr(pak,'normal');spin(t,10);blk.position.set(1.2,1.4,0.2);blk.visible=t>tBong-0.3;xm.position.set(1.2,1.55,0.5);xm.scale.setScalar(blk.visible?0.45:0);look([1.4,2.3,3.0],[0.7,1.4,0],2.0)},
   ov:t=>{P('TABUNG HARUS TERUS DIPUTAR',520,30,C.YEL,'#111',fin(t,tTapi+.2));if(t>tBong-.2)P('BIAR NGGAK JADI BONGKAHAN',610,30,C.DARK,'#fff',fin(t,tBong-.2))}},
  // jadi: es puter jadi, anak senang
  {t0:tJadi,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,cart,pak,anak,cone);stand(pak,1.05,0.1,-0.7);stand(anak,-1.2,0.6,0.6);Bk.pose(pak,{aR:-1.7,aRz:0.3*Math.sin(t*10)});spin(t,10);Bk.pose(anak,{aR:-1.6});Bk.expr(anak,'senang');Bk.expr(pak,'senang');cone.position.set(-1.05,1.12,0.95);look([1.2,2.1,3.0],[0.6,1.3,0],1.9)},
   ov:t=>{if(t>tMakanya-.1)P('ES PUTER = ES DIPUTAR',700,38,C.YEL,'#111',fin(t,tMakanya-.1))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['GARAM UNTUK ES DI LUAR TABUNG','ES + GARAM BISA ± −20 °C','TABUNG DIPUTAR BIAR NGGAK MENGERAS'],hook:{lines:['ES PUTER KOK','DITABURIN GARAM?'],t1:tKata},clips:[]};
}
