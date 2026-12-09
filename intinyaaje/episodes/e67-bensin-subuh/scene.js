// e67 Isi bensin subuh dapat lebih banyak? — tangki SPBU di bawah tanah, suhunya hampir tetap sepanjang hari
import {makeB10} from '/episodes/_shared/b10.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const B=makeB10(K);const M=B.M;
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:0.5,far:24});
 const hemi=new THREE.HemisphereLight('#cfe0ff','#3a2e22',0.5);S.add(hemi);
 // tanah terpotong
 const soil=add(new THREE.Mesh(new THREE.BoxGeometry(14,8,4),M('#6b4f35',.95)));soil.position.set(0,-4.06,-1.7);
 const top=add(new THREE.Mesh(new THREE.BoxGeometry(12,0.06,6),M('#8d9096',.8)));top.position.set(0,0.0,-1);top.receiveShadow=true;
 const cut=add(new THREE.Mesh(new THREE.PlaneGeometry(12,3),M('#3b2a1d',.95)));cut.rotation.x=-Math.PI/2;cut.position.set(0,-2.6,1);cut.scale.set(1.2,0.8,1);
 // tangki bawah tanah (dinding transparan + bensin)
 const tankG=add(new THREE.Group());{const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,4,40,1,true),new THREE.MeshPhysicalMaterial({color:'#dfe6ee',transparent:true,opacity:.25,roughness:.1,side:THREE.DoubleSide,depthWrite:false}));sh.rotation.z=Math.PI/2;
  const fuel=new THREE.Mesh(new THREE.CylinderGeometry(0.76,0.76,3.9,40,1,false,Math.PI*0.25,Math.PI*1.5),M('#f2a93b',.2,0,{emissive:'#7a4a00',emissiveIntensity:.3}));fuel.rotation.z=Math.PI/2;fuel.rotation.y=0;tankG.add(sh,fuel);
  const cap1=new THREE.Mesh(new THREE.CircleGeometry(0.8,40),new THREE.MeshPhysicalMaterial({color:'#dfe6ee',transparent:true,opacity:.3,side:THREE.DoubleSide}));cap1.rotation.y=Math.PI/2;cap1.position.x=2;const cap2=cap1.clone();cap2.position.x=-2;tankG.add(cap1,cap2);tankG.position.set(-0.5,-1.6,1.2)}
 const pipe=add(new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,1.6,10),M('#7f8c8d',.4,.6)));pipe.position.set(1.0,-0.8,1.2);
 // pulau pompa + kanopi
 const pump=add(new THREE.Group());{const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,1.4,0.35),M('#d62828',.4));b.position.y=0.7;const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.24),new THREE.MeshBasicMaterial({color:'#9be7ff'}));sc.position.set(0,1.05,0.18);const hose=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.025,8,24,Math.PI),M('#111',.6));hose.position.set(0.3,0.65,0.1);hose.rotation.z=-Math.PI/2;pump.add(b,sc,hose);pump.position.set(1.0,0,1.2)}
 const canopy=add(new THREE.Group());{const r=new THREE.Mesh(new THREE.BoxGeometry(6,0.25,3.2),M('#f4f4f4',.5));r.position.y=3.3;const st=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.12,3.22),M('#d62828',.4));st.position.set(0,3.3,0);canopy.add(r);for(const x of [-2.4,2.4]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,3.3,12),M('#d0d0d0',.4,.3));c.position.set(x,1.65,0.2);canopy.add(c)}canopy.position.set(0.5,0,0.4)}
 const mt=add(B.moto('#1e5fa8'));mt.position.set(1.7,0,1.6);mt.rotation.y=Math.PI/2;
 // matahari/bulan
 const sunM=new THREE.MeshBasicMaterial({color:'#ffd27a'});const ball=add(new THREE.Mesh(new THREE.SphereGeometry(0.5,24,16),sunM));
 const sky=(h)=>{// h jam 0-24
  const k=Math.sin(Math.PI*(h-6)/12);const day=cl(k*1.4);const dawn=cl(1-Math.abs(h-6)/1.5)+cl(1-Math.abs(h-18)/1.5);
  const c=new THREE.Color('#101a33').lerp(new THREE.Color('#8ec5ff'),day).lerp(new THREE.Color('#ffb27a'),dawn*0.9);S.background=c;sun.intensity=0.4+1.8*day;hemi.intensity=0.35+0.5*day;
  const a=Math.PI*(h-6)/12;ball.position.set(-6*Math.cos(a),1+6*Math.sin(a),-7);sunM.color.set(day>0.05||dawn>0.1?'#ffd27a':'#e8eefc');if(!(day>0.05||dawn>0.1))ball.position.set(5,5,-7)};
 // gelas ukur bensin (pemuaian)
 const beaker=add(new THREE.Group());const liq=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,1,32),M('#f2a93b',.2,0,{emissive:'#7a4a00',emissiveIntensity:.3}));{const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,1.2,32,1,true),new THREE.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));gl.position.y=0.6;beaker.add(gl,liq);beaker.position.set(0,0.06,6)}
 const flame=add(new THREE.Mesh(new THREE.ConeGeometry(0.15,0.35,16),new THREE.MeshBasicMaterial({color:'#ff7b1a'})));flame.position.set(0,-0.15,6);
 const setLiq=h=>{liq.scale.y=h;liq.position.y=h/2};
 const tIsi=0,tKata=T('katanya'),tSiapa=T('siapa yang'),tBen=T('bensin memang'),tTapi=T('tapi bensin'),tSuhu=T('suhu di'),tJadi1=T('jadi bensin'),tBeda=T('bedanya'),tJadi=WT(I('jadi isi bensin')),tTapi2=T('tapi kalau');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const station=()=>{show(soil,top,cut,tankG,pipe,pump,canopy,mt,ball)};
 const VS=(f=1.55)=>look([4.5,2.8,7.5],[0.6,1.0,0.8],f);
 const VCut=(f=1.6)=>look([0.5,0.3,7.5],[0,-0.9,1],f);
 function clock(hh,a,x=W/2,y=820){if(a<=0)return;const h=hh%12;X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.roundRect(x-170,y-60,340,120,24);X.fill();X.restore();
  const H2=Math.floor(hh)%24,Mi=Math.floor((hh%1)*60);txt(`${String(H2).padStart(2,'0')}:${String(Mi).padStart(2,'0')}`,x,y,72,C.YEL,{a})}
 function thermo(x,label,v,a,col){if(a<=0)return;const y0=1180,y1=700,val=d=>lerp(y0,y1,(d-20)/18);X.save();X.globalAlpha=a;X.fillStyle='rgba(10,14,22,.85)';X.beginPath();X.roundRect(x-120,y1-110,240,y0-y1+190,28);X.fill();
  X.fillStyle='rgba(255,255,255,.2)';X.fillRect(x-14,y1,28,y0-y1);X.fillStyle=col;X.fillRect(x-9,val(v),18,y0-val(v));X.beginPath();X.arc(x,y0+18,26,0,7);X.fill();X.restore();
  txt(label,x,y1-50,28,'#fff',{a})}
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{station();sky(5.0+t*0.1);look([4.0,2.4,7.0],[1.2,0.9,1.0],lerp(1.25,1.45,ez(t/4)))},ov:t=>clock(5+t/60,1,W/2,860)},
  {t0:tSiapa,d3:(t,lt)=>{station();sky(5.3);VS(1.7)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tBen,d3:(t,lt)=>{show(beaker,flame);S.background=new THREE.Color('#1b2230');sun.intensity=1.6;setLiq(0.8+0.12*ez(lt/2.2));flame.scale.setScalar(1+0.2*Math.sin(t*20));look([0.6,1.0,8.2],[0,0.55,6],1.6)},ov:t=>{P('BENSIN MEMUAI KALAU PANAS',520,30,C.DARK,'#fff',fin(t,tBen+.2));if(t>T('fisika')-.2)P('ITU FISIKA ✓',610,32,C.GRN,'#06210f',fin(t,T('fisika')-.2))}},
  {t0:tTapi,d3:(t,lt)=>{station();sky(10);const k=ez(lt/1.6);look([lerp(4.5,0.6,k),lerp(2.8,0.4,k),7.5],[lerp(0.6,0,k),lerp(1.0,-1.0,k),1],lerp(1.55,1.6,k))},ov:t=>{if(t>T('ditanam')-.3)P('TANGKI DI BAWAH TANAH',520,32,C.YEL,'#111',fin(t,T('ditanam')-.3))}},
  {t0:tSuhu,d3:(t,lt)=>{station();const h=6+((lt*5)%24);sky(h);look([0.6,0.9,9.0],[0,0.0,1],1.5)},ov:(t,lt)=>{const h=6+((lt*5)%24);const surf=29+5*Math.sin(Math.PI*(h-9)/12);thermo(W/2-230,'PERMUKAAN',surf,fin(t,tSuhu),C.RED);thermo(W/2+230,'TANGKI',28+0.3*Math.sin(h/3),fin(t,tSuhu),C.BLU);P('HAMPIR SAMA SEPANJANG HARI',520,28,C.DARK,'#fff',fin(t,T('hampir sama')-.2))}},
  {t0:tJadi1,d3:(t,lt)=>{station();sky(t<T('jam dua')?5.2:14);look([3.0,1.4,3.8],[1.4,0.7,1.4],1.5)},ov:t=>{P('JAM 05:00',520,34,C.BLU,'#06121f',fin(t,T('jam lima')-.2));if(t>T('jam dua')-.2)P('JAM 14:00 → SUHU NYARIS SAMA',610,30,C.BLU,'#06121f',fin(t,T('jam dua')-.2));if(t>tBeda-.2)P('BEDANYA TERLALU KECIL',700,32,C.RED,'#fff',fin(t,tBeda-.2))}},
  {t0:tJadi,d3:(t,lt)=>{station();sky(t<tTapi2?12:5.0);VS(1.6)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['ISI BENSIN KAPAN SAJA SAMA','TANGKI SPBU DI BAWAH TANAH, SUHUNYA STABIL','YANG BIKIN BOROS: GAYA BERKENDARA'],hook:{lines:['ISI BENSIN JAM 5 SUBUH','DAPAT LEBIH BANYAK?'],t1:tKata},clips:[]};
}
