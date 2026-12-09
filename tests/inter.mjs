import {chromium} from 'playwright';
import fs from 'fs';
const [,, name, url]=process.argv;
const D=`shots/i/${name}`;fs.mkdirSync(D,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const p=await c.newPage();
p.on('pageerror',e=>console.log(name,'PAGEERR',e.message.slice(0,200)));
const log=(...a)=>console.log(name,...a);
const shot=async n=>{await p.waitForTimeout(700);await p.screenshot({path:`${D}/${n}.png`});};
const go=async i=>{await p.evaluate(i=>document.getElementById('section-'+i).scrollIntoView(),i);await p.waitForTimeout(1500);};
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(6500);
// S1
const f=p.frameLocator('iframe[title="Birthday Reveal"]');
await f.locator('#triggerBtn').tap({force:true});await p.waitForTimeout(7000);
log('S1 player visible',await f.locator('#musicPlayer').getAttribute('class'));
await f.locator('#playPauseBtn').tap();await p.waitForTimeout(500);log('S1 after pause',await f.locator('#musicPlayer').getAttribute('class'));
await f.locator('#playPauseBtn').tap();await p.waitForTimeout(500);log('S1 after play',await f.locator('#musicPlayer').getAttribute('class'));
await f.locator('#seek').evaluate(e=>{e.value=50;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))});
await shot('s1-player');
// S2 drag marquee
await go(2);const box={x:100,y:430};
await p.touchscreen.tap(box.x,box.y);
await p.mouse.move(100,430);await p.mouse.down();await p.mouse.move(250,400,{steps:8});await p.mouse.up();await shot('s2-drag');
// S3 notes
await go(3);
const notes=p.locator('#section-3 .fn-root > div');log('S3 flying notes',await notes.count());
let opened=false;
for(let t=0;t<30&&!opened;t++){
  const n=await notes.count();
  for(let i=0;i<n;i++){const bb=await notes.nth(i).boundingBox();if(bb&&bb.width>0){const op=await notes.nth(i).evaluate(e=>getComputedStyle(e).opacity);if(+op>0.9){await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(600);if(await p.locator('.fn-card').count()){opened=true;break;}}}}
  await p.waitForTimeout(300);
}
log('S3 note modal opened',opened);
if(opened){log('S3 note text',(await p.locator('.fn-card p').innerText()).slice(0,60));await shot('s3-note-open');await p.locator('.fn-card button').tap();await p.waitForTimeout(800);log('S3 modal closed',await p.locator('.fn-card').count()===0);}
// card drag
await p.mouse.move(60,120);await p.mouse.down();await p.mouse.move(200,300,{steps:8});await p.mouse.up();await shot('s3-card-dragged');
// S4 book
await go(4);
const cnt=()=>p.locator('#section-4 span.font-mono').innerText();
log('S4 counter',await cnt());
await p.getByLabel('Next Page').tap();await p.waitForTimeout(1200);log('S4 next ->',await cnt());await shot('s4-next');
await p.getByLabel('Next Page').tap();await p.waitForTimeout(1200);log('S4 next ->',await cnt());
await p.getByLabel('Previous Page').tap();await p.waitForTimeout(1200);log('S4 prev ->',await cnt());
// swipe flip
await p.mouse.move(300,420);await p.mouse.down();await p.mouse.move(60,420,{steps:10});await p.mouse.up();await p.waitForTimeout(1200);log('S4 swipe ->',await cnt());await shot('s4-swipe');
// S5
await go(5);
await p.waitForTimeout(2000);
const errs=[];
let modal=false;
for(const [x,y] of [[100,500],[360,300],[100,200],[200,420],[300,600],[100,700]]){await p.touchscreen.tap(x,y);await p.waitForTimeout(500);if(await p.locator('#section-5 div.fixed.inset-0').count()){modal=true;break;}}
log('S5 modal opened',modal);
if(modal){log('S5 modal title',await p.locator('#section-5 h3').innerText());await shot('s5-modal');
 await p.locator('#section-5 button[aria-label="Favorite"]').tap();await shot('s5-fav');
 await p.locator('#section-5 button[aria-label="Close modal"]').tap();await p.waitForTimeout(500);log('S5 modal closed',await p.locator('#section-5 div.fixed.inset-0').count()===0);}
await p.mouse.move(200,400);await p.mouse.down();await p.mouse.move(80,380,{steps:10});await p.mouse.up();await shot('s5-rotated');
await p.getByLabel('Scroll to previous section').tap();await p.waitForTimeout(1500);log('S5 prev arrow ->',await p.evaluate(()=>Math.round(document.getElementById('main-scroll-container').scrollTop/innerHeight)));
await go(5);await p.getByLabel('Scroll to next section').first().tap();await p.waitForTimeout(1800);log('S5 next arrow ->',await p.evaluate(()=>Math.round(document.getElementById('main-scroll-container').scrollTop/innerHeight)));
// S6
await p.waitForTimeout(10000);await shot('s6-final');
const f6=p.frameLocator('iframe[title="Birthday Finale Message"]');
log('S6 bubbles',await f6.locator('.bubble').count(),'receipt',await f6.locator('.receipt').count(),'tapback',await f6.locator('.tapback').count(),'replay visible',await f6.locator('#replay').isVisible());
await b.close();
