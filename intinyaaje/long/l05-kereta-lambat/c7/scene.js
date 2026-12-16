// l05 c7 — vonis + INTINYA
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const tr=L.track(1.067,200,60),tw=L.track(1.435,200,60,{ballast:false}),via=L.viaduct(200,60,6);tr.position.x=-4;tw.position.set(6,6.3,0);via.position.x=6;
 const argo=L.trainSet(3),wh=L.whoosh(3);argo.position.x=-4;const cx=L.crossing();cx.rotation.y=Math.PI/2;cx.position.set(-4,0,4);
 const rider=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#111',hairStyle:'short',skin:'#c68642',hat:'helmet'})),mtr=add(B.moto('#0984e3'));
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tBukan=T('bukan keretanya'),tWh=T('whoosh bisa'),tInti=T('intinya'),tBuat=T('dan buat'),tPal=T('palang turun'),tKalau=T('kalau kamu');
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,tr,argo);argo.position.set(-4,0,-10+t*4);look([4,4,argo.position.z+12],[-4,1.2,argo.position.z-4],1.0)},ov:t=>{P('JADI SIAPA YANG BENER?',170,56,C.DARK,'#fff',fin(t,0.2))}},
  {t0:tBukan,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tr,argo,cx);argo.position.set(-4,0,-45+(t-tBukan)*3);cx.userData.arm.rotation.z=0;look([8,7,14],[-4,1,-6],1.0)},ov:t=>P('REL SEMPIT · TIKUNGAN · RIBUAN PERLINTASAN · REL DIPAKAI BARENG',140,28,C.DARK,'#fff',fin(t,tBukan+1))},
  {t0:tWh,d3:(t,lt)=>{show(B.skySun,B.cloudsG,via,tw,wh,tr,argo);wh.position.set(6,6.3,-30+(t-tWh)*14);argo.position.set(-4,0,-30+(t-tWh)*5);look([20,10,wh.position.z+10],[2,3,wh.position.z-8],1.0)},ov:t=>P('WHOOSH: REL LEBAR · HAMPIR LURUS · TANPA PERLINTASAN',140,32,C.RED,'#fff',fin(t,tWh+.4)*cl((tInti-.2-t)/.3))},
  {t0:tBuat,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,tr,cx,rider,mtr,argo);B.street.position.set(0,0,-14);const k=ez(cl((t-tPal+0.3)/0.8));cx.userData.arm.rotation.z=lerp(1.4,0,k);mtr.position.set(-9,0,4.2);mtr.rotation.set(0,Math.PI/2,0);rider.position.set(-9.15,0.17,4.2);rider.rotation.set(0,Math.PI/2,0);Bk.pose(rider,{lL:-1.4,lR:-1.4,aL:-1.2,aR:-1.2});Bk.expr(rider,'senang');argo.position.set(-4,0,-60+(t-tBuat)*6);look([-2,3,12],[-6,1,2],1.0)},
   ov:t=>{P('100 KM/JAM BUTUH ± 500 M BUAT BERHENTI',410,36,C.YEL,'#111',fin(t,tBuat+.6));if(t>tPal-.2)P('PALANG TURUN, BERHENTI',495,40,C.GRN,'#06210f',fin(t,tPal-.2))}},
  {t0:tKalau,d3:(t,lt)=>{show(B.skySun,B.cloudsG,via,tw,wh,tr,argo);wh.position.set(6,6.3,-10+(t-tKalau)*10);argo.position.set(-4,0,-10+(t-tKalau)*4);look([1,4,22],[1,3,0],1.0)},ov:t=>P('KAMU PILIH YANG MANA? TULIS DI KOMENTAR',410,36,C.BLU,'#06121f',fin(t,tKalau+.4))}
 ],capStyle:'bold',capY:950,cardAt:tInti-.2,shift:0,card:['KECEPATAN KERETA DIBANGUN DI RELNYA','REL SEMPIT · TIKUNGAN · PERLINTASAN · REL BARENG','WHOOSH CEPAT KARENA JALURNYA BARU'],clips:[]};
}
