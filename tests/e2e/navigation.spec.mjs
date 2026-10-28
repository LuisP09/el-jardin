import {test,expect,openGame,items,journal,games,closePhase,savedGame} from './fixtures.mjs';

test('Bienvenida, entrada y jardín sin errores',async({page})=>{
 await openGame(page,'initial');await expect(page.locator('#game-welcome')).toBeVisible();
 await page.locator('#enter-garden').click();await expect(page.locator('#game-welcome')).toBeHidden();await expect(page.locator('#game-map')).toBeVisible();
});
test('Mapa e inventario abren y cierran con sus controles',async({page})=>{
 await openGame(page);await page.locator('#world-map-open').click();await expect(page.locator('#world-map-dialog')).toBeVisible();await page.locator('#close-world-map').click();await expect(page.locator('#world-map-dialog')).toBeHidden();
 await page.locator('#game-menu').click();await expect(page.locator('#backpack')).toBeVisible();await page.getByRole('tab',{name:'Ajustes',exact:true}).click();await expect(page.locator('#pocket-settings')).toBeVisible();await page.locator('#close-backpack').click();await expect(page.locator('#backpack')).toBeHidden();
});
test('Diario, minijuego y ayuda permiten salir',async({page})=>{
 await openGame(page);await journal(page);await closePhase(page);await games(page);await page.getByRole('button',{name:'Algo sencillo',exact:true}).click();await page.getByRole('button',{name:'Ver la postal completa',exact:true}).click();await expect(page.getByRole('button',{name:'Guardar en mi cuaderno',exact:true})).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#phase-two-dialog')).toBeHidden();
 await page.locator('#game-help').click();await expect(page.locator('#help-dialog')).toBeVisible();await page.locator('#close-help').click();await expect(page.locator('#help-dialog')).toBeHidden();
});
test('Controles de movimiento cambian y guardan la posición',async({page,isMobile})=>{
 await openGame(page);const original=(await savedGame(page)).position;
 const right=page.getByRole('button',{name:'Caminar a la derecha',exact:true});await right.hover();await page.mouse.down();
 try{await expect.poll(async()=>Number((await page.locator('#player').getAttribute('transform')).match(/translate\(([^ ]+)/)[1])).toBeGreaterThan(original.x+4);}finally{await page.mouse.up();}
 await expect.poll(async()=>(await savedGame(page)).position.x).toBeGreaterThan(original.x);
});
test('Selección de destino en mapa inicia navegación',async({page})=>{
 await openGame(page);await page.locator('#world-map-open').click();await page.locator('#world-map-destinations').getByRole('button',{name:'El invernadero',exact:true}).click();await expect(page.locator('#world-map-dialog')).toBeHidden();await expect(page.locator('#player')).toHaveClass(/walking/);await expect(page.locator('#world-route')).toHaveAttribute('points',/2020[, ]430/);
});
