// l05 c2 — rel sempit vs stabilitas; Jepang & Shinkansen
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const p1=add(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69'})),p2=add(Bk.person({shirt:'#00b894',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#c68642'}));
 const tn=L.track(1.067,140,60),tw=L.track(1.435,140,60);
 const tr1=L.trainSet(2),wh=L.whoosh(3);
 const jp=add(new THREE.Group());{const fuji=new THREE.Mesh(new THREE.ConeGeometry(14,12,4),M('#636e72',.9));fuji.position.set(-20,6,-70);const cap=new THREE.Mesh(new THREE.ConeGeometry(5,4.3,4),M('#ffffff',.9));cap.position.set(-20,10,-70);jp.add(fuji,cap)}
 const road=add(box(3,0.05,80,M('#8d6e63',.9)));const car=add(new THREE.Group());{const b=box(1.8,0.7,3.6,M('#e74c3c',.4));b.position.y=0.6;car.add(b)}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKaki=T('kaki rapat'),tLebar=T('kaki dibuka'),tKereta=T('kereta juga'),tTapi=T('tapi tunggu'),tJepang=T('jepang juga'),tWaktu=T('waktu jepang'),tIndo=T('indonesia melakukan'),tJadi=T('jadi rel');
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,tn,tr1);tn.position.x=0;tr1.position.set(0,0,-4+t*2);look([6,3,tr1.position.z+7],[0,1.2,tr1.position.z-3],1.0)},ov:t=>P('REL SEMPIT VS KECEPATAN',140,40,C.DARK,'#fff',fin(t,0.4))},
  {t0:tKaki-0.6,d3:(t,lt)=>{show(B.street,B.skySun,p1,p2);p1.position.set(-1.1,0,0.4);p2.position.set(1.1,0,0.4);p1.rotation.set(0,0,0.18*Math.sin(t*5));p2.rotation.set(0,0,t>tLebar?0.03*Math.sin(t*5):0);Bk.pose(p1,{lL:0,lR:0,aL:-0.4,aR:-0.4});Bk.pose(p2,{lL:0,lR:0,aL:-0.4,aR:-0.4});p2.userData.lL.rotation.z=-0.35;p2.userData.lR.rotation.z=0.35;Bk.expr(p1,'takut');Bk.expr(p2,'senang');look([0,1.6,6],[0,1.1,0.4],1.0)},
   ov:t=>{txt('KAKI RAPAT: GOYANG',W/2-420,860,44,'#ff6b6b',{a:fin(t,tKaki)});if(t>tLebar-.2)txt('KAKI LEBAR: STABIL',W/2+420,860,44,'#3ddc84',{a:fin(t,tLebar-.2)})}},
  {t0:tKereta,d3:(t,lt)=>{show(B.skySun,tn,tw,tr1,wh);tn.position.x=-3;tw.position.x=3;tr1.position.set(-3,0,2);wh.position.set(3,0,2);tr1.rotation.z=0.06*Math.sin(t*6);wh.rotation.z=0.01*Math.sin(t*6);look([0,3,12],[0,1.5,0],1.0)},ov:t=>P('MAKIN LEBAR REL, MAKIN STABIL SAAT NGEBUT & MENIKUNG',140,32,C.BLU,'#06121f',fin(t,tKereta+.2))},
  {t0:tTapi,d3:(t,lt)=>{tr1.rotation.z=0;wh.rotation.z=0;show(B.skySun,B.cloudsG,tn,tr1,jp);tn.position.x=0;tr1.position.set(0,0,-10+(t-tTapi)*2);look([7,4,tr1.position.z+9],[0,1.2,tr1.position.z-4],1.0)},ov:t=>{P('TAPI REL SEMPIT BUKAN SATU-SATUNYA ALASAN',140,34,C.YEL,'#111',fin(t,tTapi+.2));if(t>tJepang-.2)P('JEPANG: RIBUAN KM REL 1.067 MM JUGA',230,32,C.DARK,'#fff',fin(t,tJepang-.2))}},
  {t0:tWaktu,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tw,wh,jp);tw.position.x=0;wh.position.set(0,0,-20+(t-tWaktu)*10);look([8,5,wh.position.z+14],[0,1.4,wh.position.z-4],1.0)},ov:t=>P('SHINKANSEN: JALUR BARU, REL 1.435 MM',140,36,C.RED,'#fff',fin(t,tWaktu+.3))},
  {t0:tIndo,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tw,wh);tw.position.x=0;wh.position.set(0,0,-10+(t-tIndo)*10);look([-7,4,wh.position.z+12],[0,1.4,wh.position.z-4],1.0)},ov:t=>P('WHOOSH: REL LEBAR, JALUR BARU, TERPISAH',140,36,C.DARK,'#fff',fin(t,tIndo+.2))},
  {t0:tJadi,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,road,car);road.position.set(0,0.03,-10);car.position.set(0,0,-4+(t-tJadi)*0.8);car.rotation.y=0;look([3,2.5,car.position.z+7],[0,0.8,car.position.z-2],1.0)},ov:t=>P('JALAN KAMPUNG BUAT MOTOR: BISA DILEWATI, TAPI NGGAK BISA NGEBUT',140,30,C.YEL,'#111',fin(t,tJadi+.3))}
 ],capStyle:'bold',capY:950,clips:[]};
}
