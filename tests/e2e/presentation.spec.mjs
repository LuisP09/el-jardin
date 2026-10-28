import {test,expect,openGame,journal,closePhase,accessibleCenter} from './fixtures.mjs';
test('Diálogo desplazable, sin overflow horizontal y cierre alcanzable',async({page})=>{
 await openGame(page);await journal(page);const dialog=page.locator('#phase-two-dialog');await expect(dialog).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBe(true);
 const editor=page.locator('#journal-words');await editor.scrollIntoViewIfNeeded();await expect(editor).toBeInViewport();await expect(page.locator('#close-phase-two')).toBeInViewport({ratio:1});expect(await accessibleCenter(page.locator('#close-phase-two'))).toBe(true);await closePhase(page);
});
test('Movimiento reducido del contexto activa la preferencia y mantiene salida',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await openGame(page);await expect(page.locator('html')).toHaveClass(/motion-muted/);await page.locator('#game-menu').click();await page.getByRole('tab',{name:'Ajustes',exact:true}).click();await expect(page.locator('#motion-toggle')).toBeDisabled();await expect(page.locator('#motion-toggle')).toContainText('Movimiento reducido activo');await page.locator('#close-backpack').click();
});
test('Referencia PNG determinista del diálogo de ayuda',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await openGame(page);await page.locator('#game-help').click();await expect(page.locator('#help-dialog')).toHaveScreenshot('ayuda.png',{animations:'disabled',caret:'hide',scale:'css'});await page.locator('#close-help').click();
});
