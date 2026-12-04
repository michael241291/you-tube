// l04 bab 5 — genset di dalam rumah saat mati lampu
import {makeLib} from '/long/l04-salah-kaprah-rumah/lib.js';
export default async function(K){
 const {THREE,S,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const L=makeLib(K);const {o}=L;
 S.background=new THREE.Color('#141a26');sun.position.set(-1.5,3.5,2.5);sun.intensity=1.3;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:0.5,far:14});
 const room=L.room({wall:'#c9bfae',door:true,win:true});
 const grass=add(new THREE.Mesh(new THREE.PlaneGeometry(4,10),L.M('#6fa35a',.9)));grass.rotation.x=-Math.PI/2;grass.position.set(-5.0,0.004,0);const lw=room.children[3];
 const gen=add(L.genset());const EX=()=>gen.localToWorld(gen.userData.exhaust.clone());
 // kasur + orang tidur
 const bed=add(new THREE.Group());const bf=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.3,1.9),L.M('#7a5537',.7));bf.position.y=0.15;const mat=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.14,1.85),L.M('#e8e4dc',.9));mat.position.y=0.37;const pil=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.28),L.M('#fff',.9));pil.position.set(0,0.48,-0.72);
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.15,0.9,6,12),L.M('#3f6fb5',.8));body.rotation.x=Math.PI/2;body.position.set(0,0.55,0.05);const head=new THREE.Mesh(new THREE.SphereGeometry(0.12,20,14),L.M('#c58c62',.7));head.position.set(0,0.58,-0.68);bed.add(bf,mat,pil,body,head);bed.position.set(1.3,0,-0.4);bed.traverse(m=>{if(m.isMesh)m.castShadow=true});
 const lampOff=add(new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),new THREE.MeshStandardMaterial({color:'#555',emissive:'#ffd66b',emissiveIntensity:0})));lampOff.position.set(0.3,2.3,-0.3);
 // asap terlihat + CO (titik merah, aslinya tak terlihat)
 const smoke=L.cloud(80,'#7c828c',{size:0.05,op:.35});const co=L.cloud(260,'#ff4d4d',{size:0.025,op:.85});
 function exhaust(t,k,outside=false){const e=EX();L.cloudRun(smoke,(i,o)=>{const u=(t*0.35+rnd(i*3+1))%1;o.position.set(e.x+(outside?-u*1.2:u*0.3)+(rnd(i*5)-.5)*0.3*u,e.y+u*0.9,e.z+(outside?0:u*0.6)+(rnd(i*7)-.5)*0.3*u);o.scale.setScalar(k*(0.5+u*2.5))})}
 function coRun(t,fill,k=1,{toBed=0,outside=false}={}){const e=EX();L.cloudRun(co,(i,o)=>{const r1=rnd(i*3+1),r2=rnd(i*5+2),r3=rnd(i*7+3);if(outside){const u=(t*0.25+r1)%1;o.position.set(e.x-u*2+(r2-.5)*u,e.y+u*1.2,e.z+(r3-.5)*u);o.scale.setScalar(k*(1-u))}else{const tx=lerp(-2.6,2.4,r1),ty=0.1+r2*2.2,tz=lerp(-1.5,1.5,r3);const f=cl(fill*1.4-rnd(i*11)*0.4);o.position.set(lerp(e.x,tx,f)+0.05*Math.sin(t+i),lerp(e.y,ty,f),lerp(e.z,tz,f));if(toBed>0&&i%3==0){const b=bed.position;o.position.lerp(new THREE.Vector3(b.x,0.65,b.z-0.68),toBed*0.8)}o.scale.setScalar(k*(f>0.02?1:0))}})}
 // darah: sel darah merah + O2 vs CO
 const blood=add(new THREE.Group());const rbcM=L.M('#d32f2f',.45);const rbc=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.18,24,48),rbcM);blood.add(rbc);const dent=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.14,32),rbcM);dent.rotation.x=Math.PI/2;blood.add(dent);blood.position.set(0,1.3,0);
 const slots=[...Array(8)].map((_,i)=>{const a=i/8*6.28;return new THREE.Vector3(Math.cos(a)*0.56,Math.sin(a)*0.56,0.05)});
 const o2=[...Array(8)].map(()=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),L.M('#4fb3ff',.3)),b=a.clone();a.position.x=-0.045;b.position.x=0.045;g.add(a,b);blood.add(g);return g});
 const cos=[...Array(8)].map(()=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),L.M('#3a3a3a',.4)),b=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,10),L.M('#ff4d4d',.3));a.position.x=-0.045;b.position.x=0.045;g.add(a,b);blood.add(g);return g});
 function bloodRun(t,k){o2.forEach((m,i)=>{const taken=i<Math.round(k*7);const s=slots[i];if(taken){m.position.set(s.x*1.8+Math.sin(t+i)*0.05,s.y*1.8,0.1)}else m.position.copy(s);m.rotation.z=t+i});cos.forEach((m,i)=>{const on=i<Math.round(k*7);const s=slots[i];m.visible=on;m.position.copy(s).multiplyScalar(1.02);m.rotation.z=i})}

 const tKata=T('kata orang'),tSiapa=T('siapa yang'),tMesin=T('mesin genset'),tGas=T('gas ini'),tJadiB=T('jadi bau asap'),tKarbon=T('karbon monoksida yang'),tGejala=T('gejala awalnya'),tTidur=T('saat tidur'),tEmpat=T('empat salah'),tJadi=WT(I('jadi genset jangan'));
 const base=(t)=>{show(room,gen,bed,lampOff,smoke,co,grass);lw.visible=true;L.openDoor(room,0);L.openWin(room,0);gen.position.set(-0.8,0,-0.6);gen.rotation.y=0.3;exhaust(t,0);coRun(t,0,0)};
 const VW=()=>look([0.6,1.8,3.2],[0.2,0.9,-0.4],1.9);const VG=()=>look([-0.3,1.0,0.9],[-0.8,0.45,-0.6],2.0);
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const scenes=[
  {t0:0,d3:(t,lt)=>{base(t);exhaust(t,1);VW()},ov:t=>{P('MATI LAMPU, GENSET DINYALAKAN',520,30,C.DARK,'#fff',fin(t,0.2));if(t>T('gensetnya ditaruh')-.2)P('DITARUH DI DALAM RUMAH',610,32,C.YEL,'#111',fin(t,T('gensetnya ditaruh')-.2))}},
  {t0:tKata,d3:(t,lt)=>{base(t);exhaust(t,0.6);VG()},ov:t=>{P('KATA ORANG: AMAN',520,32,C.DARK,'#fff',fin(t,tKata));P('ASAL NGGAK KECIUM BAU ASAP',610,30,C.GRN,'#06210f',fin(t,tKata+.6))}},
  {t0:tSiapa,d3:(t,lt)=>{base(t);exhaust(t,0.6);VW()},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#1b2230',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,'#c0306a',{a:fin(t,T('kita cari')-.1)})}},
  {t0:tMesin,d3:(t,lt)=>{base(t);exhaust(t,0.6);coRun(t,ez((t-T('karbon monoksida')+.3)/4)*0.4);VG()},ov:t=>{P('MEMBAKAR BENSIN',520,32,C.DARK,'#fff',fin(t,tMesin+.2));if(t>T('karbon monoksida')-.3)P('MENGHASILKAN KARBON MONOKSIDA',610,28,C.RED,'#fff',fin(t,T('karbon monoksida')-.3))}},
  {t0:tGas,d3:(t,lt)=>{base(t);exhaust(t,0.4);coRun(t,0.4+0.3*ez(lt/5));VW()},ov:t=>{const it=[['tidak berwarna','TIDAK BERWARNA'],['tidak berbau','TIDAK BERBAU'],['tidak terasa','TIDAK TERASA']];it.forEach(([w,s],i)=>{if(t>T(w)-.2)P(s,520+i*85,30,C.RED,'#fff',fin(t,T(w)-.2))});P('TITIK MERAH = CO (TAK TERLIHAT)',790,24,C.DARK,'#fff',fin(t,tGas+.6));if(t>tJadiB-.2)P('BAU ASAP BUKAN TANDA',875,30,C.YEL,'#111',fin(t,tJadiB-.2))}},
  {t0:tKarbon,d3:(t,lt)=>{show(blood);bloodRun(t,ez((lt-0.8)/4));blood.rotation.y=0.3*Math.sin(t*0.4);look([0,1.3,2.2],[0,1.3,0],1.6)},ov:t=>{P('CO NEMPEL DI DARAH',520,32,C.RED,'#fff',fin(t,T('menempel')-.2));P('LEBIH KUAT DARI OKSIGEN',610,30,C.DARK,'#fff',fin(t,T('lebih kuat')-.2));if(t>T('kekurangan oksigen')-.3)P('TUBUH KEKURANGAN OKSIGEN',700,30,C.BLU,'#06121f',fin(t,T('kekurangan oksigen')-.3))}},
  {t0:tGejala,d3:(t,lt)=>{base(t);exhaust(t,0.4);coRun(t,0.9,1,{toBed:ez(lt/4)});look([2.0,1.5,1.4],[1.3,0.55,-0.6],1.7)},ov:t=>{P('MIRIP MASUK ANGIN',520,32,C.DARK,'#fff',fin(t,tGejala+.2));const it=[['pusing','PUSING'],['mual','MUAL'],['lemas','LEMAS'],['ngantuk','NGANTUK']];it.forEach(([w,s],i)=>{if(t>T(w)-.2)pill(s,W/2-330+i*220,610,28,C.YEL,'#111',fin(t,T(w)-.2))});if(t>tTidur-.2)P('SAAT TIDUR, BISA TAK BANGUN LAGI',700,28,C.RED,'#fff',fin(t,tTidur-.2))}},
  {t0:tEmpat,d3:(t,lt)=>{base(t);exhaust(t,0.4);coRun(t,1,0.9);VW()},ov:t=>{P('4 SALAH KAPRAH LAINNYA',520,32,C.YEL,'#111',fin(t,tEmpat));P('DI VIDEO LENGKAP DI CHANNEL',610,28,C.DARK,'#fff',fin(t,tEmpat+.4))}},
  {t0:tJadi,d3:(t,lt)=>{show(room,gen,bed,lampOff,smoke,co,grass);lw.visible=false;gen.position.set(-4.2,0,1.0);gen.rotation.y=1.2;exhaust(t,0.8,true);coRun(t,0,0.8,{outside:true});look([-2.9,1.4,3.0],[-4.0,0.55,0.9],1.6)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['GENSET JANGAN DI DALAM RUMAH','CO TIDAK BERBAU & TAK TERLIHAT','TARUH SELALU DI LUAR'],clips:[]};
}
