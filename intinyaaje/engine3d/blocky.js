// Karakter "blok" orisinal (kepala kubus + wajah 2D ekspresif) + lingkungan cerah ramai.
// Gaya terinspirasi animasi game blok di Shorts populer; bentuk generik, tanpa aset/merek pihak lain.
export function makeBlocky(K){
 const {THREE,S,add,lerp,cl,rnd}=K;
 const M=(c,r=.55,ex={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:0,...ex});
 const box=(w,h,d,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.castShadow=true;m.receiveShadow=true;return m};
 // ---------- wajah 2D (canvas) per ekspresi
 const FACE={};
 function drawFace(skin,expr,blink=false){const key=skin+expr+(blink?'_b':'');if(FACE[key])return FACE[key];const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');
  g.fillStyle=skin;g.fillRect(0,0,256,256);g.lineCap='round';g.lineJoin='round';
  const eye=(x,y,rx,ry,look=0)=>{if(blink){g.strokeStyle='#111';g.lineWidth=8;g.beginPath();g.moveTo(x-rx,y+2);g.quadraticCurveTo(x,y+ry*0.55,x+rx,y+2);g.stroke();g.strokeStyle='#2a1a10';return}g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(x+look,y+2,rx*0.55,ry*0.62,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+look-rx*0.18,y-ry*0.2,rx*0.16,0,7);g.fill()};
  const brow=(x1,y1,x2,y2,w=9)=>{g.strokeStyle='#2a1a10';g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
  const blush=()=>{g.fillStyle='rgba(255,110,110,.35)';g.beginPath();g.ellipse(62,165,20,11,0,0,7);g.ellipse(194,165,20,11,0,0,7);g.fill()};
  g.strokeStyle='#2a1a10';g.lineWidth=8;
  if(expr==='normal'){eye(90,120,20,24);eye(166,120,20,24);brow(70,86,108,82);brow(148,82,186,86);g.beginPath();g.moveTo(104,178);g.quadraticCurveTo(128,192,152,178);g.stroke()}
  else if(expr==='senang'){eye(90,118,20,24);eye(166,118,20,24);brow(70,80,108,76);brow(148,76,186,80);blush();g.fillStyle='#5a1a1a';g.beginPath();g.moveTo(92,168);g.quadraticCurveTo(128,222,164,168);g.closePath();g.fill();g.fillStyle='#ff8a8a';g.beginPath();g.ellipse(128,196,16,8,0,0,7);g.fill()}
  else if(expr==='kaget'){eye(88,116,25,30);eye(168,116,25,30);brow(64,70,108,62);brow(148,62,192,70);g.fillStyle='#5a1a1a';g.beginPath();g.ellipse(128,190,20,26,0,0,7);g.fill()}
  else if(expr==='takut'){eye(88,122,22,26,0);eye(168,122,22,26,0);brow(66,88,108,74);brow(148,74,190,88);g.beginPath();g.moveTo(96,190);for(let i=0;i<=6;i++)g.lineTo(96+i*10.7,190+(i%2?-8:6));g.stroke();g.fillStyle='rgba(120,200,255,.9)';g.beginPath();g.moveTo(206,60);g.quadraticCurveTo(222,92,206,100);g.quadraticCurveTo(190,92,206,60);g.fill()}
  else if(expr==='marah'){eye(90,124,20,20);eye(166,124,20,20);brow(66,84,112,104,12);brow(144,104,190,84,12);g.beginPath();g.moveTo(100,192);g.quadraticCurveTo(128,172,156,192);g.stroke()}
  else if(expr==='tidur'){g.beginPath();g.moveTo(70,124);g.quadraticCurveTo(90,136,110,124);g.moveTo(146,124);g.quadraticCurveTo(166,136,186,124);g.stroke();g.beginPath();g.ellipse(128,186,10,8,0,0,7);g.stroke()}
  else if(expr==='bingung'){eye(90,120,20,24,6);eye(166,118,22,26,6);brow(70,90,108,84);brow(148,72,186,64);g.beginPath();g.moveTo(104,184);g.quadraticCurveTo(122,174,136,186);g.quadraticCurveTo(146,192,156,182);g.stroke()}
  else if(expr==='sakit'){eye(90,124,18,14);eye(166,124,18,14);brow(70,96,108,92);brow(148,92,186,96);g.fillStyle='#ff9a9a';g.beginPath();g.ellipse(128,150,16,12,0,0,7);g.fill();g.beginPath();g.moveTo(104,190);g.quadraticCurveTo(128,178,152,190);g.stroke();g.fillStyle='rgba(150,220,255,.9)';g.beginPath();g.ellipse(122,170,5,9,0,0,7);g.fill()}
  else if(expr==='bersin'){g.beginPath();g.moveTo(70,112);g.lineTo(108,124);g.lineTo(70,134);g.moveTo(186,112);g.lineTo(148,124);g.lineTo(186,134);g.stroke();g.fillStyle='#5a1a1a';g.beginPath();g.ellipse(128,190,26,20,0,0,7);g.fill()}
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;FACE[key]=tex;return tex}
 // ---------- orang blok
 function person({skin='#f2c79a',shirt='#2ecc71',pants='#2c3e7a',shoes='#eee',hair='#c0392b',hairStyle='short',hat=null,num=null}={}){
  const g=new THREE.Group();const sk=M(skin);
  const torso=box(0.56,0.62,0.3,M(shirt));torso.position.y=1.0;g.add(torso);
  if(num!=null){const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle=shirt;c.fillRect(0,0,128,128);c.fillStyle='#fff';c.font='900 64px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(String(num),64,68);const t=new THREE.CanvasTexture(cv);const p=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshStandardMaterial({map:t,transparent:true}));p.position.set(0,1.02,0.152);g.add(p)}
  const headG=new THREE.Group();headG.position.y=1.31;g.add(headG);
  const faceMat=new THREE.MeshStandardMaterial({map:drawFace(skin,'normal'),roughness:.6});
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),[sk,sk,sk,sk,faceMat,sk]);head.position.y=0.27;head.castShadow=true;headG.add(head);
  if(hairStyle==='short'){const h=box(0.54,0.16,0.54,M(hair,.8));h.position.set(0,0.55,-0.01);headG.add(h);const b=box(0.54,0.3,0.1,M(hair,.8));b.position.set(0,0.4,-0.23);headG.add(b)}
  else if(hairStyle==='spiky'){for(let i=0;i<5;i++){const s=box(0.14,0.2,0.14,M(hair,.8));s.position.set(-0.2+i*0.1,0.6+(i%2)*0.05,-0.02);s.rotation.z=(i-2)*0.15;headG.add(s)}const h=box(0.54,0.12,0.54,M(hair,.8));h.position.y=0.53;headG.add(h)}
  else if(hairStyle==='long'){const h=box(0.56,0.16,0.56,M(hair,.8));h.position.set(0,0.55,0);headG.add(h);for(const x of [-0.27,0.27]){const s=box(0.08,0.5,0.5,M(hair,.8));s.position.set(x,0.3,-0.02);headG.add(s)}const b=box(0.56,0.6,0.1,M(hair,.8));b.position.set(0,0.25,-0.25);headG.add(b)}
  if(hat==='cap'){const c=box(0.56,0.14,0.56,M('#1e3799',.6));c.position.y=0.58;const v=box(0.5,0.04,0.25,M('#1e3799',.6));v.position.set(0,0.52,0.36);headG.add(c,v)}
  if(hat==='helmet'){const c=new THREE.Mesh(new THREE.SphereGeometry(0.36,24,16,0,Math.PI*2,0,Math.PI/2),M('#e74c3c',.35));c.position.y=0.46;c.scale.set(1,0.8,1);headG.add(c)}
  const limb=(w,h,d,mat,x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);const m=box(w,h,d,mat);m.position.y=-h/2;p.add(m);g.add(p);return p};
  const aL=limb(0.2,0.56,0.22,M(shirt),0.39,1.28),aR=limb(0.2,0.56,0.22,M(shirt),-0.39,1.28);
  for(const a of [aL,aR]){const hnd=box(0.19,0.14,0.2,sk);hnd.position.y=-0.6;a.add(hnd)}
  const lL=limb(0.26,0.6,0.28,M(pants),0.14,0.7),lR=limb(0.26,0.6,0.28,M(pants),-0.14,0.7);
  for(const l of [lL,lR]){const s=box(0.27,0.1,0.32,M(shoes));s.position.set(0,-0.63,0.02);l.add(s)}
  g.userData={headG,head,faceMat,skin,aL,aR,lL,lR,torso,expr:'normal',exprT:-9,ph:PEOPLE.length*1.37};PEOPLE.push(g);return g}
 function expr(p,e){const u=p.userData;if(u.expr===e)return;u.expr=e;u.exprT=window.__T||0;u.blink=false;u.faceMat.map=drawFace(u.skin,e);u.faceMat.needsUpdate=true}
 // ---------- "hidup": napas, kedip, mantul saat ganti ekspresi, lompat kecil saat kaget, kepala goyang. Dipanggil page tiap frame (D.life).
 const PEOPLE=[];const BLINKABLE={normal:1,senang:1,bingung:1,marah:1,takut:1,sakit:1};
 function life(t){for(const g of PEOPLE){if(!g.visible)continue;const u=g.userData;
   const bl=!!BLINKABLE[u.expr]&&((t+u.ph)%3.6)<0.13;if(bl!==!!u.blink){u.blink=bl;u.faceMat.map=drawFace(u.skin,u.expr,bl);u.faceMat.needsUpdate=true}
   const dt=t-u.exprT;const k=dt>=0&&dt<0.5?Math.exp(-dt*8)*Math.sin(dt*28):0;
   if(!u.bs||!g.scale.equals(u.lastS))u.bs=g.scale.clone();const br=0.012*Math.sin(t*2.4+u.ph);
   g.scale.set(u.bs.x*(1-0.05*k),u.bs.y*(1+br+0.09*k),u.bs.z*(1-0.05*k));u.lastS=g.scale.clone();
   const hop=u.expr==='kaget'&&dt>=0&&dt<0.32?0.14*Math.sin(Math.PI*dt/0.32):0;
   if(u.lastY===undefined||g.position.y!==u.lastY)u.baseY=g.position.y;g.position.y=u.baseY+hop;u.lastY=g.position.y;
   const hz=0.05*Math.sin(t*1.3+u.ph)+(u.expr==='bingung'?0.12:0);
   if(u.lastHZ===undefined||u.headG.rotation.z!==u.lastHZ)u.baseHZ=u.headG.rotation.z;u.headG.rotation.z=u.baseHZ+hz;u.lastHZ=u.headG.rotation.z}}
 window.__lifeAll=life;
 function pose(p,{aL=0,aR=0,aLz=0,aRz=0,lL=0,lR=0,head=0,headZ=0,lean=0}={}){const u=p.userData;u.aL.rotation.set(aL,0,aLz);u.aR.rotation.set(aR,0,-aRz);u.lL.rotation.x=lL;u.lR.rotation.x=lR;u.headG.rotation.set(0,head,headZ);p.rotation.x=lean}
 function walk(p,t,k=1,sp=7){const s=Math.sin(t*sp)*0.6*k;pose(p,{aL:-s,aR:s,lL:s,lR:-s});p.position.y=Math.abs(Math.sin(t*sp))*0.04*k}
 function idle(p,t,ph=0){const s=Math.sin(t*2+ph);pose(p,{aL:0.05*s,aR:-0.05*s,head:0.15*Math.sin(t*0.9+ph)});p.position.y=0.01*s}
 // ---------- lingkungan
 function sky(top='#4aa3ff',bot='#cfeaff'){const cv=document.createElement('canvas');cv.width=2;cv.height=256;const g=cv.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,2,256);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Mesh(new THREE.SphereGeometry(80,32,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false}));add(s);return s}
 function clouds(n=10){const g=add(new THREE.Group());const m=M('#ffffff',.9,{emissive:'#ffffff',emissiveIntensity:.35});for(let i=0;i<n;i++){const c=new THREE.Group();for(let j=0;j<4;j++){const b=new THREE.Mesh(new THREE.BoxGeometry(2+rnd(i*9+j)*2,0.9+rnd(i*7+j)*0.6,1.4),m);b.position.set(j*1.3-2,rnd(i*3+j)*0.5,0);c.add(b)}c.position.set((rnd(i)-.5)*70,14+rnd(i*5)*8,-30-rnd(i*11)*20);g.add(c)}return g}
 function bunting(x0,x1,y,z,n=16){const g=add(new THREE.Group());const cols=['#e74c3c','#f1c40f','#3498db','#2ecc71','#9b59b6','#e67e22'];
  const rope=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,Math.abs(x1-x0),6),M('#333'));rope.rotation.z=Math.PI/2;rope.position.set((x0+x1)/2,y,z);g.add(rope);
  for(let i=0;i<n;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.34,3),M(cols[i%cols.length],.6));f.rotation.z=Math.PI;f.position.set(lerp(x0,x1,(i+.5)/n),y-0.2-0.05*Math.sin(i/n*Math.PI),z);g.add(f)}return g}
 function palm(x,z,h=3.2){const g=add(new THREE.Group());for(let i=0;i<6;i++){const s=box(0.28,h/6,0.28,M('#8b5a2b',.9));s.position.set(Math.sin(i*0.4)*0.08*i,h/12+i*h/6,0);g.add(s)}for(let i=0;i<6;i++){const l=box(1.4,0.06,0.36,M('#2ecc71',.7));l.position.set(Math.cos(i*1.05)*0.6,h+0.05,Math.sin(i*1.05)*0.6);l.rotation.set(0,-i*1.05,-0.35);g.add(l)}g.position.set(x,0,z);return g}
 function crowd(n,cx,cz,spread=4,depth=2){const ps=[];const sh=['#e74c3c','#3498db','#f1c40f','#9b59b6','#1abc9c','#e67e22','#ecf0f1','#34495e'];const hr=['#2c1b10','#c0392b','#f39c12','#2c3e50','#7f8c8d'];
  for(let i=0;i<n;i++){const p=add(person({shirt:sh[i%sh.length],pants:['#2c3e7a','#34495e','#7f8c8d'][i%3],hair:hr[i%hr.length],hairStyle:['short','spiky','long'][i%3],skin:['#f2c79a','#d9a066','#b9824a'][i%3],hat:i%5==0?'cap':null}));
   p.position.set(cx+(rnd(i)-.5)*spread,0,cz+(rnd(i*3)-.5)*depth);p.rotation.y=(rnd(i*7)-.5)*0.8;p.userData.ph=rnd(i*13)*6;ps.push(p)}return ps}
 return {M,box,person,expr,pose,walk,idle,sky,clouds,bunting,palm,crowd,drawFace};
}
