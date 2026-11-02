// Actual activity, fictitious origins. B9 responses supplied from Git only in QA.
import {chromium,expect} from '@playwright/test';
import {spawn,execFileSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {R,D,enter,open,close,unchanged} from '../../../tests/e2e/catarina-helpers.mjs';
const out='docs/qa/p4b11',origin='http://127.0.0.1:4410';
const baseline=execFileSync('git',['rev-parse','65f121a'],{encoding:'utf8'}).trim();
const oldJS=execFileSync('git',['show',`${baseline}:clear-wings.js`],{encoding:'utf8'});
const oldCSS=execFileSync('git',['show',`${baseline}:clear-wings.css`],{encoding:'utf8'});
const result={baseline,browser:null,measurements:[],errors:[],limits:'Desktop browser; synthetic touch/insets/reduced. No Android, TalkBack or performance claims.'};
let browser,server;
try{
 await mkdir(`${out}/evidence`,{recursive:true});
 server=spawn('python',['-u','-X','utf8',`${out}/serve.py`,'--port','4410'],{windowsHide:true,stdio:'pipe'});
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Local server timeout')),10000);server.on('error',reject);server.stdout.on('data',b=>{if(b.toString().includes(origin)){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();result.browser=browser.version();
 for(const variant of ['before','after'])for(const [width,height]of [[320,640],[390,844],[412,915],[640,320],[844,390],[768,1024]]){
  const context=await browser.newContext({baseURL:origin,viewport:{width,height},locale:'es-MX',timezoneId:'America/Mexico_City',deviceScaleFactor:1,hasTouch:true,isMobile:width<=412,serviceWorkers:'block'});
  await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
  if(variant==='before'){
   await context.route('**/clear-wings.js',r=>r.fulfill({contentType:'text/javascript',body:oldJS}));
   await context.route('**/clear-wings.css',r=>r.fulfill({contentType:'text/css',body:oldCSS}));
  }
  const page=await context.newPage();page.setDefaultTimeout(5000);page.on('pageerror',e=>result.errors.push({variant,width,error:e.name}));
  await enter(page);await page.locator('[data-slot="p4"]').click();await page.locator('[data-select="daisy"]').click();await page.locator('[data-slot="p6"]').click();
  await page.locator('[data-mode="move"]').click();await page.locator('[data-slot="p4"]').click();await page.locator('.cw-board').scrollIntoViewIfNeeded();
  const m=await page.locator(D).evaluate(dialog=>{
   const root=dialog.querySelector('[data-clear-wings-root]'),board=root.querySelector('.cw-board').getBoundingClientRect(),tools=root.querySelector('.cw-edit-tools').getBoundingClientRect(),close=dialog.querySelector('#close-phase-two').getBoundingClientRect();
   const controls=[...root.querySelectorAll('button')].map(n=>{const r=n.getBoundingClientRect();return{w:r.width,h:r.height};}).filter(r=>r.w&&r.h);
   const hints=[...root.querySelectorAll('[data-slot-action]')].filter(n=>!n.hidden).map(n=>({text:n.textContent,w:n.clientWidth,scroll:n.scrollWidth}));
   return{overflow:root.scrollWidth>root.clientWidth+1,controls,hints,toolsDistance:tools.top-board.bottom,close:{x:close.x,y:close.y,w:close.width,h:close.height},rootNodes:root.querySelectorAll('*').length};
  });
  expect(m.overflow).toBe(false);expect(m.controls.every(c=>c.w>=44&&c.h>=44)).toBe(true);expect(m.close.y).toBeGreaterThanOrEqual(0);expect(m.close.y+m.close.h).toBeLessThanOrEqual(height);
  if(variant==='after'){expect(m.hints).toHaveLength(9);expect(m.hints.every(h=>h.scroll<=h.w+1)).toBe(true);expect(m.toolsDistance).toBeLessThan(16);}
  const path=`${out}/evidence/${width}x${height}-${variant}.png`;await page.screenshot({path});
  await page.locator('[data-slot="p8"]').click();await page.locator('[data-undo]').click();m.undoFocus=await page.evaluate(()=>document.activeElement?.getAttribute('data-slot'));
  if(variant==='after')expect(m.undoFocus).toBe('p4');
  await page.emulateMedia({reducedMotion:'reduce'});await close(page);await unchanged(page);
  m.cleanup={roots:await page.locator(R).count(),animations:await page.locator(D).evaluate(n=>n.getAnimations({subtree:true}).length)};expect(m.cleanup).toEqual({roots:0,animations:0});
  await open(page);await expect(page.locator('[data-plant] > *')).toHaveCount(0);await close(page,true);await unchanged(page);
  result.measurements.push({variant,width,height,path,...m});await context.close();
 }
 expect(result.errors).toEqual([]);
}finally{await browser?.close();server?.kill();await writeFile(`${out}/review-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({cases:result.measurements.length,errors:result.errors}));}
