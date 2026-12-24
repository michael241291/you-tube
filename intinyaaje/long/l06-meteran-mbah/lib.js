// l06 — pustaka adegan bersama: teras Mbah Sumi + pemeran
import {makeCerita} from '/engine3d/cerita.js';
export function lib(K){const C=makeCerita(K);const {P,Wy,mal,sia,pagi,dalam,kam,lok,at}=C;const {lerp,ez,cl,T,X,W,H,THREE,cam}=K;const Y=.16;
 const tr=lok('teras');const o={darmi:P.darmi(),dul:P.dul(),rt:P.rt(),yati:P.yati(),karyo:P.karyo(),sumi:P.sumi()};
 const rt2=Wy.tokoh({skin:'#c78a5b',hair:'pendek',hairC:'#2b2b33',glass:1,mous:'tipis',top:'#2f7f7a',pat:'batik',patC:'#f0cf85',legs:'#39404f',shoe:'#222'});K.add(rt2.m);
 const EXP=v=>{K.R.toneMappingExposure=v};
 // teras malam/siang/gelap (mati lampu)
 const TM=(...c)=>{mal(tr,...c);tr.nyala(1);tr.setel('2190');tr.gentong.visible=false;EXP(1.32)};
 const TG=(...c)=>{mal(tr,...c);tr.nyala(0);tr.setel('2190');tr.gentong.visible=false;EXP(1.05)};
 const TS=(...c)=>{sia(tr,...c);tr.nyala(0,0);tr.setel('2190');tr.gentong.visible=false;EXP(1.05)};
 const TP=(...c)=>{pagi(tr,...c);tr.nyala(0,0);tr.setel('2190');tr.gentong.visible=false;EXP(1.05)};
 // hujan: tanpa bulan; padam: PLN mati, layar meteran ikut mati
 const HJ=(...c)=>{TM(...c);C.bul.visible=false;C.bin.visible=false};const PD=(...c)=>{TG(...c);tr.setel('');C.bul.visible=false;C.bin.visible=false};
 const kendi=()=>{tr.gentong.visible=true;tr.gentong.position.set(1.75,0,3.0);tr.gentong.scale.setScalar(1.28)};
 const s=(c,x,z,p,t)=>c.set({at:[x,p&&p.y||0,z],em:.52,res:1.25,...p},t);
 const mbah=(x,z,p,t)=>s(o.sumi,x,z,{pR:{k:'tongkat',s:1},hR:[120,610],front:'R',...p},t);
 // ngumpet: daftar tokoh di kanan gentong
 const umpet=(L,t,f=()=>({}))=>L.forEach((c,i)=>s(c,2.62+i*.44,2.78-(i%2)*.30,{y:i%2?.06:-.28,dir:-.6,gx:-.8,ex:'curiga',...f(i,c)},t));
 const pj=(p)=>{const v=new THREE.Vector3(...p).project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H]};
 const tit=(n)=>(t,lt)=>{for(let i=0;i<4;i++){const u=lt-i*.42;if(u>0&&u<.42){X.save();X.translate(W/2+[-330,300,-260,340][i],[330,260,600,560][i]);X.rotate([-.12,.1,.08,-.1][i]);const k=.7+.3*ez(cl(u/.12));X.scale(k,k);X.font='900 110px Poppins';X.textAlign='center';X.lineJoin='round';X.lineWidth=26;X.strokeStyle='#23150f';X.strokeText('TIT!',0,0);X.fillStyle='#8dff9f';X.fillText('TIT!',0,0);X.restore()}}};
 const lama=(t,lt)=>{X.save();X.fillStyle='rgba(140,90,40,.20)';X.fillRect(0,0,W,H);const g=X.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(60,30,10,0)');g.addColorStop(1,'rgba(60,30,10,.62)');X.fillStyle=g;X.fillRect(0,0,W,H);X.restore()};
 // papan hitung: baris teks besar, muncul di waktu masing-masing
 const papanHitung=(B)=>(t,lt)=>B.forEach(([s_,w,y,sz,bg,fg])=>{const a=T(w)-.05;if(t>a)C.kotak(s_,W/2,y,sz,bg||'#fff7e6',fg||'#23150f',-.015,ez(cl((t-a)/.2)))});
 const kapal=(t,k,o_={})=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1236');g.addColorStop(.55,'#24386f');g.addColorStop(1,'#0c1a38');X.fillStyle=g;X.fillRect(0,0,W,H);X.fillStyle='#fff';for(let i=0;i<60;i++){X.globalAlpha=.3+.6*Math.abs(Math.sin(i*3+t));X.fillRect((i*311)%W,(i*97)%430,4,4)}X.globalAlpha=1;X.fillStyle='#fff2c4';X.beginPath();X.arc(1480,210,84,0,7);X.fill();const wv=(y,c,a,s)=>{X.fillStyle=c;X.beginPath();X.moveTo(0,H);for(let x=0;x<=W;x+=24)X.lineTo(x,y+a*Math.sin(x*.006*s+t*1.1*s)+a*.5*Math.sin(x*.013+t*1.7));X.lineTo(W,H);X.closePath();X.fill();X.strokeStyle='#0a1226';X.lineWidth=7;X.stroke()};wv(610,'#2c4f8f',22,1);
  if(k<1){X.save();const s_=lerp(1.15,.34,k);X.translate(lerp(620,1420,k),lerp(640,618,k)+8*Math.sin(t*1.6));X.rotate(.035*Math.sin(t*1.3));X.scale(s_,s_);X.globalAlpha=1-cl((k-.82)/.18);X.lineJoin='round';X.lineWidth=13;X.strokeStyle='#0a1226';const F=c=>{X.fillStyle=c;X.fill();X.stroke()};X.beginPath();X.moveTo(-260,-40);X.lineTo(280,-40);X.lineTo(215,70);X.lineTo(-215,70);X.closePath();F('#b5443a');X.beginPath();X.rect(-170,-130,250,90);F('#f3efe4');X.beginPath();X.rect(-120,-200,150,70);F('#f3efe4');X.beginPath();X.rect(-60,-275,50,75);F('#e8a93a');X.fillStyle='#ffd670';for(let i=0;i<5;i++)X.fillRect(-150+i*46,-104,26,30);X.restore()}
  wv(760,'#1f3c74',26,1.4);wv(890,'#152b57',30,1.8)};
 return {C,...C,...o,rt2,tr,Y,HJ,PD,TM,TG,TS,TP,kendi,s,mbah,umpet,pj,tit,lama,papanHitung,kapal,EXP}}
