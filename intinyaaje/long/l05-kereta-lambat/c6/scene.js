// l05 c6 — kenapa nggak dilebarin
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const tn=L.track(1.067,120,40),gN=L.gaugeBar(1.067,'#00cec9'),gW=L.gaugeBar(1.435,'#f1c40f');
 const bridge=add(new THREE.Group());{const d=box(4,0.5,20,M('#636e72',.7));d.position.set(0,4,0);for(const z of [-8,0,8]){const p=box(0.8,4,0.8,M('#b2bec3'));p.position.set(0,2,z);bridge.add(p)}bridge.add(d);const r=box(4,0.05,20,M('#0984e3',.3));r.position.y=0.02;bridge.add(r)}bridge.position.set(0,0,-60);
 const tun=add(new THREE.Group());{const m=box(14,8,10,M('#6ab04c',.9));m.position.set(0,4,-90);const h=box(3,3.8,0.2,M('#111'));h.position.set(0,1.9,-84.9);tun.add(m,h)}
 const st=L.station();const fleet=L.trainSet(4),fleet2=L.trainSet(3,{col:'#2d3436',stripe:'#f1c40f',freight:true});
 const crowd=Bk.crowd?Bk.crowd(30,3.2,-6,6,8):null;
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tBukan=T('bukan cuma'),tJem=T('jembatan'),tRat=T('ratusan lokomotif'),tSel=T('dan selama'),tJep=T('jepang menghadapi'),tPil=T('pilihan indonesia');
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,tn,gN,gW);gN.position.set(0,0.35,2);gW.position.set(0,0.6,2);gW.scale.x=lerp(0.74,1,ez(cl((t-0.8)/1.2)));look([0,2.2,5.5],[0,0.3,1],1.0)},ov:t=>P('KENAPA NGGAK DILEBARIN AJA?',140,42,C.DARK,'#fff',fin(t,0.3))},
  {t0:tBukan,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tn);look([4,6,10],[0,0,-4],1.0)},ov:t=>P('SEMUA BANTALAN REL HARUS DIGANTI',140,36,C.YEL,'#111',fin(t,tBukan+.3))},
  {t0:tJem,d3:(t,lt)=>{show(B.skySun,B.cloudsG,bridge,tun,st,tn);look([16,10,-40],[0,2,-70],1.0)},ov:t=>P('JEMBATAN, TEROWONGAN, PERON: DIBANGUN UNTUK UKURAN SEKARANG',140,30,C.DARK,'#fff',fin(t,tJem+.2))},
  {t0:tRat,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tn,fleet,fleet2);fleet.position.set(0,0,10);fleet2.position.set(4,0,10);look([12,7,18],[2,1,-4],1.0)},ov:t=>P('RATUSAN LOKOMOTIF & RIBUAN KERETA: RODANYA 1.067 MM',140,32,C.RED,'#fff',fin(t,tRat+.3))},
  {t0:tSel,d3:(t,lt)=>{const list=[B.skySun,B.cloudsG,tn,st];if(crowd)list.push(crowd);show(...list);look([10,5,8],[2,1,-6],1.0)},ov:t=>P('JUTAAN PENUMPANG TETAP HARUS TERANGKUT',140,36,C.BLU,'#06121f',fin(t,tSel+.3))},
  {t0:tJep,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tn,gN);gN.position.set(0,0.35,2);look([2.5,2.4,6],[0,0.3,0.5],1.0)},ov:t=>P('JEPANG: JARINGAN LAMA DIBIARKAN, KERETA CEPAT DI JALUR BARU',140,30,C.YEL,'#111',fin(t,tJep+.3))},
  {t0:tPil,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tn,fleet);fleet.position.set(0,0,-10+(t-tPil)*5);look([8,4,fleet.position.z+10],[0,1.2,fleet.position.z-4],1.0)},ov:t=>P('REL LAMA DIPERBAIKI · KECEPATAN SUPER DI JALUR BARU',140,32,C.GRN,'#06210f',fin(t,tPil+.3))}
 ],capStyle:'bold',capY:950,clips:[]};
}
