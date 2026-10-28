import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('../../node_modules/@playwright/test/cli.js',import.meta.url));
const result=spawnSync(process.execPath,[cli,'test','--grep-invert','@known','--headed',...process.argv.slice(2)],{
 stdio:'inherit',windowsHide:true,env:{...process.env,JARDIN_E2E_SUITE:'headed',JARDIN_E2E_CHANNEL:process.env.JARDIN_E2E_CHANNEL||(process.platform==='win32'?'msedge':'chromium')}
});
if(result.error)console.error('No se pudo iniciar el runner con ventana.');
process.exitCode=result.status??1;
