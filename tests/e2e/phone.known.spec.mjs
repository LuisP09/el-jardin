import {test,expect,openGame,games,accessibleCenter} from './fixtures.mjs';
test('V01 @known: HUD no debe superponerse al título de bienvenida',async({page})=>{
 await openGame(page,'initial');const overlap=await page.evaluate(()=>{const title=document.querySelector('#game-welcome h1').getBoundingClientRect();return ['world-map-open','sit-with-luci','world-zoom'].filter(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.left<title.right&&r.right>title.left&&r.top<title.bottom&&r.bottom>title.top;});});
 expect(overlap,'Controles que invaden el título de bienvenida').toEqual([]);
});
test('V02 @known: cierre de minijuegos íntegro y alcanzable en 320 px',async({page})=>{
 await openGame(page);await games(page);const close=page.locator('#close-phase-two');await expect(close).toBeInViewport({ratio:1});expect(await accessibleCenter(close),'El centro del cierre debe recibir el toque').toBe(true);await close.click();await expect(page.locator('#phase-two-dialog')).toBeHidden();
});
