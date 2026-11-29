import {test,expect,openGame,journal,games,closePhase,savedGame,accessibleCenter} from './fixtures.mjs';

async function draft(page){
 await openGame(page);await journal(page);
 await page.locator('#journal-title').fill('Regresión ficticia N04');
 await page.locator('#journal-words').fill('Texto inventado para comprobar el gesto de guardado.');
 expect((await savedGame(page)).phase2.journal.draft.text).toBe('Texto inventado para comprobar el gesto de guardado.');
 await expect(page.locator('.journal-save-hint')).toContainText('guardados');
 await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toHaveCount(0);
}
async function observeGesture(page){
 await page.evaluate(()=>{
  window.__qaGesture=[];const button=document.querySelector('.journal-toolbar button[type=submit]');
  for(const type of ['pointerdown','pointerup','click'])button.addEventListener(type,e=>window.__qaGesture.push({type:e.type,pointerType:e.pointerType,bounds:(()=>{const r=button.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};})()}));
 });
}
async function confirmNote(page){
 await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');
 expect((await savedGame(page)).phase2.journal.entries.some(n=>n.title==='Regresión ficticia N04')).toBe(true);
 await page.reload();await journal(page);await expect(page.getByRole('button',{name:/Regresión ficticia N04/})).toBeVisible();
}

test('N04: mouse mantiene el botón estable entre down, blur y up y conserva la nota',async({page},info)=>{
 await draft(page);await observeGesture(page);
 const save=page.getByRole('button',{name:'Guardar nota',exact:true}),before=await save.boundingBox();
 await page.mouse.move(before.x+before.width/2,before.y+before.height/2);await page.mouse.down();
 const after=await save.boundingBox();await page.mouse.up();
 await info.attach('save-bounds',{body:Buffer.from(JSON.stringify({before,after})),contentType:'application/json'});
 for(const key of ['x','y','width','height'])expect(after[key],key).toBeCloseTo(before[key],1);
 expect((await page.evaluate(()=>window.__qaGesture)).map(e=>e.type)).toEqual(['pointerdown','pointerup','click']);
 await confirmNote(page);
});

test.describe('Entrada táctil simulada',()=>{
 test.use({hasTouch:true});
 test('N04: tap real completa Guardar y conserva la nota al recargar',async({page},info)=>{
  await draft(page);await observeGesture(page);
  await page.getByRole('button',{name:'Guardar nota',exact:true}).tap();
  const events=await page.evaluate(()=>window.__qaGesture);
  expect(events.map(e=>e.type)).toEqual(['pointerdown','pointerup','click']);
  expect(events[0].pointerType).toBe('touch');for(const key of ['x','y','width','height'])expect(events[1].bounds[key],key).toBeCloseTo(events[0].bounds[key],1);await info.attach('touch-bounds',{body:Buffer.from(JSON.stringify({before:events[0].bounds,after:events[1].bounds})),contentType:'application/json'});await confirmNote(page);
 });
});

test('N04: fallo de escritura y reintento por puntero no confirman guardado falso',async({page})=>{
 await openGame(page);const original=await page.evaluate(()=>localStorage.getItem('isis-game-v2'));
 await page.evaluate(()=>{const write=Storage.prototype.setItem;window.__qaRestore=()=>{Storage.prototype.setItem=write;};Storage.prototype.setItem=function(k,v){if(k==='isis-game-v2')throw new DOMException('Ficticio','QuotaExceededError');return write.call(this,k,v);};});
 await journal(page);await page.locator('#journal-words').fill('Pendiente ficticio por puntero');
 await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Guardar nota',exact:true}).click();
 await expect(page.locator('#phase-two-status')).toContainText('No se pudo guardar');
 await expect(page.locator('#phase-two-status')).not.toContainText('permanece contigo');
 expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe(original);
 await page.evaluate(()=>window.__qaRestore());await page.getByRole('button',{name:'Reintentar guardado',exact:true}).click();
 await expect(page.locator('#phase-two-status')).toContainText('guardados');
 expect((await savedGame(page)).phase2.journal.entries.some(n=>n.text==='Pendiente ficticio por puntero')).toBe(true);
 await expect(page.locator('.journal-save-hint')).not.toContainText('No se pudo guardar');await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toHaveCount(0);await page.reload();await journal(page);await expect(page.locator('#journal-words')).toHaveValue('Pendiente ficticio por puntero');
});

test('V01: bienvenida y carga protegida apartan HUD/foco y restauran mapa al entrar',async({page})=>{
 for(const [scenario,entry] of [['initial','#enter-garden'],['initial','[data-entry-launch=games]'],['initial','[data-entry-launch=journal]'],['blocked','#enter-garden']]){
  await openGame(page,scenario);await expect(page.locator('#game-welcome')).toBeVisible();
  for(const id of ['world-map-open','sit-with-luci','world-zoom'])await expect(page.locator('#'+id)).toBeHidden();
  expect(await page.locator('#game-map').evaluate(e=>e.inert)).toBe(true);
  const overlap=await page.evaluate(()=>{const t=document.querySelector('#game-welcome h1').getBoundingClientRect();return ['world-map-open','sit-with-luci','world-zoom'].filter(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.left<t.right&&r.right>t.left&&r.top<t.bottom&&r.bottom>t.top;});});
  expect(overlap).toEqual([]);
  await page.locator(entry).focus();await page.keyboard.press('Enter');await expect(page.locator('#game-welcome')).toBeHidden();
  if(entry.includes('entry-launch'))await closePhase(page);
  expect(await page.locator('#game-map').evaluate(e=>e.inert)).toBe(false);
  await page.locator('#world-map-open').click();await expect(page.locator('#world-map-dialog')).toBeVisible();
  await page.locator('#close-world-map').click();await expect(page.locator('#world-map-dialog')).toBeHidden();
 }
});

test('V03: ambos controles del pie miden 44 px, no se solapan y abren/salen',async({page})=>{
 await openGame(page);const boxes=[];
 for(const [id,dialog,close] of [['game-rest','breath-dialog','close-breath'],['game-help','help-dialog','close-help']]){
  const button=page.locator('#'+id),box=await button.boundingBox();boxes.push(box);
  expect(box.height,id).toBeGreaterThanOrEqual(44);await expect(button).toBeInViewport({ratio:1});expect(await accessibleCenter(button)).toBe(true);
  await button.click();await expect(page.locator('#'+dialog)).toBeVisible();
  await page.locator('#'+close).click();await expect(page.locator('#'+dialog)).toBeHidden();
 }
 expect(boxes[0].x+boxes[0].width).toBeLessThanOrEqual(boxes[1].x);
});

test('V02: título largo con respaldo, foco y cierre por teclado, incluso al reducir viewport a la mitad',async({page})=>{
 await openGame(page);await games(page);const original=page.viewportSize();
 for(const half of [false,true]){
  if(half){await games(page);await page.setViewportSize({width:Math.floor(original.width/2),height:Math.floor(original.height/2)});}
  await page.locator('#phase-two-title').evaluate(e=>{e.textContent='Un ratito para mí: pequeñas pausas y descubrimientos del jardín';});
  expect(await page.locator('#phase-two-body').evaluate(e=>e.clientHeight),'Espacio útil para el contenido').toBeGreaterThanOrEqual(80);
  const close=page.locator('#close-phase-two');await expect(close).toBeInViewport({ratio:1});expect(await accessibleCenter(close)).toBe(true);
  expect(await page.locator('#phase-two-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);
  await close.focus();await expect(close).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('#phase-two-dialog')).toBeHidden();
 }
});
