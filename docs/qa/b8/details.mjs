// Supplementary label sizing and transition probe from a settled day state.
import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
const rows=[],server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4228'],{windowsHide:true,stdio:'pipe'});let browser;
try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('QA server unavailable')),10000);server.once('error',reject);server.once('exit',()=>{clearTimeout(timer);reject(Error('QA server exited'));});server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(timer);resolve();}});});
 browser=await chromium.launch();
 for(const [width,height]of [[320,640],[390,844],[768,1024]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference',serviceWorkers:'block'}),errors=[];page.on('pageerror',e=>errors.push(e.name));await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
  await page.goto('http://127.0.0.1:4228/qa/world');await page.waitForSelector('#luci');
  await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('isis-game-v2'));d.day=true;d.position={x:470,y:540};d.motionPaused=false;localStorage.setItem('isis-game-v2',JSON.stringify(d));});await page.reload();await page.waitForSelector('#luci');await page.waitForTimeout(1900);
  const labels=()=>page.evaluate(()=>[...document.querySelectorAll('.station-label')].map(e=>{const c=getComputedStyle(e),m=e.getScreenCTM(),scale=Math.hypot(m.a,m.b);return {station:e.parentElement.id,svgFontSize:parseFloat(c.fontSize),screenFontPx:parseFloat(c.fontSize)*scale,fill:c.fill,stroke:c.stroke,screenStrokePx:parseFloat(c.strokeWidth)*scale};}));
  const day=await labels(),before=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor);
  await page.locator('#game-time').click();await page.waitForTimeout(800);const mid=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor);await page.screenshot({path:`docs/qa/b8/evidence/${width}-transition-stable.png`});await page.waitForTimeout(1100);
  const after=await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).stopColor),night=await labels();
  await page.locator('#game-time').click();await page.waitForTimeout(1800);await page.locator('#game-interact').click();
  const daisy=page.locator('.garden-slot').nth(2);await page.locator('[data-garden-tool="daisy"]').click();await daisy.click();await page.locator('[data-garden-tool="water"]').click();await daisy.click();await daisy.click();
  const flowerCounts={sunflower:await page.locator('.garden-slot').nth(0).locator('.flower-stem').evaluate(e=>e.querySelectorAll('*').length+1),daisy:await daisy.locator('.flower-stem').evaluate(e=>e.querySelectorAll('*').length+1)};
  if(flowerCounts.sunflower!==29||flowerCounts.daisy!==19)throw Error('Refined flower counts differ');
  await page.waitForTimeout(2000);await page.screenshot({path:`docs/qa/b8/evidence/${width}-both-flowers-day.png`,animations:'disabled'});await page.keyboard.press('Escape');await page.locator('#game-time').click();await page.waitForTimeout(1800);await page.locator('#game-interact').click();await page.waitForTimeout(2000);await page.screenshot({path:`docs/qa/b8/evidence/${width}-both-flowers-night.png`,animations:'disabled'});
  rows.push({width,height,day,night,flowerCounts,transition:{before,mid,after,cssDuration:await page.locator('#leaf-deep stop').first().evaluate(e=>getComputedStyle(e).transitionDuration)},errors});await page.close();
 }
 await writeFile('docs/qa/b8/evidence/details.json',JSON.stringify({method:'CSS font-size multiplied by SVG screen CTM scale; not physical Android px; transition after 1900ms settling',browser:browser.version(),rows},null,2));console.log(JSON.stringify(rows.map(r=>({width:r.width,labelPx:r.day[0].screenFontPx,transition:r.transition,errors:r.errors}))));
}finally{await browser?.close();server.kill();}
