// Union within each event-name/thread avoids counting nested Paint twice.
import {readFile,writeFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
const r=JSON.parse(await readFile('docs/qa/b10/evidence/results.json','utf8')),result=[];
const q=a=>{a.sort((a,b)=>a-b);return {median:a[Math.floor(a.length/2)]??null,p95:a[Math.max(0,Math.ceil(a.length*.95)-1)]??null,max:a.at(-1)??null};};
const wanted=new Set(['RunTask','ThreadControllerImpl::RunTask','FireAnimationFrame','FunctionCall','UpdateLayoutTree','Layout','PrePaint','Paint','Layerize','CompositeLayers','Commit','RasterTask','DrawFrame','BeginMainThreadFrame']);
for(const p of r.profiles.filter(p=>p.trace)){
 const {traceEvents:events}=JSON.parse(gunzipSync(await readFile(p.trace.path))),groups=new Map();
 for(const e of events)if(e.ph==='X'&&e.dur&&wanted.has(e.name)){const key=`${e.name}/${e.pid}:${e.tid}`;let g=groups.get(key);if(!g){g={name:e.name,pid:e.pid,tid:e.tid,spans:[],dur:[],stackObserved:0};groups.set(key,g);}g.spans.push([e.ts,e.ts+e.dur]);g.dur.push(e.dur/1000);if(e.args?.beginData?.stackTrace||e.args?.data?.stackTrace)g.stackObserved++;}
 const phases=[...groups.values()].map(g=>{g.spans.sort((a,b)=>a[0]-b[0]);let total=0,left=null,right=null;for(const [a,b]of g.spans){if(left===null){left=a;right=b;}else if(a<=right)right=Math.max(right,b);else{total+=right-left;left=a;right=b;}}if(left!==null)total+=right-left;return {name:g.name,pid:g.pid,tid:g.tid,thread:p.threads.find(t=>t.pid===g.pid&&t.tid===g.tid)?.name||'unknown',count:g.dur.length,inclusiveMs:g.dur.reduce((n,v)=>n+v,0),unionMs:total/1000,eventMs:q(g.dur),stackObserved:g.stackObserved};});
 result.push({env:p.env,mode:p.mode,moving:p.moving,transition:!!p.transition,trace:p.trace,cpuSampleDurationMs:p.cpuSampleDurationMs,cpuSelfMs:p.cpuSelfMs,phases});
}
await writeFile('docs/qa/b10/evidence/trace-summary.json',JSON.stringify(result,null,2));console.log(`Analyzed ${result.length} traces; phases remain non-additive across names/threads.`);
