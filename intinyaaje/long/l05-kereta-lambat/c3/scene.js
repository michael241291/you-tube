// l05 c3 — tikungan; Whoosh di jalur layang & terowongan
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const cur=L.curvyTrack([[0,30],[6,15],[-6,0],[6,-15],[-6,-30],[6,-45],[0,-60]]);const hl=L.hills(18,0,-15,80);
 const tr=L.trainSet(2);const via=L.viaduct(140,40,6),tw=L.track(1.435,140,40,{ballast:false});tw.position.y=6.3;const wh=L.whoosh(3);
 const tun=add(new THREE.Group());{const m=box(16,10,14,M('#6ab04c',.9));m.position.set(0,5,-55);const hole=box(3.6,4.4,0.2,M('#111'));hole.position.set(0,8.4,-47.9);tun.add(m,hole)}
 const arrows=add(new THREE.Group());for(let i=0;i<3;i++){const a=box(1.6,0.15,0.15,M('#e74c3c',.3,{emissive:'#e74c3c',emissiveIntensity:.6}));a.position.set(i*0.3,2+i*0.4,0);arrows.add(a)}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tPri=T('coba perhatikan'),tRel=T('rel lama'),tTaj=T('di tikungan'),tPakar=T('seorang pakar'),tKai=T('kai sendiri'),tLeng=T('bentuk lengkungnya'),tWh=T('whoosh beda'),tMahal=T('mahal');
 const ride=(t,sp=0.025)=>{const cv=cur.userData.curve;const u=(t*sp)%1;const p=cv.getPointAt(u),g=cv.getTangentAt(u);tr.position.set(p.x,0,p.z);tr.rotation.y=Math.atan2(g.x,g.z);return p};
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,cur,hl,tr);const p=ride(t);look([p.x+14,12,p.z+16],[p.x,0.5,p.z-2],1.0)},ov:t=>P('MASALAH 2: TIKUNGAN',140,42,C.DARK,'#fff',fin(t,0.3))},
  {t0:tPri,d3:(t,lt)=>{show(B.skySun,B.cloudsG,cur,hl,tr);const p=ride(t,0.012);look([p.x-8,4,p.z+6],[p.x,1.2,p.z-3],1.0)},ov:t=>P('JALUR PRIANGAN: MELIUK DI PINGGIR TEBING',140,34,C.GRN,'#06210f',fin(t,tPri+.3))},
  {t0:tTaj,d3:(t,lt)=>{show(B.skySun,B.cloudsG,cur,hl,tr,arrows);const p=ride(t,0.01);arrows.position.set(p.x+2,0,p.z);look([p.x,14,p.z+10],[p.x,0,p.z-2],1.0)},ov:t=>P('TIKUNGAN TAJAM: GAYA KE LUAR MAKIN BESAR → WAJIB PELAN',140,30,C.RED,'#fff',fin(t,tTaj+.2))},
  {t0:tPakar,d3:(t,lt)=>{show(B.skySun,B.cloudsG,cur,hl,tr);const p=ride(t,0.02);look([0,40,20],[0,0,-15],1.0)},ov:t=>{P('PAKAR: JALUR BERKELOK = NGGAK BISA FULL 120',140,32,C.DARK,'#fff',fin(t,tPakar+.2));if(t>tKai-.2)P('KAI: ADA RUAS KUAT 160 KM/JAM...',230,32,C.YEL,'#111',fin(t,tKai-.2));if(t>tLeng-.2)P('...TAPI LENGKUNGNYA BELUM IDEAL',320,32,C.RED,'#fff',fin(t,tLeng-.2))}},
  {t0:tWh,d3:(t,lt)=>{show(B.skySun,B.cloudsG,via,tw,wh,tun,hl);wh.position.set(0,6.3,30-(t-tWh)*14);wh.rotation.y=Math.PI;look([14,10,wh.position.z+6],[0,6,wh.position.z-10],1.0)},ov:t=>{P('WHOOSH: HAMPIR LURUS, JEMBATAN LAYANG & TEROWONGAN',140,32,C.BLU,'#06121f',fin(t,tWh+.3));if(t>tMahal-.2)P('MAHAL = HARGA DARI KECEPATAN',230,34,C.YEL,'#111',fin(t,tMahal-.2))}}
 ],capStyle:'bold',capY:950,clips:[]};
}
