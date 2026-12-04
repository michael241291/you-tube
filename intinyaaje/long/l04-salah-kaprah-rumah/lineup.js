// barisan 5 benda (dipakai bab 0 & 6)
export function lineup(K,L){const {THREE,add}=K;const g=add(new THREE.Group());
 const table=new THREE.Mesh(new THREE.BoxGeometry(4.6,0.08,0.9),L.M('#8b6a4c',.6));table.position.y=0.76;table.receiveShadow=true;table.castShadow=true;g.add(table);
 for(const x of [-2.1,2.1])for(const z of [-0.35,0.35]){const leg=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.76,0.06),L.M('#6b4f37'));leg.position.set(x,0.38,z);g.add(leg)}
 const items=[];const slot=x=>{const s=new THREE.Group();s.position.set(x,0.8,0);g.add(s);items.push(s);return s};
 {const s=slot(-1.8);const st=L.stove();st.scale.setScalar(0.8);s.add(st);const w=L.wok();w.scale.setScalar(0.9);w.position.set(0.14,0.1,0);s.add(w)}
 {const s=slot(-0.9);const t=L.lpg();s.add(t)}
 {const s=slot(0);const a=L.tPlug(),b=L.tPlug(),c=L.tPlug();a.position.y=0.06;b.position.set(0,0.06,0.11);c.position.set(0.11,0.06,0.11);s.add(a,b,c);const p=L.plug();p.position.set(0,0.06,0.21);s.add(p);s.scale.setScalar(1.6)}
 {const s=slot(0.9);const b1=L.bottle('#ffffff','#1e6fd9',0.34),b2=L.bottle('#ff7fb0','#7a1f45',0.3);b1.position.x=-0.1;b2.position.x=0.1;s.add(b1,b2)}
 {const s=slot(1.85);const gs=L.genset();gs.scale.setScalar(0.75);gs.rotation.y=-0.4;s.add(gs)}
 const fire=L.fireFx(120);g.userData={items,fire};return g}
