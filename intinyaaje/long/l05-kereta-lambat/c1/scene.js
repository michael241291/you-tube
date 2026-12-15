// l05 c1 — sejarah rel 1435 -> 1067
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H,X}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const wide=L.track(1.435,120,40),narrow=L.track(1.067,120,40);wide.position.x=-2.2;narrow.position.x=2.2;
 const steam=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,4,20),M('#2d3436',.6,{metalness:.4}));b.rotation.x=Math.PI/2;b.position.set(0,1.6,-2);const cab=box(2,1.8,1.4,M('#2d3436',.6));cab.position.set(0,1.9,-4.6);const ch=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.35,1.1,12),M('#111'));ch.position.set(0,2.8,-0.6);steam.add(b,cab,ch);
  for(const z of [-1.2,-2.6,-4])for(const x of [-0.72,0.72]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.1,20),M('#c0392b',.6));w.rotation.z=Math.PI/2;w.position.set(x,0.6,z);steam.add(w)}}
 const gW=L.gaugeBar(1.435,'#f1c40f'),gN=L.gaugeBar(1.067,'#00cec9');
 const hl=L.hills(12,0,-30,70);const cur=L.curvyTrack([[0,20],[4,8],[-4,-6],[5,-20],[-3,-36],[4,-52]]);
 const nis=add(Bk.person({shirt:'#2d3436',pants:'#2d3436',hair:'#636e72',hairStyle:'short',skin:'#f0c08a',hat:'cap'}));
 const sepia=(a=0.28)=>{X.save();X.globalAlpha=a;X.fillStyle='#a1743a';X.fillRect(0,0,W,H);X.restore()};
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const t1435=T('seribu empat'),tWhoosh=T('itu ukuran'),tMahal=T('masalahnya'),tLap=T('tahun delapan'),tSempit=T('lebih sempit'),tSejak=T('sejak itu'),tHari=T('hari ini'),tJadi=T('jadi kereta');
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,wide,steam,L.smoke,hl);wide.position.x=0;steam.position.set(0,0,-6+t*1.2);L.smoke.run(t,Math.floor(t*2)/2,new THREE.Vector3(0,3.4,steam.position.z-0.6),{sp:0.6,up:1.6,dur:1.4,spread:3,grav:0});look([6,3.5,steam.position.z+9],[0,1.5,steam.position.z-2],1.0)},ov:t=>{sepia();P('SEMARANG, 10 AGUSTUS 1867',140,40,C.DARK,'#fff',fin(t,0.5))}},
  {t0:t1435-0.5,d3:(t,lt)=>{show(B.skySun,wide,gW);wide.position.x=0;gW.position.set(0,0.35,2);look([0,2.2,5.5],[0,0.2,1],1.0)},ov:t=>{sepia(.15);P('1.435 MM',140,52,C.YEL,'#111',fin(t,t1435));if(t>tWhoosh-.2)P('SAMA DENGAN REL WHOOSH',230,34,C.DARK,'#fff',fin(t,tWhoosh-.2))}},
  {t0:tMahal,d3:(t,lt)=>{show(B.street,B.skySun,nis,L.coins);nis.position.set(0,0,0.4);nis.rotation.set(0,0.1,0);Bk.expr(nis,'takut');Bk.pose(nis,{aL:-2.4,aR:-2.4,aLz:0.3,aRz:-0.3});L.coins.run(t,tMahal+0.3,new THREE.Vector3(0,2.3,0.6),{sp:2,up:1.2,dur:1.4,spread:6});look([1,1.7,4.6],[0,1.4,0.4],1.0)},ov:t=>P('REL LEBAR = MAHAL, BIAYA MEMBENGKAK',140,36,C.RED,'#fff',fin(t,tMahal+.2))},
  {t0:tLap,d3:(t,lt)=>{show(B.skySun,wide,narrow,gW,gN);wide.position.x=-2.2;narrow.position.x=2.2;gW.position.set(-2.2,0.35,2);gN.position.set(2.2,0.35,2);look([0,3.0,7],[0,0.2,1],1.0)},ov:t=>{P('LAPORAN 1869: 1.067 MM LEBIH HEMAT',140,36,C.BLU,'#06121f',fin(t,tLap+.3));txt('1.435',W/2-330,880,56,'#f1c40f',{a:fin(t,tLap)});txt('1.067',W/2+330,880,56,'#00cec9',{a:fin(t,tLap+.5)})}},
  {t0:tSempit,d3:(t,lt)=>{show(B.skySun,B.cloudsG,cur,hl);look([0,26,30],[0,0,-14],1.0)},ov:t=>P('LEBIH MURAH & GAMPANG BERKELOK DI GUNUNG',140,34,C.GRN,'#06210f',fin(t,tSempit))},
  {t0:tHari,d3:(t,lt)=>{narrow.position.x=0;gN.position.set(0,0.35,2);show(B.skySun,B.cloudsG,narrow,gN,hl);look([2.5,2.4,6],[0,0.3,0.5],1.0)},ov:t=>P('HAMPIR SEMUA REL KITA: 1.067 MM',140,40,C.YEL,'#111',fin(t,tHari+.2))}
 ],capStyle:'bold',capY:950,clips:[]};
}
