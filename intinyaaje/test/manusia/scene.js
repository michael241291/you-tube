import {makeHumans} from '/engine3d/human.js';
export default async function(K){const {THREE,S,cam,sun}=K;const Hm=await makeHumans(K);
 K.R.toneMapping=THREE.ACESFilmicToneMapping;K.R.toneMappingExposure=1.0;S.background=new THREE.Color('#8fa7b3');S.environmentIntensity=.55;
 sun.position.set(2.2,4,3.5);sun.intensity=2.6;Object.assign(sun.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:.5,far:12});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.006;
 const rim=new THREE.DirectionalLight('#ffd9b0',1.6);rim.position.set(-3,2.6,-2.5);S.add(rim);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshStandardMaterial({color:'#9aa5a8',roughness:.8}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const a=Hm.person({g:'f',top:'daster',topCol:'#1f6f78',topPat:'batik',topP1:'#f2dcb0',topP2:'#e0793a',hair:'long'});const b=Hm.person({g:'m',top:'tshirt',topCol:'#e8e4da',bottom:'shorts',botCol:'#40506b',height:1.05,beard:true,topPat:'garis',topP1:'#3f6fa0'});const d=Hm.person({g:'f',top:'tshirt',topCol:'#e9b44c',bottom:'pants',hair:'bun'}),c=Hm.person({g:'f',top:'kemeja',topCol:'#c9a0a8',bottom:'rok',botCol:'#4a3f55',hair:'hijab',hijabCol:'#e7d9cf',skin:'langsat',shoe:'shoe'});
 const P=[a,b,c,d];P.forEach(p=>S.add(p.g));const ex=['normal','senang','kaget','takut','marah','bingung'];
 const cm=(x,y,z,tx,ty,tz,f)=>{cam.fov=f;cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix()};
 return {scenes:[{t0:0,d3:(t)=>{const m=Math.floor(t/7),e=Math.floor(t%7);P.forEach((p,i)=>{p.g.visible=true;p.g.position.x=(i-1.5)*.60;p.rest();p.expr(ex[e%6]);p.gaze(m<4?.45:0,.1);p.update(1.6,true)});
   if(m<4){P.forEach((p,i)=>{p.g.visible=i===m;p.g.position.x=0});cm(.30,1.60,1.5,0,1.52,0,20)}else{b.walk(.3);a.arm('L',[.5,-.6,.5],[-.3,.7,.6]);c.arm('R',[.3,-1,.3],[.1,.1,1]);cm(.3,1.25,5.6,0,.80,0,27)}}}],card:['','',''],cardAt:1e9}}
