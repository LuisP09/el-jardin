import {readFile} from 'node:fs/promises';
import {test,expect,openGame,savedGame} from './fixtures.mjs';
for(const type of ['sunflower','daisy'])test(`Piloto ${type} explícito, reversible, sin alterar guardado ni botones de jardinería`,async({page},info)=>{
 await page.route('**/__qa/refined.mjs',async r=>r.fulfill({contentType:'text/javascript',body:(await readFile('docs/prototypes/flowers/refined.mjs','utf8')).replace('./original.mjs','/__qa/original.mjs')}));
 await page.route('**/__qa/original.mjs',async r=>r.fulfill({contentType:'text/javascript',body:await readFile('docs/prototypes/flowers/original.mjs','utf8')}));
 await page.route('**/__qa/pilot.mjs',async r=>r.fulfill({contentType:'text/javascript',body:await readFile('docs/prototypes/flowers/pilot.mjs','utf8')}));
 await openGame(page);const before=await page.evaluate(()=>localStorage.getItem('isis-game-v2'));
 await page.evaluate(async()=>{const art=await import('/__qa/refined.mjs'),pilot=await import('/__qa/pilot.mjs');const {bloomSVG:current}=await import('/gardening.js');window.__qaRemovePilot=pilot.installPilot({...art,original:current});});
 expect(await page.locator('[data-qa-refined]').count()).toBe(0);await page.locator('#qa-flower-variant').click();expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe(before);
 await page.locator('#game-interact').click();await expect(page.locator('[data-qa-refined]')).toHaveCount(1);
 const slot=page.locator('.garden-slot').nth(1);const box=await slot.boundingBox();await page.locator(`[data-garden-tool="${type}"]`).click();await slot.click();await expect(slot).toHaveAttribute('data-stage','1');
 await page.locator('[data-garden-tool="water"]').click();await slot.click();await expect(slot).toHaveAttribute('data-stage','2');await slot.click();await expect(slot).toHaveAttribute('data-stage','3');await expect(slot.locator('[data-qa-refined]')).toHaveCount(1);expect(await slot.locator('[data-qa-refined]').evaluate(e=>e.querySelectorAll('*').length+1)).toBe(type==='daisy'?19:29);
 const matureBox=await slot.boundingBox();expect(matureBox.width).toBeCloseTo(box.width,1);expect(matureBox.height).toBeCloseTo(box.height,1);expect((await savedGame(page)).plots.flowers[1]).toEqual({type,stage:3});
 const bytes=await page.evaluate(()=>localStorage.getItem('isis-game-v2'));await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('html')).toHaveClass(/motion-muted/);await expect(slot.locator('.flower-stem')).toHaveCSS('animation-name','none');
 await page.locator('#gardening-dialog').screenshot({path:`docs/prototypes/flowers/evidence-b3/pilot-${info.project.name}-${type}-refined.png`,animations:'disabled'});await page.evaluate(()=>window.__qaRemovePilot());await page.locator('#gardening-dialog').screenshot({path:`docs/prototypes/flowers/evidence-b3/pilot-${info.project.name}-${type}-original.png`,animations:'disabled'});await expect(page.locator('[data-qa-refined]')).toHaveCount(0);expect(await slot.boundingBox()).toEqual(matureBox);expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe(bytes);
});
