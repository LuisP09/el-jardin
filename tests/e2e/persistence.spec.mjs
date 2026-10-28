import {readFile} from 'node:fs/promises';
import {parseBackup} from '../../daily-core.js';
import {test,expect,openGame,items,journal,closePhase,savedGame} from './fixtures.mjs';

test('Nota ficticia activada por teclado se guarda y vuelve después de recargar',async({page})=>{
 await openGame(page);await journal(page);await page.getByLabel('Título (opcional)',{exact:true}).fill('Nota E2E ficticia');await page.getByLabel('Lo que quiero escribir',{exact:true}).fill('Texto inventado para las pruebas.');await page.getByRole('button',{name:'Guardar nota',exact:true}).press('Enter');await expect(page.locator('#phase-two-status')).toContainText('permanece contigo');
 await page.reload();await journal(page);await expect(page.getByRole('button',{name:/Nota E2E ficticia/})).toBeVisible();expect((await savedGame(page)).phase2.journal.entries.find(n=>n.title==='Nota E2E ficticia').text).toBe('Texto inventado para las pruebas.');
});
test('Borrador pendiente se conserva al salir del diario y recargar',async({page})=>{
 await openGame(page);await journal(page);await page.getByLabel('Lo que quiero escribir',{exact:true}).fill('Borrador E2E ficticio');await closePhase(page);await page.reload();await journal(page);await expect(page.locator('#journal-words')).toHaveValue('Borrador E2E ficticio');
});
test('Decoración persiste y una copia descargada valida su formato público',async({page})=>{
 await openGame(page);await items(page);await page.locator('#open-personalize').click();await page.getByRole('button',{name:'❀ Maceta',exact:true}).click();await expect(page.locator('#extras-status')).toContainText('colocada y guardada');const decorations=(await savedGame(page)).decorations;expect(decorations).toHaveLength(1);
 await page.reload();expect((await savedGame(page)).decorations).toEqual(decorations);await items(page);await page.locator('#open-personalize').click();await page.getByRole('tab',{name:'Mi copia',exact:true}).click();const pending=page.waitForEvent('download');await page.locator('#export-garden').click();const download=await pending;expect(download.suggestedFilename()).toBe('jardin-de-isis.json');const copy=parseBackup(await readFile(await download.path(),'utf8'));expect(copy.game.decorations).toEqual(decorations);
});
test('Carga corrupta protege bytes y diario informa bloqueo',async({page})=>{
 await openGame(page,'blocked');await expect(page.locator('#game-welcome')).toContainText('paseo será temporal');await page.locator('#enter-garden').click();await journal(page);await page.locator('#journal-words').fill('Temporal ficticio');await page.getByRole('button',{name:'Guardar nota',exact:true}).press('Enter');await expect(page.locator('#phase-two-status')).toContainText('Guardado protegido');expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe('{ficticio corrupto');
});
test('QuotaExceededError deja nota en memoria y permite reintentar',async({page})=>{
 await openGame(page);const before=await page.evaluate(()=>localStorage.getItem('isis-game-v2'));
 await page.evaluate(()=>{const original=Storage.prototype.setItem;window.__qaRestoreWrite=()=>{Storage.prototype.setItem=original;};Storage.prototype.setItem=function(key,value){if(key==='isis-game-v2')throw new DOMException('Ficticio','QuotaExceededError');return original.call(this,key,value);};});
 await journal(page);await page.locator('#journal-words').fill('Pendiente ficticio');await page.getByRole('button',{name:'Guardar nota',exact:true}).press('Enter');await expect(page.locator('#phase-two-status')).toContainText('No se pudo guardar');expect(await page.evaluate(()=>localStorage.getItem('isis-game-v2'))).toBe(before);
 await page.evaluate(()=>window.__qaRestoreWrite());await page.getByRole('button',{name:'Reintentar guardado',exact:true}).click();await expect(page.locator('#phase-two-status')).toContainText('guardados');expect((await savedGame(page)).phase2.journal.draft.text).toBe('Pendiente ficticio');
});
