import {lib} from '/long/l07-buta-huruf/lib.js';
export default async function(K){const {X,W,H}=K;const L=lib(K);const {C,G,ay,bimo,karyo,kam,s,EXP}=L;
 const teks=(s_,x,y,sz,c,r=0)=>{X.save();X.translate(x,y);X.rotate(r);X.font=`900 ${sz}px Poppins`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=sz*.26;X.strokeStyle='#23150f';X.strokeText(s_,0,0);X.fillStyle=c;X.fillText(s_,0,0);X.restore()};
 return C.uji([{t0:0,noFlash:true,d3:(t)=>{G(ay,bimo);s(ay,-.75,1.9,{k:2.5,ex:'curiga',kalung:'AYAM',res:2.4},1);s(bimo,1.0,1.6,{y:0,ex:'kaget',dir:-.4,gx:-.7,hL:[-150,430],hR:[150,430],front:'LR',em:.45,res:2.2},1);kam([.05,.92,1.7],2.35,0,.02,.1)},ov:()=>{teks('KENAPA DITULISIN?',W/2,150,150,'#ffcf3f',-.02)}}])}
