import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {C,B,P,kam,sc,lab,teriak,s,solo,ramai,di,di2,bunyi,lama,rt,darmi,yati,karyo,dul,sumi,bimo,ay,pos,pp,kertas,Ps,Pg,Pm,G,Gm,Wr,RK,Kt,PR,L_,eja,suratBesar,EXP}=L;const E={em:.52};const I=(a,b)=>T(a,K.I(b));
 const wl=P.wulan();
 const rapat=(f=()=>({}),o={})=>(t,lt)=>{Ps(yati,rt,darmi,dul,sumi);[[yati,-1.7,1.9],[rt,-.85,2.1],[darmi,.0,2.0],[dul,.85,2.1],[sumi,1.7,1.9]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'normal',dir:x>0?-.3:x<0?.3:0,res:1.25,...f(i,t,lt)},t));kam([o.x||0,1.3,1.9],lerp(o.hv||3.9,o.hv2||o.hv||3.9,ez(cl(lt/2.5))),0,.03,.1)};
 const S=[
 sc(0,solo(Kt,wl,{ex:'senyum',hR:[80,540],pR:{k:'surat',s:.8},front:'R'},{hv:2.0}),{ov:di2(lama,di(['wulan anaknya','WULAN, ANAKNYA','#57c46a','#fff']))}),
 sc('kerjanya jauh',solo(Kt,wl,{ex:'senyum',gx:.6},{hv:2.4,hv2:3.4,d:2}),{ov:di2(lama,di(['di luar negeri','DI LUAR NEGERI','#4e8fd1','#fff']))}),
 // telepon: layar dibagi dua
 sc('tiap nelepon',(t,lt)=>{RK(karyo);s(karyo,.75,1.0,{...E,ex:t>T('sudah cuma')-.1?'senyum':'takut',talk:t>T('sudah cuma')-.1&&t<T('sudah cuma')+.7?1:0,hR:[165,350],pR:{k:'hp',s:1},front:'R',dir:-.2,gx:t>T('cuma itu')?-.8:0,res:1.7},t);kam([.1,1.25,1.0],2.5,0,.03,.1)},{ov:(t,lt)=>{const k=ez(cl(lt/.3));X.save();X.translate(470-(1-k)*700,420);X.fillStyle='#23150f';X.beginPath();X.arc(0,0,322,0,7);X.fill();X.beginPath();X.arc(0,0,300,0,7);X.clip();X.fillStyle='#9fd3ef';X.fillRect(-320,-320,640,640);X.fillStyle='#e6eef5';for(const [x,h] of [[-250,180],[-150,300],[-40,220],[90,340],[200,240]]){X.fillRect(x,300-h-60,90,h+80)}X.drawImage(wl.cv,-250,-190,500,500*wl.cv.height/wl.cv.width);X.restore();di(['suratnya sudah dibaca','"SURATNYA SUDAH DIBACA, PAK?"','#57c46a','#fff',60],['sudah cuma','"SUDAH."','#ff6b57','#fff',100])(t,lt)}}),
 sc('terus dia ganti',(t,lt)=>{RK(karyo);s(karyo,0,1.0,{...E,ex:'sedih',hR:[90,640],pR:{k:'hp',s:.9},front:'R',nod:.1,res:1.8},t);kam([0,1.25,1.0],2.1,0,.03,.1)}),
 sc('paginya pak rt',rapat((i)=>i===1?{ex:'yakin',talk:1,dir:.2,hR:[130,480],front:'R'}:{},{hv:4.0}),{ov:di(['tanpa pak karyo','RAPAT TANPA PAK KARYO'])}),
 sc('kata pak dul',solo(Ps,dul,{ex:'yakin',talk:1,hL:[-120,480],front:'L'},{z:2.2,hv:2.0}),{ov:di(['bacain aja','IDE 1: BACAIN'])}),
 sc('kata bu darmi',solo(Ps,darmi,{ex:'senyum',talk:1,hR:[110,480],front:'R'},{z:2.2,hv:2.0}),{ov:di(['ajarin aja','IDE 2: AJARIN'])}),
 sc('mbah sumi geleng',solo(Ps,sumi,(t)=>({ex:'normal',dir:.45*Math.sin(t*5),tilt:.04*Math.sin(t*5)}),{z:2.2,hv:2.0})),
 sc('orang setua itu',solo(Ps,sumi,{ex:'sedih',talk:1},{z:2.2,hv:1.9,hv2:1.6})),
 sc('yang masuk bukan',(t,lt)=>{Ps(karyo,yati,rt,darmi,dul);s(karyo,0,2.1,{ex:'tunduk',nod:.2,res:1.6},t);[[yati,-1.5],[rt,-.85],[darmi,.85],[dul,1.5]].forEach(([c,x])=>s(c,x,1.5,{ex:'normal',dir:x<0?.6:-.6,gx:x<0?.8:-.8,sil:.55,res:1.1},t));kam([0,1.3,1.9],lerp(3.4,2.4,ez(cl(lt/2.4))),0,.03,.1)},{ov:di(['malunya dan','MALUNYA','#ff6b57','#fff',110])}),
 sc('dan yang kayak',(t,lt)=>{G(karyo);s(karyo,0,1.6,{ex:'normal',res:1.6},t);kam([0,1.3,1.6],lerp(2.2,3.4,ez(cl(lt/2))),0,.03,.1)}),
 sc('data bps',(t,lt)=>{G();kam([0,1.4,0],4,0,.05)},{ov:(t,lt)=>{X.save();X.fillStyle='rgba(20,12,8,.55)';X.fillRect(0,0,W,H);const a=T('dari seratus orang'),b=T('hampir tiga');for(let i=0;i<100;i++){const k=ez(cl((t-a-(i%20)*.03)/.25));if(k<=0)continue;const x=W/2+(i%20-9.5)*76,y=250+Math.floor(i/20)*118;const m=t>b-.05&&(i===27||i===51||i===73);X.save();X.translate(x,y);X.scale(k*(m?1.25+.06*Math.sin(t*6):1),k*(m?1.25+.06*Math.sin(t*6):1));X.fillStyle=m?'#ff6b57':t>b?'#8f8a86':'#fff7e6';X.strokeStyle='#23150f';X.lineWidth=6;X.beginPath();X.arc(0,-24,18,0,7);X.fill();X.stroke();X.beginPath();X.roundRect(-20,-4,40,50,14);X.fill();X.stroke();X.restore()}X.restore();di(['data bps','DATA BPS 2025','#4e8fd1','#fff',70],['hampir tiga','2,9 DARI 100 ORANG DEWASA','#ff6b57','#fff',66],['jutaan orang','= JUTAAN ORANG','#ff6b57','#fff',84])(t,lt)}}),
 sc('semua diam lama',rapat(()=>({ex:'tunduk'}),{hv:3.9,hv2:3.5})),
 sc('terus bu yati',solo(Ps,yati,(t)=>({ex:'curiga',gy:-.4,hR:[44,560],front:'R'}),{z:2.2,hv:2.1,hv2:1.8}),{ov:di(['jaga rahasia','RATU GOSIP','#e9607f','#fff'])}),
 sc('gimana kalau',solo(Ps,yati,{ex:'senyum',talk:1},{z:2.2,hv:1.8,hv2:1.5}),{ov:di(['kita aja yang','"KITA AJA YANG NGGAK BISA BACA"','#ffcf3f','#23150f',62])}),
 sc('jadi dia yang',rapat((i,t)=>({ex:'kaget',dir:i===0?0:-.5,gx:i===0?0:-.8}),{hv:3.9}),{ov:di(['bacain kita','DIA YANG BACAIN KITA','#57c46a','#fff',70])}),
 sc('dan mulai besoknya',rapat((i,t)=>({ex:'curiga',gy:.4,hL:[-70,560],hR:[70,560],pR:{k:'koran',s:.7,teks:'???'},front:'LR'}),{hv:3.9,hv2:3.4}),{ov:di(['mendadak buta','MENDADAK BUTA HURUF','#ff6b57','#fff',76])}),
 ];return C.uji(S)}
