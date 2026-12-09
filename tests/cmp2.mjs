import {chromium} from 'playwright';
import fs from 'fs';import {PNG} from 'pngjs';import pixelmatch from 'pixelmatch';
const sites={orig:'https://second-birthday-mobile-sable.vercel.app/',new:'http://localhost:4173/'};
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
for(const [k,u] of Object.entries(sites)){
  const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await c.newPage();
  p.on('pageerror',e=>console.log(k,'PAGEERR',e.message.slice(0,200)));
  await p.goto(u,{waitUntil:'networkidle'});
  const f=p.frameLocator('iframe[title="Birthday Reveal"]');
  await p.waitForTimeout(800);await p.screenshot({path:`shots/cmp/${k}-s1a.png`});
  await p.waitForTimeout(5000);await p.screenshot({path:`shots/cmp/${k}-s1b.png`});
  await f.locator('#triggerBtn').click({force:true});
  await p.waitForTimeout(1500);await p.screenshot({path:`shots/cmp/${k}-s1c.png`});
  await p.waitForTimeout(6000);await p.screenshot({path:`shots/cmp/${k}-s1d.png`});
  await f.locator('#playPauseBtn').click({force:true}).catch(()=>{});
  await p.evaluate(()=>document.getElementById('section-6').scrollIntoView());
  await p.waitForTimeout(9000);await p.screenshot({path:`shots/cmp/${k}-s6.png`});
  await c.close();
}
await b.close();
for(const n of ['s1a','s1b','s1c','s1d','s6']){
  const a=PNG.sync.read(fs.readFileSync(`shots/cmp/orig-${n}.png`)),m=PNG.sync.read(fs.readFileSync(`shots/cmp/new-${n}.png`));
  const d=new PNG({width:a.width,height:a.height});
  console.log(n,(pixelmatch(a.data,m.data,d.data,a.width,a.height,{threshold:.15})/(a.width*a.height)*100).toFixed(2)+'%');
  fs.writeFileSync(`shots/cmp/diff-${n}.png`,PNG.sync.write(d));
}
