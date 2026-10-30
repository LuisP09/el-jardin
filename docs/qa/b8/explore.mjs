// Read-only production audit. Only fresh fictitious contexts on an isolated loopback origin.
import {chromium,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import os from 'node:os';
const actions=process.argv.includes('--actions'),smoke=process.argv.includes('--smoke'),out=`docs/qa/b8/${actions?'actions':smoke?'smoke':'evidence'}`,origin='http://127.0.0.1:4228';
await mkdir(out,{recursive:true});await mkdir('test-results',{recursive:true});
const sizes=smoke||actions?[[390,844]]:[[320,640],[390,844],[768,1024]];
const zones=smoke?[['dense',{x:850,y:340}]]:[['flowers',{x:470,y:540}],['dense',{x:850,y:340}],['clear',{x:1800,y:1400}]];
const checks=[],samples=[],visual=[],errors=[],transitions=[];
let browser,server;
function check(id,pass,details={}){checks.push({id,status:pass?'passed':'failed',...details});}
function summary(values){const v=[...values].sort((a,b)=>a-b),p=q=>v[Math.min(v.length-1,Math.ceil(v.length*q)-1)]??null;return {n:v.length,p50:p(.5),p95:p(.95),p99:p(.99),max:v.at(-1)??null,over33:v.filter(x=>x>33.34).length,over50:v.filter(x=>x>50).length};}
async function seed(page,position,day,reduced=false){
 await page.goto(`${origin}/qa/world`);await page.waitForSelector('#luci');
 await page.evaluate(({position,day,reduced})=>{const d=JSON.parse(localStorage.getItem('isis-game-v2'));Object.assign(d,{position,day,motionPaused:reduced});localStorage.setItem('isis-game-v2',JSON.stringify(d));},{position,day,reduced});
 await page.reload();await page.waitForSelector('#luci');await page.waitForFunction(()=>document.querySelector('#game-map').getAttribute('viewBox')!=='0 0 840 540');
 await expect(page.locator('#game-time')).toHaveAttribute('aria-pressed',String(day));
}
async function geometry(page){return page.evaluate(()=>{
 const map=document.querySelector('#game-map'),player=document.querySelector('#player'),r=player.getBoundingClientRect(),v=map.getBoundingClientRect(),view=map.getAttribute('viewBox').split(' ').map(Number);
 const p=player.getAttribute('transform').match(/translate\(([^ ]+) ([^)]+)\)/),point={x:+p[1],y:+p[2]};
 const visibleTrees=[...document.querySelectorAll('.tree-canopy')].filter(e=>{const b=e.getBoundingClientRect();return b.right>v.left&&b.left<v.right&&b.bottom>v.top&&b.top<v.bottom;}).length;
 const controls=[...document.querySelectorAll('.game-actions button,.direction-pad button,.game-context button,.world-tools button,.game-foot button')].filter(e=>e.getBoundingClientRect().width&&getComputedStyle(e).visibility!=='hidden').map(e=>{const b=e.getBoundingClientRect(),hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return {id:e.id||e.getAttribute('aria-label')||e.dataset.direction,width:b.width,height:b.height,disabled:e.disabled,centerReachable:!!hit&&(hit===e||e.contains(hit))};});
 return {point,viewBox:view,playerVisible:r.right>v.left&&r.left<v.right&&r.bottom>v.top&&r.top<v.bottom,mini:{x:+document.querySelector('#mini-player').getAttribute('cx'),y:+document.querySelector('#mini-player').getAttribute('cy')},visibleTrees,counts:{dom:document.querySelectorAll('*').length,svg:document.querySelector('#game-map').querySelectorAll('*').length,scenery:document.querySelector('#map-scenery').querySelectorAll('*').length,trees:document.querySelectorAll('#map-scenery .tree-canopy').length,crowns:document.querySelectorAll('.canopy-volume').length,flowers:document.querySelectorAll('#map-scenery .field-flower').length},controls,overflow:document.documentElement.scrollWidth>innerWidth};
 });}
async function sample(page,ms=1500){
 return page.evaluate(ms=>new Promise(resolve=>{
  const intervals=[],tasks=[],updates={attributes:0,childList:0,characterData:0,player:0,camera:0,mini:0,other:0};let previous=null,start=performance.now(),raf;
  const observer=new MutationObserver(records=>{for(const r of records){updates[r.type]++;const id=r.target.id;updates[id==='player'?'player':id==='game-map'?'camera':id==='mini-player'||id==='overview-player'?'mini':'other']++;}});observer.observe(document.querySelector('#game-root'),{attributes:true,childList:true,subtree:true,characterData:true});
  let po;const supported=PerformanceObserver.supportedEntryTypes.includes('longtask');if(supported){po=new PerformanceObserver(list=>{for(const e of list.getEntries())tasks.push({start:e.startTime-start,duration:e.duration});});po.observe({type:'longtask'});}
  function frame(t){if(previous!==null)intervals.push(t-previous);previous=t;raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);
  setTimeout(()=>{cancelAnimationFrame(raf);observer.disconnect();if(po){for(const e of po.takeRecords())tasks.push({start:e.startTime-start,duration:e.duration});po.disconnect();}resolve({intervals,tasks,longTasksSupported:supported,updates,elapsed:performance.now()-start,visibility:document.visibilityState});},ms);
 }),ms);
}
async function measure(page,meta,moving){
 const before=await geometry(page);let result;
 if(moving){const b=page.getByRole('button',{name:'Caminar a la derecha',exact:true});await b.hover();await page.mouse.down();try{result=await sample(page);}finally{await page.mouse.up();}}
 else result=await sample(page);
 const after=await geometry(page);samples.push({...meta,state:moving?'moving':'idle',before,after,...result,rafIntervalMs:summary(result.intervals),longTaskMs:summary(result.tasks.map(t=>t.duration))});
 check('player-and-minimap',after.playerVisible&&Math.hypot(after.mini.x-after.point.x,after.mini.y-after.point.y)<=11,{...meta,state:moving?'moving':'idle'});
 if(moving)check('movement-camera',after.point.x>before.point.x+10&&after.viewBox[0]!==before.viewBox[0],meta);
 return after;
}
async function screenshot(page,name){await page.screenshot({path:`${out}/${name}.png`});}
async function interactions(page,width){
 await page.emulateMedia({reducedMotion:'no-preference'});await seed(page,{x:780,y:370},true);
 await page.locator('#game-interact').click();await expect(page.locator('#gardening-dialog')).toBeVisible();
 check('garden-opens-near-crowns',true,{width});await expect(page.locator('.game-stage')).toHaveClass(/scene-paused/);await expect(page.locator('.tree-canopy').first()).toHaveCSS('animation-play-state','paused');
 const slot=page.locator('.garden-slot').nth(1);await page.locator('[data-garden-tool="sunflower"]').click();await slot.click();await page.locator('[data-garden-tool="water"]').click();await slot.click();await slot.click();await expect(slot).toHaveAttribute('data-stage','3');
 const count=await slot.locator('.flower-stem').evaluate(e=>e.querySelectorAll('*').length+1);check('refined-sunflower',count===29,{width,count});await screenshot(page,`${width}-flower-dialog-day`);await page.keyboard.press('Escape');
 await page.locator('#game-time').click();await page.waitForTimeout(1800);await page.locator('#game-interact').click();await screenshot(page,`${width}-flower-dialog-night`);await page.keyboard.press('Escape');
 await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Ajustes',exact:true}).click();await page.locator('#motion-toggle').click();await expect(page.locator('html')).toHaveClass(/motion-muted/);await page.locator('#close-backpack').click();await expect(page.locator('.tree-canopy').first()).toHaveCSS('animation-name','none');check('pause-and-motion-toggle',true,{width});
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('#motion-toggle')).toBeDisabled();await expect(page.locator('.tree-canopy').first()).toHaveCSS('animation-name','none');check('system-reduced-motion',true,{width});check('reduced-transition-duration',(await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).transitionDuration))==='0s',{width});
 await seed(page,{x:900,y:490},false,true);const oldView=await page.locator('#game-map').getAttribute('viewBox');await page.locator('#world-zoom').click();await expect(page.locator('#game-map')).not.toHaveAttribute('viewBox',oldView);
 const target={x:1190,y:670};const click=await page.locator('#game-map').evaluate((e,p)=>{const c=e.createSVGPoint();c.x=p.x;c.y=p.y;const q=c.matrixTransform(e.getScreenCTM());return {x:q.x,y:q.y};},target);
 const hit=await page.evaluate(p=>{const e=document.elementFromPoint(p.x,p.y);return !!e&&!!e.closest('#game-map');},click);check('pond-target-visible',hit,{width,click});if(!hit)throw Error('QA target is outside visible map');await page.evaluate(()=>document.querySelector('#game-map').addEventListener('click',e=>{const map=document.querySelector('#game-map'),p=map.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(map.getScreenCTM().inverse());window.__b8Tap={x:q.x,y:q.y};},{once:true,capture:true}));await page.mouse.click(click.x,click.y);const expected=await page.evaluate(async()=>{const {walkablePoint}=await import('/world-layout.js');return walkablePoint(window.__b8Tap);});
 const path=[];for(let i=0;i<70;i++){const g=await geometry(page);path.push(g.point);if(Math.hypot(g.point.x-expected.x,g.point.y-expected.y)<3)break;await page.waitForTimeout(100);}
 const last=path.at(-1),dry=path.every(p=>Math.hypot((p.x-1080)/174,(p.y-590)/96)>=.98);check('pond-detour',Math.hypot(last.x-expected.x,last.y-expected.y)<3&&dry,{width,requested:target,expected,last,path,dry});await screenshot(page,`${width}-pond-detour`);
 await seed(page,{x:2780,y:1100},false,true);const right=page.getByRole('button',{name:'Caminar a la derecha',exact:true});await right.hover();await page.mouse.down();await page.waitForTimeout(700);await page.mouse.up();const boundary=await geometry(page);check('river-boundary',boundary.point.x>=2790&&boundary.point.x<=2800.01,{width,point:boundary.point});
}
try{
 server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4228'],{windowsHide:true,stdio:'pipe'});
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('QA server unavailable')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('QA server exited/port occupied'));});server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();
 for(const [width,height]of sizes){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width<=390,hasTouch:width<=390,reducedMotion:'no-preference',locale:'es-MX',timezoneId:'America/Mexico_City',serviceWorkers:'block'});
  await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
  const page=await context.newPage();page.on('pageerror',e=>errors.push({width,type:'pageerror',name:e.name}));page.on('console',m=>{if(m.type()==='error')errors.push({width,type:'console-error'});});page.on('requestfailed',r=>errors.push({width,type:'requestfailed',path:new URL(r.url()).pathname}));page.on('response',r=>{if(r.status()>=400)errors.push({width,type:'http',path:new URL(r.url()).pathname,status:r.status()});});
  await page.addInitScript(()=>window.addEventListener('unhandledrejection',()=>{window.__b8Rejection=true;}));
  for(const [zone,position]of (actions?[]:zones))for(const day of (smoke?[true]:[true,false])){
   for(let run=0;run<(smoke?1:3);run++){
    await seed(page,position,day);await page.waitForTimeout(smoke?400:1800);
    const meta={width,height,zone,day,run,reduced:false},g=await measure(page,meta,false);
    if(run===0){visual.push({meta,geometry:g});await screenshot(page,`${width}-${zone}-${day?'day':'night'}-idle`);}
    await measure(page,meta,true);if(run===0)await screenshot(page,`${width}-${zone}-${day?'day':'night'}-moving`);
    if(await page.evaluate(()=>!!window.__b8Rejection))errors.push({width,type:'unhandledrejection'});
   }
   console.log(`B8 ${width} ${zone} ${day?'day':'night'}: sampled`);
  }
  if(!smoke&&!actions){
   for(const day of [true,false]){await page.emulateMedia({reducedMotion:'reduce'});for(let run=0;run<3;run++){await seed(page,{x:850,y:340},day,true);await page.waitForTimeout(1800);const meta={width,height,zone:'dense',day,run,reduced:true};await measure(page,meta,false);if(run===0)await screenshot(page,`${width}-dense-${day?'day':'night'}-reduced`);await measure(page,meta,true);}}
   await page.emulateMedia({reducedMotion:'no-preference'});await seed(page,{x:850,y:340},true);
   await page.evaluate(()=>{window.__b8Stops=[];const n=document.querySelector('#leaf-deep stop');window.__b8Observer=new MutationObserver(()=>window.__b8Stops.push(n.getAttribute('stop-color')));window.__b8Observer.observe(n,{attributes:true});});
   const beforeColor=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor);await page.locator('#game-time').click();await page.waitForTimeout(800);const midColor=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor);await screenshot(page,`${width}-transition`);await page.waitForTimeout(1000);const afterColor=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor);
   transitions.push({width,beforeColor,midColor,afterColor,dayToNight:await page.locator('#game-time').getAttribute('aria-pressed'),observedStops:await page.evaluate(()=>{window.__b8Observer.disconnect();return window.__b8Stops;})});
   await interactions(page,width);
  }
  if(actions)await interactions(page,width);
  await context.close();await writeFile('test-results/p3b8-progress.json',JSON.stringify({checks,samples,visual,transitions,errors},null,2));console.log(`B8 viewport ${width}: completed`);
 }
 if(!smoke&&!actions)for(const [width,height]of [[844,390],[1280,800]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',serviceWorkers:'block'});await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));const page=await context.newPage();page.on('pageerror',e=>errors.push({width,type:'pageerror',name:e.name}));
  for(const day of [true,false]){await seed(page,{x:470,y:540},day,true);const g=await geometry(page);visual.push({meta:{width,height,zone:'responsive',day,reduced:true},geometry:g});check('responsive-overflow',!g.overflow,{width,height,day});await screenshot(page,`${width}-responsive-${day?'day':'night'}`);}await context.close();
 }
 check('browser-errors',errors.length===0,{count:errors.length});
 const report={conditions:{date:'2026-10-29',platform:os.platform(),release:os.release(),node:process.version,browser:browser.version(),origin,build:'9e147d633208087e',smoke,cpuThrottle:'none',headless:true,deviceScaleFactor:1,sampleMs:1500,settleMs:smoke?400:1800,repetitions:smoke?1:3,fonts:'offline fallback',serviceWorkers:'blocked',metric:'requestAnimationFrame callback intervals, NOT GPU/presented-frame time',observer:'MutationObserver and PerformanceObserver(longtask); instrumentation overhead included'},checks,samples,visual,transitions,errors};
 await writeFile(`${out}/results.json`,JSON.stringify(report,null,2));console.log(JSON.stringify({checks:checks.length,failed:checks.filter(c=>c.status==='failed'),samples:samples.length,errors}));
}catch(error){await writeFile(`${out}/partial.json`,JSON.stringify({checks,samples,visual,transitions,errors,fatal:{name:error.name}},null,2));throw error;}finally{await browser?.close();server?.kill();}
