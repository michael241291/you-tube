// l04 bab 0 — pembuka
import {makeLib} from '../lib.js';import {lineup} from '../lineup.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd,loadImg}=K;
 const L=makeLib(K);loadImg('p2165756',`/${K.EP}/img/p2165756.jpg`);
 S.background=new THREE.Color('#2a2f38');sun.position.set(1.5,4,3);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-2,near:0.5,far:12});
 const room=L.room({wall:'#e3d6c2',win:false});const lu=lineup(K,L);const {items,fire}=lu.userData;
 const marks=[['dapur',0],['tabung gas',1],['colokan listrik',2],['kamar mandi',3],['genset',4]].map(([w,i])=>[T(w),i]);
 const labs=['DAPUR','TABUNG GAS','COLOKAN','KAMAR MANDI','GENSET'];
 const tTapi=T('tapi justru'),tLima=T('di video'),tSatu=T('satu per'),tSiapa=T('siapa yang'),tKita=T('kita cari');
 const scenes=[
  {t0:0,photo:'p2165756',ov:t=>{pill('KEBIASAAN TURUN-TEMURUN',W/2,150,32,C.DARK,'#fff',fin(t,T('diajarkan')-.2))}},
  {t0:tTapi,d3:(t,lt)=>{show(room,lu,fire);fire.userData.run(t,{pos:[-1.66,0.98,0],k:0.6,h:0.3,r:0.08});items.forEach((s,i)=>{let k=0;marks.forEach(([tm,j])=>{if(j===i)k=Math.max(k,ez((t-tm+.1)/0.3)*(1-ez((t-tm-1.2)/0.4)))});s.scale.setScalar((i===2?1.6:1)*(1+0.25*k));s.position.y=0.8+0.08*k});look([0,1.9,3.6],[0,1.0,0],1.0)},
   ov:t=>{if(t<tLima)pill('JUSTRU BISA BIKIN CELAKA',W/2,150,34,C.RED,'#fff',fin(t,T('bikin celaka')-.2));if(t>tLima-.2&&t<tSiapa-.2){pill('5 SALAH KAPRAH DI RUMAH',W/2,150,50,C.DARK,'#fff',fin(t,tLima-.2));const xs=[-1.8,-0.9,0,0.9,1.85];marks.forEach(([tm,i])=>{if(t>tm-.2)pill(labs[i],W/2+xs[i]*360,270,26,C.YEL,'#111',fin(t,tm-.2))})}
    if(t>tSiapa-.2){pill('SIAPA YANG BENER?',W/2,160,56,C.DARK,'#fff',fin(t,tSiapa-.2));pill('KITA CARI INTINYA!',W/2,290,62,C.YEL,'#111',fin(t,tKita-.1))}}}
 ];
 return {scenes,clips:[]};
}
