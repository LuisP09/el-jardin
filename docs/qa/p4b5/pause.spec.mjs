import {test,expect,openGame} from '../../../tests/e2e/fixtures.mjs';
test('Probe native pause readiness and selector time invariance',async({page},info)=>{
 await openGame(page,'river');await page.goto('/?preview=1&qa=river&river-pilot=1');await page.locator('#game-interact').click();await expect(page.locator('#river-map')).toBeVisible();
 await page.getByRole('button',{name:'Soltar un barquito',exact:true}).click();await page.getByRole('button',{name:'Pausar animaciones del río',exact:true}).click();
 const result=await page.evaluate(async()=>{const a=document.querySelector('.river-duck').getAnimations()[0],read=()=>({time:a.currentTime,pending:a.pending,state:a.playState});const before=read();await a.ready;const ready=read();await new Promise(requestAnimationFrame);const next=read();return{before,ready,next};});
 await page.evaluate(()=>{window.__probeDuck=document.querySelector('.river-duck').getAnimations()[0];window.__probeTime=window.__probeDuck.currentTime;});await page.locator('[data-qa-river]').click();
 const after=await page.evaluate(()=>({same:document.querySelector('.river-duck').getAnimations()[0]===window.__probeDuck,time:window.__probeDuck.currentTime,before:window.__probeTime,pending:window.__probeDuck.pending,state:window.__probeDuck.playState}));
 await page.getByRole('button',{name:'Reanudar animaciones del río',exact:true}).click();
 const sameTask=await page.evaluate(async()=>{const button=[...document.querySelectorAll('button')].find(n=>n.textContent==='Pausar animaciones del río');button.click();const a=document.querySelector('.river-duck').getAnimations()[0],before={time:a.currentTime,pending:a.pending,state:a.playState};await a.ready;return{before,ready:{time:a.currentTime,pending:a.pending,state:a.playState}};});
 expect(after.same).toBe(true);expect(after.time).toBe(after.before);expect(result.next.time).toBe(result.ready.time);await info.attach('native-pause-readiness',{body:JSON.stringify({result,after,sameTask}),contentType:'application/json'});
});
