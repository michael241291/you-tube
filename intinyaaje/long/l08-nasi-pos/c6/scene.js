import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {kam,sc,lab,s,solo,ramai,di,di2,lama,Pm,Pg,Gm,Wm,bimo,dul,sumi,darmi,yati,rt,pos,lihat,E,ns}=L;
 const lm=(...f)=>di2(lama,...f);
 const nasiKumis=(t,lt)=>{X.save();X.translate(W/2,560);X.fillStyle='#fffdf3';X.strokeStyle='#23150f';X.lineWidth=5;for(const [x,y,r] of [[-66,2,.4],[-20,-12,-.3],[50,4,.8]]){X.save();X.translate(x,y);X.rotate(r);X.beginPath();X.ellipse(0,0,15,9,0,0,7);X.fill();X.stroke();X.restore()}X.restore()};
 const DU=(p,o={})=>solo(Pm,dul,(t,lt)=>({...E,ex:'sedih',talk:1,...(typeof p==='function'?p(t,lt):p)}),{hv:1.8,...o});
 const duduk2=(pd,pb,o={})=>(t,lt)=>{pos(Pm,'miring',dul,bimo);L.pm.position.set(0,L.Y,.62);s(bimo,-.62,.95,{...E,y:.34,duduk:1,dir:.3,gx:.6,res:1.6,...(typeof pb==='function'?pb(t,lt):pb)},t);s(dul,.62,.95,{...E,y:.34,duduk:1,dir:-.3,gx:-.5,res:1.6,...(typeof pd==='function'?pd(t,lt):pd)},t);kam([o.cx||0,1.35,.9],lerp(o.hv||2.6,o.hv2||2.4,ez(cl(lt/3))),0,.05,.1)};
 const S=[
 sc(0,DU({ex:'takut',talk:0,sweat:1},{hv:2.0})),
 sc('di kumisnya masih',DU({ex:'takut',talk:0,gx:.6,sweat:1},{hv:1.15,cy:.98}),{ov:di2((t,lt)=>nasiKumis(t,lt),lab('ADA NASINYA','#ff6b57','#fff',84))}),
 sc('jangan bilang siapa-siapa',DU({hR:[16,462],front:'R'},{hv:1.7}),{ov:lab('JANGAN BILANG SIAPA-SIAPA','#8d5bb5','#fff',76)}),
 sc('dulu sebulan setelah',duduk2({ex:'sedih',talk:1},{ex:'normal'}),{ov:di(['mbah sumi sakit','MBAH SUMI SAKIT','#4e8fd1','#fff',90])}),
 sc('tiap pagi dia',(t,lt)=>{pos(Pg,'ada',sumi);const u=cl(lt/2);s(sumi,lerp(-2.2,-.8,u),1.4,{ex:'sedih',walk:u<1?t*5:0,dir:.5,gx:.7,gy:.5,lean:.06,res:1.6},t);kam([-.2,1.1,1.0],2.7,0,.05,.1)},{ov:lm(lab('TIAP PAGI'))}),
 sc('masih utuh',lihat(Pg,'ada',{hv:1.9,hv2:1.6}),{ov:lm(lab('MASIH UTUH','#ff6b57','#fff',100))}),
 sc('terus pulang nunduk',(t,lt)=>{pos(Pg,'ada',sumi);s(sumi,lerp(-.4,-2.0,cl(lt/2.4)),1.5,{ex:'sedih',walk:t*4.5,dir:-.5,gx:-.4,gy:.9,nod:.16,res:1.6},t);kam([-.3,1.1,1.1],2.7,0,.05,.1)},{ov:lm()}),
 sc('saya nggak tega',DU({ex:'sedih',gy:.4},{hv:1.7,hv2:1.5})),
 sc('malam itu saya',(t,lt)=>{pos(Pm,'',dul);const b=t>T('saya lipat bungkusnya')-.1;s(dul,0,1.65,{...E,ex:b?'curiga':'sedih',gy:.5,nod:b?0:.06*Math.sin(t*8),hL:[-60+(b?10*Math.sin(t*12):0),540],hR:[80,530],pR:b?{k:'perahu',s:.9,miring:1}:{k:'nasibuka',s:.8},front:'LR',res:1.8},t);kam([0,1.2,1.65],2.0,0,.03,.1)},{ov:lm()}),
 sc('paginya mbah sumi',solo(Pg,sumi,{ex:'senang',hR:[90,520],pR:{k:'perahu',s:.8,miring:1},front:'R'},{hv:1.9}),{ov:lm(di(['ketawa lagi','KETAWA LAGI','#57c46a','#fff',90]))}),
 sc('masak lagi',solo(Wm,sumi,{...E,ex:'senyum',gy:.4,hR:[120,530],pR:{k:'panci',s:1},front:'R'},{hv:2.0}),{ov:lm(lab('MASAK LAGI','#57c46a','#fff',90))}),
 sc('ya sudah saya',DU({ex:'senyum'},{hv:1.8})),
 sc('sembilan tahun pak',duduk2({ex:'normal'},{ex:'kaget',talk:1},{cx:-.25,hv:2.1})),
 sc('sembilan tahun padahal',duduk2((t)=>({ex:'sedih',talk:1,nod:.05*Math.sin(t*5)}),{ex:'kaget'},{cx:.3,hv:2.1}),{ov:lab('9 TAHUN','#ff6b57','#fff',120)}),
 sc('padahal di rumah',DU({ex:'sedih'},{hv:1.8})),
 sc('makanya saya segini',(t,lt)=>{pos(Pm,'',dul);const k=Math.abs(Math.sin(t*7));s(dul,0,1.65,{...E,ex:'senyum',gy:.5,talk:t<T('dia nepuk')?1:0,hL:[-70,640-30*k],hR:[70,640-30*k],front:'LR',res:1.8},t);kam([0,.95,1.65],1.9,0,.03,.1)},{ov:di(['makanya saya segini','MAKANYA SAYA SEGINI','#ffcf3f','#23150f',80])}),
 sc('bimo mau ketawa',solo(Pm,bimo,(t)=>({...E,ex:t>T('tapi nggak jadi')?'sedih':'senang',gx:.4}),{hv:1.8,hv2:1.6})),
 sc('terus kalau adi',duduk2({ex:'sedih',gy:.4},{ex:'sedih',talk:1},{hv:2.6,hv2:2.2})),
 sc('pak dul lihat',(t,lt)=>{Gm();kam([0,1.5,0],lerp(3.4,3.9,ez(lt/3)),0,.05,.1)}),
 sc('yang penting mbah',DU({ex:'sedih',gx:.5},{hv:1.7,hv2:1.4}),{ov:di(['dia masih makan','DIA MASIH MAKAN','#57c46a','#fff',90])}),
 ];return L.uji(S,t=>t<T('tiap pagi dia')?123:t<T('saya nggak tega')?370:t<T('malam itu saya')?126:t<T('paginya mbah sumi')?122:t<T('masak lagi')?370:130)}
