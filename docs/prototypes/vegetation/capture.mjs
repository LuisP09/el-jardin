import {chromium} from '@playwright/test';import {spawn} from 'node:child_process';import {mkdir,writeFile} from 'node:fs/promises';
const output='docs/prototypes/vegetation/evidence';await mkdir(output,{recursive:true});
const server=spawn('python',['-X','utf8','-c',"from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer; SimpleHTTPRequestHandler.extensions_map['.mjs']='text/javascript'; s=ThreadingHTTPServer(('127.0.0.1',4224),SimpleHTTPRequestHandler); print('READY',flush=True); s.serve_forever()"],{windowsHide:true,stdio:'pipe'});let browser;
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Servidor no disponible')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('Puerto ocupado'));});server.stdout.on('data',d=>{if(d.toString().includes('READY')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();const metrics=[];
 for(const [width,height]of [[320,640],[390,844],[768,1024]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.name));page.on('console',m=>{if(m.type()==='error')errors.push('console-error');});
  await page.goto('http://127.0.0.1:4224/docs/prototypes/vegetation/');await page.waitForSelector('.scene svg');
  await page.screenshot({path:`${output}/${width}x${height}.png`});await page.screenshot({path:`${output}/${width}x${height}-full.png`,fullPage:true});
  await page.locator('[data-scale=native]').click();await page.screenshot({path:`${output}/${width}x${height}-native-full.png`,fullPage:true});
  const stats=await page.evaluate(()=>{
   const scenes=[...document.querySelectorAll('.scene svg')],counts=scenes.map(s=>({nodes:s.querySelectorAll('*').length,trees:s.querySelectorAll('.tree-canopy').length,flowers:s.querySelectorAll('.field-flower').length,gradients:s.querySelectorAll('linearGradient,radialGradient').length,filters:s.querySelectorAll('filter').length}));
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);if(new Set(ids).size!==ids.length)throw Error('IDs repetidos');
   const {worldOld,worldNew,wrap}=window.vegetationStudy,host=document.createElement('div');host.style.cssText='position:absolute;left:-10000px;width:800px';document.body.append(host);const times=[[],[]];
   for(let round=0;round<25;round++)for(let v=0;v<2;v++){const start=performance.now();host.innerHTML=wrap(v?worldNew:worldOld,'100 100 800 560','bench');host.getBoundingClientRect();if(round>=5)times[v].push(performance.now()-start);}
   host.remove();return {counts,componentNodes:[...document.querySelectorAll('.sample svg')].map(svg=>[...svg.children].filter(e=>e.localName!=='defs').reduce((n,e)=>n+1+e.querySelectorAll('*').length,0)),timing:times.map(t=>{t.sort((a,b)=>a-b);return {medianMs:t[10],p95Ms:t[19],samples:t.length};}),overflow:document.documentElement.scrollWidth>innerWidth};
  });if(errors.length||stats.overflow)throw Error(JSON.stringify({errors,stats}));metrics.push({width,height,...stats});await page.close();
 }
 await writeFile(`${output}/metrics.json`,JSON.stringify({browser:browser.version(),metrics},null,2));console.log(JSON.stringify(metrics));
}finally{await browser?.close();server.kill();}
