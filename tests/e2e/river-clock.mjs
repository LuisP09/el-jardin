// Test-only clock driver: execute every due rAF via runFor, never fastForward a journey.
// No production state is written here. The real controller must satisfy the predicate.
export async function installRiverClock(page){
 await page.clock.install({time:new Date('2026-10-30T17:59:00Z')});
 await page.addInitScript(()=>{const native=requestAnimationFrame;window.__riverClock={frames:0,simulatedMs:0,previous:null,maxDeltaMs:0};window.requestAnimationFrame=function(callback){if(callback.name!=='riverLoop')return native.call(window,callback);return native.call(window,time=>{const s=window.__riverClock;if(s.previous!==null){const delta=time-s.previous;s.simulatedMs+=Math.min(delta,50);s.maxDeltaMs=Math.max(s.maxDeltaMs,delta);}s.previous=time;s.frames++;callback(time);});};});
}
export async function pauseRiverClock(page){await page.clock.pauseAt(new Date('2026-10-30T18:00:00Z'));await page.evaluate(()=>Object.assign(window.__riverClock,{frames:0,simulatedMs:0,previous:null,maxDeltaMs:0}));}
export async function advanceRiverUntil(page,condition,label,{maxSimulatedMs=6000}={}){
 const before=await page.evaluate(()=>({...window.__riverClock}));let advancedMs=0;
 while(!await condition()){
  if(advancedMs>=maxSimulatedMs)throw Error(`River action did not complete within ${maxSimulatedMs} controlled milliseconds: ${label}`);
  await page.clock.runFor(Math.min(160,maxSimulatedMs-advancedMs));advancedMs+=Math.min(160,maxSimulatedMs-advancedMs);
 }
 const after=await page.evaluate(()=>({...window.__riverClock}));return{label,advancedMs,observedFrames:after.frames-before.frames,accumulatedCappedMs:after.simulatedMs-before.simulatedMs,maxDeltaMs:after.maxDeltaMs};
}
