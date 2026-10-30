// Development-only diagnostic. Fresh fictional contexts; no production edits.
import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import os from 'node:os';
const smoke=process.argv.includes('--smoke'),tracesOnly=process.argv.includes('--traces-only'),out='docs/qa/b10/evidence',raw='test-results/p3b10-traces',origin='http://127.0.0.1:4234';
await mkdir(out,{recursive:true});await mkdir(raw,{recursive:true});
const quant=a=>{a=[...a].sort((a,b)=>a-b);return {n:a.length,median:a[Math.floor(a.length*.5)]??null,p95:a[Math.max(0,Math.ceil(a.length*.95)-1)]??null,max:a.at(-1)??null};};
const report=tracesOnly?JSON.parse(await readFile(`${out}/results.json`,'utf8')):{conditions:{date:new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),startedAt:new Date().toISOString(),node:process.version,os:os.release(),cpu:os.cpus()[0]?.model,logicalCpus:os.cpus().length,totalRAMGiB:os.totalmem()/2**30,origin,settleMs:1800,sampleMs:3000,repetitions:smoke?1:3,deviceScaleFactor:1,fonts:'offline fallback',serviceWorkers:'blocked',throttling:'none',instrumentation:'rAF + MutationObserver + longtask + CDP Performance; trace/CPU separate passes'},environments:[],calibration:[],samples:[],profiles:[],errors:[]};
if(tracesOnly){report.profiles=[];report.idleAudit=[];}
let server,browser;
async function seed(page,c){
 await page.emulateMedia({reducedMotion:c.mode==='reduced'?'reduce':'no-preference'});
 await page.goto(origin+'/qa/world');await page.waitForSelector('#luci');
 await page.evaluate(c=>{const d=JSON.parse(localStorage.getItem('isis-game-v2'));Object.assign(d,{position:c.zone==='dense'?{x:850,y:340}:c.zone==='flowers'?{x:470,y:540}:{x:1800,y:1400},day:c.day,motionPaused:c.mode==='paused'});localStorage.setItem('isis-game-v2',JSON.stringify(d));},c);
 await page.reload();await page.waitForSelector('#luci');await page.waitForTimeout(1800);
}
async function geometry(page){return page.evaluate(()=>{
 const m=document.querySelector('#game-map'),r=m.getBoundingClientRect();
 return {viewBox:m.getAttribute('viewBox'),player:document.querySelector('#player').getAttribute('transform'),nodes:document.querySelectorAll('*').length,svg:m.querySelectorAll('*').length,trees:document.querySelectorAll('.tree-canopy').length,crowns:document.querySelectorAll('.canopy-volume').length,visibleTrees:[...document.querySelectorAll('.tree-canopy')].filter(n=>{const b=n.getBoundingClientRect();return b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top;}).length,animations:document.getAnimations().filter(a=>a.playState==='running').length,visibility:document.visibilityState,focused:document.hasFocus(),viewport:[innerWidth,innerHeight,devicePixelRatio]};
});}
async function windowSample(page){return page.evaluate(()=>new Promise(resolve=>{
 const intervals=[],longTasks=[],mutations={attributes:0,added:0,removed:0,targets:{}};let prev,raf;const start=performance.now();
 const mo=new MutationObserver(rs=>{for(const r of rs){if(r.type==='attributes'){mutations.attributes++;const key=r.target.id||r.target.tagName;mutations.targets[key]=(mutations.targets[key]||0)+1;}else{mutations.added+=r.addedNodes.length;mutations.removed+=r.removedNodes.length;}}});mo.observe(document.querySelector('#game-root'),{subtree:true,attributes:true,childList:true});
 const po=new PerformanceObserver(l=>{for(const t of l.getEntries())longTasks.push(t.duration);});po.observe({type:'longtask'});
 function frame(t){if(prev!==undefined)intervals.push(t-prev);prev=t;raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);
 setTimeout(()=>{cancelAnimationFrame(raf);mo.disconnect();for(const t of po.takeRecords())longTasks.push(t.duration);po.disconnect();resolve({elapsedMs:performance.now()-start,intervals,longTasks,mutations});},3000);
}));}
async function input(page,moving){if(moving){await page.getByRole('button',{name:'Caminar a la derecha',exact:true}).hover();await page.mouse.down();}}
async function metrics(cdp){const {metrics}=await cdp.send('Performance.getMetrics');return Object.fromEntries(metrics.map(m=>[m.name,m.value]));}
async function measure(page,cdp,meta){
 const before=await geometry(page);await input(page,meta.moving);let s,a,b;
 try{a=await metrics(cdp);s=await windowSample(page);b=await metrics(cdp);}finally{if(meta.moving)await page.mouse.up();}
 const delta={};for(const k of ['ScriptDuration','TaskDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'])delta[k]=b[k]-a[k];
 const after=await geometry(page);return {...meta,before,after,...s,quality:{visible:before.visibility==='visible'&&after.visibility==='visible',movement:!meta.moving||before.player!==after.player,crowns:before.crowns===12&&after.crowns===12,trees:before.trees===255&&after.trees===255},rafMs:quant(s.intervals),longTaskMs:quant(s.longTasks),cdpDelta:delta,heapBytes:{before:a.JSHeapUsedSize,after:b.JSHeapUsedSize,delta:b.JSHeapUsedSize-a.JSHeapUsedSize}};
}
async function trace(page,cdp,meta){
 await seed(page,meta);await cdp.send('Profiler.enable');
 await cdp.send('Tracing.start',{categories:'devtools.timeline,v8.execute,disabled-by-default-devtools.timeline,blink.user_timing,cc',transferMode:'ReturnAsStream'});await cdp.send('Profiler.start');
 await input(page,meta.moving);if(meta.transition)await page.locator('#game-time').click();await page.waitForTimeout(3000);if(meta.moving)await page.mouse.up();
 const {profile}=await cdp.send('Profiler.stop');const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));await cdp.send('Tracing.end');const {stream}=await done;let data='';
 while(true){const p=await cdp.send('IO.read',{handle:stream});data+=p.base64Encoded?Buffer.from(p.data,'base64').toString():p.data;if(p.eof)break;}await cdp.send('IO.close',{handle:stream});
 const events=JSON.parse(data).traceEvents,totals={};
 for(const e of events)if(e.ph==='X'&&e.dur){const key=`${e.name}|${e.pid}:${e.tid}`;const t=totals[key]??={name:e.name,pid:e.pid,tid:e.tid,count:0,totalMs:0,maxMs:0};t.count++;t.totalMs+=e.dur/1000;t.maxMs=Math.max(t.maxMs,e.dur/1000);}
 const nodes=new Map(profile.nodes.map(n=>[n.id,n])),cpu={};for(let i=0;i<(profile.samples||[]).length;i++){const f=nodes.get(profile.samples[i])?.callFrame;if(!f)continue;const url=f.url?new URL(f.url,origin).pathname:'';const key=`${url}:${f.lineNumber+1} ${f.functionName||'(anonymous)'}`;cpu[key]=(cpu[key]||0)+(profile.timeDeltas[i]||0)/1000;}
 const name=`${meta.env}-${meta.mode}-${meta.transition?'transition':meta.moving?'moving':'idle'}`,z=gzipSync(data);await writeFile(`${raw}/${name}.json.gz`,z);
 return {...meta,trace:{path:`${raw}/${name}.json.gz`,bytes:z.length,sha256:createHash('sha256').update(z).digest('hex'),events:events.length},threads:events.filter(e=>e.ph==='M'&&e.name==='thread_name').map(e=>({pid:e.pid,tid:e.tid,name:e.args.name})),events:Object.values(totals).sort((a,b)=>b.totalMs-a.totalMs).slice(0,70),cpuSelfMs:Object.entries(cpu).sort((a,b)=>b[1]-a[1]).slice(0,30),cpuSampleDurationMs:(profile.endTime-profile.startTime)/1000};
}
async function redundancy(page){return page.evaluate(()=>new Promise(resolve=>{
 const original=Element.prototype.setAttribute,stats={};Element.prototype.setAttribute=function(name,value){if(this instanceof SVGElement){const key=(this.id||this.tagName)+':'+name,s=stats[key]??={calls:0,equal:0};s.calls++;if(this.getAttribute(name)===String(value))s.equal++;}return original.call(this,name,value);};
 setTimeout(()=>{Element.prototype.setAttribute=original;resolve(stats);},1500);
}));}
try{
 server=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4234'],{windowsHide:true,stdio:'pipe'});
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('server timeout')),10000);server.once('exit',()=>reject(Error('server exited / occupied port')));server.once('error',reject);server.stdout.on('data',d=>{if(d.toString().includes('QA ficticia:')){clearTimeout(t);resolve();}});});
 for(const env of ['shell','edge']){
  try{browser=await chromium.launch(env==='edge'?{channel:'msedge',headless:false}:{});}catch(e){report.environments.push({env,available:false,error:e.message.slice(0,700)});continue;}
  const system=await browser.newBrowserCDPSession();const gpu=await system.send('SystemInfo.getInfo').catch(()=>null);
  if(!tracesOnly)report.environments.push({env,available:true,version:browser.version(),headed:env==='edge',gpu:gpu?{devices:gpu.gpu.devices,featureStatus:gpu.gpu.featureStatus,auxAttributes:gpu.gpu.auxAttributes}:null});
  for(const width of (smoke||tracesOnly?[768]:[390,768])){
   const context=await browser.newContext({viewport:{width,height:width===390?844:1024},deviceScaleFactor:1,locale:'es-MX',timezoneId:'America/Mexico_City',serviceWorkers:'block'});await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
   const page=await context.newPage();page.on('pageerror',e=>report.errors.push({env,width,type:'pageerror',name:e.name}));page.on('console',m=>{if(m.type()==='error')report.errors.push({env,width,type:'console-error'});});page.on('requestfailed',()=>report.errors.push({env,width,type:'requestfailed'}));const cdp=await context.newCDPSession(page);await cdp.send('Performance.enable');
   if(!tracesOnly){await page.setContent('<main id="game-root">Control vacío de instrumentación</main>');for(let run=0;run<(smoke?1:3);run++){const s=await windowSample(page);report.calibration.push({env,width,run,...s,rafMs:quant(s.intervals)});}}
   const cases=smoke?[{zone:'dense',day:true,mode:'normal'}]:['dense','clear','flowers'].flatMap(zone=>[true,false].map(day=>({zone,day,mode:'normal'}))).concat([{zone:'dense',day:true,mode:'reduced'},{zone:'dense',day:false,mode:'reduced'},{zone:'dense',day:true,mode:'paused'}]);
   for(const c of (tracesOnly?[]:width===390?cases.filter(c=>c.zone==='dense'&&(c.mode==='normal'||c.mode==='reduced'&&c.day)):cases)){for(let run=0;run<(smoke?1:3);run++){await seed(page,c);for(const moving of [false,true]){const s=await measure(page,cdp,{env,width,...c,run,moving});report.samples.push(s);}}
    await writeFile(`${out}/${smoke?'smoke':'results'}.json`,JSON.stringify(report,null,2));console.log(`${env} ${width} ${c.zone} ${c.day?'day':'night'} ${c.mode} complete`);
   }
   if(width===768&&!smoke){for(const mode of ['normal','reduced'])for(const moving of [false,true])report.profiles.push(await trace(page,cdp,{env,width,zone:'dense',day:true,mode,moving}));
    report.profiles.push(await trace(page,cdp,{env,width,zone:'dense',day:true,mode:'normal',moving:false,transition:true}));
    for(const mode of ['normal','reduced','paused']){await seed(page,{zone:'dense',day:true,mode});report.profiles.push({env,width,mode,diagnostic:'setAttribute wrapper overhead; counts only, not timing',writes:await redundancy(page)});}
    if(tracesOnly){const c={env,width,zone:'dense',day:true,mode:'reduced',moving:false,run:0};await seed(page,c);await page.waitForTimeout(8000);report.idleAudit.push({...await measure(page,cdp,c),settleExtraMs:8000,writes:await redundancy(page)});}}
   await context.close();
  }
  await browser.close();browser=null;
 }
 await writeFile(`${out}/${smoke?'smoke':'results'}.json`,JSON.stringify(report,null,2));console.log(JSON.stringify({samples:report.samples.length,profiles:report.profiles.length,errors:report.errors.length}));
}finally{await browser?.close();server?.kill();}
