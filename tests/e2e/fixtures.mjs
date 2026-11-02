import {test as base,expect} from '@playwright/test';
export {expect};
export const test=base.extend({
 // C5 paired setup has its own unchanged 30s budget; target test still has 30s.
 // Disabled in normal suites. Both paired arms start at the same verified idle state.
 c5Setup:[async({page,diagnostics},use,info)=>{if(process.env.JARDIN_C5_PREP){const {prepareCatarina,snapshot}=await import('../../docs/qa/p4c5/prepare.mjs');await prepareCatarina(page,process.env.JARDIN_C5_PREP);const before=await snapshot(page);try{await use();}finally{if(!page.isClosed())await info.attach('C5-paired-state',{body:JSON.stringify({mode:process.env.JARDIN_C5_PREP,before,after:await snapshot(page)}),contentType:'application/json'});}}else await use();},{auto:true,timeout:30000}],
 diagnostics:[async({page,context,browser},use,testInfo)=>{
  const errors=[],warnings=[];testInfo.annotations.push({type:'browser-version',description:browser.version()});
  // Optional remote fonts are replaced with an empty stylesheet, explicitly using the offline fallbacks.
  await context.route('https://fonts.googleapis.com/**',route=>route.fulfill({status:200,contentType:'text/css',body:'/* QA: offline font fallback */'}));
  await page.exposeBinding('__qaRejected',(_source,type)=>errors.push({type:'unhandledrejection',reasonType:String(type)}));
  await page.addInitScript(()=>window.addEventListener('unhandledrejection',event=>window.__qaRejected(typeof event.reason)));
  page.on('pageerror',error=>errors.push({type:'pageerror',name:error.name}));
  page.on('console',message=>{if(message.type()==='error')errors.push({type:'console-error'});if(message.type()==='warning')warnings.push({type:'console-warning'});});
  page.on('requestfailed',request=>errors.push({type:'requestfailed',path:new URL(request.url()).pathname,code:request.failure()?.errorText}));
  page.on('response',response=>{if(response.status()>=400)errors.push({type:'http',path:new URL(response.url()).pathname,status:response.status()});});
  const finishProbe=process.env.JARDIN_INTEGRATION_DIAGNOSTICS?await (await import('../../docs/qa/p4b5/diagnostics.mjs')).installIntegrationProbe(page,context,testInfo):null;
  try{await use({errors,warnings});}finally{await finishProbe?.();}
  // Never attach game state, note text, console payloads or response bodies.
  await testInfo.attach('browser-diagnostics',{body:Buffer.from(JSON.stringify({errors,warnings,fontPolicy:'offline fallback'},null,2)),contentType:'application/json'});
  expect(errors,'Errores de navegador inesperados').toEqual([]);
 },{auto:true}]
});
export async function openGame(page,scenario='world'){
 await page.goto(`/qa/${scenario}`);
 await expect(page).toHaveURL(/preview=1/);
 await page.waitForLoadState('load');
 await expect(page.locator('#luci')).toHaveCount(1);
 await expect(page.locator('#game-root')).toBeVisible();
}
export async function items(page){
 await page.getByRole('button',{name:'Abrir mi mochila',exact:true}).click();
 await page.getByRole('tab',{name:'Mis cosas',exact:true}).click();
}
export async function journal(page){await items(page);await page.getByRole('button',{name:'Mis notas y pensamientos',exact:true}).click();await expect(page.locator('#phase-two-dialog')).toBeVisible();}
export async function games(page){await items(page);await page.getByRole('button',{name:'Minijuegos: un ratito para mí',exact:true}).click();}
export async function closePhase(page){await page.locator('#close-phase-two').click();await expect(page.locator('#phase-two-dialog')).not.toBeVisible();}
export async function savedGame(page){return page.evaluate(()=>JSON.parse(localStorage.getItem('isis-game-v2')));}
export async function accessibleCenter(locator){return locator.evaluate(element=>{const r=element.getBoundingClientRect();const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!hit&&(hit===element||element.contains(hit));});}
