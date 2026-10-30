import {mkdir,writeFile} from 'node:fs/promises';
import {test,expect,openGame,accessibleCenter} from './fixtures.mjs';
const output='docs/qa/b9/evidence';
const landscapes={320:{width:640,height:320},390:{width:844,height:390},412:{width:915,height:412}};
function sizes(info){const own=info.project.use.viewport;return [own,...(landscapes[own.width]?[landscapes[own.width]]:[])];}
async function labelMetrics(page){return page.locator('.station-label').evaluateAll(nodes=>nodes.map(e=>{const m=e.getScreenCTM(),s=Math.hypot(m.a,m.b),r=e.getBoundingClientRect();return {id:e.parentElement.id,text:e.textContent,fontPx:parseFloat(getComputedStyle(e).fontSize)*s,width:r.width,visible:getComputedStyle(e).visibility==='visible',x:r.x,y:r.y,height:r.height};}));}
function noCollisions(labels){const a=labels.filter(l=>l.visible);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];expect(p.x<q.x+q.width&&p.x+p.width>q.x&&p.y<q.y+q.height&&p.y+p.height>q.y,`${p.id}/${q.id}`).toBe(false);}}
async function hudCollisions(page){return page.evaluate(()=>{const hud=[...document.querySelectorAll('.world-tools,.location-label')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);return [...document.querySelectorAll('.station-label')].filter(e=>getComputedStyle(e).visibility==='visible').filter(e=>{const a=e.getBoundingClientRect();return hud.some(b=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top);}).map(e=>e.parentElement.id);});}
test('B9 mapa accesible: bienvenida, touch, teclado y mochila en ambas orientaciones',async({page},info)=>{
 test.setTimeout(60000);const rows=[];
 for(const size of sizes(info)){
  await page.setViewportSize(size);await openGame(page,'initial');await expect(page.locator('#world-map-open')).toBeHidden();expect(await page.locator('#game-map').evaluate(e=>e.inert)).toBe(true);
  await page.locator('#enter-garden').click();await expect(page.locator('#game-welcome')).toBeHidden();
  const control=page.locator('#world-map-open');await expect(control).toBeVisible();await expect(control).toBeInViewport({ratio:1});const box=await control.boundingBox();expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);expect(await accessibleCenter(control)).toBe(true);
  const tools=await page.locator('.world-tools>button').evaluateAll(a=>a.map(e=>{const b=e.getBoundingClientRect();return {id:e.id,x:b.x,y:b.y,width:b.width,height:b.height};}));for(let i=0;i<tools.length;i++)for(let j=i+1;j<tools.length;j++){const a=tools[i],b=tools[j];expect(a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y).toBe(false);}
  if(info.project.use.hasTouch)await control.tap();else await control.click();await expect(page.locator('#world-map-dialog')).toBeVisible();await expect(page.locator('.game-stage')).toHaveClass(/scene-paused/);
  await expect(page.locator('#close-world-map')).toBeInViewport({ratio:1});expect(await accessibleCenter(page.locator('#close-world-map'))).toBe(true);await page.keyboard.press('Escape');await expect(page.locator('#world-map-dialog')).toBeHidden();await expect(control).toBeFocused();
  await control.focus();await page.keyboard.press('Enter');await expect(page.locator('#world-map-dialog')).toBeVisible();await page.locator('#world-map-destinations').getByRole('button',{name:'El invernadero',exact:true}).click();await expect(page.locator('#world-map-dialog')).toBeHidden();await expect(page.locator('#world-route')).toHaveAttribute('points',/2020[, ]430/);
  await page.locator('#game-menu').click();await expect(page.locator('#backpack')).toBeVisible();await page.getByRole('tab',{name:'Rincones',exact:true}).click();await expect(page.locator('#map-destinations')).toBeVisible();await page.locator('#close-backpack').click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);rows.push({size,mapButton:box,tools,touch:!!info.project.use.hasTouch});
 }
 await mkdir(output,{recursive:true});await writeFile(`${output}/${info.project.name}-controls.json`,JSON.stringify(rows,null,2));
});
test('B9 etiquetas legibles: proyección, textos largos, foco, colisiones y movimiento reducido',async({page},info)=>{
 test.setTimeout(60000);const rows=[];
 for(const size of sizes(info)){
  await page.setViewportSize(size);await openGame(page);await expect.poll(async()=>Math.min(...(await labelMetrics(page)).map(l=>l.fontPx))).toBeGreaterThanOrEqual(11.9);
  noCollisions(await labelMetrics(page));expect(await hudCollisions(page)).toEqual([]);await page.locator('#station-flowers').focus();await expect(page.locator('#station-flowers .station-label')).toHaveCSS('visibility','visible');
  const initialView=await page.locator('#game-map').getAttribute('viewBox');await page.locator('#world-zoom').click();await expect(page.locator('#world-zoom')).toHaveAttribute('aria-pressed','true');if(Number(initialView.split(' ')[2])<3000)await expect(page.locator('#game-map')).not.toHaveAttribute('viewBox',initialView);await expect.poll(async()=>Math.min(...(await labelMetrics(page)).map(l=>l.fontPx))).toBeGreaterThanOrEqual(11.9);noCollisions(await labelMetrics(page));
  const full='Un rincón de girasoles y margaritas con un nombre ficticio muy largo para comprobar la lectura';
  await page.locator('#station-flowers').evaluate((parent,text)=>{parent.setAttribute('aria-label',`Ir a ${text}`);const old=parent.querySelector('.station-label'),next=old.cloneNode(false);next.textContent=text;old.replaceWith(next);},full);
  await page.locator('#station-flowers').focus();await expect(page.locator('#station-flowers .station-label')).toHaveText(/…$/);await expect(page.locator('#station-flowers')).toHaveAttribute('aria-label',`Ir a ${full}`);await expect(page.locator('#station-flowers .station-label')).toHaveCSS('visibility','visible');
  const metrics=await labelMetrics(page);expect(metrics.find(l=>l.id==='station-flowers').width).toBeLessThanOrEqual(151);noCollisions(metrics);
  expect(await hudCollisions(page)).toEqual([]);const start=await page.locator('#player').getAttribute('transform');await page.keyboard.down('ArrowRight');try{await expect.poll(()=>page.locator('#player').getAttribute('transform')).not.toBe(start);}finally{await page.keyboard.up('ArrowRight');}await expect.poll(()=>hudCollisions(page)).toEqual([]);
  await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('html')).toHaveClass(/motion-muted/);await expect.poll(async()=>Math.min(...(await labelMetrics(page)).map(l=>l.fontPx))).toBeGreaterThanOrEqual(11.9);
  rows.push({size,labels:metrics});await page.emulateMedia({reducedMotion:'no-preference'});
 }
 await mkdir(output,{recursive:true});await writeFile(`${output}/${info.project.name}-labels.json`,JSON.stringify(rows,null,2));
});
