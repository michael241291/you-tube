// e103 — Lima orang ngumpet di belakang satu gentong (pancingan video panjang l06). Fiksi. Hitungan: 2.190 kWh / (5 W x 12 jam) = 36.500 malam.
import {lib} from '/long/l06-meteran-mbah/lib.js';import {makeBarang} from '/engine3d/barang.js';
export default async function(K){const {lerp,ez,cl,T,X,W}=K;const L=lib(K),B=makeBarang(K,L.C);const {sc,lab,kam,tr,Y,TM,darmi,dul,rt,rt2,yati,karyo,sumi,uji,teriak}=L,{s,di,bunyi}=B;const E={em:.52};
 const pot=()=>{tr.gentong.visible=true;tr.gentong.position.set(1.62,0,3.0);tr.gentong.scale.setScalar(1.28)};
 const TK={rt:[rt,2.34,2.86,-.14],darmi:[darmi,2.70,2.62,.06],karyo:[karyo,2.48,2.30,.42],yati:[yati,3.02,2.84,-.06],dul:[dul,3.42,3.02,0]};
 const grup=(nm,f=()=>({}),k={})=>(t,lt)=>{TM(...nm.map(n=>TK[n][0]));pot();nm.forEach((n,i)=>{const [c,x,z,y]=TK[n];s(c,x,z,{...E,y,dir:-.5,gx:-.8,ex:'curiga',res:1.3,...f(n,t,lt,i)},t)});const h=k.hv||4.3;kam([k.x||2.5,k.cy||1.15,2.8],lerp(h,k.hv2||h,ez(cl(lt/2))),k.az||0,.05,.1)};
 const semua=['karyo','darmi','rt','yati','dul'];
 const muka=(c,p,o={})=>(t,lt)=>{TM(c);const q=typeof p==='function'?p(t,lt):p;s(c,0,2.5,{...E,res:2,...q},t);kam([0,o.cy||1.15,2.5],lerp(o.hv||1.8,o.hv2||o.hv||1.7,ez(cl(lt/1.5))),0,.02,.1)};
 const S=[
 sc(0,grup(semua,(n)=>n==='dul'?{pL:{k:'bantal',s:.8},hL:[-80,560],front:'L',ex:'takut'}:{},{hv:4.5,hv2:4.0}),{ov:di(['satu gentong','GENTONG: 1','#ff6b57','#fff',84])}),
 sc('anehnya mereka',grup(semua,(n,t,lt,i)=>({ex:'kaget',dir:i%2?.5:-.5,gx:i%2?.9:-.9}),{hv:3.9})),
 sc('semua gara-gara',(t,lt)=>{TM();kam([.15,1.42,-.84],lerp(2.2,1.25,ez(lt/2)),0,.02,0)}),
 sc('rumahnya cuma',(t,lt)=>{TM();kam([.15,1.7,.2],lerp(3.0,4.6,ez(lt/3)),.03,.03,.1)},{ov:di(['satu lampu','1 LAMPU'],['cukup buat','CUKUP 100 TAHUN','#57c46a','#fff',78])}),
 sc('berarti ada',(t,lt)=>{TM(rt);s(rt,.62,-.30,{...E,y:Y,ex:'silau',sil:.96,dir:-.6,hL:[-190,330],hR:[80,640],front:'L',res:1.5},t);kam([.35,1.45,-.4],2.7,.05,.03,.05)},{ov:di(['diam-diam','SIAPA?','#ff6b57','#fff',100])}),
 sc('pak rt pengen',muka(rt,{ex:'curiga',hR:[44,560],front:'R'})),
 sc('jadi dia ngumpet',grup(['rt'],(n,t,lt)=>({ex:'yakin'}),{x:2.05,hv:3.6})),
 sc('belum lima menit',grup(['darmi','rt'],(n,t,lt)=>n==='rt'?{ex:'teriak',y:-.14+.10*Math.abs(Math.sin(t*14)),dir:.4,gx:.7}:{ex:'kaget',dir:-.4},{x:2.2,hv:3.3}),{ov:(t,lt)=>{if(t<T('bu darmi loh'))teriak('ADUH!',480,150)(t,lt-.2)}}),
 sc('loh pak rt',grup(['darmi','rt'],(n,t)=>n==='rt'?{ex:'kaget',dir:.5,gx:.8}:{ex:'curiga',talk:1,dir:-.6,gx:-.8},{x:2.35,hv:3.0})),
 sc('ibu sendiri',grup(['darmi','rt'],(n,t)=>n==='rt'?{ex:'curiga',talk:1,dir:.6,gx:.8}:{ex:'takut',dir:-.4,gx:.8},{x:2.35,hv:3.0})),
 sc('dua-duanya diam',grup(['darmi','rt'],(n,t)=>({ex:'normal',dir:n==='rt'?-.5:.5,gx:n==='rt'?-.8:.8,gy:-.5}),{x:2.35,hv:2.8})),
 sc('terus datang bu',grup(['darmi','rt','yati'],(n,t,lt)=>n==='yati'?{ex:'senyum',walk:lt<.7?t*12:0,y:-.06}:{dir:.6,gx:.8},{hv:3.8})),
 sc('datang pak karyo',grup(['karyo','darmi','rt','yati'],(n,t)=>({ex:n==='karyo'?'kaget':'curiga'}),{hv:4.0})),
 sc('terakhir pak dul',(t,lt)=>{TM(dul);const k=ez(cl(lt/1.0));s(dul,lerp(4.6,3.3,k),3.0,{...E,ex:t>T('bawa bantal')-.1?'senyum':'takut',walk:lt<1?t*9:0,dir:-.5,gx:-.6,hL:[-90,560],pL:{k:'bantal',s:.9},front:'L',res:1.6},t);kam([3.2,1.1,2.9],2.6,0,.04,.1)},{ov:di(['bawa bantal','BAWA BANTAL','#4e8fd1','#fff'])}),
 sc('gentongnya cuma',grup(semua,()=>({}),{hv:4.4})),
 sc('kaki pak dul',(t,lt)=>{TM(yati,dul);pot();s(yati,3.02,2.84,{...E,dir:-.5,gx:-.8,ex:'marah',res:1.4},t);s(dul,3.42,3.02,{...E,ex:'senyum',dir:-.4,gx:-.6,lean:-.05,hL:[-70,600],hR:[70,600],front:'LR',res:1.7},t);const m=ez(cl((t-T('perutnya juga'))/.4));kam([3.35,lerp(.42,.72,m),3.0],lerp(1.7,1.9,m),0,.03,.05)}),
 sc('tiap ada suara',grup(semua,(n,t,lt)=>({ex:'kaget',blush:1,y:TK[n][3]-.05,gx:.9*Math.sin(t*3)}),{hv:4.0}),{ov:(t,lt)=>{if(lt<1.2)bunyi('KREK!','#ffcf3f',{n:1,d:1.1})(t,lt)}}),
 sc('jam satu',grup(semua,(n,t)=>({ex:n==='dul'?'tunduk':'curiga',tilt:n==='dul'?.1:0}),{hv:4.4}),{ov:lab('JAM 01.00')}),
 sc('jam dua masih',grup(semua,(n,t)=>({ex:n==='rt'?'curiga':'tunduk',tilt:.10*Math.sin(t+n.length),nod:.1}),{hv:4.4}),{ov:lab('JAM 02.00')}),
 sc('pak rt mulai mikir',muka(rt,{ex:'curiga',gy:-.5,hR:[44,560],front:'R'},{hv:1.8,hv2:1.6})),
 sc('kalau pelakunya',grup(semua,(n,t)=>n==='rt'?{ex:'curiga',talk:1,dir:.5,gx:.8}:{ex:'takut',dir:0,gx:.6*Math.sin(t*4+n.length)},{hv:4.0,hv2:3.5})),
 sc('semua pelan-pelan megang',grup(semua,(n,t)=>({ex:'takut',dir:0,gx:.7*Math.sin(t*3+n.length*2),hR:[80,690],front:'R'}),{hv:3.9})),
 sc('dari tangan bu',(t,lt)=>{TM(darmi);const u=cl((lt-.6)/.9);s(darmi,0,2.5,{...E,ex:'takut',gy:.6*u,hR:[190,430],pR:u<=0?{k:'kertas',s:1.2}:null,front:'R',res:1.8},t);kam([0,1.1,2.5],2.0,0,.02,.1)},{ov:(t,lt)=>{const u=cl((lt-.6)/.9);if(u>0){X.save();X.translate(W/2+190+60*Math.sin(u*9),lerp(1000,1420,u));X.rotate(.5*Math.sin(u*9));X.fillStyle='#fffdf3';X.strokeStyle='#23150f';X.lineWidth=9;X.beginPath();X.roundRect(-70,-50,140,100,6);X.fill();X.stroke();X.fillStyle='#3a4b63';for(let i=0;i<3;i++)for(let j=0;j<4;j++)X.fillRect(-54+j*29,-32+i*26,20,13);X.restore()}}}),
 sc('dari sarung',muka(karyo,(t,lt)=>({ex:'takut',gy:.7,nod:.1,hL:[-70,650],hR:[205,420],pR:{k:'kertas',s:1.2},front:'LR'}),{hv:2.0})),
 sc('dari rol rambut',muka(yati,(t,lt)=>({ex:'senyum',gx:.7*Math.sin(t*3),hL:[-150,215],hR:[150,215],pL:{k:'kertas',s:1.1},pR:{k:'kertas',s:1.1},front:'LR'}),{hv:2.0}),{ov:di(['ada dua','2 LEMBAR'])}),
 sc('pak rt buka pecinya',(t,lt)=>{TM(rt2);s(rt2,0,2.5,{...E,ex:'takut',hL:[-90,640],hR:[205,420],pL:{k:'topi',s:1.4,c:'#1d1d26'},pR:t>T('ada satu di')-.1?{k:'kertas',s:1.2}:null,front:'LR',res:1.9},t);kam([0,1.12,2.5],1.95,0,.02,.1)},{ov:di(['ada satu di','PAK RT JUGA','#ff6b57','#fff'])}),
 sc('ternyata selama ini',(t,lt)=>{const D=[[karyo,-.62,2.0],[darmi,.12,2.0],[yati,.72,2.2],[rt2,-.28,2.6]];TM(...D.map(d=>d[0]));D.forEach(([c,x,z],i)=>s(c,x,z,{...E,ex:'kaget',dir:x>0?-.5:.5,gx:x>0?-.8:.8,hR:[125,440],pR:{k:'kertas',s:1},front:'R',res:1.3},t));kam([0,1.15,2.4],4.1,0,.05,.1)}),
 sc('sendiri-sendiri dan',(t,lt)=>{const D=[[karyo,-.62,2.0],[darmi,.12,2.0],[yati,.72,2.2],[rt2,-.28,2.6]];TM(...D.map(d=>d[0]));D.forEach(([c,x,z],i)=>s(c,x,z,{...E,ex:'senyum',gy:-.4,dir:x>0?.4:-.4,res:1.3},t));kam([0,1.15,2.4],4.1,0,.05,.1)},{ov:di(['nggak ada yang ngaku','NGGAK ADA YANG NGAKU','#ffcf3f','#23150f',62])}),
 sc('cuma pak dul',muka(dul,{ex:'normal',hL:[-170,640],hR:[170,640],front:'LR'},{hv:2.1})),
 sc('saya ke sini',muka(dul,{ex:'senyum',talk:1,hR:[90,520],pR:{k:'hp',s:1.1,c:'#ff6b57'},front:'R'},{hv:1.8}),{ov:di(['ngecas hp','BATERAI 2%','#ff6b57','#fff'])}),
 sc('terus pintunya',(t,lt)=>{TM(sumi);const k=ez(cl(lt/1.4));s(sumi,-.85,lerp(-.3,.9,k),{...E,y:Y,ex:'senyum',walk:lt<1.4?t*6:0,hL:[-60,590],pL:{k:'nampan',s:.75},front:'L',res:1.7},t);kam([-.75,1.25,.6],2.6,0,.04,.1)},{ov:di(['enam gelas','6 GELAS TEH','#57c46a','#fff'])}),
 sc('diminum dulu',(t,lt)=>{const D=[[karyo,-.72,1.7],[darmi,.1,1.7],[yati,.75,1.75],[rt2,-.35,2.6],[dul,.55,2.55]];TM(sumi,...D.map(d=>d[0]));s(sumi,-.0,.75,{...E,y:Y+.25,ex:'senyum',talk:1,res:1.3},t);D.forEach(([c,x,z],i)=>s(c,x,z,{...E,ex:c===dul?'senang':'kaget',hR:[70,540],pR:{k:'kopi',s:.9},front:'R',res:1.2,y:z>2?-.12:0},t));kam([0,1.2,1.7],4.2,0,.06,.1)}),
 sc('tapi waktu ditanya',(t,lt)=>{TM();kam([.15,2.2,.45],lerp(2.6,1.5,ez(lt/2.4)),.05,-.05,.02)}),
 sc('mbah sumi cuma',(t,lt)=>{TM(sumi);s(sumi,.1,2.2,{...E,ex:'sedih',dir:.6,gx:.9,res:2},t);kam([.1,1.15,2.2],lerp(1.9,1.6,ez(lt/2)),0,.02,.1)}),
 sc('belum waktunya',(t,lt)=>{TM(sumi);s(sumi,.1,2.2,{...E,ex:'senyum',talk:lt<1?1:0,res:2},t);kam([.1,1.15,2.2],1.6,0,.02,.1)}),
 ];return uji(S)}
