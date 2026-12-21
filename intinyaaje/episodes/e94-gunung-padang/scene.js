// e94 — Klaim viral: Gunung Padang piramida tertua di dunia? (format E + kartu). Sumber: Retraction Watch 20-3-2024; Times Higher Education 20-3-2024; Archaeological Prospection (retraksi).
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const pod=PR.podium('#f5f6fa',3.6);
 // bukit berundak dengan batu kolom
 const bukit=add(new THREE.Group());{const gr=new THREE.Mesh(new THREE.CircleGeometry(40,48),M('#2a4f22',.95));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;bukit.add(gr);const lv=[[4.2,0.9,'#2c5822'],[3.3,0.8,'#335f27'],[3.0*0.8,0.7,'#3a682d'],[1.5,0.55,'#427132']];let y=0;lv.forEach(([r,h,c],i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r*0.92,r,h,10),M(c,.9));m.position.y=y+h/2;m.receiveShadow=true;bukit.add(m);
   const n=10+i*3;for(let j=0;j<n;j++){const a=j/n*6.28+i;const rr=r*0.7*rnd(j*7+i);const st=box(0.12,0.12,0.5+rnd(j)*0.3,M('#5d6d7e',.8));st.position.set(Math.cos(a)*rr,y+h+0.06,Math.sin(a)*rr);st.rotation.y=rnd(j*3)*3;bukit.add(st)}
   y+=h});
  const tr=[];for(let i=0;i<14;i++){const a=i/14*6.28;const t=PR.tree();t.position.set(Math.cos(a)*4.6,0,Math.sin(a)*4.6);t.scale.setScalar(0.9+rnd(i)*0.4);bukit.add(t)}}
 PR.cs(bukit);
 const pir=add(new THREE.Mesh(new THREE.ConeGeometry(3.2,3.6,4),M('#b8912a',.9)));pir.rotation.y=Math.PI/4;
 // potongan melintang bukit: lapisan tanah + batu di atas + bor
 const potong=add(new THREE.Group());{const L=[['#8d6e63',1.2],['#a1887f',0.9],['#6d4c41',1.1],['#4e342e',1.0]];let y=0;L.forEach(([c,h])=>{const b=box(4,h,1.2,M(c,.95));b.position.y=y+h/2;potong.add(b);y+=h});
  for(let i=0;i<9;i++){const st=box(0.34,0.3,0.9,M('#5d6d7e',.8));st.position.set(-1.6+i*0.4,y+0.15,0);potong.add(st)}potong.userData.top=y}
 const bor=add(new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3.6,12),M('#b2bec3',.3,{metalness:.8})));
 const sampel=add(new THREE.Mesh(new THREE.SphereGeometry(0.22,20,14),M('#ff7675',.4,{emissive:'#ff3b30',emissiveIntensity:.8})));
 const jurnal=add(new THREE.Group());{const p=box(0.9,1.2,0.03,M('#fff',.8));jurnal.add(p);const h=box(0.7,0.12,0.01,M('#0984e3'));h.position.set(0,0.45,0.02);jurnal.add(h);for(let i=0;i<7;i++){const l=box(0.7,0.025,0.01,M('#b2bec3'));l.position.set(0,0.25-i*0.1,0.02);jurnal.add(l)}}
 const kolom=add(box(0.4,0.4,1.6,M('#5d6d7e',.8)));
 const ahli1=add(PR.chibi(Bk.person({shirt:'#ffffff',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642'}),1.3));
 const ahli2=add(PR.chibi(Bk.person({shirt:'#6c5ce7',pants:'#2d3436',hair:'#b2bec3',hairStyle:'short',skin:'#f2c79a'}),1.3));
 const xm=B.mark(false);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);const sv=(o,k,s=1)=>{o.visible=k>0.02;o.scale.setScalar(Math.max(k,0.01)*s)};
 const tUmur=T('umurnya'),tMesir=T('piramida mesir'),tKlaim=T('klaim ini'),tViral=T('langsung viral'),tTapi=T('tapi maret'),tMenarik=T('menarik artikel'),tAlasan=T('alasannya'),tTanah=T('cuma tanah'),tBatu=T('bukan batu'),tTua=T('tanah tua'),
  tKritik=T('para pengkritik'),tDua=T('sekitar dua'),tTim=T('tim penelitinya'),tDebat=T('perdebatannya'),tSiapa=T('siapa yang'),tGP=T('gunung padang'),tPir2=T('tapi piramida');
 const alam=(...ex)=>{B.day();S.background=new THREE.Color('#9fd3f0');show(B.skySun,bukit,...ex)};
 const studio=(a,b,...ex)=>{PR.studio(a,b);show(pod,...ex)};
 const scenes=[
  // 0: terbang mendekati bukit
  {t0:0,noFlash:true,d3:(t)=>{alam();bukit.position.set(0,0,0);bukit.scale.setScalar(1);const k=ez(cl(t/2.8));look([lerp(9,6,k),lerp(6.5,4.5,k),lerp(12,9,k)],[0,1.2,0],lerp(1.5,1.3,k))},
   ov:t=>{P('CIANJUR, JAWA BARAT',480,36,C.DARK,'#fff',fin(t,0.1));txt('"PIRAMIDA TERTUA',W/2,580,64,'#fff',{a:fin(t,T('piramida')-.1)});txt('DI DUNIA"?',W/2,660,64,C.YEL,{a:fin(t,T('piramida')+.2)})}},
  // 1: 27.000 tahun vs piramida Mesir
  {t0:tUmur,d3:(t)=>{alam(pir);B.skySun.visible=false;bukit.position.set(-3.6,0,0);bukit.scale.setScalar(0.6);pir.position.set(4.0,1.8,-1);pir.visible=t>tMesir-.3;look([0,5,20],[0,1.5,0],1.25)},
   ov:t=>{txt('27.000 TAHUN?',W/2-200,560,50,C.YEL,{a:fin(t,tUmur+.3)});if(t>tMesir-.3)txt('± 4.500 TAHUN',W/2+220,600,40,'#fff',{a:fin(t,tMesir-.3)});if(t>tMesir-.3)pill('PIRAMIDA GIZA',W/2+220,680,30,C.DARK,'#fff',fin(t,tMesir-.3))}},
  // 2: jurnal internasional Okt 2023 — viral
  {t0:tKlaim,d3:(t)=>{studio('#dfe6e9','#74b9ff',jurnal);jurnal.position.set(0,1.3,0);jurnal.rotation.set(0,0.3*Math.sin(t*1.2),0);jurnal.scale.setScalar(1);look([0,1.35,2.6],[0,1.3,0],1.35)},
   ov:t=>{P('JURNAL ILMIAH INTERNASIONAL',480,36,C.DARK,'#fff',fin(t,T('jurnal')-.1));P('OKTOBER 2023',560,44,C.YEL,'#111',fin(t,T('oktober')-.1));if(t>tViral-.2)['👍 12rb','🔁 48rb','💬 9rb'].forEach((s,i)=>pill(s,W/2-250+i*250,1060,32,C.DARK,'#fff',fin(t,tViral-.2+i*.15)))}},
  // 3: Maret 2024 artikel ditarik
  {t0:tTapi,d3:(t)=>{studio('#fab1a0','#c0392b',jurnal);jurnal.position.set(0,1.3,0);jurnal.rotation.set(0,0,0);look([0,1.35,2.6],[0,1.3,0],1.35)},
   ov:t=>{P('MARET 2024',480,44,C.DARK,'#fff',fin(t,tTapi));if(t>tMenarik-.15){const a=fin(t,tMenarik-.15);const s=lerp(1.6,1,ez(cl((t-tMenarik+.15)/0.25)));X.save();X.translate(W/2,820);X.rotate(-0.15);X.scale(s,s);X.globalAlpha=a;X.strokeStyle=C.RED;X.lineWidth=12;X.strokeRect(-280,-75,560,150);X.restore();
     X.save();X.translate(W/2,820);X.rotate(-0.15);txt('DITARIK',0,-14,80,C.RED,{a,sh:false});txt('(RETRACTED)',0,48,34,C.RED,{a,sh:false});X.restore()}}},
  // 4: yang diukur cuma tanah — potongan bukit
  {t0:tAlasan,d3:(t)=>{studio('#ffeaa7','#e1b12c',potong,bor,sampel);pod.visible=false;potong.position.set(0,-1.2,0);const k=ez(cl((t-tAlasan-0.3)/1.0));bor.position.set(0.2,potong.userData.top-1.2+1.8-k*2.6,0.62);bor.visible=true;sampel.position.set(0.2,0.3,0.62);sv(sampel,ez(cl((t-tTanah)/0.3)),1);
    look([0,1.0,6.2],[0,0.9,0],1.9)},
   ov:t=>{if(t>tTanah-.2){txt('YANG DIUKUR: TANAH',W/2,1080,44,C.RED,{a:fin(t,tTanah-.2)})}if(t>tBatu-.2){txt('BUKAN BATU SUSUNAN MANUSIA',W/2,520,40,'#fff',{a:fin(t,tBatu-.2)});X.save();X.globalAlpha=fin(t,tBatu-.2);X.strokeStyle=C.YEL;X.lineWidth=6;X.beginPath();X.moveTo(W/2,560);X.lineTo(W/2,640);X.stroke();X.restore()}}},
  // 5: tanah tua ≠ bangunan tua
  {t0:tTua,d3:(t)=>{studio('#ffeaa7','#e1b12c',potong,sampel);pod.visible=false;potong.position.set(0,-1.2,0);sampel.position.set(0.2,0.3,0.62);sampel.scale.setScalar(1);look([0,1.0,6.2],[0,0.9,0],1.9)},
   ov:t=>{txt('TANAH TUA',W/2,500,80,'#fff',{a:fin(t,tTua)});txt('≠',W/2,590,80,C.YEL,{a:fin(t,tTua+.3)});txt('BANGUNAN TUA',W/2,680,80,'#fff',{a:fin(t,T('bangunan')-.1)})}},
  // 6: pengkritik: artefak ± 2.000 tahun
  {t0:tKritik,d3:(t)=>{studio('#dfe6e9','#636e72',kolom,ahli2);kolom.position.set(0.45,0.2,0.2);kolom.rotation.y=0.6;ahli2.position.set(-0.6,0,-0.2);ahli2.rotation.y=0.5;Bk.pose(ahli2,{aR:-1.4,aRz:-0.2});Bk.expr(ahli2,'normal');look([0.2,1.5,3.6],[0,0.95,0],2.0)},
   ov:t=>{P('PARA PENGKRITIK:',480,40,C.DARK,'#fff',fin(t,tKritik));if(t>tDua-.2)txt('± 2.000 TAHUN',W/2,1060,90,C.YEL,{a:fin(t,tDua-.2)})}},
  // 7: peneliti keberatan — debat
  {t0:tTim,d3:(t)=>{studio('#a29bfe','#341f97',ahli1,ahli2);ahli1.position.set(-0.7,0,0);ahli1.rotation.y=0.9;ahli2.position.set(0.7,0,0);ahli2.rotation.y=-0.9;const s=Math.sin(t*5);Bk.pose(ahli1,{aR:s>0?-1.8:-0.6,aRz:0.3});Bk.pose(ahli2,{aL:s<0?-1.8:-0.6,aLz:0.3});
    Bk.expr(ahli1,'marah');Bk.expr(ahli2,t>tDebat?'bingung':'normal');look([0,1.6,3.6],[0,1.1,0],1.95)},
   ov:t=>{P('TIM PENELITI: KEBERATAN',480,38,C.DARK,'#fff',fin(t,tTim));if(t>tDebat-.2)P('DEBAT BELUM SELESAI',560,44,C.YEL,'#111',fin(t,tDebat-.2))}},
  // 8: siapa yang bener + kartu — bukit asli & penting
  {t0:tSiapa,d3:(t)=>{alam();bukit.position.set(0,0,0);bukit.scale.setScalar(1);const a=(t-tSiapa)*0.12;look([Math.sin(a)*8,5.5,Math.cos(a)*10],[0,1.2,0],1.4)},
   ov:t=>{if(t<tGP-.3){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,fx:true,life:true,cardAt:tGP-0.2,card:['SITUS MEGALITIK TERBESAR ASIA TENGGARA','ARTIKEL "PIRAMIDA 27.000 TAHUN" DITARIK','PIRAMIDA TERTUA? BELUM TERBUKTI'],clips:[]};
}
