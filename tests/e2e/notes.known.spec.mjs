import {test,expect,openGame,journal,savedGame} from './fixtures.mjs';
test('N04 @known: pulsar Guardar con borrador pendiente debe confirmar la nota',async({page},testInfo)=>{
 await openGame(page);await journal(page);await page.locator('#journal-title').fill('Puntero ficticio');await page.locator('#journal-words').fill('Texto ficticio del recorrido de puntero.');
 await expect(page.getByRole('button',{name:'Reintentar guardado',exact:true})).toBeVisible();
 const save=page.getByRole('button',{name:'Guardar nota',exact:true}),before=await save.boundingBox();
 await page.mouse.move(before.x+before.width/2,before.y+before.height/2);await page.mouse.down();const after=await save.boundingBox();await page.mouse.up();
 await testInfo.attach('save-button-bounds',{body:Buffer.from(JSON.stringify({before,after})),contentType:'application/json'});
 await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');expect((await savedGame(page)).phase2.journal.entries.some(n=>n.title==='Puntero ficticio')).toBe(true);
});
