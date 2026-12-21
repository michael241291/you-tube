// e93 — Hoaks dibongkar: ayam broiler disuntik hormon (format C + kartu). Sumber: UU 18/2009 Peternakan & Kesehatan Hewan; Kementan Ditjen PKH; pakar IPB.
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const pod=PR.podium('#fdf2e9',3.4);
 const rani=add(PR.chibi(Bk.person({shirt:'#fd79a8',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#e0ac69'}),1.3));
 const teman=add(PR.chibi(Bk.person({shirt:'#00b894',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'spiky',skin:'#c68642'}),1.3));
 const peternak=add(PR.chibi(Bk.person({shirt:'#e17055',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642',hat:'cap'}),1.3));
 const meja=add(new THREE.Group());{const t=box(2.0,0.08,1.0,M('#a0522d',.6));t.position.y=0.8;meja.add(t);for(const x of[-0.9,0.9])for(const z of[-0.4,0.4]){const l=box(0.08,0.8,0.08,M('#7f4a24'));l.position.set(x,0.4,z);meja.add(l)}
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.22,0.03,28),M('#fff',.3));pl.position.set(0,0.86,0.15);meja.add(pl)}
 // paha ayam goreng
 const paha=add(new THREE.Group());{const d=new THREE.Mesh(new THREE.SphereGeometry(0.09,20,14),M('#b5651d',.7));d.scale.set(1,1.35,1);d.position.y=0.1;const b=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.022,0.12,10),M('#f5f0e1',.5));b.position.y=-0.04;const k=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),M('#f5f0e1',.5));k.position.y=-0.11;paha.add(d,b,k)}
 // suntikan
 const suntik=add(new THREE.Group());{const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.5,20),new THREE.MeshPhysicalMaterial({color:'#fff',transmission:.8,transparent:true,opacity:.5,roughness:.05}));const lq=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.3,20),M('#ffeaa7',.2,{emissive:'#fdcb6e',emissiveIntensity:.3}));lq.position.y=-0.08;
  const pl=box(0.03,0.35,0.03,M('#dfe6e9'));pl.position.y=0.38;const pt=box(0.16,0.02,0.16,M('#636e72'));pt.position.y=0.55;const nd=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.005,0.22,8),M('#b2bec3',.2,{metalness:.9}));nd.position.y=-0.36;suntik.add(tb,lq,pl,pt,nd)}
 // ayam blocky
 const mkAyam=(s=1)=>{const g=new THREE.Group();const wh=M('#fbfbfb',.7);const bd=box(0.5,0.4,0.6,wh);bd.position.y=0.45;const hd=box(0.26,0.28,0.26,wh);hd.position.set(0,0.8,0.28);const cm=box(0.06,0.12,0.18,M('#e74c3c',.5));cm.position.set(0,1.0,0.28);
  const bk=box(0.1,0.07,0.12,M('#f39c12',.5));bk.position.set(0,0.78,0.46);const wt=box(0.05,0.1,0.05,M('#e74c3c',.5));wt.position.set(0,0.69,0.43);const e1=box(0.04,0.05,0.01,M('#111'));e1.position.set(-0.08,0.85,0.415);const e2=e1.clone();e2.position.x=0.08;
  g.add(bd,hd,cm,bk,wt,e1,e2);for(const x of[-0.12,0.12]){const l=box(0.05,0.25,0.05,M('#f39c12',.5));l.position.set(x,0.12,0.05);g.add(l)}g.scale.setScalar(s);return PR.cs(add(g))};
 const ayam=mkAyam(1.6);const gen=[0.6,0.85,1.15,1.5].map(s=>mkAyam(s));
 // karung pakan + DNA
 const karung=add(new THREE.Group());{const k=box(0.7,0.9,0.4,M('#d4a373',.9));k.position.y=0.45;const lb=box(0.5,0.3,0.01,M('#2ecc71',.5));lb.position.set(0,0.55,0.21);karung.add(k,lb)}
 const telur=add(new THREE.Mesh(new THREE.SphereGeometry(0.22,24,16),M('#f3d9b1',.45)));telur.scale.y=1.3;
 const dna=add(new THREE.Group());for(let i=0;i<16;i++){const a=i*0.55,y=i*0.12;for(const s of[1,-1]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),M(s>0?'#0984e3':'#e84393',.3));b.position.set(Math.cos(a)*0.25*s,y,Math.sin(a)*0.25*s);dna.add(b)}const r=box(0.5,0.02,0.02,M('#dfe6e9'));r.position.y=y;r.rotation.y=-a;dna.add(r)}
 const dok=add(new THREE.Group());{const p=box(0.8,1.05,0.02,M('#fff',.8));dok.add(p);for(let i=0;i<6;i++){const l=box(0.6,0.025,0.01,M('#b2bec3'));l.position.set(0,0.3-i*0.1,0.015);dok.add(l)}}
 // kandang modern: puluhan ribu ayam (instanced)
 const N=1400;const kand=add(new THREE.Group());{const fl=box(22,0.05,9,M('#d6c7a1',.9));kand.add(fl);const rf=box(22,0.1,9.4,M('#95a5a6',.6));rf.position.y=3.2;const w1=box(22,3.2,0.1,M('#bdc3c7',.7));w1.position.set(0,1.6,-4.6);kand.add(rf,w1);
  for(let i=0;i<8;i++){const lp=box(0.4,0.05,0.4,M('#fff',.2,{emissive:'#fff3c4',emissiveIntensity:1.2}));lp.position.set(-9+i*2.6,3.1,0);kand.add(lp)}
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(0.16,0.14,0.2),M('#fbfbfb',.7),N);const ic=new THREE.InstancedMesh(new THREE.BoxGeometry(0.03,0.05,0.06),M('#e74c3c',.5),N);const o=new THREE.Object3D();
  for(let i=0;i<N;i++){o.position.set(-10.5+rnd(i)*21,0.1,-4.3+rnd(i*3)*8.6);o.rotation.y=rnd(i*5)*6.28;o.updateMatrix();im.setMatrixAt(i,o.matrix);o.position.y=0.2;o.translateZ(0.08);o.updateMatrix();ic.setMatrixAt(i,o.matrix)}kand.add(im,ic)}
 const xm=B.mark(false),ok=B.mark(true);const sweat=PR.drops(10,'#7ed6ff');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tTeriak=T('teriak'),tSuntik=T('ayam suntik'),tRani2=T('rani langsung'),tBen=T('beneran'),tDua=T('dua hal'),tBibit=T('bibitnya'),tPakan=T('pakannya'),tHormon=T('hormon justru'),tPakar=T('pakar'),tCoba=T('coba bayangin'),tMau=T('mau disuntik'),tSiapa=T('siapa yang'),tAkhir=T('ayam broiler',I('kita cari'));
 const studio=(a,b,...ex)=>{PR.studio(a,b);show(pod,...ex)};
 const makan=(...ex)=>{studio('#ffeaa7','#fab1a0',meja,rani,paha,...ex);meja.position.set(0,0,0);rani.position.set(0,0,-0.7);Bk.pose(rani,{aR:-1.7,aRz:0.15});paha.position.set(0.36,1.3,-0.3);paha.rotation.set(0.3,0,-0.6)};
 const scenes=[
  // 0: Rani makan — teman teriak
  {t0:0,noFlash:true,d3:(t)=>{makan(teman);const ch=t<tTeriak?Math.abs(Math.sin(t*9)):0;Bk.expr(rani,t>tTeriak+.2?'kaget':(ch>0.5?'senang':'normal'));teman.position.set(-1.05,0,-0.2);teman.rotation.y=0.9;Bk.pose(teman,{aR:-1.6,aRz:0.4,lean:-0.1});Bk.expr(teman,t>tTeriak?'marah':'normal');
    look([0.4,1.75,2.2],[-0.3,1.35,-0.4],1.75)},
   ov:t=>{if(t>T('jangan dimakan')-.15){const s=lerp(1.4,1,ez(cl((t-T('jangan dimakan')+.15)/0.2)));X.save();X.translate(W/2,520);X.scale(s,s);pill('JANGAN DIMAKAN!',0,0,58,C.RED,'#fff',fin(t,T('jangan dimakan')-.15));X.restore()}}},
  // 1: suntik hormon (bayangan teman)
  {t0:tSuntik,d3:(t)=>{studio('#2d3436','#0b0b0b',paha,suntik);pod.visible=false;paha.position.set(0,1.1,0);paha.rotation.set(0,0,-0.3);paha.scale.setScalar(4);const k=ez(cl((t-tSuntik-0.2)/0.6));suntik.position.set(0.55-k*0.28,1.75-k*0.25,0.1);suntik.rotation.z=0.7;look([0,1.2,2.2],[0,1.2,0],1.3)},
   ov:t=>{txt('"AYAM SUNTIK HORMON!"',W/2,520,58,C.YEL,{a:fin(t,tSuntik)})}},
  // 2: Rani berhenti ngunyah
  {t0:tRani2,d3:(t)=>{makan(teman);paha.scale.setScalar(1);Bk.expr(rani,'takut');teman.position.set(-1.05,0,-0.2);teman.rotation.y=0.9;Bk.pose(teman,{aR:-1.6,aRz:0.4});Bk.expr(teman,'marah');look([0.25,1.75,1.3],[0,1.6,-0.5],1.6)},
   ov:t=>{}},
  // 3: beneran?
  {t0:tBen,d3:(t)=>{studio('#a29bfe','#341f97',ayam);ayam.position.set(0,0,0);ayam.rotation.y=-0.5+0.2*Math.sin(t*2);look([0.6,1.4,3.2],[0,0.95,0],1.95)},
   ov:t=>{txt('?',W/2+200,560,180,C.YEL,{a:fin(t,tBen)});P('BENERAN DISUNTIK HORMON?',780,40,C.DARK,'#fff',fin(t,tBen))}},
  // 4: dua hal: bibit & pakan
  {t0:tDua,d3:(t)=>{studio('#c7ecee','#22a6b3',telur,karung);telur.position.set(-0.65,1.0*0+0.3,0);sv(telur,ez(cl((t-T('bibit dan')+.1)/0.3)),1);telur.scale.y*=1.3;karung.position.set(0.65,0,0);sv(karung,ez(cl((t-T('pakan.')+.1)/0.3)),1);look([0,1.4,3.0],[0,0.5,0],2.0)},
   ov:t=>{P('CEPAT GEDE KARENA 2 HAL',480,40,C.DARK,'#fff',fin(t,tDua));if(t>T('bibit dan')-.1)txt('BIBIT',W/2-210,1040,56,C.YEL,{a:fin(t,T('bibit dan')-.1)});if(t>T('pakan.')-.1)txt('PAKAN',W/2+210,1040,56,C.YEL,{a:fin(t,T('pakan.')-.1)})}},
  // 5: seleksi puluhan tahun — generasi makin besar
  {t0:tBibit,d3:(t)=>{studio('#ffeaa7','#e1b12c',...gen);gen.forEach((g,i)=>{g.position.set(-1.6+i*1.05,0,0);g.rotation.y=-0.4;const k=ez(cl((t-tBibit-0.3-i*0.45)/0.35));g.visible=k>0.02;g.scale.setScalar([0.6,0.85,1.15,1.5][i]*Math.max(k,0.01))});look([0,1.6,4.6],[0,0.75,0],1.6)},
   ov:t=>{P('SELEKSI & PERSILANGAN',480,40,C.DARK,'#fff',fin(t,tBibit));P('PULUHAN TAHUN',560,44,C.YEL,'#111',fin(t,T('puluhan')-.1))}},
  // 6: pakan diatur ketat
  {t0:tPakan,d3:(t)=>{studio('#c7ecee','#22a6b3',karung,ayam);karung.position.set(0.7,0,0);karung.scale.setScalar(1);ayam.position.set(-0.5,0,0);ayam.rotation.y=0.6;ayam.children[1].rotation.x=0.3*Math.max(0,Math.sin(t*8));look([0,1.4,3.2],[0.1,0.7,0],1.95)},
   ov:t=>{P('PAKAN DIATUR KETAT',480,44,C.DARK,'#fff',fin(t,tPakan))}},
  // 7: hormon dilarang UU 18/2009
  {t0:tHormon,d3:(t)=>{studio('#fab1a0','#d63031',suntik,dok,xm);suntik.position.set(-0.5,1.2,0);suntik.rotation.z=0.5;dok.position.set(0.45,1.2,-0.1);dok.rotation.y=-0.25;sv(xm,ez(cl((t-T('dilarang')-.05)/0.25)),0.55);xm.position.set(-0.5,1.2,0.3);look([0,1.3,2.6],[0,1.15,0],1.75)},
   ov:t=>{P('HORMON DILARANG',480,48,C.DARK,'#fff',fin(t,T('dilarang')-.1));if(t>T('peternakan')-.2)P('UU NO. 18 TAHUN 2009',560,40,C.YEL,'#111',fin(t,T('peternakan')-.2))}},
  // 8: pakar IPB — genetik
  {t0:tPakar,d3:(t)=>{studio('#dff9fb','#74b9ff',dna,ayam);dna.position.set(-0.6,0.3,0);dna.rotation.y=t*1.2;ayam.position.set(0.55,0,0);ayam.rotation.y=-0.6;look([0,1.5,3.6],[0,1.0,0],1.75)},
   ov:t=>{P('PAKAR IPB:',480,40,C.DARK,'#fff',fin(t,tPakar));if(t>T('genetik')-.2)P('KARENA GENETIK',560,44,C.BLU,'#06121f',fin(t,T('genetik')-.2));if(t>T('bukan suntikan')-.2)P('BUKAN SUNTIKAN',640,44,C.RED,'#fff',fin(t,T('bukan suntikan')-.2))}},
  // 9: kandang puluhan ribu ayam — mau disuntik satu-satu?
  {t0:tCoba,d3:(t)=>{B.day();S.background=new THREE.Color('#dfe6e9');show(kand,peternak,suntik,sweat);peternak.position.set(0,0,3.0);peternak.rotation.y=0;Bk.pose(peternak,{aR:-1.4,aRz:0.2});Bk.expr(peternak,t>tMau?'takut':'bingung');suntik.position.set(0.32,1.25,3.3);suntik.rotation.z=1.2;
    sweat.run(t,tMau,new THREE.Vector3(0.25,2.0,3.05),{sp:0.6,dur:0.8,up:0.3,spread:0.4,grav:1.2});const k=ez(cl((t-tCoba)/2.2));look([lerp(0.6,3,k),lerp(1.8,5.5,k),lerp(5.0,9.5,k)],[0,lerp(1.4,0.6,k),lerp(3,0,k)],1.0)},
   ov:t=>{if(t>T('puluhan ribu')-.2)P('PULUHAN RIBU AYAM',480,48,C.DARK,'#fff',fin(t,T('puluhan ribu')-.2));if(t>tMau-.2)P('MAU DISUNTIK SATU-SATU?',570,44,C.YEL,'#111',fin(t,tMau-.2))}},
  // 10: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{makan(teman,ok);paha.scale.setScalar(1);const ch=Math.abs(Math.sin(t*9));Bk.expr(rani,ch>0.5?'senang':'normal');teman.position.set(-1.05,0,-0.2);teman.rotation.y=0.9;Bk.pose(teman,{aR:-2.4*Math.max(0,Math.sin(t*3)),aRz:0.3});Bk.expr(teman,'senang');
    ok.position.set(0.8,2.3,-0.5);sv(ok,ez(cl((t-tSiapa-0.3)/0.3)),0.4);look([0.4,1.85,2.4],[-0.3,1.45,-0.4],1.85)},
   ov:t=>{if(t<tAkhir-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tAkhir-0.2,card:['BROILER CEPAT BESAR: BIBIT & PAKAN','HORMON DILARANG UU 18/2009','MASAK AYAM SAMPAI MATANG'],clips:[]};
}
