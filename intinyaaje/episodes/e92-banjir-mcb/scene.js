// e92 — Banjir masuk rumah: matikan MCB dulu (format A + kartu). Sumber: PLN (matikan MCB saat air masuk, call center 123); CDC & ESFI (jangan sentuh MCB dengan tangan basah / berdiri di air).
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
import {makeHumans} from '/engine3d/human.js';
import {makeRumah} from '/engine3d/rumah.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const Hm=await makeHumans(K);const Hu=Hm.person({g:'f',top:'daster',topCol:'#1f6f78',topPat:'batik',topP1:'#f2dcb0',topP2:'#e0793a',hair:'long',height:1.17});const ani=add(Hu.g);
 const hd=Hu.head;const fig=(e,t,o={})=>{Hu.rest();Hu.expr(e);Hu.look(o.y||0,o.x||0,o.z||0);Hu.gaze(o.gx||0,o.gy||0);Hu.lean(o.lx||0,0,0);Hu.talk=o.talk||0};
 // rumah: ruang dipindah ke dekat kamera (default blk.js z=-20!), diberi perabot
 const Rm=makeRumah(K);const rumahG=add(Rm.room),tangga=add(Rm.tangga),air=add(Rm.air),setAir=Rm.setAir;const sandal=[0,1].map(()=>add(Rm.sandal('#2f6fd6'))),ember=add(Rm.ember);
 const hanyut=(h,t)=>{sandal.forEach((g,i)=>{g.position.set(1.0+i*0.45+0.1*Math.sin(t*0.8+i),h+0.02+0.02*Math.sin(t*2.4+i*2),1.35-i*0.3);g.rotation.set(0.08*Math.sin(t*2+i),0.6+i*0.9+0.25*Math.sin(t*0.7),0.1*Math.sin(t*2.3+i))});ember.position.set(-1.7+0.12*Math.sin(t*0.6),h+0.06+0.02*Math.sin(t*2.1),-0.7);ember.rotation.set(0.12*Math.sin(t*1.7),t*0.2,0.16*Math.sin(t*2))};
 const kipas=add(Rm.kipas),stop=add(Rm.stop),colok=add(Rm.colok),mcb=add(Rm.mcb),tv=add(Rm.tv),lampu=add(Rm.lampu);
 const zap=PR.drops(26,'#fff35c');
 const hp=add(Rm.hp);
 const xm=B.mark(false),ok=B.mark(true);const pod=PR.podium('#dfe6e9',3);
 const big=(s,x,y,sz,col,{a=1}={})=>{if(a<=0)return;X.save();X.globalAlpha=a;X.font=`900 ${sz}px Poppins`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=sz*.2;X.strokeStyle='#10131c';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y);X.restore()};
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tBanjir=T('banjir masuk'),tCabut=T('dia langsung'),tStop=T('stop'),tAirL=T('air itu'),tPLN=T('menurut pln'),tMat=T('matikan mcb'),tSy=T('tapi ada'),tTg=T('tangan'),tKk=T('kaki',I('tangan')),tLt=T('lantai'),tKal=T('kalau meterannya'),tNekat=T('jangan nekat'),tMen=T('menjauh'),tTel=T('telepon pln'),t123=T('seratus dua'),
  tMati=T('listrik sudah mati'),tCol=T('cabut colokan'),tNaik=T('naikkan'),tAlat=T('alat yang'),tJangan=T('jangan disentuh'),tSet=T('setelah banjir'),tJL=T('jangan langsung'),tKering=T('pastikan'),tSiapa=T('siapa yang'),tAkhir=T('tempatnya');
 const pl=add(new THREE.PointLight('#ffd9a0',0,14,1.6));pl.position.set(0,3.3,-0.6);const senter=add(new THREE.PointLight('#cfe3ff',0,9,1.5));
 // cahaya sinematik: kunci hangat dari depan-samping + tepi dingin
 K.R.toneMapping=THREE.ACESFilmicToneMapping;const key=add(new THREE.SpotLight('#ffe2b8',0,16,.62,.7,1.4));key.position.set(2.4,3.7,4.2);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.normalBias=.012;S.add(key.target);const rim=add(new THREE.PointLight('#8fb8ff',0,9,1.4));
 const cahaya=(p,k,r)=>{key.visible=rim.visible=true;key.target.position.set(p[0],1.1,p[2]);key.target.updateMatrixWorld();key.position.set(p[0]+1.7,3.7,p[2]+4.0);key.intensity=k;rim.position.set(p[0]-1.6,2.7,Math.max(-2.9,p[2]-1.6));rim.intensity=r};
 const malam=on=>{B.night();S.environmentIntensity=on?0.30:0.24;PR.studio('#22304f','#0b1022');K.sun.intensity=0;B.hemi.intensity=on?.30:.28;lampu.material.emissiveIntensity=on?2.6:0;lampu.position.set(0.1,3.35,-1.4);pl.visible=true;pl.intensity=on?6:0;pl.position.set(0.1,3.2,-1.2);senter.visible=false;Rm.kaca.material.color.set('#13213c');cahaya([ani.position.x,0,ani.position.z],on?20:13,on?5:8);key.color.set(on?'#ffe2b8':'#b9cdf2')};
 const rumah=(h,on,t,...ex)=>{show(rumahG,air,lampu,key,rim,pl,...ex);setAir(h,t);malam(on)};
 const METER=[2.75,1.75,-3.08];const meter=(off)=>{mcb.position.set(...METER);mcb.scale.setScalar(1.15);mcb.userData.lev.rotation.x=off?Math.PI*0.86:.25;mcb.userData.la.material.emissiveIntensity=off?0:2;mcb.userData.scr.material.emissiveIntensity=off?0:0.9};
 const kipasAt=(t,nyala)=>{kipas.position.set(-0.95,0,0.1);kipas.rotation.y=0.35;kipas.userData.bl.rotation.z=nyala?t*12:0};
 const cek=(s,x,y,a)=>pill('✓ '+s,x,y,38,C.GRN,'#06210f',a);
 const scenes=[
  // 0: bangun, kaki basah, barang hanyut
  {t0:0,noFlash:true,d3:(t)=>{const h=lerp(0.2,0.3,cl(t/4));rumah(h,true,t,ani,kipas,ember,...sandal);hanyut(h,t);kipasAt(t,true);ani.position.set(0.25,0,0.35);ani.rotation.y=0.12;{const w=ez(cl((t-1.55)/.35));fig(t>1.6?'kaget':t>.7?'sakit':'tidur',t,{x:.30*(1-w)+.42*w*cl(1-(t-2.6)/.3),gy:-.6*w,y:.15*w,lx:.10*w,z:.12*(1-w)});for(const s of ['L','R'])Hu.arm(s,[.16+.55*w,-1+.35*w,.02+.25*w],[.10+.55*w,-1+1.25*w,.16+.55*w]);Hu.leg('L',.38*w*cl(1-(t-2.7)/.3),.7*w*cl(1-(t-2.7)/.3));Hu.update(t)}
    const k=ez(cl(t/2.4));look([lerp(0.9,0.6,k),lerp(1.75,1.9,k),lerp(3.2,3.8,k)],[0.12,lerp(1.60,1.42,k),0.1],lerp(1.05,1.55,k))},
   ov:t=>{P('JAM 02.00 PAGI',470,48,C.DARK,'#fff',1);if(t>tBanjir-.2)P('BANJIR MASUK RUMAH!',570,48,C.RED,'#fff',fin(t,tBanjir-.2))}},
  // 1: mau cabut kipas — STOP
  {t0:tCabut,d3:(t)=>{rumah(0.3,true,t,ani,kipas,zap,ember,...sandal);hanyut(0.3,t);kipasAt(t,true);const k=ez(cl((t-tCabut)/1.0));const mundur=ez(cl((t-tStop)/0.35));
    ani.position.set(lerp(lerp(0.9,-0.05,k),0.35,mundur),0,0.45);ani.rotation.y=lerp(-0.2,-0.95,k);fig(t>tStop?'takut':'serius',t,{x:.18*(1-mundur)-.05*mundur,lx:.22*k*(1-mundur)-.12*mundur,gy:-.2*(1-mundur),y:-.1+.55*mundur,gx:.3*mundur});if(k<1){Hu.walk(t,.7*(1-k)+.15);Hu.lean(.2*k,0,0)}
    if(mundur<.02)Hu.reach('R',[-0.72,1.12,0.22],[.7,-.7,0],k);else for(const s of ['L','R'])Hu.arm(s,[.62*mundur+.2,-.75,.35+.2*mundur],[.18,.95*mundur,.45]);Hu.update(t);
    zap.run(t,tStop-0.05,new THREE.Vector3(-0.8,0.35,0.35),{sp:2.6,dur:0.9,up:0.9,spread:6,grav:1.2});{const m=ez(cl((t-tStop)/.4));look([lerp(.7,.1,m),1.9,lerp(3.8,3.3,m)],[lerp(-.2,.22,m),lerp(1.32,1.74,m),lerp(.2,.45,m)],lerp(1.5,1.0,m))};B.shake(t>tStop&&t<tStop+0.4?1.2:0,t)},
   ov:t=>{if(t>tStop-.1){const s=lerp(1.6,1,ez(cl((t-tStop+.1)/0.2)));X.save();X.translate(W/2,520);X.scale(s,s);big('STOP!',0,0,150,C.RED,{a:fin(t,tStop-.1)});X.restore()}if(t>tAirL-.2)P('AIR MENGHANTARKAN LISTRIK',650,38,C.DARK,'#fff',fin(t,tAirL-.2))}},
  // 2: MCB (close-up, lantai KERING, tanpa air)
  {t0:tPLN,d3:(t)=>{const off=t>tMat+0.45;rumah(0,!off,t,ani,mcb);meter(off);const k=ez(cl((t-tMat+0.3)/0.5));ani.position.set(2.12,0,-2.62);ani.rotation.y=1.55;fig(off?'lega':'serius',t,{y:.35,gx:.3,x:.02});Hu.reach('L',[2.72,1.53+(off?-.06:.04),-2.86],[.5,-.9,0],k);Hu.update(t);look([3.15,2.05,-0.4],[2.38,1.66,-2.85],1.55)},
   ov:t=>{P('LANGKAH PERTAMA (PLN)',470,34,C.DARK,'#fff',fin(t,tPLN));if(t>tMat-.2)big('MATIKAN MCB',W/2,565,92,C.YEL,{a:fin(t,tMat-.2)})}},
  // 3: syarat: tangan, kaki, lantai kering
  {t0:tSy,d3:(t)=>{rumah(0,true,t,ani,mcb);meter(false);ani.position.set(2.2,0,-1.9);ani.rotation.y=-0.25;const tg=t>tTg&&t<tKk+0.2;{const h=ez(cl((t-tTg+.15)/.3))*(1-ez(cl((t-tKk)/.3))),f=ez(cl((t-tKk)/.25))*(1-ez(cl((t-tLt)/.25)));fig(t>tLt?'senyum':'normal',t,{x:.12*f+.1*h,gy:-.3*(h+f)});for(const s of ['L','R'])Hu.arm(s,[.18+.1*h,-1,.02+.5*h],[.1+.05*h,-1+1.7*h,.16+.6*h],1.2*h);Hu.leg('R',.7*f,.75*f);Hu.update(t)}look([1.7,2.0,2.0],[2.2,1.62,-2.0],1.5)},
   ov:t=>{P('SYARATNYA: HARUS KERING',470,42,C.YEL,'#111',fin(t,tSy));if(t>tTg-.1)cek('TANGAN',W/2,560,fin(t,tTg-.1));if(t>tKk-.1)cek('KAKI',W/2,632,fin(t,tKk-.1));if(t>tLt-.1)cek('LANTAI DEPAN METERAN',W/2,704,fin(t,tLt-.1))}},
  // 4: meteran dikepung air — jangan nekat
  {t0:tKal,d3:(t)=>{const h=lerp(0.75,1.05,cl((t-tKal)/2.5));rumah(h,true,t,mcb,xm,ember);hanyut(h,t);ember.position.set(1.7,h+0.05,-1.7);meter(false);sv(xm,ez(cl((t-tNekat)/0.25)),1.0);xm.position.set(2.75,1.8,-2.7);look([1.5,2.2,1.6],[2.5,1.45,-3.0],1.25)},
   ov:t=>{P('METERAN DIKEPUNG AIR?',470,42,C.DARK,'#fff',fin(t,tKal));if(t>tNekat-.15)big('JANGAN NEKAT',W/2,570,88,C.RED,{a:fin(t,tNekat-.15)})}},
  // 5: menjauh ke tangga, telepon PLN 123
  {t0:tMen,d3:(t)=>{rumah(0.55,true,t,tangga,ani,hp,ember);hanyut(0.55,t);tangga.position.set(-2.6,0,0.2);const k=ez(cl((t-tMen)/0.8));ani.position.set(-2.6,lerp(0.925,1.225,k),lerp(-0.80,-1.42,k));ani.rotation.y=0.35;const c=t>tTel-0.3;{const a=ez(cl((t-tTel+.45)/.35));fig(c?'serius':'takut',t,{y:.1,z:-.14*a,gx:.3,talk:c?1:0});if(k<1)Hu.walk(t,.6);hd.updateWorldMatrix(true,false);const e=hd.localToWorld(new THREE.Vector3(.128,-.050,.030));Hu.reach('L',[e.x,e.y,e.z],[.8,-.75,.3],a);Hu.arm('R',[.2,-1,.1],[-.35,-.25,.75]);Hu.update(t);
    hp.visible=c;Hu.g.updateMatrixWorld(true);const q=hd.getWorldQuaternion(new THREE.Quaternion());const pp=hd.localToWorld(new THREE.Vector3(.108,-.040,.040));hp.position.copy(pp);hp.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.35,Math.PI/2+.18,0)));hp.scale.setScalar(.36)}look([-1.3,3.0,3.0],[-2.5,2.88,-1.3],1.05)},
   ov:t=>{P('NAIK KE TEMPAT KERING',470,40,C.DARK,'#fff',fin(t,tMen));if(t>tTel-.2)big('PLN 123',W/2,575,110,C.YEL,{a:fin(t,tTel-.1)})}},
  // 6: listrik mati → cabut colokan, naikkan elektronik (lantai kering)
  {t0:tMati,d3:(t)=>{rumah(0,false,t,ani,stop,colok,tv);stop.position.set(0.33,1.15,-3.15);stop.scale.setScalar(1.7);colok.scale.setScalar(1.5);const k=ez(cl((t-tCol-0.1)/0.4));colok.position.set(0.33,1.15,-3.0+k*0.5);
    const kt=ez(cl((t-tNaik)/0.9));tv.position.set(lerp(0.95,1.18,kt),lerp(0.02,1.55,kt)+0.12*Math.sin(Math.PI*kt),lerp(-2.05,-2.8,kt));tv.rotation.y=lerp(-.5,0,kt);{const w=ez(cl((t-tNaik+.5)/.5));ani.position.set(lerp(0.10,0.60,w),0,lerp(-2.52,-2.12,w));ani.rotation.y=lerp(2.75,2.45,w)};fig(kt>.9?'senang':'serius',t,{y:kt<.05?.25:.2,x:.05});if(t<tNaik-.1)Hu.reach('R',[colok.position.x-.02,1.15,colok.position.z+.12],[.8,-.6,0],ez(cl((t-tMati-.1)/.4)));else{const b=new THREE.Vector3(tv.position.x,tv.position.y+.25,tv.position.z+.1);Hu.reach('L',[b.x+.1,b.y,b.z-.1],[.9,-.5,0]);Hu.reach('R',[b.x-.42,b.y,b.z+.1],[.9,-.5,0])}Hu.update(t);look([lerp(1.7,.9,kt),2.0,1.9],[0.55,1.62,-2.6],1.35)},
   ov:t=>{P('LISTRIK SUDAH MATI?',470,40,C.DARK,'#fff',fin(t,tMati));if(t>tCol-.2)P('CABUT COLOKAN',550,42,C.BLU,'#06121f',fin(t,tCol-.2));if(t>tNaik-.2)P('NAIKKAN ELEKTRONIK',632,42,C.BLU,'#06121f',fin(t,tNaik-.2))}},
  // 7: alat terendam
  {t0:tAlat,d3:(t)=>{rumah(0.55,false,t,kipas,xm,ember,...sandal);hanyut(0.55,t);kipas.position.set(0,0,0.2);kipas.rotation.y=0.1;kipas.userData.bl.rotation.z=0.4;kipas.rotation.z=0.06*Math.sin(t*1.5);sv(xm,ez(cl((t-tJangan)/0.25)),0.8);xm.position.set(0,1.1,0.6);look([0.4,1.7,3.2],[0,1.1,0],1.6)},
   ov:t=>{kipas.rotation.z=0;P('ALAT YANG TERENDAM?',470,44,C.DARK,'#fff',fin(t,tAlat));if(t>tJangan-.2)big('JANGAN DISENTUH',W/2,570,80,C.RED,{a:fin(t,tJangan-.2)})}},
  // 8: surut, pagi, tunggu kering
  {t0:tSet,d3:(t)=>{show(rumahG,ani,kipas,ember,lampu,key,rim,pl,...sandal);malam(true);hanyut(0.03,0);ember.position.y=0.15;ember.rotation.set(0,0,0);B.day();S.environmentIntensity=.55;K.sun.intensity=.0;pl.intensity=0;Rm.kaca.material.color.set('#cfe9ff');cahaya([.2,0,.2],20,2);key.color.set('#fff1dc');PR.studio('#9bd4ff','#4f8fc0');lampu.material.emissiveIntensity=0;lampu.position.set(0,3.6,-1.2);kipasAt(0,false);ani.position.set(0.35,0,0.2);ani.rotation.y=-0.45;{const a=ez(cl((t-tSet)/.5))*(1-ez(cl((t-tJL-.2)/.35))),b=ez(cl((t-tJL-.3)/.35));fig(t>tKering?'senyum':t>tJL?'kaget':'bingung',t,{y:-.25+.4*b,gx:-.3+.5*b,x:.08});Hu.reach('R',[-.62,1.25,.35],[.8,-.6,0],a);if(b>0)Hu.arm('R',[.35,-.9,.3*b],[-.1,-.9+1.7*b,.5]);Hu.update(t)}look([0.5,1.9,3.8],[-0.05,1.58,0.1],1.4)},
   ov:t=>{P('BANJIR SURUT?',470,44,C.DARK,'#fff',fin(t,tSet));if(t>tJL-.2)P('JANGAN LANGSUNG DINYALAKAN',552,36,C.RED,'#fff',fin(t,tJL-.2));if(t>tKering-.2)P('PASTIKAN KERING DULU',630,40,C.GRN,'#06210f',fin(t,tKering-.2))}},
  // 9: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{rumah(0.55,true,t,tangga,ani,ember);hanyut(0.55,t);tangga.position.set(-2.6,0,0.2);ani.position.set(-2.6,1.225,-1.42);ani.rotation.y=0.3;{const a=t>tAkhir;fig(a?'senang':'bingung',t,{y:.05,z:a?.06*Math.sin(t*3):.14});if(a)Hu.arm('L',[.75,-.35,.35],[.25+.35*Math.sin(t*8),1,.25],1.2);else Hu.arm('R',[.25,-.85,.45],[-.55,.85,.25]);Hu.update(t)}look([-1.4,3.0,3.1],[-2.5,2.84,-1.3],1.1)},
   ov:t=>{if(t<tAkhir-.3){big('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});big('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tAkhir-0.2,card:['TEMPAT KERING: MATIKAN MCB','SUDAH KEBANJIRAN: JANGAN SENTUH','TELEPON PLN 123'],clips:[]};
}
