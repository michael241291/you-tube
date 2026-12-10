// e73 — Deket doang, nggak usah helm? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const doni=add(Bk.person({shirt:'#e67e22',pants:'#2c3e50',hair:'#2c1b10',hairStyle:'spiky',skin:'#d9a066',shoes:'#111'}));
 const polisi=add(Bk.person({shirt:'#8d6e4a',pants:'#5d4630',hair:'#111',hairStyle:'short',skin:'#b9824a',hat:'cap',shoes:'#111'}));
 const dummy=add(Bk.person({shirt:'#f1c40f',pants:'#2d3436',hair:'#636e72',hairStyle:'short',skin:'#dfe6e9'}));
 const mtr=add(B.moto('#2980b9'));
 const mkHelm=()=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.SphereGeometry(0.37,24,16,0,Math.PI*2,0,Math.PI/1.8),M('#e74c3c',.3));c.scale.set(1,0.95,1.05);const v=box(0.5,0.18,0.06,M('#2d3436',.1));v.position.set(0,-0.02,0.35);v.rotation.x=-0.2;
  const s1=box(0.03,0.3,0.03,M('#111')),s2=s1.clone();s1.position.set(-0.27,-0.2,0.05);s2.position.set(0.27,-0.2,0.05);g.add(c,v,s1,s2);g.userData.straps=[s1,s2];return g};
 const helmHead=mkHelm();helmHead.position.y=0.36;doni.userData.headG.add(helmHead);
 const helmLoose=add(mkHelm());
 // kursi teras depan rumah
 const bench=add(box(1.2,0.45,0.45,M('#8d5524',.8)));
 // gedung 2 lantai + meteran
 const bld=add(new THREE.Group());{const b=box(3,7,2.4,M('#fad390',.8));b.position.y=3.5;bld.add(b);for(const y of [1.3,4.8]){const w=box(0.9,1.0,0.05,M('#74b9ff',.2));w.position.set(-0.6,y,1.22);bld.add(w)}
  const led=box(3.2,0.15,0.8,M('#b2bec3',.7));led.position.set(0,3.5,1.5);bld.add(led);const rul=box(0.08,3.5,0.08,M('#e74c3c',.5,{emissive:'#e74c3c',emissiveIntensity:.4}));rul.position.set(1.9,1.75,1.6);bld.add(rul)}bld.position.set(0,0,-30);
 // grafik WHO
 const bars=add(new THREE.Group());const bR=box(0.8,1,0.6,M('#e74c3c',.5)),bG=box(0.8,1,0.6,M('#2ecc71',.5));bR.position.x=-0.7;bG.position.x=0.7;bars.add(bR,bG);bars.position.set(0,0,-50);
 const bigHelm=add(mkHelm());
 const dust=B.burst(50,'#b2bec3',0.05),stars=B.burst(30,'#ffd23f',0.04);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tTinggal=T('helmnya ditinggal'),tKata=T('katanya'),tPol=T('kata polisi'),tSiapa=T('siapa yang'),tJatuh=T('jatuh dari motor'),tHantam=T('menghantam'),tTinggi=T('ketinggian'),tLantai=T('lantai dua'),tWho=T('menurut who'),tEnam=T('enam kali'),tTapi=T('tapi tunggu'),tCopot=T('copot'),tJadi=WT(I('jadi bukan')),tKlik=T('diklik'),tTerm=T('termasuk');
 const ride=(p,m,x,z=0.4)=>{m.position.set(x,0,z);m.rotation.set(0,Math.PI/2,0);p.position.set(x-0.15,0.17,z);p.rotation.set(0,Math.PI/2,0);Bk.pose(p,{lL:-1.4,lR:-1.4,aL:-1.2,aR:-1.2});};
 const reset=p=>{p.rotation.set(0,p.rotation.y,0)};
 const scenes=[
  // 0: naik motor tanpa helm ke warung
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,doni,mtr);helmHead.visible=false;const x=-2+t*1.6;ride(doni,mtr,x);Bk.expr(doni,'senang');doni.userData.headG.rotation.y=-0.4;look([x+1.2,1.4,2.6],[x+0.3,1.0,0.4],2.6)}},
  // helm ditinggal di kursi teras
  {t0:tTinggal-0.1,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,bench,helmLoose);bench.position.set(-4.6,0.22,-4.3);helmLoose.position.set(-4.6,0.62,-4.3);helmLoose.rotation.set(0,0.6+0.05*Math.sin(t*3),0);look([-4.2,1.2,-3.0],[-4.6,0.6,-4.3],lerp(3.2,2.5,ez(lt/1.2)))}},
  // katanya deket doang, pelan-pelan
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,doni,mtr);const x=1+(t-tKata)*0.6;ride(doni,mtr,x);Bk.expr(doni,'senang');doni.userData.headG.rotation.y=0;helmHead.visible=false;look([x+0.4,1.5,2.0],[x,1.15,0.4],2.8)},ov:t=>P('KATANYA: DEKET DOANG, PELAN KOK',520,30,C.BLU,'#06121f',fin(t,tKata))},
  // kata polisi: wajib
  {t0:tPol,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,polisi);reset(polisi);polisi.position.set(0,0,0.4);polisi.rotation.y=0.1;Bk.expr(polisi,'marah');Bk.pose(polisi,{aR:-1.6,aL:0});B.near(polisi,0.4,1.6,1.8,1.9)},ov:t=>P('KATA POLISI: TETAP WAJIB',520,32,C.YEL,'#111',fin(t,tPol))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,doni,polisi);reset(doni);doni.position.set(-0.7,0,0.4);doni.rotation.y=0.7;polisi.position.set(0.7,0,0.4);polisi.rotation.y=-0.7;Bk.pose(doni,{});Bk.expr(doni,'bingung');Bk.expr(polisi,'marah');Bk.idle(doni,t);Bk.idle(polisi,t,2);helmHead.visible=false;look([0,1.6,3.2],[0,1.25,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // jatuh di 30 km/jam
  {t0:tJatuh,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,doni,mtr,dust,stars);helmHead.visible=false;const u=t-tJatuh;const th=tHantam-tJatuh;const x=-1.5+u*1.8;
    if(t<tHantam-0.6){ride(doni,mtr,x);Bk.expr(doni,'senang')}else{const v=cl((t-(tHantam-0.6))/0.6);mtr.position.set(x,0,0.4);mtr.rotation.set(0,Math.PI/2,lerp(0,1.4,v));doni.position.set(x+0.6*v,lerp(0.17,0.0,v),0.6);doni.rotation.set(0,Math.PI/2,lerp(0,-1.45,ez(v)));Bk.pose(doni,{aL:-2.5,aR:-2.5});Bk.expr(doni,'kaget')}
    dust.run(t,tHantam,new THREE.Vector3(x+0.6,0.1,0.6),{sp:1.2,up:0.5,dur:1});stars.run(t,tHantam,new THREE.Vector3(x+1.2,0.4,0.6),{sp:1,up:1,dur:0.8,spread:6});look([x+1.4,1.3,3.0],[x+0.4,0.6,0.4],2.3);B.shake(t>tHantam&&t<tHantam+0.4?1.4:0,t)},
   ov:t=>{P('30 KM/JAM',520,46,C.DARK,'#fff',fin(t,tJatuh+.3));if(t>tHantam-.1)P('KEPALA KENA ASPAL',610,32,C.RED,'#fff',fin(t,tHantam-.1))}},
  // = jatuh dari 3,5 m (lantai dua)
  {t0:tTinggi-0.3,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,bld,dummy,dust);reset(dummy);const v=cl((t-tLantai)/0.55);dummy.position.set(0,lerp(3.58,0,v*v),-28.3);dummy.rotation.set(lerp(0,-1.4,v),0,0);Bk.expr(dummy,v>0?'kaget':'takut');Bk.pose(dummy,{aL:-2.6*Math.min(1,v*3),aR:-2.6*Math.min(1,v*3)});
    dust.run(t,tLantai+0.55,new THREE.Vector3(0,0.1,-28),{sp:1.2,up:0.5,dur:1});look([2.6,3.4,-22],[0.3,2.7,-29],1.9);B.shake(t>tLantai+0.55&&t<tLantai+0.9?1.2:0,t)},
   ov:t=>{P('= JATUH DARI 3,5 METER',900,34,C.RED,'#fff',fin(t,tTinggi));if(t>tLantai-.3)P('± DARI LANTAI DUA',990,34,C.YEL,'#111',fin(t,tLantai-.3))}},
  // WHO: risiko meninggal turun >6x
  {t0:tWho,d3:(t,lt)=>{show(bars,bigHelm);S.background=new THREE.Color('#1e2a38');const k=ez(cl((t-tEnam+0.6)/0.7));bR.scale.y=lerp(0.01,2.2,k);bR.position.y=bR.scale.y/2;bG.scale.y=lerp(0.01,0.36,k);bG.position.y=bG.scale.y/2;bigHelm.position.set(0,2.6,-50);bigHelm.scale.setScalar(1.3);bigHelm.rotation.y=t*1.2;look([0,2.0,-45],[0,1.5,-50],2.0)},
   ov:t=>{P('WHO: HELM AMAN',520,34,C.BLU,'#06121f',fin(t,tWho+.2));if(t>tEnam-.6){txt('TANPA HELM',W/2-170,1090,34,'#ff6b6b',{a:fin(t,tEnam-.4)});txt('PAKAI HELM',W/2+170,1090,34,'#3ddc84',{a:fin(t,tEnam-.4)});P('RISIKO MENINGGAL TURUN >6×',610,32,C.YEL,'#111',fin(t,tEnam-.3))}}},
  // tapi tunggu: tali tidak dikunci -> copot
  {t0:tTapi,d3:(t,lt)=>{S.background=null;show(B.street,B.skySun,B.cloudsG,doni,helmLoose);reset(doni);helmHead.visible=false;doni.position.set(0,0,0.4);doni.rotation.y=0.25;Bk.pose(doni,{});Bk.expr(doni,t<tCopot?'normal':'kaget');
    const v=cl((t-tCopot)/0.6);const hp=new THREE.Vector3(0,1.95,0.42);helmLoose.position.set(hp.x+v*0.9,hp.y+v*0.7-v*v*0.9,hp.z+v*0.3);helmLoose.rotation.set(v*2,0.25,v*3);helmLoose.userData.straps.forEach(s=>s.rotation.z=0.3*Math.sin(t*9));
    look([0.6,1.8,2.6],[0.2,1.55,0.4],1.55)},ov:t=>{P('TALI NGGAK DIKUNCI',520,34,C.RED,'#fff',fin(t,T('talinya')-.1));if(t>tCopot-.1)P('HELM COPOT DULUAN',610,34,C.DARK,'#fff',fin(t,tCopot-.1))}},
  // jadi: pakai helm, klik tali; loop ke warung
  {t0:tJadi,d3:(t,lt)=>{if(t<tTerm){show(B.street,B.skySun,B.cloudsG,doni);reset(doni);helmHead.visible=true;doni.position.set(0,0,0.4);doni.rotation.y=0.2;const kl=t>tKlik;Bk.pose(doni,{aL:kl?-0.2:-2.6,aR:kl?-0.2:-2.6,aLz:kl?0:0.3,aRz:kl?0:0.3});Bk.expr(doni,kl?'senang':'normal');
     helmHead.userData.straps.forEach((s,i)=>{s.rotation.z=kl?(i?-0.5:0.5):0;s.position.y=kl?-0.25:-0.2});look([0.5,1.8,2.4],[0.1,1.5,0.4],1.6)}
    else{show(B.street,B.skySun,B.cloudsG,doni,mtr);helmHead.visible=true;const x=1+(t-tTerm)*1.2;ride(doni,mtr,x);Bk.expr(doni,'senang');doni.userData.headG.rotation.y=-0.3;look([x+1.2,1.4,2.6],[x+0.3,1.0,0.4],2.6)}},
   ov:t=>{if(t>tKlik-.1&&t<tTerm)P('KLIK!',700,44,C.GRN,'#06210f',fin(t,tKlik-.1))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['BUKAN SOAL JAUH ATAU DEKAT','HELM DIPAKAI, TALINYA DIKLIK','TERMASUK KE WARUNG DEPAN'],hook:{lines:['CUMA KE WARUNG,','NGGAK USAH HELM?'],t1:tKata},clips:[]};
}
