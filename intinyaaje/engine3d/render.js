// node engine3d/render.js <ep-dir relatif intinyaaje> [stills t1,t2]  (server: python3 -m http.server 8770 di folder intinyaaje)
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),path=require('path');
(async()=>{const [ep,stills]=process.argv.slice(2);const out=path.join(__dirname,'..',ep,stills?'st':'fr');fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const K=stills?1:2;let N=0,meta=null;
 await Promise.all([...Array(K)].map(async(_,w)=>{const LAND=process.env.LAND==='1';const p=await b.newPage({viewport:LAND?{width:1920,height:1080}:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('E',e.message,(e.stack||'').split('\n')[1]);if(process.argv[3])process.exit(1)});p.on('console',m=>{if(m.type()==='error')console.log('C',m.text())});
  await p.goto(`http://127.0.0.1:8770/engine3d/page.html?ep=${ep}${LAND?'&land=1':''}${process.env.FX?'&fx='+process.env.FX:''}`);await p.waitForFunction(()=>window.ready,null,{timeout:240000});
  const END=await p.evaluate(()=>window.END);N=Math.ceil(END*30);if(w==0)meta=await p.evaluate(()=>({END:window.END,CLIPS:window.CLIPS}));
  const list=stills?stills.split(',').map(Number):[...Array(N).keys()].filter(f=>f%K===w&&f>=(+process.env.FROM||0)&&f<=(+process.env.TO||1e9));
  for(const f of list){const t=stills?f:f/30;if(process.env.RESUME&&!stills){const q=path.join(out,`f_${String(f).padStart(5,'0')}.jpg`);if(fs.existsSync(q)&&fs.statSync(q).size>5000)continue}await p.evaluate(t=>window.render(t),t);if(!stills&&process.env.JPG)await p.screenshot({path:path.join(out,`f_${String(f).padStart(5,'0')}.jpg`),type:'jpeg',quality:95});else await p.screenshot({path:path.join(out,stills?`s_${t}.png`:`f_${String(f).padStart(5,'0')}.png`),omitBackground:true})}}));
 fs.writeFileSync(path.join(__dirname,'..',ep,'meta.json'),JSON.stringify(meta));
 await b.close();console.log('done',N)})();
