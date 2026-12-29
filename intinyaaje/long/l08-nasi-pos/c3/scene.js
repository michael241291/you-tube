import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {kam,sc,lab,s,solo,ramai,di,di2,lama,Pm,Gm,Wm,bimo,dul,rt,darmi,yati,karyo,sumi,adi,pos,lihat,ngumpet,E,ns,Y}=L;
 const lm=(...f)=>di2(lama,...f);const AD=(p,o={})=>solo(Gm,adi,(t)=>({...E,res:1.8,...(typeof p==='function'?p(t):p)}),{hv:1.7,cy:.82,...o});
 const kumpul=(p={},o={})=>(t,lt)=>{Gm(yati,rt,dul,darmi,adi);s(yati,-1.45,1.0,{...E,ex:'curiga',dir:.4,gx:.6,gy:.5,hR:[150,450],pR:{k:'sapu',s:.7},front:'R'},t);s(rt,-.75,.8,{...E,ex:'curiga',dir:.2,gx:.4,gy:.6},t);s(dul,.75,.8,{...E,ex:'curiga',dir:-.2,gx:-.4,gy:.6,hL:[-150,450],pL:{k:'pel',s:.7},front:'L'},t);s(darmi,1.45,1.0,{...E,ex:'curiga',dir:-.4,gx:-.6,gy:.5},t);s(adi,0,1.7,{...E,ex:'sedih',gy:.5,res:1.6,...p},t);kam([0,1.15,1.3],lerp(o.a||3.0,o.b||2.7,ez(lt/3)),0,.05,.1)};
 const S=[
 sc(0,(t,lt)=>{ngumpet([[bimo,-.7,{ex:'normal',dir:.5,gx:.7}],[rt,.05,{ex:'sedih',talk:1,y:-.02}],[dul,.8,{ex:'normal',dir:-.4,gx:-.6,y:-.05}]],t);kam([.05,1.3,1.6],lerp(2.2,1.9,ez(lt/2)),0,.03,.1)}),
 sc('sebelas tahun lalu',(t,lt)=>{Wm();kam([0,1.35,0],lerp(3.8,3.0,ez(lt/4)),0,.05,.1)},{ov:lm(di(['sebelas tahun lalu','11 TAHUN LALU'],['warung bu darmi kemalingan','KEMALINGAN','#ff6b57','#fff',100]))}),
 sc('yang hilang cuma',solo(Wm,darmi,{...E,ex:'curiga',talk:1,hR:[150,330],front:'R'},{hv:1.9}),{ov:lm(di(['cuma satu nasi','CUMA 1 NASI BUNGKUS']))}),
 sc('besoknya hilang lagi',solo(Wm,darmi,{...E,ex:'kaget',hL:[-190,380],hR:[190,380],front:'LR'},{hv:1.9}),{ov:lm(di(['lagi satu','HILANG 1 LAGI','#ff6b57','#fff',90]))}),
 sc('malam ketiga malingnya',(t,lt)=>{const b=t>T('ketangkap')-.15;Wm(adi,...(b?[dul]:[]));s(adi,b?0:lerp(-1.5,0,cl(lt/1.2)),1.7,{...E,ex:b?'kaget':'curiga',walk:b?0:t*9,dir:b?.4:.5,gx:.6,hR:[110,520],pR:{k:'nasibks',s:.85},front:'R',res:1.6},t);if(b)s(dul,1.15,1.5,{...E,ex:'curiga',dir:-.5,gx:-.7,gy:.5,hL:[-150,500],pL:{k:'senter',s:.8,on:1,flip:1},front:'L',res:1.6},t);kam([.2,1.1,1.5],2.6,0,.04,.1)},{ov:lm(di(['malam ketiga malingnya','MALAM KETIGA'],['ketangkap','KETANGKAP!','#ff6b57','#fff',100]))}),
 sc('umurnya dua belas',AD({ex:'takut',hR:[90,540],pR:{k:'nasibks',s:.85},front:'R'},{hv:1.9,hv2:1.6}),{ov:lm(di(['umurnya dua belas','UMURNYA 12','#ff6b57','#fff',100],['namanya adi','ADI','#ffcf3f','#23150f',120]))}),
 sc('badannya kecil',(t,lt)=>{const b=t>T('sandalnya beda')-.1;Gm(adi,...(b?[]:[rt]));s(rt,.7,1.4,{...E,ex:'normal',gx:-.6,gy:.8,dir:-.3,res:1.4},t);s(adi,b?0:-.2,1.7,{...E,y:b?.06:0,ex:'sedih',gy:.6,res:2.0},t);if(b)kam([0,.10,1.7],lerp(1.0,.75,ez((t-T('sandalnya beda'))/1.2)),0,.14,0);else kam([.2,1.1,1.5],2.5,0,.03,.1)},{ov:lm(di(['sandalnya beda','BEDA KANAN KIRI']))}),
 sc('warga sudah ngumpul',kumpul(),{ov:lm()}),
 sc('adi nutupin muka',AD({ex:'takut',hL:[-52,380],hR:[52,380],front:'LR'},{hv:1.6,hv2:1.45}),{ov:lm()}),
 sc('terus mbah sumi maju',(t,lt)=>{Gm(sumi,adi,rt,darmi);s(rt,1.3,.8,{...E,ex:'curiga',dir:-.3,gx:-.5},t);s(darmi,-1.6,.8,{...E,ex:'curiga',dir:.3,gx:.5},t);const u=cl(lt/1.6);s(sumi,lerp(-1.7,-.55,u),1.5,{...E,ex:'normal',walk:u<1?t*8:0,dir:.5,gx:.6,gy:.5,res:1.6},t);s(adi,.4,1.6,{...E,ex:'takut',dir:-.3,gx:-.5,gy:-.4,res:1.6},t);kam([0,1.1,1.4],2.6,0,.04,.1)},{ov:lm(lab('MBAH SUMI','#57c46a','#fff',90))}),
 sc('dia nggak nanya',solo(Gm,sumi,{...E,ex:'normal',gy:.4},{hv:1.9}),{ov:lm((t,lt)=>{lab('KENAPA NYOLONG?','#fff','#23150f',84)(t,lt);const k=ez(cl((lt-.7)/.25));if(k>0){X.strokeStyle='#e2382f';X.lineWidth=20;X.lineCap='round';X.beginPath();X.moveTo(560,150);X.lineTo(560+800*k,150);X.stroke()}})}),
 sc('dia cuma nanya',solo(Gm,sumi,{...E,ex:'senyum',gy:.4},{hv:1.7}),{ov:lm()}),
 sc('kamu kuat pedas',solo(Gm,sumi,{...E,ex:'senyum',talk:1,gy:.3,hR:[120,480],front:'R'},{hv:1.6,hv2:1.45}),{ov:lm(lab('KAMU KUAT PEDAS NGGAK?','#57c46a','#fff',84))}),
 sc('adi geleng',AD((t)=>({ex:'sedih',dir:.7*Math.sin(t*8),gx:.5*Math.sin(t*8)}),{hv:1.5}),{ov:lm()}),
 sc('malam itu juga',ramai(Pm,[[yati,-1.1,1.6,{...E,ex:'normal',gx:.4}],[rt,-.35,1.8,{...E,ex:'yakin',talk:1}],[darmi,.4,1.8,{...E,ex:'senyum',gx:-.3}],[dul,1.15,1.6,{...E,ex:'normal',gx:-.4}]],{hv:2.8}),{ov:lm(lab('DIBIKIN ATURAN'))}),
 sc('mulai besok nggak',solo(Wm,darmi,{...E,ex:'senyum',talk:1,gy:.4},{hv:1.9}),{ov:lm()}),
 sc('di pos ada satu',lihat(Pm,'ada',{hv:2.4,hv2:1.6}),{ov:lm(di(['di pos ada satu','DI POS, ADA SATU'],['tiap jam dua','TIAP JAM 2','#ff6b57','#fff',90]))}),
 sc('itu punya kamu',AD({ex:'kaget',gy:-.4},{hv:1.6}),{ov:lm(di(['itu punya kamu','PUNYA KAMU','#57c46a','#fff',90]))}),
 sc('jadi kamu bukan',(t,lt)=>{Gm(sumi,adi);s(sumi,-.48,1.5,{...E,ex:'senyum',talk:1,dir:.4,gx:.6,gy:.5,hR:[230,470],front:'R',res:1.7},t);s(adi,.42,1.6,{...E,ex:'sedih',dir:-.4,gx:-.5,gy:-.5,res:1.7},t);kam([0,1.05,1.5],2.2,0,.04,.1)},{ov:lm(di(['bukan maling','BUKAN MALING LAGI']))}),
 sc('kamu pelanggan',(t,lt)=>{Gm(sumi,adi);s(sumi,-.48,1.5,{...E,ex:'senyum',talk:lt<1.2?1:0,dir:.4,gx:.6,gy:.5,hR:[230,470],front:'R',res:1.7},t);s(adi,.42,1.6,{...E,ex:'senyum',dir:-.4,gx:-.5,gy:-.5,res:1.8},t);kam([.2,.95,1.5],lerp(1.9,1.6,ez(lt/2)),0,.03,.1)},{ov:lm(lab('KAMU PELANGGAN','#57c46a','#fff',110))}),
 ];return L.uji(S,120)}
