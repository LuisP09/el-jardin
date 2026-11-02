import {test,expect,openGame} from './fixtures.mjs';
const D='#phase-two-dialog',R='[data-clear-wings-root]',F='[data-cw-fly]';
async function enter(page){
 await openGame(page);await page.goto('/?preview=1&qa=world&clear-wings-pilot=1');
 await page.locator('#game-menu').click();await page.locator('#tab-settings').click();
}
async function open(page){await page.locator('#qa-clear-wings').click();await expect(page.locator('#close-phase-two')).toBeFocused();}
async function close(page){await page.getByRole('button',{name:'Volver a Ajustes',exact:true}).click();await expect(page.locator('#qa-clear-wings')).toBeFocused();await expect(page.locator('#tab-settings')).toHaveAttribute('aria-selected','true');}
async function enlargeText(page){await page.locator(D).evaluate(d=>{const nodes=[d.querySelector('h2'),...d.querySelectorAll('[data-clear-wings-root] p,[data-clear-wings-root] strong,[data-clear-wings-root] span,[data-clear-wings-root] button')];for(const[n,font]of nodes.map(n=>[n,parseFloat(getComputedStyle(n).fontSize)]))n.style.fontSize=font*2+'px';});}
for(const c of [{name:'top',width:390,height:844,insets:{top:40,bottom:24,left:0,right:0}},{name:'sides',width:844,height:390,insets:{top:0,bottom:21,left:44,right:44}}]){
 test(`B4 safe close ${c.name}: original failure and text200/reduced/long text`,async({page},info)=>{
  await enter(page);await page.setViewportSize({width:c.width,height:c.height});const cdp=await page.context().newCDPSession(page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:c.insets});
  const measurements=[];
  for(const scaled of [false,true]){
   await open(page);await expect(page.locator('#close-phase-two')).toHaveAttribute('title','Volver a Ajustes');
   if(scaled){await enlargeText(page);await page.locator('.cw-intro').evaluate(n=>n.textContent='Texto ficticio largo para comprobar espacio y salida. '.repeat(4));await page.emulateMedia({reducedMotion:'reduce'});await page.locator('[data-select="daisy"]').click();await page.locator('[data-slot="p5"]').click();await page.locator('[data-invite]').click();await expect(page.locator(R)).toHaveAttribute('data-phase','perched');}
   const m=await page.locator(D).evaluate(d=>{const b=d.querySelector('#close-phase-two'),r=b.getBoundingClientRect(),probe=document.createElement('div');probe.style.cssText='position:absolute;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';d.append(probe);const s=getComputedStyle(probe),env={top:parseFloat(s.paddingTop),right:parseFloat(s.paddingRight),bottom:parseFloat(s.paddingBottom),left:parseFloat(s.paddingLeft)};probe.remove();return{env,close:{x:r.x,y:r.y,w:r.width,h:r.height},overflow:d.scrollWidth>d.clientWidth+1};});
   expect(m.env).toEqual(c.insets);expect(m.close.x).toBeGreaterThanOrEqual(c.insets.left);expect(m.close.y).toBeGreaterThanOrEqual(c.insets.top);expect(m.close.x+m.close.w).toBeLessThanOrEqual(c.width-c.insets.right);expect(m.close.y+m.close.h).toBeLessThanOrEqual(c.height-c.insets.bottom);expect(m.close.w).toBeGreaterThanOrEqual(44);expect(m.close.h).toBeGreaterThanOrEqual(44);expect(m.overflow).toBe(false);
   await page.locator('[data-reset]').focus();await expect(page.locator('[data-reset]')).toBeFocused();await close(page);await page.locator('#phase-two-title').evaluate(n=>n.style.removeProperty('font-size'));measurements.push({scaled,...m});
  }
  await info.attach('B4-safe-measurements',{body:JSON.stringify(measurements),contentType:'application/json'});await cdp.detach();
 });
}
test('B4 catarina size, retarget, visible return and ordinary close restoration',async({page},info)=>{
 await page.addInitScript(()=>{const real=Element.prototype.animate;Element.prototype.animate=function(...args){const a=real.apply(this,args);if(this.matches('[data-cw-fly]'))a.playbackRate=0;return a;};});await enter(page);
 const normal=await page.locator('#close-phase-two').evaluate(n=>({label:n.getAttribute('aria-label'),title:n.getAttribute('title'),text:n.textContent}));
 await open(page);await expect(page.locator('#close-phase-two')).toHaveAttribute('aria-label','Volver a Ajustes');await expect(page.locator('#close-phase-two')).toHaveAttribute('title','Volver a Ajustes');await expect(page.locator('#close-phase-two')).toHaveText('← Volver a Ajustes');
 const before=await page.locator(F).evaluate(n=>({box:n.getBoundingClientRect().toJSON(),circles:n.querySelectorAll('circle').length,filters:document.querySelector('[data-clear-wings-root]').querySelectorAll('filter').length,nodes:document.querySelector('[data-clear-wings-root]').querySelectorAll('*').length}));
 expect(before.circles).toBe(6);expect(before.box.width).toBeGreaterThanOrEqual(24);expect(before.box.height).toBeGreaterThanOrEqual(24);expect(before.filters).toBe(0);await expect(page.locator('[data-slot]')).toHaveCount(9);
 expect(await page.locator('#close-phase-two').evaluate(n=>getComputedStyle(n).fontSize)).not.toBe('0px');expect(await page.locator('#close-phase-two').evaluate(n=>getComputedStyle(n,'::after').content)).toBe('none');
 await page.locator('[data-select="sunflower"]').click();await page.locator('[data-slot="p1"]').click();await page.locator('[data-invite]').click();await expect(page.locator('[data-slot="p1"]')).toBeFocused();await page.locator(F).evaluate(n=>n.getAnimations()[0].currentTime=700);await page.locator('[data-select="daisy"]').click();await page.locator('[data-slot="p1"]').click();expect(await page.locator(F).evaluate(n=>n.getAnimations().length)).toBe(1);await page.locator(F).evaluate(n=>{const a=n.getAnimations()[0];a.playbackRate=1;a.finish();});await expect(page.locator(R)).toHaveAttribute('data-phase','perched');await page.locator('[data-observe]').click();await expect(page.locator(R)).toHaveAttribute('data-phase','observing');
 await page.locator('[data-reset]').click();expect(await page.locator(R).evaluate(n=>n.querySelectorAll('*').length)).toBe(before.nodes);
 await close(page);await open(page);await page.keyboard.press('Escape');await expect(page.locator('#qa-clear-wings')).toBeFocused();
 await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();await page.getByRole('button',{name:'Mis notas y pensamientos',exact:true}).click();await expect(page.locator(D)).toHaveAttribute('data-place','journal');expect(await page.locator('#close-phase-two').evaluate(n=>({label:n.getAttribute('aria-label'),title:n.getAttribute('title'),text:n.textContent}))).toEqual(normal);expect(await page.locator('#close-phase-two').evaluate(n=>getComputedStyle(n).fontSize)).toBe('0px');
 await info.attach('B7-catarina-measurements',{body:JSON.stringify(before),contentType:'application/json'});
});
