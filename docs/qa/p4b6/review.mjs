// B6: bounded acceptance evidence of the unchanged real QA activity.
import {chromium,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const edge=process.argv.includes('--edge'),channel=edge?'edge':'shell',origin='http://127.0.0.1:4370';
const R='[data-clear-wings-root]',D='#phase-two-dialog',out='docs/qa/p4b6';
const result={date:new Date().toISOString(),channel,checks:[],captures:[],errors:[],humanApproval:'pending explicit human response',physicalAndroid:'not executed',performance:'No FPS or device measurement; no clock/animation overrides'};
let server,browser;
async function check(name,fn){try{const detail=await fn();result.checks.push({name,passed:true,detail});}catch(error){result.checks.push({name,passed:false,error:error.message.slice(0,800)});throw error;}}
const phase=(p,s)=>expect(p.locator(R)).toHaveAttribute('data-phase',s);
async function open(p){await p.locator('#qa-clear-wings').click();await phase(p,'idle');await expect(p.locator('#close-phase-two')).toBeFocused();await p.evaluate(()=>{window.__b6Before=JSON.stringify({...localStorage});window.__b6Writes=[];});}
async function unchanged(p){expect(await p.evaluate(()=>JSON.stringify({...localStorage})===window.__b6Before)).toBe(true);expect(await p.evaluate(()=>window.__b6Writes)).toEqual([]);}
async function close(p,escape=false){if(escape)await p.keyboard.press('Escape');else await p.locator('#close-phase-two').click();await expect(p.locator(D)).not.toBeVisible();await expect(p.locator('#qa-clear-wings')).toBeFocused();await expect(p.locator('#tab-settings')).toHaveAttribute('aria-selected','true');await unchanged(p);}
async function metrics(p){return p.locator(D).evaluate(d=>{const root=d.querySelector('[data-clear-wings-root]'),close=d.querySelector('#close-phase-two'),h=d.querySelector('h2'),box=n=>{const r=n.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height};},a=box(close),b=box(h);return{viewport:{w:innerWidth,h:innerHeight},phase:root.dataset.phase,selected:root.dataset.selected,close:{...a,label:close.getAttribute('aria-label')},headingOverlap:a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y,overflow:d.scrollWidth>d.clientWidth+1||root.scrollWidth>root.clientWidth+1,fly:box(root.querySelector('[data-cw-fly]')),scene:box(root.querySelector('.cw-scene')),svg:[...root.querySelectorAll('*')].filter(n=>n.namespaceURI==='http://www.w3.org/2000/svg').length,dom:root.querySelectorAll('*').length,filters:root.querySelectorAll('filter').length,fonts:['.cw-intro','.cw-status','.cw-note','.cw-flowers button','.cw-actions button'].map(selector=>{const n=root.querySelector(selector),s=getComputedStyle(n);return{selector,font:s.fontSize,color:s.color,background:s.backgroundColor,backgroundImage:s.backgroundImage};})};});}
async function shot(p,file){if(edge)return;await p.locator('#phase-two-body').evaluate(n=>n.scrollTop=0);const m=await metrics(p);await p.screenshot({path:`${out}/evidence/${file}`});result.captures.push({file,...m});}
function ratio(a,b){const light=hex=>{const rgb=hex.match(/[0-9a-f]{2}/gi).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};const x=light(a),y=light(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
try{
 await mkdir(`${out}/evidence`,{recursive:true});await mkdir(`${out}/${channel}`,{recursive:true});
 server=spawn('python',['-u','-X','utf8',`${out}/serve.py`,'--port','4370'],{windowsHide:true,stdio:'pipe'});
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('review server timeout')),10000);server.on('error',reject);server.on('exit',()=>reject(Error('review server exited')));server.stdout.on('data',data=>{if(data.toString().includes('http://127.0.0.1:4370')){clearTimeout(t);resolve();}});});
 browser=await chromium.launch(edge?{channel:'msedge',headless:false}:{});result.browser=browser.version();
 const context=await browser.newContext({viewport:{width:390,height:844},locale:'es-MX',timezoneId:'America/Mexico_City',deviceScaleFactor:1,hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'no-preference'});
 await context.route('https://fonts.googleapis.com/**',route=>route.fulfill({contentType:'text/css',body:''}));
 const p=await context.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>result.errors.push({type:'pageerror',name:e.name}));p.on('crash',()=>result.errors.push({type:'crash'}));p.on('console',m=>{if(m.type()==='error')result.errors.push({type:'console-error'});});
 await p.goto(origin+'/revision/iniciar');await expect(p.locator('#luci')).toHaveCount(1);await p.locator('#game-menu').click();await p.locator('#tab-settings').click();
 await p.evaluate(()=>{window.__b6Writes=[];const real=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){window.__b6Writes.push(k);return real.call(this,k,v);};});
 await check('native itinerary, focus, retarget and return',async()=>{
  await open(p);await expect(p.locator('#close-phase-two')).toHaveAttribute('aria-label','Volver a Ajustes');
  await p.locator(R).evaluate(n=>{window.__b6Retarget=[];n.addEventListener('click',e=>{if(e.target.closest('[data-select="daisy"]'))window.__b6Retarget.push({before:n.dataset.basePhase,selected:n.dataset.selected});},{capture:true});});
  await p.locator('[data-select="sunflower"]').tap();await phase(p,'selected');await shot(p,'390-selected.png');
  await p.locator('[data-invite]').tap();await expect(p.locator('[data-select="sunflower"]')).toBeFocused();await phase(p,'approaching');await p.locator('[data-select="daisy"]').tap();
  const retarget=await p.evaluate(()=>window.__b6Retarget);expect(retarget.at(-1).before).toBe('approaching');await phase(p,'perched');await expect(p.locator('[data-select="daisy"]')).toHaveAttribute('aria-pressed','true');await shot(p,'390-perched.png');
  await p.locator('[data-observe]').tap();await phase(p,'observing');await p.locator('[data-reset]').tap();await phase(p,'idle');await expect(p.locator('[data-reset]')).toBeFocused();
  await p.locator('[data-select="sunflower"]').tap();await p.locator('[data-invite]').tap();await p.locator('[data-pause]').tap();await phase(p,'paused');const animation=await p.locator('[data-cw-fly]').evaluate(async n=>{const a=n.getAnimations()[0];await a.ready;return{state:a.playState,pending:a.pending};});expect(animation).toEqual({state:'paused',pending:false});await shot(p,'390-paused.png');await p.locator('[data-pause]').tap();await phase(p,'perched');await unchanged(p);await close(p);return{retarget,animation,nativeFlight:true,clockOverridden:false,returnedTo:'Ajustes',writes:0};
 });
 await check('keyboard, Escape and reduced motion',async()=>{
  await open(p);await p.keyboard.press('Tab');await expect(p.locator('[data-select="sunflower"]')).toBeFocused();await p.keyboard.press('Enter');await phase(p,'selected');await p.keyboard.press('Tab');await expect(p.locator('[data-select="daisy"]')).toBeFocused();await p.keyboard.press('Space');await p.keyboard.press('Tab');await p.keyboard.press('Enter');await expect(p.locator('[data-select="daisy"]')).toBeFocused();await phase(p,'perched');await close(p,true);
  await p.emulateMedia({reducedMotion:'reduce'});await open(p);await p.locator('[data-select="sunflower"]').tap();await p.locator('[data-invite]').tap();await phase(p,'perched');expect(await p.locator('[data-cw-fly]').evaluate(n=>n.getAnimations().length)).toBe(0);await close(p);await p.emulateMedia({reducedMotion:'no-preference'});return{keyboard:true,escape:true,focusRestored:true,reducedWithoutFlight:true};
 });
 for(const [width,height]of [[320,640],[390,844],[412,915],[640,320],[844,390],[768,1024]])await check(`${width}x${height} layout and reachable controls`,async()=>{
  await p.setViewportSize({width,height});await open(p);const m=await metrics(p);expect(m.overflow||m.headingOverlap).toBe(false);expect(m.close.w).toBe(44);expect(m.close.h).toBe(44);expect(m.fly.w).toBeGreaterThanOrEqual(24);expect(m.fly.h).toBeGreaterThanOrEqual(16);expect(m.svg).toBe(73);expect(m.dom).toBe(95);expect(m.filters).toBe(0);
  if(width===320)await shot(p,'320-idle.png');const controls=[];
  for(const button of await p.locator(`${R} button`).all()){await button.scrollIntoViewIfNeeded();const hit=await button.evaluate(n=>{const r=n.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{width:r.width,height:r.height,hit:!!e&&(n===e||n.contains(e)),disabled:n.disabled};});expect(hit.width).toBeGreaterThanOrEqual(44);expect(hit.height).toBeGreaterThanOrEqual(44);if(!hit.disabled)expect(hit.hit).toBe(true);controls.push(hit);}
  await close(p);return{...m,controls};
 });
 const c=await context.newCDPSession(p);
 for(const [width,height,insets,file]of [[390,844,{top:40,bottom:24,left:0,right:0},'390-safe.png'],[844,390,{top:0,bottom:21,left:44,right:44},'844-safe-reduced.png']])await check(`${width}x${height} synthetic safe rectangle`,async()=>{
  await c.send('Emulation.setSafeAreaInsetsOverride',{insets});await p.setViewportSize({width,height});await p.emulateMedia({reducedMotion:width===844?'reduce':'no-preference'});await open(p);
  if(width===844){await p.locator('[data-select="daisy"]').tap();await p.locator('[data-invite]').tap();await phase(p,'perched');}
  const observed=await p.locator(D).evaluate(d=>{const n=document.createElement('i');n.style.cssText='position:absolute;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';d.append(n);const s=getComputedStyle(n),o={top:parseFloat(s.paddingTop),right:parseFloat(s.paddingRight),bottom:parseFloat(s.paddingBottom),left:parseFloat(s.paddingLeft)};n.remove();return o;});expect(observed).toEqual(insets);
  const m=await metrics(p);expect(m.close.x).toBeGreaterThanOrEqual(insets.left);expect(m.close.y).toBeGreaterThanOrEqual(insets.top);expect(m.close.x+m.close.w).toBeLessThanOrEqual(width-insets.right);expect(m.close.y+m.close.h).toBeLessThanOrEqual(height-insets.bottom);expect(m.overflow||m.headingOverlap).toBe(false);await shot(p,file);await close(p);return{insets,observed,...m,method:'CDP simulation, not physical notch'};
 });
 await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,bottom:0,left:0,right:0}});await c.detach();
 result.nominalContrast={wingAgainstUpperField:ratio('#d7b991','#b1c298'),bodyAgainstUpperField:ratio('#69775b','#b1c298'),buttonInkAgainstPaper:ratio('#3c5745','#f1ecd9'),limits:'Declared opaque color pairs; decorative SVG, not exhaustive pixel/text accessibility certification. Wings remain low contrast.'};
 expect(result.errors).toEqual([]);await context.close();
}finally{await browser?.close();server?.kill();await writeFile(`${out}/${channel}/review.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({channel,browser:result.browser,checks:result.checks.length,passed:result.checks.filter(x=>x.passed).length,captures:result.captures.length,errors:result.errors}));}
