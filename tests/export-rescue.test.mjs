import {test} from 'node:test';
import assert from 'node:assert/strict';
import {storage,extrasFixture,recoveryFixture,backup} from './helpers/persistence-fixtures.mjs';
import {parseBackup,backupFromSnapshot} from '../daily-core.js';

const J='isis-restore-pending-v1',K=['isis-game-v2','jardin-flores','isis-peliculas'];
const savedGame={entered:true,plots:{flowers:[{type:'daisy',stage:3}],daisies:[]},keepsakes:['leaf'],phase2:{ducks:2,journal:{entries:[{id:'fixture',title:'Ficticia',text:'Nota persistida inventada'}],draft:{id:null,title:'',text:'Borrador persistido ficticio'}}}};
const saved={
 [K[0]]:JSON.stringify(savedGame),
 [K[1]]:'[{"x":10,"size":100,"color":0}]',
 [K[2]]:'[{"name":"Película ficticia","note":"Motivo inventado"}]'
};
const journal=previous=>JSON.stringify({version:1,previous});
const mutations=s=>s.calls.filter(c=>c.op==='write'||c.op==='remove');
function unchanged(s,before,f){assert.deepEqual(s.snapshot(),before);assert.equal(mutations(s).length,0);assert.equal(f.saveCalls(),0);}
function assertNoComplete(f){assert.equal(f.requests.length,0);assert.equal(f.download(),null);assert.match(f.document.byId('extras-status').textContent,/No pude|No se ha solicitado/);}
async function contents(f){return JSON.parse(await f.download().text());}

test('Normal: copia pública exacta desde persistencia sin llamar save o memoria',async()=>{
 const s=storage(saved),f=extrasFixture(s,{failures:{memory:true},save(){throw Error('No save allowed');}}),before=s.snapshot();s.resetAttempts();f.export();
 const raw=await f.download().text(),copy=parseBackup(raw);assert.deepEqual(copy.game,savedGame);assert.deepEqual(copy.extra,{[K[1]]:saved[K[1]],[K[2]]:saved[K[2]]});assert.equal(copy.format,'isis-garden');assert.equal(copy.version,1);
 assert.equal(f.requests.length,1);assert.equal(f.requests[0].filename,'jardin-de-isis.json');unchanged(s,before,f);assert.match(f.document.byId('extras-status').textContent,/Solicitud de descarga.*enviada al navegador/);
 assert.doesNotMatch(f.document.byId('extras-status').textContent,/archivo guardado|guardado físicamente|se ha guardado/);
});
for(const error of ['QuotaExceededError','SecurityError'])test(`Escrituras ${error} con lecturas disponibles no impiden exportar lo persistido`,async()=>{
 const s=storage(saved),f=extrasFixture(s),before=s.snapshot();s.writeError=error;s.resetAttempts();f.export();assert.deepEqual((await contents(f)).game,savedGame);unchanged(s,before,f);assert.equal(f.requests.length,1);
});
test('Histórica v1 con beds: convierte en memoria a plots compatible, sin escribir v2',async()=>{
 const raw=JSON.stringify({entered:true,beds:{flowers:3,daisies:2}}),s=storage({'isis-game-v1':raw,[K[2]]:saved[K[2]]}),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();
 const copy=parseBackup(await f.download().text());assert.equal(copy.game.plots.flowers.filter(Boolean).length,6);assert.equal(copy.game.plots.flowers[0].stage,3);assert.equal(copy.game.plots.daisies[0].stage,2);assert.equal(copy.extra[K[1]],null);unchanged(s,before,f);assert.equal(s.values.has(K[0]),false);
});
test('Histórica versión 1 con plots y sin phase2 mantiene su contenido',async()=>{
 const game={entered:true,plots:{flowers:[],daisies:[]}},s=storage({'isis-game-v1':JSON.stringify(game)}),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();assert.deepEqual((await contents(f)).game,game);unchanged(s,before,f);
});
test('V2 corrupta con v1 válida no se sustituye al exportar ni se disfraza con memoria',()=>{
 const s=storage({...saved,[K[0]]:'{ficticio_no_revelar','isis-game-v1':JSON.stringify(savedGame)}),f=extrasFixture(s,{game:savedGame}),before=s.snapshot();s.resetAttempts();f.export();assertNoComplete(f);unchanged(s,before,f);assert.doesNotMatch(f.document.byId('extras-status').textContent,/ficticio_no_revelar/);
});
for(const key of K)test(`Lectura SecurityError en ${key}: no descarga un conjunto parcial como completo`,()=>{
 const s=storage(saved),f=extrasFixture(s),before=s.snapshot();s.fault=c=>{if(c.op==='read'&&c.key===key)throw new DOMException('Fallo ficticio','SecurityError');};s.resetAttempts();assert.doesNotThrow(()=>f.export());assertNoComplete(f);unchanged(s,before,f);
});
test('SecurityError al leer el registro impide normal, pero permite archivo parcial explícito',async()=>{
 const memory={...savedGame,phase2:{ducks:4}},s=storage(saved),f=extrasFixture(s,{game:memory}),before=s.snapshot();s.fault=c=>{if(c.op==='read')throw new DOMException('Denegado ficticio','SecurityError');};s.resetAttempts();f.export();assertNoComplete(f);
 f.exportMemory();const copy=await contents(f);assert.equal(copy.format,'isis-garden-rescue');assert.equal(copy.complete,false);assert.deepEqual(copy.game,memory);assert.equal(f.requests.length,1);unchanged(s,before,f);
});
for(const [key,raw]of [[K[0],'{corrupto_ficticio'],[K[0],'[]'],[K[0],'{"entered":true}'],[K[1],'{corrupto_ficticio'],[K[2],'{corrupto_ficticio']])test(`JSON o estructura inválida en ${key}: bloquea copia completa`,()=>{
 const s=storage({...saved,[key]:raw}),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();assertNoComplete(f);unchanged(s,before,f);assert.doesNotMatch(f.document.byId('extras-status').textContent,/corrupto_ficticio/);
});
test('Sin datos persistidos no inventa una copia guardada a partir de defaults',()=>{
 const s=storage(),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();assertNoComplete(f);unchanged(s,before,f);
});
test('Sin extras guardados exporta null conocido, sin fabricar listas ni escribirlas',async()=>{
 const s=storage({[K[0]]:saved[K[0]]}),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();const copy=await contents(f);assert.deepEqual(copy.extra,{[K[1]]:null,[K[2]]:null});unchanged(s,before,f);
});
test('Memoria divergente no contamina copia normal y solo se incluye en rescate parcial elegido',async()=>{
 const memory=structuredClone(savedGame);memory.phase2.journal.draft.text='Último texto ficticio sin guardar';const s=storage(saved),f=extrasFixture(s,{game:memory}),before=s.snapshot();s.resetAttempts();f.export();assert.deepEqual((await contents(f)).game,savedGame);
 f.exportMemory();const raw=await f.download().text(),partial=JSON.parse(raw);assert.deepEqual(partial.game,memory);assert.equal(partial.source,'memory');assert.equal(partial.complete,false);assert.equal(partial.extra,undefined);assert.throws(()=>parseBackup(raw));assert.equal(f.requests[1].filename,'rescate-parcial-de-isis.json');assert.match(f.document.byId('extras-status').textContent,/No es una copia completa/);unchanged(s,before,f);
});
test('El importador rechaza un rescate parcial antes de escribir',async()=>{
 const s=storage(saved),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.exportMemory();const raw=await f.download().text();await f.choose(raw);f.confirm();assert.equal(f.reloads(),0);assert.equal(f.document.byId('confirm-import').hidden,true);unchanged(s,before,f);
});
test('Pendiente válida: usa solo imagen previa completa, sin mezclar destinos ni resolver registro',async()=>{
 const s=storage(saved),f=extrasFixture(s);const raw=journal(saved);s.values.set(J,raw);s.values.set(K[0],JSON.stringify({...savedGame,entered:false}));s.values.set(K[1],'[]');const before=s.snapshot();s.resetAttempts();f.export();
 const copy=await contents(f);assert.deepEqual(copy.game,savedGame);assert.equal(copy.extra[K[1]],saved[K[1]]);assert.equal(copy.extra[K[2]],saved[K[2]]);assert.match(f.document.byId('extras-status').textContent,/jardín anterior.*recuperación sigue pendiente/);unchanged(s,before,f);assert.equal(s.values.get(J),raw);
});
test('Rollback fallido por cuota: rescata snapshot previo si es legible, manteniendo bloqueo/evidencia',async()=>{
 const s=storage({...saved,[K[0]]:JSON.stringify({...savedGame,entered:false}),[J]:journal(saved)});s.writeError='QuotaExceededError';const f=extrasFixture(s),before=s.snapshot();assert.equal(f.recovery.blocked,true);s.resetAttempts();f.export();
 assert.deepEqual((await contents(f)).game,savedGame);unchanged(s,before,f);assert.equal(f.recovery.blocked,true);assert.equal(s.values.get(J),journal(saved));
});
for(const raw of ['{registro_ficticio',JSON.stringify({version:2,previous:saved}),journal({...saved,[K[0]]:null}),journal({...saved,[K[2]]:'{lista_rota'})])test('Registro previo no verificable/completo/compatible: no produce copia normal',()=>{
 const s=storage(saved),f=extrasFixture(s);s.values.set(J,raw);const before=s.snapshot();s.resetAttempts();f.export();assertNoComplete(f);unchanged(s,before,f);assert.equal(s.values.get(J),raw);
});
test('Error de lectura que desaparece no desbloquea el protocolo durante exportación',()=>{
 const s=storage(saved);s.readError='SecurityError';const f=extrasFixture(s);s.readError=null;const before=s.snapshot();s.resetAttempts();f.export();assertNoComplete(f);assert.equal(f.recovery.blocked,true);unchanged(s,before,f);
});
test('Tras reiniciar y recuperar la restauración, exporta el conjunto recuperado',async()=>{
 const s=storage({...saved,[K[0]]:'{}',[J]:journal(saved)}),f=extrasFixture(s);assert.equal(s.values.has(J),false);assert.match(f.recovery.notice,/Recuperé y comprobé/);const before=s.snapshot();s.resetAttempts();f.export();assert.deepEqual((await contents(f)).game,savedGame);unchanged(s,before,f);
});
test('Consulta readSnapshot no cambia estado ni claves del protocolo pendiente',()=>{
 const s=storage(saved),r=recoveryFixture(s);s.values.set(J,journal(saved));assert.equal(r.blocked,true);const before=s.snapshot();s.resetAttempts();const snapshot=r.readSnapshot();assert.equal(snapshot.ok,true);assert.equal(snapshot.source,'previous');assert.deepEqual(JSON.parse(JSON.stringify(snapshot.values)),saved);assert.deepEqual(s.snapshot(),before);assert.equal(mutations(s).length,0);assert.equal(r.blocked,true);
});
test('Cambio de valores entre lecturas detecta snapshot inestable y no descarga',()=>{
 const s=storage(saved),f=extrasFixture(s);let count=0;const changed=JSON.stringify({...savedGame,entered:false});s.fault=c=>{if(c.op==='read'&&c.key===K[2]&&++count===1)s.values.set(K[0],changed);};s.resetAttempts();f.export();assertNoComplete(f);assert.equal(mutations(s).length,0);assert.deepEqual(s.snapshot(),{...saved,[K[0]]:changed});
});
test('Registro que aparece durante la lectura impide exportar destinos actuales',()=>{
 const s=storage(saved),f=extrasFixture(s);let reads=0;const raw=journal(saved);s.fault=c=>{if(c.op==='read'&&c.key===J&&++reads===2)s.values.set(J,raw);};s.resetAttempts();f.export();assertNoComplete(f);assert.equal(mutations(s).length,0);assert.deepEqual(s.snapshot(),{...saved,[J]:raw});
});
test('Registro pendiente que cambia entre comprobaciones no se exporta',()=>{
 const s=storage(saved),f=extrasFixture(s);s.values.set(J,journal(saved));let reads=0;const next=journal({...saved,[K[1]]:'[]'});s.fault=c=>{if(c.op==='read'&&c.key===J&&++reads===2)s.values.set(J,next);};s.resetAttempts();f.export();assertNoComplete(f);assert.equal(mutations(s).length,0);assert.deepEqual(s.snapshot(),{...saved,[J]:next});
});
for(const mode of ['normal','partial'])for(const kind of ['blob','url','click'])test(`Fallo ${kind} en ${mode}: sin mensaje de solicitud iniciada ni cambios de almacenamiento`,()=>{
 const s=storage(saved),f=extrasFixture(s,{failures:{[kind]:true}}),before=s.snapshot();s.resetAttempts();if(mode==='normal')f.export();else f.exportMemory();assert.equal(f.requests.length,0);assert.match(f.document.byId('extras-status').textContent,/No pude preparar o solicitar/);assert.doesNotMatch(f.document.byId('extras-status').textContent,/Solicitud de descarga/);unchanged(s,before,f);
 if(kind==='click'){f.timer.run();assert.deepEqual(f.revoked,['blob:test']);}
});
test('Memoria circular no genera archivo parcial ni anuncia descarga',()=>{
 const game={plots:{flowers:[],daisies:[]}};game.loop=game;const s=storage(saved),f=extrasFixture(s,{game}),before=s.snapshot();s.resetAttempts();f.exportMemory();assert.equal(f.requests.length,0);assert.match(f.document.byId('extras-status').textContent,/No pude preparar o solicitar/);unchanged(s,before,f);
});
test('Getter de memoria fallido no bloquea copia persistida y sí informa fallo del rescate parcial',async()=>{
 const s=storage(saved),f=extrasFixture(s,{failures:{memory:true}}),before=s.snapshot();s.resetAttempts();f.export();assert.deepEqual((await contents(f)).game,savedGame);f.exportMemory();assert.equal(f.requests.length,1);assert.match(f.document.byId('extras-status').textContent,/No pude preparar el rescate parcial/);unchanged(s,before,f);
});
test('Liberar URL temporal no altera claves ni cambia la precisión del mensaje',()=>{
 const s=storage(saved),f=extrasFixture(s),before=s.snapshot();s.resetAttempts();f.export();const text=f.document.byId('extras-status').textContent;f.timer.run();assert.deepEqual(f.revoked,['blob:test']);assert.equal(f.document.byId('extras-status').textContent,text);unchanged(s,before,f);
});
test('Snapshot de formato desconocido no se etiqueta como copia pública',()=>{
 assert.throws(()=>backupFromSnapshot({ok:true,source:'unknown',values:saved}));assert.throws(()=>backupFromSnapshot({ok:false,source:'stored',values:saved}));
});
test('SecurityError al obtener localStorage se captura sin mutar el protocolo',()=>{
 const s=storage(saved),r=recoveryFixture(s,{storageGetter(){throw new DOMException('Getter ficticio denegado','SecurityError');}}),before=s.snapshot();s.resetAttempts();assert.equal(r.readSnapshot().ok,false);assert.deepEqual(s.snapshot(),before);assert.equal(mutations(s).length,0);
});
test('Rescate parcial explícito no realiza ni siquiera lecturas de localStorage',async()=>{
 const s=storage(saved),f=extrasFixture(s),before=s.snapshot();s.readError='SecurityError';s.resetAttempts();f.exportMemory();assert.equal((await contents(f)).complete,false);assert.equal(s.calls.length,0);unchanged(s,before,f);
});
