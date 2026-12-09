// e70 v3 — gaya karakter blok ekspresif (kamera dekat, potongan cepat, teks besar tengah)
import {makeBlocky} from '/engine3d/blocky.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const Bk=makeBlocky(K);const M=Bk.M;K.R.toneMapping=THREE.NeutralToneMapping||THREE.NoToneMapping;K.R.toneMappingExposure=1.0;
 sun.position.set(3,8,5);sun.intensity=1.6;Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:0.5,far:30});
 const hemi=new THREE.HemisphereLight('#dfe9ff','#4a4030',0.9);S.add(hemi);
 const skyRain=Bk.sky('#5f7590','#b9c7d6'),skySun=Bk.sky('#3d9bff','#d6efff');const cloudsG=Bk.clouds(10);
 // ===== jalan kampung (hujan)
 const street=add(new THREE.Group());{const g=new THREE.Mesh(new THREE.PlaneGeometry(60,60),M('#6c7480',.35));g.rotation.x=-Math.PI/2;g.receiveShadow=true;street.add(g);
  const side=new THREE.Mesh(new THREE.PlaneGeometry(60,4),M('#9aa0a6',.8));side.rotation.x=-Math.PI/2;side.position.set(0,0.005,-3.2);street.add(side);
  const cols=['#f6b93b','#78e08f','#82ccdd','#f8a5c2','#e55039','#fad390'];for(let i=0;i<7;i++){const x=-12+i*4;const b=Bk.box(3.4,2.6+rnd(i)*1.2,2.4,M(cols[i%6],.8));b.position.set(x,1.4,-6);street.add(b);
   const roof=Bk.box(3.8,0.3,2.8,M('#b33939',.7));roof.position.set(x,2.8+rnd(i)*1.2,-6);street.add(roof);const d=Bk.box(0.8,1.4,0.05,M('#6d4c41'));d.position.set(x-0.6,0.7,-4.78);street.add(d);const w=Bk.box(0.9,0.7,0.05,M('#bde0fe',.2));w.position.set(x+0.8,1.4,-4.78);street.add(w)}
  // warung + terpal
  const tarp=Bk.box(3.2,0.08,1.6,M('#3867d6',.6));tarp.position.set(3.5,2.1,-3.6);tarp.rotation.x=0.15;street.add(tarp);for(const x of [2.0,5.0]){const p=Bk.box(0.1,2.1,0.1,M('#555'));p.position.set(x,1.05,-2.9);street.add(p)}
  street.add(Bk.palm(-6,-3.6,3.6));street.add(Bk.palm(8,-3.8,3.2))}
 // genangan
 const pud=[[-1,1.5],[2.5,0.4],[-3,-0.8]].map(([x,z])=>{const m=new THREE.Mesh(new THREE.CircleGeometry(0.9,32),new THREE.MeshPhysicalMaterial({color:'#9fb3c8',roughness:.05,transparent:true,opacity:.7}));m.rotation.x=-Math.PI/2;m.position.set(x,0.01,z);m.scale.set(1.4,0.8,1);add(m);return m});
 // hujan
 const NR=700,rain=new THREE.InstancedMesh(new THREE.BoxGeometry(0.012,0.32,0.012),new THREE.MeshBasicMaterial({color:'#e3ecff',transparent:true,opacity:.55}),NR);add(rain);const o=new THREE.Object3D();
 const rainRun=(t,cx=0,cz=0)=>{for(let i=0;i<NR;i++){const u=(t*1.7+rnd(i))%1;o.position.set(cx+(rnd(i*3)-.5)*10,6*(1-u),cz+(rnd(i*7)-.5)*9);o.rotation.set(0,0,0.12);o.updateMatrix();rain.setMatrixAt(i,o.matrix)}rain.instanceMatrix.needsUpdate=true};
 // ===== tokoh
 const budi=add(Bk.person({shirt:'#27ae60',pants:'#1e3799',hair:'#e74c3c',hairStyle:'spiky',skin:'#f2c79a'}));
 const ibu=add(Bk.person({shirt:'#8e44ad',pants:'#5d4037',hair:'#2c1b10',hairStyle:'long',skin:'#d9a066',shoes:'#c0392b'}));
 const teman=add(Bk.person({shirt:'#f39c12',pants:'#34495e',hair:'#2c3e50',hairStyle:'short',skin:'#b9824a',hat:'cap'}));
 // handuk & tisu & mug
 const towel=Bk.box(0.62,0.08,0.4,M('#ff7675',.9));const mug=new THREE.Group();{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.16,16),M('#ffffff',.4));const h=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.015,6,12),M('#ffffff'));h.position.x=0.09;mug.add(c,h)}add(mug);add(towel);
 // percikan bersin
 const NS=90,snz=new THREE.InstancedMesh(new THREE.SphereGeometry(0.025,6,5),new THREE.MeshBasicMaterial({color:'#a3e4a1'}),NS);add(snz);
 const sneeze=(t,t0,from)=>{const u=t-t0;for(let i=0;i<NS;i++){if(u<0||u>0.9){o.scale.setScalar(0)}else{const a=(rnd(i)-.5)*1.4,b=(rnd(i*3)-.5)*0.9,sp=1.2+rnd(i*5)*1.6;o.position.set(from.x+Math.sin(a)*sp*u,from.y+b*sp*u*0.6-0.4*u*u,from.z+Math.cos(a)*sp*u);o.scale.setScalar(1-u)}o.updateMatrix();snz.setMatrixAt(i,o.matrix)}snz.instanceMatrix.needsUpdate=true};
 // ===== virus + pembuluh darah (dari v2)
 function virus(sz=0.12){const g=new THREE.Group();const core=new THREE.Mesh(new THREE.IcosahedronGeometry(sz,2),M('#8e44ad',.5,{emissive:'#3b0f55',emissiveIntensity:.3}));g.add(core);const sp=new THREE.ConeGeometry(sz*0.12,sz*0.5,6);const ip=core.geometry.attributes.position;for(let i=0;i<ip.count;i+=4){const v=new THREE.Vector3().fromBufferAttribute(ip,i).normalize();const s=new THREE.Mesh(sp,M('#e84393',.5));s.position.copy(v.clone().multiplyScalar(sz*1.15));s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);g.add(s)}
  // mata kartun di virus
  for(const x of [-0.35,0.35]){const e=new THREE.Mesh(new THREE.SphereGeometry(sz*0.22,10,8),M('#fff'));e.position.set(x*sz,sz*0.25,sz*0.92);const p=new THREE.Mesh(new THREE.SphereGeometry(sz*0.11,8,6),M('#111'));p.position.set(x*sz,sz*0.25,sz*1.1);g.add(e,p)}return g}
 const NVI=14;const vir=[];for(let i=0;i<NVI;i++)vir.push(add(virus(0.09)));const bigV=add(virus(0.6));
 const virusAround=(t,c,k,R=0.6,n=NVI,s=1)=>vir.forEach((v,i)=>{v.visible=i<n&&k>0;const a=rnd(i)*6.28+t*0.6,b=rnd(i*3)*3.14;const r=R*(0.6+0.4*rnd(i*7));v.position.set(c.x+Math.cos(a)*Math.sin(b)*r,c.y+Math.cos(b)*r*0.7,c.z+Math.sin(a)*Math.sin(b)*r);v.scale.setScalar(k*s);v.rotation.set(0,Math.sin(t+i)*0.4,0)});
 const vessel=add(new THREE.Group());{const tube=new THREE.Mesh(new THREE.CylinderGeometry(1,1,6,40,1,true),new THREE.MeshPhysicalMaterial({color:'#e57373',transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));tube.rotation.z=Math.PI/2;vessel.add(tube);vessel.userData.tube=tube;
  const mu=new THREE.Mesh(new THREE.BoxGeometry(6,0.2,2.4),M('#f5b7b1',.7));mu.position.y=-0.7;vessel.add(mu)}
 const wbc=new THREE.InstancedMesh(new THREE.SphereGeometry(0.12,12,10),M('#fdfefe',.5),30),rbc=new THREE.InstancedMesh(new THREE.TorusGeometry(0.1,0.05,8,16),M('#e74c3c',.5),50);vessel.add(wbc,rbc);vessel.position.set(0,1.5,-40);
 function vesselRun(t,r,nW){vessel.userData.tube.scale.set(1,r,r);for(let i=0;i<50;i++){const u=(t*0.25+rnd(i))%1;o.position.set(-3+6*u,(rnd(i*3)-.5)*1.4*r,(rnd(i*5)-.5)*1.4*r);o.rotation.set(t+i,i,0);o.scale.setScalar(r);o.updateMatrix();rbc.setMatrixAt(i,o.matrix)}rbc.instanceMatrix.needsUpdate=true;
  for(let i=0;i<30;i++){const u=(t*0.2+rnd(i*9))%1;o.position.set(-3+6*u,(rnd(i*11)-.5)*1.2*r,(rnd(i*13)-.5)*1.2*r);o.scale.setScalar(i<nW?1:0);o.updateMatrix();wbc.setMatrixAt(i,o.matrix)}wbc.instanceMatrix.needsUpdate=true}
 // ===== ruangan tertutup penuh orang
 const room=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.PlaneGeometry(10,10),M('#d7b98e',.8));f.rotation.x=-Math.PI/2;room.add(f);const w1=new THREE.Mesh(new THREE.PlaneGeometry(10,4),M('#f3e5c8',.9));w1.position.set(0,2,-3);room.add(w1);const w2=w1.clone();w2.rotation.y=Math.PI/2;w2.position.set(-4,2,0);room.add(w2);
  const tv=Bk.box(1.6,0.9,0.1,M('#111',.3));tv.position.set(1,1.7,-2.9);room.add(tv);const sofa=Bk.box(3,0.5,0.9,M('#c0392b',.8));sofa.position.set(-0.5,0.25,-2);room.add(sofa)}room.position.set(0,0,-20);
 const crowd=Bk.crowd(6,0,-19.6,4,1.6);
 // bersin di kamar: kotak tisu
 const tissue=Bk.box(0.36,0.2,0.22,M('#74b9ff',.5));add(tissue);
 const tKata=T('katanya'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tPilek=T('pilek itu'),tTanpa=T('tanpa virus'),tTapi=T('tapi tunggu'),tBadan=T('badan yang'),tKalau=T('kalau virusnya'),tBelum=T('belum selesai'),tJadi=WT(I('jadi bukan')),tHabis=T('habis kehujanan'),tBiar=T('biar pulang');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const setShirt=c=>{const u=budi.userData;[u.torso,u.aL.children[0],u.aR.children[0]].forEach(m=>m.material.color.set(c))};
 const all=[street,...pud,rain,budi,ibu,teman,towel,mug,snz,...vir,bigV,vessel,room,...crowd,tissue,skyRain,skySun,cloudsG];
 const wet=(t,on=true)=>{setShirt('#27ae60');show(street,...pud,rain,budi,skyRain,cloudsG);rainRun(t,budi.position.x,budi.position.z);rain.visible=on;S.background=null;sun.intensity=on?1.1:1.8;hemi.intensity=on?0.9:1.0};
 const sunny=(t)=>{show(street,budi,skySun,cloudsG);S.background=null;sun.intensity=1.9};
 const shake=(k,t)=>{if(k>0){cam.position.x+=Math.sin(t*61)*0.02*k;cam.position.y+=Math.cos(t*47)*0.02*k}};
 const HEAD=o3=>new THREE.Vector3(o3.position.x,o3.position.y+1.6,o3.position.z+0.1);
 const near=(p,dx=0.6,dy=1.55,dz=1.6,f=1.9,ty=1.25)=>look([p.position.x+dx,dy,p.position.z+dz],[p.position.x,ty,p.position.z],f);
 const scenes=[
  // 0: Budi lari kehujanan, muka kaget — kamera dekat
  {t0:0,noFlash:true,d3:(t,lt)=>{wet(t);budi.position.set(-1+t*0.6,0,0.5);budi.rotation.y=0.9;Bk.walk(budi,t,1,11);Bk.expr(budi,'kaget');budi.userData.aL.rotation.x=-2.6;budi.userData.aR.rotation.x=-2.6;look([budi.position.x+1.6,1.5,2.4],[budi.position.x,1.3,0.5],lerp(1.7,1.9,ez(t/1)))}},
  // besoknya pilek: bersin di dalam rumah
  {t0:T('besoknya')-0.1,d3:(t,lt)=>{setShirt('#27ae60');show(room,budi,snz,tissue);budi.position.set(-0.5,0,-19);budi.rotation.y=0.2;tissue.position.set(0.4,0.3,-18.4);const sz=T('pilek')+0.15;Bk.expr(budi,t<sz-0.25?'sakit':(t<sz+0.5?'bersin':'sakit'));Bk.pose(budi,{aL:-1.2,aR:-1.2,lean:t>sz&&t<sz+0.3?0.25:0,head:0});sneeze(t,sz,new THREE.Vector3(-0.3,1.55,-18.5));near(budi,0.5,1.6,1.4,1.9);shake(t>sz&&t<sz+0.3?1:0,t)}},
  // katanya air hujan: ibu marah menunjuk
  {t0:tKata,d3:(t,lt)=>{setShirt('#27ae60');show(room,ibu,budi);ibu.position.set(0.8,0,-19.2);ibu.rotation.y=-0.6;Bk.expr(ibu,'marah');Bk.pose(ibu,{aR:-1.5,aRz:0.3,aL:0.1});budi.position.set(-0.6,0,-19);budi.rotation.y=0.6;Bk.expr(budi,'sakit');Bk.idle(budi,t);near(ibu,-0.3,1.6,1.7,1.8)},ov:t=>{P('KATANYA: GARA-GARA AIR HUJAN',520,30,C.DARK,'#fff',fin(t,tKata))}},
  // ada juga: teman bilang virus
  {t0:tAda,d3:(t,lt)=>{show(room,teman,...vir);teman.position.set(0,0,-19.2);teman.rotation.y=0.1;Bk.expr(teman,'bingung');Bk.pose(teman,{aR:-2.4,aL:0.1,headZ:0.15});virusAround(t,new THREE.Vector3(0.55,2.0,-19),ez(lt/0.4),0.45,6);near(teman,0.4,1.65,1.8,1.9,1.35)},ov:t=>{P('ADA JUGA: KARENA VIRUS',520,30,C.BLU,'#06121f',fin(t,tAda))}},
  // siapa yang bener
  {t0:tSiapa,d3:(t,lt)=>{show(room,ibu,teman);ibu.position.set(-0.7,0,-19.2);ibu.rotation.y=0.7;teman.position.set(0.7,0,-19.2);teman.rotation.y=-0.7;Bk.expr(ibu,'marah');Bk.expr(teman,'bingung');Bk.idle(ibu,t);Bk.idle(teman,t,2);look([0,1.6,-16.8],[0,1.3,-19.2],1.35)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  // virus penyebab
  {t0:tPilek,d3:(t,lt)=>{show(bigV);S.background=new THREE.Color('#1d1630');bigV.position.set(0,1.4,0);bigV.rotation.set(0.2*Math.sin(t),t*0.6,0);bigV.scale.setScalar(1+0.06*Math.sin(t*6));look([0,1.4,3],[0,1.4,0],1.5)},ov:t=>{P('PENYEBAB PILEK: VIRUS',520,34,C.RED,'#fff',fin(t,tPilek+.2))}},
  // tanpa virus: Budi joget di hujan, senang
  {t0:tTanpa,d3:(t,lt)=>{wet(t);budi.position.set(0,0,0.5);budi.rotation.y=Math.sin(t*2)*0.6;Bk.expr(budi,'senang');Bk.pose(budi,{aL:-2.8+0.4*Math.sin(t*8),aR:-2.8-0.4*Math.sin(t*8),lL:0.3*Math.sin(t*8),lR:-0.3*Math.sin(t*8)});budi.position.y=Math.abs(Math.sin(t*8))*0.08;look([1.4,1.6,3.4],[0,1.1,0.5],1.55)},ov:t=>{P('TANPA VIRUS = NGGAK PILEK',520,32,C.GRN,'#06210f',fin(t,tTanpa+.2))}},
  // tapi tunggu dulu: close-up wajah menggigil
  {t0:tTapi,d3:(t,lt)=>{wet(t);budi.position.set(0,0,0.5);budi.rotation.y=0.2;Bk.expr(budi,'takut');Bk.pose(budi,{aL:-0.9,aR:-0.9,aLz:-0.6,aRz:-0.6});budi.position.x=0.015*Math.sin(t*70);look([0.25,1.75,1.7],[0,1.5,0.5],1.45)},ov:t=>{P('TAPI TUNGGU DULU…',520,34,C.YEL,'#111',fin(t,tTapi))}},
  {t0:tBadan+0.6,d3:(t,lt)=>{show(vessel);S.background=new THREE.Color('#2a1418');const r=lerp(1,0.55,ez((t-T('menyempit')+0.3)/1.2));vesselRun(t,r,Math.round(lerp(18,7,ez((t-T('melemah')+0.3)/1))));look([0,2.4,-34.5],[0,1.4,-40],1.4)},ov:t=>{if(t>T('menyempit')-.2)P('PEMBULUH DARAH HIDUNG MENYEMPIT',520,28,C.DARK,'#fff',fin(t,T('menyempit')-.2));if(t>T('melemah')-.2)P('PERTAHANAN MELEMAH',610,32,C.RED,'#fff',fin(t,T('melemah')-.2))}},
  {t0:tKalau,d3:(t,lt)=>{show(vessel,...vir);S.background=new THREE.Color('#2a1418');vesselRun(t,0.55,7);virusAround(t,new THREE.Vector3(0,0.9,-40),ez(lt/0.6),2.0,NVI,2.4);look([0,2.4,-34.5],[0,1.4,-40],1.4)},ov:t=>{P('VIRUS LEBIH GAMPANG MENANG',520,30,C.RED,'#fff',fin(t,tKalau+.2))}},
  // belum selesai: ruangan tertutup penuh orang
  {t0:tBelum,d3:(t,lt)=>{show(room,...crowd,...vir);S.background=new THREE.Color('#3b3f47');crowd.forEach((p,i)=>{Bk.idle(p,t,p.userData.ph);Bk.expr(p,i%3==0?'sakit':(i%3==1?'senang':'normal'))});vir.forEach((v,i)=>{v.visible=true;const a=i%6,b=(i+2)%6;const u=((t*0.4+rnd(i))%1);const pa=crowd[a].position,pb=crowd[b].position;v.position.set(lerp(pa.x,pb.x,u),1.7+0.4*Math.sin(u*Math.PI),lerp(pa.z,pb.z,u));v.scale.setScalar(1.3)});look([2.2,2.4,-15.8],[0,1.2,-19.6],1.35)},ov:t=>{P('BELUM SELESAI…',520,32,C.YEL,'#111',fin(t,tBelum));if(t>T('ruangan tertutup')-.2)P('RUANGAN TERTUTUP = VIRUS GAMPANG PINDAH',610,26,C.RED,'#fff',fin(t,T('ruangan tertutup')-.2))}},
  // jadi: Budi di rumah, handuk + baju kering + minum hangat
  {t0:tJadi,d3:(t,lt)=>{show(room,budi,towel,mug);budi.position.set(0,0,-19);budi.rotation.y=0.15;const dry=t>T('ganti baju');setShirt(dry?'#e67e22':'#27ae60');Bk.expr(budi,dry?'senang':'sakit');
    towel.position.set(0,2.02,-19);towel.visible=t<T('ganti baju');mug.visible=t>T('hangatkan');mug.position.set(0.32,1.0,-18.7);Bk.pose(budi,{aL:mug.visible?-1.3:-0.3,aR:-0.2});
    if(t>tBiar){wet(t);budi.position.set(-1+(t-tBiar)*0.6,0,0.5);budi.rotation.y=0.9;Bk.walk(budi,t,1,11);Bk.expr(budi,'kaget');look([budi.position.x+1.6,1.5,2.4],[budi.position.x,1.2,0.5],1.85)}else near(budi,0.4,1.6,2.0,1.8,1.25)}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tJadi-.2,card:['PILEK KARENA VIRUS, BUKAN AIR HUJAN','HABIS KEHUJANAN: GANTI BAJU KERING','HANGATKAN BADAN'],hook:{lines:['PULANG KEHUJANAN,','BESOKNYA PILEK?'],t1:tKata},clips:[]};
}
