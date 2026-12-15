// l05 c5 — rel dipakai bareng, jalur tunggal, KAI naikkan kecepatan lewat prasarana
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const t1=L.track(1.067,200,60),t2=L.track(1.067,200,60);t2.position.x=4;
 const argo=L.trainSet(3),barang=L.trainSet(4,{col:'#2d3436',stripe:'#f1c40f',freight:true}),lokal=L.trainSet(2,{col:'#fdcb6e',stripe:'#d63031'});
 const st=L.station();
 const bars=add(new THREE.Group());const bs=[80,100,120].map((v,i)=>{const b=box(1.4,1,1,M(['#b2bec3','#74b9ff','#00b894'][i],.4));b.position.x=(i-1)*2.2;bars.add(b);return b});bars.position.set(0,0,-40);
 const crew=add(Bk.person({shirt:'#e67e22',pants:'#2d3436',hair:'#111',hairStyle:'short',skin:'#c68642',hat:'helmet'}));
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tDi=T('di jalur'),tTung=T('di beberapa'),tTapi=T('tapi jangan'),tKai=T('kai mencatat'),tCara=T('caranya bukan'),tMereka=T('mereka membangun'),tBukti=T('ini bukti');
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.skySun,B.cloudsG,t1,argo);argo.position.set(0,0,-10+t*4);look([8,4,argo.position.z+10],[0,1.2,argo.position.z-4],1.0)},ov:t=>P('MASALAH 4: RELNYA DIPAKAI RAME-RAME',140,40,C.DARK,'#fff',fin(t,0.3))},
  {t0:tDi,d3:(t,lt)=>{show(B.skySun,B.cloudsG,t1,argo,lokal,barang);const u=t-tDi;argo.position.set(0,0,30+u*3);lokal.position.set(0,0,-5+u*2);barang.position.set(0,0,-45+u*1);look([14,9,6],[0,1,-10],1.0)},ov:t=>P('JARAK JAUH + LOKAL + BARANG DI REL YANG SAMA',140,34,C.YEL,'#111',fin(t,tDi+.3))},
  {t0:tTung,d3:(t,lt)=>{show(B.skySun,B.cloudsG,t1,st,argo,barang);const u=t-tTung;barang.position.set(0,0,-30+Math.min(u*3,25));argo.position.set(0,0,60-Math.min(u*2,8));argo.rotation.y=Math.PI;look([12,10,30],[0,1,10],1.0)},ov:t=>P('JALUR TUNGGAL: HARUS GANTIAN, NUNGGU BERSILANG DI STASIUN',140,30,C.RED,'#fff',fin(t,tTung+.3))},
  {t0:tTapi,d3:(t,lt)=>{argo.rotation.y=0;S.background=new THREE.Color('#1e2a38');show(bars);const vals=[80,100,120];bs.forEach((b,i)=>{const k=ez(cl((t-tKai-0.6-i*0.6)/0.6));b.scale.y=Math.max(0.01,k*vals[i]/30);b.position.y=b.scale.y/2});look([0,2.6,-31],[0,2,-40],1.0)},
   ov:t=>{P('KECEPATAN KERETA DI JAWA (KAI)',140,38,C.DARK,'#fff',fin(t,tTapi+.3));['2020: 80','100','2023: 120'].forEach((s,i)=>{if(t>tKai+0.6+i*0.6)txt(s+' KM/JAM',W/2+(i-1)*360,880,36,'#fff',{a:fin(t,tKai+0.6+i*0.6)})})}},
  {t0:tCara,d3:(t,lt)=>{S.background=null;show(B.skySun,B.cloudsG,t1,t2,crew,argo);crew.position.set(2,0,2);crew.rotation.set(0,-0.6,0);Bk.pose(crew,{aR:-1.2+0.4*Math.sin(t*6)});Bk.expr(crew,'senang');argo.position.set(4,0,-20+(t-tCara)*5);look([9,4,9],[2,1,-2],1.0)},
   ov:t=>{P('BUKAN GANTI LOKOMOTIF',140,38,C.RED,'#fff',fin(t,tCara+.2));if(t>tMereka-.2)P('JALUR GANDA · REL LEBIH BAIK · SINYAL · LENGKUNG DIRAPIKAN',230,30,C.GRN,'#06210f',fin(t,tMereka-.2))}},
  {t0:tBukti,d3:(t,lt)=>{show(B.skySun,B.cloudsG,t1,t2,argo);argo.position.set(4,0,-20+(t-tBukti)*8);look([12,5,argo.position.z+12],[4,1,argo.position.z-4],1.0)},ov:t=>P('YANG BIKIN KENCANG: JALURNYA, BUKAN KERETANYA',140,36,C.YEL,'#111',fin(t,tBukti+.3))}
 ],capStyle:'bold',capY:950,clips:[]};
}
