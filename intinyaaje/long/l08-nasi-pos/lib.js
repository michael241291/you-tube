// l08 + e117 — pustaka: nasi bungkus di pos ronda
import {makeSet} from '/engine3d/set.js';
export function lib(K){const L=makeSet(K);const {lerp,ez,cl,T,X,W,H,THREE}=K;const {P,D,s,kam,Pm,Ps,Pg,Gm,G,at,rb,m,L_,C}=L;const LD=K.LAND;const E={em:.55};
 const o={bimo:P.bimo(),dul:P.dul(),rt:P.rt(),darmi:P.darmi(),yati:P.yati(),sumi:P.sumi(),karyo:P.karyo()};
 // Adi kecil & Adi dewasa (rambut & baju sama, sandal beda warna)
 const tk=c=>{const q=L.Wy.tokoh(c);K.add(q.m);return q};o.adi=tk({skin:'#b9794a',hair:'pendek',hairC:'#1a1210',top:'#d9a441',pat:'lusuh',legs:'#5a4a3a',shoe:'#4e8fd1',shoe2:'#e2382f',h:1.42});o.adiB=tk({skin:'#b9794a',hair:'pendek',hairC:'#1a1210',top:'#d9a441',pat:'kancing',legs:'#3f4a63',shoe:'#4e8fd1',shoe2:'#e2382f'});o.bapak=tk({skin:'#a96f45',hair:'kupluk',hairC:'#2f5f8a',mous:'tipis',top:'#4e8fd1',pat:'garis',patC:'#fff',legs:'#39404f',shoe:'#23150f'});
 const ns=D.nasi(0),pr=D.perahu(0),pm=D.perahu(1);const Y=.53;const TP=[.0,Y,.72];
 // sandal beda kanan-kiri untuk Adi
 const sdA=D.sandal('#4e8fd1','#e2382f');
 // keadaan nasi: 'ada' | 'habis' | 'rapi' | 'miring' | ''
 const pos=(BG,st,...c)=>{const q=st==='ada'?[ns]:st==='rapi'?[pr]:st==='miring'?[pm]:[];BG(...q,...c);ns.set(0);ns.position.set(...TP);ns.scale.setScalar(1.15);ns.rotation.set(0,0,0);for(const p of [pr,pm]){p.position.set(...TP);p.scale.setScalar(1.05);p.rotation.set(0,0,0)}};
 const lihat=(BG,st,o_={},f)=>(t,lt)=>{pos(BG,typeof st==='function'?st(t,lt):st,...(o_.c||[]));f&&f(t,lt);kam([o_.x||0,o_.cy??(LD?.78:.56),.72],lerp(o_.hv||(LD?1.9:2.6),o_.hv2||(LD?1.5:2.1),ez(cl(lt/(o_.d||3)))),o_.az||0,o_.el??.12,.05)};
 // pagar buat ngumpet
 const pg=K.add(new THREE.Group());for(let i=0;i<(LD?26:14);i++)pg.add(at(rb(.17,1.0,.06,m(i%2?'#c98a4b':'#b97a3f'),.02,.014),(i-(LD?12.5:6.5))*.20,.5,0));for(const y of [.28,.76])pg.add(at(rb(LD?5.4:2.9,.09,.05,m('#8a5a34'),.01,.012),0,y,-.05));
 const ngumpet=(D_,t,p={})=>{Gm(pg,...D_.map(d=>d[0]));pg.position.set(0,0,2.0);D_.forEach(([c,x,q],i)=>s(c,x,1.45,{...E,y:-.12,ex:'curiga',gy:-.1,hL:[-80,560],hR:[80,560],front:'LR',res:1.5,...q},t))};
 // jam tangan / jam dinding besar
 const jam=(mnt,o_={})=>(t,lt)=>{const k=ez(cl(lt/.25)),x=o_.x??W/2,y=o_.y??(LD?330:760),r=o_.r||(LD?190:270);X.save();X.translate(x,y);X.scale(k,k);X.fillStyle='#e2574c';X.strokeStyle='#23150f';X.lineWidth=16;X.beginPath();X.arc(0,0,r,0,7);X.fill();X.stroke();X.fillStyle='#fffaf0';X.lineWidth=9;X.beginPath();X.arc(0,0,r*.84,0,7);X.fill();X.stroke();X.fillStyle='#23150f';X.font=`900 ${r*.2}px Poppins`;X.textAlign='center';X.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*6.283-1.571;X.fillText(i,Math.cos(a)*r*.66,Math.sin(a)*r*.66)}const mm=typeof mnt==='function'?mnt(t,lt):mnt;for(const [a,l,w] of [[(mm/720)*6.283,.40,18],[(mm%60)/60*6.283,.60,11]]){X.save();X.rotate(a);X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(0,r*.08);X.lineTo(0,-r*l);X.stroke();X.restore()}X.beginPath();X.arc(0,0,r*.06,0,7);X.fill();X.restore()};
 // kentongan dipukul
 const tong=(ts)=>(t,lt)=>ts.forEach((a,i)=>{const u=t-a;if(u<0||u>.7)return;X.save();X.translate(W/2+(LD?[-360,0,360]:[-210,30,220])[i%3],(LD?[190,240,190]:[560,680,560])[i%3]);X.rotate([-.12,.04,.1][i%3]);const k=.6+.4*ez(cl(u/.1));X.scale(k,k);X.font=`900 ${LD?130:140}px Poppins`;X.textAlign='center';X.lineJoin='round';X.lineWidth=30;X.strokeStyle='#23150f';X.strokeText('TONG!',0,0);X.fillStyle='#ffcf3f';X.fillText('TONG!',0,0);X.restore()});
 // jam dinding pos ikut waktu cerita: uji(S, t=>menit)
 L_('pos');const uji=(S,f)=>L.uji(S.map(q=>({...q,d3:(t,lt,c)=>{q.d3(t,lt,c);const p=L_('pos');p.jam.setel(typeof f==='function'?f(t):f)}})));
 // bungkus kosong, orang lari, dll
 const lari=(BG,c,k,p={},d=1.7,dr=1)=>(t,lt)=>{BG(c);const u=cl(lt/d),w=LD?2.0:1.1;s(c,dr*lerp(-w,w*.6,u),1.7,{...E,ex:'teriak',walk:t*17,dir:.6*dr,lean:.08*dr,res:1.6,...p},t);kam([dr*lerp(-w*.5,w*.3,u),1.2,1.7],LD?2.6:3.1,0,.04,.1)};
 const Wm=(...c)=>{const w=L_('warung');C.mal(w,...c);w.bakwan.forEach(b=>b.visible=true);L.EXP(1.5)};
 return {...L,uji,lari,Wm,...o,ns,pr,pm,sdA,E,Y,TP,pos,lihat,pg,ngumpet,jam,tong,LD}}
