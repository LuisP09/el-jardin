// Normal navigation, isolated fictitious test contexts; no FPS/Android claims.
import {chromium,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {openGame,games} from '../../../tests/e2e/fixtures.mjs';
const out='docs/qa/p4b12',origin='http://127.0.0.1:4420',card='[data-game="catarina"]',root='[data-clear-wings-root]';
const result={measurements:[],errors:[],limits:'Synthetic desktop touch, safe areas and visibility; not Android or TalkBack.'};
let browser,server;
async function listeners(c){const value={};for(const name of ['window','document','document.getElementById("phase-two-dialog")']){const {result:r}=await c.send('Runtime.evaluate',{expression:name});value[name]=(await c.send('DOMDebugger.getEventListeners',{objectId:r.objectId})).listeners.map(e=>e.type).sort();await c.send('Runtime.releaseObject',{objectId:r.objectId});}return value;}
try{
 await mkdir(`${out}/evidence`,{recursive:true});server=spawn('python',['-u','-X','utf8',`${out}/serve.py`,'--port','4420'],{windowsHide:true,stdio:'pipe'});
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Local server timeout')),10000);server.on('error',reject);server.stdout.on('data',b=>{if(b.toString().includes(origin)){clearTimeout(t);resolve();}});});
 browser=await chromium.launch();result.browser=browser.version();
 for(const [width,height,shot]of [[320,640,'shelf'],[390,844,'editing'],[412,915,'moving'],[640,320,'reduced'],[844,390,'exit'],[768,1024,'returned']]){
  const context=await browser.newContext({baseURL:origin,viewport:{width,height},hasTouch:true,isMobile:width<=412,locale:'es-MX',timezoneId:'America/Mexico_City',deviceScaleFactor:1,serviceWorkers:'block'});
  await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
  await context.addInitScript(()=>{const real=Element.prototype.animate;Element.prototype.animate=function(...args){const a=real.apply(this,args);if(this.matches('[data-cw-fly]'))a.playbackRate=0;return a;};});
  const p=await context.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>result.errors.push({width,error:e.name}));
  await openGame(p);await p.goto('/');expect(new URL(p.url()).search).toBe('');await games(p);
  await expect(p.locator(root)).toHaveCount(0);await p.locator(card).scrollIntoViewIfNeeded();await p.locator(card).focus();const scroll=await p.locator('#phase-two-body').evaluate(n=>n.scrollTop);const cardBox=await p.locator(card).boundingBox();expect(cardBox.width).toBeGreaterThanOrEqual(44);expect(cardBox.height).toBeGreaterThanOrEqual(44);
  if(shot==='shelf')await p.screenshot({path:`${out}/evidence/${width}x${height}-${shot}.png`});
  const c=await context.newCDPSession(p),baseline=await listeners(c);
  await p.evaluate(()=>{window.__beforeNormal=JSON.stringify({...localStorage});window.__normalWrites=[];const real=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){window.__normalWrites.push(k);return real.call(this,k,v);};});
  const snapshots=[];
  for(let cycle=0;cycle<(width===390?3:1);cycle++){
   if(cycle%2){await p.locator(card).focus();await p.keyboard.press('Enter');}else await p.locator(card).click();await expect(p.locator('#close-phase-two')).toHaveAccessibleName('Volver a Minijuegos');await expect(p.locator('#close-phase-two')).toBeFocused();await expect(p.locator('[data-plant] > *')).toHaveCount(0);
   if(width===390&&cycle===0)await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:22,bottom:20,left:24,right:18}});
   await p.locator('[data-slot="p4"]').click();await p.locator('[data-select="daisy"]').click();await p.locator('[data-slot="p6"]').click();
   if(shot==='editing'){await p.locator('[data-mode="move"]').click();await p.locator('[data-slot="p4"]').click();}
   if(['moving','reduced','exit'].includes(shot)){
    if(shot!=='moving')await p.emulateMedia({reducedMotion:'reduce'});
    await p.locator('[data-invite]').click();
    if(shot==='moving'){await p.locator('[data-cw-fly]').evaluate(n=>n.getAnimations()[0].currentTime=650);await p.locator('[data-pause]').click();}
   }
   const measure=await p.locator('#phase-two-dialog').evaluate(dialog=>{const root=dialog.querySelector('[data-clear-wings-root]'),b=dialog.querySelector('#close-phase-two').getBoundingClientRect();return{overflow:root.scrollWidth>root.clientWidth+1,close:{x:b.x,y:b.y,w:b.width,h:b.height},controls:[...root.querySelectorAll('button')].map(n=>{const r=n.getBoundingClientRect();return{w:r.width,h:r.height};}).filter(r=>r.w&&r.h),animations:root.getAnimations({subtree:true}).length};});
   expect(measure.overflow).toBe(false);expect(measure.close.w).toBeGreaterThanOrEqual(44);expect(measure.close.h).toBeGreaterThanOrEqual(44);expect(measure.close.y).toBeGreaterThanOrEqual(0);expect(measure.close.y+measure.close.h).toBeLessThanOrEqual(height);expect(measure.controls.every(b=>b.w>=44&&b.h>=44)).toBe(true);
   if(cycle===0&&!['shelf','returned'].includes(shot)){await p.locator('.cw-board').scrollIntoViewIfNeeded();await p.screenshot({path:`${out}/evidence/${width}x${height}-${shot}.png`});}
   if(cycle%2)await p.keyboard.press('Escape');else await p.locator('#close-phase-two').click();
   await expect(p.locator('#phase-two-dialog')).toBeVisible();await expect(p.locator(card)).toBeFocused();expect(await p.locator('#phase-two-body').evaluate(n=>n.scrollTop)).toBeCloseTo(scroll,0);
   const cleanup={roots:await p.locator(root).count(),animations:await p.locator('#phase-two-dialog').evaluate(n=>n.getAnimations({subtree:true}).length),listenersMatch:JSON.stringify(await listeners(c))===JSON.stringify(baseline)};
   expect(cleanup).toEqual({roots:0,animations:0,listenersMatch:true});expect(await p.evaluate(()=>JSON.stringify({...localStorage})===window.__beforeNormal)).toBe(true);expect(await p.evaluate(()=>window.__normalWrites)).toEqual([]);snapshots.push({cycle,...measure,cleanup});
  }
  if(shot==='returned')await p.screenshot({path:`${out}/evidence/${width}x${height}-${shot}.png`});
  result.measurements.push({width,height,shot,scroll,cardBox,listenerBaseline:baseline,snapshots});await c.detach();await context.close();
 }
 expect(result.errors).toEqual([]);
}finally{await browser?.close();server?.kill();await writeFile(`${out}/review-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({cases:result.measurements.length,errors:result.errors}));}
