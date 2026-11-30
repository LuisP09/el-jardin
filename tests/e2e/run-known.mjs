// Portable environment selection without cross-env or shell-specific variable syntax.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('../../node_modules/@playwright/test/cli.js',import.meta.url));
const result=spawnSync(process.execPath,[cli,'test','--project=known-note-768','--project=known-320','--project=known-768','--project=known-1366',...process.argv.slice(2)],{
 stdio:'inherit',windowsHide:true,env:{...process.env,JARDIN_E2E_SUITE:'known'}
});
if(result.error)console.error('No se pudo iniciar el runner de incidencias conocidas.');
process.exitCode=result.status??1;
