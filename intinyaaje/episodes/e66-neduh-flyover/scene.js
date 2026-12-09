// e66 Neduh di kolong flyover cuma sebentar? — makan lajur, antrean mendadak di jalan licin, yang paling belakang paling berisiko
import {makeB10} from '/episodes/_shared/b10.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const B=makeB10(K);const M=B.M;
 S.background=new THREE.Color('#5d6877');S.fog=new THREE.Fog('#5d6877',14,40);sun.intensity=1.0;sun.position.set(-3,8,5);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:0.5,far:30});
 const hemi=new THREE.HemisphereLight('#c3cede','#33402f',0.7);S.add(hemi);
 const road=B.road(7,80);const rain=B.rain(900,14,30);
 // flyover: dek + tiang (melintang di atas jalan)
 const fly=add(new THREE.Group());{const d=new THREE.Mesh(new THREE.BoxGeometry(16,0.6,4.5),M('#a7aab0',.8));d.position.y=4.2;fly.add(d);const rail=new THREE.Mesh(new THREE.BoxGeometry(16,0.4,0.15),M('#c9ccd1',.7));rail.position.set(0,4.7,2.2);fly.add(rail);const r2=rail.clone();r2.position.z=-2.2;fly.add(r2);
  for(const x of [-4.5,4.5])for(const z of [-1.4,1.4]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.8,4.0,0.8),M('#9a9da3',.85));p.position.set(x,2.0,z);fly.add(p)}fly.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;m.material=m.material.clone();m.material.transparent=true}})}
 const deckOp=a=>fly.traverse(m=>{if(m.isMesh){m.material.opacity=a;m.material.depthWrite=a>0.9}});
 // bayangan kering di bawah dek
 const dry=add(new THREE.Mesh(new THREE.PlaneGeometry(7,4.4),M('#3c4047',.6)));dry.rotation.x=-Math.PI/2;dry.position.y=0.006;
 // motor-motor neduh (lajur kiri, x -1.75)
 const NM=9;const motos=[];const riders=[];const cols=['#1e5fa8','#d35400','#2c3e50','#8e44ad','#16a085','#c0392b','#7f8c8d','#f39c12','#27ae60'];
 for(let i=0;i<NM;i++){const m=add(B.moto(cols[i]));motos.push(m);const p=add(B.person(['#e74c3c','#3498db','#2ecc71','#f1c40f','#9b59b6','#e67e22','#1abc9c','#34495e','#ecf0f1'][i]));p.scale.setScalar(0.85);riders.push(p)}
 const MPOS=i=>[-1.2-(i%3)*0.75,0,-1.6+Math.floor(i/3)*1.3];
 function parkAll(k=1,t=0){motos.forEach((m,i)=>{const [x,y,z]=MPOS(i);const kk=cl(k*NM-i);m.visible=kk>0;m.position.set(x,0,z+ (1-kk)*8);m.rotation.y=Math.PI+0.2*(rnd(i)-.5);B.lights(m,t,{tail:1});const r=riders[i];r.visible=kk>0;r.position.set(x+0.45,0,z+(1-kk)*8+0.1);r.rotation.y=Math.PI*0.5+rnd(i*3)})}
 const car=add(B.car('#ecf0f1'));const truck=add(B.car('#c0392b'));truck.scale.set(1.2,1.4,1.5);
 const laneHi=add(new THREE.Mesh(new THREE.PlaneGeometry(3.5,10),new THREE.MeshBasicMaterial({color:'#ff3b30',transparent:true,opacity:0,depthWrite:false})));laneHi.rotation.x=-Math.PI/2;laneHi.position.set(-1.75,0.012,0.5);
 const ringLast=add(new THREE.Mesh(new THREE.RingGeometry(0.6,0.75,48),new THREE.MeshBasicMaterial({color:'#ff3b30',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide})));ringLast.rotation.x=-Math.PI/2;
 const tKata=T('katanya'),tSiapa=T('siapa yang'),tKol=T('kolong flyover itu'),tMotor=T('motor yang'),tMasalah=T('masalahnya'),tYang=T('yang paling'),tDan=T('dan ternyata'),tJadi=WT(I('jadi bawa')),tSoal=T('soalnya begitu');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const base=(t)=>{deckOp(1);show(road,rain,fly,dry,...motos,...riders,car,truck,laneHi,ringLast);rain.userData.run(t,0,4,0,1.8);laneHi.material.opacity=0;ringLast.material.opacity=0;car.visible=false;truck.visible=false};
 // mobil datang dari belakang (z besar -> kecil), rem mendadak
 function approach(v,t,t0,{x=-1.75,from=26,stopZ=4.0,dur=1.6}={}){v.visible=true;const u=ez(cl((t-t0)/dur));v.position.set(x,0,lerp(from,stopZ,u));v.rotation.y=Math.PI;B.lights(v,t,{tail:u>0.6?1.6:0.6,head:1})}
 const VW=(f=1.4)=>look([3.5,3.0,12],[-0.8,1.2,0],f);
 const shake=(k,t)=>{if(k>0){cam.position.x+=Math.sin(t*61)*0.04*k;cam.position.y+=Math.cos(t*47)*0.04*k}};
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{base(t);parkAll(1,t);approach(car,t,0.2,{dur:1.5,stopZ:4.2});look([2.5,2.2,10],[-1.2,1.0,1],lerp(1.25,1.45,ez(t/3)));shake(t>1.5&&t<1.9?1:0,t)}},
  {t0:tKata,d3:(t,lt)=>{base(t);parkAll(1,t);look([-0.2,1.6,4.5],[-1.6,0.6,-0.5],1.5)},ov:t=>{P('KATANYA: CUMA SEBENTAR',520,32,C.DARK,'#fff',fin(t,tKata));if(t>T('nggak ganggu')-.2)P('NGGAK GANGGU SIAPA-SIAPA',610,30,C.GRN,'#06210f',fin(t,T('nggak ganggu')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{base(t);parkAll(1,t);VW(1.6)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tKol,d3:(t,lt)=>{base(t);deckOp(0.18);parkAll(ez(lt/1.2),t);look([0.5,14,6],[0,0,0],1.4)},ov:t=>{P('KOLONG FLYOVER = BADAN JALAN',520,30,C.DARK,'#fff',fin(t,tKol+.2))}},
  {t0:tMotor,d3:(t,lt)=>{base(t);deckOp(0.18);parkAll(1,t);laneHi.material.opacity=0.35*fin(t,T('satu lajur')-.2);look([0.5,14,6],[0,0,0],1.4)},ov:t=>{if(t>T('satu lajur')-.2)P('1 LAJUR HILANG',520,36,C.RED,'#fff',fin(t,T('satu lajur')-.2));if(t>T('menyempit')-.2)P('JALAN MENYEMPIT',610,32,C.YEL,'#111',fin(t,T('menyempit')-.2))}},
  {t0:tMasalah,d3:(t,lt)=>{base(t);parkAll(1,t);approach(truck,t,T('mobil dari')-0.2,{dur:1.8,stopZ:4.6});look([2.5,1.6,14],[-1.5,0.8,3],1.4);shake(t>T('antrean')&&t<T('antrean')+0.4?1:0,t)},ov:t=>{P('MASALAHNYA BELUM SELESAI',520,30,C.RED,'#fff',fin(t,tMasalah));if(t>T('licin')-.2)P('JALAN LICIN',610,32,C.DARK,'#fff',fin(t,T('licin')-.2));if(t>T('jarak pandang')-.2)P('JARAK PANDANG PENDEK',700,30,C.DARK,'#fff',fin(t,T('jarak pandang')-.2))}},
  {t0:tYang,d3:(t,lt)=>{base(t);parkAll(1,t);const [x,,z]=MPOS(NM-1);ringLast.position.set(x,0.02,z);ringLast.material.opacity=0.8*(0.6+0.4*Math.sin(t*8));approach(truck,t,tYang+0.4,{dur:1.4,stopZ:z+2.2,x:x});look([1.5,2.2,9],[x,0.6,z],1.5)},ov:t=>{if(t>T('paling belakang')-.2)P('YANG PALING BELAKANG',520,32,C.RED,'#fff',fin(t,T('paling belakang')-.2))}},
  {t0:tDan,d3:(t,lt)=>{base(t);parkAll(1,t);look([-0.2,1.6,4.5],[-1.6,0.6,-0.5],1.6)},ov:t=>{P('DAN TERNYATA…',520,32,C.DARK,'#fff',fin(t,tDan));if(t>T('menilang')-.3)P('BISA DITILANG POLISI',610,34,C.RED,'#fff',fin(t,T('menilang')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);parkAll(t<tSoal?1-ez(lt/1.5):ez((t-tSoal)/1.6),t);VW(1.55)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['BAWA JAS HUJAN DI JOK','MENEPI DI SPBU / RUKO','JANGAN NEDUH DI KOLONG FLYOVER'],hook:{lines:['HUJAN TURUN,','NEDUH DI KOLONG FLYOVER?'],t1:tKata},clips:[]};
}
