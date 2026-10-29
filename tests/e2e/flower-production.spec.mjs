import {readFile} from 'node:fs/promises';
import {test,expect,openGame,savedGame} from './fixtures.mjs';
for(const type of ['sunflower','daisy'])test(`Producción ${type}: crecimiento y SVG refinado sin inyección QA`,async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await openGame(page);await page.locator('#game-interact').click();
 const slot=page.locator('.garden-slot').nth(1);await page.locator(`[data-garden-tool="${type}"]`).click();await slot.click();await expect(slot).toHaveAttribute('data-stage','1');
 await page.locator('[data-garden-tool="water"]').click();await slot.click();await expect(slot).toHaveAttribute('data-stage','2');await slot.click();await expect(slot).toHaveAttribute('data-stage','3');
 expect(await slot.locator('.flower-stem').evaluate(e=>e.querySelectorAll('*').length+1)).toBe(type==='daisy'?19:29);
 await expect(slot.locator('.flower-stem ellipse[cy="-68"]')).toHaveCount(0);await expect(slot.locator('.flower-stem')).toHaveCSS('animation-name','none');await expect(page.locator('[data-qa-refined]')).toHaveCount(0);
 expect((await savedGame(page)).plots.flowers[1]).toEqual({type,stage:3});
 await page.locator('#gardening-dialog').screenshot({path:`docs/prototypes/flowers/evidence-b3/production-${info.project.name}-${type}.png`,animations:'disabled'});
 const metrics=await page.evaluate(async()=>{
  const {bloomSVG:current}=await import('/gardening.js');
  return {instances:document.querySelectorAll('.garden-slot .flower-stem').length,nodes:[...document.querySelectorAll('.garden-slot .flower-stem')].map(e=>e.querySelectorAll('*').length+1)};
 });await info.attach('production-flower-metrics',{body:Buffer.from(JSON.stringify(metrics)),contentType:'application/json'});
 await page.route('**/__qa/original.mjs',async r=>r.fulfill({contentType:'text/javascript',body:await readFile('docs/prototypes/flowers/original.mjs','utf8')}));
 const benchmark=await page.evaluate(async()=>{
  const {bloomSVG:old}=await import('/__qa/original.mjs'),{bloomSVG:current}=await import('/gardening.js');
  const svgs=[...document.querySelectorAll('.garden-slot svg')],snapshots=svgs.map(e=>e.innerHTML),times=[[],[]],counts=[];
  try{for(let round=0;round<35;round++)for(let v=0;v<2;v++){
   const start=performance.now();svgs.forEach((svg,i)=>{svg.innerHTML=(v?current:old)(i%2?'daisy':'sunflower',3);});document.querySelector('#gardening-bed').getBoundingClientRect();if(round===0)counts[v]=svgs.reduce((n,e)=>n+e.querySelectorAll('*').length,0);if(round>=5)times[v].push(performance.now()-start);
  }}finally{svgs.forEach((e,i)=>{e.innerHTML=snapshots[i];});}
  return {instances:svgs.length,originalNodes:counts[0],refinedNodes:counts[1],domLayout:times.map(t=>{t.sort((a,b)=>a-b);return {medianMs:t[15],p95Ms:t[28],samples:t.length};})};
 });await info.attach('garden-benchmark',{body:Buffer.from(JSON.stringify(benchmark)),contentType:'application/json'});
 await page.reload();expect((await savedGame(page)).plots.flowers[1]).toEqual({type,stage:3});
});
