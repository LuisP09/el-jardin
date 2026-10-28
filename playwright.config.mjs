import {defineConfig} from '@playwright/test';
const sizes=[[320,640],[390,844],[412,915],[768,1024],[1366,768]];
// Headless Shell is the installed Chromium executable that works on this Windows host.
// Full Chrome has a side-by-side runtime error; the headed helper selects existing Edge explicitly.
const selected=process.env.JARDIN_E2E_CHANNEL||'headless-shell';
if(!['headless-shell','chromium','msedge'].includes(selected))throw Error('Canal E2E no reconocido');
const channel=selected==='headless-shell'?undefined:selected;
const suite=['known','headed'].includes(process.env.JARDIN_E2E_SUITE)?process.env.JARDIN_E2E_SUITE:'stable';
const base={browserName:'chromium',channel,baseURL:'http://127.0.0.1:4210',locale:'es-MX',timezoneId:'America/Mexico_City',deviceScaleFactor:1,serviceWorkers:'block',screenshot:'only-on-failure',trace:'retain-on-failure',video:'off'};
export default defineConfig({
 metadata:{browserChannel:selected,node:process.version},testDir:'./tests/e2e',testMatch:'**/*.spec.mjs',fullyParallel:true,workers:2,forbidOnly:true,retries:0,
 timeout:30000,expect:{timeout:5000},outputDir:`test-results/${suite}`,
 reporter:[['list'],['html',{outputFolder:`playwright-report/${suite}`,open:'never'}],['json',{outputFile:`test-results/${suite}/results.json`}]],
 snapshotPathTemplate:`{testDir}/snapshots/{platform}/${selected}/{projectName}/{testFilePath}/{arg}{ext}`,
 use:base,
 webServer:{command:'node tests/e2e/server.mjs',url:'http://127.0.0.1:4210/',reuseExistingServer:false,timeout:45000,stdout:'pipe',stderr:'pipe'},
 projects:[
  ...sizes.map(([width,height])=>({name:`chromium-${width}x${height}`,testIgnore:'**/*.known.spec.mjs',use:{viewport:{width,height},isMobile:width<=412,hasTouch:width<=412}})),
  {name:'known-note-768',testMatch:'notes.known.spec.mjs',use:{viewport:{width:768,height:1024}}},
  {name:'known-320',testMatch:'phone.known.spec.mjs',use:{viewport:{width:320,height:640},isMobile:true,hasTouch:true}},
  ...[768,1366].map(width=>({name:`known-${width}`,testMatch:'targets.known.spec.mjs',use:{viewport:{width,height:width===768?1024:768}}}))
 ]
});
