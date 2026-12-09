// e70 Kehujanan bikin pilek? — penyebabnya virus; badan dingin melemahkan pertahanan hidung; ruangan tertutup memudahkan penularan
import {makeB10} from '/episodes/_shared/b10.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const B=makeB10(K);const M=B.M;
 sun.position.set(2,6,4);sun.intensity=1.4;Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:0.5,far:24});
 const hemi=new THREE.HemisphereLight('#d7e2f2','#3a3a2e',0.6);S.add(hemi);
 const street=add(new THREE.Mesh(new THREE.PlaneGeometry(30,30),M('#5b6068',.5,.1)));street.rotation.x=-Math.PI/2;street.receiveShadow=true;
 const rain=B.rain(700,8,10);
 const man=add(B.person('#2e86de','#34495e'));
 // virus: bola berduri
 function virus(sz=0.12){const g=new THREE.Group();const core=new THREE.Mesh(new THREE.IcosahedronGeometry(sz,2),M('#8e44ad',.5,0,{emissive:'#3b0f55',emissiveIntensity:.3}));g.add(core);const sp=new THREE.ConeGeometry(sz*0.12,sz*0.5,6);const ip=core.geometry.attributes.position;for(let i=0;i<ip.count;i+=4){const v=new THREE.Vector3().fromBufferAttribute(ip,i).normalize();const s=new THREE.Mesh(sp,M('#e84393',.5));s.position.copy(v.clone().multiplyScalar(sz*1.15));s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);g.add(s)}return g}
 const NVI=14;const vir=[];for(let i=0;i<NVI;i++){vir.push(add(virus(0.09)))}
 const bigV=add(virus(0.6));
 function virusAround(t,c,k,R=0.6,n=NVI){vir.forEach((v,i)=>{v.visible=i<n&&k>0;const a=rnd(i)*6.28+t*0.5,b=rnd(i*3)*3.14;const r=R*(0.6+0.4*rnd(i*7));v.position.set(c.x+Math.cos(a)*Math.sin(b)*r,c.y+Math.cos(b)*r*0.7,c.z+Math.sin(a)*Math.sin(b)*r);v.scale.setScalar(k);v.rotation.set(t+i,t*0.7,0)})}
 // pembuluh darah hidung (tabung merah) + sel darah putih
 const vessel=add(new THREE.Group());const vM=M('#c0392b',.4,0,{transparent:true,opacity:.75});const tube=new THREE.Mesh(new THREE.CylinderGeometry(1,1,6,40,1,true),new THREE.MeshPhysicalMaterial({color:'#e57373',transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));tube.rotation.z=Math.PI/2;vessel.add(tube);
 const mucosa=new THREE.Mesh(new THREE.BoxGeometry(6,0.2,2.4),M('#f5b7b1',.7));mucosa.position.y=-0.7;vessel.add(mucosa);
 const wbc=new THREE.InstancedMesh(new THREE.SphereGeometry(0.12,12,10),M('#fdfefe',.5),30);vessel.add(wbc);const rbc=new THREE.InstancedMesh(new THREE.TorusGeometry(0.1,0.05,8,16),M('#e74c3c',.5),50);vessel.add(rbc);const o=new THREE.Object3D();
 vessel.position.set(0,1.5,-6);
 function vesselRun(t,r,nW){tube.scale.set(1,r,r);for(let i=0;i<50;i++){const u=(t*0.25+rnd(i))%1;o.position.set(-3+6*u,(rnd(i*3)-.5)*1.4*r,(rnd(i*5)-.5)*1.4*r);o.rotation.set(t+i,i,0);o.scale.setScalar(r);o.updateMatrix();rbc.setMatrixAt(i,o.matrix)}rbc.instanceMatrix.needsUpdate=true;
  for(let i=0;i<30;i++){const u=(t*0.2+rnd(i*9))%1;o.position.set(-3+6*u,(rnd(i*11)-.5)*1.2*r,(rnd(i*13)-.5)*1.2*r);o.scale.setScalar(i<nW?1:0);o.updateMatrix();wbc.setMatrixAt(i,o.matrix)}wbc.instanceMatrix.needsUpdate=true}
 // ruangan tertutup dengan orang-orang
 const room=add(new THREE.Group());{const f=new THREE.Mesh(new THREE.PlaneGeometry(8,8),M('#c8b89a',.8));f.rotation.x=-Math.PI/2;f.position.y=0.002;room.add(f);const w1=new THREE.Mesh(new THREE.PlaneGeometry(8,3.5),M('#e8dfcf',.9));w1.position.set(0,1.75,-3);room.add(w1);const w2=w1.clone();w2.rotation.y=Math.PI/2;w2.position.set(-3.5,1.75,0);room.add(w2)}room.position.set(0,0,-20);
 const crowd=[0,1,2,3,4].map(i=>{const p=add(B.person(['#e74c3c','#27ae60','#f39c12','#8e44ad','#16a085'][i]));p.position.set(-1.6+i*0.8,0,-20+(i%2)*0.6);p.rotation.y=(rnd(i)-.5);return p});
 const tKata=T('katanya'),tAda=T('ada juga'),tSiapa=T('siapa yang'),tPilek=T('pilek itu'),tTanpa=T('tanpa virus'),tTapi=T('tapi tunggu'),tKalau=T('kalau virusnya'),tBelum=T('belum selesai'),tJadi=WT(I('jadi bukan')),tHabis=T('habis kehujanan'),tBiar=T('biar pulang');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const outside=(t,wet=1)=>{show(street,rain,man,...vir);S.background=new THREE.Color('#56606e');rain.userData.run(t,0,0);rain.visible=wet>0;man.position.set(0,0,0);man.rotation.y=0;man.userData.mats[0].color.set(wet>0?'#2e6fae':'#f39c12');B.walk(man,t,0.6)};
 const VP=(f=1.6)=>look([0.6,1.6,3.6],[0,1.1,0],f);
 const HEAD=new THREE.Vector3(0,1.6,0.1);
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{outside(t);virusAround(t,HEAD,t>T('pilek')-0.2?ez((t-T('pilek')+0.2)/0.4):0,0.5,8);VP(lerp(1.4,1.6,ez(t/3)))}},
  {t0:tKata,d3:(t,lt)=>{outside(t);virusAround(t,HEAD,t>tAda?1:0,0.5,8);VP(1.7)},ov:t=>{P('KATANYA: GARA-GARA AIR HUJAN',520,30,C.DARK,'#fff',fin(t,tKata));if(t>tAda-.1)P('ADA JUGA: KARENA VIRUS',610,30,C.BLU,'#06121f',fin(t,tAda-.1))}},
  {t0:tSiapa,d3:(t,lt)=>{outside(t);virusAround(t,HEAD,0);look([2.5,2.5,5],[0,1,0],1.6)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tPilek,d3:(t,lt)=>{show(bigV);S.background=new THREE.Color('#1d1630');bigV.position.set(0,1.4,0);bigV.rotation.set(t*0.4,t*0.6,0);look([0,1.4,3],[0,1.4,0],1.5)},ov:t=>{P('PENYEBAB PILEK: VIRUS',520,34,C.RED,'#fff',fin(t,tPilek+.2))}},
  {t0:tTanpa,d3:(t,lt)=>{outside(t);virusAround(t,HEAD,0);VP(1.6)},ov:t=>{P('TANPA VIRUS = NGGAK PILEK',520,32,C.GRN,'#06210f',fin(t,tTanpa+.2))}},
  {t0:tTapi,d3:(t,lt)=>{show(vessel);S.background=new THREE.Color('#2a1418');const r=lerp(1,0.55,ez((t-T('menyempit')+0.3)/1.2));vesselRun(t,r,Math.round(lerp(18,7,ez((t-T('melemah')+0.3)/1))));look([0,2.4,-0.5],[0,1.4,-6],1.4)},ov:t=>{P('TAPI TUNGGU DULU',520,32,C.YEL,'#111',fin(t,tTapi));if(t>T('menyempit')-.2)P('PEMBULUH DARAH HIDUNG MENYEMPIT',610,28,C.DARK,'#fff',fin(t,T('menyempit')-.2));if(t>T('melemah')-.2)P('PERTAHANAN MELEMAH',700,32,C.RED,'#fff',fin(t,T('melemah')-.2))}},
  {t0:tKalau,d3:(t,lt)=>{show(vessel,...vir);S.background=new THREE.Color('#2a1418');vesselRun(t,0.55,7);virusAround(t,new THREE.Vector3(0,0.9,-6),ez(lt/0.6),2.0,NVI);vir.forEach(v=>v.scale.multiplyScalar(2.2));look([0,2.4,-0.5],[0,1.4,-6],1.4)},ov:t=>{P('VIRUS LEBIH GAMPANG MENANG',520,30,C.RED,'#fff',fin(t,tKalau+.2))}},
  {t0:tBelum,d3:(t,lt)=>{show(room,...crowd,...vir);S.background=new THREE.Color('#3b3f47');crowd.forEach((p,i)=>B.walk(p,t+i,0.1));vir.forEach((v,i)=>{v.visible=true;const a=i%5,b=(i+2)%5;const u=((t*0.4+rnd(i))%1);const pa=crowd[a].position,pb=crowd[b].position;v.position.set(lerp(pa.x,pb.x,u),1.5+0.3*Math.sin(u*Math.PI),lerp(pa.z,pb.z,u));v.scale.setScalar(1.2);v.rotation.set(t,t,0)});look([2.5,2.6,-15],[0,1.1,-20],1.5)},ov:t=>{P('BELUM SELESAI:',520,32,C.YEL,'#111',fin(t,tBelum));if(t>T('ruangan tertutup')-.2)P('RUANGAN TERTUTUP = VIRUS GAMPANG PINDAH',610,26,C.RED,'#fff',fin(t,T('ruangan tertutup')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{const dry=t>tHabis+0.6&&t<tBiar;outside(t,dry?0:1);virusAround(t,HEAD,0);if(dry){S.background=new THREE.Color('#c9b48f')}VP(1.65)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['PILEK KARENA VIRUS, BUKAN AIR HUJAN','HABIS KEHUJANAN: GANTI BAJU KERING','HANGATKAN BADAN'],hook:{lines:['PULANG KEHUJANAN,','BESOKNYA PILEK?'],t1:tKata},clips:[]};
}
