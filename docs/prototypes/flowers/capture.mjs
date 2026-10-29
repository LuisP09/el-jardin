import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {writeFile,mkdir} from 'node:fs/promises';
const server=spawn('python',['-X','utf8','docs/prototypes/flowers/serve.py'],{windowsHide:true,stdio:'pipe'});let browser;
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor no disponible')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('Puerto ocupado'));});server.stdout.on('data',d=>{if(d.toString().includes('FLOWER_QA_READY')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();await mkdir('docs/prototypes/flowers/evidence-b2',{recursive:true});const metrics=[];
 for(const [width,height]of [[320,640],[390,844],[768,1024]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4222/docs/prototypes/flowers/');await page.waitForSelector('.flower-stem');
  for(const size of ['normal','small']){await page.locator(`[data-size="${size}"]`).click();await page.screenshot({path:`docs/prototypes/flowers/evidence-b2/${width}x${height}-${size}.png`});await page.screenshot({path:`docs/prototypes/flowers/evidence-b2/${width}x${height}-${size}-full.png`,fullPage:true});}
  for(const stage of ['1','2']){
   await page.locator('#stage').selectOption(stage);
   const arts=await page.locator('.canvas svg').evaluateAll(list=>list.map(e=>e.innerHTML));
   if(arts[0]!==arts[1]||arts[1]!==arts[2]||arts[3]!==arts[4]||arts[4]!==arts[5])throw Error('Etapas tempranas distintas');
  }
  await page.locator('#stage').selectOption('3');
  if(errors.length)throw Error(errors.join(','));
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow');
  const benchmark=await page.evaluate(async()=>{
   const {bloomSVG}=await import('/gardening.js'),{proposed}=await import('./first-proposal.mjs'),{refined}=await import('./refined.mjs');
   const host=document.createElement('div');host.style.cssText='position:absolute;left:-10000px;display:flex;width:800px';document.body.append(host);
   const results=[[],[],[]],fns=[bloomSVG,proposed,refined];
   for(let round=0;round<45;round++)for(let v=0;v<3;v++){
    const start=performance.now();host.innerHTML=Array.from({length:8},(_,i)=>`<svg width="96" height="135" viewBox="-48 -100 96 135">${fns[v](i%2?'daisy':'sunflower',3)}</svg>`).join('');host.getBoundingClientRect();if(round>=5)results[v].push(performance.now()-start);
   }
   host.remove();return results.map(list=>{list.sort((a,b)=>a-b);return {medianMs:list[20],p95Ms:list[38],samples:list.length};});
  });
  metrics.push({width,height,benchmark,nodes:await page.locator('.canvas svg').evaluateAll(list=>list.map(svg=>svg.querySelectorAll('*').length))});await page.close();
 }
 await writeFile('docs/prototypes/flowers/evidence-b2/metrics.json',JSON.stringify(metrics,null,2));console.log(JSON.stringify(metrics));
}finally{await browser?.close();server.kill();}
