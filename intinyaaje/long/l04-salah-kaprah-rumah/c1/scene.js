// l04 bab 1 — minyak wajan terbakar disiram air
import {makeLib} from '../lib.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd,loadImg}=K;
 const L=makeLib(K);const {o}=L;
 loadImg('p6899667',`/${K.EP}/img/p6899667.jpg`);
 S.background=new THREE.Color('#2a2f38');sun.position.set(1.5,3.5,2.5);Object.assign(sun.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:0.5,far:12});
 const room=L.room({wall:'#e3d3bb'});const ctr=L.counter(0,2.4);
 const cab=add(new THREE.Mesh(new THREE.BoxGeometry(1.6,0.6,0.4),L.M('#8b6a4c',.7)));cab.position.set(0.2,2.05,-1.38);cab.castShadow=true;
 const stove=add(L.stove());stove.position.set(0.25,0.9,-0.05);
 const wok=add(L.wok());wok.position.set(0.43,1.03,-0.05);
 const fire=L.fireFx(260);
 // gayung + tetes air
 const dip=add(new THREE.Group());const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.07,0.12,24,1,true),L.M('#2f8fe0',.5,0,{side:THREE.DoubleSide}));const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.3,8),L.M('#2f8fe0',.5));hd.rotation.z=Math.PI/2;hd.position.x=0.2;dip.add(cup,hd);
 const drops=L.cloud(40,'#3aa0ff',{size:0.018,op:.95});const steam=L.cloud(120,'#f4f7fb',{size:0.05,op:.55});const smoke=L.cloud(70,'#8a8f98',{size:0.05,op:.35});
 const lid=add(new THREE.Group());const ld=new THREE.Mesh(new THREE.CylinderGeometry(0.23,0.23,0.015,40),L.M('#c9ced6',.25,.8));const lk=new THREE.Mesh(new THREE.SphereGeometry(0.025,12,8),L.M('#222'));lk.position.y=0.02;lid.add(ld,lk);
 // potongan wajan (diagram) : dinding transparan + lapisan minyak + air di dasar
 const cut=add(new THREE.Group());{const xo=y=>0.3+0.12*(y/0.32),th=0.03;const sh=new THREE.Shape();sh.moveTo(-xo(0.32)-th,0.32);sh.lineTo(-0.3-th,-th);sh.lineTo(0.3+th,-th);sh.lineTo(xo(0.32)+th,0.32);sh.lineTo(xo(0.32),0.32);sh.lineTo(0.3,0);sh.lineTo(-0.3,0);sh.lineTo(-xo(0.32),0.32);sh.closePath();
  const wm=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.06,bevelEnabled:false}),L.M('#2a2c31',.4,.6));wm.position.z=-0.03;cut.add(wm);
  const os=new THREE.Shape();os.moveTo(-0.3,0.005);os.lineTo(0.3,0.005);os.lineTo(xo(0.24),0.24);os.lineTo(-xo(0.24),0.24);os.closePath();const oilL=new THREE.Mesh(new THREE.ExtrudeGeometry(os,{depth:0.04,bevelEnabled:false}),new THREE.MeshPhysicalMaterial({color:'#e8a21c',transparent:true,opacity:.8,roughness:.1,emissive:'#6a3d00',emissiveIntensity:.35}));oilL.position.z=-0.02;cut.add(oilL)}
 cut.position.set(0,1.0,0);
 const tMulai=T('lagi menggoreng'),tTerbakar=T('wajan terbakar'),tRefleks=T('refleks'),tTapi=T('tapi untuk'),tSuhu=T('minyak goreng yang'),tBerat=T('air lebih berat'),tDasar=T('di dasar'),tUap=T('berubah jadi'),tMekar=T('volumenya'),tLedak=T('meledak'),tHasil=T('hasilnya'),tBenar=T('yang benar'),tTutup=T('lalu tutup'),tOksi=T('api butuh'),tBiar=T('biarkan tertutup'),tCegah=T('dan pencegahannya'),tAsap=T('mulai berasap'),tJadi=WT(I('jadi minyak terbakar'));
 const WOK=[0.43,1.06,-0.05];
 const scene0=(t)=>{show(room,ctr,cab,stove,wok,fire,smoke,drops,steam,dip,lid);L.stoveFlame(stove,t,true,1);dip.visible=false;lid.visible=false;L.cloudRun(drops,()=>false);L.cloudRun(steam,()=>false);L.cloudRun(smoke,()=>false);fire.userData.run(t,{k:0})};
 const VW=()=>look([0.9,1.75,1.9],[0.3,1.15,-0.2],1.25);const VC=()=>look([0.75,1.55,1.05],[0.43,1.12,-0.05],1.25);
 const smokeRun=(t,k)=>L.cloudRun(smoke,(i,o)=>{const u=(t*0.25+rnd(i*3+1))%1;o.position.set(WOK[0]+(rnd(i*5)-.5)*0.25*(1+u),WOK[1]+u*0.9,WOK[2]+(rnd(i*7)-.5)*0.2);o.scale.setScalar(k*(0.6+u*2))});
 const scenes=[
  {t0:0,d3:(t,lt)=>{scene0(t);smokeRun(t,0.6);VW()},ov:t=>L.chapterTitle(t,0,1,'MINYAK TERBAKAR? SIRAM AIR')},
  {t0:tMulai,d3:(t,lt)=>{scene0(t);const k=ez((t-tTerbakar+.4)/1.2);smokeRun(t,1-k);fire.userData.run(t,{pos:WOK,k,h:0.45,r:0.12});VC()},ov:t=>{if(t>tTerbakar-.3)pill('MINYAK DI WAJAN TERBAKAR',W/2,150,34,C.RED,'#fff',fin(t,tTerbakar-.3))}},
  {t0:tRefleks,d3:(t,lt)=>{scene0(t);fire.userData.run(t,{pos:WOK,k:1,h:0.45,r:0.12});dip.visible=true;dip.position.set(0.75,1.55,0.15);dip.rotation.z=-0.3*ez((t-T('siram air')+.2)/0.6);VW()},ov:t=>{pill('REFLEKS: AMBIL GAYUNG, SIRAM AIR',W/2,150,32,C.DARK,'#fff',fin(t,tRefleks));if(t>tTapi-.2){pill('UNTUK MINYAK: BENCANA',W/2,240,34,C.RED,'#fff',fin(t,tTapi-.2));L.mark(false,W/2+330,240,32,fin(t,tTapi))}}},
  {t0:tSuhu,photo:'p6899667',ov:t=>{pill('MINYAK TERBAKAR: JAUH DI ATAS TITIK DIDIH AIR',W/2,150,30,C.DARK,'#fff',fin(t,tSuhu+.2));pill('AIR MENDIDIH: 100°C',W/2,240,32,C.BLU,'#06121f',fin(t,T('titik didih')-.2))}},
  {t0:tBerat,d3:(t,lt)=>{show(cut,drops);L.cloudRun(steam,()=>false);const tl=t-tBerat;L.cloudRun(drops,(i,o)=>{const d=cl((tl-0.6-i*0.04)/1.6);if(d<=0)return false;const x=(rnd(i*3+1)-.5)*0.5,z=0.035;o.position.set(x,lerp(0.62,0.025+rnd(i)*0.02,ez(d))+1.0,z);o.scale.setScalar(1.3)});look([0,1.2,1.2],[0,1.15,0],0.95)},ov:t=>{pill('AIR LEBIH BERAT DARI MINYAK',W/2,150,32,C.BLU,'#06121f',fin(t,tBerat+.1));if(t>T('tenggelam')-.3)pill('TENGGELAM KE DASAR WAJAN',W/2,240,32,C.DARK,'#fff',fin(t,T('tenggelam')-.3))}},
  {t0:tDasar,d3:(t,lt)=>{show(cut,drops,steam);const k=ez((t-tUap+.2)/1.0);L.cloudRun(drops,(i,o)=>{if(k>0.9)return false;const x=(rnd(i*3+1)-.5)*0.5,z=0.035;o.position.set(x,1.025+rnd(i)*0.02,z);o.scale.setScalar(1.3*(1-k))});
    L.cloudRun(steam,(i,o)=>{const u=((t-tUap)*0.6+rnd(i*3+1))%1;if(t<tUap-.2)return false;const x=(rnd(i*5+2)-.5)*0.5,z=0.04;o.position.set(x*(1+u*0.8),1.03+u*0.55,z);o.scale.setScalar(k*(0.4+u*1.6+(t>tMekar?0.6:0)))});look([0,1.2,1.2],[0,1.18,0],0.95)},ov:t=>{pill('AIR PANAS → JADI UAP SEKETIKA',W/2,150,32,C.DARK,'#fff',fin(t,tUap-.3));if(t>tMekar-.2)pill('MENGEMBANG > 1.000 KALI LIPAT',W/2,240,34,C.YEL,'#111',fin(t,tMekar-.2))}},
  {t0:tLedak,d3:(t,lt)=>{scene0(t);const b=ez(lt/0.5)*(1-0.4*ez((lt-3)/3));fire.userData.run(t,{pos:WOK,k:1.2,h:0.6,r:0.15,burst:b});L.cloudRun(steam,(i,o)=>{const u=(t*0.7+rnd(i*3+1))%1;o.position.set(WOK[0]+(rnd(i*5)-.5)*0.6*u,WOK[1]+u*1.0,WOK[2]+(rnd(i*7)-.5)*0.4*u);o.scale.setScalar(b*(0.5+u*1.5))});VW()},ov:t=>{pill('UAP MELEDAK, BAWA MINYAK TERBAKAR',W/2,150,30,C.RED,'#fff',fin(t,tLedak));if(t>tHasil-.2)pill('BOLA API BESAR',W/2,240,36,C.YEL,'#111',fin(t,tHasil-.2));if(t>T('menyambar')-.3)pill('BISA MENYAMBAR WAJAH, TANGAN, LEMARI',W/2,330,28,C.DARK,'#fff',fin(t,T('menyambar')-.3))}},
  {t0:tBenar,d3:(t,lt)=>{scene0(t);const off=t>T('matikan kompor')+.3;L.stoveFlame(stove,t,!off,1);const lk=ez((t-tTutup-0.3)/0.8);lid.visible=t>tTutup-.2;lid.position.set(WOK[0],lerp(1.5,1.17,lk),WOK[2]);const fk=t<tTutup?1:1-ez((t-tTutup-0.6)/(T('padam sendiri')-tTutup));fire.userData.run(t,{pos:WOK,k:Math.max(0,fk)*1,h:0.45*Math.max(0.2,fk),r:0.12});VC()},
   ov:t=>{pill('YANG BENAR',W/2,150,34,C.GRN,'#06210f',fin(t,tBenar));if(t>T('matikan kompor')-.2)pill('1. MATIKAN KOMPOR (KALAU AMAN)',W/2,240,30,C.DARK,'#fff',fin(t,T('matikan kompor')-.2));if(t>tTutup-.2)pill('2. TUTUP: TUTUP PANCI / KAIN BASAH DIPERAS',W/2,330,28,C.DARK,'#fff',fin(t,tTutup-.2));if(t>tOksi-.2)pill('API BUTUH OKSIGEN',W/2,420,32,C.YEL,'#111',fin(t,tOksi-.2))}},
  {t0:tBiar,d3:(t,lt)=>{scene0(t);L.stoveFlame(stove,t,false);lid.visible=true;lid.position.set(WOK[0],1.17,WOK[2]);VC()},ov:t=>{pill('BIARKAN TERTUTUP SAMPAI DINGIN',W/2,150,32,C.DARK,'#fff',fin(t,tBiar));if(t>T('buru-buru')-.2){pill('JANGAN BURU-BURU DIINTIP',W/2,240,32,C.RED,'#fff',fin(t,T('buru-buru')-.2))}}},
  {t0:tCegah,d3:(t,lt)=>{scene0(t);const s=ez((t-tAsap+.3)/0.8);smokeRun(t,0.4+1.2*s);const off=t>T('kecilkan')-.1;L.stoveFlame(stove,t,true,1);stove.userData.flames.forEach((f,i)=>{if(off&&i>=10)f.scale.y*=0.4});VC()},ov:t=>{pill('PENCEGAHAN: JANGAN TINGGALKAN WAJAN DI ATAS API',W/2,150,28,C.GRN,'#06210f',fin(t,tCegah+.3));if(t>tAsap-.2)pill('MINYAK BERASAP = TERLALU PANAS',W/2,240,32,C.YEL,'#111',fin(t,tAsap-.2));if(t>T('kecilkan')-.2)pill('KECILKAN / MATIKAN API',W/2,330,32,C.DARK,'#fff',fin(t,T('kecilkan')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{scene0(t);L.stoveFlame(stove,t,false);lid.visible=true;lid.position.set(WOK[0],1.17,WOK[2]);VW()}}
 ];
 return {scenes,cardAt:tJadi-.2,shift:0,card:['MINYAK TERBAKAR JANGAN DISIRAM AIR','AIR → UAP → BOLA API','TUTUP WAJAN, API KEHABISAN UDARA'],clips:[]};
}
