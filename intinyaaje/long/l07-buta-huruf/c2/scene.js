import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {C,B,P,kam,sc,lab,teriak,s,solo,ramai,di,di2,bunyi,lama,rt,darmi,yati,karyo,dul,sumi,bimo,ay,pos,pp,kertas,Ps,Pg,Pm,G,Gm,Wr,RK,PR,L_,eja,suratBesar,EXP}=L;const E={em:.52};const I=(a,b)=>T(a,K.I(b));
 const koran={hL:[-70,585],hR:[70,585],pR:{k:'koran',s:.85,teks:'HARGA BERAS'},front:'LR'};
 const lingkar=(f=()=>({}),o={})=>(t,lt)=>{Pg(karyo,rt,darmi,yati);s(karyo,0,2.1,{ex:'yakin',gy:.7,nod:.08,...koran,res:1.6,...f(0,t,lt)},t);[[rt,-.95],[darmi,.95],[yati,1.75]].forEach(([c,x],i)=>s(c,x,1.9-(i===2?.4:0),{ex:'senyum',dir:x<0?.4:-.4,gx:x<0?.7:-.7,...(c===darmi?{hR:[70,540],pR:{k:'kopi',s:.9},front:'R'}:{}),res:1.4,...f(i+1,t,lt)},t));kam([o.x??.1,1.3,1.9],lerp(o.hv||3.4,o.hv2||o.hv||3.4,ez(cl(lt/(o.d||3)))),0,.03,.1)};
 const S=[
 sc(0,(t,lt)=>{G(bimo,dul);s(bimo,-.6,1.7,{ex:'curiga',dir:.4,gx:.6,res:1.5},t);s(dul,.6,1.7,{ex:'senyum',dir:-.4,gx:-.6,res:1.5},t);kam([0,1.3,1.7],2.8,0,.03,.1)},{ov:di(['nggak pernah bisa bohong','NGGAK BISA BOHONG','#57c46a','#fff',76])}),
 sc('pak kenapa',(t,lt)=>{G(bimo,dul,ay);s(bimo,-.75,1.7,{ex:'curiga',talk:1,dir:.4,gx:.6,hR:[150,560],front:'R',res:1.5},t);s(dul,.75,1.7,{ex:'normal',dir:-.4,gx:-.6,res:1.5},t);s(ay,.02,2.1,{k:1.1,ex:'normal',kalung:'AYAM',res:1.6},t);kam([0,1.2,1.7],3.0,0,.04,.1)}),
 sc('pak dul langsung',solo(G,dul,(t)=>({ex:'takut',sweat:1,gx:.7*Math.sin(t*4)}),{hv:1.8,hv2:1.5})),
 sc('biar ayamnya',(t,lt)=>{G(dul,ay);s(dul,.35,1.8,{ex:'senyum',talk:lt<1.2?1:0,sweat:1,res:1.7},t);s(ay,-.75,2.0,{k:1.5,ex:'curiga',kalung:'AYAM',res:1.8},t);kam([-.05,1.0,1.8],2.6,0,.03,.1)},{ov:di(['biar ayamnya','"BIAR AYAMNYA TAHU"','#ffcf3f','#23150f',70])}),
 sc('bimo makin',solo(G,bimo,{ex:'curiga'},{hv:1.8,hv2:1.5})),
 sc('terus besok paginya',(t,lt)=>{const m=L_('muka');C.pagi(m,bimo);m.gembok.visible=false;EXP(1.1);s(bimo,1.1,-.17,{y:.18,ex:'curiga',gx:-.7,dir:-.3,res:1.7},t);kam([.9,1.5,0],2.6,-.05,.02,.05)},{ov:di(['jam enam','06.00'])}),
 sc('pak rt datang',(t,lt)=>{Pg(rt,karyo);s(karyo,.75,1.9,{ex:'normal',dir:-.4,gx:-.6,res:1.5},t);s(rt,lerp(-2.2,-.6,ez(cl(lt/1.6))),2.0,{ex:'senyum',walk:lt<1.6?t*8:0,dir:.4,gx:.6,hR:[80,540],pR:{k:'koran',s:.8,teks:'HARGA BERAS'},front:'R',res:1.5},t);kam([.05,1.3,1.9],3.1,0,.03,.1)}),
 sc('tolong bacain',solo(Pg,rt,{ex:'normal',talk:1,dir:.3,gx:.5,hR:[110,520],pR:{k:'koran',s:.8,teks:'HARGA BERAS'},front:'R'},{z:2.2,hv:2.1}),{ov:di(['kacamata saya','"KACAMATA KETINGGALAN"','#ffcf3f','#23150f',70])}),
 sc('kacamatanya di muka',solo(Pg,rt,{ex:'senyum'},{z:2.2,hv:1.7,hv2:1.2,cy:1.32}),{ov:(t,lt)=>{X.save();const k=ez(cl(lt/.3));X.strokeStyle='#ff6b57';X.lineWidth=18;X.setLineDash([38,22]);X.beginPath();X.ellipse(W/2,640,340*k,120*k,0,0,7);X.stroke();X.restore()}}),
 sc('pak karyo nggak',solo(Pg,karyo,{ex:'normal',gy:.6,...koran},{z:2.2,hv:2.1})),
 sc('dia pegang',solo(Pg,karyo,(t)=>({ex:'yakin',gy:.8,nod:.12,...koran,hL:[-70,470],hR:[70,470]}),{z:2.2,hv:2.0,hv2:1.7})),
 sc('har ga',solo(Pg,karyo,(t)=>({ex:'yakin',talk:1,gy:.8,nod:.10,...koran,hR:[70+12*Math.sin(t*3),575]}),{z:2.2,hv:2.0}),{ov:eja([[T('har ga'),['HAR','GA'],0],[T('ga harga'),['HAR','GA'],1],[T('harga be'),['HARGA']],[T('be ras'),['BE','RAS'],0],[T('ras beras'),['BE','RAS'],1],[T('beras satu'),['BERAS']]])}),
 sc('satu judul',lingkar(()=>({}),{hv:3.4}),{ov:di(['lima menit','1 JUDUL = 5 MENIT','#4e8fd1','#fff'])}),
 sc('nggak ada yang motong',lingkar((i)=>i===3?{ex:'normal',hR:[60,470],front:'R'}:{},{hv:3.4,hv2:2.9})),
 sc('bu darmi berdiri',(t,lt)=>{Pg(darmi,karyo);s(karyo,-.85,2.1,{ex:'yakin',talk:1,gy:.7,...koran,res:1.4},t);s(darmi,.35,2.3,{ex:'senyum',dir:-.4,gx:-.6,hR:[80,530],pR:{k:'kopi',s:1.1},front:'R',res:1.7},t);kam([0,1.3,2.1],2.6,0,.02,.1)},{ov:di(['kopinya dingin','KOPINYA: DINGIN','#4e8fd1','#fff'])}),
 sc('waktu selesai',lingkar((i,t)=>i?{ex:'senyum',nod:.14*Math.abs(Math.sin(t*4+i))}:{ex:'senyum',gy:0,nod:0},{hv:3.4}),{ov:di(['makasih ya','"MAKASIH YA, YO"','#57c46a','#fff'])}),
 sc('terus semua bubar',(t,lt)=>{Pg(karyo,rt,darmi,yati);const u=lt*.9;s(karyo,0,2.1,{ex:'senyum',...koran,res:1.5},t);s(rt,-.95-u,1.8,{ex:'normal',dir:-.5,walk:t*8,res:1.3},t);s(darmi,.95+u,1.8,{ex:'normal',dir:.5,walk:t*8,res:1.3},t);s(yati,1.75+u,1.5,{ex:'normal',dir:.5,walk:t*8+1,res:1.3},t);kam([0,1.3,1.9],3.5,0,.03,.1)}),
 sc('dan di situ',(t,lt)=>{const m=L_('muka');C.pagi(m,bimo);m.gembok.visible=false;EXP(1.1);s(bimo,1.1,-.17,{y:.18,ex:'kaget',dir:-.2,gx:-.5,res:1.8},t);kam([1.05,1.5,0],lerp(2.3,1.7,ez(cl(lt/2))),-.03,.02,.05)}),
 sc('yang nggak bisa',ramai(Ps,[[yati,-1.5,1.7,{ex:'senyum'}],[rt,-.75,1.9,{ex:'senyum'}],[karyo,0,2.0,{ex:'senyum'}],[darmi,.75,1.9,{ex:'senyum'}],[dul,1.5,1.7,{ex:'senyum'}]],{hv:3.8})),
 sc('cuma satu',solo(Ps,karyo,{ex:'normal',gy:.3,...koran},{z:2.0,hv:2.6,hv2:1.7,d:2.4})),
 ];return C.uji(S)}
