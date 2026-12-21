// e89 — Hoaks dibongkar: telur palsu (format A + kartu). Sumber: Kementan & Satgas Pangan Polri 2018; Sudin KPKP Jakpus (telur mainan).
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const pod=PR.podium('#fdf2e9',3.4);
 const sari=add(PR.chibi(Bk.person({shirt:'#e84393',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}),1.3));
 const om=add(PR.chibi(Bk.person({shirt:'#0984e3',pants:'#2d3436',hair:'#dfe6e9',hairStyle:'short',skin:'#e0ac69'}),1.3));
 const tante=add(PR.chibi(Bk.person({shirt:'#fdcb6e',pants:'#6c5ce7',hair:'#1b1b1b',hairStyle:'long',skin:'#f2c79a'}),1.3));
 const pak=add(PR.chibi(Bk.person({shirt:'#2d3436',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642',hat:'cap'}),1.3));
 const lab=add(PR.chibi(Bk.person({shirt:'#ffffff',pants:'#636e72',hair:'#1b1b1b',hairStyle:'short',skin:'#e0ac69'}),1.3));
 // meja dapur
 const meja=add(new THREE.Group());{const t=box(2.2,0.08,1.0,M('#a0522d',.6));t.position.y=0.9;meja.add(t);for(const x of[-1,1])for(const z of[-0.4,0.4]){const l=box(0.08,0.9,0.08,M('#7f4a24'));l.position.set(x,0.45,z);meja.add(l)}}
 // telur, cangkang, kuning, mangkok
 const egg=add(new THREE.Mesh(new THREE.SphereGeometry(0.09,28,20),M('#f3d9b1',.45)));egg.scale.set(1,1.3,1);
 const shA=add(new THREE.Mesh(new THREE.SphereGeometry(0.09,24,12,0,Math.PI*2,0,Math.PI/2),M('#f3d9b1',.45,{side:THREE.DoubleSide})));shA.scale.set(1,1.3,1);
 const shB=add(new THREE.Mesh(new THREE.SphereGeometry(0.09,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#f3d9b1',.45,{side:THREE.DoubleSide})));shB.scale.set(1,1.3,1);
 const yolk=add(new THREE.Mesh(new THREE.SphereGeometry(0.055,24,16),M('#ffa502',.2,{emissive:'#ff7f00',emissiveIntensity:.15})));
 const bowl=add(new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.14,0.14,32,1,true),M('#dfe6e9',.3,{side:THREE.DoubleSide})));
 const bowlB=add(new THREE.Mesh(new THREE.CircleGeometry(0.14,32),M('#dfe6e9',.3)));bowlB.rotation.x=-Math.PI/2;
 // HP dengan layar REC
 const mkPhone=()=>{const g=new THREE.Group();const b=box(0.16,0.3,0.02,M('#1e272e',.3));const sc=box(0.14,0.27,0.004,M('#111',.2,{emissive:'#74b9ff',emissiveIntensity:.6}));sc.position.z=0.012;g.add(b,sc);g.userData.sc=sc;return add(g)};
 const ph=mkPhone(),ph2=mkPhone(),ph3=mkPhone();
 // lapak pasar: rak telur
 const lapak=add(new THREE.Group());{const t=box(2.4,0.9,0.9,M('#8e6e53',.7));t.position.y=0.45;lapak.add(t);const ap=box(2.6,0.06,1.3,M('#d63031',.6));ap.position.set(0,2.1,0.1);lapak.add(ap);for(const x of[-1.25,1.25]){const p=box(0.06,2.1,0.06,M('#636e72'));p.position.set(x,1.05,0.5);lapak.add(p)}
  for(let r=0;r<3;r++){const tr=box(0.62,0.05,0.62,M('#c8a27a',.9));tr.position.set(-0.75+r*0.75,0.93,0);lapak.add(tr);for(let i=0;i<5;i++)for(let j=0;j<5;j++){const e=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),M(r==1?'#fff4e0':'#e8c39e',.5));e.scale.y=1.25;e.position.set(-0.75+r*0.75-0.24+i*0.12,1.0,-0.24+j*0.12);lapak.add(e)}}}
 // lab: tabung reaksi + mikroskop sederhana
 const labset=add(new THREE.Group());{const t=box(2.2,0.08,0.9,M('#ecf0f1',.4));t.position.y=0.9;labset.add(t);for(const x of[-1,1]){const l=box(0.08,0.9,0.8,M('#bdc3c7'));l.position.set(x,0.45,0);labset.add(l)}
  const rack=box(0.6,0.08,0.18,M('#636e72'));rack.position.set(-0.5,1.0,0);labset.add(rack);['#ffeaa7','#ffa502','#ffeaa7','#f6e58d'].forEach((c,i)=>{const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.3,16),new THREE.MeshPhysicalMaterial({color:'#ffffff',transmission:.8,roughness:.05,transparent:true,opacity:.5}));tb.position.set(-0.72+i*0.15,1.12,0);const lq=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.12,16),M(c,.3));lq.position.set(-0.72+i*0.15,1.03,0);labset.add(tb,lq)});
  const mb=box(0.22,0.06,0.22,M('#2d3436'));mb.position.set(0.55,0.97,0);const ma=box(0.06,0.4,0.06,M('#2d3436'));ma.position.set(0.6,1.18,-0.06);const mt=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,0.22,16),M('#dfe6e9',.3,{metalness:.5}));mt.position.set(0.55,1.3,0.02);mt.rotation.x=0.4;labset.add(mb,ma,mt)}
 // telur mainan (kapsul pink terbelah + mainan)
 const toyA=add(new THREE.Mesh(new THREE.SphereGeometry(0.16,28,14,0,Math.PI*2,0,Math.PI/2),M('#fd79a8',.25,{side:THREE.DoubleSide})));toyA.scale.set(1,1.3,1);
 const toyB=add(new THREE.Mesh(new THREE.SphereGeometry(0.16,28,14,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#fd79a8',.25,{side:THREE.DoubleSide})));toyB.scale.set(1,1.3,1);
 const toyIn=add(new THREE.Group());{const b=box(0.1,0.1,0.1,M('#00cec9',.4));const e1=box(0.03,0.03,0.01,M('#111'));e1.position.set(-0.025,0.02,0.051);const e2=e1.clone();e2.position.x=0.025;toyIn.add(b,e1,e2)}
 const big=add(new THREE.Mesh(new THREE.SphereGeometry(0.5,40,28),M('#f3d9b1',.4)));big.scale.set(1,1.3,1);
 const ok=B.mark(true),xm=B.mark(false);const drop=PR.drops(12,'#7ed6ff');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tKenyal=T('kenyal'),tRekam=T('langsung dia'),tPalsu=T('telur palsu'),tGrup=T('videonya'),tPanik=T('semua panik'),tBenar=T('beneran ada'),tTahun=T('tahun dua'),tKem=T('kementerian pertanian'),tLab=T('uji di'),
  tHasil=T('hasilnya'),tKata=T('kata kementan'),tJak=T('di jakarta'),tMainan=T('mainan anak'),tSiapa=T('siapa yang'),tAneh=T('telur aneh');
 const studio=(top,bot,...ex)=>{PR.studio(top,bot);show(pod,...ex)};
 const dapur=(...ex)=>{studio('#ffe8cc','#f7b267',meja,...ex)};
 const scenes=[
  // 0: pecah telur close-up, kuning jatuh dan memantul
  {t0:0,noFlash:true,d3:(t)=>{dapur(sari,egg,shA,shB,yolk,bowl,bowlB);meja.position.set(0,0,0);bowl.position.set(0,0.98,0.1);bowlB.position.set(0,0.915,0.1);
    sari.position.set(0,0,-0.55);Bk.pose(sari,{aL:-1.3,aR:-1.3,aLz:0.25,aRz:0.25,head:0});
    const k=ez(cl((t-0.25)/0.35));egg.visible=t<0.25;shA.visible=shB.visible=t>=0.25;egg.position.set(0,1.28,0.1);
    shA.position.set(-0.05-k*0.1,1.3+k*0.02,0.1);shA.rotation.z=k*0.9;shB.position.set(0.05+k*0.1,1.26,0.1);shB.rotation.z=-k*0.9;
    const u=Math.max(0,t-0.4);const yb=Math.abs(Math.sin(u*7))*Math.exp(-u*2.2)*0.18;yolk.position.set(0,Math.max(0.975,1.26-u*u*6)+(u>0.27?yb:0),0.1);yolk.scale.set(1,u>0.27?0.85+0.15*Math.abs(Math.cos(u*7)):1,1);
    Bk.expr(sari,t>tKenyal-.2?'kaget':'normal');look([0.3,1.42,0.95],[0,1.28,0.0],2.3)},
   ov:t=>{if(t>tKenyal-.2)P('KUNINGNYA KENYAL KAYAK KARET?',560,38,C.DARK,'#fff',fin(t,tKenyal-.2))}},
  // 1: direkam di HP
  {t0:tRekam,d3:(t)=>{dapur(sari,yolk,bowl,bowlB,ph);sari.position.set(0,0,-0.55);Bk.pose(sari,{aL:0,aR:-1.6,aRz:0.3});Bk.expr(sari,'takut');ph.position.set(0.12,1.45,-0.15);ph.rotation.set(-0.5,0,0);ph.userData.sc.material.emissive.set('#ff7675');ph.userData.sc.material.emissiveIntensity=0.4+0.4*Math.abs(Math.sin(t*5));
    look([0.75,1.6,1.25],[0,1.3,-0.2],2.3)},
   ov:t=>{X.save();X.globalAlpha=Math.abs(Math.sin(t*4));X.fillStyle='#ff3b30';X.beginPath();X.arc(W/2-120,520,14,0,7);X.fill();X.restore();txt('REC',W/2-80,520,34,'#fff',{al:'left',a:1});if(t>tPalsu-.2)P('"TELUR PALSU!"',620,60,C.RED,'#fff',fin(t,tPalsu-.2))}},
  // 2: grup keluarga panik
  {t0:tGrup,d3:(t)=>{studio('#dfe6e9','#74b9ff',om,tante,sari,ph,ph2,ph3);[[om,-0.9],[sari,0],[tante,0.9]].forEach(([p,x],i)=>{p.position.set(x,0,0);p.rotation.y=0;Bk.pose(p,{aR:-1.5,aRz:0.2,head:0.1*Math.sin(t*3+i)});Bk.expr(p,t>tPanik-.2?'takut':'bingung')});
    [ph,ph2,ph3].forEach((q,i)=>{q.position.set(-0.9+i*0.9+0.12,1.35,0.35);q.rotation.set(-0.3,0,0);q.userData.sc.material.emissive.set('#55efc4');q.userData.sc.material.emissiveIntensity=0.6});look([0,1.8,3.2],[0,1.3,0],2.2)},
   ov:t=>{['TELUR PALSU!!','WASPADA BUN','JANGAN BELI TELUR!'].forEach((s,i)=>{const a=fin(t,tGrup+0.3+i*0.45);if(a>0){const y=470+i*95;X.save();X.globalAlpha=a;X.fillStyle='#dcf8c6';X.beginPath();X.roundRect(170+i*70,y-34,560,68,22);X.fill();X.restore();txt(s,450+i*70,y,34,'#111',{a,sh:false})}})}},
  // 3: beneran? telur besar berputar
  {t0:tBenar,d3:(t)=>{studio('#a29bfe','#341f97',big);pod.visible=false;big.position.set(0,1.2,0);big.rotation.y=t*1.5;big.rotation.z=0.15*Math.sin(t*2);look([0,1.3,3.4],[0,1.15,0],1.9)},
   ov:t=>{txt('?',W/2+230,560,200,C.YEL,{a:fin(t,tBenar+.1)});P('BENERAN ADA TELUR PALSU?',780,44,C.DARK,'#fff',fin(t,tBenar))}},
  // 4: 2018, petugas turun ke pasar ambil sampel
  {t0:tTahun,d3:(t)=>{studio('#ffeaa7','#e17055',lapak,pak,egg);pod.visible=true;lapak.position.set(0,0,-0.6);pak.position.set(0.7,0,0.5);pak.rotation.y=-0.6;Bk.pose(pak,{aR:-1.2,aRz:0.1});Bk.expr(pak,'normal');
    const k=ez(cl((t-tKem-0.6)/0.8));egg.visible=t>tKem;egg.position.set(lerp(0.0,0.62,k),lerp(1.0,1.25,k),lerp(-0.6,0.15,k));look([1.1,1.9,3.3],[0.2,1.1,-0.1],2.5)},
   ov:t=>{txt('2018',W/2,480,120,C.YEL,{a:fin(t,tTahun)});if(t>tKem-.2)P('KEMENTAN + SATGAS PANGAN POLRI',610,34,C.DARK,'#fff',fin(t,tKem-.2))}},
  // lab
  {t0:tLab,d3:(t)=>{studio('#c7ecee','#22a6b3',labset,lab);labset.position.set(0,0,-0.3);lab.position.set(0.95,0,-0.5);lab.rotation.y=-0.5;Bk.pose(lab,{aL:-1.0,aR:-1.0});Bk.expr(lab,'bingung');look([0.4,1.6,1.6],[0.1,1.15,-0.3],2.4)},
   ov:t=>{P('UJI LABORATORIUM',560,46,C.BLU,'#06121f',fin(t,tLab))}},
  // 5: hasil — tidak ada
  {t0:tHasil,d3:(t)=>{studio('#55efc4','#00a383',big,ok);pod.visible=false;big.position.set(-0.25,1.15,0);big.rotation.y=t*0.8;ok.position.set(0.55,1.5,0.4);{const q=ez(cl((t-tHasil-0.4)/0.3));ok.scale.setScalar(Math.max(q,0.01)*0.55);ok.visible=q>0.02}look([0,1.3,3.4],[0.1,1.15,0],1.9)},
   ov:t=>{txt('TIDAK ADA',W/2,470,96,'#fff',{a:fin(t,tHasil+.3)});txt('TELUR PALSU',W/2,570,96,C.YEL,{a:fin(t,tHasil+.5)});if(t>tKata-.2)P('KEMENTAN: TELUR NGGAK BISA DIPALSUKAN',700,30,C.DARK,'#fff',fin(t,tKata-.2))}},
  // 6: Jakarta Pusat — telur mainan
  {t0:tJak,d3:(t)=>{studio('#fab1a0','#e84393',toyA,toyB,toyIn);pod.visible=false;const k=ez(cl((t-tMainan+0.4)/0.6));toyA.position.set(0,1.2+k*0.22,0);toyB.position.set(0,1.2-k*0.05,0);toyA.rotation.z=k*0.4;toyIn.position.set(0,1.22,0);toyIn.rotation.y=t;toyIn.scale.setScalar(Math.max(k,0.01));toyIn.visible=k>0.02;
    look([0,1.35,1.6],[0,1.25,0],1.7)},
   ov:t=>{P('JAKARTA PUSAT',480,40,C.DARK,'#fff',fin(t,tJak));if(t>tMainan-.4)P('TERNYATA TELUR MAINAN ANAK',580,40,C.YEL,'#111',fin(t,tMainan-.4))}},
  // 7: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{dapur(sari,ph,bowl,bowlB,yolk);pod.visible=true;sari.position.set(0,0,-0.55);Bk.pose(sari,{aR:-1.4,aRz:0.2});Bk.expr(sari,t>tAneh?'senang':'bingung');ph.position.set(0.12,1.4,-0.2);ph.rotation.set(-0.4,0,0);ph.userData.sc.material.emissive.set('#74b9ff');
    bowl.position.set(0,0.98,0.1);bowlB.position.set(0,0.915,0.1);yolk.position.set(0,0.975,0.1);yolk.scale.set(1,0.85,1);look([0.6,1.7,1.9],[0,1.25,-0.2],2.4)},
   ov:t=>{if(t<tAneh-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tAneh-0.2,card:['ISU TELUR PALSU SUDAH DIUJI LAB','HASILNYA: TIDAK ADA TELUR PALSU','CEK DULU SEBELUM SHARE'],clips:[]};
}
