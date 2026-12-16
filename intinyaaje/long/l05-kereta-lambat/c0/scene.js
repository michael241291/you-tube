// l05 c0 — pembuka: Argo 120 vs Whoosh 350
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk;
 const tr=L.track(1.067,200,60),tw=L.track(1.435,200,60);tr.position.x=-3;tw.position.x=3;
 const argo=L.trainSet(3),wh=L.whoosh(3);argo.position.x=-3;wh.position.x=3;
 const hl=L.hills(14,0,-40,90);
 const a=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#c68642'})),b=add(Bk.person({shirt:'#6c5ce7',pants:'#636e72',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));
 const P=(s,x,y,sz,bg,fg,al)=>pill(s,x,y,sz,bg,fg,al);
 const tW=T('tapi dari'),tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tDi=T('di video');
 const race=(t)=>{argo.position.z=-10+t*3.3;wh.position.z=-10+t*9.7};
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,tr,argo,hl);argo.position.set(-3,0,-10+t*3.3);look([4,4,argo.position.z+12],[-3,1.2,argo.position.z],1.0)},ov:t=>P('ARGO: ± 120 KM/JAM',W/2,140,40,C.DARK,'#fff',fin(t,0.4))},
  {t0:tW,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tr,tw,argo,wh,hl);race(t-tW);look([5,3.5,wh.position.z+11],[0,1.4,wh.position.z-6],1.0)},ov:t=>{P('ARGO ± 120',W/2-300,140,38,C.DARK,'#fff',fin(t,tW));P('WHOOSH 350 KM/JAM',W/2+300,140,38,C.RED,'#fff',fin(t,tW+.4))}},
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,a);a.position.set(0,0,0.4);a.rotation.set(0,0.1,0);Bk.expr(a,'senang');Bk.pose(a,{aR:-1.5});look([0.8,1.6,4],[0,1.3,0.4],1.0)},ov:t=>P('KATA ORANG: KERETANYA TUA',W/2,140,38,C.BLU,'#06121f',fin(t,tKata))},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,b);b.position.set(0,0,0.4);b.rotation.set(0,-0.1,0);Bk.expr(b,'bingung');Bk.pose(b,{aR:-1.6});look([0.8,1.6,4],[0,1.3,0.4],1.0)},ov:t=>P('ADA JUGA: MASINISNYA KURANG BERANI',W/2,140,36,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,a,b);a.position.set(-0.8,0,0.4);a.rotation.set(0,0.6,0);b.position.set(0.8,0,0.4);b.rotation.set(0,-0.6,0);Bk.pose(a,{});Bk.pose(b,{});Bk.expr(a,'bingung');Bk.expr(b,'bingung');Bk.idle(a,t);Bk.idle(b,t,2);look([0,1.6,5],[0,1.2,0.4],1.0)},
   ov:t=>{P('SIAPA YANG BENER?',W/2,170,58,C.DARK,'#fff',fin(t,tSiapa));P('KITA CARI INTINYA.',W/2,270,62,C.YEL,'#111',fin(t,T('kita cari')-.1))}},
  {t0:tDi,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tr,argo,hl);argo.position.set(-3,0,-20+(t-tDi)*3);look([8,9,argo.position.z+16],[-3,0.5,argo.position.z-6],1.0)}}
 ],capStyle:'bold',capY:950,clips:[]};
}
