import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {test,expect,openGame,journal,closePhase,savedGame} from './fixtures.mjs';
const output='docs/prototypes/vegetation/evidence-b6';
async function install(page){
 await page.route('**/__qa/vegetation.mjs',async r=>r.fulfill({contentType:'text/javascript',body:await readFile('docs/prototypes/vegetation/pilot.mjs','utf8')}));
 await page.evaluate(async()=>{window.__qaVegetation=(await import('/__qa/vegetation.mjs')).installVegetationPilot();});
}
async function state(page){return page.evaluate(()=>({scenery:document.querySelector('#map-scenery').innerHTML,plants:document.querySelector('#map-plants').innerHTML,stations:document.querySelector('#map-stations').innerHTML,view:document.querySelector('#game-map').getAttribute('viewBox'),storage:Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])),layers:[...document.querySelector('#game-map').children].map(e=>e.id),transforms:[...document.querySelectorAll('#map-scenery .tree-canopy')].map(e=>e.parentElement.getAttribute('transform'))}));}
async function toggle(page,on){await page.evaluate(v=>window.__qaVegetation.setEnabled(v),on);}
test('Vegetación QA: original predeterminado, doce copas, misma geometría y reversión exacta',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await openGame(page);await mkdir(output,{recursive:true});
 const before=await state(page);await install(page);expect(await state(page)).toEqual(before);await expect(page.locator('[data-qa-vegetation]')).toHaveCount(0);
 const capture=[320,390,768].includes(info.project.use.viewport.width);
 for(const [name,position]of [['flores',{x:470,y:540}],['copas',{x:850,y:340}]]){
  // Seed only this isolated fictitious save, then let the real camera establish its view.
  await page.evaluate(p=>{const save=JSON.parse(localStorage.getItem('isis-game-v2'));save.position=p;localStorage.setItem('isis-game-v2',JSON.stringify(save));},position);
  await page.reload();await expect(page.locator('#luci')).toHaveCount(1);await install(page);await expect(page.locator('#game-map')).toHaveAttribute('viewBox',/\d/);
  await page.waitForFunction(()=>document.querySelector('#game-map').getAttribute('viewBox')!=='0 0 840 540');
  const original=await state(page);if(capture)await page.screenshot({path:`${output}/${info.project.name}-${name}-original.png`,animations:'disabled'});
  await toggle(page,true);await expect(page.locator('[data-qa-vegetation]')).toHaveCount(12);
  const refined=await state(page);for(const k of ['plants','stations','view','storage','layers','transforms'])expect(refined[k],k).toEqual(original[k]);
  if(capture)await page.screenshot({path:`${output}/${info.project.name}-${name}-piloto.png`,animations:'disabled'});
  await page.evaluate(()=>window.__qaVegetation.uninstall());expect(await state(page)).toEqual(original);await expect(page.locator('#qa-vegetation')).toHaveCount(0);
 }
 await page.reload();await expect(page.locator('[data-qa-vegetation],#qa-vegetation')).toHaveCount(0);
});
test('Vegetación QA: medidas repetidas de DOM/layout y desplazamiento real con cámara',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await openGame(page);await install(page);
 const metrics=await page.evaluate(()=>{
  const api=window.__qaVegetation,root=document.querySelector('#map-scenery'),runs=[],count=()=>({nodes:root.querySelectorAll('*').length,trees:root.querySelectorAll('.tree-canopy').length,flowers:root.querySelectorAll('.field-flower').length,gradients:document.querySelectorAll('#game-map linearGradient,#game-map radialGradient').length,filters:document.querySelectorAll('#game-map filter').length});
  api.setEnabled(false);const original=count();api.setEnabled(true);const pilot=count();api.setEnabled(false);
  const heaps=[];
  for(let run=0;run<3;run++){
   const times=[[],[]];for(let i=0;i<25;i++)for(const variant of (i%2?[1,0]:[0,1])){api.setEnabled(!variant);root.getBoundingClientRect();const start=performance.now();api.setEnabled(!!variant);const updated=performance.now();root.getBoundingClientRect();const laid=performance.now();if(i>=5)times[variant].push({update:updated-start,layout:laid-updated});}
   const summary=values=>{values.sort((a,b)=>a-b);return {median:values[10],p95:values[19],min:values[0],max:values[19]};};runs.push(times.map(t=>({samples:t.length,updateMs:summary(t.map(v=>v.update)),layoutMs:summary(t.map(v=>v.layout))})));
   api.setEnabled(false);const oldHeap=performance.memory?.usedJSHeapSize??null;api.setEnabled(true);const newHeap=performance.memory?.usedJSHeapSize??null;heaps.push({original:oldHeap,pilot:newHeap});
  }api.setEnabled(false);return {original,pilot,runs,selected:api.selected,heaps};
 });
 expect(metrics.pilot.nodes-metrics.original.nodes).toBe(12);expect(metrics.original.trees).toBe(255);expect(metrics.pilot.trees).toBe(255);expect(metrics.pilot.flowers).toBe(metrics.original.flowers);
 const walking=[];
 for(const enabled of [false,true]){
  await page.evaluate(()=>{const save=JSON.parse(localStorage.getItem('isis-game-v2'));save.position={x:850,y:340};localStorage.setItem('isis-game-v2',JSON.stringify(save));});await page.reload();await expect(page.locator('#luci')).toHaveCount(1);await install(page);
  await expect(page.locator('#player')).toHaveAttribute('transform','translate(850 340)');
  await toggle(page,enabled);const before=await page.locator('#player').getAttribute('transform'),view=await page.locator('#game-map').getAttribute('viewBox');
  const button=page.getByRole('button',{name:'Caminar a la derecha',exact:true});await button.hover();await page.mouse.down();const start=Date.now();
  try{await expect.poll(async()=>Number((await page.locator('#player').getAttribute('transform')).match(/translate\(([^ ]+)/)[1])).toBeGreaterThan(Number(before.match(/translate\(([^ ]+)/)[1])+30);}finally{await page.mouse.up();}
  const after=await page.locator('#player').getAttribute('transform');expect(after).not.toBe(before);await expect(page.locator('#game-map')).not.toHaveAttribute('viewBox',view);walking.push({enabled,elapsedUntilThresholdMs:Date.now()-start,before,after});
 }
 const routes=await page.evaluate(async()=>{const {planPath,walkablePoint}=await import('/world-layout.js');const api=window.__qaVegetation,results=[];for(const flag of [false,true]){api.setEnabled(flag);results.push({route:planPath({x:900,y:590},{x:1260,y:590}),water:walkablePoint({x:1080,y:590})});}return results;});expect(routes[1]).toEqual(routes[0]);
 await mkdir(output,{recursive:true});await writeFile(`${output}/${info.project.name}-metrics.json`,JSON.stringify({metrics,walking},null,2));await info.attach('vegetation-metrics',{body:Buffer.from(JSON.stringify({metrics,walking})),contentType:'application/json'});
 await page.evaluate(()=>window.__qaVegetation.uninstall());
});
test('Vegetación QA: pausa, movimiento reducido, jardinería y N04 mantienen contratos',async({page})=>{
 await openGame(page);await install(page);await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Ajustes',exact:true}).click();
 await page.getByRole('button',{name:'QA: probar 12 copas refinadas',exact:true}).click();await expect(page.getByRole('button',{name:'QA: volver a copas originales',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.locator('#motion-toggle').click();await expect(page.locator('html')).toHaveClass(/motion-muted/);await page.locator('#close-backpack').click();
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.tree-canopy').first()).toHaveCSS('animation-name','none');
 await page.locator('#game-interact').click();await expect(page.locator('#gardening-dialog')).toBeVisible();
 const slot=page.locator('.garden-slot').nth(1);await page.locator('[data-garden-tool="daisy"]').click();await slot.click();await page.locator('[data-garden-tool="water"]').click();await slot.click();await slot.click();await expect(slot).toHaveAttribute('data-stage','3');expect((await savedGame(page)).plots.flowers[1]).toEqual({type:'daisy',stage:3});
 await page.keyboard.press('Escape');await journal(page);await expect(page.locator('.game-stage')).toHaveClass(/scene-paused/);
 await page.locator('#journal-title').fill('Prueba ficticia de vegetación');await page.locator('#journal-words').fill('Solo una nota inventada para QA.');await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toBeVisible();
 const save=page.getByRole('button',{name:'Guardar nota',exact:true}),box=await save.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();expect(await save.boundingBox()).toEqual(box);await page.mouse.up();await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');await closePhase(page);
 await page.reload();await expect(page.locator('[data-qa-vegetation],#qa-vegetation')).toHaveCount(0);expect((await savedGame(page)).phase2.journal.entries.some(e=>e.title==='Prueba ficticia de vegetación')).toBe(true);
});
