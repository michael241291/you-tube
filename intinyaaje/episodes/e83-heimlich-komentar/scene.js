// e83 — Balas komentar: "Heimlich" — urutan yang benar (format C, tanpa kartu INTINYA)
import {makeBlk} from '/episodes/_shared/blk.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;
 const kor=add(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#2c1b10',hairStyle:'short',skin:'#c68642'}));
 const tol=add(Bk.person({shirt:'#e17055',pants:'#34495e',hair:'#1b1b1b',hairStyle:'spiky',skin:'#e0ac69'}));
 const ibu=add(Bk.person({shirt:'#fd79a8',pants:'#6c5ce7',hair:'#2c1b10',hairStyle:'long',skin:'#d9a066'}));
 const perut=new THREE.Mesh(new THREE.SphereGeometry(0.26,16,12),M('#fd79a8',.7));perut.scale.set(1.1,1,0.8);perut.position.set(0,1.0,0.2);ibu.add(perut);
 [kor,tol,ibu].forEach(p=>p.rotation.order='YXZ');
 const bayi=add(Bk.person({shirt:'#ffeaa7',pants:'#ffeaa7',hair:'#3d2b1f',hairStyle:'short',skin:'#f2c79a'}));bayi.scale.setScalar(0.42);
 const meja=add(new THREE.Group());{const tp=box(1.6,0.08,0.9,M('#a0522d',.7));tp.position.y=0.78;meja.add(tp);for(const x of [-0.7,0.7])for(const z of [-0.35,0.35]){const l=box(0.08,0.78,0.08,M('#6d3b1f'));l.position.set(x,0.39,z);meja.add(l)}
  const mk=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.13,0.14,20),M('#ecf0f1',.3));mk.position.set(0.2,0.89,0);meja.add(mk);const kuah=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,0.02,20),M('#c98b3c',.3));kuah.position.set(0.2,0.95,0);meja.add(kuah);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),M('#8d6e63',.8));b.position.set(0.14+i*0.06,0.98,(i-1)*0.05);meja.add(b)}}
 meja.position.set(0,0,-18.9);
 const bakso=add(new THREE.Mesh(new THREE.SphereGeometry(0.06,12,10),M('#8d6e63',.8)));
 const titik=add(new THREE.Mesh(new THREE.SphereGeometry(0.07,12,10),new THREE.MeshBasicMaterial({color:'#ffd23f'})));
 const xm=B.mark(false),okm=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKom=T('ada yang komen'),tBetul=T('betul'),tTapi=T('tapi banyak'),tSelama=T('selama dia'),tBegitu=T('begitu nggak'),tPegang=T('tangan pegang'),tCondong=T('condongkan'),tPukul=T('pukul punggung'),
  tMasih=T('masih nyangkut'),tPeluk=T('peluk dari'),tHentak=T('hentak ke'),tUlangi=T('ulangi bergantian'),tHamil=T('ibu hamil'),tPindah=T('kepalan tangannya'),tBayi=T('bayi beda'),tMakasih=T('makasih yang'),tSiapa=T('siapa yang');
 const stand=(p,x,z,ry=0)=>{p.position.set(x,0,z);p.rotation.set(0,ry,0)};
 // kotak komentar ala YouTube (2D)
 const komen=(a,y=300)=>{if(a<=0)return;X.save();X.globalAlpha=a;const w=820,h=190,x0=W/2-w/2;X.fillStyle='rgba(255,255,255,.96)';X.beginPath();X.roundRect(x0,y,w,h,28);X.fill();
  X.fillStyle='#ff6b81';X.beginPath();X.arc(x0+70,y+70,36,0,7);X.fill();X.fillStyle='#fff';X.font="800 40px 'Poppins'";X.textAlign='center';X.textBaseline='middle';X.fillText('?',x0+70,y+72);
  X.textAlign='left';X.fillStyle='#606060';X.font="600 28px 'Poppins'";X.fillText('Komentar penonton  ·  video tersedak',x0+125,y+52);X.fillStyle='#0f0f0f';X.font="800 52px 'Poppins'";X.fillText('Heimlich Manuver',x0+125,y+112);
  X.fillStyle='#606060';X.font="600 26px 'Poppins'";X.fillText('👍  Balas',x0+125,y+160);X.restore()};
 const room=(...ex)=>{B.day();S.background=new THREE.Color('#f3e5c8');show(B.room,meja,kor,tol,...ex)};
 const demo=(...ex)=>{B.day();S.background=new THREE.Color('#f3e5c8');show(B.room,...ex)};
 const side=(f=2.0)=>look([2.9,1.55,-18.9],[0,1.15,-20.2],f);
 const scenes=[
  // 0: komentar penonton muncul di atas adegan makan bakso
  {t0:0,noFlash:true,d3:(t)=>{room();stand(kor,-0.35,-19.6,0.2);stand(tol,0.55,-19.6,-0.3);Bk.expr(kor,'senang');Bk.expr(tol,'senang');Bk.idle(kor,t);Bk.idle(tol,t,2);look([0,1.6,-16.6],[0,1.05,-19.4],2.0)},
   ov:t=>komen(fin(t,tKom+.2),330)},
  {t0:tBetul,d3:(t)=>{room();stand(tol,0,-19.6,0);stand(kor,-9,-19,0);Bk.expr(tol,'senang');Bk.pose(tol,{aR:-2.6,aRz:0.2});B.near(tol,0.4,1.55,1.8,1.9)},
   ov:t=>{komen(1-fin(t,tBetul+.6),330);P('BETUL! TAPI URUTANNYA?',560,40,C.GRN,'#06210f',fin(t,tTapi-.1))}},
  // masih bisa batuk -> biarkan batuk
  {t0:tSelama,d3:(t)=>{room();stand(kor,0,-19.6,0.3);stand(tol,1.0,-19.4,-0.8);Bk.expr(kor,'bingung');Bk.expr(tol,'normal');const c=Math.max(0,Math.sin(t*9));Bk.pose(kor,{aR:-2.1,aRz:0.35,lean:0.18*c});Bk.idle(tol,t);look([0.6,1.55,-17.1],[0.3,1.2,-19.5],2.0)},
   ov:t=>{P('MASIH BISA BATUK / BICARA',540,36,C.BLU,'#06121f',fin(t,tSelama+.1));P('SURUH TERUS BATUK',630,40,C.YEL,'#111',fin(t,T('suruh terus')-.1))}},
  // tidak bisa batuk: tangan di leher
  {t0:tBegitu,d3:(t)=>{room();stand(kor,0,-19.6,0.2);stand(tol,-9,-19,0);Bk.expr(kor,'takut');Bk.pose(kor,{aL:-2.55,aR:-2.55,aLz:0.55,aRz:0.55,head:0.05*Math.sin(t*14)});B.near(kor,0.2,1.5,1.7,1.9)},
   ov:t=>{P('NGGAK BISA BATUK & BICARA',540,36,C.RED,'#fff',fin(t,tBegitu+.1));if(t>tPegang-.2)P('TANGAN PEGANG LEHER = TANDA BAHAYA',630,30,C.DARK,'#fff',fin(t,tPegang-.2))}},
  // 5x pukul punggung
  {t0:tCondong,d3:(t)=>{demo(kor,tol);stand(kor,0,-20.0,Math.PI/2);stand(tol,-0.55,-20.0,Math.PI/2);Bk.expr(kor,'takut');Bk.expr(tol,'normal');Bk.pose(kor,{aL:-0.4,aR:-0.4,lean:0.45});
    const hit=t>tPukul?Math.max(0,Math.sin((t-tPukul)*7.5)):0;Bk.pose(tol,{aR:-1.5+0.7*hit,aL:-0.5});look([0.2,1.5,-17.3],[-0.15,1.1,-20],2.9)},
   ov:t=>{P('CONDONGKAN KE DEPAN',540,36,C.DARK,'#fff',fin(t,tCondong+.1));if(t>tPukul-.2){const n=Math.min(5,1+Math.floor(Math.max(0,t-tPukul)*7.5/Math.PI));P(`PUKUL PUNGGUNG ${n}/5`,630,44,C.YEL,'#111',fin(t,tPukul-.2))}}},
  // 5x hentak perut
  {t0:tMasih,d3:(t)=>{demo(kor,tol,titik);stand(kor,0,-20.0,Math.PI/2);stand(tol,-0.42,-20.0,Math.PI/2);Bk.pose(kor,{aL:-0.3,aR:-0.3,lean:0.12});Bk.expr(kor,'takut');Bk.expr(tol,'normal');
    const th=t>tHentak?Math.max(0,Math.sin((t-tHentak)*7.5)):0;kor.position.y=0.05*th;Bk.pose(tol,{aL:-1.35,aR:-1.35,aLz:-0.25,aRz:-0.25});titik.position.set(0.22,1.08,-20.0);titik.visible=t>tPeluk+.3;
    look([0.3,1.45,-17.4],[-0.1,1.05,-20],2.8)},
   ov:t=>{P('PELUK DARI BELAKANG',540,36,C.DARK,'#fff',fin(t,tPeluk));if(t>tPeluk+.4)P('KEPALAN DI ATAS PUSAR',620,32,C.BLU,'#06121f',fin(t,tPeluk+.4));if(t>tHentak-.2)P('HENTAK KE DALAM & KE ATAS ×5',700,34,C.YEL,'#111',fin(t,tHentak-.2))}},
  // ulangi sampai keluar
  {t0:tUlangi,d3:(t)=>{demo(kor,tol,bakso,okm);stand(kor,0,-20.0,Math.PI/2);stand(tol,-0.42,-20.0,Math.PI/2);Bk.pose(kor,{aL:-0.3,aR:-0.3,lean:0.12});Bk.pose(tol,{aL:-1.35,aR:-1.35,aLz:-0.25,aRz:-0.25});
    const out=t-(tUlangi+1.1);Bk.expr(kor,out>0.3?'senang':'takut');bakso.visible=out>0;if(out>0)bakso.position.set(0.3+out*1.6,1.55+out*0.9-out*out*2.2,-20.0);okm.position.set(0.2,2.25,-20);okm.scale.setScalar(ez(cl((out-0.3)/0.3))*0.4);
    look([0.3,1.45,-17.4],[0.1,1.15,-20],2.8)},
   ov:t=>P('5 PUKUL + 5 HENTAK, GANTIAN',560,36,C.GRN,'#06210f',fin(t,tUlangi+.1))},
  // ibu hamil / badan besar: dada
  {t0:tHamil,d3:(t)=>{demo(ibu,tol,titik);stand(ibu,0,-20.0,Math.PI/2);stand(tol,-0.5,-20.0,Math.PI/2);Bk.expr(ibu,'takut');Bk.pose(ibu,{aL:-0.3,aR:-0.3});Bk.pose(tol,{aL:-1.55,aR:-1.55,aLz:-0.2,aRz:-0.2});titik.visible=t>tPindah-.1;titik.position.set(0.3,1.32,-20.0);
    look([0.3,1.5,-17.5],[-0.1,1.1,-20],2.7)},
   ov:t=>{P('HAMIL / BADAN BESAR?',540,36,C.DARK,'#fff',fin(t,tHamil));if(t>tPindah-.2)P('KEPALAN DI TENGAH DADA',630,36,C.YEL,'#111',fin(t,tPindah-.2))}},
  // bayi: jangan tekan perut
  {t0:tBayi,d3:(t)=>{demo(bayi,xm,ibu);stand(ibu,0.55,-20.2,-0.3);Bk.expr(ibu,'normal');Bk.pose(ibu,{aL:-0.9,aR:-0.9});stand(bayi,0,-19.7,0);Bk.expr(bayi,'bingung');Bk.idle(bayi,t);
    xm.position.set(0,0.45,-19.45);xm.scale.setScalar(ez(cl((t-tBayi-0.4)/0.3))*0.35);look([0,1.1,-17.4],[0.25,0.85,-19.9],2.4)},
   ov:t=>{P('BAYI: CARANYA BEDA',540,36,C.DARK,'#fff',fin(t,tBayi));P('PERUT JANGAN DITEKAN',630,38,C.RED,'#fff',fin(t,tBayi+.5))}},
  // makasih yang komen + slogan
  {t0:tMakasih,d3:(t)=>{demo(ibu,kor,tol);stand(kor,-0.7,-19.6,0.2);stand(tol,0.0,-19.6,0);stand(ibu,0.75,-19.6,-0.2);[kor,tol,ibu].forEach((p,i)=>{Bk.expr(p,'senang');Bk.pose(p,{aR:-2.6+0.3*Math.sin(t*6+i)})});look([0,1.6,-16.3],[0,1.1,-19.5],2.6)},
   ov:t=>{komen(fin(t,tMakasih)*(t<tSiapa-.2?1:0),300);if(t>tSiapa-.2){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa-.2)});txt('KITA CARI INTINYA, BARENG KALIAN!',W/2,560,50,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,hook:{lines:['KAMU KOMEN,','KITA JAWAB'],t1:tBetul},clips:[]};
}
