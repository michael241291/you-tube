// e85 — Angka mengejutkan: 15 cm air deras bisa jatuhkan orang, 30 cm hanyutkan mobil (format D, tanpa kartu)
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const air=PR.flow(16,9,200);air.position.set(0,0,0.5);
 const pen=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.14,12),M('#2e86de',.3));b.position.y=0.07;const tip=new THREE.Mesh(new THREE.ConeGeometry(0.012,0.02,12),M('#dfe6e9',.3));tip.position.y=0.15;const cap=box(0.006,0.05,0.008,M('#dfe6e9'));cap.position.set(0.014,0.11,0);pen.add(b,tip,cap)}pen.position.set(0,0,1.2);
 const garis=add(box(0.12,0.003,0.003,new THREE.MeshBasicMaterial({color:'#ffd23f'})));
 const org=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642'}));org.rotation.order='YXZ';
 const mob=add(PR.car('#e74c3c'));
 const pmtr=add(B.moto('#0984e3'));const rider=add(Bk.person({shirt:'#fdcb6e',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#e0ac69'}));
 const xm=B.mark(false),okm=B.mark(true);const ar1=PR.arrow('#4fb3ff',0.6),ar2=PR.arrow('#4fb3ff',0.6);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tCuma=T('cuma setinggi'),tAir=T('air banjir'),tJatuh=T('jatuh dan'),tTiga=T('tiga puluh'),tHanyut=T('menghanyutkan'),tKok=T('kok bisa'),tRongga=T('banyak rongga'),tPas=T('pas air'),tBan=T('bannya'),tDorong=T('tinggal didorong'),
  tPeneliti=T('peneliti'),tMakanya=T('makanya'),tApa=T('apalagi'),tSiapa=T('siapa yang'),tPutar=T('putar balik',I('kita cari'));
 const banjir=(...ex)=>{S.background=new THREE.Color('#7f8fa6');show(B.street,B.skyRain,B.rain,air,...ex)};
 const wet=(t,h,sp=1.8)=>air.run(t,h,sp);
 const scenes=[
  // 0: pulpen 15 cm, air naik setinggi pulpen
  {t0:0,noFlash:true,d3:(t)=>{banjir(pen,garis);B.rain.run(t,0,0);const h=lerp(0.02,0.15,ez(cl((t-0.2)/1.2)));wet(t,h,1.2);garis.position.set(0.04,0.15,1.2);look([0.42,0.24,1.75],[0,0.09,1.2],1.15)},
   ov:t=>{txt('15 CM',W/2,470,150,C.YEL,{a:fin(t,0.05)});P('CUMA SETINGGI PULPEN',610,40,C.DARK,'#fff',fin(t,tCuma))}},
  // orang dewasa jatuh di arus 15 cm
  {t0:tAir,d3:(t)=>{banjir(org);B.rain.run(t,0,0);wet(t,0.15,2.4);const k=ez(cl((t-tJatuh+0.1)/0.6));org.position.set(-0.6+k*0.9+Math.max(0,t-tJatuh-0.5)*0.8,0.02*k,0.6);org.rotation.set(0,Math.PI/2,0);org.rotation.z=-k*1.35;
    Bk.expr(org,k>0.1?'takut':'kaget');Bk.pose(org,{aL:-1.2*k,aR:-2.2*k,lL:0.3*k});look([0.1,1.5,4.6],[-0.15,0.6,0.6],1.8)},
   ov:t=>{P('15 CM ARUS DERAS',520,40,C.DARK,'#fff',fin(t,tAir+.1));if(t>tJatuh-.3)P('ORANG DEWASA BISA JATUH & KESERET',610,30,C.RED,'#fff',fin(t,tJatuh-.3))}},
  // mobil kecil hanyut di 30 cm
  {t0:tTiga,d3:(t)=>{banjir(mob);B.rain.run(t,0,0);wet(t,0.3,2.6);mob.userData.air.material.opacity=0;const u=Math.max(0,t-tHanyut);mob.position.set(-1.2+u*0.7,0.05*Math.min(1,u),0.4);mob.rotation.set(0,-0.15-u*0.25,0.03*Math.sin(t*3));look([0.6,1.7,5.0],[0.2,0.4,0.4],1.8)},
   ov:t=>{txt('30 CM',W/2,470,130,C.YEL,{a:fin(t,tTiga)});if(t>tHanyut-.3)P('MOBIL KECIL BISA HANYUT',610,38,C.RED,'#fff',fin(t,tHanyut-.3))}},
  // kenapa: rongga udara
  {t0:tKok,d3:(t)=>{banjir(mob,ar1,ar2);B.rain.run(t,0,0);wet(t,0.3,1.2);mob.position.set(0,0.04,0.4);mob.rotation.set(0,-0.5,0);mob.userData.body.material.transparent=true;mob.userData.body.material.opacity=0.45;mob.userData.air.material.opacity=t>tRongga-.2?0.55:0;
    ar1.position.set(-0.45,0.05,0.4);ar2.position.set(0.45,0.05,0.4);const a=ez(cl((t-tRongga)/0.6));ar1.scale.setScalar(a*0.9+0.001);ar2.scale.setScalar(a*0.9+0.001);look([1.4,1.2,3.4],[0,0.5,0.4],1.66)},
   ov:t=>{P('KOK BISA?',520,48,C.YEL,'#111',fin(t,tKok));if(t>tRongga-.2)P('BANYAK RONGGA UDARA = NGAPUNG',610,32,C.BLU,'#06121f',fin(t,tRongga-.2))}},
  // air naik, ban terangkat, didorong arus
  {t0:tPas,d3:(t)=>{banjir(mob,ar1,ar2);B.rain.run(t,0,0);mob.userData.body.material.opacity=1;mob.userData.body.material.transparent=false;mob.userData.air.material.opacity=0;
    const k=ez(cl((t-tPas)/1.2));wet(t,lerp(0.3,0.42,k),2.6);const u=Math.max(0,t-tDorong);mob.position.set(-0.4+u*0.9,lerp(0.0,0.16,k),0.4);mob.rotation.set(0,-0.2-u*0.3,0.04*Math.sin(t*4));
    ar1.visible=ar2.visible=t>tDorong;ar1.position.set(-1.6,0.5,0.4);ar2.position.set(-1.6,0.5,0.0);ar1.rotation.z=ar2.rotation.z=-Math.PI/2;ar1.scale.setScalar(0.9);ar2.scale.setScalar(0.9);look([0.2,0.55,3.2],[0.2,0.3,0.4],2.13)},
   ov:t=>{P('AIR NAIK, MOBIL NGAPUNG',520,36,C.DARK,'#fff',fin(t,tPas));if(t>tBan-.2)P('BAN NGGAK NYENGKERAM ASPAL',610,34,C.RED,'#fff',fin(t,tBan-.2));if(t>tDorong-.2)P('TINGGAL DIDORONG ARUS',700,34,C.YEL,'#111',fin(t,tDorong-.2))}},
  // riset Australia
  {t0:tPeneliti,d3:(t)=>{banjir(mob);B.rain.run(t,0,0);ar1.rotation.z=ar2.rotation.z=0;wet(t,0.15,3.2);const u=Math.max(0,t-T('bergeser'));mob.position.set(-0.5+u*0.35,0,0.4);mob.rotation.set(0,-0.1-u*0.08,0);look([0.5,1.5,4.4],[0,0.35,0.4],1.74)},
   ov:t=>{P('PENELITI AUSTRALIA (UNSW):',500,32,C.DARK,'#fff',fin(t,tPeneliti));P('MOBIL KECIL BERGESER',580,38,C.YEL,'#111',fin(t,tPeneliti+.6));P('DI AIR 15 CM YANG NGALIR CEPAT',660,30,C.BLU,'#06121f',fin(t,tPeneliti+1.2))}},
  // pengendara motor di tepi genangan
  {t0:tMakanya,d3:(t)=>{banjir(pmtr,rider,xm);B.rain.run(t,0,0);wet(t,0.25,2.6);pmtr.position.set(-2.2,0,5.6);pmtr.rotation.y=Math.PI*0.85;rider.position.set(-2.2,0.35,5.5);rider.rotation.set(0,Math.PI*0.85,0);Bk.pose(rider,{aL:-1.2,aR:-1.2,lL:-1.3,lR:-1.3});Bk.expr(rider,'bingung');
    xm.position.set(-1.2,1.3,4.2);xm.scale.setScalar(ez(cl((t-tMakanya-0.5)/0.3))*0.5);look([-3.6,1.9,9.0],[-1.0,0.5,3.0],1.66)},
   ov:t=>{P('AIR BERGERAK = JEBAKAN',520,40,C.RED,'#fff',fin(t,tMakanya+.2));if(t>tApa-.2)P('APALAGI DASARNYA NGGAK KELIHATAN',610,30,C.DARK,'#fff',fin(t,tApa-.2))}},
  // putar balik
  {t0:tSiapa,d3:(t)=>{banjir(pmtr,rider,okm);B.rain.run(t,0,0);wet(t,0.25,2.6);const k=ez(cl((t-tPutar+0.3)/1.0));const ry=lerp(Math.PI*0.85,Math.PI*1.85,k);pmtr.position.set(-2.2+Math.sin(ry)*k*0.4,0,5.6+k*0.8);pmtr.rotation.y=ry;
    rider.position.set(pmtr.position.x,0.35,pmtr.position.z-0.1);rider.rotation.set(0,ry,0);Bk.pose(rider,{aL:-1.2,aR:-1.2,lL:-1.3,lR:-1.3});Bk.expr(rider,'senang');okm.position.set(-2.2,2.3,6);okm.scale.setScalar(ez(cl((t-tPutar)/0.3))*0.5);look([-3.4,2.0,10.4],[-1.6,0.7,5.0],1.66)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)});if(t>tPutar-.2)P('PUTAR BALIK, CARI JALAN LAIN',660,36,C.GRN,'#06210f',fin(t,tPutar-.2))}}
 ];
 return {scenes,capStyle:'bold',capY:1250,clips:[]};
}
