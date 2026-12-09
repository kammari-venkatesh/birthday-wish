import {chromium} from 'playwright';
import fs from 'fs';
const mobile=process.argv[2]!=='desktop';
const D=`shots/open-${mobile?'m':'d'}`;fs.mkdirSync(D,{recursive:true});
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:800}});
const p=await c.newPage();
p.on('pageerror',e=>console.log('PAGEERR',e.message));
const t0=Date.now();
const f=p.frameLocator('iframe[title="Birthday Reveal"]');
await p.goto('http://localhost:4173/',{waitUntil:'commit'});
const marks=[150,700,1200,1500,1900,2300,2700,3300,4200,5500,7000];
const st=()=>p.evaluate(()=>({curtain:!!document.querySelector('.showtime-root'),state:window.__curtainState||'closed',sc:document.getElementById('main-scroll-container')?.scrollTop,hint:(()=>{try{const h=document.querySelector('iframe').contentDocument.getElementById('pressPrompt');return h?`${h.textContent.trim().replace(/\s+/g,' ')}|op=${(+getComputedStyle(h).opacity).toFixed(2)}`:null}catch(e){return 'x'}})()}));
let i=0;
for(const m of marks){
  const wait=m-(Date.now()-t0); if(wait>0) await p.waitForTimeout(wait);
  await p.screenshot({path:`${D}/t${String(m).padStart(4,'0')}.png`});
  console.log(m,JSON.stringify(await st()));
  if(m===1900){ // try to scroll while opening
    await p.mouse.wheel(0,600).catch(()=>{});await p.waitForTimeout(100);console.log('  scroll attempt during opening -> scrollTop',(await st()).sc);
  }
}
// tap hint
if(mobile) await f.locator('#pressPrompt').tap(); else await f.locator('#pressPrompt').click();
await p.waitForTimeout(400);console.log('after tap hint op',await p.evaluate(()=>(+getComputedStyle(document.querySelector('iframe').contentDocument.getElementById('pressPrompt')).opacity).toFixed(2)));
await p.screenshot({path:`${D}/tap.png`});
await p.waitForTimeout(6000);await p.screenshot({path:`${D}/revealed.png`});
console.log('revealed watermark',await f.locator('#watermark').innerText());
// scroll on
await p.evaluate(()=>document.getElementById('main-scroll-container').scrollBy({top:innerHeight,behavior:'instant'}));await p.waitForTimeout(800);
console.log('scrolled to',await p.evaluate(()=>document.getElementById('main-scroll-container').scrollTop));
await b.close();
