import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});const output=[];await mkdir('docs/prototypes/mobile-controls/evidence',{recursive:true});
for(const [width,height] of [[320,640],[390,844],[412,915],[736,280],[844,390]])for(const kind of ['leaf','lady','look'])for(const variant of ['original','proposal']){
 const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:4563/');await page.selectOption('#activity',kind);await page.selectOption('#variant',variant);await page.click('#open');
 const initial=await page.locator('#stage button:visible').count();const heightDoc=await page.evaluate(()=>({scroll:document.documentElement.scrollHeight,viewport:innerHeight,width:document.documentElement.scrollWidth}));
 if(width===390||width===736)await page.screenshot({path:`docs/prototypes/mobile-controls/evidence/${kind}-${variant}-${width}.png`});
 if(kind==='leaf'){
  await page.locator('[data-spot="p1"]').tap();await page.locator('[data-leaf="slender"]').tap();await page.locator('[data-spot="p2"]').tap();await page.locator('[data-spot="p1"]').tap();await page.locator('[data-spot="p3"]').tap();assert.equal(await page.locator('[data-art-spot="p3"]').getAttribute('data-type'),'oval');await page.locator('[data-spot="p2"]').tap();await page.locator('[data-spot="p3"]').tap();assert.equal(await page.locator('[data-art-spot="p2"]').getAttribute('data-type'),'oval');assert.equal(await page.locator('[data-art-spot="p3"]').getAttribute('data-type'),'slender');await page.locator('[data-print]').tap();assert.match(await page.locator('[data-paper-title]').innerText(),/impresión/i);await page.locator('[data-exit]').click();
 }else if(kind==='lady'){
  assert.equal(await page.locator('[data-select]').count(),7);assert.equal(await page.locator('[data-pattern]').count(),6);await page.locator('[data-select="daisy"]').tap();await page.locator('[data-slot="p1"]').tap();await page.locator('[data-invite]').tap();await page.locator('[data-pause]').tap();await page.locator('[data-pause]').tap();if(variant==='proposal')await page.locator('.study-edit summary').click();await page.locator('[data-mode="move"]').click();await page.locator('[data-slot="p1"]').click();await page.locator('[data-slot="p2"]').click();await page.locator('[data-exit]').click();
 }else{
  await page.locator('[data-look-choose]').click();await page.locator('[data-detail="daisy-heart"]').tap();assert.equal(await page.locator('#stage').getAttribute('data-selected'),'daisy-heart');await page.locator('[data-look-zoom]').tap();assert.equal(await page.locator('#stage').getAttribute('data-view'),'close');await page.locator('[data-look-zoom]').click();await page.locator('[data-look-reset]').click();await page.keyboard.press('Escape');
 }
 assert.equal(await page.locator('#stage').innerHTML(),'');assert.deepEqual(errors,[]);output.push({width,height,kind,variant,initial,heightDoc});await context.close();
}
await writeFile('docs/prototypes/mobile-controls/evidence/results.json',JSON.stringify(output,null,2));console.log(JSON.stringify(output));await browser.close();
