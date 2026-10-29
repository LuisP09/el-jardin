import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {writeFile,mkdir} from 'node:fs/promises';
const server=spawn('python',['-X','utf8','docs/prototypes/flowers/serve.py'],{windowsHide:true,stdio:'pipe'});let browser;
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor no disponible')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('Puerto ocupado'));});server.stdout.on('data',d=>{if(d.toString().includes('FLOWER_QA_READY')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();await mkdir('docs/prototypes/flowers/evidence',{recursive:true});const metrics=[];
 for(const [width,height]of [[320,640],[390,844],[768,1024]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4222/docs/prototypes/flowers/');await page.waitForSelector('.flower-stem');
  for(const size of ['normal','small']){await page.locator(`[data-size="${size}"]`).click();await page.screenshot({path:`docs/prototypes/flowers/evidence/${width}x${height}-${size}.png`});await page.screenshot({path:`docs/prototypes/flowers/evidence/${width}x${height}-${size}-full.png`,fullPage:true});}
  if(errors.length)throw Error(errors.join(','));
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow');
  metrics.push({width,height,nodes:await page.locator('.canvas svg').evaluateAll(list=>list.map(svg=>svg.querySelectorAll('*').length))});await page.close();
 }
 await writeFile('docs/prototypes/flowers/evidence/metrics.json',JSON.stringify(metrics,null,2));console.log(JSON.stringify(metrics));
}finally{await browser?.close();server.kill();}
