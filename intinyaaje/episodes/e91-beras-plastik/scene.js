// e91 — Hoaks dibongkar: beras plastik Bekasi 2015 (format B uji hasil lab + kartu). Sumber: Setkab/Kapolri 26-5-2015, Republika 28-5-2015 (UI & IPB), Suara 2-11-2015 (kasus dihentikan), BPOM.
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const pod=PR.podium('#f5f6fa',3.4);
 const dewi=add(PR.chibi(Bk.person({shirt:'#00b894',pants:'#2d3436',hair:'#2c1b10',hairStyle:'long',skin:'#c68642'}),1.3));
 const pol=add(PR.chibi(Bk.person({shirt:'#8d6e63',pants:'#5d4037',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642',hat:'cap'}),1.3));
 // gerobak bubur
 const gerobak=add(new THREE.Group());{const b=box(1.8,0.8,0.8,M('#0984e3',.5));b.position.y=0.75;const top=box(1.9,0.06,0.9,M('#dfe6e9',.4));top.position.y=1.18;const kaca=box(1.7,0.5,0.04,new THREE.MeshPhysicalMaterial({color:'#dff9fb',transmission:.7,transparent:true,opacity:.4}));kaca.position.set(0,1.45,0.4);
  gerobak.add(b,top,kaca);for(const x of[-0.7,0.7]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.08,24),M('#2d3436',.8));w.rotation.x=Math.PI/2;w.position.set(x,0.3,0.45);gerobak.add(w)}
  const pan=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.28,0.25,28),M('#b2bec3',.25,{metalness:.7}));pan.position.set(-0.6,1.33,-0.25);gerobak.add(pan)}
 // mangkok nasi + butir
 const bowl=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#ffffff',.25,{side:THREE.DoubleSide}));const fill=new THREE.Mesh(new THREE.SphereGeometry(0.2,28,14,0,Math.PI*2,0,Math.PI/2),M('#fbfbf7',.8));fill.scale.y=0.35;bowl.add(b,fill)}
 const grains=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.012,8,6),M('#fbfbf2',.5),60));{const o=new THREE.Object3D();for(let i=0;i<60;i++){const a=rnd(i)*6.28,r=Math.sqrt(rnd(i*3))*0.17;o.position.set(Math.cos(a)*r,0.06+rnd(i*5)*0.02,Math.sin(a)*r);o.scale.set(1,1,2.4);o.rotation.y=rnd(i*7)*3;o.updateMatrix();grains.setMatrixAt(i,o.matrix)}}
 // TV berita
 const tv=add(new THREE.Group());{const b=box(1.6,1.0,0.12,M('#2d3436',.4));const sc=box(1.48,0.88,0.02,M('#111',.3,{emissive:'#d63031',emissiveIntensity:.5}));sc.position.z=0.07;const st=box(0.1,0.5,0.1,M('#2d3436'));st.position.y=-0.75;tv.add(b,sc,st)}
 // tabung lab
 const mkTube=(col)=>{const g=new THREE.Group();const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.6,20,1,true),new THREE.MeshPhysicalMaterial({color:'#fff',transmission:.85,roughness:.05,transparent:true,opacity:.35,side:THREE.DoubleSide}));gl.position.y=0.3;
  const lq=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.3,20),M(col,.2,{emissive:col,emissiveIntensity:.35}));lq.position.y=0.16;g.add(gl,lq);g.userData.lq=lq;return add(g)};
 const tubes=['#e74c3c','#2ecc71','#2ecc71','#2ecc71','#2ecc71'].map(mkTube);
 // berkas kasus
 const berkas=add(new THREE.Group());{const f=box(0.9,0.06,1.2,M('#f6b93b',.7));const p=box(0.8,0.02,1.1,M('#fff',.8));p.position.y=0.04;berkas.add(f,p)}
 // biji plastik vs beras
 const karung=add(new THREE.Group());{const k=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.5,0.9,16),M('#c8a165',.95));k.position.y=0.45;karung.add(k)}
 const pelet=add(new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03,0.03,0.035,12),M('#ffffff',.1,{metalness:.1}),80));
 const beras=add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,10,8),M('#f5f0e1',.6),80));
 {const o=new THREE.Object3D();for(let i=0;i<80;i++){const a=rnd(i)*6.28,r=Math.sqrt(rnd(i*3))*0.42;o.position.set(Math.cos(a)*r,0.92+rnd(i*5)*0.04,Math.sin(a)*r);o.rotation.set(rnd(i*7)*3,rnd(i*9)*3,0);o.scale.set(1,1,1);o.updateMatrix();pelet.setMatrixAt(i,o.matrix);
  o.scale.set(1,1,2.6);o.updateMatrix();beras.setMatrixAt(i,o.matrix)}}
 const karung2=karung.clone();add(karung2);
 const xm=B.mark(false),ok=B.mark(true);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tAneh=T('nasinya aneh'),tKabar=T('kabar beras'),tSatu=T('satu laboratorium'),tPos=T('positif'),tTapi=T('tapi sampel'),tPus=T('puslabfor'),tBpom=T('bpom'),tKdag=T('perdagangan'),tKtan=T('pertanian'),tHasil=T('hasilnya negatif'),
  tUI=T('polri bahkan'),tTutup=T('ditutup'),tKenapa=T('kenapa hasilnya'),tKata=T('kata kapolri'),tTerus=T('terus video'),tBiji=T('biji plastik'),tBukan=T('bukan beras'),tSiapa=T('siapa yang'),tSampai=T('sampai sekarang');
 const studio=(a,b,...ex)=>{PR.studio(a,b);show(pod,...ex)};
 const lab=(...ex)=>{studio('#dff9fb','#7ed6df',...tubes,...ex);tubes.forEach((tb,i)=>{tb.position.set(-1.1+i*0.55,0,0);tb.scale.setScalar(1.4)})};
 const labs=['SUCOFINDO','PUSLABFOR POLRI','BPOM','KEMENDAG','KEMENTAN'];
 const scenes=[
  // 0: penjual bubur pencet nasi — aneh
  {t0:0,noFlash:true,d3:(t)=>{studio('#ffeaa7','#fdcb6e',gerobak,dewi,bowl,grains);gerobak.position.set(0,0,-0.4);dewi.position.set(0.15,0,-1.0);Bk.pose(dewi,{aL:-1.2,aR:-1.5+0.2*Math.sin(t*6),aRz:0.2});Bk.expr(dewi,t>tAneh?'bingung':'normal');
    bowl.position.set(0.1,1.24,0.05);grains.position.set(0.1,1.24,0.05);const sq=t>tAneh?1+0.25*Math.abs(Math.sin(t*5)):1;grains.scale.set(sq,1/sq,sq);look([0.9,2.6,2.2],[0.1,1.35,-0.4],2.3)},
   ov:t=>{txt('MEI 2015 · BEKASI',W/2,480,46,'#fff',{a:fin(t,0.1)});if(t>tAneh-.2)P('"NASINYA KOK KAYAK PLASTIK?"',600,38,C.DARK,'#fff',fin(t,tAneh-.2))}},
  // 1: kabar meledak — TV
  {t0:tKabar,d3:(t)=>{studio('#636e72','#2d3436',tv);pod.visible=true;tv.position.set(0,1.3,0);tv.rotation.y=0.15*Math.sin(t*1.5);look([0,1.4,2.2],[0,1.2,0],2.5);B.shake(t>T('meledak')&&t<T('meledak')+0.5?1:0,t)},
   ov:t=>{X.save();X.globalAlpha=fin(t,tKabar+.1);X.fillStyle='#d63031';X.fillRect(150,880,780,90);X.restore();txt('BREAKING: BERAS PLASTIK!',W/2,925,44,'#fff',{a:fin(t,tKabar+.1)});if(t>T('seluruh')-.2)P('VIRAL SE-INDONESIA',560,44,C.YEL,'#111',fin(t,T('seluruh')-.2))}},
  // 2: satu lab positif
  {t0:tSatu,d3:(t)=>{lab(xm);tubes.forEach((tb,i)=>tb.visible=i==0);tubes[0].position.set(0,0,0);tubes[0].scale.setScalar(1.8);sv(xm,ez(cl((t-tPos)/0.3)),0.45);xm.position.set(0.55,1.4,0.2);look([0,1.3,2.6],[0,0.75,0],1.7)},
   ov:t=>{P('SUCOFINDO',480,44,C.DARK,'#fff',fin(t,tSatu));if(t>tPos-.2)txt('POSITIF',W/2,600,110,C.RED,{a:fin(t,tPos-.2)})}},
  // 3: lab lain negatif satu per satu
  {t0:tTapi,d3:(t)=>{lab();const tt=[0,tPus,tBpom,tKdag,tKtan];tubes.forEach((tb,i)=>{const on=i==0||t>tt[i]-.1;tb.userData.lq.material.emissiveIntensity=on?0.6:0.05;tb.visible=true;tb.position.y=i>0&&on?0.06*Math.abs(Math.sin((t-tt[i])*6))*Math.exp(-(t-tt[i])*2):0});look([0,1.4,3.6],[0,0.35,0],1.65)},
   ov:t=>{const tt=[0,tPus,tBpom,tKdag,tKtan];labs.forEach((s,i)=>{if(i==0||t>tt[i]-.1){const a=i==0?1:fin(t,tt[i]-.1);pill(`${s}: ${i==0?'POSITIF':'NEGATIF'}`,W/2,450+i*70,30,i==0?C.RED:C.GRN,i==0?'#fff':'#06210f',a)}})}},
  // 4: hasilnya negatif semua
  {t0:tHasil,d3:(t)=>{lab(ok);sv(ok,ez(cl((t-tHasil-0.3)/0.3)),0.6);ok.position.set(0.5,1.5,0.3);look([0,1.4,3.6],[0,0.35,0],1.65)},
   ov:t=>{txt('4 LAB:',W/2,470,64,'#fff',{a:fin(t,tHasil)});txt('NEGATIF',W/2,570,110,C.GRN,{a:fin(t,tHasil+.3)})}},
  // 5: kirim ke UI & IPB, kasus ditutup
  {t0:tUI,d3:(t)=>{studio('#c7ecee','#535c68',pol,berkas);pol.position.set(-0.55,0,-0.3);pol.rotation.y=0.5;Bk.pose(pol,{aR:-1.3,aRz:0.2});Bk.expr(pol,'normal');berkas.position.set(0.45,0.9,0.2);berkas.rotation.set(1.2,-0.2,0);look([0.2,1.6,3.0],[0,1.2,0],2.3)},
   ov:t=>{P('DICEK ULANG: UI & IPB',480,40,C.DARK,'#fff',fin(t,tUI+.3));if(t>tTutup-.15){const a=fin(t,tTutup-.15);const s=lerp(1.6,1,ez(cl((t-tTutup+.15)/0.25)));X.save();X.translate(W/2,1010);X.rotate(-0.12);X.scale(s,s);X.globalAlpha=a;X.strokeStyle=C.RED;X.lineWidth=10;X.strokeRect(-260,-70,520,140);X.restore();
     X.save();X.translate(W/2,1010);X.rotate(-0.12);txt('KASUS DITUTUP',0,-18,54,C.RED,{a,sh:false});txt('NOVEMBER 2015',0,38,36,C.RED,{a,sh:false});X.restore()}}},
  // 6: kenapa beda — metode beda
  {t0:tKenapa,d3:(t)=>{lab();tubes.forEach((tb,i)=>tb.visible=i<2);tubes[0].position.set(-0.45,0,0);tubes[1].position.set(0.45,0,0);tubes[0].scale.setScalar(1.6);tubes[1].scale.setScalar(1.6);look([0,1.3,2.8],[0,0.7,0],1.7)},
   ov:t=>{P('KENAPA HASILNYA BEDA?',480,44,C.YEL,'#111',fin(t,tKenapa));if(t>tKata-.2)P('KAPOLRI: METODE ANALISISNYA BEDA',570,32,C.DARK,'#fff',fin(t,tKata-.2))}},
  // 7: video viral = biji plastik pabrik
  {t0:tTerus,d3:(t)=>{studio('#636e72','#1e272e',karung,karung2,pelet,beras);{const kx=t>tBukan-.3?-0.6:0;karung.position.set(kx,0,0);pelet.position.set(kx,0,0)}karung2.position.set(0.6,0,0);beras.position.set(0.6,0,0);beras.visible=t>tBukan-.3;karung2.visible=beras.visible;
    look([0,2.4,2.4],[0,0.75,0],1.6)},
   ov:t=>{if(t<tBiji-.2)P('VIDEO "BERAS PLASTIK" VIRAL?',480,40,C.DARK,'#fff',fin(t,tTerus));if(t>tBiji-.2)P('BIJI PLASTIK BAHAN PABRIK',480,38,C.BLU,'#06121f',fin(t,tBiji-.2));if(t>tBukan-.3){txt('BIJI PLASTIK',W/2-230,1060,36,'#fff',{a:fin(t,tBukan-.3)});txt('BERAS',W/2+230,1060,36,C.YEL,{a:fin(t,tBukan-.3)})}}},
  // 8: siapa yang bener + kartu
  {t0:tSiapa,d3:(t)=>{studio('#ffeaa7','#fdcb6e',gerobak,dewi,bowl,grains);gerobak.position.set(0,0,-0.4);dewi.position.set(0.15,0,-1.0);Bk.pose(dewi,{aR:-2.4*Math.max(0,Math.sin(t*3)),aRz:0.3});Bk.expr(dewi,'senang');bowl.position.set(0.1,1.24,0.05);grains.position.set(0.1,1.24,0.05);grains.scale.set(1,1,1);
    look([0.9,2.6,2.2],[0.1,1.4,-0.4],2.4)},
   ov:t=>{if(t<tSampai-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tSampai-0.2,card:['1 LAB POSITIF, 4 LAB NEGATIF','KASUS DITUTUP NOVEMBER 2015','BERAS PLASTIK BELUM PERNAH TERBUKTI'],clips:[]};
}
