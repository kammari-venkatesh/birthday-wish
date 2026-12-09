import {chromium} from 'playwright';
import fs from 'fs';
import {PNG} from 'pngjs';
import pixelmatch from 'pixelmatch';
const sites={orig:'https://second-birthday-mobile-sable.vercel.app/',new:'http://localhost:4173/'};
const W=+process.argv[2]||390,H=+process.argv[3]||844;
fs.mkdirSync('shots/cmp',{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
for(const [k,u] of Object.entries(sites)){
  const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await c.newPage();
  p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(k,m.type(),m.text().slice(0,140))});
  p.on('pageerror',e=>console.log(k,'PAGEERR',e.message.slice(0,200)));
  await p.goto(u,{waitUntil:'networkidle'});await p.waitForTimeout(3000);
  for(let i=2;i<=5;i++){
    await p.evaluate(i=>document.getElementById('section-'+i).scrollIntoView(),i);
    await p.waitForTimeout(2500);
    await p.screenshot({path:`shots/cmp/${k}-s${i}.png`});
  }
  await c.close();
}
await b.close();
for(let i=2;i<=5;i++){
  const a=PNG.sync.read(fs.readFileSync(`shots/cmp/orig-s${i}.png`)),n=PNG.sync.read(fs.readFileSync(`shots/cmp/new-s${i}.png`));
  const d=new PNG({width:a.width,height:a.height});
  const m=pixelmatch(a.data,n.data,d.data,a.width,a.height,{threshold:.15});
  fs.writeFileSync(`shots/cmp/diff-s${i}.png`,PNG.sync.write(d));
  console.log(`section ${i}: ${(m/(a.width*a.height)*100).toFixed(2)}% pixels differ`);
}
