// Opt-in, read-only telemetry for fictitious C2/V01 contexts. Never shipped.
import {appendFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {performance} from 'node:perf_hooks';
export async function installIntegrationProbe(page,context,info){
 const directory=process.env.JARDIN_INTEGRATION_DIAGNOSTICS;
 if(!directory||! /^(C2 |V01:)/.test(info.title))return async()=>{};
 mkdirSync(directory,{recursive:true});
 const file=join(directory,`${info.project.name}-${info.title.replace(/[^a-zA-Z0-9]/g,'_').slice(0,50)}-${info.repeatEachIndex}.jsonl`);
 const start=performance.now(),events={crashes:0,pageErrors:0,failedRequests:0,responses:0};
 const write=value=>appendFileSync(file,JSON.stringify({elapsedRealMs:performance.now()-start,...value})+'\n');
 page.on('crash',()=>{events.crashes++;write({event:'crash'});});page.on('pageerror',()=>events.pageErrors++);page.on('requestfailed',()=>events.failedRequests++);page.on('response',()=>events.responses++);
 // Expose closure values only in this intercepted QA response. No state assignment.
 await context.route('**/phase-two.js',async route=>{const response=await route.fetch();const source=await response.text(),marker=' function go(p,find=null){';if(!source.includes(marker)||!source.includes('function riverLoop(t){'))throw Error('River probe marker absent');await route.fulfill({response,body:source.replace(marker,` window.__integrationRiverState=()=>({route:route.map(p=>({...p})),arrival,previous,position:{...state().riverPosition}});\n${marker}`).replace('function riverLoop(t){','function riverLoop(t){window.__integrationFrame?.(t,previous);')});});
 await page.addInitScript(()=>{
  const s=window.__integrationProbe={frames:0,rawDeltaMs:0,cappedDeltaMs:0,clippedMs:0,maxDeltaMs:0,visibility:[],longTasks:[]};
  window.__integrationFrame=(time,previous)=>{if(previous){const d=time-previous;s.rawDeltaMs+=d;s.cappedDeltaMs+=Math.min(d,50);s.clippedMs+=Math.max(0,d-50);s.maxDeltaMs=Math.max(s.maxDeltaMs,d);}s.frames++;};
  document.addEventListener('visibilitychange',()=>s.visibility.push({hidden:document.hidden,time:performance.now()}));
  try{new PerformanceObserver(list=>{for(const e of list.getEntries())if(s.longTasks.length<100)s.longTasks.push({start:e.startTime,duration:e.duration});}).observe({type:'longtask',buffered:true});}catch{}
 });
 async function snapshot(event,details={}){
  try{const state=await page.evaluate(()=>{let savedShell=null;try{savedShell=JSON.parse(localStorage.getItem('isis-game-v2'))?.phase2?.riverFinds?.includes('shell')??false;}catch{}return{probe:window.__integrationProbe,river:window.__integrationRiverState?.(),clock:window.__riverClock,hidden:document.hidden,visibility:document.visibilityState,open:!!document.querySelector('#phase-two-dialog')?.open,place:document.querySelector('#phase-two-dialog')?.dataset.place,savedShell,saveRetryVisible:!!document.querySelector('#retry-phase-save')?.getBoundingClientRect().height,animations:document.querySelector('#river-map')?.getAnimations({subtree:true}).map(a=>({state:a.playState,pending:a.pending,time:a.currentTime}))};});write({event,...details,state,events:{...events}});}catch(error){write({event,error:error.name,...details,events:{...events}});}
 }
 const run=page.clock.runFor.bind(page.clock),pause=page.clock.pauseAt.bind(page.clock);let requestedMs=0;
 page.clock.runFor=async ticks=>{const t=performance.now();write({event:'run-start',ticks,requestedMs});try{return await run(ticks);}finally{requestedMs+=ticks;await snapshot('run-end',{ticks,requestedMs,runRealMs:performance.now()-t});}};
 page.clock.pauseAt=async value=>{const t=performance.now();await pause(value);await snapshot('pauseAt',{runRealMs:performance.now()-t});await page.evaluate(()=>Object.assign(window.__integrationProbe,{frames:0,rawDeltaMs:0,cappedDeltaMs:0,clippedMs:0,maxDeltaMs:0}));};
 write({event:'begin',test:info.title,project:info.project.name,worker:info.workerIndex,parallelIndex:info.parallelIndex});
 return async()=>{await snapshot('finish',{status:info.status});page.clock.runFor=run;page.clock.pauseAt=pause;};
}
