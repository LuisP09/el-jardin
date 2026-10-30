// Fictitious comparison: exact B.8 map sources intercepted for "before", normal build for "after".
import {chromium} from '@playwright/test';
import {spawn,execFileSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const output='docs/qa/b9/evidence',baseline='9710904';await mkdir(output,{recursive:true});
const original=Object.fromEntries(['world-map.js','world-map.css'].map(f=>[f,execFileSync('git',['show',`${baseline}:${f}`],{encoding:'utf8'})]));
let browser;const server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4230'],{windowsHide:true,stdio:'pipe'}),rows=[];
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('QA server unavailable')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('QA server exited/port occupied'));});server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();
 for(const [width,height]of [[320,640],[390,844],[412,915],[768,1024],[1366,768],[640,320],[844,390],[915,412]])for(const variant of ['before','after']){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',deviceScaleFactor:1,serviceWorkers:'block'}),errors=[];
  page.on('pageerror',e=>errors.push(e.name));await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
  if(variant==='before')for(const file of Object.keys(original))await page.route(`**/${file}`,r=>r.fulfill({contentType:file.endsWith('.js')?'text/javascript':'text/css',body:original[file]}));
  await page.goto('http://127.0.0.1:4230/qa/world');await page.waitForSelector('#luci');await page.waitForTimeout(300);
  const data=await page.evaluate(()=>{
   const button=document.querySelector('#world-map-open'),b=button.getBoundingClientRect();
   const hud=[...document.querySelectorAll('.world-tools,.location-label')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
   return {button:{width:b.width,height:b.height,visible:getComputedStyle(button).display!=='none'&&b.width>0},viewBox:document.querySelector('#game-map').getAttribute('viewBox'),labels:[...document.querySelectorAll('.station-label')].map(e=>{const m=e.getScreenCTM(),r=e.getBoundingClientRect();return {id:e.parentElement.id,text:e.textContent,visible:getComputedStyle(e).visibility==='visible',fontPx:parseFloat(getComputedStyle(e).fontSize)*Math.hypot(m.a,m.b),width:r.width,overlapsHud:hud.some(h=>r.left<h.right&&r.right>h.left&&r.top<h.bottom&&r.bottom>h.top)};})};
  });
  if(variant==='after'&&data.labels.some(l=>l.visible&&l.overlapsHud))throw Error('Visible label overlaps HUD');
  await page.screenshot({path:`${output}/${width}x${height}-${variant}.png`,animations:'disabled'});
  if(data.button.visible){await page.locator('#world-map-open').click();await page.screenshot({path:`${output}/${width}x${height}-${variant}-map.png`,animations:'disabled'});await page.locator('#close-world-map').click();}
  if(variant==='after'){
   await page.locator('#station-flowers').evaluate(parent=>{const text='Un rincón de girasoles y margaritas con un nombre ficticio muy largo para comprobar la lectura';parent.setAttribute('aria-label',`Ir a ${text}`);const old=parent.querySelector('.station-label'),next=old.cloneNode(false);next.textContent=text;old.replaceWith(next);});await page.locator('#station-flowers').focus();await page.waitForFunction(()=>document.querySelector('#station-flowers .station-label').textContent.endsWith('…'));
   data.longLabel=await page.locator('#station-flowers .station-label').evaluate(e=>({text:e.textContent,width:e.getBoundingClientRect().width,visible:getComputedStyle(e).visibility==='visible',fullName:e.parentElement.getAttribute('aria-label')}));if(!data.longLabel.visible||data.longLabel.width>151)throw Error('Long label invalid');await page.screenshot({path:`${output}/${width}x${height}-after-long-label.png`,animations:'disabled'});
  }
  rows.push({width,height,variant,...data,errors});if(errors.length)throw Error('Browser errors in comparison');await page.close();
 }
 await writeFile(`${output}/comparisons.json`,JSON.stringify({baseline,browser:browser.version(),fonts:'offline fallback',rows},null,2));console.log(JSON.stringify(rows.map(r=>({size:`${r.width}x${r.height}`,variant:r.variant,button:r.button,fontRange:[Math.min(...r.labels.map(l=>l.fontPx)),Math.max(...r.labels.map(l=>l.fontPx))]}))));
}finally{await browser?.close();server.kill();}
