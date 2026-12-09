// e65 Hujan deras nyalain hazard? — malam hujan, deretan kendaraan berkedip; hazard = berhenti darurat, sein mati fungsi, belakang bingung
import {makeB10} from '/episodes/_shared/b10.js';
export default async function(K){
 const {THREE,S,cam,sun,add,show,look,lerp,ez,cl,T,I,WT,fin,pill,txt,C,X,W,H,rnd}=K;
 const B=makeB10(K);
 S.background=new THREE.Color('#121826');S.fog=new THREE.Fog('#1a2233',6,26);sun.intensity=0.5;sun.color.set('#9fb0d8');sun.position.set(-3,6,4);
 const hemi=new THREE.HemisphereLight('#8ea2d6','#202a20',0.55);S.add(hemi);
 const road=B.road(7,80);const rain=B.rain(700,9,22);
 const cars=[B.car('#c0392b'),B.car('#7f8c8d'),B.car('#2c3e50')].map(c=>add(c));const motos=[B.moto('#1e5fa8'),B.moto('#d35400')].map(m=>add(m));
 const POS=[[-1.6,0,-6],[1.6,0,-9],[-1.6,0,-13]],MP=[[1.2,0,-4.5],[-0.6,0,-10.5]];
 const me=add(B.car('#e5e5e5'));// mobil kita (kamera di belakangnya)
 const stopped=add(B.car('#16a085'));
 // segitiga pengaman
 const tri=add(new THREE.Mesh(new THREE.TorusGeometry(0.22,0.035,6,3),new THREE.MeshStandardMaterial({color:'#ff3b1f',emissive:'#ff3b1f',emissiveIntensity:.8})));tri.rotation.z=Math.PI/2;
 // pantulan kedipan di aspal basah (bidang oranye transparan)
 const glare=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(0.6,2.6),new THREE.MeshBasicMaterial({color:'#ff8a00',transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;add(m);return m});
 const tJudul=T('katanya'),tKata=T('kata instruktur'),tSiapa=T('siapa yang'),tLampu=T('lampu hazard itu'),tBegitu=T('begitu hazard'),tPeng=T('pengendara di belakang'),tUU=T('undang-undang'),tJadi=WT(I('jadi pas hujan')),tLain=T('lain kali');
 const P=(s,y,sz,bg,fg,a)=>pill(s,W/2,y,sz,bg,fg,a);
 function traffic(t,mode,{speed=1}={}){show(road,rain,...cars,...motos,...glare);rain.userData.run(t,0,-6);const on=Math.floor(t*2.6)%2==0;
  cars.forEach((c,i)=>{c.position.set(POS[i][0],0,POS[i][2]-((t*speed*2)%1)*0);c.rotation.y=Math.PI;B.lights(c,t+i*0.13,{mode:mode,head:1,tail:1})});
  motos.forEach((m,i)=>{m.position.set(MP[i][0],0,MP[i][2]);m.rotation.y=Math.PI;B.lights(m,t+i*0.2,{mode,head:1,tail:1})});
  glare.forEach((g,i)=>{g.position.set(POS[i][0],0.01,POS[i][2]+2.2);g.material.opacity=mode=='hazard'&&on?0.22:0})}
 const VBack=(f=1.3)=>look([0.2,1.7,1.8],[0,0.6,-9],f);
 const scenes=[
  {t0:0,noFlash:true,d3:(t,lt)=>{traffic(t,'hazard');VBack(lerp(1.15,1.35,ez(t/3)))}},
  {t0:tKata,d3:(t,lt)=>{traffic(t,'hazard');VBack(1.4)},ov:t=>{P('KATA INSTRUKTUR SAFETY RIDING:',520,28,C.DARK,'#fff',fin(t,tKata));if(t>T('justru')-.2)P('JUSTRU BIKIN BINGUNG',610,34,C.RED,'#fff',fin(t,T('justru')-.2))}},
  {t0:tSiapa,d3:(t,lt)=>{traffic(t,'hazard');look([4,4.5,4],[0,0.4,-8],1.4)},ov:t=>{txt('SIAPA YANG BENER?',W/2,560,66,'#fff',{a:fin(t,tSiapa)});txt('KITA CARI INTINYA!',W/2,660,74,C.YEL,{a:fin(t,T('kita cari')-.1)})}},
  {t0:tLampu,d3:(t,lt)=>{show(road,rain,stopped,tri);rain.userData.run(t,3,-3);stopped.position.set(3.0,0,-3);stopped.rotation.y=Math.PI;B.lights(stopped,t,{mode:'hazard',tail:1});tri.position.set(3.0,0.25,0.2);look([0.5,1.4,2.5],[2.6,0.5,-2.5],1.5)},ov:t=>{P('HAZARD = BAHASA DARURAT',520,32,C.YEL,'#111',fin(t,tLampu+.3));if(t>T('berhenti atau')-.2)P('BERHENTI / MOGOK',610,32,C.RED,'#fff',fin(t,T('berhenti atau')-.2))}},
  {t0:tBegitu,d3:(t,lt)=>{show(road,rain,cars[0]);rain.userData.run(t,-1.6,-3);const c=cars[0];c.position.set(-1.6,0,-3);c.rotation.y=Math.PI;const mode=t<T('jadi kamu')?'hazard':(Math.floor((t-T('jadi kamu'))/1.2)%2?'hazard':'left');B.lights(c,t,{mode,tail:1});look([-1.2,1.1,-0.2],[-1.6,0.5,-3.2],1.6)},ov:t=>{if(t>T('sein')-.2)P('SEIN KIRI & KANAN KEDIP BARENG',520,28,C.DARK,'#fff',fin(t,T('sein')-.2));if(t>T('nggak bisa')-.2)P('TANDA BELOK HILANG',610,32,C.RED,'#fff',fin(t,T('nggak bisa')-.2))}},
  {t0:tPeng,d3:(t,lt)=>{traffic(t,'hazard');show(road,rain,...cars,...motos,...glare,me);me.position.set(0.2,0,2.2);me.rotation.y=Math.PI;B.lights(me,t,{tail:1});look([0.3,2.2,5.5],[0,0.5,-6],1.35)},ov:t=>{const qs=[['BERHENTI?','berhenti,'],['BELOK?','belok,'],['JALAN TERUS?','jalan terus']];qs.forEach(([s,w],i)=>{const tt=T(w)-.15;if(t>tt)P(s,520+i*90,34,[C.RED,C.YEL,C.BLU][i],i==1?'#111':'#fff',fin(t,tt))})}},
  {t0:tUU,d3:(t,lt)=>{show(road,rain,stopped,tri);rain.userData.run(t,3,-3);stopped.position.set(3.0,0,-3);stopped.rotation.y=Math.PI;B.lights(stopped,t,{mode:'hazard',tail:1});tri.position.set(3.0,0.25,0.2);look([1.8,2.0,3.5],[2.8,0.5,-2.5],1.4)},ov:t=>{P('UU LLAJ PASAL 121',520,32,C.DARK,'#fff',fin(t,tUU));P('HAZARD: BERHENTI DARURAT',610,32,C.YEL,'#111',fin(t,T('cuma buat')-.2))}},
  {t0:tJadi,d3:(t,lt)=>{traffic(t,t<tLain?'off':'hazard');look([0.2,1.7,1.8],[0,0.6,-9],1.35)}}
 ];
 return {scenes,cardAt:tJadi-.2,card:['HUJAN DERAS: NYALAKAN LAMPU UTAMA','PELANKAN LAJU','HAZARD HANYA SAAT BERHENTI DARURAT'],hook:{lines:['HUJAN DERAS,','NYALAIN HAZARD?'],t1:tJudul},clips:[]};
}
