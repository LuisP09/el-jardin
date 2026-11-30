import {test,expect,openGame,journal,savedGame} from './fixtures.mjs';
test('N04: pulsar Guardar con borrador persistido debe confirmar la nota',async({page},testInfo)=>{
 await openGame(page);await journal(page);await page.locator('#journal-title').fill('Puntero ficticio');await page.locator('#journal-words').fill('Texto ficticio del recorrido de puntero.');
 expect((await savedGame(page)).phase2.journal.draft.text).toBe('Texto ficticio del recorrido de puntero.');await expect(page.locator('.journal-save-hint')).toContainText('guardados');await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toHaveCount(0);
 const save=page.getByRole('button',{name:'Guardar nota',exact:true}),before=await save.boundingBox();
 await page.mouse.move(before.x+before.width/2,before.y+before.height/2);await page.mouse.down();const after=await save.boundingBox();await page.mouse.up();
 for(const key of ['x','y','width','height'])expect(after[key],key).toBeCloseTo(before[key],1);
 await testInfo.attach('save-button-bounds',{body:Buffer.from(JSON.stringify({before,after})),contentType:'application/json'});
 await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');expect((await savedGame(page)).phase2.journal.entries.some(n=>n.title==='Puntero ficticio')).toBe(true);await page.reload();await journal(page);await expect(page.locator('#journal-words')).toHaveValue('Texto ficticio del recorrido de puntero.');
});
