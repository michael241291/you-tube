import {makeLib} from '../lib.js';import {lineup} from '../lineup.js';
export default async function(K){
 const {THREE,S,sun,show,look,X,W,H}=K;const L=makeLib(K);
 S.background=new THREE.Color('#1b2029');sun.position.set(1.5,4,3);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-2,near:0.5,far:12});
 const room=L.room({wall:'#3a3f4a',floorC:'#2c3038',win:false});const lu=lineup(K,L);const {items,fire}=lu.userData;
 const scenes=[{t0:0,d3:(t)=>{show(room,lu,fire);fire.userData.run(t,{pos:[-1.66,0.98,0],k:1.3,h:0.55,r:0.1});items.forEach((s,i)=>{s.scale.setScalar((i===2?1.6:1)*1.25);s.position.y=0.8});look([0.2,1.55,3.0],[0.1,0.95,0],1.0)},ov:()=>{X.clearRect(0,0,W,H)}}];
 return {scenes,clips:[]};
}
