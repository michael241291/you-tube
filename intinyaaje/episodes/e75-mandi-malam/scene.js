// e75 — Mandi malam bikin paru-paru basah? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const bayu=add(Bk.person({shirt:'#636e72',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#c68642',shoes:'#111'}));
 const ibu=add(Bk.person({shirt:'#fd79a8',pants:'#6d4c41',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));
 const dok=add(Bk.person({shirt:'#ffffff',pants:'#2d3436',hair:'#b2bec3',hairStyle:'short',skin:'#d9a066'}));
 {const st=box(0.08,0.4,0.02,M('#0984e3'));st.position.set(0.12,1.05,0.16);dok.add(st)}
 // kamar mandi (z=-60)
 const bath=add(new THREE.Group());{const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,6),M('#dfe6e9',.4));fl.rotation.x=-Math.PI/2;bath.add(fl);const wl=new THREE.Mesh(new THREE.PlaneGeometry(6,4),M('#81ecec',.4));wl.position.set(0,2,-1.6);bath.add(wl);
  for(let i=0;i<12;i++){const ln=box(6,0.02,0.01,M('#ffffff'));ln.position.set(0,0.33*i,-1.59);bath.add(ln)}
  const bak=box(1.2,0.8,0.8,M('#0984e3',.4));bak.position.set(-1.3,0.4,-1.1);const air=box(1.1,0.02,0.7,M('#74b9ff',.1));air.position.set(-1.3,0.79,-1.1);bath.add(bak,air);
  const gy=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.1,0.14,16),M('#fdcb6e',.5));gy.position.set(-0.9,0.88,-1.0);bath.add(gy);
  const sh=box(0.3,0.06,0.3,M('#b2bec3',.2,{metalness:.7}));sh.position.set(0.8,2.5,-1.2);const pp=box(0.05,0.6,0.05,M('#b2bec3',.2,{metalness:.7}));pp.position.set(0.8,2.8,-1.5);bath.add(sh,pp)}bath.position.set(0,0,-60);
 const shower=B.stream(80,'#a6e3ff',0.022),steam=B.burst(50,'#ffffff',0.06);
 // ranjang
 const bed=add(new THREE.Group());{const f=box(1.4,0.4,2.2,M('#6d4c41',.7));f.position.y=0.2;const m=box(1.3,0.18,2.1,M('#ffffff',.6));m.position.y=0.49;const pl=box(0.8,0.14,0.4,M('#dfe6e9',.6));pl.position.set(0,0.65,-0.8);bed.add(f,m,pl)}bed.position.set(-1.2,0,-21.6);
 const acIn=add(new THREE.Group());{const b=box(1.4,0.42,0.3,M('#ffffff',.3));acIn.add(b)}acIn.position.set(0.8,2.6,-23.0);
 const cold=B.burst(50,'#a6e3ff',0.035),hairDrip=B.stream(14,'#74b9ff',0.02),zz=B.burst(8,'#ffffff',0.05);
 const towel=add(box(0.62,0.12,0.5,M('#ff7675',.9)));
 // paru-paru + kuman
 const lung=add(new THREE.Group());{const mL=M('#ff9ff3',.6);const l1=box(0.9,1.6,0.7,mL),l2=box(0.9,1.6,0.7,mL);l1.position.set(-0.6,1.5,0);l2.position.set(0.6,1.5,0);const tr=box(0.2,0.8,0.2,M('#fab1a0'));tr.position.set(0,2.6,0);const b1=box(0.5,0.12,0.12,M('#fab1a0'));b1.position.set(-0.25,2.2,0);b1.rotation.z=0.5;const b2=b1.clone();b2.position.x=0.25;b2.rotation.z=-0.5;lung.add(l1,l2,tr,b1,b2)}lung.position.set(0,0,-80);
 const germ=()=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.IcosahedronGeometry(0.16,1),M('#00b894',.5,{emissive:'#006c52',emissiveIntensity:.3}));g.add(c);for(let i=0;i<8;i++){const s=box(0.04,0.14,0.04,M('#55efc4'));const a=i*0.785;s.position.set(Math.cos(a)*0.18,Math.sin(a)*0.18,0);s.rotation.z=a-Math.PI/2;g.add(s)}
  for(const x of [-0.06,0.06]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),M('#fff'));e.position.set(x,0.03,0.15);g.add(e)}add(g);return g};
 const germs=[];for(let i=0;i<8;i++)germs.push(germ());
 // penampang kulit + tetes air memantul
 const skinS=add(new THREE.Group());{[['#e0ac69',0.15],['#fab1a0',0.5],['#ffeaa7',0.4]].reduce((y,[c,h])=>{const b=box(3,h,1.2,M(c,.7));b.position.y=y-h/2;skinS.add(b);return y-h},0)}skinS.position.set(0,1.2,-100);
 const ND=30,drops=new THREE.InstancedMesh(new THREE.SphereGeometry(0.06,8,6),M('#74b9ff',.1),ND);skinS.add(drops);
 const dropRun=t=>{for(let i=0;i<ND;i++){const u=(t*0.8+rnd(i))%1;const x=(rnd(i*3)-.5)*2.6,z=0.4+rnd(i*5)*0.2;let y;if(u<0.6)y=1.6-u/0.6*1.6;else{const v=(u-0.6)/0.4;y=Math.sin(v*Math.PI)*0.35}o.position.set(x+(u>0.6?(rnd(i*7)-.5)*(u-0.6)*2:0),y+0.06,z);o.scale.setScalar(1);o.updateMatrix();drops.setMatrixAt(i,o.matrix)}drops.instanceMatrix.needsUpdate=true};
 const shield=add(box(3.1,0.03,1.3,new THREE.MeshBasicMaterial({color:'#55efc4',transparent:true,opacity:.35})));shield.position.set(0,1.22,-100);
 const xm=B.mark(false),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const nightTint=(a=0.22)=>{X.save();X.globalAlpha=a;X.fillStyle='#0b1640';X.fillRect(0,0,W,H);X.restore()};
 const tTakut=T('tapi takut'),tKata=T('katanya'),tDok=T('kata dokter'),tSiapa=T('siapa yang'),tParu=T('paruparu basah itu'),tInf=T('infeksi'),tAir=T('air mandi'),tKulit=T('lewat kulit'),tTapi=T('tapi tunggu'),tBelum=T('belum selesai'),tTidur=T('tidur lebih'),tJadi=WT(I('jadi bukan')),tKering=T('keringkan'),tBaru=T('baru tidur'),tGerah=T('gerahnya');
 const lie=(p,z)=>{p.rotation.set(-Math.PI/2,0,0);Bk.pose(p,{});p.rotation.x=-Math.PI/2;p.position.set(-1.2,0.68,z)};
 const up=p=>p.rotation.set(0,p.rotation.y,0);
 const scenes=[
  // 0: pulang kerja malam, gerah
  {t0:0,noFlash:true,d3:(t,lt)=>{B.night();show(B.street,B.skyNight,bayu);up(bayu);bayu.position.set(-1+t*0.5,0,0.5);bayu.rotation.y=0.9;Bk.walk(bayu,t,0.8,6);Bk.expr(bayu,'sakit');look([bayu.position.x+1.4,1.5,2.6],[bayu.position.x,1.2,0.5],1.9)},ov:t=>{nightTint();if(t>0.9)P('JAM 23.00',900,40,C.DARK,'#fff',fin(t,0.9))}},
  // takut mandi
  {t0:tTakut-0.1,d3:(t,lt)=>{B.day();S.background=null;show(bath,bayu);up(bayu);bayu.position.set(0.3,0,-59.3);bayu.rotation.y=-0.3;Bk.pose(bayu,{aL:-0.6,aR:-0.6,aLz:-0.4,aRz:-0.4});Bk.expr(bayu,'takut');bayu.position.x+=0.01*Math.sin(t*50);look([0.6,1.6,-56.8],[0,1.2,-59.6],1.4)}},
  // katanya
  {t0:tKata,d3:(t,lt)=>{B.day();show(B.room,ibu);up(ibu);ibu.position.set(0,0,-19.8);ibu.rotation.y=0.1;Bk.expr(ibu,'marah');Bk.pose(ibu,{aR:-1.6,aRz:0.2});B.near(ibu,0.4,1.6,1.8,1.9)},ov:t=>P('KATANYA: MANDI MALAM = PARU-PARU BASAH',520,26,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tDok,d3:(t,lt)=>{show(B.room,dok);up(dok);dok.position.set(0,0,-19.8);dok.rotation.y=-0.1;Bk.expr(dok,'senang');Bk.pose(dok,{aR:-1.4});B.near(dok,0.4,1.6,1.8,1.9)},ov:t=>P('DOKTER: SALAH KAPRAH',520,32,C.YEL,'#111',fin(t,tDok))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.room,ibu,dok);ibu.position.set(-0.7,0,-19.8);ibu.rotation.y=0.7;dok.position.set(0.7,0,-19.8);dok.rotation.y=-0.7;Bk.expr(ibu,'marah');Bk.expr(dok,'bingung');Bk.idle(ibu,t);Bk.idle(dok,t,2);look([0,1.6,-17],[0,1.25,-19.8],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // paru-paru basah = infeksi
  {t0:tParu,d3:(t,lt)=>{S.background=new THREE.Color('#1e2a38');show(lung,...germs);const k=ez(cl((t-tInf+0.3)/1.0));germs.forEach((g,i)=>{const a=i*0.785+t*0.5;const r=lerp(2.4,1.0,k);g.position.set(Math.cos(a)*r,1.6+Math.sin(a)*r*0.9,-80+0.5);g.rotation.z=t*2+i;g.scale.setScalar(1.6)});lung.children[0].material.color.set(k>0.5?'#e17055':'#ff9ff3');look([0,1.8,-75],[0,1.6,-80],2.3)},
   ov:t=>{P('PARU-PARU BASAH = PENYAKIT',520,32,C.DARK,'#fff',fin(t,tParu+.2));if(t>tInf-.2)P('INFEKSI: TBC, RADANG PARU',610,32,C.RED,'#fff',fin(t,tInf-.2))}},
  // air mandi tidak tembus kulit
  {t0:tAir,d3:(t,lt)=>{show(skinS,drops,shield,xm);dropRun(t);shield.material.opacity=0.25+0.15*Math.sin(t*6);xm.position.set(0,0.3,-99.2);xm.scale.setScalar(ez(cl((t-tKulit)/0.3))*0.5);look([0,1.6,-96],[0,0.6,-100],1.9)},ov:t=>P('AIR NGGAK TEMBUS KULIT',520,34,C.GRN,'#06210f',fin(t,tAir+.3))},
  // tapi tunggu: rambut basah + AC
  {t0:tTapi,d3:(t,lt)=>{B.night();S.background=null;show(B.room,bed,bayu,acIn,cold,hairDrip);lie(bayu,-20.7);Bk.expr(bayu,'takut');bayu.position.x+=0.008*Math.sin(t*60);cold.run(t,tTapi,new THREE.Vector3(0.8,2.4,-22.8),{sp:1.3,up:-0.4,dur:2,spread:1.6});hairDrip.run(t,new THREE.Vector3(-1.2,0.75,-22.5),0.2,0.2);look([0.6,2.6,-19.6],[-1.2,0.8,-21.6],1.35)},
   ov:t=>{nightTint(.18);P('RAMBUT BASAH + KAMAR AC',520,32,C.BLU,'#06121f',fin(t,T('rambut basah')-.2));if(t>T('kedinginan')-.2)P('BADAN KEDINGINAN',610,34,C.DARK,'#fff',fin(t,T('kedinginan')-.2))}},
  // belum selesai: mandi air hangat -> cepat tidur
  {t0:tBelum,d3:(t,lt)=>{if(t<tTidur){B.day();S.background=null;show(bath,bayu,shower,steam);up(bayu);bayu.position.set(0.8,0,-61.0);bayu.rotation.y=0;Bk.pose(bayu,{aL:-0.3,aR:-0.3});Bk.expr(bayu,'senang');shower.run(t,new THREE.Vector3(0.8,2.45,-61.2),1.0,0.25);steam.run(t,tBelum,new THREE.Vector3(0.8,1.6,-61),{sp:0.5,up:1.2,dur:1.5,spread:6});look([0.8,1.9,-57.8],[0.8,1.4,-61],1.25)}
    else{B.night();S.background=null;show(B.room,bed,bayu,zz);lie(bayu,-20.7);Bk.expr(bayu,'tidur');zz.run(t,tTidur,new THREE.Vector3(-1.2,1.0,-22.4),{sp:0.4,up:1.5,dur:1.5,spread:1});look([0.6,2.6,-19.6],[-1.2,0.8,-21.6],1.35)}},
   ov:t=>{if(t>=tTidur)nightTint(.18);P('MANDI AIR HANGAT',520,34,C.YEL,'#111',fin(t,T('air hangat')-.2));if(t>tTidur-.2)P('TIDUR LEBIH CEPAT',610,34,C.GRN,'#06210f',fin(t,tTidur-.2))}},
  // jadi: keringkan badan & rambut, baru tidur
  {t0:tJadi,d3:(t,lt)=>{if(t<tBaru){B.day();S.background=null;show(B.room,bayu,towel,okm);up(bayu);bayu.position.set(0,0,-19.8);bayu.rotation.y=0.1;const r=t>tKering;Bk.pose(bayu,{aL:r?-2.8:-0.2,aR:r?-2.8:-0.2,aLz:r?-0.4:0,aRz:r?-0.4:0});Bk.expr(bayu,'senang');towel.visible=r;towel.position.set(0.04*Math.sin(t*14),2.0,-19.75);
     okm.position.set(0.7,2.0,-19.4);okm.scale.setScalar(r?0.45:0);B.near(bayu,0.4,1.6,1.8,1.9)}
    else{B.night();S.background=null;show(B.room,bed,bayu,zz);lie(bayu,-20.7);Bk.expr(bayu,'tidur');zz.run(t,tBaru,new THREE.Vector3(-1.2,1.0,-22.4),{sp:0.4,up:1.5,dur:1.5,spread:1});look([0.6,2.6,-19.6],[-1.2,0.8,-21.6],1.35)}},
   ov:t=>{if(t>=tBaru)nightTint(.18)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['PARU-PARU BASAH KARENA INFEKSI','BUKAN KARENA MANDI MALAM','KERINGKAN BADAN & RAMBUT, BARU TIDUR'],hook:{lines:['MANDI MALAM,','PARU-PARU BASAH?'],t1:tKata},clips:[]};
}
