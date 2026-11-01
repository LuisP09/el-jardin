// Persist compact fictitious UI metrics from Playwright's report; no save payloads.
import{readFile,writeFile}from'node:fs/promises';
const[channel,report]=process.argv.slice(2);if(!['shell','edge'].includes(channel)||!report)throw Error('usage: collect.mjs shell|edge report.json');
const data=JSON.parse(await readFile(report,'utf8')),shots=[];
function walk(value){if(!value||typeof value!=='object')return;if(value.attachments)for(const a of value.attachments)if(a.name==='wings-integrated-metrics'&&a.body)shots.push(...JSON.parse(Buffer.from(a.body,'base64').toString()).shots);for(const[key,v]of Object.entries(value))if(key!=='attachments'&&v&&typeof v==='object')Array.isArray(v)?v.forEach(walk):walk(v);}
walk(data);await writeFile(`docs/qa/p4b2/responsive-${channel}.json`,JSON.stringify({channel,date:new Date().toISOString(),scope:'real integrated dialog; simulated device, not physical Android',stats:data.stats,shots},null,2));console.log(channel,shots.length,data.stats);
