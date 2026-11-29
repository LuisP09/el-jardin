import {test,expect,openGame,journal,savedGame} from './fixtures.mjs';
async function instrument(page){
 await page.evaluate(()=>{
  window.__n04=[];
  window.__n04Measure=event=>{
   const save=document.querySelector('.journal-toolbar button[type=submit]');if(!save)return;
   const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};
   const body=document.querySelector('#phase-two-body'),toolbar=document.querySelector('.journal-toolbar'),retry=toolbar.children[2],vv=visualViewport;
   const style=getComputedStyle(toolbar),bs=getComputedStyle(save);
   window.__n04.push({event,time:performance.now(),button:rect(save),toolbar:rect(toolbar),editor:rect(document.querySelector('#journal-editor')),dialog:rect(document.querySelector('#phase-two-dialog')),body:{...rect(body),scrollTop:body.scrollTop,scrollHeight:body.scrollHeight,clientHeight:body.clientHeight},scrollY,innerHeight,visualViewport:vv?{height:vv.height,width:vv.width,offsetTop:vv.offsetTop,offsetLeft:vv.offsetLeft,scale:vv.scale}:null,focus:document.activeElement.id,focusTag:document.activeElement.tagName,editorFocused:document.querySelector('#journal-editor').contains(document.activeElement),retryDisplay:getComputedStyle(retry).display,retryHidden:retry.hidden,retryVisible:getComputedStyle(retry).visibility,status:document.querySelector('#phase-two-status').textContent,hintState:document.querySelector('.journal-save-hint').textContent,css:{position:style.position,top:style.top,gridRows:style.gridTemplateRows,gap:style.rowGap,overflowAnchor:getComputedStyle(body).overflowAnchor,transform:bs.transform}});
  };
  for(const event of ['pointerdown','pointerup','click','blur','scroll'])document.addEventListener(event,()=>{window.__n04Measure(event);if(event==='blur')queueMicrotask(()=>window.__n04Measure('blur:microtask'));},true);
  for(const id of ['journal-title','journal-words'])document.getElementById(id).addEventListener('blur',()=>window.__n04Measure('blur:target-handler-complete'));
  new MutationObserver(list=>{if(list.some(m=>m.type==='attributes'||m.target.classList?.contains('journal-save-hint')))window.__n04Measure('visual-update');}).observe(document.querySelector('#phase-two-body'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 });
}
test('N04 diagnóstico: guardar no desplaza coordenadas ni pierde el click durante blur',async({page},info)=>{
 await openGame(page);await journal(page);await instrument(page);
 await page.locator('#journal-title').fill('Regresión ficticia N04');await page.locator('#journal-words').fill('Texto inventado para comprobar el gesto de guardado.');expect((await savedGame(page)).phase2.journal.draft.text).toBe('Texto inventado para comprobar el gesto de guardado.');await expect(page.locator('.journal-save-hint')).toContainText('guardados');await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toHaveCount(0);
 const save=page.getByRole('button',{name:'Guardar nota',exact:true}),before=await save.boundingBox();await page.evaluate(()=>window.__n04Measure('before-pointerdown'));
 await page.mouse.move(before.x+before.width/2,before.y+before.height/2);await page.mouse.down();const after=await save.boundingBox();await page.mouse.up();await page.evaluate(()=>window.__n04Measure('after-pointerup'));
 await info.attach('n04-layout',{body:Buffer.from(JSON.stringify({before,after,samples:await page.evaluate(()=>window.__n04)})),contentType:'application/json'});
 for(const key of ['x','y','width','height'])expect(after[key],key).toBeCloseTo(before[key],1);
 await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');expect((await savedGame(page)).phase2.journal.entries.some(n=>n.title==='Regresión ficticia N04')).toBe(true);
 await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toHaveCount(0);await page.evaluate(()=>window.__n04Measure('saved-complete'));await info.attach('n04-final-state',{body:Buffer.from(JSON.stringify(await page.evaluate(()=>window.__n04.at(-1)))),contentType:'application/json'});if([320,390].includes(page.viewportSize().width))await page.screenshot({path:info.outputPath(`n04-after-${page.viewportSize().width}.png`)});
});

for(const motion of ['no-preference','reduce'])test(`N04 blocked, foco y auxiliar oculto accesible: ${motion}`,async({page})=>{
 await page.emulateMedia({reducedMotion:motion});await openGame(page,'blocked');await page.locator('#enter-garden').click();await journal(page);
 const retry=page.locator('.journal-toolbar').getByText('Reintentar guardado',{exact:true});await expect(retry).toBeHidden();
 await page.locator('#journal-title').fill('Ficticio bloqueado');await page.locator('#journal-words').fill('Solo un texto ficticio.');await expect(retry).toBeVisible();
 await page.getByRole('button',{name:'Guardar nota',exact:true}).click();await expect(page.locator('#phase-two-status')).toContainText('Guardado protegido');await expect(page.locator('#phase-two-status')).not.toContainText('permanece contigo');
 expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe('{ficticio corrupto');await page.locator('#journal-title').focus();await expect(page.locator('#journal-title')).toBeFocused();
});
