import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {C,B,P,kam,sc,lab,teriak,s,solo,ramai,di,di2,bunyi,lama,rt,darmi,yati,karyo,dul,sumi,bimo,ay,pos,pp,kertas,Ps,Pg,Pm,G,Gm,Wr,RK,PR,L_,eja,suratBesar,EXP}=L;const E={em:.52};const I=(a,b)=>T(a,K.I(b));
 const Y=.53;const duduk=(p={},o={})=>(t,lt)=>{Ps(karyo);s(karyo,-.1,1.12,{y:.18,duduk:1,ex:'normal',hL:[-60,650],hR:[60,650],front:'LR',res:1.8,...(typeof p==='function'?p(t,lt):p)},t);kam([-.1,1.25,1.1],lerp(o.hv||2.2,o.hv2||o.hv||2.0,ez(cl(lt/(o.d||2.5)))),0,.02,.1)};
 const keliling=(f=()=>({}),o={},kp={})=>(t,lt)=>{Ps(karyo,yati,rt,darmi,bimo,dul);s(karyo,-.1,1.12,{y:.18,duduk:1,ex:'normal',hL:[-60,650],hR:[60,650],front:'LR',res:1.4,...(typeof kp==='function'?kp(t,lt):kp)},t);[[yati,-1.95,1.6],[rt,-1.15,1.9],[darmi,.95,1.9],[bimo,1.70,1.6],[dul,2.35,1.3]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'tunduk',dir:x<0?.4:-.4,gx:x<0?.6:-.6,res:1.25,...f(i,t,lt)},t));kam([.15,1.3,1.4],lerp(o.hv||3.9,o.hv2||o.hv||3.9,ez(cl(lt/2.5))),0,.03,.1)};
 const S=[
 sc(0,keliling(()=>({ex:'takut'}),{hv:4.0},(t,lt)=>({})),{}),
 sc('saya sudah tahu',duduk({ex:'senyum',talk:1},{hv:2.0}),{ov:di(['tahu dari dulu','SUDAH TAHU DARI DULU','#ff6b57','#fff',74])}),
 sc('kacamata pak rt',solo(Ps,rt,{ex:'kaget',hL:[-105,330],hR:[105,330],front:'LR'},{z:2.1,hv:1.9}),{ov:di(['nempel di muka','KACAMATA: ADA','#ff6b57','#fff'])}),
 sc('bu darmi nulis',solo(Wr,darmi,{ex:'senyum',gx:.7,hL:[-60,560],pL:{k:'papan',teks:'KOPI 5.000',sz:44,w:140,s:.9},front:'L'},{z:1.9,hv:2.3})),
 sc('dan nggak ada orang waras',(t,lt)=>{G(ay);s(ay,0,1.9,{k:2,ex:'curiga',kalung:'AYAM',res:2},t);kam([0,.40,1.9],2.0,0,.03,.1)}),
 sc('semua nunduk',keliling(()=>({ex:'tunduk',nod:.15}),{hv:3.9})),
 sc('terus kenapa bapak',solo(Ps,bimo,{ex:'sedih',talk:1,dir:-.3,gx:-.6},{x:1.7,z:1.9,hv:2.0})),
 sc('pak karyo ngusap',duduk((t)=>({ex:'haru',hR:[70+20*Math.sin(t*5),385],front:'LR'}),{hv:1.9})),
 sc('karena tiap pagi',(t,lt)=>{Pg(rt);s(rt,lerp(-2.4,-.3,cl(lt/2.6)),1.9,{ex:'senyum',walk:t*8,dir:.4,gx:.5,hR:[80,540],pR:{k:'koran',s:.8,teks:'HARGA BERAS'},front:'R',res:1.5},t);kam([-.6,1.3,1.8],3.2,0,.03,.1)},{ov:lama}),
 sc('cuma buat pura-pura',duduk({ex:'haru',talk:1},{hv:1.9,hv2:1.6})),
 sc('masa saya',duduk({ex:'senyum',talk:1},{hv:1.6})),
 sc('nggak ada yang bisa ngomong',keliling((i)=>({ex:i%2?'haru':'tunduk'}),{hv:3.9,hv2:3.4})),
 sc('terus dia ngeluarin',duduk((t,lt)=>{const k=ez(cl((lt-.3)/.8));return {ex:'normal',gy:.7,nod:.1,hR:[lerp(30,90,k),lerp(620,520,k)],pR:k>.2?{k:'amplop',s:1.1}:null}},{hv:2.0})),
 sc('amplop pinggirnya',(t,lt)=>{Ps(karyo);kam([0,1.3,1],2.4,0,.02);s(karyo,-.1,1.12,{y:.18,duduk:1,ex:'normal',gy:.7,res:1},t)},{ov:(t,lt)=>{const k=ez(cl(lt/.35));X.save();X.fillStyle='rgba(20,12,8,.5)';X.fillRect(0,0,W,H);X.translate(W/2,440+(1-k)*400);X.rotate(-.05+.01*Math.sin(t*2));X.lineJoin='round';X.strokeStyle='#23150f';X.lineWidth=15;X.fillStyle='#e6d3a6';X.beginPath();X.moveTo(-480,-270);X.lineTo(470,-280);X.lineTo(486,-250);X.lineTo(480,250);X.lineTo(440,276);X.lineTo(-470,270);X.lineTo(-488,230);X.closePath();X.fill();X.save();X.clip();const g=X.createRadialGradient(0,0,250,0,0,600);g.addColorStop(0,'rgba(150,100,40,0)');g.addColorStop(1,'rgba(130,80,30,.65)');X.fillStyle=g;X.fillRect(-500,-300,1000,600);X.strokeStyle='rgba(120,80,40,.5)';X.lineWidth=5;for(const a of [[-480,-120,-330,-270],[300,270,480,90],[380,-280,440,-160]]){X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(a[2],a[3]);X.stroke()}X.restore();X.stroke();X.beginPath();X.moveTo(-476,-262);X.lineTo(0,40);X.lineTo(470,-272);X.stroke();X.fillStyle='#c0392b';X.beginPath();X.arc(0,34,46,0,7);X.fill();X.stroke();X.fillStyle='#2b3a63';X.font='600 74px Poppins';X.textAlign='center';X.fillText('Untuk Bapak',0,190);X.restore();di(['belum pernah dibuka','BELUM PERNAH DIBUKA','#ff6b57','#fff',74],['tiga tahun dia','3 TAHUN DIBAWA','#ffcf3f','#23150f',84])(t,lt)}}),
 sc('saya janji',duduk({ex:'sedih',talk:1,hR:[90,540],pR:{k:'amplop',s:1.1}},{hv:1.9})),
 sc('surat pertama',duduk({ex:'haru',talk:1,hR:[90,520],pR:{k:'amplop',s:1.1}},{hv:1.9,hv2:1.6})),
 sc('tangannya gemetar',duduk((t)=>({ex:'haru',gy:.7,nod:.1,hL:[-70+5*Math.sin(t*34),560],hR:[80+5*Math.sin(t*37),540],pR:{k:'amplop',s:1.2}}),{hv:1.7})),
 sc('dia lihat muka',keliling((i,t)=>({ex:'haru'}),{hv:3.9},(t,lt)=>({ex:'haru',dir:.5*Math.sin(t*1.6),gx:.8*Math.sin(t*1.6),hR:[80,560],pR:{k:'amplop',s:1}}))),
 sc('hari ini',duduk({ex:'senyum',talk:1,hR:[80,560],pR:{k:'amplop',s:1.1}},{hv:1.8,hv2:1.45,d:3}),{ov:di(['boleh ditemenin','"BOLEH DITEMENIN?"','#ffcf3f','#23150f',84])}),
 ];return C.uji(S)}
