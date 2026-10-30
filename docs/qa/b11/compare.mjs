// Paired QA only: baseline and candidate responses, fresh fictional contexts.
import {chromium,expect} from '@playwright/test';
import {spawn,execFileSync} from 'node:child_process';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import os from 'node:os';
const out='docs/qa/b11/evidence',raw='test-results/p3b11-traces',origin='http://127.0.0.1:4236',smoke=process.argv.includes('--smoke'),movementCheck=process.argv.includes('--movement-check'),resultName=smoke?'smoke':movementCheck?'movement-check':'results';
await mkdir(out,{recursive:true});await mkdir(raw,{recursive:true});
const source={};for(const file of ['game.js','illustration.js'])source[file]={before:execFileSync('git',['show',`a0845c5:${file}`],{encoding:'utf8'}),after:await readFile(file,'utf8')};
const ids=['actor-upper','actor-leg-left','actor-leg-right','actor-arm-left','actor-arm-right','actor-shadow','luci'];
const q=a=>{a=[...a].sort((a,b)=>a-b);return {n:a.length,median:a[Math.floor(a.length/2)]??null,p95:a[Math.max(0,Math.ceil(a.length*.95)-1)]??null,max:a.at(-1)??null};};
const report={conditions:{startedAt:new Date().toISOString(),baseline:'a0845c5',node:process.version,os:os.release(),cpu:os.cpus()[0]?.model,logicalCpus:os.cpus().length,RAMGiB:os.totalmem()/2**30,origin,viewport:{width:768,height:1024},scale:1,fonts:'offline fallback',serviceWorkers:'blocked',throttling:'none',sampleMs:3000,repetitions:smoke?1:3,order:movementCheck?'after-before for even run, before-after for odd run':'before-after for even run, after-before for odd run',trace:'same instrumentation on both versions; no CPU profiler; timeTicks CDP envelope'},environments:[],samples:[],visual:[],functional:[],errors:[]};
async function seed(page,c){await page.emulateMedia({reducedMotion:c.mode==='reduced'?'reduce':'no-preference'});await page.goto(origin+'/qa/world');await page.waitForSelector('#luci');await page.evaluate(c=>{const d=JSON.parse(localStorage.getItem('isis-game-v2'));Object.assign(d,{position:{x:850,y:340},day:c.day,motionPaused:false});localStorage.setItem('isis-game-v2',JSON.stringify(d));},c);await page.reload();await page.waitForSelector('#luci');await page.waitForTimeout(c.mode==='reduced'?10000:1800);}
async function metrics(cdp){return Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));}
async function poses(page){return page.evaluate(ids=>Object.fromEntries(ids.map(id=>[id,document.getElementById(id).getAttribute(id==='actor-shadow'?'rx':'transform')])),ids);}
async function sample(page){return page.evaluate(ids=>new Promise(resolve=>{
 const dt=[],tasks=[],writes={};let last,raf,svgAttributeWrites=0;const start=performance.now();for(const id of ids)writes[id]=0;
 const mo=new MutationObserver(rs=>{for(const r of rs){svgAttributeWrites++;const id=r.target.id;if(ids.includes(id)&&r.attributeName===(id==='actor-shadow'?'rx':'transform'))writes[id]++;}});mo.observe(document.getElementById('game-map'),{attributes:true,subtree:true});
 const po=new PerformanceObserver(l=>tasks.push(...l.getEntries().map(t=>t.duration)));po.observe({type:'longtask'});
 function frame(t){if(last!==undefined)dt.push(t-last);last=t;raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);
 setTimeout(()=>{cancelAnimationFrame(raf);mo.disconnect();tasks.push(...po.takeRecords().map(t=>t.duration));po.disconnect();resolve({elapsedMs:performance.now()-start,intervals:dt,longTasks:tasks,writes,svgAttributeWrites,visibility:document.visibilityState,focused:document.hasFocus()});},3000);
}),ids);}
async function measure(page,cdp,meta){
 const frameId=(await cdp.send('Page.getFrameTree')).frameTree.frame.id,poseBefore=await poses(page);const before=await page.locator('#player').getAttribute('transform');if(meta.moving)await page.keyboard.down('ArrowRight');
 await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline',transferMode:'ReturnAsStream'});let a,b,s;
 try{a=await metrics(cdp);s=await sample(page);b=await metrics(cdp);}finally{if(meta.moving)await page.keyboard.up('ArrowRight');}
 const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));await cdp.send('Tracing.end');const {stream}=await done;let text='';for(;;){const p=await cdp.send('IO.read',{handle:stream});text+=p.base64Encoded?Buffer.from(p.data,'base64').toString():p.data;if(p.eof)break;}await cdp.send('IO.close',{handle:stream});
 const events=JSON.parse(text).traceEvents,pid=events.find(e=>e.name==='TracingStartedInBrowser')?.args.data.frames.find(f=>f.frame===frameId)?.processId,main=events.find(e=>e.ph==='M'&&e.name==='thread_name'&&e.args.name==='CrRendererMain'&&e.pid===pid),phases={};if(!main)throw Error('Target renderer thread not identified');
 // Clip to CDP envelope. Only renderer-main events; union each name independently.
 for(const name of ['Paint','Layerize','Layout','UpdateLayoutTree','FireAnimationFrame']){
  const es=events.filter(e=>e.ph==='X'&&e.dur&&e.name===name&&e.pid===main?.pid&&e.tid===main?.tid&&e.ts<a.Timestamp*1e6+(b.Timestamp-a.Timestamp)*1e6&&e.ts+e.dur>a.Timestamp*1e6),spans=es.map(e=>[Math.max(e.ts,a.Timestamp*1e6),Math.min(e.ts+e.dur,b.Timestamp*1e6)]).sort((a,b)=>a[0]-b[0]);let total=0,left,right;
  for(const [x,y]of spans)if(left===undefined){left=x;right=y;}else if(x<=right)right=Math.max(right,y);else{total+=right-left;left=x;right=y;}if(left!==undefined)total+=right-left;
  phases[name]={unionMs:total/1000,count:es.length,eventMs:q(es.map(e=>e.dur/1000))};
 }
 if(!phases.FireAnimationFrame.count)throw Error('No animation-frame events within CDP envelope');
 let trace;if(meta.run===0&&(movementCheck||(meta.mode==='normal'&&meta.day&&meta.moving)||(meta.mode==='reduced'&&!meta.moving))){const z=gzipSync(text),path=`${raw}/${smoke?'smoke-':movementCheck?'movement-check-':''}${meta.env}-${meta.variant}-${meta.mode}-${meta.moving?'moving':'idle'}.json.gz`;await writeFile(path,z);trace={path,bytes:z.length,sha256:createHash('sha256').update(z).digest('hex')};}
 const delta={};for(const k of ['ScriptDuration','TaskDuration','RecalcStyleDuration','LayoutDuration','RecalcStyleCount','LayoutCount'])delta[k]=b[k]-a[k];
 const after=await page.locator('#player').getAttribute('transform');return {...meta,...s,poseBefore,poseAfter:await poses(page),rafMs:q(s.intervals),longTaskMs:q(s.longTasks),writesPerSecond:Object.values(s.writes).reduce((a,b)=>a+b,0)/(s.elapsedMs/1000),metricWindowMs:(b.Timestamp-a.Timestamp)*1000,cdpDelta:delta,phases,trace,position:{before,after},moved:!meta.moving||before!==after,display:await page.evaluate(()=>({width:screen.width,height:screen.height,availableWidth:screen.availWidth,availableHeight:screen.availHeight,colorDepth:screen.colorDepth,outerWidth,outerHeight,innerWidth,innerHeight,devicePixelRatio})),counts:await page.evaluate(()=>({trees:document.querySelectorAll('.tree-canopy').length,crowns:document.querySelectorAll('.canopy-volume').length,svg:document.querySelector('#game-map').querySelectorAll('*').length}))};
}
async function visual(page,env){
 await page.route(origin+'/__qa/original-illustration.js',r=>r.fulfill({contentType:'text/javascript',body:source['illustration.js'].before.replace("'./motion.js'","'/motion.js'")}));
 return page.evaluate(async env=>{const base=await import('/__qa/original-illustration.js'),pilot=await import('/illustration.js');const svg=()=>{const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.id='player';return n;};const a=svg(),b=svg(),old=base.createActor(a),next=pilot.createActor(b);const states=[],snapshots=[];for(let i=0;i<240;i++){const state={direction:['down','right','up','left'][Math.floor(i/60)],distance:i*3,time:i/60,delta:1/60,walking:i%60>15,muted:i>=120&&i<180};old.render(state);next.render(state);states.push(a.outerHTML===b.outerHTML);if([20,80,140,200].includes(i))snapshots.push({frame:i,before:a.outerHTML,after:b.outerHTML});}return {env,frames:states.length,identical:states.every(Boolean),snapshots};},env);
}
async function activities(page,env){
 await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('isis-game-v2'));d.position={x:2650,y:1450};d.day=true;localStorage.setItem('isis-game-v2',JSON.stringify(d));});await page.reload();await page.waitForSelector('#luci');
 await page.locator('#game-interact').click();await expect(page.locator('#river-map')).toBeVisible();await page.getByRole('button',{name:'Soltar un barquito',exact:true}).click();await expect(page.locator('#river-boats > *')).not.toHaveCount(0);await expect(page.locator('#river-ducks > *')).not.toHaveCount(0);await page.screenshot({path:`${out}/${env}-river.png`});await page.keyboard.press('Escape');await expect(page.locator('#phase-two-dialog')).toBeHidden();
 await expect(page.locator('#game-time')).toHaveAttribute('aria-pressed','true');await page.screenshot({path:`${out}/${env}-garden-day.png`});await page.locator('#game-time').click();await expect(page.locator('#game-time')).toHaveAttribute('aria-pressed','false');await page.screenshot({path:`${out}/${env}-garden-night.png`});
 report.functional.push({env,riverOpened:true,boat:true,ducks:true,exit:true,dayNight:true,crowns:await page.locator('.canopy-volume').count()});
}
let browser,server;
try{
 server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4236'],{windowsHide:true,stdio:'pipe'});await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('QA server timeout')),10000);server.once('error',reject);server.once('exit',()=>reject(Error('QA port occupied / server exited')));server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(t);resolve();}});});
 for(const env of (movementCheck?['edge']:['shell','edge'])){
  browser=await chromium.launch(env==='edge'?{channel:'msedge',headless:false}:{});const system=await browser.newBrowserCDPSession();const info=await system.send('SystemInfo.getInfo');report.environments.push({env,version:browser.version(),gpu:info.gpu.auxAttributes.glRenderer,featureStatus:info.gpu.featureStatus});
  for(const c of (smoke||movementCheck?[{mode:'reduced',day:true}]:[{mode:'normal',day:true},{mode:'normal',day:false},{mode:'reduced',day:true}]))for(let run=0;run<(smoke?1:3);run++)for(const variant of ((run+(movementCheck?1:0))%2?['after','before']:['before','after'])){
   const context=await browser.newContext({viewport:{width:768,height:1024},deviceScaleFactor:1,locale:'es-MX',timezoneId:'America/Mexico_City',serviceWorkers:'block'});await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));for(const file of ['game.js','illustration.js'])await context.route(origin+'/'+file,r=>r.fulfill({contentType:'text/javascript',body:source[file][variant]}));
   const page=await context.newPage();page.on('pageerror',e=>report.errors.push({env,variant,name:e.name}));page.on('console',m=>{if(m.type()==='error')report.errors.push({env,variant,type:'console-error'});});const cdp=await context.newCDPSession(page);await cdp.send('Performance.enable');await seed(page,c);
   if(movementCheck)await page.waitForTimeout(3000);for(const moving of (movementCheck?[true]:[false,true]))report.samples.push(await measure(page,cdp,{env,variant,...c,run,moving}));
   if(!smoke&&!movementCheck&&variant==='after'&&c.mode==='reduced'&&run===0){const v=await visual(page,env);report.visual.push(v);const artPage=await context.newPage();for(const width of [320,390,768]){const height=width===320?640:width===390?844:1024;const row=key=>v.snapshots.map(s=>`<svg width="100" height="125" viewBox="-40 -60 80 100">${s[key]}</svg>`).join('');await artPage.setViewportSize({width,height});await artPage.setContent(`<body style="margin:0;background:#9cb486;color:#293f38;font:14px sans-serif"><style>.actor-back{display:none}#player[data-facing=up] .actor-back{display:inline}#player[data-facing=up] .actor-front{display:none}#player[data-facing=right] .actor-front,#player[data-facing=left] .actor-front{transform:translateX(1px)}</style><p>Pose idéntica: original / piloto</p><p>${v.frames} estados comparados: ${v.identical}</p><section>${row('before')}</section><section>${row('after')}</section></body>`);await artPage.screenshot({path:`${out}/${env}-${width}-pose-comparison.png`});}await artPage.close();}
   if(!smoke&&!movementCheck&&variant==='after'&&c.mode==='reduced'&&run===2)await activities(page,env);
   await context.close();await writeFile(`${out}/${resultName}.json`,JSON.stringify(report,null,2));console.log(`${env} ${c.mode} ${c.day?'day':'night'} run${run} ${variant}`);
  }
  await browser.close();browser=null;
 }
 report.conditions.finishedAt=new Date().toISOString();await writeFile(`${out}/${resultName}.json`,JSON.stringify(report,null,2));console.log(JSON.stringify({samples:report.samples.length,errors:report.errors,visual:report.visual.map(v=>({env:v.env,identical:v.identical,frames:v.frames}))}));
}finally{await browser?.close();server?.kill();}
