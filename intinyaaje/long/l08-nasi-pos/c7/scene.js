import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H,THREE}=K;const L=lib(K);const {D,kam,sc,lab,teriak,s,solo,ramai,di,di2,Pm,Pg,Gm,Rm,L_,bimo,dul,sumi,darmi,yati,rt,karyo,adiB,bapak,pos,lihat,E,ns,pr,pm,Y,EXP}=L;
 const ks=L.kasur('#58a868'),mb=D.mobil(),besar=D.perahu(0);const mas=K.add(new THREE.Group());
 const jln=(...c)=>{Gm(mb,...c);mb.position.set(.9,0,-.1);mb.rotation.y=-.12;mb.scale.setScalar(1.12);L.senter([-.5,3.4,4.2],[.2,.8,0],8)};
 const M=(D_,o={})=>(t,lt)=>{jln(...D_.map(d=>d[0]));D_.forEach(([c,x,z,p])=>s(c,x,z,{...E,res:1.5,...(typeof p==='function'?p(t,lt):p)},t));kam([o.x||0,o.cy||1.2,o.z??1.2],lerp(o.hv||3.0,o.hv2||o.hv||3.0,ez(cl(lt/(o.d||3)))),o.az||0,.05,.1)};
 const spk=()=>({k:'papan',teks:'',s:.01});
 const S=[
 sc(0,(t,lt)=>{Rm(dul,ks);L_('ruang').lemari.visible=false;ks.position.set(-.35,0,-.9);s(dul,.45,-.82,{...E,y:.95,rz:1.57,ex:'sedih',sweat:1,res:1.6},t);kam([-.1,1.1,-.6],lerp(2.5,2.2,ez(lt/4)),0,.14,.1)},{ov:di(['pak dul masuk angin','MASUK ANGIN','#4e8fd1','#fff',90],['nggak bisa bangun dari','NGGAK BISA BANGUN','#ff6b57','#fff',84])}),
 sc('jam dua malam',solo(Gm,bimo,(t)=>({...E,ex:t>T('bimo baru ingat')?'kaget':'senyum',hR:t>T('bimo baru ingat')?[150,190]:undefined,front:'R'}),{hv:2.0,hv2:1.7}),{ov:di(['jam dua malam','02.00'])}),
 sc('nggak ada yang makan',solo(Gm,bimo,{...E,ex:'teriak',talk:1,hL:[-190,380],hR:[190,380],front:'LR'},{hv:1.8}),{ov:lab('NGGAK ADA YANG MAKAN!','#ff6b57','#fff',84)}),
 sc('dia lari ke',(t,lt)=>{pos(Pm,'rapi',bimo);const u=cl(lt/1.3);s(bimo,lerp(-2.8,-.85,u),1.5,{...E,ex:u<1?'teriak':'kaget',walk:u<1?t*18:0,dir:.6,gx:.7,gy:u<1?0:.4,lean:u<1?.1:0,res:1.6},t);kam([-.25,1.15,1.1],2.9,0,.05,.1)},{ov:di(['telat nasinya','TELAT','#ff6b57','#fff',110])}),
 sc('nasinya sudah habis',lihat(Pm,'rapi',{hv:2.4,hv2:1.6}),{ov:di(['nasinya sudah habis','SUDAH HABIS?!','#ff6b57','#fff',90],['bungkusnya sudah dilipat','SUDAH DILIPAT?!'])}),
 sc('bimo ngambil perahu',solo(Pm,bimo,{...E,ex:'curiga',gy:.5,hL:[-50,540],hR:[70,530],pR:{k:'perahu',s:1.0},front:'LR'},{hv:1.9,hv2:1.6})),
 sc('ujungnya lancip kanan',(t,lt)=>{pos(Pm,'rapi');L.pr.scale.setScalar(1.3);kam([0,.72,.72],lerp(1.15,.95,ez(lt/3)),0,.12,.02)},{ov:di(['ujungnya lancip kanan','UJUNGNYA LANCIP','#57c46a','#fff',84],['rapi banget','RAPI BANGET','#57c46a','#fff',100])}),
 sc('ini bukan lipatan',solo(Pm,bimo,{...E,ex:'kaget'},{hv:1.7,hv2:1.4}),{ov:lab('BUKAN LIPATAN PAK DUL','#ff6b57','#fff',84)}),
 sc('di bawah perahunya',(t,lt)=>{pos(Pm,'rapi');kam([0,.78,.72],1.7,0,.2,.05)},{ov:(t,lt)=>{if(t>T('maaf telat sembilan')-.3)L.kertas([['maaf telat sembilan','Maaf telat 9 tahun.',-20,78],['bapak saya sudah','Bapak saya sudah ketemu.',92,70]],{h:420,w:1080,y:470})(t,t-T('maaf telat sembilan')+.3)}}),
 sc('di ujung gang',M([],{hv:3.4,hv2:2.9,x:1.1,az:.95})),
 sc('di sampingnya berdiri',M([[adiB,1.75,1.25,{ex:'senyum',gx:-.2}]],{hv:2.8,x:1.7,hv2:2.5,az:.75})),
 sc('sandalnya masih beda',(t,lt)=>{Gm(adiB);s(adiB,-1.1,1.4,{...E,y:.06,ex:'senyum',res:2},t);kam([-1.1,.10,1.4],lerp(1.0,.75,ez(lt/1.5)),0,.14,0)},{ov:lab('MASIH BEDA KANAN KIRI')}),
 sc('bak mobilnya penuh',M([],{hv:2.2,hv2:1.9,x:.2,cy:.95,z:.4}),{ov:di(['bak mobilnya penuh','PENUH NASI BUNGKUS','#57c46a','#fff',84])}),
 sc('di spanduknya ada',M([],{hv:1.7,hv2:1.25,x:.22,cy:.80,z:.6}),{ov:di(['warung adi sambal','WARUNG ADI','#ff6b57','#fff',110])}),
 sc('satu gang keluar',M([[yati,-1.9,1.0,{ex:'kaget',dir:.4,gx:.6}],[rt,-1.25,.9,{ex:'kaget',dir:.4,gx:.6}],[karyo,1.9,1.2,{ex:'kaget',dir:-.4,gx:-.6}],[darmi,1.25,1.4,{ex:'takut',dir:-.4,gx:-.6,hR:[50,470],front:'R'}],[adiB,0,1.6,{ex:'senyum'}]],{hv:3.0,hv2:2.7})),
 sc('mbah sumi jalan',(t,lt)=>{const b=t>T('terus megang pipinya')-.1;jln(sumi,adiB);const u=cl(lt/2.0);s(sumi,lerp(-1.9,-.52,u),1.6,{...E,ex:'sedih',walk:u<1?t*6:0,dir:.5,gx:.6,gy:-.3,hR:b?[250,330]:undefined,front:'R',res:1.7},t);s(adiB,.42,1.5,{...E,ex:b?'haru':'senyum',dir:-.4,gx:-.6,gy:.3,res:1.7},t);kam([0,1.25,1.5],lerp(2.7,2.1,ez(lt/3)),0,.03,.1)}),
 sc('kok kamu kurus',(t,lt)=>{jln(sumi,adiB);s(sumi,-.52,1.6,{...E,ex:'sedih',talk:1,dir:.5,gx:.6,gy:-.3,hR:[250,330],front:'R',res:1.8},t);s(adiB,.42,1.5,{...E,ex:'senyum',dir:-.4,gx:-.6,gy:.3,res:1.7},t);kam([-.1,1.3,1.5],1.9,0,.03,.1)},{ov:di(['kok kamu kurus','"KOK KAMU KURUS?"'],['padahal tiap malam','TIAP MALAM HABIS','#ff6b57','#fff',90])}),
 sc('semua pelan-pelan nengok',M([[yati,-1.5,1.3,{ex:'curiga',dir:.7,gx:1}],[rt,-.75,1.5,{ex:'curiga',dir:.7,gx:1}],[sumi,0,1.6,{ex:'curiga',dir:.7,gx:1}],[adiB,.75,1.5,{ex:'normal',dir:.7,gx:1}],[darmi,1.5,1.3,{ex:'curiga',dir:.7,gx:1}]],{hv:2.7})),
 sc('yang datang sambil',(t,lt)=>{Gm(dul);const u=cl(lt/1.5);s(dul,lerp(1.5,0,u),1.7,{...E,selimut:'#4e8fd1',ex:'kaget',walk:u<1?t*6:0,dir:-.3,gx:-.4,hL:[-60,560],hR:[60,560],front:'LR',res:1.8},t);kam([0,1.15,1.7],2.2,0,.03,.1)},{ov:(t,lt)=>{lab('PAK DUL','#4e8fd1','#fff',90)(t,lt)}}),
 sc('pak dul nutupin',solo(Gm,dul,{...E,selimut:'#4e8fd1',ex:'takut',sweat:1,gx:-.7,hL:[60,650],hR:[-60,650],front:'LR'},{hv:1.9,cy:1.0,hv2:1.6})),
 sc('sampai sekarang tiap',lihat(Pm,'ada',{hv:3.4,hv2:2.6,d:4})),
 sc('bedanya sekarang siapa',(t,lt)=>{pos(Pm,'ada',bapak,karyo);const u=cl(lt/1.6);s(bapak,lerp(-2.4,-.75,u),1.45,{...E,ex:'senang',walk:u<1?t*8:0,dir:.5,gx:.6,gy:.4,hR:u<1?undefined:[230,610],front:'R',res:1.6},t);s(karyo,.95,1.35,{...E,ex:'senyum',dir:-.4,gx:-.6,res:1.6},t);kam([0,1.15,1.1],2.7,0,.05,.1)},{ov:di(['siapa pun yang lapar','SIAPA PUN YANG LAPAR','#57c46a','#fff',84],['nggak usah bilang','NGGAK USAH BILANG','#57c46a','#fff',84])}),
 sc('syaratnya cuma satu',solo(Pm,sumi,{...E,ex:'yakin',talk:1,hR:[150,330],front:'R'},{hv:1.8,hv2:1.6}),{ov:lab('SYARATNYA CUMA 1')}),
 sc('bungkusnya jangan dilipat',(t,lt)=>{pos(Pm,'miring',dul,bimo);const a=t>T('miring')+.0;s(bimo,-1.0,1.35,{...E,ex:'senang',dir:.4,gx:.7,res:1.5},t);s(dul,.95,1.35,{...E,ex:'takut',dir:-.4,gx:-.5,gy:.4,sweat:1,hR:[60,470],front:'R',res:1.5},t);kam([0,1.05,1.0],lerp(2.6,2.3,ez(lt/2)),0,.06,.1)},{ov:lab('JANGAN DILIPAT MIRING','#ff6b57','#fff',90)}),
 ];return L.uji(S,t=>t<T('dia lari ke')?120:t<T('sampai sekarang tiap')?128:118)}
