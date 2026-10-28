import {test,expect,openGame} from './fixtures.mjs';
test('V03 @known: controles inferiores deben medir al menos 44 px',async({page})=>{
 await openGame(page);for(const id of ['game-rest','game-help'])expect.soft((await page.locator('#'+id).boundingBox()).height,id).toBeGreaterThanOrEqual(44);
});
