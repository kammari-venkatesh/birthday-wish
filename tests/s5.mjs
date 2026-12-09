import {chromium} from 'playwright';
const [,, name, url]=process.argv;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const p=await c.newPage();
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(6000);
await p.evaluate(()=>document.getElementById('section-5').scrollIntoView());await p.waitForTimeout(3000);
let hit=null;
outer:for(let y=60;y<780;y+=40)for(let x=20;x<370;x+=40){
  await p.mouse.click(x,y);await p.waitForTimeout(120);
  if(await p.locator('#section-5 div.fixed.inset-0').count()){hit=[x,y];break outer;}
}
console.log(name,'modal hit',hit);
if(hit){
 console.log(name,'title',await p.locator('#section-5 h3').innerText());
 await p.screenshot({path:`shots/s5modal-${name}.png`});
 await p.locator('button[aria-label="Favorite"]').click();
 await p.locator('button[aria-label="Close modal"]').click();await p.waitForTimeout(400);
 console.log(name,'closed',await p.locator('#section-5 div.fixed.inset-0').count()===0);
}
await b.close();
