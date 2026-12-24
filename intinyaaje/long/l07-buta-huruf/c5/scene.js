import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {C,B,P,kam,sc,lab,teriak,s,solo,ramai,di,di2,bunyi,lama,rt,darmi,yati,karyo,dul,sumi,bimo,ay,pos,pp,kertas,Ps,Pg,Pm,G,Gm,Wr,RK,PR,L_,eja,suratBesar,EXP}=L;const E={em:.52};const I=(a,b)=>T(a,K.I(b));
 const pap=(o={})=>(t,lt)=>{Ps();kertas(2);kam([2.45,1.45,.6],lerp(o.hv||2.4,o.hv2||1.9,ez(cl(lt/1.2))),0,.02,0)};
 const lari=(c,o={})=>(t,lt)=>{G(c,...(o.x||[]));const u=(lt/(o.d||1.6));s(c,lerp(-1.7,1.7,cl(u)),1.7,{ex:'teriak',walk:t*19,dir:.6,lean:.13,hL:[-190,330],hR:[190,330],front:'LR',res:1.5},t);kam([lerp(-.5,.5,cl(u)),1.3,1.6],3.0,0,.03,.1);o.f&&o.f(t,lt)};
 const baca=(o={})=>(t,lt)=>{Ps(karyo,...(o.w||[]));kertas(2);const k=cl(lt/(o.d||6));s(karyo,1.55,1.35,{ex:'yakin',talk:o.t?1:0,dir:.45,gx:.7,gy:-.2,hR:[lerp(150,235,(lt*.35)%1),390],front:'R',res:1.7},t);o.g&&o.g(t,lt);kam([1.95,1.35,1.0],lerp(o.hv||2.6,o.hv2||o.hv||2.4,k),0,.02,.08)};
 const barisan=(f=()=>({}),o={})=>(t,lt)=>{Ps(karyo,bimo,rt,dul);kertas(2);s(karyo,1.35,1.5,{ex:'normal',dir:-.4,gx:-.6,res:1.4,...(o.k||{})},t);[[bimo,.35,2.0],[rt,-.45,1.8],[dul,-1.25,2.0]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'takut',dir:.4,gx:.7,res:1.4,...f(i,t,lt)},t));kam([.35,1.3,1.7],o.hv||3.4,0,.03,.1)};
 const sd=K.add(new THREE.Group());{const a=C.rb(.30,.05,.13,B.m('#2d6a4f'),.03,.010);sd.add(a);const b=C.rb(.14,.03,.14,B.m('#ffcf3f'),.01,.006);b.position.set(.05,.05,0);sd.add(b)}
 const S=[
 sc(0,solo(G,bimo,(t)=>({ex:t>T('dan mukanya')?'takut':'kaget',sweat:t>T('dan mukanya')?1:0}),{hv:2.0,hv2:1.6,d:3}),{ov:di(['sekarang bimo','SEKARANG'])}),
 sc('soalnya tadi',(t,lt)=>{Pg(bimo);kertas(2);s(bimo,1.45,1.25,{ex:'yakin',dir:.5,gx:.7,hR:[190,360],front:'R',res:1.5},t);kam([2.0,1.35,.9],3.0,0,.03,.1)},{ov:di2(lama,di(['pengumuman yang keempat','KERTAS KE-4']))}),
 sc('lebih besar',pap({}),{ov:di(['buta huruf bimo','KHUSUS BUTA HURUF!','#ff6b57','#fff',80])}),
 sc('bimo lari',lari(bimo,{d:1.5})),
 sc('pak rt lari',lari(rt,{d:1.1})),
 sc('pak dul lari',(t,lt)=>{const u=cl(lt/2.4);G(dul,sd);s(dul,lerp(-1.6,1.8,u),1.7,{ex:'teriak',walk:t*19,dir:.6,lean:.13,hL:[-190,330],hR:[190,330],front:'LR',res:1.5},t);const q=T('sandalnya');sd.visible=t>q-.2;const w=cl((t-q+.2)/.5);sd.position.set(-.1,.08+.7*Math.sin(w*3.14),1.9);sd.rotation.z=w*6.28;kam([0,1.2,1.6],3.0,0,.05,.1)},{ov:di(['ketinggalan satu','SANDAL: KETINGGALAN 1'])}),
 sc('tapi di depan pos',(t,lt)=>{Ps(karyo,bimo);kertas(2);s(karyo,1.55,1.2,{ex:'normal',dir:.5,gx:.7,res:1.4},t);s(bimo,-.6,2.2,{ex:'kaget',dir:.4,gx:.8,res:1.5},t);kam([.8,1.3,1.4],3.5,0,.03,.1)}),
 sc('jarinya jalan',baca({hv:2.7,hv2:2.4})),
 sc('khu sus',baca({t:1,hv:2.6,hv2:2.2,d:5}),{ov:eja([[T('khu sus'),['KHU','SUS'],0],[T('sus war'),['KHU','SUS'],1],[T('war ga'),['WAR','GA'],0],[T('ga bu'),['WAR','GA'],1],[T('bu ta'),['BU','TA'],0],[T('ta hu'),['BU','TA'],1],[T('hu ruf'),['HU','RUF'],0],[T('ruf semua'),['HU','RUF'],1]],{y:170,sz:140})}),
 sc('semua berhenti',(t,lt)=>{Ps(bimo,rt,dul);[[bimo,.8,2.1],[rt,0,2.1],[dul,-.8,2.1]].forEach(([c,x,z],i)=>s(c,x,z,{ex:'kaget',dir:.3,gx:.7,res:1.6},t));kam([0,1.3,2.1],2.7,0,.02,.1)}),
 sc('dia baca sampai',baca({hv:2.4,hv2:2.1}),{ov:di(['nggak ada yang salah','SALAH: 0','#57c46a','#fff',100])}),
 sc('terus dia nengok',(t,lt)=>{Ps(karyo);kertas(2);const k=ez(cl((lt-.2)/.6));s(karyo,1.55,1.5,{ex:'normal',dir:lerp(.5,-.4,k),gx:lerp(.7,-.7,k),res:1.9},t);kam([1.6,1.3,1.5],1.9,0,.02,.1)}),
 sc('nak ini',(t,lt)=>{Ps(karyo);kertas(2);s(karyo,1.55,1.5,{ex:'sedih',talk:1,dir:-.4,gx:-.7,hR:[190,480],front:'R',res:1.9},t);kam([1.65,1.3,1.5],2.0,0,.02,.1)},{ov:di(['buat siapa','"INI BUAT SIAPA?"','#ffcf3f','#23150f',84])}),
 sc('nggak ada yang berani',barisan(()=>({ex:'tunduk',nod:.12}))),
 sc('pak dul angkat',barisan((i,t,lt)=>i===2?{ex:'takut',hR:[190,lerp(560,220,ez(cl(lt/.6)))],front:'R'}:{ex:'kaget',dir:-.5,gx:-.8})),
 sc('buat saya',solo(Ps,dul,{ex:'sedih',talk:1,hR:[190,230],front:'R'},{x:-1.25,z:2.1,hv:2.0}),{ov:di(['saya yang buta','"SAYA YANG BUTA HURUF"','#ffcf3f','#23150f',74])}),
 sc('pak karyo ngelihatin',barisan((i)=>i===2?{ex:'takut',sweat:1,hR:[190,230],front:'R'}:{ex:'takut'},{hv:3.4,k:{ex:'curiga'}})),
 sc('kemarin kamu',(t,lt)=>{Ps(karyo);kertas(2);s(karyo,1.55,1.5,{ex:'curiga',talk:1,dir:-.4,gx:-.7,res:1.9},t);kam([1.6,1.3,1.5],1.9,0,.02,.1)}),
 sc('tulisan di belakang',(t,lt)=>{G();kam([0,1.4,0],4,0,.05)},{ov:(t,lt)=>{const k=ez(cl(lt/.3));X.save();X.fillStyle='rgba(20,12,8,.4)';X.fillRect(0,0,W,H);X.translate(W/2,430+8*Math.sin(t*16));X.scale(k,k);X.lineJoin='round';X.strokeStyle='#23150f';X.lineWidth=14;const F=c=>{X.fillStyle=c;X.fill();X.stroke()};for(const x of [-330,330]){X.beginPath();X.roundRect(x-70,220,140,190,24);F('#2b2f3a')}X.beginPath();X.roundRect(-480,-310,960,560,20);F('#4e8fd1');X.beginPath();X.roundRect(-430,-260,860,440,12);F('#ffcf3f');X.fillStyle='#23150f';X.textAlign='center';X.textBaseline='middle';X.font='900 84px Poppins';X.fillText('PELAN-PELAN, PAK',0,-120);X.fillText('YANG CEPAT',0,-20);X.fillStyle='#c0392b';X.font='900 72px Poppins';X.fillText('CUMA GAJIAN HABIS',0,88);for(const x of [-430,380]){X.beginPath();X.roundRect(x,195,50,34,6);F('#e2382f')}X.restore()}}),
 ];return C.uji(S)}
