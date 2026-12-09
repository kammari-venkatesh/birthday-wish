import {chromium} from 'playwright';
import fs from 'fs';
const [,, name, url]=process.argv;
fs.mkdirSync(`shots/j/${name}`,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const p=await c.newPage();
p.on('pageerror',e=>console.log(name,'PAGEERR',e.message.slice(0,200)));
p.on('console',m=>{if(m.type()==='error')console.log(name,'CONSOLE',m.text().slice(0,160))});
const shot=async n=>{await p.screenshot({path:`shots/j/${name}/${n}.png`});};
const st=()=>p.evaluate(()=>{const m=document.getElementById('main-scroll-container');return m?Math.round(m.scrollTop/innerHeight*100)/100:'no-main'});
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
console.log(name,'initial section idx',await st());
await shot('01-intro');
await p.waitForTimeout(5500);await shot('02-hero-before-burn');
const f=p.frameLocator('iframe[title="Birthday Reveal"]');
await f.locator('#triggerBtn').tap({force:true});await p.waitForTimeout(8000);await shot('03-after-burn');
// swipe through all sections with real touch gestures via CDP
const cdp=await c.newCDPSession(p);
async function swipe(dy,x=195,y0=600){
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y:y0}]});
  for(let i=1;i<=10;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y0+dy*i/10}]});await p.waitForTimeout(16);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await p.waitForTimeout(1800);
}
for(let i=0;i<5;i++){
  // swipe on the page margin region (outside iframe: use hero region) -- try on main container
  await swipe(-500,195,700);
  console.log(name,'after swipe',i+1,'section',await st());
  await shot(`10-swipe-${i+1}`);
}
await b.close();
