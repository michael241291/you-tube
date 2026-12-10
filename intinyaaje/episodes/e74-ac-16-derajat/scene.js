// e74 — AC 16 derajat biar cepat dingin? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const rina=add(Bk.person({shirt:'#e84393',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));
 const kak=add(Bk.person({shirt:'#00b894',pants:'#2c3e50',hair:'#2c1b10',hairStyle:'spiky',skin:'#c68642'}));
 const tek=add(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#111',hairStyle:'short',skin:'#a0673e',hat:'cap'}));
 const screen=(w=1,h=0.5)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));let last='';
  m.set=(s,fg='#00ff9c',bg='#0b1a12')=>{if(s+fg===last)return;last=s+fg;g.fillStyle=bg;g.fillRect(0,0,256,128);g.fillStyle=fg;g.font='900 84px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,70);t.needsUpdate=true};m.set('16°');return m};
 // remote
 const remote=add(new THREE.Group());{const b=box(0.5,1.1,0.12,M('#f5f6fa',.4));remote.add(b);const sc=screen(0.4,0.2);sc.position.set(0,0.32,0.065);remote.add(sc);remote.userData.sc=sc;
  [[-0.12,0],[0.12,0],[-0.12,-0.18],[0.12,-0.18],[0,-0.36]].forEach(([x,y],i)=>{const k=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.04,12),M(i==4?'#e74c3c':'#74b9ff',.4));k.rotation.x=Math.PI/2;k.position.set(x,y,0.07);remote.add(k)})}
 // AC dalam
 const acIn=add(new THREE.Group());{const b=box(1.4,0.42,0.3,M('#ffffff',.3));const v=box(1.2,0.04,0.05,M('#b2bec3'));v.position.set(0,-0.17,0.16);const led=box(0.06,0.06,0.02,M('#00ff9c',.2,{emissive:'#00ff9c',emissiveIntensity:1}));led.position.set(0.55,0.1,0.16);acIn.add(b,v,led)}acIn.position.set(0.8,2.6,-23.0);
 const cold=B.burst(60,'#a6e3ff',0.035);
 // ranjang + selimut
 const bed=add(new THREE.Group());{const f=box(1.4,0.4,2.2,M('#a0522d',.7));f.position.y=0.2;const m=box(1.3,0.18,2.1,M('#ffffff',.6));m.position.y=0.49;const pl=box(0.8,0.14,0.4,M('#dfe6e9',.6));pl.position.set(0,0.65,-0.8);bed.add(f,m,pl)}bed.position.set(-1.2,0,-21.6);
 const blanket=add(box(1.36,0.3,1.5,M('#6c5ce7',.8)));
 // kompresor x2
 const mkOut=lab=>{const g=new THREE.Group();const b=box(1.2,0.9,0.5,M('#dfe6e9',.4));b.position.y=0.45;const gr=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.33,0.04,24),M('#2d3436',.6));gr.rotation.x=Math.PI/2;gr.position.set(-0.15,0.45,0.26);
  const fan=new THREE.Group();for(let i=0;i<3;i++){const bl=box(0.08,0.28,0.02,M('#b2bec3',.4));bl.position.y=0.13;const p=new THREE.Group();p.add(bl);p.rotation.z=i*2.09;fan.add(p)}fan.position.set(-0.15,0.45,0.29);const sc=screen(0.4,0.2);sc.position.set(0.0,1.15,0);sc.set(lab,'#fff','#2d3436');g.add(b,gr,fan,sc);g.userData.fan=fan;return g};
 const out16=add(mkOut('16°')),out24=add(mkOut('24°'));
 // meteran listrik
 const meter=add(new THREE.Group());{const b=box(0.8,1.1,0.3,M('#ecf0f1',.4));const wdw=box(0.6,0.3,0.02,M('#2d3436',.2));wdw.position.set(0,0.25,0.16);const sc=screen(0.56,0.26);sc.position.set(0,0.25,0.175);meter.add(b,wdw,sc);meter.userData.sc=sc;
  const disk=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.02,24),M('#bdc3c7',.2,{metalness:.8}));disk.rotation.x=Math.PI/2;disk.position.set(0,-0.2,0.16);const mk=box(0.04,0.12,0.03,M('#e74c3c'));mk.position.y=0.12;disk.add(mk);meter.add(disk);meter.userData.disk=disk}meter.position.set(0,1.5,-40);
 // termometer target
 const thermo=add(new THREE.Group());{const tb=box(0.2,2.6,0.2,M('#ffffff',.3));tb.position.y=1.3;const fill=box(0.14,1,0.21,M('#e74c3c',.4,{emissive:'#e74c3c',emissiveIntensity:.3}));thermo.add(tb,fill);thermo.userData.fill=fill;const flag=box(0.5,0.08,0.22,M('#00b894',.4,{emissive:'#00b894',emissiveIntensity:.4}));thermo.add(flag);thermo.userData.flag=flag}thermo.position.set(0,0,-50);
 const snow=B.burst(40,'#ffffff',0.04),sweat=B.burst(16,'#74b9ff',0.03),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tSetel=T('disetel'),tKata=T('katanya'),tTek=T('kata teknisi'),tSiapa=T('siapa yang'),tAngka=T('angka di'),tTarget=T('tapi target'),tSelama=T('selama kamar'),tKencang=T('paling kencang'),tTapi=T('tapi tunggu'),tBoros=T('listrik ikut'),tBelum=T('belum selesai'),tEsdm=T('kementerian esdm'),tJadi=WT(I('jadi bukan')),tPasang=T('pasang dua');
 const inRoom=(night=false)=>{if(night)B.night();else B.day();S.background=null};
 const scenes=[
  // 0: masuk kamar panas, keringetan
  {t0:0,noFlash:true,d3:(t,lt)=>{inRoom();show(B.room,rina,acIn,sweat);rina.position.set(0.3,0,-20.2+Math.min(t,1)*0.5);rina.rotation.y=0.15;Bk.walk(rina,t,t<1?1:0,8);Bk.expr(rina,'sakit');Bk.pose(rina,{aR:-2.2,aRz:0.4});
    sweat.run(t,0.2,new THREE.Vector3(rina.position.x,1.9,rina.position.z+0.2),{sp:0.6,up:0.6,dur:1.2,spread:5});B.near(rina,0.5,1.6,1.8,1.9)},ov:t=>{K.X.save();K.X.globalAlpha=0.12+0.06*Math.sin(t*6);K.X.fillStyle='#ff7a00';K.X.fillRect(0,0,W,K.H);K.X.restore()}},
  // remote 16
  {t0:tSetel-0.3,d3:(t,lt)=>{show(B.room,remote,acIn,cold);remote.position.set(0,1.3,-19);remote.rotation.set(-0.2,0.15,0);const n=Math.round(lerp(28,16,ez(cl((t-tSetel)/0.6))));remote.userData.sc.set(n+'°',n<=16?'#4fd1ff':'#00ff9c');cold.run(t,tSetel,new THREE.Vector3(0.8,2.4,-22.8),{sp:1,up:-0.4,dur:1.4,spread:1.2});look([0.3,1.75,-18],[0,1.55,-19],2.7)}},
  // katanya biar cepat dingin
  {t0:tKata,d3:(t,lt)=>{show(B.room,kak,acIn);kak.position.set(0,0,-20);kak.rotation.y=0.1;Bk.expr(kak,'senang');Bk.pose(kak,{aR:-2.6,aL:0.1});B.near(kak,0.4,1.6,1.8,1.9)},ov:t=>P('KATANYA: BIAR CEPAT DINGIN',520,32,C.BLU,'#06121f',fin(t,tKata))},
  // teknisi
  {t0:tTek,d3:(t,lt)=>{show(B.room,tek,acIn);tek.position.set(0,0,-20);tek.rotation.y=-0.1;Bk.expr(tek,'normal');Bk.pose(tek,{aR:-1.5,aL:0,headZ:0.1*Math.sin(t*3)});B.near(tek,0.4,1.6,1.8,1.9)},ov:t=>P('TEKNISI: NGGAK NGARUH',520,32,C.YEL,'#111',fin(t,tTek))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.room,kak,tek,acIn);kak.position.set(-0.7,0,-19.8);kak.rotation.y=0.7;tek.position.set(0.7,0,-19.8);tek.rotation.y=-0.7;Bk.expr(kak,'senang');Bk.expr(tek,'bingung');Bk.idle(kak,t);Bk.idle(tek,t,2);look([0,1.6,-17],[0,1.25,-19.8],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // angka = target
  {t0:tAngka,d3:(t,lt)=>{S.background=new THREE.Color('#1e2a38');show(thermo,remote);remote.position.set(-0.9,1.6,-50);remote.rotation.set(0,0.3,0);remote.userData.sc.set('16°','#4fd1ff');const k=ez(cl((t-tTarget+0.2)/0.6));thermo.userData.fill.scale.y=2.2;thermo.userData.fill.position.y=1.1+0.2;
    thermo.userData.flag.position.set(0.3,lerp(2.8,0.5,k),0.02);thermo.userData.flag.visible=t>tTarget-0.3;thermo.position.x=0.6;look([0,1.6,-46],[0,1.4,-50],2.0)},
   ov:t=>{P('BUKAN GAS POL',520,36,C.RED,'#fff',fin(t,tAngka+.4));if(t>tTarget-.2)P('TAPI TARGET SUHU',610,36,C.GRN,'#06210f',fin(t,tTarget-.2))}},
  // kompresor 16 vs 24 sama kencang
  {t0:tSelama,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,out16,out24);out16.position.set(-0.75,0,0.4);out24.position.set(0.75,0,0.4);out16.userData.fan.rotation.z=-t*30;out24.userData.fan.rotation.z=-t*30+1;out16.position.x+=0.006*Math.sin(t*80);out24.position.x+=0.006*Math.sin(t*80+1);look([0,1.4,3],[0,0.85,0.4],2.6)},
   ov:t=>{P('KAMAR MASIH PANAS',520,32,C.DARK,'#fff',fin(t,tSelama+.2));if(t>tKencang-.2)P('KENCANGNYA SAMA',610,40,C.YEL,'#111',fin(t,tKencang-.2))}},
  // tapi tunggu: lebih lama, boros
  {t0:tTapi,d3:(t,lt)=>{S.background=new THREE.Color('#2d3436');show(meter);meter.userData.disk.rotation.z=-(t-tTapi)*(t>tBoros?18:6);const kwh=(12.3+(t-tTapi)*(t>tBoros?2.4:0.6)).toFixed(1);meter.userData.sc.set(kwh,'#ffd23f','#111');look([0,1.6,-37.8],[0,1.45,-40],2.1);B.shake(t>tBoros?0.3:0,t)},
   ov:t=>{P('TARGET 16° = MESIN KERJA LEBIH LAMA',520,28,C.DARK,'#fff',fin(t,T('mesin kerja')-.2));if(t>tBoros-.2)P('LISTRIK BOROS',610,42,C.RED,'#fff',fin(t,tBoros-.2))}},
  // belum selesai: kedinginan tengah malam
  {t0:tBelum,d3:(t,lt)=>{inRoom(true);show(B.room,B.skyNight,bed,rina,blanket,acIn,snow);rina.position.set(-1.2,0.68,-20.7);rina.rotation.set(-Math.PI/2,0,0);Bk.pose(rina,{});rina.rotation.x=-Math.PI/2+0.02*Math.sin(t*60);Bk.expr(rina,'takut');
    blanket.position.set(-1.2,lerp(1.6,0.78,ez(cl((t-T('selimut'))/0.5))),-21.2);blanket.visible=t>T('selimut')-0.2;snow.run(t,tBelum,new THREE.Vector3(0.8,2.4,-22.8),{sp:1.4,up:-0.4,dur:2,spread:1.6});look([0.6,2.6,-19.6],[-1.2,0.8,-21.6],1.35)},
   ov:t=>{K.X.save();K.X.globalAlpha=0.25;K.X.fillStyle='#0b1640';K.X.fillRect(0,0,W,K.H);K.X.restore();P('TENGAH MALAM KEDINGINAN',520,32,C.BLU,'#06121f',fin(t,T('tengah malam')-.2))}},
  // ESDM 24
  {t0:tEsdm,d3:(t,lt)=>{inRoom();show(B.room,remote,okm,acIn);remote.position.set(0,1.3,-19);remote.rotation.set(-0.2,0.15,0);const n=Math.round(lerp(16,24,ez(cl((t-T('dua puluh empat',I('kementerian esdm'))+0.2)/0.6))));remote.userData.sc.set(n+'°',n>=24?'#00ff9c':'#4fd1ff');okm.position.set(0.5,1.85,-18.8);okm.scale.setScalar(n>=24?0.45:0);look([0.3,1.5,-17.9],[0.1,1.4,-19],2.6)},
   ov:t=>P('ESDM: SEKITAR 24°C',520,36,C.GRN,'#06210f',fin(t,tEsdm+.3))},
  // jadi: kamar adem 24
  {t0:tJadi,d3:(t,lt)=>{inRoom();show(B.room,rina,acIn,cold);rina.rotation.set(0,0.15,0);rina.position.set(0.3,0,-19.8);Bk.pose(rina,{aR:t>tPasang?-2.4:0});Bk.expr(rina,'senang');cold.run(t,tJadi,new THREE.Vector3(0.8,2.4,-22.8),{sp:1,up:-0.4,dur:1.4,spread:1.2});B.near(rina,0.5,1.6,1.8,1.9)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['ANGKA DI REMOTE = TARGET, BUKAN GAS','16° NGGAK LEBIH CEPAT, MALAH BOROS','PASANG ± 24° SEJAK AWAL'],hook:{lines:['AC DISETEL 16°','BIAR CEPAT DINGIN?'],t1:tKata},clips:[]};
}
