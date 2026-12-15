// l05 c4 — perlintasan sebidang & jarak rem
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H}=K;
 const L=makeLib(K),B=L.B,Bk=L.Bk,M=L.M,box=L.box;
 const tr=L.track(1.067,260,130),ts=L.trainSet(3);const cx=L.crossing();cx.rotation.y=Math.PI/2;
 const riders=[];for(let i=0;i<3;i++){const m=add(L.B.moto(['#0984e3','#e17055','#00b894'][i]));const p=add(Bk.person({shirt:['#fdcb6e','#6c5ce7','#d63031'][i],pants:'#2d3436',hair:'#111',hairStyle:'short',skin:'#c68642',hat:'helmet'}));riders.push([m,p])}
 const map=add(new THREE.Group());{const j=box(14,0.3,4,M('#78e08f',.9));j.position.set(0,0,-60);const s=box(5,0.3,14,M('#78e08f',.9));s.position.set(-14,0,-62);map.add(j,s)}
 const dots=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.12,6,5),new THREE.MeshBasicMaterial({color:'#e74c3c'}),220));
 const via=L.viaduct(140,40,6),tw=L.track(1.435,140,40,{ballast:false});tw.position.set(30,6.3,0);via.position.x=30;const wh=L.whoosh(3);
 const marker=add(new THREE.Group());{const p=box(0.15,2.2,0.15,M('#2d3436'));p.position.y=1.1;const f=box(1.4,0.7,0.05,M('#e74c3c',.4,{emissive:'#e74c3c',emissiveIntensity:.4}));f.position.set(0.7,1.9,0);marker.add(p,f)}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tData=T('menurut data'),tLiar=T('seribu delapan puluh'),tTak=T('tidak dijaga'),tBayang=T('coba bayangkan'),tRem=T('sekarang ingat'),tSer=T('di seratus dua'),tMakin=T('makin kencang'),tDel=T('delapan puluh persen'),tJadi=T('jadi menaikkan'),tWh=T('whoosh nggak');
 const placeRiders=(t,stop)=>riders.forEach(([m,p],i)=>{const x=-6-i*2.2+(stop?0:Math.min(0,(t%6)*2-4));m.position.set(x,0,1.2-i*0.1);m.rotation.set(0,Math.PI/2,0);p.position.set(x-0.15,0.17,1.2-i*0.1);p.rotation.set(0,Math.PI/2,0);Bk.pose(p,{lL:-1.4,lR:-1.4,aL:-1.2,aR:-1.2});Bk.expr(p,'normal')});
 const o=L.o;
 return {scenes:[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,tr,cx,...riders.flat());B.street.position.set(0,0,-14);cx.position.set(0,0,1);cx.userData.arm.rotation.z=1.4;placeRiders(t,false);look([9,5,9],[-1,0.8,0],1.0)},ov:t=>P('MASALAH 3: PERLINTASAN SEBIDANG',140,40,C.DARK,'#fff',fin(t,0.3))},
  {t0:tData,d3:(t,lt)=>{S.background=new THREE.Color('#1e2a38');show(map,dots);const k=ez(cl((t-tData)/2.5));for(let i=0;i<220;i++){const onJ=i<160;o.position.set(onJ?-6.5+L.o.position.x*0+((i*37)%130)/10:-15.8+((i*13)%30)/10,0.3,onJ?-60.8+((i*7)%16)/10:-68+((i*11)%120)/10);o.scale.setScalar(i<k*220?1:0);o.updateMatrix();dots.setMatrixAt(i,o.matrix)}dots.instanceMatrix.needsUpdate=true;look([-4,16,-50],[-4,0,-62],1.0)},
   ov:t=>{txt('3.888 PERLINTASAN SEBIDANG',W/2,170,64,'#fff',{a:fin(t,tData+.6)});txt('JAWA & SUMATRA · DATA KAI 2026',W/2,250,34,'#dfe6e9',{a:fin(t,tData+.8)});if(t>tLiar-.2)P('1.089 LIAR',W/2,860-0,40,C.RED,'#fff',fin(t,tLiar-.2));if(t>tTak-.2)P('1.776 TIDAK DIJAGA',W/2,780,40,C.YEL,'#111',fin(t,tTak-.2))}},
  {t0:tBayang,d3:(t,lt)=>{S.background=null;show(B.street,B.skySun,B.cloudsG,tr,ts,cx,...riders.flat());ts.position.set(0,0,-40+(t-tBayang)*8);cx.userData.arm.rotation.z=0;placeRiders(t,true);look([10,4,6],[0,1,-6],1.0)},ov:t=>P('MOTOR, MOBIL, ORANG BISA MUNCUL TIBA-TIBA',140,34,C.DARK,'#fff',fin(t,tBayang+.3))},
  {t0:tRem,d3:(t,lt)=>{show(B.skySun,B.cloudsG,tr,ts,marker);const k=ez(cl((t-tRem-0.5)/2.5));const stopZ=t<tSer?-55:-90;ts.position.set(0,0,lerp(30,stopZ+5.3,k));marker.position.set(2,0,stopZ);look([16,22,lerp(20,stopZ,0.5)],[0,0,lerp(20,stopZ,0.5)-8],1.0)},
   ov:t=>{P(t<tSer?'100 KM/JAM → ± 500 M BARU BERHENTI':'120 KM/JAM → ± 860 M',140,40,C.RED,'#fff',fin(t,tRem+.3));if(t>tMakin-.2)P('MAKIN KENCANG = MAKIN BAHAYA DI PERLINTASAN',230,32,C.YEL,'#111',fin(t,tMakin-.2))}},
  {t0:tDel,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,tr,cx);cx.userData.arm.rotation.z=1.4;look([6,3,7],[0,0.8,0.5],1.0)},ov:t=>{txt('± 80%',W/2,250,120,'#ff6b6b',{a:fin(t,tDel)});txt('KECELAKAAN PERLINTASAN DI TITIK TAK DIJAGA (KAI)',W/2,340,34,'#fff',{a:fin(t,tDel+.3)})}},
  {t0:tJadi,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,tr,ts,cx);ts.position.set(0,0,-30+(t-tJadi)*12);cx.userData.arm.rotation.z=0;look([9,5,8],[0,1,-3],1.0)},ov:t=>P('NAIK KECEPATAN DI JALUR PENUH PERLINTASAN = NAIK RISIKO',140,30,C.RED,'#fff',fin(t,tJadi+.3))},
  {t0:tWh,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,via,tw,wh);wh.position.set(30,6.3,-20+(t-tWh)*14);look([44,9,wh.position.z+12],[30,6,wh.position.z-6],1.0)},ov:t=>{txt('WHOOSH: 0 PALANG PINTU',W/2,300,80,'#fff',{a:fin(t,tWh)});txt('SELURUH JALUR TERPISAH DARI JALAN RAYA',W/2,400,38,'#f1c40f',{a:fin(t,tWh+.4)})}}
 ],capStyle:'bold',capY:950,clips:[]};
}
