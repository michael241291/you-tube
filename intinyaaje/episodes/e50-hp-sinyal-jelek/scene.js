// e50 HP boros di tempat sinyal jelek — HP "ngobrol" dengan BTS, dekat = pelan, jauh = teriak (daya pancar besar), panas, cari menara, lift/basement, mode pesawat
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,rnd,loadImg}=K;
 for(const n of ['p7862413','p7832257'])loadImg(n,`/${K.EP}/img/${n}.jpg`);
 S.background=new THREE.Color('#cfe0ee');S.fog=new THREE.Fog('#cfe0ee',12,45);
 Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:0.5,far:20});sun.position.set(2,6,4);
 const ground=add(new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:'#b9cfa4',roughness:1})));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
 // HP
 const sc=document.createElement('canvas');sc.width=256;sc.height=512;const g=sc.getContext('2d');const stex=new THREE.CanvasTexture(sc);stex.colorSpace=THREE.SRGBColorSpace;
 let scr={bars:4,bat:80,plane:false,dim:false,search:false,t:0};
 function drawScreen(){const {bars,bat,plane,dim,search,t}=scr;g.fillStyle=dim?'#05070c':'#16213a';g.fillRect(0,0,256,512);
  // bar sinyal
  for(let i=0;i<4;i++){const on=plane?false:(search?((Math.floor(t*4)+i)%4===0):i<bars);g.fillStyle=on?'#ffffff':'rgba(255,255,255,.22)';g.fillRect(24+i*16,60-(i+1)*10,11,(i+1)*10)}
  if(plane){g.fillStyle='#ffd23f';g.font='bold 30px sans-serif';g.fillText('✈',95,60)}
  // baterai
  g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(160,30,64,30);g.fillStyle='#fff';g.fillRect(224,38,6,14);g.fillStyle=bat<25?'#ff4d4d':bat<50?'#ffd23f':'#3ddc84';g.fillRect(164,34,56*bat/100,22);
  g.fillStyle='#fff';g.font='bold 74px sans-serif';g.textAlign='center';g.fillText(Math.round(bat)+'%',128,300);g.textAlign='left';
  if(plane){g.fillStyle='#ffd23f';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('MODE PESAWAT',128,380);g.textAlign='left'}
  stex.needsUpdate=true}
 const phone=add(new THREE.Group());const bodyM=new THREE.MeshStandardMaterial({color:'#2a2f3a',metalness:.5,roughness:.35,emissive:'#ff5a1f',emissiveIntensity:0});
 const pb=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.72,0.04),bodyM);phone.add(pb);
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(0.33,0.66),new THREE.MeshBasicMaterial({map:stex}));screen.position.z=0.021;phone.add(screen);
 const heat=new THREE.Mesh(new THREE.SphereGeometry(0.5,24,16),new THREE.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:0,depthWrite:false}));phone.add(heat);
 // menara BTS
 function tower(h=3.2){const gr=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:'#c94a3c',metalness:.4,roughness:.5});const m2=new THREE.MeshStandardMaterial({color:'#f2f2f2',metalness:.4,roughness:.5});
  const legs=[[1,1],[1,-1],[-1,1],[-1,-1]];for(const [a,b] of legs){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.035,h,6),m);l.position.set(a*0.16,h/2,b*0.16);l.rotation.z=-a*0.04;l.rotation.x=b*0.04;gr.add(l)}
  for(let k=0;k<8;k++){const y=0.3+k*(h-0.4)/8;const w=0.32-0.06*k/8;const ring=new THREE.Mesh(new THREE.TorusGeometry(w*0.72,0.012,4,4),k%2?m:m2);ring.rotation.x=Math.PI/2;ring.rotation.z=Math.PI/4;ring.position.y=y;gr.add(ring)}
  for(let k=0;k<3;k++){const a=k/3*6.28;const p=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.45,0.04),m2);p.position.set(0.24*Math.cos(a),h-0.15,0.24*Math.sin(a));p.rotation.y=-a+Math.PI/2;gr.add(p)}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),new THREE.MeshBasicMaterial({color:'#ff2a2a'}));lamp.position.y=h+0.08;gr.add(lamp);gr.traverse(o=>o.castShadow=true);return gr}
 const tw=add(tower()),tw2=add(tower(2.8)),tw3=add(tower(3));
 // gelombang sinyal: cincin dari HP ke menara
 const NR=7,rings=[];for(let i=0;i<NR;i++){const r=add(new THREE.Mesh(new THREE.TorusGeometry(1,0.02,8,48),new THREE.MeshBasicMaterial({color:'#2f7fd1',transparent:true,opacity:0,depthWrite:false})));rings.push(r)}
 const tmp=new THREE.Vector3(),from=new THREE.Vector3(),to=new THREE.Vector3();
 // send: k kekuatan (0..1) -> ukuran & warna; back: balasan dari menara
 function waves(t,target,k,{speed=0.6,n=NR,col}={}){from.copy(phone.position);to.set(target.x,target.y+3.0,target.z);for(let i=0;i<NR;i++){const r=rings[i];if(i>=n||k<=0){r.visible=false;continue}r.visible=true;const u=(t*speed+i/n)%1;tmp.lerpVectors(from,to,u);r.position.copy(tmp);r.lookAt(to);const s=lerp(0.12,0.12+0.9*k,u)*(0.5+k);r.scale.setScalar(s);r.material.color.set(col||(k>0.6?'#ff4d4d':'#2f7fd1'));r.material.opacity=(1-u)*(0.35+0.6*k)}}
 const hide=()=>rings.forEach(r=>r.visible=false);
 // lift beton
 const lift=add(new THREE.Group());const cm=new THREE.MeshStandardMaterial({color:'#8d939c',roughness:.9,transparent:true,opacity:.92});
 for(const [x,z,ry] of [[0,-0.9,0],[-0.9,0,Math.PI/2],[0.9,0,Math.PI/2]]){const wl=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.2,0.08),cm);wl.position.set(x,1.1,z);wl.rotation.y=ry;lift.add(wl)}
 const roof=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.08,1.9),cm);roof.position.y=2.2;lift.add(roof);
 const bounce=new THREE.InstancedMesh(new THREE.SphereGeometry(0.03,8,6),new THREE.MeshBasicMaterial({color:'#ff4d4d'}),50);lift.add(bounce);const o=new THREE.Object3D();
 function bounceAnim(t){for(let i=0;i<50;i++){const u=(t*0.8+rnd(i))%1;const a=rnd(i+3)*6.28,e=(rnd(i+5)-.3)*1.2;const r=0.25+u*0.6;o.position.set(r*Math.cos(a)*Math.cos(e),0.9+r*Math.sin(e),r*Math.sin(a)*Math.cos(e)*0.8);o.scale.setScalar(1-u);o.updateMatrix();bounce.setMatrixAt(i,o.matrix)}bounce.instanceMatrix.needsUpdate=true}
 const tKata=T('kata orang'),tAda=T('ada juga'),tSiapa=T('siapa yang bener'),tNgobrol=T('hp terus ngobrol'),tDekat=T('kalau menaranya dekat'),tLemah=T('kalau sinyalnya lemah'),tDaya=T('pemancarnya pakai'),tPutus=T('belum lagi'),tLift=T('makanya di basement'),tPesawat=T('kalau memang'),tJadi=WT(I('jadi hp boros'));
 const P=(x,y,z)=>phone.position.set(x,y,z);
 const base=(t)=>{scr={bars:4,bat:80,plane:false,dim:false,search:false,t};bodyM.emissiveIntensity=0;heat.material.opacity=0;phone.rotation.set(0,-0.35,0);hide()};
 const scenes=[
  {t0:0,photo:'p7862413',ov:t=>pill('SINYAL CUMA 1 BAR',W/2,520,34,C.DARK,'#fff',fin(t,.3))},
  {t0:tKata,d3:(t,lt)=>{base(t);scr.bars=1;scr.bat=lerp(40,18,ez(lt/2));drawScreen();show(phone,ground);P(0,1,0);phone.rotation.y=-0.3+lt*0.1;look([0.3,1.1,1.2],[0,1.08,0],2.7)},ov:t=>pill('KATA ORANG: BATERAINYA RUSAK',W/2,520,30,C.DARK,'#fff',fin(t,tKata))},
  {t0:tAda,photo:'p7832257',ov:t=>pill('KATA LAINNYA: KENA VIRUS',W/2,520,30,C.DARK,'#fff',fin(t,tAda))},
  {t0:tSiapa,d3:(t,lt)=>{base(t);scr.bars=1;scr.bat=18;drawScreen();show(phone,ground,tw);P(0.7,0.95,1.3);tw.position.set(-2.5,0,-6);look([1.6,1.3,3.2],[-1.0,1.7,-3],1.85)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#1f6fc0',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tNgobrol,d3:(t,lt)=>{base(t);scr.dim=t>T('layarnya mati')-.2;drawScreen();show(phone,ground,tw,...rings);P(0.7,0.95,1.3);tw.position.set(-1.4,0,-3.2);waves(t,tw.position,0.3);look([1.6,1.3,3.2],[-1.0,1.7,-3],1.85)},ov:t=>{pill('HP SELALU NGOBROL DENGAN BTS',W/2,520,28,C.BLU,'#06121f',fin(t,tNgobrol+.2));if(t>T('layarnya mati')-.3)pill('WALAU LAYAR MATI',W/2,610,32,C.DARK,'#fff',fin(t,T('layarnya mati')-.3))}},
  {t0:tDekat,d3:(t,lt)=>{base(t);scr.bars=4;scr.bat=80;drawScreen();show(phone,ground,tw,...rings);P(0.7,0.95,1.3);tw.position.set(-1.4,0,-3.2);waves(t,tw.position,0.15,{speed:0.5,n:4,col:'#3ddc84'});look([1.6,1.3,3.2],[-1.0,1.7,-3],1.85)},ov:t=>{pill('MENARA DEKAT',W/2,520,34,C.GRN,'#06210f',fin(t,tDekat+.2));if(t>T('sinyal pelan')-.3)pill('KIRIM SINYAL PELAN',W/2,610,32,C.DARK,'#fff',fin(t,T('sinyal pelan')-.3))}},
  {t0:tLemah,d3:(t,lt)=>{base(t);scr.bars=1;scr.bat=lerp(80,62,ez(lt/4));drawScreen();show(phone,ground,tw,...rings);P(0.7,0.95,1.3);tw.position.set(-4,0,-12);waves(t,tw.position,1,{speed:0.9});look([1.6,1.3,3.2],[-1.0,1.7,-3],1.85)},ov:t=>{pill('SINYAL LEMAH',W/2,520,34,C.RED,'#fff',fin(t,tLemah+.2));if(t>T('lebih keras')-.4)pill('HP HARUS "TERIAK"',W/2,610,32,C.DARK,'#fff',fin(t,T('lebih keras')-.4))}},
  {t0:tDaya,d3:(t,lt)=>{base(t);scr.bars=1;scr.bat=lerp(62,21,ez(lt/5));drawScreen();const hk=ez((t-T('lebih panas')+.3)/1.2);bodyM.emissiveIntensity=hk*0.6;heat.material.opacity=hk*(0.18+0.05*Math.sin(t*6));show(phone,ground,tw,...rings);P(0,1,0);tw.position.set(-4,0,-12);waves(t,tw.position,1,{speed:0.9,n:4});phone.rotation.y=-0.2;look([0.35,1.1,1.25],[0,1.08,0],2.7)},ov:t=>{pill('DAYA PANCAR LEBIH BESAR',W/2,520,30,C.RED,'#fff',fin(t,tDaya+.2));if(t>T('lebih panas')-.3)pill('HP LEBIH PANAS',W/2,610,32,C.YEL,'#111',fin(t,T('lebih panas')-.3));if(t>T('cepat terkuras')-.3)pill('BATERAI CEPAT TERKURAS',W/2,700,30,C.DARK,'#fff',fin(t,T('cepat terkuras')-.3))}},
  {t0:tPutus,d3:(t,lt)=>{base(t);scr.search=true;scr.bat=lerp(21,15,ez(lt/4));drawScreen();show(phone,ground,tw,tw2,tw3,...rings);P(0.7,0.95,1.3);tw.position.set(-3,0,-8);tw2.position.set(3,0,-7);tw3.position.set(0,0,-11);const tg=[tw,tw2,tw3][Math.floor(lt/1.2)%3];waves(t,tg.position,0.8,{speed:1.1,n:4,col:'#ffd23f'});look([0.8,1.6,3.2],[0,1.7,-3],1.9)},ov:t=>{pill('SINYAL PUTUS-SAMBUNG',W/2,520,30,C.DARK,'#fff',fin(t,tPutus+.2));if(t>T('mencari menara')-.3)pill('SIBUK CARI MENARA LAIN',W/2,610,30,C.YEL,'#111',fin(t,T('mencari menara')-.3))}},
  {t0:tLift,d3:(t,lt)=>{base(t);scr.bars=0;scr.bat=lerp(15,6,ez(lt/4));drawScreen();show(phone,lift,ground);P(0,0.9,0);phone.rotation.y=0.2;lift.position.set(0,0,0);bounceAnim(t);bodyM.emissiveIntensity=0.4;look([0.9,1.5,2.6],[0,1.0,0],1.75)},ov:t=>{pill('BASEMENT, LIFT, PELOSOK',W/2,520,30,C.DARK,'#fff',fin(t,tLift+.2));if(t>T('turun drastis')-.3)pill('BATERAI TURUN DRASTIS',W/2,610,30,C.RED,'#fff',fin(t,T('turun drastis')-.3))}},
  {t0:tPesawat,d3:(t,lt)=>{base(t);const on=t>T('mode pesawat')-.2;scr.plane=on;scr.bars=on?0:1;scr.bat=40;drawScreen();show(phone,ground,tw,...rings);P(0,1,0);tw.position.set(-4,0,-12);if(!on)waves(t,tw.position,1,{speed:0.9,n:4});else hide();phone.rotation.y=-0.2;look([0.35,1.1,1.25],[0,1.08,0],2.7)},ov:t=>{pill('NGGAK BUTUH INTERNET?',W/2,520,30,C.DARK,'#fff',fin(t,tPesawat+.2));if(t>T('mode pesawat')-.3)pill('NYALAKAN MODE PESAWAT',W/2,610,30,C.GRN,'#06210f',fin(t,T('mode pesawat')-.3))}},
  {t0:tJadi,d3:(t,lt)=>{base(t);scr.bars=1;scr.bat=lerp(30,12,ez(lt/5));drawScreen();show(phone,ground,tw,...rings);P(0.7,0.95,1.3);tw.position.set(-4,0,-12);waves(t,tw.position,1,{speed:0.9});look([1.6,1.3,3.2],[-1.0,1.7,-3],1.95)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['SINYAL JELEK = HP "TERIAK"','PEMANCAR KERJA LEBIH KERAS','BUKAN BATERAI RUSAK / VIRUS'],clips:[]};
}
