// l04 bab 6 — penutup
import {makeLib} from '../lib.js';import {lineup} from '../lineup.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const L=makeLib(K);
 S.background=new THREE.Color('#2a2f38');sun.position.set(1.5,4,3);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-2,near:0.5,far:12});
 const room=L.room({wall:'#e3d6c2',win:false});const lu=lineup(K,L);const {items,fire}=lu.userData;
 const ph=[['minyak terbakar',0,'TUTUP, JANGAN DISIRAM'],['bau gas',1,'BUKA JENDELA, JANGAN SENTUH SAKLAR'],['colokan jangan',2,'JANGAN DITUMPUK'],['pemutih jangan',3,'JANGAN DICAMPUR'],['genset selalu',4,'SELALU DI LUAR']].map(([w,i,s])=>[T(w),i,s]);
 const tPola=T('lima salah'),tBagi=T('bagikan'),tJadi=WT(I('jadi di rumah'));
 const xs=[-1.8,-0.9,0,0.9,1.85];
 const scenes=[
  {t0:0,d3:(t,lt)=>{show(room,lu,fire);fire.userData.run(t,{k:0});items.forEach((s,i)=>{const hit=ph.find(p=>p[1]===i);const k=hit?ez((t-hit[0]+.1)/0.3)*(1-ez((t-hit[0]-1.6)/0.4)):0;s.scale.setScalar((i===2?1.6:1)*(1+0.25*k));s.position.y=0.8+0.08*k});look([0,1.9,3.6],[0,1.0,0],1.0)},
   ov:t=>{if(t<ph[0][0]-.3){pill('POLANYA SAMA',W/2,150,34,C.DARK,'#fff',fin(t,tPola));if(t>T('melawan')-.2)pill('KELIHATANNYA PRAKTIS, TAPI MELAWAN CARA KERJA API, GAS & LISTRIK',W/2,240,24,C.YEL,'#111',fin(t,T('melawan')-.2))}
    if(t<tBagi-.2)ph.forEach(([tm,i,s])=>{if(t>tm-.2){const a=fin(t,tm-.2);L.mark(true,W/2+xs[i]*360,270,26,a);pill(s,W/2+xs[i]*360,340+(i%2)*60,20,C.DARK,'#fff',a)}});
    if(t>tBagi-.2&&t<tJadi-.3)pill('BAGIKAN KE KELUARGA DI RUMAH',W/2,150,34,C.GRN,'#06210f',fin(t,tBagi-.2))}}
 ];
 return {scenes,cardAt:tJadi-.2,shift:0,card:['YANG PRAKTIS BELUM TENTU AMAN','TUTUP MINYAK • BUKA JENDELA • JANGAN TUMPUK COLOKAN','JANGAN CAMPUR PEMUTIH • GENSET DI LUAR'],clips:[]};
}
