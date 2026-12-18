// e88 — Kok bisa kilat duluan, guntur belakangan? Hitung detik ÷ 3 (format A, pakai kartu)
import {makeBlk} from '/episodes/_shared/blk.js';
import {makeProps} from '/episodes/_shared/props.js';
export default async function(K){
 const {THREE,S,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,W,H,X,rnd}=K;
 const B=makeBlk(K),Bk=B.Bk,M=B.M,box=B.box;const PR=makeProps(K,B);
 const org=add(Bk.person({shirt:'#00b894',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'short',skin:'#c68642'}));
 const pohon=PR.tree();pohon.position.set(-2.2,0,-1.2);
 const mob=add(PR.car('#0984e3'));mob.position.set(2.6,0,-0.8);mob.rotation.y=-0.3;
 const xm=B.mark(false),okm=B.mark(true);
 // balapan cahaya vs suara (diorama gelap di z=-40)
 const lint=add(box(0.7,0.06,19,M('#2f3542',.6)));lint.position.set(0,0,-44);
 const cah=add(box(0.3,0.3,0.7,new THREE.MeshBasicMaterial({color:'#fff59d'})));const ekor=add(box(0.1,0.1,4,new THREE.MeshBasicMaterial({color:'#fff59d',transparent:true,opacity:.5})));
 const gel=[];for(let i=0;i<3;i++){const g=add(new THREE.Mesh(new THREE.TorusGeometry(1,0.07,8,64),new THREE.MeshBasicMaterial({color:'#4fb3ff',transparent:true,opacity:.9})));g.rotation.x=Math.PI/2;gel.push(g)}
 const sumber=add(new THREE.Mesh(new THREE.SphereGeometry(0.45,16,12),new THREE.MeshBasicMaterial({color:'#ffffff'})));sumber.position.set(0,1.2,-53);
 const mata=add(Bk.person({shirt:'#fdcb6e',pants:'#2d3436',hair:'#1b1b1b',hairStyle:'spiky',skin:'#e0ac69'}));
 // garis jarak 3 km
 const pita=[];for(let i=0;i<18;i++){const d=add(box(0.5,0.05,0.12,new THREE.MeshBasicMaterial({color:'#ffd23f'})));pita.push(d)}
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 const tGun=T('gunturnya'),tPad=T('padahal'),tKok=T('kok bisa'),tCah=T('cahaya ngebut'),tSuara=T('suara cuma'),tTelat=T('jadi telat'),tNah=T('nah ini'),tHitung=T('hitung detiknya'),tBagi=T('terus bagi'),tHasil=T('hasilnya'),
  tSemb=T('sembilan detik'),tPetirnya=T('petirnya sekitar'),tSatu=T('satu hal'),tKalau=T('kalau guntur'),tSiapa=T('siapa yang'),tMasuk=T('masuk bangunan'),tJangan=T('jangan neduh');
 const TGT=new THREE.Vector3(-6,0,-14);
 const malam=(...ex)=>{B.night();S.background=new THREE.Color('#1b2333');show(B.street,B.skyNight,B.rain,...ex);PR.boltsOff()};
 const flash=a=>{if(a>0){X.save();X.fillStyle=`rgba(220,230,255,${a})`;X.fillRect(0,0,W,H);X.restore()}};
 const tutupKuping=(p,k)=>Bk.pose(p,{aL:-2.6*k,aR:-2.6*k,aLz:0.5*k,aRz:0.5*k});
 const scenes=[
  // 0: kilat nyamber, guntur menyusul
  {t0:0,noFlash:true,d3:(t)=>{malam(org,pohon);B.rain.run(t,0,0);PR.strike(t,0.15,'a',TGT,3,12);const g=cl((t-tGun+0.1)/0.3);org.position.set(0.3,0,1.4);org.rotation.set(0,0.35,0);tutupKuping(org,g);Bk.expr(org,g>0.2?'kaget':'normal');look([1.6,1.8,6.4],[-1.2,2.4,-4],1.25)},
   ov:t=>{flash(PR.st.flash);if(t>tGun-.1)txt('DUAAR!',W/2,820,110,C.YEL,{a:fin(t,tGun-.1)*(t<tPad?1:0)})}},
  {t0:tPad,d3:(t)=>{malam(org);B.rain.run(t,0,0);org.position.set(0.3,0,1.4);org.rotation.set(0,0.2,0);Bk.pose(org,{});Bk.expr(org,'bingung');B.near(org,0.5,1.55,1.9,2.2)},
   ov:t=>{P('PADAHAL KEJADIANNYA BARENGAN',520,34,C.DARK,'#fff',fin(t,tPad));if(t>tKok-.2)P('KOK BISA?',610,50,C.YEL,'#111',fin(t,tKok-.2))}},
  // balapan cahaya vs suara
  {t0:tCah,d3:(t)=>{S.background=new THREE.Color('#0d1018');show(lint,cah,ekor,mata,sumber,...gel);PR.boltsOff();mata.position.set(0,0,-35.2);mata.rotation.set(0,Math.PI,0);Bk.expr(mata,'senang');
    const lc=cl((t-tCah-0.3)/0.25);cah.position.set(0,1.2,lerp(-53,-35.8,lc));ekor.position.set(0,1.2,cah.position.z-2);ekor.visible=lc<1&&lc>0;cah.visible=t<tSuara;
    gel.forEach((g,i)=>{const u=Math.max(0,t-tSuara-i*0.45);const r=Math.min(u*1.6,17.5);g.visible=t>tSuara&&r>0.05;g.position.set(0,1.2,-53);g.scale.setScalar(r)});
    if(t>tSuara)Bk.expr(mata,t>tTelat?'bingung':'normal');look([2.5,7,-30],[0,0.6,-45],1.45)},
   ov:t=>{P('CAHAYA: ± 300.000 KM/DETIK',760,34,C.YEL,'#111',fin(t,tCah+.2));if(t>tSuara-.2)P('SUARA: ± 340 M/DETIK',850,38,C.BLU,'#06121f',fin(t,tSuara-.2));if(t>tTelat-.2)P('SUARANYA TELAT',940,40,C.RED,'#fff',fin(t,tTelat-.2))}},
  // hitung detik
  {t0:tNah,d3:(t)=>{malam(org);B.rain.run(t,0,0);PR.strike(t,tHitung,'b',TGT,7,12);org.position.set(0.3,0,1.4);org.rotation.set(0,0.2,0);const n=Math.min(5,Math.floor(Math.max(0,t-tHitung)*2.2));Bk.pose(org,{aR:-1.9,aRz:0.2});Bk.expr(org,'senang');B.near(org,0.5,1.55,1.9,2.2)},
   ov:t=>{flash(PR.st.flash);P('INI BISA DIPAKAI',500,38,C.GRN,'#06210f',fin(t,tNah));if(t>tHitung-.2)P('HITUNG DETIK: KILAT → GUNTUR',590,32,C.DARK,'#fff',fin(t,tHitung-.2));if(t>tBagi-.2)txt('÷ 3 = KM',W/2,700,96,C.YEL,{a:fin(t,tBagi-.2)})}},
  // 9 detik = 3 km
  {t0:tSemb,d3:(t)=>{malam(org,pohon,...pita);B.rain.run(t,0,0);PR.strike(t,tSemb-0.2,'c',new THREE.Vector3(-10,0,-26),11,14);org.position.set(0.3,0,1.4);org.rotation.set(0,0.35,0);Bk.pose(org,{});Bk.expr(org,'normal');
    const k=ez(cl((t-tPetirnya)/1.0));const A=new THREE.Vector3(0.3,0.05,1.4),Z=new THREE.Vector3(-10,0.05,-26);pita.forEach((d,i)=>{const u=(i+0.5)/pita.length;d.visible=u<=k;d.position.copy(A).lerp(Z,u);d.lookAt(Z);d.rotateY(Math.PI/2)});look([4.6,4.2,8.4],[-3.8,1.5,-10],1.25)},
   ov:t=>{flash(PR.st.flash);const s=Math.min(9,Math.floor(Math.max(0,t-tSemb)*6));txt(`${s} DETIK`,W/2,500,90,'#fff',{a:fin(t,tSemb)});if(t>tPetirnya-.2)P('9 ÷ 3 = ± 3 KM',610,48,C.YEL,'#111',fin(t,tPetirnya-.2))}},
  // dengar guntur = sudah dalam jangkauan
  {t0:tSatu,d3:(t)=>{malam(org,pohon);B.rain.run(t,0,0);PR.strike(t,tKalau+0.3,'d',new THREE.Vector3(-3,0,-6),5,12);org.position.set(0.3,0,1.4);org.rotation.set(0,0.35,0);const g=cl((t-tKalau-0.6)/0.3);tutupKuping(org,g);Bk.expr(org,g>0.2?'takut':'normal');look([1.9,1.9,6.6],[-0.8,1.8,-2],1.25)},
   ov:t=>{flash(PR.st.flash);P('SATU HAL LAGI',500,36,C.DARK,'#fff',fin(t,tSatu));if(t>tKalau-.2)P('DENGAR GUNTUR = SUDAH DALAM JANGKAUAN SAMBARAN',590,24,C.RED,'#fff',fin(t,tKalau-.2))}},
  // jangan neduh di pohon, masuk mobil/rumah
  {t0:tSiapa,d3:(t)=>{malam(org,pohon,mob,xm,okm);B.rain.run(t,0,0);const k=ez(cl((t-tMasuk)/1.4));org.position.set(lerp(-1.6,2.0,k),0,lerp(-0.6,-0.1,k));org.rotation.set(0,Math.PI/2,0);if(k>0&&k<1)Bk.walk(org,t,1,9);else Bk.pose(org,{});Bk.expr(org,k>0.9?'senang':'takut');
    xm.position.set(-2.2,3.6,-1.0);xm.scale.setScalar(ez(cl((t-tJangan)/0.3))*0.5);okm.position.set(2.6,1.9,-0.8);okm.scale.setScalar(ez(cl((t-tMasuk-1)/0.3))*0.5);look([0.4,2.3,7.4],[0.2,1.4,-1],1.3)},
   ov:t=>{if(t<T('kita cari')+0.9){txt('SIAPA YANG BENER?',W/2,470,62,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,560,70,C.YEL,{a:fin(t,T('kita cari')-.1)})}}}
 ];
 return {scenes,capStyle:'bold',capY:1250,cardAt:tMasuk-.1,card:['HITUNG DETIK, BAGI 3 = KM','DENGAR GUNTUR? MASUK RUMAH / MOBIL','JANGAN NEDUH DI BAWAH POHON'],hook:{lines:['KILAT DULUAN,','GUNTUR BELAKANGAN?'],t1:tPad},clips:[]};
}
