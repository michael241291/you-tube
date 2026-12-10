// e71 — Kena knalpot, oles odol? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const andi=add(Bk.person({shirt:'#2980b9',pants:'#6d4c41',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69',shoes:'#111'}));
 const ibu=add(Bk.person({shirt:'#e84393',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}));
 const parkir=add(Bk.person({shirt:'#f39c12',pants:'#2c3e50',hair:'#333',hairStyle:'short',skin:'#a0673e',hat:'cap'}));
 const mtr=add(B.moto('#e74c3c'));
 // odol, mentega, es batu, kain
 const odol=add(new THREE.Group());{const tb=box(0.1,0.34,0.06,M('#ffffff',.4));const cap=box(0.06,0.06,0.06,M('#0984e3',.4));cap.position.y=0.2;const st=box(0.101,0.12,0.061,M('#d63031',.5));st.position.y=0.02;odol.add(tb,cap,st)}
 const butter=add(box(0.26,0.12,0.14,M('#fdcb6e',.6)));
 const ice=add(new THREE.Group());for(let i=0;i<5;i++){const c=box(0.16,0.16,0.16,new THREE.MeshPhysicalMaterial({color:'#dff9fb',roughness:.05,transparent:true,opacity:.75}));c.position.set((i%3)*0.18-0.18,0.08+Math.floor(i/3)*0.16,(i%2)*0.1);c.rotation.y=i;ice.add(c)}
 const cloth=add(box(0.34,0.02,0.34,M('#f5f6fa',.9)));
 const xs=[B.mark(false),B.mark(false),B.mark(false)];const ok=B.mark(true);
 const smoke=B.burst(60,'#dfe6e9',0.05),steam=B.burst(40,'#ffffff',0.03),water=B.stream(70,'#74b9ff',0.025);
 // luka merah di betis kanan
 const burn=new THREE.Mesh(new THREE.BoxGeometry(0.27,0.16,0.02),M('#ff4d4d',.5,{emissive:'#ff2d2d',emissiveIntensity:.6}));andi.userData.lR.add(burn);burn.position.set(0,-0.32,0.15);
 const paste=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.12,0.02),M('#ffffff',.6));andi.userData.lR.add(paste);paste.position.set(0,-0.32,0.165);
 // keran
 const keran=add(new THREE.Group());{const p=box(0.08,0.08,0.5,M('#bdc3c7',.2,{metalness:.7}));p.position.set(0,1.1,-0.25);const m=box(0.08,0.16,0.08,M('#bdc3c7',.2,{metalness:.7}));m.position.set(0,1.02,0);const wl=box(1.4,2.2,0.1,M('#81ecec',.6));wl.position.set(0,1.1,-0.55);const ba=box(1.0,0.3,0.6,M('#dfe6e9',.4));ba.position.set(0,0.15,0.1);keran.add(p,m,wl,ba)}keran.position.set(0,0,-20);
 // penampang kulit
 const skin=add(new THREE.Group());{const L=[['#fab1a0',0.12],['#ff7675',0.35],['#ffeaa7',0.4]];let y=0;L.forEach(([c,h])=>{const b=box(3,h,1.4,M(c,.7));b.position.y=y-h/2;y-=h;skin.add(b)})}skin.position.set(0,1.4,-40);
 const odolLayer=box(3,0.12,1.4,M('#ffffff',.5));odolLayer.position.y=0.06;skin.add(odolLayer);
 const NH=70,heat=new THREE.InstancedMesh(new THREE.SphereGeometry(0.09,8,6),new THREE.MeshBasicMaterial({color:'#ff6b35'}),NH);skin.add(heat);
 const heatRun=(t,depth,trap)=>{for(let i=0;i<NH;i++){const u=(t*0.7+rnd(i))%1;const x=(rnd(i*3)-.5)*2.6,z=0.72+rnd(i*5)*0.05;let y=-0.05-rnd(i*7)*depth;if(!trap)y+=u*0.6;else y+=-Math.abs(Math.sin(t*3+i))*0.15;o.position.set(x,y,z);o.scale.setScalar(trap?1:1-u);o.updateMatrix();heat.setMatrixAt(i,o.matrix)}heat.instanceMatrix.needsUpdate=true};
 const legP=add(new THREE.Group());{const lg=box(0.34,0.3,1.3,M('#e0ac69',.6));const pn=box(0.38,0.34,0.5,M('#6d4c41',.8));pn.position.z=-0.85;const br=box(0.24,0.02,0.36,M('#ff4d4d',.5,{emissive:'#ff2d2d',emissiveIntensity:.5}));br.position.set(0,0.16,0.15);legP.add(lg,pn,br);legP.userData.br=br}legP.position.set(0,0.48,-19.95);legP.rotation.y=Math.PI/2;
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tTuk=T('kata tukang'),tSiapa=T('siapa yang'),tSalah=T('salah'),tOdol=T('odol dan'),tDalam=T('makin dalam'),tBenar=T('yang benar'),tTapi=T('tapi tunggu'),tBelum=T('belum selesai'),tTutup=T('tutup pakai'),tJadi=WT(I('jadi bukan')),tIngat=T('ingat itu');
 const legPos=()=>new THREE.Vector3(andi.position.x-0.14,0.38,andi.position.z+0.15);
 const sit=(p)=>{Bk.pose(p,{lL:-1.5,lR:-1.5,aL:-0.4,aR:-0.4});p.position.y=-0.25};
 const scenes=[
  // 0: turun motor, betis nempel knalpot -> asap + kaget
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,andi,mtr,smoke);paste.visible=false;mtr.position.set(0,0,0.6);mtr.rotation.y=Math.PI/2;andi.position.set(-0.05,0,0.25);andi.rotation.y=Math.PI/2;
    const hit=0.35;burn.visible=t>hit;Bk.expr(andi,t<hit?'normal':'kaget');Bk.pose(andi,{lR:t>hit?-0.7:0,aL:-0.6,aR:t>hit?-2.6:-0.3});smoke.run(t,hit,new THREE.Vector3(-0.3,0.4,0.2),{sp:0.8,up:0.9,dur:1.4});
    look([0.9,0.9,1.9],[-0.2,0.6,0.3],2.3);B.shake(t>hit&&t<hit+0.4?1.2:0,t)}},
  // dioles odol
  {t0:T('langsung')-0.1,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,andi,odol);andi.position.set(0,0,0.5);andi.rotation.y=0.3;sit(andi);Bk.expr(andi,'sakit');burn.visible=true;paste.visible=t>T('odol')+0.1;
    odol.scale.setScalar(1);odol.position.set(0.05,0.62,0.85);odol.rotation.set(1.2,0,0.3);odol.position.x+=0.04*Math.sin(t*12);look([0.9,0.9,2.2],[0,0.5,0.6],2.4)}},
  // katanya biar adem — ibu warung
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,ibu);ibu.position.set(3.4,0,-2.6);ibu.rotation.y=0.2;Bk.expr(ibu,'senang');Bk.pose(ibu,{aR:-1.6,aRz:0.2});B.near(ibu,0.4,1.6,1.8,1.8)},ov:t=>P('KATANYA: ODOL BIAR ADEM',520,32,C.BLU,'#06121f',fin(t,tKata))},
  // tukang parkir: mentega
  {t0:tTuk,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,parkir,butter,mtr);mtr.position.set(-1.6,0,-1);mtr.rotation.y=0.4;parkir.position.set(-0.4,0,0.3);parkir.rotation.y=-0.2;Bk.expr(parkir,'senang');Bk.pose(parkir,{aR:-1.5,aL:0.1});
    butter.scale.setScalar(1);butter.position.set(-0.85,1.3,0.75);butter.rotation.y=t;B.near(parkir,0.4,1.6,1.8,1.9)},ov:t=>P('TUKANG PARKIR: PAKAI MENTEGA',520,30,C.YEL,'#111',fin(t,tTuk))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,ibu,parkir);ibu.position.set(-0.7,0,0.4);ibu.rotation.y=0.7;parkir.position.set(0.7,0,0.4);parkir.rotation.y=-0.7;Bk.expr(ibu,'marah');Bk.expr(parkir,'bingung');Bk.idle(ibu,t);Bk.idle(parkir,t,2);Bk.pose(ibu,{aR:-1.4});look([0,1.6,3.2],[0,1.25,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // dua-duanya salah
  {t0:tSalah-0.45,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,odol,butter,xs[0],xs[1]);odol.scale.setScalar(2.4);butter.scale.setScalar(2);odol.position.set(-0.5,1.4,0);odol.rotation.set(0,t,0.2);butter.position.set(0.5,1.4,0);butter.rotation.set(0.3,t,0);
    xs[0].position.set(-0.5,1.4,0.45);xs[1].position.set(0.5,1.4,0.45);const k=ez(cl((t-tSalah+0.1)/0.25));xs.forEach(x=>x.scale.setScalar(k*0.8));look([0,1.5,2.2],[0,1.4,0],2.4)},ov:t=>P('DUA-DUANYA SALAH',520,40,C.RED,'#fff',fin(t,tSalah-.1))},
  // penampang kulit: panas terkunci
  {t0:tOdol,d3:(t,lt)=>{show(skin);S.background=new THREE.Color('#2d1b1b');odolLayer.visible=true;const d=lerp(0.2,0.7,ez(cl((t-tDalam+0.4)/0.8)));heatRun(t,d,true);skin.children[1].material.emissive.set('#ff2d2d');skin.children[1].material.emissiveIntensity=lerp(0,0.5,ez(cl((t-tDalam+0.4)/0.8)));look([0,1.6,-37.6],[0,0.9,-40],2.0)},
   ov:t=>{P('PANAS TERKUNCI DI KULIT',520,32,C.RED,'#fff',fin(t,tOdol+.3));if(t>tDalam-.3)P('LUKA MAKIN DALAM',610,34,C.DARK,'#fff',fin(t,tDalam-.3))}},
  // yang benar: air mengalir 20 menit (close-up betis di bawah keran)
  {t0:tBenar,d3:(t,lt)=>{show(B.room,keran,legP,water,steam);skin.children[1].material.emissiveIntensity=0;legP.userData.br.material.emissiveIntensity=lerp(0.5,0.05,ez(cl((t-tBenar)/3)));
    water.run(t,new THREE.Vector3(0,0.95,-19.98),0.35,0.06);steam.run(t,tBenar,new THREE.Vector3(0,0.66,-19.95),{sp:0.4,up:1.2,dur:1.2,spread:3});look([0.9,1.3,-18.6],[0,0.7,-19.95],1.45)},
   ov:t=>{P('SIRAM AIR MENGALIR',520,34,C.GRN,'#06210f',fin(t,tBenar+.2));if(t>T('dua puluh')-.2)P('± 20 MENIT',610,46,C.YEL,'#111',fin(t,T('dua puluh')-.2))}},
  // tapi tunggu: jangan es batu
  {t0:tTapi,d3:(t,lt)=>{show(B.room,andi,ice,xs[2]);andi.position.set(0,0,-19.4);andi.rotation.y=0.1;Bk.expr(andi,'takut');Bk.pose(andi,{aL:-0.8,aR:-0.8,aLz:-0.4,aRz:-0.4});andi.position.x=0.012*Math.sin(t*70);
    ice.position.set(0.9,0.9,-18.9);ice.rotation.y=t*0.5;xs[2].position.set(0.9,1.05,-18.6);xs[2].scale.setScalar(ez(cl((t-T('es batu')-0.2)/0.25))*0.7);look([0.6,1.6,-17.2],[0.4,1.2,-19.2],1.9)},ov:t=>P('TAPI TUNGGU DULU: JANGAN ES BATU',520,30,C.YEL,'#111',fin(t,tTapi))},
  // belum selesai: lepuh jangan dipecah, tutup kain
  {t0:tBelum,d3:(t,lt)=>{show(B.room,andi,cloth,ok);andi.position.set(0,0,-19.5);andi.rotation.y=0.3;sit(andi);Bk.expr(andi,'normal');burn.visible=true;paste.visible=false;
    const lp=legPos();const k=ez(cl((t-tTutup)/0.5));cloth.position.set(lp.x+0.05,lerp(1.4,0.62,k),lp.z+0.45);cloth.rotation.x=lerp(0,1.2,k);ok.position.set(lp.x+0.6,1.3,lp.z+0.4);ok.scale.setScalar(k*0.6);look([0.9,1.0,-17.7],[0,0.7,-19],2.2)},
   ov:t=>{P('LEPUH JANGAN DIPECAH',520,32,C.RED,'#fff',fin(t,tBelum+.2));if(t>tTutup-.2)P('TUTUP KAIN BERSIH',610,32,C.GRN,'#06210f',fin(t,tTutup-.2))}},
  // jadi: air mengalir + loop ke knalpot
  {t0:tJadi,d3:(t,lt)=>{if(t<tIngat){show(B.room,keran,legP,water);water.run(t,new THREE.Vector3(0,0.95,-19.98),0.35,0.06);look([0.9,1.3,-18.6],[0,0.7,-19.95],1.5)}
    else{B.day();show(B.street,B.skySun,B.cloudsG,andi,mtr);mtr.position.set(0,0,0.6);mtr.rotation.y=Math.PI/2;andi.position.set(-0.05,0,0.05);andi.rotation.y=Math.PI/2;Bk.idle(andi,t);Bk.expr(andi,'kaget');burn.visible=false;look([0.9,0.9,1.9],[-0.2,0.6,0.3],2.3)}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['ODOL & MENTEGA MENGUNCI PANAS','SIRAM AIR MENGALIR ±20 MENIT','JANGAN ES, LEPUH JANGAN DIPECAH'],hook:{lines:['KENA KNALPOT,','OLES ODOL?'],t1:tKata},clips:[]};
}
