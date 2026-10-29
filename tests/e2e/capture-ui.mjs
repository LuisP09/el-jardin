// Development audit only. Uses the built P2-A server and fictitious, ephemeral contexts.
import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const output=resolve(process.argv[2]||'test-results/ui-review');
const online=process.argv.includes('--online-fonts');
await import('../../scripts/build.mjs');
await mkdir(output,{recursive:true});
const server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4211'],{stdio:['ignore','pipe','pipe'],windowsHide:true});
let browser;
try{
 await new Promise((ready,fail)=>{
  const timer=setTimeout(()=>fail(Error('Servidor QA no disponible')),10000);
  server.once('error',error=>{clearTimeout(timer);fail(error);});
  server.once('exit',()=>{clearTimeout(timer);fail(Error('Servidor QA terminó antes de la captura'));});
  server.stdout.on('data',chunk=>{if(chunk.toString().includes('QA ficticia:')){clearTimeout(timer);ready();}});
 });
 browser=await chromium.launch();const measurements=[];
 for(const [width,height] of (online?[[320,640]]:[[320,640],[390,844],[412,915],[768,1024],[1366,768]])){
  const context=await browser.newContext({viewport:{width,height},hasTouch:width<=412,isMobile:width<=412,locale:'es-MX',timezoneId:'America/Mexico_City',reducedMotion:'reduce',serviceWorkers:'block'});
  if(!online)await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  const page=await context.newPage();const errors=[],checks=[];page.on('pageerror',e=>errors.push(e.name));page.on('requestfailed',r=>errors.push(new URL(r.url()).hostname));
  await page.goto('http://127.0.0.1:4211/qa/initial');await page.waitForURL(/preview=1/);await page.waitForLoadState('load');await page.locator('#luci').waitFor({state:'attached'});await page.evaluate(()=>document.fonts.ready);
  for(const state of ['welcome','journal','games','garden']){
   if(state==='journal'){
    await page.locator('#enter-garden').click();await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();await page.getByRole('button',{name:'Mis notas y pensamientos',exact:true}).click();
   }
   if(state==='games'){
    await page.locator('#close-phase-two').click();await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();await page.getByRole('button',{name:'Minijuegos: un ratito para mí',exact:true}).click();
   }
   if(state==='garden')await page.locator('#close-phase-two').click();
   await page.screenshot({path:resolve(output,`${state}-${width}x${height}.png`),animations:'disabled'});
   if(online&&state==='games'){
    for(const [w,h] of [[320,640],[160,320]]){
     await page.setViewportSize({width:w,height:h});
     await page.locator('#phase-two-title').evaluate(e=>{e.textContent='Un ratito para m\u00ed: peque\u00f1as pausas y descubrimientos del jard\u00edn';});
     const close=page.locator('#close-phase-two');
     const check=await close.evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2),d=document.querySelector('#phase-two-dialog');return {reachable:r.x>=0&&r.y>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&!!hit&&(hit===e||e.contains(hit)),overflow:d.scrollWidth>d.clientWidth+1};});
     const bodyHeight=await page.locator('#phase-two-body').evaluate(e=>e.clientHeight);checks.push({w,h,bodyHeight,...check});if(!check.reachable||check.overflow||bodyHeight<80)throw Error('Cierre no alcanzable con fuentes principales');
     await page.screenshot({path:resolve(output,`games-long-${w}x${h}.png`),animations:'disabled'});
     await close.focus();await close.press('Enter');if(await page.locator('#phase-two-dialog').isVisible())throw Error('No se cerró con teclado');
     await page.setViewportSize({width,height});await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();await page.getByRole('button',{name:'Minijuegos: un ratito para m\u00ed',exact:true}).click();
    }
   }

  }
  const fonts=await page.evaluate(()=>({dm:document.fonts.check('16px "DM Sans"'),playfair:document.fonts.check('20px "Playfair Display"'),loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)}));
  if(errors.length)throw Error('Errores de navegador durante la auditoría');
  if(online&&(!fonts.loaded.includes('DM Sans')||!fonts.loaded.includes('Playfair Display')))throw Error('No se cargaron ambas fuentes principales');
  measurements.push({width,height,errors,checks,fonts});
  await context.close();
 }
 await writeFile(resolve(output,'measurements.json'),JSON.stringify({browser:browser.version(),online,measurements},null,2));
 console.log(JSON.stringify({output,online,measurements}));
}finally{await browser?.close();server.kill();}
