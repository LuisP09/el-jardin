import {readFile,writeFile,readdir} from 'node:fs/promises';
const input=process.argv[2]||'docs/qa/b8/evidence/results.json',data=JSON.parse(await readFile(input,'utf8'));
const groups=new Map();
function stats(a){a=[...a].sort((x,y)=>x-y);const at=q=>a[Math.min(a.length-1,Math.ceil(a.length*q)-1)]??null;return {n:a.length,p50:at(.5),p95:at(.95),p99:at(.99),max:a.at(-1)??null};}
for(const sample of data.samples){
 const key=[sample.width,sample.zone,sample.day?'day':'night',sample.reduced?'reduce':'normal',sample.state].join('/');
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(sample);
}
const conditions=[...groups].map(([condition,rows])=>({condition,runs:rows.length,rafIntervalMs:stats(rows.flatMap(r=>r.intervals)),windowP95:rows.map(r=>r.rafIntervalMs.p95),longTasks:rows.flatMap(r=>r.tasks).length,longTaskDurationMs:rows.flatMap(r=>r.tasks).reduce((sum,t)=>sum+t.duration,0),mutationsPerSecond:rows.map(r=>(r.updates.attributes+r.updates.childList+r.updates.characterData)*1000/r.elapsed),mutationCategories:rows.map(r=>r.updates),visibleTrees:rows.map(r=>({before:r.before.visibleTrees,after:r.after.visibleTrees})),elapsed:rows.map(r=>r.elapsed),visibility:[...new Set(rows.map(r=>r.visibility))]}));
const small=[],blocked=[];
for(const v of data.visual)for(const c of v.geometry.controls){const record={viewportWidth:v.meta.width,viewportHeight:v.meta.height,zone:v.meta.zone,day:v.meta.day,...c};if(c.width<43.9||c.height<43.9)small.push(record);if(!c.disabled&&!c.centerReachable)blocked.push(record);}
const summary={conditions,checks:data.checks.length,failed:data.checks.filter(c=>c.status==='failed'),browserErrors:data.errors,smallControls:small,blockedControlCenters:blocked,counts:[...new Set(data.samples.map(r=>JSON.stringify(r.before.counts)))].map(JSON.parse),transitions:data.transitions};
if(input.includes('/evidence/')){
 await writeFile('docs/qa/b8/evidence/summary.json',JSON.stringify(summary,null,2));
 const png=(await readdir('docs/qa/b8/evidence')).filter(n=>n.endsWith('.png')).sort();let table='# Capturas B.8\n\nTodas son Chromium Windows con datos ficticios; ninguna es Android físico. Reposo/marcha mantienen animaciones reales; no son referencias de igualdad de píxeles.\n\n| Captura | Dimensiones |\n| --- | --- |\n';
 for(const name of png){const b=await readFile(`docs/qa/b8/evidence/${name}`);table+=`| [${name}](evidence/${name}) | ${b.readUInt32BE(16)}×${b.readUInt32BE(20)} |\n`;}
 await writeFile('docs/qa/b8/CAPTURAS.md',table);
}
console.log(JSON.stringify({samples:data.samples.length,conditions:conditions.length,failed:summary.failed,errors:data.errors,smallControls:[...new Set(small.map(c=>JSON.stringify({viewport:c.viewportWidth,id:c.id,target:[c.width,c.height]})))],blockedControlCenters:blocked,counts:summary.counts},null,2));
