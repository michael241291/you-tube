// l05 thumbnail: Whoosh vs Argo berdampingan
import {makeLib} from '../lib.js';
export default async function(K){
 const {show,look}=K;const L=makeLib(K),B=L.B,Bk=L.Bk;
 const tr=L.track(1.067,200,60),tw=L.track(1.435,200,60);tr.position.x=3.2;tw.position.x=-3.2;
 const argo=L.trainSet(3),wh=L.whoosh(3);argo.position.set(3.2,0,-6);wh.position.set(-3.2,0,4);const hl=L.hills(14,0,-60,120);
 return {scenes:[{t0:0,noFlash:true,d3:(t)=>{B.day();show(B.skySun,B.cloudsG,tr,tw,argo,wh,hl);look([1.5,2.6,14],[0,1.6,-2],1.0)}}],capStyle:'none',clips:[]};
}
