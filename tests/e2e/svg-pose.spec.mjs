import {test,expect,openGame} from './fixtures.mjs';
test('B11 pose SVG: pausa sin reescritura, reparación externa y movimiento vivo',async({page})=>{
 await openGame(page);await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#game-menu').click();
 await expect(page.locator('#actor-upper')).toHaveAttribute('transform','translate(0 0) rotate(0)');
 const result=await page.evaluate(async()=>{
  const ids=['actor-upper','actor-leg-left','actor-leg-right','actor-arm-left','actor-arm-right','actor-shadow','luci'];const nodes=ids.map(id=>document.getElementById(id));
  const snapshot=()=>nodes.map(n=>[n.id,n.getAttribute(n.id==='actor-shadow'?'rx':'transform')]);const before=snapshot();let count=0;
  const mo=new MutationObserver(rs=>count+=rs.length);for(const n of nodes)mo.observe(n,{attributes:true,attributeFilter:['transform','rx']});
  for(let i=0;i<6;i++)await new Promise(requestAnimationFrame);mo.disconnect();
  return {before,after:snapshot(),count};
 });expect(result.after).toEqual(result.before);expect(result.count).toBe(0);
 await page.evaluate(()=>{document.querySelector('#actor-arm-left').setAttribute('transform','scale(9)');document.querySelector('#luci').setAttribute('transform','scale(9)');});
 await expect(page.locator('#actor-arm-left')).not.toHaveAttribute('transform','scale(9)');await expect(page.locator('#luci')).not.toHaveAttribute('transform','scale(9)');
 await page.locator('#close-backpack').click();const before=await page.locator('#player').getAttribute('transform'),luciBefore=await page.locator('#luci').getAttribute('transform');await page.keyboard.down('ArrowRight');try{await expect(page.locator('#player')).not.toHaveAttribute('transform',before);await expect(page.locator('#player')).toHaveAttribute('data-facing','right');await expect(page.locator('#luci')).not.toHaveAttribute('transform',luciBefore);}finally{await page.keyboard.up('ArrowRight');}
 await page.emulateMedia({reducedMotion:'no-preference'});const pose=await page.locator('#actor-upper').getAttribute('transform');await expect(page.locator('#actor-upper')).not.toHaveAttribute('transform',pose);
});
