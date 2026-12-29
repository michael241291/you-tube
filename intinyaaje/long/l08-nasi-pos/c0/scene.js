import {lib} from '/long/l08-nasi-pos/lib.js';
export default async function(K){const {lerp,ez,cl,T,X,W,H}=K;const L=lib(K);const {kam,sc,lab,s,solo,ramai,di,di2,Pm,Gm,bimo,dul,rt,darmi,yati,karyo,pos,lihat,tong,E,ns,asap}=L;
 const TG=T('tong tong tong');const B=(p,o={})=>(t,lt)=>{pos(Pm,o.st||'',bimo);s(bimo,o.bx||0,1.75,{...E,res:1.8,...(typeof p==='function'?p(t,lt):p)},t);kam([o.x||0,1.2,1.75],lerp(o.hv||2.2,o.hv2||1.9,ez(cl(lt/2))),0,.03,.1)};
 const S=[
 sc(0,lihat(Pm,'ada',{hv:3.2,hv2:2.0,d:3.4}),{ov:lab('JAM 1 MALAM')}),
 sc('nggak ada yang boleh',lihat(Pm,'ada',{hv:1.9,hv2:1.5}),{ov:lab('DILARANG DIMAKAN','#ff6b57','#fff',90)}),
 sc('termasuk yang lagi',B({ex:'sedih',gy:.5,hL:[-50,640],hR:[50,640],front:'LR'},{st:'ada',hv:2.2}),{ov:(t,lt)=>L.bunyi('KRUYUK...','#8dff9f',{n:2,d:.8,sz:92})(t,lt)}),
 sc('bimo nggak tahu',B({ex:'normal',hR:[120,540],pR:{k:'senter',s:.8,on:1},front:'R'},{hv:2.3}),{ov:di(['bimo nggak tahu','BIMO, WARGA BARU','#57c46a','#fff',84])}),
 sc('malam pertama dia',(t,lt)=>{pos(Pm,'ada',bimo);const u=cl(lt/2.2);s(bimo,lerp(-2.4,-.7,u),1.7,{...E,ex:'yakin',walk:u<1?t*10:0,dir:.5,gx:.5,hR:[120,540],pR:{k:'senter',s:.8,on:1},front:'R',res:1.5},t);kam([-.3,1.2,1.2],3.3,0,.05,.1)},{ov:di(['malam pertama dia','RONDA PERTAMA'])}),
 sc('perutnya bunyi',(t,lt)=>{pos(Pm,'ada',bimo);const b=lt>.8;s(bimo,-.62,1.55,{...E,ex:b?'senang':'sedih',dir:b?.5:0,gx:b?.8:0,gy:.4,hL:[-50,640],hR:[50,640],front:'LR',res:1.6},t);kam([-.2,1.12,1.3],lerp(2.6,2.3,ez(lt/2)),0,.05,.1)}),
 sc('nasinya masih hangat',lihat(Pm,'ada',{hv:1.7,hv2:1.35}),{ov:(t,lt)=>{asap(960,430,t,{n:5,h:260,r:18,a:.5,v:.4,c:'#fff'});di(['masih hangat','MASIH HANGAT','#ff6b57','#fff',84],['nggak ada namanya','NGGAK ADA NAMANYA','#ffcf3f','#23150f',80])(t,lt)}}),
 sc('ya dimakan',B(t=>({ex:'senang',talk:1,nod:.05*Math.sin(t*10),hL:[-60,540],hR:[95,520],pR:{k:'nasibuka',s:.8},front:'LR'}),{hv:2.0})),
 sc('lauknya telur',(t,lt)=>{pos(Pm,'ada');ns.set(1);kam([0,.66,.72],lerp(1.1,.95,ez(lt/3)),0,.55,.0)},{ov:di(['lauknya telur','TELUR'],['sambalnya dipisah','SAMBALNYA DIPISAH','#ff6b57','#fff',84])}),
 sc('enak banget',B(t=>({ex:'senang',nod:.05*Math.sin(t*8),hL:[-60,540],hR:[95,520],pR:{k:'nasibuka',s:.8},front:'LR'}),{hv:1.9,hv2:1.7})),
 sc('dia baru mau',(t,lt)=>{pos(Pm,'',bimo,dul);const u=cl((lt-1.4)/1.4);s(bimo,-.6,1.6,{...E,ex:'senyum',hR:[110,540],pR:{k:'bungkuskosong',s:.85},front:'R',res:1.6},t);s(dul,lerp(3.2,.8,u),1.5,{...E,ex:'normal',walk:u<1?t*10:0,dir:-.5,gx:-.6,hR:[120,520],pR:{k:'senter',s:.8,on:1},front:'R',res:1.6},t);kam([.1,1.2,1.4],2.9,0,.03,.1)}),
 sc('pak dul lihat',(t,lt)=>{pos(Pm,'',bimo,dul);s(bimo,-.6,1.6,{...E,ex:'normal',dir:.4,gx:.6,hR:[110,540],pR:{k:'bungkuskosong',s:.85},front:'R',res:1.6},t);s(dul,.6,1.6,{...E,ex:'kaget',dir:-.5,gx:-.7,gy:.4,res:1.7},t);kam([0,1.2,1.5],2.5,0,.03,.1)}),
 sc('mukanya langsung',solo(Pm,dul,{...E,ex:'takut',sweat:1},{hv:2.0,hv2:1.5}),{ov:lab('LANGSUNG PUCAT','#4e8fd1','#fff',90)}),
 sc('kamu makan',(t,lt)=>{pos(Pm,'',bimo,dul);s(bimo,-.6,1.6,{...E,ex:'takut',dir:.4,gx:.6,nod:t>T('bimo ngangguk')?.14*Math.abs(Math.sin(t*7)):0,hR:[110,560],pR:{k:'bungkuskosong',s:.85},front:'R',res:1.7},t);s(dul,.6,1.6,{...E,ex:'takut',talk:t<T('bimo ngangguk')?1:0,dir:-.5,gx:-.7,sweat:1,res:1.7},t);const b=t>T('bimo ngangguk')-.1;kam([b?-.45:.3,1.2,1.6],b?2.0:2.3,0,.03,.1)}),
 sc('pak dul nggak',solo(Pm,dul,{...E,ex:'takut',gx:.6,sweat:1},{hv:1.8})),
 sc('dia malah lari',(t,lt)=>{pos(Pm,'',dul);const u=cl(lt/1.5);s(dul,lerp(-1.6,.75,u),1.6,{...E,ex:'teriak',walk:t*18,dir:.6,lean:.1,hL:[-170,420],front:'L',res:1.6},t);kam([.2,1.25,1.4],3.0,0,.03,.1)}),
 sc('tong tong tong',(t,lt)=>{pos(Pm,'',dul);const kk=Math.abs(Math.sin(t*11));s(dul,.85,1.55,{...E,ex:'teriak',dir:.4,gx:.5,hR:[190,330+90*kk],pR:{k:'tongkat',s:.7,r:2.2},front:'R',res:1.6},t);kam([.7+.02*Math.sin(t*50),1.35,1.4],2.8,0,.03,.1)},{ov:tong([TG,TG+.4,TG+.8])}),
 sc('satu gang bangun',ramai(Gm,[[yati,-1.35,1.4,{...E,ex:'kaget',hL:[-150,330],hR:[150,330],front:'LR'}],[rt,-.45,1.7,{...E,ex:'kaget'}],[darmi,.45,1.7,{...E,ex:'takut',hR:[60,480],front:'R'}],[karyo,1.35,1.4,{...E,ex:'kaget'}]],{hv:3.0})),
 sc('bukan gara-gara maling',(t,lt)=>{ramai(Gm,[[yati,-1.35,1.4,{...E,ex:'takut'}],[rt,-.45,1.7,{...E,ex:'takut'}],[darmi,.45,1.7,{...E,ex:'takut'}],[karyo,1.35,1.4,{...E,ex:'takut'}]],{hv:2.8})(t,lt)},{ov:(t,lt)=>{lab('MALING?','#8d5bb5','#fff',110)(t,lt);const k=ez(cl((lt-.45)/.2));if(k>0){X.strokeStyle='#e2382f';X.lineWidth=20;X.lineCap='round';X.beginPath();X.moveTo(640,150);X.lineTo(640+640*k,150);X.stroke()}}}),
 sc('gara-gara satu nasi',lihat(Pm,'',{hv:2.2,hv2:1.7}),{ov:lab('GARA-GARA 1 NASI BUNGKUS','#ff6b57','#fff',84)}),
 ];return L.uji(S,t=>t<T('dia baru mau')?62:68)}
