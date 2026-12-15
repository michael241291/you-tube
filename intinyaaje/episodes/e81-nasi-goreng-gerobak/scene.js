// e81 — Nasi goreng gerobak kok lebih enak? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const abang=add(Bk.person({shirt:'#d63031',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#a0673e',hat:'cap'}));
 const beli=add(Bk.person({shirt:'#0984e3',pants:'#636e72',hair:'#2c1b10',hairStyle:'spiky',skin:'#e0ac69'}));
 const ibu=add(Bk.person({shirt:'#fd79a8',pants:'#6d4c41',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}));
 const mkWok=(r=0.42)=>{const g=new THREE.Group();const w=new THREE.Mesh(new THREE.SphereGeometry(r,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#2d3436',.4,{metalness:.6,side:THREE.DoubleSide}));const h=box(0.4,0.05,0.05,M('#6d4c41'));h.position.set(r+0.18,0,0);g.add(w,h);return g};
 const mkStove=(big)=>{const g=new THREE.Group();const b=box(big?0.9:0.6,big?0.8:0.15,big?0.9:0.5,M(big?'#636e72':'#dfe6e9',.4));b.position.y=big?0.4:0.075;g.add(b);return g};
 const cart=add(new THREE.Group());{const b=box(1.6,0.9,0.8,M('#fdcb6e',.6));b.position.y=0.45;cart.add(b);const st=mkStove(true);st.position.set(0.9,0,0);cart.add(st);const wk=mkWok();wk.position.set(0.9,1.25,0);cart.add(wk);cart.userData.wok=wk;
  const roof=box(2.2,0.06,1.1,M('#e17055',.7));roof.position.set(0.3,2.2,0);cart.add(roof);for(const x of [-0.6,1.3]){const p=box(0.05,1.3,0.05,M('#636e72'));p.position.set(x,1.55,0.45);cart.add(p)}
  const lamp=new THREE.PointLight('#ffd27a',2.2,6);lamp.position.set(0.3,2,0.4);cart.add(lamp)}cart.position.set(0,0,0);
 const fire=B.burst(80,'#ff7f00',0.06),fire2=B.burst(40,'#ffd32a',0.05),smallFire=B.burst(25,'#0984e3',0.035),rice=B.burst(50,'#fff3d6',0.03),steam=B.burst(30,'#ffffff',0.06);
 // dapur rumah (z=-20): kompor kecil vs kompor besar
 const homeSt=add(mkStove(false)),homeWok=add(mkWok(0.3)),bigSt=add(mkStove(true)),bigWok=add(mkWok(0.42));
 const fridge=add(new THREE.Group());{const b=box(0.9,1.8,0.7,M('#ecf0f1',.3));b.position.y=0.9;const d=box(0.04,0.5,0.05,M('#b2bec3'));d.position.set(0.35,1.2,0.36);fridge.add(b,d)}
 const bowl=add(new THREE.Group());{const bw=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.14,0.14,20),M('#ffffff',.3));const rc=new THREE.Mesh(new THREE.SphereGeometry(0.2,16,10,0,Math.PI*2,0,Math.PI/2),M('#fff8e7',.8));rc.position.y=0.05;bowl.add(bw,rc)}
 const grains=add(new THREE.Group());for(let i=0;i<24;i++){const g=new THREE.Mesh(new THREE.CapsuleGeometry(0.03,0.07,4,8),M('#fff8e7',.6));g.position.set((i%6)*0.13-0.33,Math.floor(i/6)*0.1,0);g.rotation.z=i;grains.add(g)}
 const mush=add(new THREE.Mesh(new THREE.SphereGeometry(0.32,14,10),M('#fff1cf',.9)));mush.scale.set(1.2,0.6,1);
 const moon=add(new THREE.Mesh(new THREE.SphereGeometry(0.25,16,12),new THREE.MeshBasicMaterial({color:'#fffbe0'})));
 const table=add(box(1.2,0.08,0.7,M('#c8a165',.7)));
 const xs=[B.mark(false),B.mark(false)],okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const nightTint=(a=0.2)=>{X.save();X.globalAlpha=a;X.fillStyle='#0b1640';X.fillRect(0,0,W,H);X.restore()};
 const tKata=T('katanya'),tAda=T('ada yang'),tSiapa=T('siapa yang'),tApi=T('rahasia pertama'),tKering=T('kering dan'),tNasi=T('rahasia kedua'),tLembek=T('nggak lembek'),tTapi=T('tapi tunggu'),tRacun=T('keracunan'),tJadi=WT(I('jadi rahasianya')),tRumah=T('di rumah');
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const cook=(t)=>{stand(abang,0.9,-0.75,0);Bk.pose(abang,{aR:-1.4+0.3*Math.sin(t*9),aL:-1.4});const wk=cart.userData.wok;wk.rotation.z=0.12*Math.sin(t*9);wk.position.y=1.25+0.04*Math.max(0,Math.sin(t*9));
  fire.run(t,Math.floor(t*3)/3,new THREE.Vector3(0.9,0.95,0),{sp:0.9,up:1.3,dur:0.5,spread:6,grav:0});fire2.run(t,Math.floor(t*4)/4,new THREE.Vector3(0.9,1.0,0),{sp:0.7,up:1.4,dur:0.4,spread:6,grav:0});rice.run(t,Math.floor(t*1.5)/1.5,new THREE.Vector3(0.9,1.3,0),{sp:0.6,up:1.5,dur:0.6,spread:6,grav:3})};
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{B.night();S.background=null;show(B.street,B.skyNight,cart,abang,fire,fire2,rice);cook(t);Bk.expr(abang,'senang');look([2.6,2.1,1.6],[0.8,1.35,-0.3],2.0)},ov:t=>nightTint(.15)},
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skyNight,beli);stand(beli,0,0.6,0.1);Bk.expr(beli,'bingung');Bk.pose(beli,{aR:-1.5});B.near(beli,0.4,1.6,1.8,1.9)},ov:t=>{nightTint(.15);P('KATANYA: ADA BUMBU RAHASIA',520,30,C.BLU,'#06121f',fin(t,tKata))}},
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skyNight,ibu);stand(ibu,0,0.6,-0.1);Bk.expr(ibu,'marah');Bk.pose(ibu,{aR:-1.5});B.near(ibu,0.4,1.6,1.8,1.9)},ov:t=>{nightTint(.15);P('ADA YANG BILANG: WAJANNYA NGGAK DICUCI',520,26,C.YEL,'#111',fin(t,tAda))}},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skyNight,beli,ibu);stand(beli,-0.7,0.6,0.7);stand(ibu,0.7,0.6,-0.7);Bk.pose(beli,{});Bk.pose(ibu,{});Bk.expr(beli,'bingung');Bk.expr(ibu,'marah');Bk.idle(beli,t);Bk.idle(ibu,t,2);look([0,1.6,3.4],[0,1.2,0.6],2.0)},
   ov:t=>{nightTint(.15);txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // rahasia 1: api besar vs kompor rumah
  {t0:tApi,d3:(t,lt)=>{B.day();S.background=null;show(B.room,homeSt,homeWok,bigSt,bigWok,fire,fire2,smallFire);homeSt.position.set(-0.9,0.75,-19.6);homeWok.position.set(-0.9,1.05,-19.6);bigSt.position.set(0.8,0,-19.6);bigWok.position.set(0.8,1.15,-19.6);
    smallFire.run(t,Math.floor(t*4)/4,new THREE.Vector3(-0.9,0.92,-19.6),{sp:0.3,up:0.5,dur:0.3,spread:6,grav:0});fire.run(t,Math.floor(t*3)/3,new THREE.Vector3(0.8,0.85,-19.6),{sp:1.0,up:1.4,dur:0.5,spread:6,grav:0});fire2.run(t,Math.floor(t*4)/4,new THREE.Vector3(0.8,0.9,-19.6),{sp:0.7,up:1.4,dur:0.4,spread:6,grav:0});look([0,1.5,-16.6],[0,0.95,-19.6],2.0)},
   ov:t=>{P('RAHASIA 1: API JAUH LEBIH BESAR',520,30,C.RED,'#fff',fin(t,tApi+.2));txt('RUMAH',W/2-190,1100,34,'#fff',{a:fin(t,tApi+.4)});txt('ABANG',W/2+180,1100,34,'#ffd32a',{a:fin(t,tApi+.4)})}},
  // nasi kering wangi
  {t0:tKering-0.6,d3:(t,lt)=>{B.night();show(B.street,B.skyNight,cart,abang,fire,fire2,rice,steam);cook(t);Bk.expr(abang,'senang');steam.run(t,Math.floor(t)/1,new THREE.Vector3(0.9,1.5,0),{sp:0.4,up:1.5,dur:1,spread:6,grav:0});look([1.4,1.9,1.5],[0.9,1.3,0],1.6)},
   ov:t=>{nightTint(.15);P('PANAS SEBENTAR: KERING & WANGI',520,30,C.YEL,'#111',fin(t,tKering-.3))}},
  // rahasia 2: nasi dingin
  {t0:tNasi,d3:(t,lt)=>{B.day();S.background=null;show(B.room,fridge,bowl,grains,mush,xs[0]);fridge.position.set(-1.0,0,-20.4);bowl.position.set(-1.0,1.85,-20.0);grains.position.set(0.6,1.2,-19.4);mush.position.set(0.6,0.75,-19.4);xs[0].position.set(0.6,0.75,-19.0);xs[0].scale.setScalar(t>tLembek?0.4:0);look([0,1.6,-16.6],[0,1.15,-19.8],1.9)},
   ov:t=>{P('RAHASIA 2: NASI DINGIN',520,34,C.BLU,'#06121f',fin(t,tNasi+.2));if(t>tLembek-.3)P('BUTIRAN TERPISAH, NGGAK LENGKET',610,28,C.GRN,'#06210f',fin(t,tLembek-.3))}},
  // tapi tunggu: nasi sisa jangan semalaman di luar
  {t0:tTapi,d3:(t,lt)=>{B.night();S.background=null;show(B.room,table,bowl,moon,fridge,xs[1]);table.position.set(0.5,0.8,-19.6);bowl.position.set(0.5,0.9,-19.6);moon.position.set(1.5,2.6,-22.8);fridge.position.set(-1.0,0,-20.4);xs[1].position.set(0.5,1.25,-19.3);xs[1].scale.setScalar(ez(cl((t-T('jangan dibiarkan'))/0.3))*0.45);look([0,1.7,-16.8],[0,1.2,-19.8],1.9)},
   ov:t=>{nightTint(.2);P('NASI SISA MASUK KULKAS',520,32,C.GRN,'#06210f',fin(t,T('masuk kulkas')-.2));if(t>tRacun-.3)P('SEMALAMAN DI LUAR = BISA KERACUNAN',610,26,C.RED,'#fff',fin(t,tRacun-.3))}},
  // jadi
  {t0:tJadi,d3:(t,lt)=>{if(t<tRumah){B.night();show(B.street,B.skyNight,cart,abang,fire,fire2,rice);cook(t);Bk.expr(abang,'senang');look([2.6,2.1,1.6],[0.8,1.35,-0.3],2.0)}
    else{B.day();S.background=null;show(B.room,ibu,bigSt,bigWok,fire,fire2,okm);bigSt.position.set(0.6,0,-19.6);bigWok.position.set(0.6,1.15,-19.6);stand(ibu,-0.3,-19.0,0.6);Bk.pose(ibu,{aR:-1.4+0.3*Math.sin(t*9)});Bk.expr(ibu,'senang');fire.run(t,Math.floor(t*3)/3,new THREE.Vector3(0.6,0.85,-19.6),{sp:1.0,up:1.4,dur:0.5,spread:6,grav:0});okm.position.set(1.3,2.0,-19.4);okm.scale.setScalar(0.45);look([0.6,1.8,-16.8],[0.2,1.2,-19.4],1.9)}},
   ov:t=>{if(t<tRumah)nightTint(.15)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['RAHASIANYA API BESAR & NASI DINGIN','BUKAN WAJAN KOTOR','NASI SISA SIMPAN DI KULKAS'],hook:{lines:['NASGOR GEROBAK','KOK LEBIH ENAK?'],t1:tKata},clips:[]};
}
