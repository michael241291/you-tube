// e86 — Kok bisa jalan bolong tiap musim hujan? (format A, pakai kartu)
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 // lubang di jalan + genangan
 const lub=add(new THREE.Group());{const h=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.45,0.25,10),M('#1e1e1e',.9));h.position.y=-0.12;const g=new THREE.Mesh(new THREE.CylinderGeometry(0.56,0.56,0.01,18),new THREE.MeshStandardMaterial({color:'#6b7a8f',transparent:true,opacity:.75,roughness:.1}));g.position.y=0.003;lub.add(h,g);
  for(let i=0;i<7;i++){const k=box(0.12,0.05,0.1,M('#3d3d3d'));const a=i/7*6.28;k.position.set(Math.cos(a)*0.65,0.02,Math.sin(a)*0.65);k.rotation.y=a;lub.add(k)}lub.userData={h,g}}lub.position.set(0.6,0,0.9);
 // potongan lapisan jalan (diorama) di z=-40
 const pot=add(new THREE.Group());const batu=[],lem=[];{const base=box(4,0.8,1.2,M('#8d6e63',.9));base.position.y=-0.4;pot.add(base);
  for(let i=0;i<26;i++){const x=-1.85+(i%13)*0.3,y=0.12+Math.floor(i/13)*0.22;const s=0.16+rnd(i)*0.06;const b=box(s,s*0.8,0.9,M('#95a5a6',.8));b.position.set(x+rnd(i*3)*0.05,y,0);b.rotation.z=rnd(i*5)*0.5;pot.add(b);batu.push(b);
   const l=box(s+0.07,s*0.8+0.07,0.92,new THREE.MeshStandardMaterial({color:'#1b1b1b',roughness:.6,transparent:true,opacity:.85}));l.position.copy(b.position);l.rotation.copy(b.rotation);pot.add(l);lem.push(l)}
  const crack=box(0.05,0.5,0.95,new THREE.MeshBasicMaterial({color:'#000'}));crack.position.set(0.15,0.3,0);pot.add(crack)}pot.position.set(0,0.5,-40);
 const tetes=B.stream(30,'#74b9ff',0.04);const air=add(box(0.06,0.4,0.9,new THREE.MeshStandardMaterial({color:'#4fb3ff',transparent:true,opacity:0}))); air.position.set(0.15,0.75,-40);
 const truk=add(new THREE.Group());{const c=box(1.1,1.1,1.0,M('#e67e22',.5));c.position.set(0,1.05,1.2);const bk=box(1.3,1.3,2.6,M('#2980b9',.5));bk.position.set(0,1.2,-0.8);truk.add(c,bk);
  for(const z of [1.2,-0.3,-1.5])for(const x of [-0.6,0.6]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.3,20),M('#111',.8));w.rotation.z=Math.PI/2;w.position.set(x,0.42,z);truk.add(w)}}
 const ciprat=B.burst(70,'#bfe3ff',0.075),butir=B.burst(20,'#111',0.04);
 const mtr=add(B.moto('#d63031'));const rider=add(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642'}));
 const xm=B.mark(false);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKok=T('kok bisa'),tTern=T('ternyata air'),tAspal=T('aspal itu lem'),tMeresap=T('air hujan meresap'),tNyelip=T('lalu nyelip'),tBatu=T('batu lebih'),tLepas=T('lemnya lepas'),tStrip=T('namanya stripping'),
  tTruk=T('terus lewat'),tTiap=T('tiap ban'),tMuncrat=T('muncrat'),tPompa=T('dipompa'),tDinas=T('dinas bina'),tSiapa=T('siapa yang'),tLihat=T('lihat lubang'),tPelan=T('pelan bisa');
 const jalan=(...ex)=>{B.day();S.background=null;show(B.street,B.skySun,B.cloudsG,lub,...ex)};
 const diorama=(...ex)=>{S.background=new THREE.Color('#1e2a38');show(pot,...ex)};
 const strip=k=>lem.forEach((l,i)=>{const on=i%3!==0;const kk=on?k:0;l.material.opacity=0.85*(1-kk);l.position.y=batu[i].position.y+kk*0.25*rnd(i*9)})
 const scenes=[
  // 0: lubang di depan rumah, hujan
  {t0:0,noFlash:true,d3:(t)=>{B.day();S.background=new THREE.Color('#8395a7');show(B.street,B.skyRain,B.rain,lub);B.rain.run(t,0.6,0.9);lub.scale.setScalar(1);look([1.4,1.7,3.6],[0.6,0.1,0.9],1.25)}},
  {t0:tKok,d3:(t)=>{jalan();lub.scale.setScalar(1);look([0.9,2.6,2.6],[0.6,0,0.9],1.15)},ov:t=>P('KOK BISA, CUMA KENA AIR?',560,40,C.DARK,'#fff',fin(t,tKok))},
  {t0:tTern,d3:(t)=>{diorama(tetes);strip(0);tetes.run(t,new THREE.Vector3(0,2.4,-40),1.4,3.4);look([0,1.0,-35.6],[0,0.55,-40],1.4)},ov:t=>P('MUSUH TERBESAR ASPAL: AIR',540,40,C.RED,'#fff',fin(t,tTern+.4))},
  // aspal = lem yang mengikat batu
  {t0:tAspal,d3:(t)=>{diorama();strip(0);look([0.6,0.9,-37.6],[0.2,0.55,-40],1.2)},ov:t=>{P('ASPAL = LEM',520,44,C.DARK,'#fff',fin(t,tAspal));P('PENGIKAT BATU-BATU KECIL',610,34,C.YEL,'#111',fin(t,tAspal+.6))}},
  // air meresap lewat retakan
  {t0:tMeresap,d3:(t)=>{diorama(tetes,air);strip(0);tetes.run(t,new THREE.Vector3(0.15,1.6,-39.9),0.9,0.05);air.material.opacity=0.75*ez(cl((t-tMeresap-0.4)/1.2));air.scale.y=lerp(0.2,1,ez(cl((t-tMeresap)/1.6)));look([0.5,1.0,-37.4],[0.15,0.6,-40],1.15)},
   ov:t=>{P('AIR MERESAP LEWAT RETAKAN HALUS',520,32,C.BLU,'#06121f',fin(t,tMeresap+.2));if(t>tNyelip-.2)P('NYELIP DI ANTARA LEM & BATU',610,32,C.DARK,'#fff',fin(t,tNyelip-.2))}},
  // stripping: lem lepas
  {t0:tBatu,d3:(t)=>{diorama(air);air.material.opacity=0.75;strip(ez(cl((t-tLepas+0.3)/1.0)));look([0.5,1.0,-37.4],[0.1,0.55,-40],1.2)},
   ov:t=>{P('BATU LEBIH GAMPANG NEMPEL KE AIR',520,32,C.DARK,'#fff',fin(t,tBatu));if(t>tLepas-.2)P('LEMNYA LEPAS',610,44,C.RED,'#fff',fin(t,tLepas-.2));if(t>tStrip-.2)P('NAMANYA: STRIPPING',700,36,C.YEL,'#111',fin(t,tStrip-.2))}},
  // truk lewat: air muncrat bawa butiran
  {t0:tTruk,d3:(t)=>{jalan(truk,ciprat,butir);lub.scale.setScalar(1);const z=0.9+(t-tMuncrat)*3.6;truk.position.set(0.0,0,z);truk.rotation.y=0;
    const tc=tTruk+((0.9+1.2)-(-9))/13*3.2;ciprat.run(t,tMuncrat-.15,new THREE.Vector3(0.6,0.1,0.9),{sp:2.4,dur:1.0,up:1.0,spread:3.1});butir.run(t,tMuncrat-.05,new THREE.Vector3(0.6,0.05,0.9),{sp:1.8,dur:1.0,up:0.8,spread:3.1});look([4.0,2.2,4.6],[0.3,0.5,0.2],2.1)},
   ov:t=>{P('TIAP BAN NGINJEK',520,40,C.DARK,'#fff',fin(t,tTiap));if(t>tMuncrat-.2)P('AIR MUNCRAT, BAWA BUTIRAN ASPAL',610,32,C.RED,'#fff',fin(t,tMuncrat-.2))}},
  // dipompa ribuan kali: lubang membesar
  {t0:tPompa,d3:(t)=>{jalan();const k=ez(cl((t-tPompa)/2.0));lub.scale.set(lerp(1,1.6,k),lerp(1,2.4,k),lerp(1,1.6,k));look([0.9,2.6,2.6],[0.6,0,0.9],1.2)},
   ov:t=>{const n=Math.floor(lerp(1,1000,cl((t-tPompa)/2)));P(`×${n.toLocaleString('id-ID')}`,520,52,C.YEL,'#111',fin(t,tPompa));P('LUBANG MAKIN DALAM',620,38,C.RED,'#fff',fin(t,tPompa+.8))}},
  // kutipan Bina Marga DKI
  {t0:tDinas,d3:(t)=>{B.day();S.background=new THREE.Color('#8395a7');show(B.street,B.skyRain,B.rain,lub,truk);B.rain.run(t,0.6,0.9);truk.position.set(-1.2,0,-1.5);truk.rotation.y=0.3;look([2.6,2.4,5.6],[0,0.6,0],1.35)},
   ov:t=>{P('BINA MARGA DKI:',480,32,C.DARK,'#fff',fin(t,tDinas));P('BELUM ADA ASPAL YANG TAHAN',560,34,C.YEL,'#111',fin(t,tDinas+.8));P('HUJAN + GENANGAN + BEBAN SEKALIGUS',640,30,C.RED,'#fff',fin(t,T('tahan hujan')))}},
  // slogan + pengendara pelan di lubang
  {t0:tSiapa,d3:(t)=>{B.day();S.background=new THREE.Color('#8395a7');show(B.street,B.skyRain,B.rain,lub,mtr,rider);B.rain.run(t,0.6,0.9);lub.scale.set(1.6,2.4,1.6);const z=lerp(-2.6,-0.2,ez(cl((t-tSiapa)/5.5)));mtr.position.set(0.6,0,z);mtr.rotation.y=0;rider.position.set(0.6,0.35,z-0.1);rider.rotation.set(0,0,0);Bk.pose(rider,{aL:-1.2,aR:-1.2,lL:-1.3,lR:-1.3});Bk.expr(rider,'bingung');look([2.8,2.0,3.4],[0.6,0.5,-0.9],1.7)},
   ov:t=>{if(t<tLihat-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:T('biangnya')-.05,card:['BIANGNYA: AIR YANG NGGAK DIBUANG','LUBANG BERGENANG BISA LEBIH DALAM','LEWATNYA PELAN-PELAN'],hook:{lines:['JALAN BOLONG','TIAP MUSIM HUJAN?'],t1:tKok},clips:[]};
}
