// e63 Ban dikempesin biar nggak licin pas hujan? — penampang ban: alur buang air; angin kurang -> tengah terangkat, air terjebak, aquaplaning
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 S.background=new THREE.Color('#26303f');sun.position.set(1.2,4,3);sun.intensity=2.0;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});
 const M=(c,r=.6,m=0,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...ex});
 const road=add(new THREE.Mesh(new THREE.PlaneGeometry(20,20),M('#3a3d44',.55)));road.rotation.x=-Math.PI/2;road.receiveShadow=true;
 const lineM=M('#e8e8e0',.5);const stripe=add(new THREE.Group());for(let i=-6;i<6;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(0.15,1.2),lineM);s.rotation.x=-Math.PI/2;s.position.set(1.6,0.003,i*2.4);stripe.add(s)}
 const waterM=new THREE.MeshPhysicalMaterial({color:'#4f9cff',roughness:.05,transparent:true,opacity:.45,depthWrite:false});
 const film=add(new THREE.Mesh(new THREE.BoxGeometry(6,0.04,6),waterM));film.position.y=0.02;
 // ===== penampang ban (dilihat dari depan): profil 2D diekstrusi
 const rubber=M('#1b1c1f',.85);const cache={};
 function profile(k){// k: 0 = angin pas, 1 = kurang angin
  const key=Math.round(k*25);if(cache[key])return cache[key];k=key/25;
  const s=new THREE.Shape();const hw=0.55+0.08*k,lift=0.07*k,gw=0.05*(1-0.65*k),gd=0.06;
  const bot=x=>{const u=x/hw;return lift*(1-u*u)*(Math.abs(u)<0.75?1:0.2)};
  s.moveTo(-hw,0.03);const G=[-0.33,-0.11,0.11,0.33].map(x=>x*(hw/0.55));let x=-hw+0.04;
  const pts=[];pts.push([-hw,0.03]);for(const g of G){pts.push([g-gw,bot(g-gw)],[g-gw,bot(g-gw)+gd],[g+gw,bot(g+gw)+gd],[g+gw,bot(g+gw)])}pts.push([hw,0.03]);
  // tapak: ikuti titik-titik + kelengkungan bawah di antaranya
  const out=[];for(let i=0;i<pts.length-1;i++){out.push(pts[i]);const [x0]=pts[i],[x1]=pts[i+1];if(x1-x0>0.06){for(let j=1;j<6;j++){const xx=lerp(x0,x1,j/6);out.push([xx,bot(xx)])}}}out.push(pts[pts.length-1]);
  out.forEach(([px,py],i)=>{i==0?s.moveTo(px,py):s.lineTo(px,py)});
  s.bezierCurveTo(hw+0.12,0.25,hw+0.02,0.55,0.32,0.62);s.lineTo(-0.32,0.62);s.bezierCurveTo(-hw-0.02,0.55,-hw-0.12,0.25,-hw,0.03);
  const hole=new THREE.Path();hole.moveTo(-0.3,0.5);hole.bezierCurveTo(-hw+0.1,0.42,-hw+0.06,0.2,-hw+0.18,0.16+lift*0.7);hole.lineTo(hw-0.18,0.16+lift*0.7);hole.bezierCurveTo(hw-0.06,0.2,hw-0.1,0.42,0.3,0.5);hole.lineTo(-0.3,0.5);s.holes.push(hole);
  const geo=new THREE.ExtrudeGeometry(s,{depth:0.5,bevelEnabled:false,curveSegments:16});geo.translate(0,0,-0.25);cache[key]={geo,G,gw,lift,hw,bot};return cache[key]}
 const sec=add(new THREE.Mesh(profile(0).geo,rubber));sec.castShadow=true;
 const rim=add(new THREE.Mesh(new THREE.BoxGeometry(0.66,0.08,0.52),M('#a9b0b8',.3,.85)));rim.position.y=0.64;
 const air=add(new THREE.Mesh(new THREE.BoxGeometry(0.9,0.35,0.48),new THREE.MeshBasicMaterial({color:'#7fd3ff',transparent:true,opacity:.18,depthWrite:false})));air.position.y=0.36;
 function setTire(k){const p=profile(k);sec.geometry=p.geo;air.scale.y=1-0.35*k;air.position.y=0.36-0.05*k;return p}
 // partikel air: keluar lewat alur (k=0) atau terjebak di bawah tengah (k=1)
 const NW=180,wp=new THREE.InstancedMesh(new THREE.SphereGeometry(0.022,8,6),new THREE.MeshPhysicalMaterial({color:'#5aa8ff',roughness:.05,transparent:true,opacity:.85}),NW);add(wp);const o=new THREE.Object3D();
 function water(t,k,p){for(let i=0;i<NW;i++){const u=(t*0.6+rnd(i))%1;const g=p.G[i%4];const z=lerp(0.35,-0.35,u);
   if(k<0.5){const out=cl((u-0.45)/0.3);o.position.set(g+(rnd(i*3)-.5)*p.gw*1.2,0.02+out*0.0+0.03*rnd(i*5),z);if(u>0.75){o.position.x=g+Math.sign(g)*(u-0.75)*2.5;o.position.y=0.02+(u-0.75)*0.6}o.scale.setScalar(1)}
   else{const xx=(rnd(i*7)-.5)*p.hw*1.3;o.position.set(xx,0.015+rnd(i*9)*p.bot(xx)*0.9,lerp(0.45,-0.45,rnd(i*11))+0.02*Math.sin(t*3+i));o.scale.setScalar(1.1)}
   o.updateMatrix();wp.setMatrixAt(i,o.matrix)}wp.instanceMatrix.needsUpdate=true}
 // ===== ban tampak samping (aquaplaning)
 const side=add(new THREE.Group());{const tr=new THREE.Mesh(new THREE.TorusGeometry(0.5,0.14,20,48),rubber);const rm=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,0.12,32),M('#a9b0b8',.3,.85));rm.rotation.x=Math.PI/2;side.add(tr,rm);for(let i=0;i<10;i++){const sp=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.7,0.03),M('#d0d4da',.3,.8));sp.rotation.z=i/10*Math.PI;side.add(sp)}side.rotation.y=Math.PI/2}
 const wedge=add(new THREE.Mesh(new THREE.BoxGeometry(0.4,0.06,1.2),waterM));
 const NS=120,spray=new THREE.InstancedMesh(new THREE.SphereGeometry(0.02,6,5),new THREE.MeshBasicMaterial({color:'#bfe0ff',transparent:true,opacity:.8}),NS);add(spray);
 function sprayRun(t,k,cz){for(let i=0;i<NS;i++){const u=(t*1.5+rnd(i))%1;const s=rnd(i*3)<.5?-1:1;o.position.set(s*(0.15+u*0.8),0.05+u*0.5-u*u*0.5,cz+0.2-u*0.6);o.scale.setScalar(k*(1-u)*1.4);o.updateMatrix();spray.setMatrixAt(i,o.matrix)}spray.instanceMatrix.needsUpdate=true}
 const tKata=T('katanya'),tMontir=T('kata montir'),tSiapa=T('siapa yang'),tAlur=T('alur di'),tKalau=T('kalau anginnya'),tNgambang=T('ngambang')-0.4,tJadi=WT(I('jadi jangan'));
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const SEC=()=>{show(road,film,sec,rim,air,wp);sec.position.set(0,0.0,0);rim.position.set(0,0.64,0)};
 const VS=(f=2.4)=>look([0.2,0.3,1.6],[0,0.1,0],f);
 const SIDE=(t,gap,spin=1)=>{show(road,film,stripe,side,wedge,spray);side.position.set(0,0.64+gap,0);side.rotation.x=-t*6*spin;wedge.position.set(0,0.03,0.4);wedge.scale.y=1+gap*20;wedge.position.y=0.03+gap*0.5};
 const scenes=[
  {t0:0,noFlash:true,clip:true},
  {t0:2.6,d3:(t,lt)=>{SEC();const p=setTire(ez(lt/1.0));water(t,0,p);wp.visible=false;VS()},ov:t=>{P('KATANYA: ANGIN DIKURANGI',520,30,C.DARK,'#fff',fin(t,tKata-.2));if(t>T('lebih lebar')-.2)P('NAPAK BAN LEBIH LEBAR',610,32,C.GRN,'#06210f',fin(t,T('lebih lebar')-.2))}},
  {t0:tMontir,d3:(t,lt)=>{SIDE(t,0.03);side.position.x=0.25*Math.sin(t*3);side.rotation.y=Math.PI/2+0.35*Math.sin(t*2.4);sprayRun(t,1,0);look([2.2,1.0,1.6],[0,0.3,0],2.2)},ov:t=>{P('KATA MONTIR:',520,30,C.DARK,'#fff',fin(t,tMontir));if(t>T('justru')-.2)P('JUSTRU BIKIN NGESOT',610,34,C.RED,'#fff',fin(t,T('justru')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{SIDE(t,0);sprayRun(t,0.6,0);look([2.2,1.0,1.6],[0,0.3,0],2.3)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tAlur,d3:(t,lt)=>{SEC();const p=setTire(0);water(t,0,p);VS(2.4)},ov:t=>{P('ALUR BAN = SALURAN AIR',520,30,C.BLU,'#06121f',fin(t,tAlur+.2));if(t>T('supaya')-.2)P('KARET TETAP NEMPEL KE ASPAL',610,30,C.GRN,'#06210f',fin(t,T('supaya')-.2))}},
  {t0:tKalau,d3:(t,lt)=>{SEC();const k=ez((t-T('bagian tengah')+0.2)/1.2);const p=setTire(k);water(t,t>T('air terjebak')-0.3?1:0,p);VS(2.3)},ov:t=>{P('ANGIN KURANG',520,32,C.DARK,'#fff',fin(t,tKalau));if(t>T('bagian tengah')-.2)P('TENGAH BAN TERANGKAT',610,30,C.YEL,'#111',fin(t,T('bagian tengah')-.2));if(t>T('alurnya menyempit')-.2)P('ALUR MENYEMPIT',700,30,C.RED,'#fff',fin(t,T('alurnya menyempit')-.2));if(t>T('air terjebak')-.2)P('AIR TERJEBAK DI BAWAH',790,30,C.BLU,'#06121f',fin(t,T('air terjebak')-.2))}},
  {t0:tNgambang,d3:(t,lt)=>{SIDE(t,0.05);side.rotation.y=Math.PI/2+0.25*Math.sin(t*1.8);side.position.x=0.2*Math.sin(t*1.5);sprayRun(t,1,0);look([2.0,0.8,1.3],[0,0.35,0],2.1)},ov:t=>{P('BAN NGAMBANG DI ATAS AIR',520,30,C.BLU,'#06121f',fin(t,tNgambang));if(t>T('rem dan')-.2)P('REM & BELOK NGGAK NURUT',610,30,C.RED,'#fff',fin(t,T('rem dan')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{SEC();const p=setTire(1-ez((t-T('pakai tekanan'))/1.0));water(t,0,p);VS(2.5)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['JANGAN KURANGI ANGIN BAN SAAT HUJAN','PAKAI TEKANAN STANDAR','GANTI BAN KALAU ALUR TIPIS'],hook:{lines:['BAN DIKEMPESIN','BIAR NGGAK LICIN?'],t1:2.6},clips:[{t0:0,t1:2.65,src:'clip/v11067.mp4',ss:1}]};
}
