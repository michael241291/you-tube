// Manusia buatan sendiri (mesh dari human/build_human.py). const Hm=await makeHumans(K); const p=Hm.person({...}); K.add(p.g)
export async function makeHumans(K){
 const {THREE}=K;const B='/engine3d/human/';const I=await (await fetch(B+'index.json')).json();const V3=THREE.Vector3,Q4=THREE.Quaternion;
 const GEO={};async function geo(n){if(GEO[n])return GEO[n];const m=I.meshes[n];const b=await (await fetch(B+n+'.bin')).arrayBuffer();let o=0;const al=k=>{o+=k;o+=(4-o%4)%4};
  const g=new THREE.BufferGeometry();const fa=(c)=>{const a=new Float32Array(b,o,m.nv*c);al(m.nv*c*4);return a};
  g.setAttribute('position',new THREE.BufferAttribute(fa(3),3));g.setAttribute('normal',new THREE.BufferAttribute(fa(3),3));g.setIndex(new THREE.BufferAttribute(new Uint32Array(b,o,m.nt*3),1));al(m.nt*12);
  for(const [k,[ty,c]] of Object.entries(m.ex)){if(ty==='uint8'){const a=new Uint8Array(b,o,m.nv*c);al(m.nv*c);g.userData[k]=a}else g.userData[k]=fa(c)}
  g.userData.m=m;return GEO[n]=g}
 await Promise.all(Object.keys(I.meshes).map(geo));
 // ---- bahan: noise prosedural per posisi lokal (pori kulit, serat kain, motif)
 const NOI=`float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
 function patch(m,colorCode,bumpExpr,amp){m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;\n'+NOI).replace('#include <color_fragment>','#include <color_fragment>\n'+colorCode)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{float b0=${bumpExpr};vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(b0)*r1+dFdy(b0)*r2);normal=normalize(abs(dt)*normal+${amp.toFixed(6)}*gr);}`)};
  m.customProgramCacheKey=()=>colorCode+bumpExpr+amp;return m}
 const skinMat=(c)=>patch(new THREE.MeshPhysicalMaterial({color:c,roughness:.52,vertexColors:true,sheen:.5,sheenRoughness:.45,sheenColor:new THREE.Color('#ff7a55'),clearcoat:.10,clearcoatRoughness:.42}),
   `float mo=n3(vL*70.)*.6+n3(vL*210.)*.4;diffuseColor.rgb*=mix(vec3(.93,.90,.88),vec3(1.05,1.05,1.05),mo);`,'(n3(vL*900.)*.7+n3(vL*420.)*.5)',.00022);
 const PAT={polos:'',batik:`{vec3 q=vL*vec3(17.,17.,17.);float a=atan(vL.x,vL.z+.10*sign(vL.z+.02))*2.6;vec2 u=vec2(a*1.5,q.y);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u)-.5;float r=length(f),th=atan(f.y,f.x);float pet=smoothstep(.02,-.02,r-.30-.11*cos(th*5.));float mid=smoothstep(.02,-.02,r-.10);float dot_=smoothstep(.02,-.02,length(fract(u+.5)-.5)-.07);diffuseColor.rgb=mix(diffuseColor.rgb,uP1*vAo,max(pet,dot_));diffuseColor.rgb=mix(diffuseColor.rgb,uP2*vAo,mid);}`,
  garis:`{float s=smoothstep(.42,.5,abs(fract(vL.y*13.)-.5));diffuseColor.rgb=mix(diffuseColor.rgb,uP1*vAo,s);}`,kotak:`{float a=smoothstep(.30,.34,abs(fract(vL.x*16.)-.5)),b=smoothstep(.30,.34,abs(fract(vL.y*16.)-.5));diffuseColor.rgb=mix(diffuseColor.rgb,uP1*vAo,(a+b)*.42);}`};
 const clothMat=(c,pat='polos',p1='#fff',p2='#fc0',ro=.88)=>{const m=new THREE.MeshPhysicalMaterial({color:c,roughness:ro,vertexColors:true,sheen:.35,sheenRoughness:.6,sheenColor:new THREE.Color(c).lerp(new THREE.Color('#fff'),.5),side:THREE.DoubleSide});
  patch(m,'float vAo=vColor.r;diffuseColor.rgb*=.94+.10*n3(vL*60.);'+(PAT[pat]||''),'n3(vL*260.)',.0004);
  const o=m.onBeforeCompile;m.onBeforeCompile=s=>{s.uniforms.uP1={value:new THREE.Color(p1)};s.uniforms.uP2={value:new THREE.Color(p2)};o(s);s.fragmentShader=s.fragmentShader.replace('varying vec3 vL;','varying vec3 vL;uniform vec3 uP1;uniform vec3 uP2;')};return m};
 const hairMat=(c)=>patch(new THREE.MeshPhysicalMaterial({color:c,roughness:.46,vertexColors:true,sheen:.35,sheenRoughness:.4,sheenColor:new THREE.Color('#7a5a48')}),
   `{float a=atan(vL.x,vL.z);float st=n3(vec3(a*38.,vL.y*8.,1.));diffuseColor.rgb*=.70+.60*st;}`,'(n3(vec3(atan(vL.x,vL.z)*46.,vL.y*8.,3.)))',.0006);
 const grayCol=(ao)=>{const c=new Float32Array(ao.length*3);for(let i=0;i<ao.length;i++){const a=.35+.65*ao[i];c[i*3]=c[i*3+1]=c[i*3+2]=a}return new THREE.BufferAttribute(c,3)};
 // warna bola mata
 function eyeTex(iris='#3b2314'){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#f3ece6';g.fillRect(0,0,512,512);
  const gr0=g.createRadialGradient(256,256,90,256,256,250);gr0.addColorStop(0,'rgba(200,120,100,0)');gr0.addColorStop(1,'rgba(190,95,80,.45)');g.fillStyle=gr0;g.fillRect(0,0,512,512);
  const gr=g.createRadialGradient(256,256,20,256,256,96);gr.addColorStop(0,'#7a4a28');gr.addColorStop(.55,iris);gr.addColorStop(.9,'#170c07');gr.addColorStop(1,'rgba(23,12,7,0)');g.fillStyle=gr;g.beginPath();g.arc(256,256,97,0,7);g.fill();
  g.globalAlpha=.25;g.strokeStyle='#b98556';for(let i=0;i<70;i++){const a=i/70*6.283;g.beginPath();g.moveTo(256+44*Math.cos(a),256+44*Math.sin(a));g.lineTo(256+(66+12*Math.sin(i*7))*Math.cos(a),256+(66+12*Math.sin(i*7))*Math.sin(a));g.stroke()}g.globalAlpha=1;
  g.fillStyle='#050302';g.beginPath();g.arc(256,256,42,0,7);g.fill();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
 const EYT=eyeTex();
 // ---- ekspresi: brow(naik), tilt(+ = alis dalam naik/sedih, - = marah), lid(bukaan 0..1.3), w lebar mulut, o bukaan, s senyum, r bulat, asym
 const EX={normal:{brow:.1,tilt:.05,lid:1,w:1.05,o:.0,s:.45,r:0},senang:{brow:.25,tilt:.1,lid:.86,w:1.22,o:.42,s:1,r:0},senyum:{brow:.1,tilt:.08,lid:.92,w:1.15,o:0,s:.85,r:0},
  kaget:{brow:1,tilt:.25,lid:1.32,w:.72,o:1.15,s:-.05,r:1},takut:{brow:.75,tilt:.95,lid:1.24,w:1.08,o:.42,s:-.6,r:0},marah:{brow:-.55,tilt:-1,lid:.82,w:1,o:.22,s:-.7,r:0},
  tidur:{brow:0,tilt:.1,lid:0,w:.9,o:.08,s:0,r:.3},bingung:{brow:.3,tilt:.3,lid:.95,w:.8,o:0,s:-.12,r:0,asym:1},sakit:{brow:.0,tilt:.9,lid:.45,w:1.1,o:.3,s:-.75,r:0},lega:{brow:.35,tilt:.4,lid:.55,w:.95,o:.2,s:.45,r:.2},serius:{brow:-.2,tilt:-.35,lid:.92,w:.95,o:0,s:-.12,r:0}};
 const PEOPLE=[];const S0={tone:{sawo:'#c98d64',langsat:'#e2ae86',gelap:'#96603f'}};
 function person(o={}){const f=(o.g||'f');const O=Object.assign({skin:'sawo',hair:f==='f'?'bun':'short',hairCol:'#1d1512',top:'tshirt',topCol:'#d9534a',topPat:'polos',topP1:'#fff',topP2:'#ffc94d',bottom:'pants',botCol:'#3a4a68',shoe:'sandal',shoeCol:'#26303c',height:1,lip:f==='f'?'#b5564f':'#a5644f'},o);
  const G=new THREE.Group();const BN=I.bones[f];const sk=S0.tone[O.skin]||O.skin;const sm=skinMat(sk);
  const PAR={spine:'hips',chest:'spine',neck:'chest',armUL:'chest',armUR:'chest',armFL:'armUL',armFR:'armUR',legUL:'hips',legUR:'hips',legFL:'legUL',legFR:'legUR',footL:'legFL',footR:'legFR'};
  const bones=BN.map(b=>{const x=new THREE.Bone();x.name=b[0];return x});const bn={};const rp={};BN.forEach((b,i)=>{bn[b[0]]=bones[i];rp[b[0]]=new V3(...b[1])});
  for(const [n] of BN){const p=PAR[n];if(p){bn[p].add(bn[n]);bn[n].position.copy(rp[n]).sub(rp[p])}else{G.add(bn[n]);bn[n].position.copy(rp[n])}}
  G.updateMatrixWorld(true);const skel=new THREE.Skeleton(bones);
  const sh=m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m};
  function skinned(n,mat){const s=GEO[n];if(!s.getAttribute('skinIndex')){s.setAttribute('skinIndex',new THREE.BufferAttribute(s.userData.si,4));s.setAttribute('skinWeight',new THREE.BufferAttribute(s.userData.sw,4));s.setAttribute('color',grayCol(s.userData.ao))}
   const m=sh(new THREE.SkinnedMesh(s,mat));G.add(m);m.bind(skel,new THREE.Matrix4());return m}
  // badan & baju
  skinned('arm_'+f,sm);skinned('foot_'+f,sm);if(O.bottom!=='pants'||O.top==='daster')skinned('leg_'+f,sm);
  const tm=clothMat(O.topCol,O.topPat,O.topP1,O.topP2);
  if(O.top==='daster')skinned('daster_f',tm);else{skinned(O.top+'_'+f,tm);skinned((O.bottom==='rok'?'rok_f':O.bottom+'_'+f),clothMat(O.botCol,O.botPat||'polos',O.botP1||'#fff'))}
  if(O.shoe)skinned(O.shoe+'_'+f,clothMat(O.shoeCol,'polos','#fff','#fff',.5));
  // tangan
  const HND={};for(const s of ['L','R']){const hg=GEO.hand;if(!hg.getAttribute('color'))hg.setAttribute('color',grayCol(hg.userData.ao));const m=sh(new THREE.Mesh(hg,sm));const w=new THREE.Group();w.add(m);const k=f==='f'?.98:1.12;m.scale.set(s==='L'?-k:k,k,k);
   const e=BN.find(b=>b[0]==='armF'+s);const d=new V3(...e[2]).sub(new V3(...e[1]));w.position.copy(d);w.quaternion.setFromUnitVectors(new V3(0,-1,0),d.clone().normalize());bn['armF'+s].add(w);HND[s]=w}
  // kepala
  const hd=new THREE.Group();hd.position.set(0,1.565-1.42,.02);bn.neck.add(hd);hd.scale.setScalar(1.14);hd.position.y+=.022;const HG=GEO['head_'+f];const ZM=HG.userData.m.zmap;
  const zAt=(x,y)=>{const gx=Math.min(55.99,Math.max(0,(x+.07)/.0025)),gy=Math.min(71.99,Math.max(0,(y+.11)/.0025));const i=gy|0,j=gx|0,a=gy-i,b=gx-j;return (ZM[i][j]*(1-b)+ZM[i][j+1]*b)*(1-a)+(ZM[i+1][j]*(1-b)+ZM[i+1][j+1]*b)*a};
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',HG.getAttribute('position'));hg.setAttribute('normal',HG.getAttribute('normal'));hg.setIndex(HG.index);
  {const c=HG.userData.col,n=c.length/3,a=new Float32Array(n*3),p=HG.getAttribute('position').array;for(let i=0;i<n;i++){const ao=.60+.40*Math.pow(c[i*3],.8),bl=c[i*3+1];let r=ao,g=ao*(1-.22*bl),b=ao*(1-.24*bl);
    if(O.beard){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];const k=Math.min(1,Math.max(0,(-.036-y)/.02))*Math.min(1,Math.max(0,(y+.125)/.02))*Math.min(1,Math.max(0,(z+.01)/.03))*.22;r*=1-k;g*=1-k*.9;b*=1-k*.8}
    a[i*3]=r;a[i*3+1]=g;a[i*3+2]=b}hg.setAttribute('color',new THREE.BufferAttribute(a,3))}
  hg.morphAttributes.position=[new THREE.BufferAttribute(HG.userData.jaw,3),new THREE.BufferAttribute(HG.userData.cheek,3)];hg.morphTargetsRelative=true;
  const head=sh(new THREE.Mesh(hg,sm));hd.add(head);
  // mata
  const EY=[];const R=.0205,ex=.0335,ey=.0015;const lidM=sm.clone();lidM.vertexColors=false;lidM.color=new THREE.Color(sk).multiplyScalar(.97);lidM.side=THREE.DoubleSide;lidM.onBeforeCompile=sm.onBeforeCompile;lidM.customProgramCacheKey=()=>'lid';
  const lashM=new THREE.MeshStandardMaterial({color:'#120b08',roughness:.8});
  for(const s of [1,-1]){const e=new THREE.Group();const zc=zAt(ex,ey)-R*.56;e.position.set(s*ex,ey,zc);hd.add(e);
   const bg=new THREE.SphereGeometry(R,40,28);const uv=bg.getAttribute('uv'),ps=bg.getAttribute('position');for(let i=0;i<uv.count;i++){uv.setXY(i,.5+ps.getX(i)/R*.40,.5+ps.getY(i)/R*.40)}
   const ball=new THREE.Mesh(bg,new THREE.MeshPhysicalMaterial({map:EYT,roughness:.18,clearcoat:1,clearcoatRoughness:.03}));e.add(ball);
   // kilau mata
   const gl=new THREE.Mesh(new THREE.SphereGeometry(.0021,10,8),new THREE.MeshBasicMaterial({color:'#fff'}));gl.position.set(.0052,.0066,R*.93);e.add(gl);
   const capG=()=>{const g=new THREE.SphereGeometry(R*1.075,36,14,0,Math.PI,0,Math.PI/2);return g};// setengah atas, sisi depan (+z)
   const up=new THREE.Group(),lo=new THREE.Group();const um=new THREE.Mesh(capG(),lidM);const lm=new THREE.Mesh(capG(),lidM);lm.rotation.x=0;lm.scale.y=-1;up.add(um);lo.add(lm);
   um.receiveShadow=lm.receiveShadow=true;
   const la=new THREE.Mesh(new THREE.TorusGeometry(R*1.085,.00085,8,40,Math.PI),lashM);la.rotation.x=Math.PI/2;up.add(la);
   if(f==='f'){for(let i=0;i<15;i++){const a=.35+i/14*2.45;const L=.0030+.0020*Math.abs(Math.cos(a))+(s*Math.cos(a)>0?.0012:0);const c=new THREE.Mesh(new THREE.ConeGeometry(.00042,L,5),lashM);const d=new V3(Math.cos(a),0,Math.sin(a));const dir=d.clone().multiplyScalar(.9).add(new V3(0,.62,0)).normalize();c.position.copy(d.multiplyScalar(R*1.09)).addScaledVector(dir,L/2);c.quaternion.setFromUnitVectors(new V3(0,1,0),dir);up.add(c)}}
   const ll=new THREE.Mesh(new THREE.TorusGeometry(R*1.08,.00045,6,36,Math.PI),new THREE.MeshStandardMaterial({color:'#6a3f30',roughness:.8}));ll.rotation.x=Math.PI/2;lo.add(ll);
   e.add(up,lo);EY.push({e,ball,up,lo,gl,s})}
  // alis: pita mengikuti permukaan
  const BRN=26,BRM=5;const brM=new THREE.MeshStandardMaterial({color:new THREE.Color(O.hairCol).lerp(new THREE.Color('#2a1a12'),.4),roughness:.95,transparent:true,alphaMap:(()=>{const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,96);g.strokeStyle='#fff';g.lineCap='round';let sd=5;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<520;i++){const x=10+rn()*480;const k=x/512;const hh=30*(k<.12?.75+k*2:1-.75*Math.max(0,(k-.45)/.55));const y=48+(rn()*2-1)*hh;g.globalAlpha=.55+.45*rn();g.lineWidth=2+rn()*2.2;g.beginPath();g.moveTo(x,y+7);g.lineTo(x+16+14*k,y-9+15*k);g.stroke()}return new THREE.CanvasTexture(c)})(),depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const mkGrid=(nu,nv)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nu*nv*3),3));const uv=new Float32Array(nu*nv*2),ix=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){uv[(j*nu+i)*2]=i/(nu-1);uv[(j*nu+i)*2+1]=j/(nv-1);if(i<nu-1&&j<nv-1){const a=j*nu+i;ix.push(a,a+1,a+nu,a+1,a+nu+1,a+nu)}}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);return g};
  const BRW=[1,-1].map(s=>{const m=new THREE.Mesh(mkGrid(BRN,BRM),brM);brM.side=THREE.DoubleSide;m.frustumCulled=false;hd.add(m);return {m,s}});
  // mulut
  const MN=33;const lipM=new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:THREE.DoubleSide,vertexColors:true}),darkM=new THREE.MeshBasicMaterial({color:'#2a0807',side:THREE.DoubleSide}),teM=new THREE.MeshStandardMaterial({color:'#f4eee4',roughness:.35,side:THREE.DoubleSide}),toM=new THREE.MeshStandardMaterial({color:'#b4483f',roughness:.5,side:THREE.DoubleSide});
  const mk=(nv,mat)=>{const m=new THREE.Mesh(mkGrid(MN,nv),mat);m.frustumCulled=false;hd.add(m);return m};const LU=mk(9,lipM),LL=mk(9,lipM),DK=mk(9,darkM),TE=mk(5,teM),TO=mk(5,toM);
  const lipC=new THREE.Color(O.lip),skC=new THREE.Color(sk).multiplyScalar(.95);for(const L of [LU,LL]){const c=new Float32Array(MN*9*3);for(let j=0;j<9;j++)for(let i=0;i<MN;i++){const v=j/8;const out=L===LU?v:1-v;const u=Math.abs(i/(MN-1)*2-1);const k=Math.max(Math.min(1,Math.max(0,(out-.62)/.38)),Math.max(0,(u-.86)/.14)*.7);const q=lipC.clone().multiplyScalar(.80+.25*Math.sin(Math.PI*out*.9)).lerp(skC,k);c[(j*MN+i)*3]=q.r;c[(j*MN+i)*3+1]=q.g;c[(j*MN+i)*3+2]=q.b}L.geometry.setAttribute('color',new THREE.BufferAttribute(c,3))}
  const my=-.0515;
  function face(P){// P: w,o,s,r,brow,tilt,lid,asym,gx,gy
   const w=.0225*P.w*(1-.25*P.r),op=.0165*Math.max(0,P.o),sm_=P.s;const set=(m,fn,nv)=>{const a=m.geometry.getAttribute('position').array;let k=0;for(let j=0;j<nv;j++)for(let i=0;i<MN;i++){const u=i/(MN-1)*2-1;const p=fn(u,j/(nv-1));a[k++]=p[0];a[k++]=p[1];a[k++]=p[2]}m.geometry.getAttribute('position').needsUpdate=true;m.geometry.computeVertexNormals()};
   const arc=u=>Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u),2.2)));const mid=u=>my+sm_*.0098*(u*u-.35)+(P.asym?.0022*u:0);
   const uIn=u=>mid(u)+op*.38*arc(u)-.0004*Math.cos(u*6)*(1-Math.min(1,P.o*3)),lIn=u=>mid(u)-op*.72*arc(u)-(P.o<.05?.0002:0);
   const uTh=u=>(.0066*(1-.18*sm_*(sm_>0))*(1+.10*Math.cos(u*9)*Math.exp(-u*u*14)-.32*Math.exp(-u*u*90)))*Math.pow(arc(u),.8),lTh=u=>.0092*(1-.15*sm_*(sm_>0))*Math.pow(arc(u),.75);
   const zb=(x,y)=>zAt(x,Math.max(y,-.078)+(y<my?Math.min(0,(y-my))*-.35:0))+.0008;
   set(LU,(u,v)=>{const x=u*w;const y=uIn(u)+uTh(u)*v;return[x,y,zb(x,y)+(.0036*Math.sin(Math.PI*Math.min(1,v*.86+.14))-.0012*(v>.95))*arc(u)-.0004]},9);
   set(LL,(u,v)=>{const x=u*w;const y=lIn(u)-lTh(u)*(1-v);return[x,y,zb(x,y)+(.0046*Math.sin(Math.PI*Math.min(1,(1-v)*.86+.14))-.0014*(v<.05))*arc(u)-.0004]},9);
   const vis=op>.0012;DK.visible=TE.visible=vis;TO.visible=op>.006;if(vis){set(DK,(u,v)=>{const x=u*w*.985;const y=lIn(u)+(uIn(u)-lIn(u))*v;return[x,y,zb(x,y)+.0002]},9);
    const th=Math.min(.0050,op*.50);set(TE,(u,v)=>{const x=u*w*.80;const uu=u*.80;const y=uIn(uu)+.0005-th*(1-v)*Math.sqrt(1-u*u*.55);return[x,y,zb(x,y)+.0007]},5);
    if(TO.visible)set(TO,(u,v)=>{const x=u*w*.60;const uu=u*.6;const y=lIn(uu)+op*.34*v*Math.sqrt(1-u*u)+.0004;return[x,y,zb(x,y)+.0006]},5)}
   head.morphTargetInfluences[0]=Math.min(1,P.o*.75);head.morphTargetInfluences[1]=Math.max(0,sm_)*.9;
   for(const b of BRW){const a=b.m.geometry.getAttribute('position').array;let k=0;const br=P.brow+(P.asym&&b.s>0?.9:0);for(let j=0;j<BRM;j++)for(let i=0;i<BRN;i++){const q=i/(BRN-1);const x=.0105+q*.0405;const th=(f==='f'?.0042:.0060)*(1.35-.35*q);const y=.0330+br*.0062+.0062*Math.sin(Math.PI*Math.min(1,q*.80+.05))-.0055*q*q+P.tilt*.0052*(1-2*Math.min(1,q*1.15))*.9+(j/(BRM-1)-.5)*2*th;a[k++]=b.s*x;a[k++]=y;a[k++]=zAt(x,y)+.0013}b.m.geometry.getAttribute('position').needsUpdate=true;b.m.geometry.computeVertexNormals();if(b.s<0){const n=b.m.geometry.getAttribute('normal').array;for(let i=0;i<n.length;i++)n[i]*=-1}}
   for(const e of EY){const L=Math.max(0,P.lid);e.up.rotation.x=.30-.80*L-P.gy*.35;e.up.rotation.z=-e.s*(.05+.10*P.tilt);e.lo.rotation.x=.50*Math.min(1.1,L)-.16*Math.max(0,sm_)-(1-Math.min(1,L))*.30+.02;e.ball.rotation.set(-P.gy*.5,P.gx*.55,0);e.gl.visible=L>.35}}
  const c={g:G,bn,head:hd,o:O,f,ph:PEOPLE.length*1.37,hands:HND,ex:'normal',cur:{...EX.normal,asym:0,gx:0,gy:0},tgt:{...EX.normal},gx:0,gy:0,talk:0,lt:-1};
  // rambut / hijab / topi
  if(O.hair){const n=O.hair==='long'?'hair_long':O.hair==='bun'?'hair_bun':O.hair==='hijab'?'hijab':'hair_short';const s=GEO[n];if(!s.getAttribute('color'))s.setAttribute('color',grayCol(s.userData.ao));const m=sh(new THREE.Mesh(s,O.hair==='hijab'?clothMat(O.hijabCol||'#7fa8a3','polos'):hairMat(O.hairCol)));hd.add(m);c.hairM=m}
  G.scale.setScalar(O.height);
  // ---- gerak
  const REST={};for(const s of ['L','R'])for(const b of ['armU','armF','legU','legF','foot']){const e=BN.find(x=>x[0]===b+s);REST[b+s]=new V3(...e[2]).sub(new V3(...e[1])).normalize()}
  const q=new Q4(),q2=new Q4();
  // arah lengan relatif dada: x = ke luar badan (positif keluar), y, z = depan
  c.arm=(s,u,fo,tw=0)=>{const k=s==='L'?1:-1;const a=new V3(u[0]*k,u[1],u[2]).normalize(),b=new V3(fo[0]*k,fo[1],fo[2]).normalize();q.setFromUnitVectors(REST['armU'+s],a);bn['armU'+s].quaternion.copy(q);q2.setFromUnitVectors(REST['armF'+s],b);const tq=new Q4().setFromAxisAngle(b,tw*k);bn['armF'+s].quaternion.copy(q.clone().invert().multiply(tq).multiply(q2))};
  // jangkau titik (koordinat dunia) dengan telapak tangan; pole = arah siku
  c.reach=(s,p,pole=[.6,-.8,.1],amt=1)=>{const k=s==='L'?1:-1;G.updateMatrixWorld(true);const t=bn.chest.worldToLocal(new V3(...p));const S=rp['armU'+s].clone().sub(rp.chest);const d=t.sub(S);const a=.262,b=.235+.075;const L=Math.min(a+b-.004,Math.max(.08,d.length()));d.normalize();
   const ca=(a*a+L*L-b*b)/(2*a*L),sa=Math.sqrt(Math.max(0,1-ca*ca));const pv=new V3(pole[0]*k,pole[1],pole[2]);pv.addScaledVector(d,-pv.dot(d)).normalize();const e=d.clone().multiplyScalar(ca*a).addScaledVector(pv,sa*a);const f_=d.clone().multiplyScalar(L).sub(e).normalize();const u=e.normalize();
   const m=(v,r)=>{const q0=new V3(...r).normalize();q0.x*=k;return q0.lerp(v,amt).normalize()};const u2=m(u,[.16,-1,.02]),f2=m(f_,[.10,-1,.16]);c.arm(s,[u2.x*k,u2.y,u2.z],[f2.x*k,f2.y,f2.z])};
  c.leg=(s,sw,kn=0,out=0)=>{const k=s==='L'?1:-1;bn['legU'+s].rotation.set(-sw,0,out*k);bn['legF'+s].rotation.set(kn,0,0);bn['foot'+s].rotation.set(sw-kn>0?(sw-kn)*.6:0,0,0)};
  c.rest=()=>{c.arm('L',[.16,-1,.02],[.10,-1,.16]);c.arm('R',[.16,-1,.02],[.10,-1,.16]);c.leg('L',0);c.leg('R',0);bn.hips.position.copy(rp.hips);for(const n of ['hips','spine','chest','neck'])bn[n].rotation.set(0,0,0);return c};
  c.look=(y=0,x=0,z=0)=>{bn.neck.rotation.set(x*.45,y*.45,z*.5);hd.rotation.set(x*.55,y*.55,z*.5)};
  c.lean=(x=0,y=0,z=0)=>{bn.spine.rotation.set(x*.5,y*.5,z*.5);bn.chest.rotation.set(x*.5,y*.5,z*.5)};
  c.walk=(t,k=1,sp=5.2)=>{const p=t*sp,s=Math.sin(p);for(const [n,g] of [['L',1],['R',-1]]){const a=s*g;c.leg(n,.46*k*a,k*(.12+.62*Math.max(0,Math.cos(p)*g)));c.arm(n,[.15,-1,-.42*k*a],[.06,-1,.30-.42*k*a])}bn.hips.position.y=rp.hips.y-.018*k+.022*k*Math.abs(Math.cos(p));bn.hips.rotation.y=.07*k*s;bn.chest.rotation.y=-.11*k*s};
  c.expr=(e)=>{c.ex=e;c.tgt={...EX.normal,asym:0,...(EX[e]||{})};return c};c.gaze=(x,y=0)=>{c.gx=x;c.gy=y};
  c.update=(t,snap=false)=>{const d=snap||c.lt<0||t<c.lt||t-c.lt>.5?1:1-Math.exp(-(t-c.lt)*16);c.lt=t;for(const k in c.tgt)c.cur[k]+=((+c.tgt[k])-c.cur[k])*d;c.cur.gx+=(c.gx-c.cur.gx)*d;c.cur.gy+=(c.gy-c.cur.gy)*d;
   const P={...c.cur};const bt=(t+c.ph)%3.7;if(bt<.15&&P.lid>.3)P.lid*=Math.abs(bt/.075-1);if(c.talk>0){const m=.5+.5*Math.sin(t*19+c.ph)*Math.sin(t*7.3);P.o=Math.max(P.o*.4,.12+.55*m*c.talk);P.w*=1-.12*Math.sin(t*11)}P.asym=P.asym>.5;face(P);
   bn.chest.scale.setScalar(1+.006*Math.sin(t*1.9+c.ph));};
  c.rest();c.expr(O.ex||'normal');c.update(0,true);PEOPLE.push(c);return c}
 return {person,PEOPLE,EX,clothMat,skinMat}}
