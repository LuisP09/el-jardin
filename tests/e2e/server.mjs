// Development only. Build completes before the isolated HTTP server starts.
import {spawn} from 'node:child_process';
await import('../../scripts/build.mjs');
const child=spawn('python',['-X','utf8','docs/qa/serve-baseline.py','--port','4210'],{stdio:'inherit',windowsHide:true});
child.on('error',()=>{console.error('No se pudo iniciar Python para QA.');process.exitCode=1;});
child.on('exit',code=>{process.exitCode=code??1;});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill());
