// l09 + e123 — pustaka: amplop kunci, gudang balai, lemari delapan pintu
import {makeSet2} from '/engine3d/set2.js';
export function lib(K){const L=makeSet2(K);const {lerp,ez,cl,T,X,W,H,THREE}=K;const {P,P2,C,D,s,kam,G,Gm,Ps,Pm,Mk,Mm,N,L_,at,rb,m,kc,hias,EXP,LD,di,lab}=L;const E={em:.55};
 const tk=c=>{const q=L.Wy.tokoh(c);K.add(q.m);return q};const KY={skin:'#a96f45',hair:'kupluk',hairC:'#6f7f95',mous:'tebal',mousC:'#f3f1ea',browC:'#f3f1ea',browW:16,old:1,legs:'#7a6a55',shoe:'#3b7a57'};
 const o={bimo:P.bimo(),dul:P.dul(),dulB:P.dulBatik(),rt:P.rt(),darmi:P.darmi(),yati:P.yati(),sumi:P.sumi(),karyo:tk({...KY,top:'#8fb0bd',pat:'lusuh',tambal:[[-62,150,'#d9a441']]}),karyoB:tk({...KY,top:'#58a868',tambal:[[40,228,'#8fb0bd'],[-62,150,'#d9a441']]}),pw:P2.pw(),pl:P2.pl(),ib:[0,1,2,3].map(P2.ibu),bks:P2.bakso()};
 const kt=L.kotakA(),mj=L.meja(1.5,.62),lem=L.pintu(8),gd=L.gudang(lem),ks=[L.kursiK(),L.kursiK()];L_('gang');L_('pos');L_('ruang');L_('muka');L.pelamin();
 const R=(...c)=>{L.Rs(hias(),...c);L_('ruang').lemari.visible=false;mj.position.set(0,0,.9)};
 const Gg=(st,on,...c)=>{L.Gd(gd,lem,st,on,...c)};
 // deretan kunci 2D di tengah layar
 const jejer=(n,a=()=>1e-9,oo={})=>(t,lt)=>{const dx=oo.dx||(LD?185:118),k0=oo.k||(LD?1.05:.62),y=oo.y||(LD?470:760);for(let i=0;i<n;i++){const u=ez(cl((t-(typeof a==='function'?a(i):a))/.25));if(u<=0)continue;kc(X,W/2+(i-(n-1)/2)*dx,y-(1-u)*240+6*Math.sin(t*3+i),.10*Math.sin(t*2+i*1.3),k0*(oo.now===i?1.25:1),oo.no===0?'':i+1,oo.now===i?'#ffcf3f':'#d9a441')}};
 // wajah lemari dari dekat
 const dekat=(st,on,f,q={})=>(t,lt)=>{Gg(st,on);lem.reset();f&&f(t,lt);kam([q.x||0,q.y??1.28,-.9],lerp(q.hv||(LD?2.2:3.9),q.hv2||q.hv||(LD?2.0:3.7),ez(cl(lt/(q.d||2)))),q.az||0,q.el??.04,.05)};
 const pin=i=>{const [x,y]=lem.titik(i);return [x,y+(LD?.05:.12)]};
 const buka=(i,w,d=.45)=>t=>lem.buka(i,ez(cl((t-T(w))/d)));
 // orang megang kunci nyoba gembok (arah kiri)
 const coba=(BG,c,w,q={})=>(t,lt)=>{BG(c,...(q.ikut||[]));const x=q.x??-.15,z=q.z??.95;s(c,x,z,{ex:t>T(w)-.1?'sedih':'yakin',dir:-.6,gx:-.7,hL:[-190,520+12*Math.sin(t*12)],pL:{k:'kunci',s:.9,r:1.57},front:'L',res:1.5},t);q.f&&q.f(t,lt);kam([x-.12,1.2,z-.2],q.hv||(LD?2.3:2.9),0,.04,.1)};
 const UC='#a78bc4';const G2=(...c)=>{Gg(2,1,...c);lem.reset()};
 // isi pintu 3D + tumpukan
 const kamarKosong=(w1,w2)=>(t,lt)=>{const g=(a,x,y,w,h,nm)=>{if(t<a-.1)return;const k=ez(cl((t-a+.1)/.3));X.save();X.globalAlpha=k;X.setLineDash([22,16]);X.lineWidth=9;X.strokeStyle='#23150f';X.fillStyle='rgba(255,255,255,.22)';X.beginPath();X.roundRect(x,y,w,h,24);X.fill();X.stroke();X.setLineDash([]);X.fillStyle='#23150f';X.font='900 54px Poppins';X.textAlign='center';X.textBaseline='middle';X.fillText(nm,x+w/2,y+h/2-28);X.fillText('?',x+w/2,y+h/2+40);X.restore()};g(T(w1),420,330,270,470,'KULKAS');g(T(w2),1210,490,460,310,'MOTOR')};
 // kunci 2D masuk & diputar di gembok pintu i yang sudah disorot kamera
 const kunciMasuk=(no,a,b)=>(t)=>{const d=ez(cl((t-b)/.5)),i=ez(cl((t-a)/.6));X.save();X.translate(W/2+(LD?150:120),LD?560:980);X.scale(1,Math.cos(d*1.57)*.5+.5);kc(X,lerp(330,120,i),0,1.57,.95,no);X.restore()};
 // lembar uang melayang
 const duit=(t,n,a,q={})=>{for(let i=0;i<n;i++){const u=cl((t-a-i*.06)/.5);if(u<=0)continue;const x=W/2+(-.5+((i*37)%100)/100)*(LD?1300:860),y=lerp(LD?560:900,(LD?300:480)+((i*53)%100)*(LD?3.6:5),ez(u));X.save();X.translate(x,y);X.rotate(Math.sin(i*3+t*1.5)*.3);X.scale(ez(u),ez(u));X.fillStyle=UC;X.strokeStyle='#23150f';X.lineWidth=8;X.beginPath();X.roundRect(-62,-30,124,60,7);X.fill();X.stroke();X.fillStyle='#fff';X.font='900 32px Poppins';X.textAlign='center';X.textBaseline='middle';X.fillText('10.000',0,3);X.restore()}};
 const SS=f=>L.uji(f);
 return {...L,...o,E,kt,mj,lem,gd,ks,R,Gg,jejer,dekat,pin,buka,coba,tk,SS,UC,G2,kamarKosong,kunciMasuk,duit}}
