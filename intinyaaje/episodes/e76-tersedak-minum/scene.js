// e76 — Tersedak, kasih minum? (gaya blocky)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box,o=B.o;
 const joko=add(Bk.person({shirt:'#27ae60',pants:'#2c3e50',hair:'#2c1b10',hairStyle:'spiky',skin:'#c68642',shoes:'#111'}));
 const sari=add(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}));
 const budi=add(Bk.person({shirt:'#6c5ce7',pants:'#636e72',hair:'#111',hairStyle:'short',skin:'#a0673e',hat:'cap'}));
 // meja bakso
 const table=add(new THREE.Group());{const tp=box(1.4,0.08,0.8,M('#c8a165',.7));tp.position.y=0.78;table.add(tp);for(const [x,z] of [[-0.6,-0.32],[0.6,-0.32],[-0.6,0.32],[0.6,0.32]]){const l=box(0.08,0.78,0.08,M('#8d5524'));l.position.set(x,0.39,z);table.add(l)}
  const bowl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.12,0.14,20),M('#ffffff',.3));bowl.position.set(0,0.89,0.1);const soup=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,0.01,20),M('#d4a056',.3));soup.position.set(0,0.95,0.1);table.add(bowl,soup);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),M('#8b5a3c',.6));b.position.set(-0.06+i*0.06,0.97,0.1+(i%2)*0.04);table.add(b)}}table.position.set(3.5,0,-2.0);
 const ball=add(new THREE.Mesh(new THREE.SphereGeometry(0.07,14,10),M('#8b5a3c',.6)));
 const glass=add(new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.2,16),new THREE.MeshPhysicalMaterial({color:'#74b9ff',roughness:.05,transparent:true,opacity:.85})));
 const phone=add(box(0.08,0.16,0.02,M('#2d3436',.3)));
 const puff=B.burst(30,'#ffffff',0.04),hitFx=B.burst(16,'#ffd23f',0.04);
 const xs=[B.mark(false),B.mark(false)],okm=B.mark(true);
 const finger=add(new THREE.Group());{const h=box(0.2,0.2,0.2,M('#a0673e'));const f=box(0.06,0.06,0.26,M('#a0673e'));f.position.set(0.05,0.05,0.2);finger.add(h,f)}
 // tenggorokan (penampang) untuk "makin masuk"
 const thr=add(new THREE.Group());{const hd=box(1.6,1.6,0.5,M('#f0c08a',.7));hd.position.set(0,2.2,0);const nk=box(0.8,1.4,0.5,M('#f0c08a',.7));nk.position.set(-0.1,0.9,0);const pth=box(0.18,1.6,0.52,M('#5a1a1a',.8));pth.position.set(0.05,1.2,0.01);const mo=box(0.6,0.16,0.52,M('#5a1a1a',.8));mo.position.set(0.4,1.95,0.01);thr.add(hd,nk,pth,mo)}thr.position.set(0,0,-40);
 const tball=new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),M('#8b5a3c',.6));thr.add(tball);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tSodor=T('disodorin'),tKata=T('katanya'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tKalau=T('kalau dia masih'),tBatuk=T('batuk kencang'),tJangan=T('jangan dikasih'),tMasuk=T('makin masuk'),tTapi=T('tapi tunggu'),tPukul=T('pukul punggungnya'),tBelum=T('belum keluar'),tPeluk=T('peluk dari'),tHent=T('hentakkan'),tUlang=T('ulangi'),tTel=T('telepon'),tJadi=WT(I('jadi bukan')),tIngat=T('ingat ini');
 const SEAT=new THREE.Vector3(3.5,0,-1.4);
 const seat=(p)=>{p.position.set(SEAT.x,-0.2,SEAT.z);p.rotation.set(0,Math.PI,0);Bk.pose(p,{lL:-1.5,lR:-1.5})};
 const choke=(p,t,k=1)=>{Bk.pose(p,{aL:-1.9,aR:-1.9,aLz:-0.7*k,aRz:-0.7*k,lL:p.position.y<0?-1.5:0,lR:p.position.y<0?-1.5:0});p.userData.headG.rotation.x=0.05*Math.sin(t*30)};
 const stand=(p,x,z,ry)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 const camFront=(f=2.2)=>look([3.5,1.5,-3.6],[3.5,1.15,-1.4],f);
 const scenes=[
  // 0: tersedak bakso
  {t0:0,noFlash:true,d3:(t,lt)=>{B.day();show(B.street,B.skySun,B.cloudsG,table,joko);stand(joko,3.5,-1.25,Math.PI);joko.userData.headG.rotation.x=0;const c=t>0.5;if(c){choke(joko,t)}else Bk.pose(joko,{aR:-1.2});Bk.expr(joko,c?'kaget':'senang');B.shake(c&&t<0.9?1:0,t);look([3.6,1.6,-3.4],[3.5,1.3,-1.3],2.0)}},
  // disodorin air minum
  {t0:tSodor-0.2,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,table,joko,sari,glass);stand(joko,3.5,-1.25,Math.PI);choke(joko,t);Bk.expr(joko,'takut');stand(sari,2.7,-1.6,Math.PI/2+0.4);Bk.pose(sari,{aL:-1.5});Bk.expr(sari,'senang');
    glass.position.set(3.05,1.15,-1.55);look([3.2,1.6,-3.9],[3.2,1.2,-1.4],2.1)}},
  // katanya biar kedorong
  {t0:tKata,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,sari,glass);stand(sari,0,0,0.1);sari.position.z=0.4;Bk.expr(sari,'senang');Bk.pose(sari,{aR:-1.5});glass.position.set(-0.4,1.2,0.75);B.near(sari,0.4,1.6,1.8,1.9)},ov:t=>P('KATANYA: MINUM BIAR KEDORONG',520,30,C.BLU,'#06121f',fin(t,tKata))},
  // ngorek pakai jari
  {t0:tAda,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,budi);stand(budi,0,0.4,-0.1);Bk.expr(budi,'bingung');Bk.pose(budi,{aR:-1.6,aRz:0.1});B.near(budi,0.4,1.6,1.8,1.9)},ov:t=>P('ADA JUGA: KOREK PAKAI JARI',520,30,C.YEL,'#111',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,sari,budi);stand(sari,-0.7,0.4,0.7);stand(budi,0.7,0.4,-0.7);Bk.pose(sari,{});Bk.pose(budi,{});Bk.expr(sari,'senang');Bk.expr(budi,'bingung');Bk.idle(sari,t);Bk.idle(budi,t,2);look([0,1.6,3.2],[0,1.25,0.4],2.0)},
   ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // masih bisa batuk: suruh batuk kencang
  {t0:tKalau,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,table,joko,puff);stand(joko,3.5,-1.25,Math.PI);const c=Math.max(0,Math.sin(t*9));Bk.pose(joko,{aL:-0.4,aR:-1.6,lean:0.25*c});joko.userData.headG.rotation.x=0;Bk.expr(joko,c>0.5?'bersin':'sakit');
    puff.run(t,Math.floor(t*9/(2*Math.PI))*(2*Math.PI)/9,new THREE.Vector3(3.5,1.5,-1.5),{sp:0.8,up:0.1,dur:0.5,spread:1,dir:Math.PI});look([4.6,1.6,-2.9],[3.5,1.2,-1.25],2.1)},
   ov:t=>{P('MASIH BISA BATUK & BICARA?',520,30,C.DARK,'#fff',fin(t,tKalau+.2));if(t>tBatuk-.3)P('SURUH BATUK KENCANG',610,34,C.GRN,'#06210f',fin(t,tBatuk-.3))}},
  // jangan minum, jangan dikorek -> makin masuk
  {t0:tJangan,d3:(t,lt)=>{if(t<tMasuk-0.3){show(B.street,B.skySun,B.cloudsG,glass,finger,...xs);glass.scale.setScalar(2.2);glass.position.set(-0.45,1.4,0);finger.position.set(0.45,1.4,0);finger.rotation.set(0,-0.6,0);finger.scale.setScalar(1.3);
     xs[0].position.set(-0.45,1.4,0.5);xs[1].position.set(0.45,1.4,0.5);xs[0].scale.setScalar(ez(cl((t-tJangan-0.5)/0.25))*0.45);xs[1].scale.setScalar(ez(cl((t-T('jangan dikorek')-0.3)/0.25))*0.45);look([0,1.5,2.3],[0,1.4,0],2.2)}
    else{S.background=new THREE.Color('#1e2a38');show(thr);const k=ez(cl((t-tMasuk+0.3)/0.8));tball.position.set(lerp(0.3,0.05,k),lerp(1.95,1.0,k),0.28);look([0.2,1.6,-36],[0.1,1.5,-40],1.2)}},
   ov:t=>{P('JANGAN MINUM, JANGAN DIKOREK',520,30,C.RED,'#fff',fin(t,tJangan+.2));if(t>tMasuk-.3)P('BAKSO BISA MAKIN MASUK',610,32,C.DARK,'#fff',fin(t,tMasuk-.3))}},
  // tapi tunggu: nggak bisa napas -> 5x pukul punggung
  {t0:tTapi,d3:(t,lt)=>{S.background=null;show(B.street,B.skySun,B.cloudsG,joko,sari,hitFx);stand(joko,0,0.4,0.25);choke(joko,t);Bk.pose(joko,{aL:-1.9,aR:-1.9,aLz:-0.7,aRz:-0.7,lean:t>tPukul?0.3:0.1});Bk.expr(joko,'takut');stand(sari,0.15,-0.25,0.25);
    const ph=(t-tPukul)*3.2,hit=t>tPukul&&ph<5;const sw=hit?Math.max(0,Math.sin(ph*Math.PI*2)):0;Bk.pose(sari,{aR:-2.2+sw*1.2,aL:-0.6});Bk.expr(sari,'marah');if(hit)hitFx.run(t,tPukul+Math.floor(ph)/3.2+0.12,new THREE.Vector3(0.05,1.3,0.15),{sp:0.8,up:0.6,dur:0.4,spread:6});B.shake(hit&&sw>0.8?0.5:0,t);look([1.8,1.7,2.6],[0,1.2,0.2],2.0)},
   ov:t=>{P('NGGAK BISA BICARA / NAPAS?',520,30,C.RED,'#fff',fin(t,T('kalau dia nggak')));if(t>tPukul-.2){const n=Math.min(5,Math.max(1,Math.floor((t-tPukul)*3.2)+1));P(n+'× PUKUL PUNGGUNG',610,38,C.YEL,'#111',fin(t,tPukul-.2))}if(t>T('tulang belikat')-.2)P('DI ANTARA TULANG BELIKAT',700,28,C.DARK,'#fff',fin(t,T('tulang belikat')-.2))}},
  // belum keluar: peluk dari belakang, 5x hentakan perut
  {t0:tBelum,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,joko,sari,ball);stand(joko,0,0.4,0.35);Bk.pose(joko,{aL:-0.6,aR:-0.6});Bk.expr(joko,'takut');joko.userData.headG.rotation.x=0;stand(sari,-0.12,0.05,0.35);
    const ph=(t-tHent)*3.2,th=t>tHent&&ph<5?Math.max(0,Math.sin(ph*Math.PI*2)):0;Bk.pose(sari,{aL:t>tPeluk?-1.45:0,aR:t>tPeluk?-1.45:0,aLz:t>tPeluk?-0.45:0,aRz:t>tPeluk?-0.45:0,lean:0.05+th*0.12});Bk.expr(sari,'marah');joko.position.y=th*0.06;ball.visible=false;look([2.0,1.6,2.6],[0,1.1,0.2],1.6)},
   ov:t=>{P('PELUK DARI BELAKANG',520,32,C.BLU,'#06121f',fin(t,tPeluk-.2));if(t>tHent-.2){const n=Math.min(5,Math.max(1,Math.floor((t-tHent)*3.2)+1));P(n+'× HENTAKAN PERUT ATAS',610,34,C.YEL,'#111',fin(t,tHent-.2))}}},
  // ulangi + telepon 112
  {t0:tUlang,d3:(t,lt)=>{show(B.street,B.skySun,B.cloudsG,joko,sari,budi,phone);stand(joko,0,0.4,0.35);stand(sari,-0.12,0.05,0.35);const th=Math.max(0,Math.sin(t*20));Bk.pose(sari,{aL:-1.45,aR:-1.45,aLz:-0.45,aRz:-0.45,lean:0.05+th*0.1});joko.position.y=th*0.05;stand(budi,1.3,0.9,-0.5);Bk.pose(budi,{aR:-2.6,aRz:0.4});Bk.expr(budi,'takut');
    phone.position.set(budi.position.x-0.22,1.62,budi.position.z+0.05);phone.rotation.y=-0.5;look([1.2,1.7,3.6],[0.5,1.2,0.4],1.55)},ov:t=>{P('ULANGI',520,34,C.DARK,'#fff',fin(t,tUlang));if(t>tTel-.2)P('TELEPON 112',610,46,C.RED,'#fff',fin(t,tTel-.2))}},
  // jadi: bakso keluar, lega; loop makan bakso lagi
  {t0:tJadi,d3:(t,lt)=>{if(t<tIngat){show(B.street,B.skySun,B.cloudsG,joko,sari,ball,okm);stand(joko,0,0.4,0.35);stand(sari,-0.6,0.2,0.6);Bk.pose(sari,{aR:-2.6});Bk.pose(joko,{aL:-2.6,aR:-2.6});Bk.expr(joko,'senang');Bk.expr(sari,'senang');
     const v=cl((t-tJadi)/0.8);ball.visible=v<1;ball.position.set(0.1+v*1.2,1.55+v*0.8-v*v*1.4,0.65+v*0.6);okm.position.set(0.9,2.0,0.6);okm.scale.setScalar(ez(cl((t-tJadi-0.6)/0.3))*0.45);look([1.4,1.7,3.4],[0.1,1.2,0.4],1.6)}
    else{show(B.street,B.skySun,B.cloudsG,table,joko);stand(joko,3.5,-1.25,Math.PI);Bk.pose(joko,{aR:-1.2+0.2*Math.sin(t*8)});Bk.expr(joko,'senang');look([3.6,1.6,-3.4],[3.5,1.3,-1.3],2.0)}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['JANGAN DIKASIH MINUM / DIKOREK','MASIH BISA BATUK? SURUH BATUK','NGGAK BISA NAPAS: 5× PUNGGUNG, 5× PERUT'],hook:{lines:['TERSEDAK BAKSO,','KASIH MINUM?'],t1:tKata},clips:[]};
}
