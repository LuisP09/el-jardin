import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';import {mkdir,writeFile} from 'node:fs/promises';
const output='test-results/n04-investigation';await mkdir(output,{recursive:true});
const server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4213'],{windowsHide:true,stdio:'pipe'});let browser;const results=[];
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor no disponible')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('Servidor finalizó'));});server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();
 for(let trial=1;trial<=8;trial++){
  const context=await browser.newContext({viewport:{width:320,height:640},isMobile:true,hasTouch:true,locale:'es-MX',timezoneId:'America/Mexico_City',serviceWorkers:'block'});
  await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));await context.tracing.start({screenshots:true,snapshots:true,sources:true});const page=await context.newPage();const item={trial};
  try{
   await page.goto('http://127.0.0.1:4213/qa/world');await page.waitForURL(/preview=1/);await page.waitForLoadState('load');await page.locator('#luci').waitFor({state:'attached'});
   await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();await page.getByRole('button',{name:'Mis notas y pensamientos',exact:true}).click();
   await page.evaluate(()=>{window.__qaEvents=[];for(const type of ['pointerdown','pointerup','click','blur'])document.addEventListener(type,e=>{const b=document.querySelector('.journal-toolbar button[type=submit]'),r=b?.getBoundingClientRect();window.__qaEvents.push({event:type,target:e.target.id||e.target.tagName,time:performance.now(),y:r?.y,width:r?.width,scroll:document.querySelector('#phase-two-body').scrollTop});},true);});
   await page.locator('#journal-title').fill('N04 ficticio');await page.locator('#journal-words').fill('Solo texto ficticio de prueba.');await page.getByRole('button',{name:'Reintentar guardado',exact:true}).waitFor({state:'visible'});
   const save=page.getByRole('button',{name:'Guardar nota',exact:true});item.before=await save.boundingBox();await page.mouse.move(item.before.x+item.before.width/2,item.before.y+item.before.height/2);await page.mouse.down();item.after=await save.boundingBox();await page.mouse.up();
   await page.locator('#phase-two-status').filter({hasText:'permanece contigo'}).waitFor({state:'visible',timeout:5000});
   item.confirmed=true;item.events=await page.evaluate(()=>window.__qaEvents);item.passed=['x','y','width','height'].every(k=>Math.abs(item.before[k]-item.after[k])<.05);
  }catch(error){item.passed=false;item.errorType=error.name;item.events=await page.evaluate(()=>window.__qaEvents||[]).catch(()=>[]);}
  if(!item.passed){await page.screenshot({path:`${output}/failure-${trial}.png`});await context.tracing.stop({path:`${output}/failure-${trial}.zip`});}else await context.tracing.stop();
  results.push(item);await context.close();
 }
 await writeFile(`${output}/results.json`,JSON.stringify({browser:browser.version(),results},null,2));console.log(JSON.stringify(results.map(({trial,passed,before,after})=>({trial,passed,before,after}))));process.exitCode=results.every(r=>r.passed)?0:1;
}finally{await browser?.close();server.kill();}
