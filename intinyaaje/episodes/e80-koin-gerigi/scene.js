// e80 — Kenapa pinggir koin bergerigi? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const anak=add(Bk.person({shirt:'#fdcb6e',pants:'#0984e3',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69'}));anak.scale.setScalar(0.8);
 const om=add(Bk.person({shirt:'#00b894',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#a0673e'}));
 const maling=add(Bk.person({shirt:'#2d3436',pants:'#636e72',hair:'#111',hairStyle:'short',skin:'#c68642',hat:'cap'}));
 const tuna=add(Bk.person({shirt:'#74b9ff',pants:'#2d3436',hair:'#b2bec3',hairStyle:'short',skin:'#d9a066'}));
 {const gl=box(0.42,0.1,0.04,M('#111',.2));gl.position.set(0,0.06,0.27);tuna.userData.headG.add(gl)}
 const mkCoin=(col,ridged=true,r=0.5,metal=.9)=>{const g=new THREE.Group();const m=M(col,.25,{metalness:metal});const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.1,48),m);c.rotation.x=Math.PI/2;g.add(c);
  const emb=new THREE.Mesh(new THREE.CylinderGeometry(r*0.55,r*0.55,0.11,32),M(col,.4,{metalness:metal*0.8}));emb.rotation.x=Math.PI/2;g.add(emb);g.userData.ridges=[];
  if(ridged){const n=48;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const rb=box(0.025,0.04,0.1,m);rb.position.set(Math.cos(a)*r,Math.sin(a)*r,0);rb.rotation.z=a;g.add(rb);g.userData.ridges.push(rb)}}return g};
 const coinBig=add(mkCoin('#bdc3c7',true,0.8,.85)),gold=add(mkCoin('#f1c40f',false,0.6)),silver=add(mkCoin('#dfe6e9',false,0.6)),goldR=add(mkCoin('#f1c40f',true,0.7));
 const file=add(box(0.06,0.06,0.7,M('#636e72',.3,{metalness:.7})));
 const dust=B.burst(60,'#f9ca24',0.02);
 const pile=add(new THREE.Mesh(new THREE.ConeGeometry(0.3,0.25,16),M('#f1c40f',.4,{metalness:.8})));
 const scale=add(new THREE.Group());{const p=box(0.1,1.2,0.1,M('#636e72'));p.position.y=0.6;const beam=new THREE.Group();const bm=box(1.8,0.06,0.06,M('#2d3436'));beam.add(bm);for(const x of [-0.85,0.85]){const pan=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.04,20),M('#b2bec3',.3,{metalness:.7}));pan.position.set(x,-0.3,0);beam.add(pan)}beam.position.y=1.2;scale.add(p,beam);scale.userData.beam=beam}
 const wallet=add(box(0.9,0.12,0.6,M('#6d4c41',.7)));
 const xm=B.mark(false),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada yang bilang'),tSiapa=T('siapa yang'),tDulu=T('dulu koin'),tCurang=T('orang curang'),tRingan=T('lebih ringan'),tGerigi=T('gerigi bikin'),tTapi=T('tapi tunggu'),tTuna=T('tunanetra'),tJadi=WT(I('jadi yang')),tCoba=T('coba raba');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const dark=()=>{S.background=new THREE.Color('#1e2a38')};
 const scenes=[
  // 0: koin besar berputar, tampak gerigi
  {t0:0,noFlash:true,d3:(t,lt)=>{dark();show(coinBig);coinBig.position.set(0,1.4,-40);coinBig.rotation.set(0.25,t*1.2+0.9,0);look([0,1.5,-36.5],[0,1.4,-40],1.2)}},
  {t0:tKata,d3:(t,lt)=>{B.day();S.background=null;show(B.street,B.skySun,B.cloudsG,anak,coinBig);stand(anak,0,0.4,0.1);Bk.expr(anak,'senang');Bk.pose(anak,{aR:-1.6});coinBig.scale.setScalar(0.2);coinBig.position.set(-0.17,1.2,0.8);coinBig.rotation.set(0,t,0);B.near(anak,0.3,1.3,1.5,1.8,1.0)},ov:t=>P('KATANYA: BIAR NGGAK LICIN',520,32,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,om);stand(om,0,0.4,-0.1);Bk.expr(om,'senang');Bk.pose(om,{aR:-1.5});B.near(om,0.4,1.6,1.8,1.9)},ov:t=>P('ADA YANG BILANG: BIAR SUSAH DIPALSU',520,28,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,anak,om);stand(anak,-0.6,0.4,0.7);stand(om,0.7,0.4,-0.7);Bk.pose(anak,{});Bk.pose(om,{});Bk.expr(anak,'bingung');Bk.expr(om,'senang');Bk.idle(anak,t);Bk.idle(om,t,2);look([0,1.5,3.2],[0,1.15,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // dulu emas & perak
  {t0:tDulu,d3:(t,lt)=>{dark();coinBig.scale.setScalar(1);show(gold,silver);gold.position.set(-0.7,1.4,-40);silver.position.set(0.7,1.4,-40);gold.rotation.set(0.2,t*0.8,0);silver.rotation.set(0.2,-t*0.8,0);look([0,1.5,-36.4],[0,1.4,-40],1.3)},ov:t=>P('ZAMAN DULU: KOIN EMAS & PERAK ASLI',520,28,C.YEL,'#111',fin(t,tDulu+.2))},
  // maling mengikis pinggir, serbuk dikumpulin
  {t0:tCurang,d3:(t,lt)=>{B.day();S.background=null;show(B.room,maling,gold,file,dust,pile);stand(maling,0,-19.6,0);Bk.expr(maling,'senang');Bk.pose(maling,{aR:-1.5+0.25*Math.sin(t*14),aL:-1.4,aLz:0.3});gold.scale.setScalar(0.35);gold.position.set(-0.15,1.25,-19.05);gold.rotation.set(0,0,0);
    file.position.set(0.1+0.08*Math.sin(t*14),1.25,-19.0);file.rotation.set(0,0.4,0.5);dust.run(t,tCurang,new THREE.Vector3(-0.15,1.1,-19.0),{sp:0.3,up:-0.2,dur:0.8,spread:5,grav:1.5});pile.position.set(-0.6,0.12,-18.9);pile.scale.setScalar(lerp(0.2,1,cl((t-tCurang)/2.5)));look([0.5,1.6,-17.0],[0,1.1,-19.3],1.9)},
   ov:t=>{P('PINGGIRNYA DIKIKIS DIKIT-DIKIT',520,30,C.RED,'#fff',fin(t,tCurang+.2));if(t>T('dijual')-.2)P('SERBUK EMASNYA DIJUAL',610,30,C.DARK,'#fff',fin(t,T('dijual')-.2))}},
  // koin lebih ringan: timbangan
  {t0:tRingan-0.4,d3:(t,lt)=>{show(B.room,scale);scale.position.set(0,0,-19.5);scale.userData.beam.rotation.z=lerp(0,0.25,ez(cl((t-tRingan)/0.6)));look([0,1.5,-16.8],[0,1.0,-19.5],2.6)},ov:t=>P('KOIN JADI LEBIH RINGAN',520,32,C.YEL,'#111',fin(t,tRingan-.2))},
  // gerigi: kikisan langsung ketahuan
  {t0:tGerigi,d3:(t,lt)=>{dark();show(goldR);goldR.position.set(0,1.4,-40);goldR.rotation.set(0.15,0.2+0.15*Math.sin(t),0);goldR.userData.ridges.forEach((r,i)=>{const gone=i>30&&i<40;r.visible=!gone});look([0,1.5,-37],[0,1.4,-40],1.3)},
   ov:t=>{P('PINGGIR GERIGI DIKIKIS = LANGSUNG KETAHUAN',520,26,C.GRN,'#06210f',fin(t,tGerigi+.2))}},
  // tapi tunggu: koin sekarang bukan emas; tunanetra meraba
  {t0:tTapi,d3:(t,lt)=>{B.day();S.background=null;show(B.street,B.skySun,B.cloudsG,tuna,coinBig);stand(tuna,0,0.4,0.15);Bk.expr(tuna,'senang');Bk.pose(tuna,{aR:-1.6,aL:-1.5,aLz:-0.3});coinBig.scale.setScalar(0.18);coinBig.position.set(-0.12,1.22,0.85);coinBig.rotation.set(0,t*0.6,0);look([0.5,1.7,2.4],[0,1.4,0.4],1.9)},
   ov:t=>{P('KOIN SEKARANG BUKAN EMAS',520,32,C.DARK,'#fff',fin(t,tTapi+.2));if(t>T('pemalsuan')-.2)P('GERIGI: ANTI PALSU',610,32,C.BLU,'#06121f',fin(t,T('pemalsuan')-.2));if(t>tTuna-.2)P('BANTU TUNANETRA MEMBEDAKAN',700,28,C.YEL,'#111',fin(t,tTuna-.2))}},
  // jadi: koin berputar + dompet
  {t0:tJadi,d3:(t,lt)=>{if(t<tCoba){dark();show(coinBig);coinBig.scale.setScalar(1);coinBig.position.set(0,1.4,-40);coinBig.rotation.set(0.25,t*1.2,0);look([0,1.5,-36.5],[0,1.4,-40],1.2)}
    else{B.day();S.background=null;show(B.room,anak,wallet,coinBig);stand(anak,0,-19.6,0.1);Bk.pose(anak,{aR:-1.5,aL:-1.5});Bk.expr(anak,'senang');wallet.position.set(0,1.05,-19.15);coinBig.scale.setScalar(0.15);coinBig.position.set(0.05,1.2,-19.05);coinBig.rotation.set(-1.2,0,0);B.near(anak,0.3,1.3,1.5,1.8,1.0)}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['ASAL-USUL: CEGAH PINGGIR EMAS DIKIKIS','SEKARANG: ANTI PALSU','& BANTU TUNANETRA'],hook:{lines:['KENAPA PINGGIR','KOIN BERGERIGI?'],t1:tKata},clips:[]};
}
