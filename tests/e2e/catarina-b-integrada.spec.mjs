import {test,expect,openGame,games} from './fixtures.mjs';
const card='[data-game="catarina"]', host='[data-clear-wings-root]';
async function enter(page){await openGame(page);await games(page);await page.locator(card).scrollIntoViewIfNeeded();await page.locator(card).click();await expect(page.locator(host).locator('#mode-create')).toBeVisible();}
test('Catarina B: Crear conserva orden, despertar, pausa, regreso y sesión nueva',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await enter(page);const q=page.locator(host);
 await expect(q.locator('[data-point]')).toHaveCount(12);await expect(page.locator('#close-phase-two')).toBeFocused();
 await page.evaluate(()=>{window.__p9zWrites=[];for(const n of ['setItem','removeItem','clear']){const old=Storage.prototype[n];Storage.prototype[n]=function(...a){if(this===localStorage)window.__p9zWrites.push(n);return old.apply(this,a)}}});
 await q.locator('[data-point="0"]').click();await q.locator('[data-point="1"]').click();await expect(q.locator('[data-point="0"]')).toHaveAttribute('aria-pressed','true');
 await q.locator('#start').click();await q.locator('#pause').click();await expect(q.locator('#next-plant')).toBeDisabled();await q.locator('#pause').click();await q.locator('#next-plant').click();await expect(q.locator('[data-point][data-awake="true"]')).toHaveCount(1);await q.locator('#show-all').click();await expect(q.locator('[data-point][data-awake="true"]')).toHaveCount(2);
 await page.locator('#close-phase-two').click();await expect(page.locator(card)).toBeFocused();await expect(page.locator(host)).toHaveCount(0);expect(await page.evaluate(()=>window.__p9zWrites)).toEqual([]);
 await page.locator(card).click();await expect(q.locator('[data-point][aria-pressed="true"]')).toHaveCount(0);await page.keyboard.press('Escape');await expect(page.locator(card)).toBeFocused();
});
test('Catarina B: Libre con teclado mantiene trazos independientes, deshacer y flores',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await enter(page);const q=page.locator(host);await q.locator('#mode-free').click();await q.locator('#draw-surface').focus();
 for(let i=0;i<2;i++){await page.keyboard.press('Enter');await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');await page.keyboard.press('Space');await page.keyboard.press('ArrowDown');}
 const route=q.locator('#route-future');expect(((await route.getAttribute('d')).match(/M /g)||[]).length).toBe(2);await q.locator('#undo').click();expect(((await route.getAttribute('d')).match(/M /g)||[]).length).toBe(1);
 await q.locator('#start').click();await q.locator('#show-all').click();await expect(q.locator('#free-blooms g').first()).toBeAttached();await page.locator('#close-phase-two').click();await expect(page.locator(card)).toBeFocused();
});
test('Catarina B: edición de variedades, ideas, observación y composición reversible',async({page})=>{
 await enter(page);const q=page.locator(host);await q.locator('#edit-plants').click();await q.locator('[data-point="0"]').click();await expect(q.locator('[data-plant-type]')).toHaveCount(7);await q.locator('[data-plant-type="sprig"]').click();await expect(q.locator('[data-point="0"]')).toHaveAccessibleName(/Plantita/);await q.locator('#edit-plants').click();
 await q.locator('#ideas summary').click();await expect(q.locator('[data-idea]')).toHaveCount(7);await q.locator('[data-idea="line"]').click();await q.locator('#idea-apply').click();await expect(q.locator('[data-point][aria-pressed="true"]')).toHaveCount(4);await q.locator('#undo').click();await expect(q.locator('[data-point][aria-pressed="true"]')).toHaveCount(0);
 await q.locator('#observe').click();await expect(q.locator('#observe')).toHaveText('Volver a editar');await q.locator('#observe').click();await expect(q.locator('#observe')).toHaveText('Solo observar');await page.keyboard.press('Escape');await expect(page.locator(card)).toBeFocused();
});
