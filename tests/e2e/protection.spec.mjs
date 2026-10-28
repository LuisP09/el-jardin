import {test,expect,openGame,savedGame} from './fixtures.mjs';
test('Toque o clic real en jardinería planta una semilla y conserva progreso',async({page,hasTouch})=>{
 await openGame(page);const interact=page.locator('#game-interact');if(hasTouch)await interact.tap();else await interact.click();
 const plot=page.getByRole('button',{name:'Lugar 2: tierra lista para sembrar',exact:true});if(hasTouch)await plot.tap();else await plot.click();
 await expect.poll(async()=>(await savedGame(page)).plots.flowers[1]).toEqual({type:'sunflower',stage:1});await page.reload();expect((await savedGame(page)).plots.flowers[1]).toEqual({type:'sunflower',stage:1});
});
test('SecurityError de lectura protege el original sin inicializar otra partida',async({page})=>{
 await page.addInitScript(()=>{const read=Storage.prototype.getItem;window.__qaReadOriginal=key=>read.call(localStorage,key);Storage.prototype.getItem=function(key){if(key==='isis-game-v2')throw new DOMException('Ficticio','SecurityError');return read.call(this,key);};});
 await openGame(page);await expect(page.locator('#game-welcome')).toContainText('paseo será temporal');const before=await page.evaluate(()=>window.__qaReadOriginal('isis-game-v2'));await page.locator('#enter-garden').click();expect(await page.evaluate(()=>window.__qaReadOriginal('isis-game-v2'))).toBe(before);
});
test('Registro de recuperación incompatible muestra protección y conserva evidencia',async({page})=>{
 await page.addInitScript(()=>{if(location.pathname==='/')localStorage.setItem('isis-restore-pending-v1','{registro ficticio');});
 await openGame(page);await expect(page.locator('#game-welcome')).toContainText('recuperación');const before=await page.evaluate(()=>localStorage.getItem('isis-game-v2'));await page.locator('#enter-garden').click();expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe(before);expect(await page.evaluate(()=>localStorage.getItem('isis-restore-pending-v1'))).toBe('{registro ficticio');
});
