// e84 — Uji hitung: rice cooker, yang boros masak atau warm? (format B, pakai kartu)
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const ibu=add(Bk.person({shirt:'#e84393',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}));
 const adik=add(Bk.person({shirt:'#00b894',pants:'#0984e3',hair:'#1b1b1b',hairStyle:'spiky',skin:'#e0ac69'}));adik.scale.setScalar(0.85);
 // meja dapur + rice cooker + colokan
 const dapur=add(new THREE.Group());{const m=box(2.6,0.9,0.8,M('#dfe6e9',.6));m.position.set(0,0.45,-22.6);dapur.add(m);const top=box(2.7,0.06,0.85,M('#636e72',.4));top.position.set(0,0.93,-22.6);dapur.add(top);
  const sk=box(0.26,0.18,0.05,M('#ecf0f1',.5));sk.position.set(0.9,1.35,-23.15);dapur.add(sk);for(const x of [0.86,0.94]){const h=box(0.025,0.07,0.02,M('#2d3436'));h.position.set(x,1.35,-23.12);dapur.add(h)}}
 const rc=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.32,0.42,28),M('#f5f6fa',.35));b.position.y=0.21;const lid=new THREE.Mesh(new THREE.SphereGeometry(0.34,28,14,0,Math.PI*2,0,Math.PI/2),M('#dfe4ea',.3));lid.position.y=0.42;lid.scale.y=0.45;
  const knob=box(0.12,0.05,0.12,M('#2d3436'));knob.position.y=0.6;const pnl=box(0.26,0.16,0.05,M('#2f3542',.4));pnl.position.set(0,0.2,0.32);
  const lc=box(0.07,0.05,0.02,M('#550000',.4,{emissive:'#ff3b30',emissiveIntensity:0}));lc.position.set(-0.06,0.22,0.35);const lw=box(0.07,0.05,0.02,M('#553300',.4,{emissive:'#ffcc00',emissiveIntensity:0}));lw.position.set(0.06,0.22,0.35);
  rc.add(b,lid,knob,pnl,lc,lw);rc.userData={lc,lw}}
 rc.position.set(0,0.96,-22.6);
 const kabel=add(box(0.03,0.03,0.9,M('#2d3436')));kabel.position.set(0.55,1.0,-22.85);kabel.rotation.y=1.0;
 const setLamp=(cook,warm)=>{rc.userData.lc.material.emissiveIntensity=cook?2.2:0;rc.userData.lw.material.emissiveIntensity=warm?2.2:0};
 const uap=B.stream(26,'#ffffff',0.04);
 // meteran token di dinding
 const met=add(new THREE.Group());{const b=box(0.5,0.62,0.12,M('#dfe6e9',.5));const scr=box(0.36,0.14,0.02,M('#0b3d2e',.3,{emissive:'#1abc9c',emissiveIntensity:.5}));scr.position.set(0,0.12,0.07);const kp=box(0.36,0.24,0.02,M('#636e72',.5));kp.position.set(0,-0.14,0.07);met.add(b,scr,kp)}met.position.set(-1.4,1.7,-23.1);
 // jam dinding dengan jarum
 const jam=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.05,28),M('#fff',.4));f.rotation.x=Math.PI/2;const r=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.03,8,28),M('#2d3436'));jam.add(f,r);
  const hj=box(0.03,0.16,0.02,M('#2d3436'));hj.geometry.translate(0,0.08,0);hj.position.z=0.04;const mn=box(0.02,0.25,0.02,M('#d63031'));mn.geometry.translate(0,0.12,0);mn.position.z=0.05;jam.add(hj,mn);jam.userData={hj,mn}}jam.position.set(0,2.2,-23.1);
 // grafik batang kWh
 [dapur,rc,kabel,jam].forEach(g=>g.position.x+=2.2);met.position.x=1.1;
 const bM=PR.bar('#4fb3ff'),bW=PR.bar('#ff9f43');bM.position.set(-0.7,0,-30);bW.position.set(0.7,0,-30);const lantai=add(box(4,0.1,2,M('#2f3542',.6)));lantai.position.set(0,-0.05,-30);
 const koin=B.burst(40,'#f1c40f',0.06);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKata=T('katanya'),tAda=T('ada juga'),tUji=T('kita uji'),tRice=T('rice cooker biasa'),tCuma=T('itu cuma'),tHabis=T('habis matang'),tLihat=T('kelihatannya kecil'),tMasalah=T('masalahnya'),
  tSepuluh=T('sepuluh jam'),tHampir=T('hampir nol'),tEmpat=T('empat kali'),tBulan=T('sebulan'),tPuluhan=T('puluhan ribu'),tHasil=T('hasil ujinya'),tSiapa=T('siapa yang'),tCabut=T('cabut kalau');
 const DX=2.2;const lk=(p,tg,f)=>look([p[0]+DX,p[1],p[2]],[tg[0]+DX,tg[1],tg[2]],f);
 const stand=(p,x,z,ry=0)=>{p.position.set(x+DX,0,z);p.rotation.set(0,ry,0)};
 const kitchen=(...ex)=>{B.day();S.background=new THREE.Color('#f3e5c8');show(B.room,dapur,rc,kabel,met,jam,...ex)};
 const rcCam=(f=1.5)=>lk([0.3,1.75,-20.6],[0,1.2,-22.6],f*1.25);
 const scenes=[
  {t0:0,noFlash:true,d3:(t)=>{kitchen(ibu);stand(ibu,-0.35,-22.1,Math.PI+0.6);Bk.expr(ibu,'kaget');Bk.pose(ibu,{aR:-1.9});setLamp(false,true);lk([0.9,1.9,-20.0],[-0.9,1.5,-23],1.3)},
   ov:t=>{const v=(3.2-Math.min(t,1.6)*1.2).toFixed(1).replace('.',',');P(`TOKEN: ${v} kWh`,520,44,C.RED,'#fff',fin(t,0.1))}},
  {t0:tKata,d3:(t)=>{kitchen(ibu,uap);stand(ibu,-0.75,-22.0,0.9);Bk.expr(ibu,'bingung');Bk.pose(ibu,{aL:-1.5});setLamp(true,false);uap.run(t,new THREE.Vector3(DX+0,1.75+((t*0.8)%1)*0.01,-22.6),-0.6,0.1);lk([0.2,1.8,-19.5],[-0.3,1.3,-22.4],1.5)},
   ov:t=>P('KATANYA: GARA-GARA MASAK NASI',540,32,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,d3:(t)=>{kitchen(adik);stand(adik,0.8,-21.9,-0.5);Bk.expr(adik,'senang');Bk.pose(adik,{aR:-1.5});setLamp(false,true);lk([0.5,1.6,-19.6],[0.4,1.15,-22.3],1.5)},
   ov:t=>P('ADA YANG YAKIN: WARM ITU HEMAT',540,32,C.YEL,'#111',fin(t,tAda))},
  {t0:tUji,d3:(t)=>{kitchen();setLamp(false,false);rc.rotation.y=t*0.8;rcCam(1.35)},
   ov:t=>{txt('UJI HITUNG',W/2,520,96,C.YEL,{a:fin(t,tUji)});txt('pakai angka, bukan perasaan',W/2,610,40,'#fff',{a:fin(t,tUji+.3)})}},
  {t0:tRice,d3:(t)=>{kitchen(uap);rc.rotation.y=0;setLamp(true,false);uap.run(t,new THREE.Vector3(DX+0,1.75,-22.6),-0.6,0.1);rcCam(1.4)},
   ov:t=>{P('MASAK: ± 400 W × ½ JAM',520,38,C.RED,'#fff',fin(t,tRice+.2));if(t>tCuma-.2)P('= 0,2 kWh',620,56,C.GRN,'#06210f',fin(t,tCuma-.2))}},
  {t0:tHabis,d3:(t)=>{kitchen();setLamp(false,true);rc.rotation.y=0;lk([0.05,1.4,-21.2],[0,1.15,-22.6],1.15)},
   ov:t=>{P('MATANG → PINDAH KE WARM',520,34,C.DARK,'#fff',fin(t,tHabis));P('WARM: 40–80 W',620,50,C.YEL,'#111',fin(t,tHabis+.9));if(t>tLihat-.2)P('KELIHATANNYA KECIL...',720,32,C.BLU,'#06121f',fin(t,tLihat-.2))}},
  {t0:tMasalah,d3:(t)=>{kitchen();setLamp(false,true);const s=(t-tMasalah)*5;jam.userData.mn.rotation.z=-s*2.4;jam.userData.hj.rotation.z=-s*0.2;lk([0.4,1.8,-19.9],[0.1,1.6,-23],1.35)},
   ov:t=>P('WARM DIBIARKAN SEHARIAN',540,38,C.RED,'#fff',fin(t,tMasalah+.3))},
  // grafik
  {t0:tSepuluh,d3:(t)=>{S.background=new THREE.Color('#1e2a38');show(bM,bW,lantai);bM.setH(0.55);bW.setH(lerp(0.05,2.2,ez(cl((t-tSepuluh-0.3)/2.2))));look([0,1.3,-25.0],[0,1.05,-30],1.55)},
   ov:t=>{P('10 JAM × 80 W',470,40,C.DARK,'#fff',fin(t,tSepuluh));if(t>tHampir-.2)P('≈ 0,8 kWh',560,52,C.YEL,'#111',fin(t,tHampir-.2));
    pill('MASAK 0,2',W/2-170,1090,30,C.BLU,'#06121f',fin(t,tSepuluh+.2));pill('WARM 0,8',W/2+170,1090,30,'#ff9f43','#111',fin(t,tSepuluh+.2));if(t>tEmpat-.2)txt('4× LIPAT!',W/2,680,92,C.RED,{a:fin(t,tEmpat-.2)})}},
  {t0:tBulan,d3:(t)=>{kitchen(koin);setLamp(false,true);koin.run(t,tBulan+0.2,new THREE.Vector3(DX+0,1.6,-22.5),{sp:2,dur:1.6,up:0.9,spread:3.1});rcCam(1.8)},
   ov:t=>{P('SEBULAN: > 20 kWh',520,44,C.YEL,'#111',fin(t,tBulan));if(t>tPuluhan-.2)P('PULUHAN RIBU RUPIAH, CUMA NGANGETIN NASI',620,28,C.RED,'#fff',fin(t,tPuluhan-.2))}},
  {t0:tHasil,d3:(t)=>{kitchen(ibu);setLamp(false,t<tCabut);stand(ibu,0.95,-22.0,-2.6);Bk.expr(ibu,'senang');Bk.pose(ibu,{aR:t>tCabut?-1.2:-0.2});kabel.visible=true;lk([2.0,1.8,-20.2],[0.6,1.3,-22.8],1.3)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tHasil-.1,card:['YANG BOROS: WARM KELAMAAN','MASAK CUMA ± 0,2 kWh','CABUT KALAU NGGAK DIMAKAN'],hook:{lines:['NASI ANGET SEHARIAN','BIKIN TOKEN BOROS?'],t1:tKata},clips:[]};
}
