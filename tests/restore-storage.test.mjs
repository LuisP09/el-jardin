import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {storage,recoveryFixture,extrasFixture,gameFixture,moviesFixture,flowersFixture,audioFixture,backup} from './helpers/persistence-fixtures.mjs';
import {parseBackup,renewDay} from '../daily-core.js';
import {restorePhaseTwo} from '../phase-two-core.js';

const J='isis-restore-pending-v1',K=['isis-game-v2','jardin-flores','isis-peliculas'];
const old={
 'isis-game-v2':JSON.stringify({entered:true,plots:{flowers:[],daisies:[]},phase2:{ducks:2}}),
 'jardin-flores':'[{"x":10,"size":100,"color":0}]',
 'isis-peliculas':'[{"name":"Antes ficticio","note":"Fixture"}]'
};
const candidate=backup({'jardin-flores':'[{"x":20,"size":130,"color":1}]','isis-peliculas':'[{"name":"Nuevo ficticio","note":"Fixture"}]'});
const parsed=JSON.parse(candidate),target={'isis-game-v2':JSON.stringify(parsed.game),...parsed.extra};
const journal=previous=>JSON.stringify({version:1,previous});
const fail=(name='QuotaExceededError')=>{throw new DOMException('Fallo ficticio',name);};
const mutations=s=>s.calls.filter(c=>c.op==='write'||c.op==='remove');

test('Válida: destino exacto, registro retirado, éxito y reload solo al finalizar verificación',async()=>{
 const s=storage({...old,'isis-game-v1':'histórica intocable','isis-audio':'preferencia intocable'}),f=extrasFixture(s);
 await f.choose(candidate);f.confirm();assert.equal(f.reloads(),1);assert.deepEqual(s.snapshot(),{...target,'isis-game-v1':'histórica intocable','isis-audio':'preferencia intocable'});
 assert.match(f.document.byId('extras-status').textContent,/aplicada y comprobada/);assert.equal(f.blocked(),true);assert.equal(f.recovery.blocked,true);
 const first=mutations(s)[0];assert.equal(first.key,J);assert.deepEqual(JSON.parse(first.value).previous,old);
 assert.equal(recoveryFixture(s).blocked,false);
});
test('Histórica versión 1 sin phase2 ni extras: restaura game y mantiene listas del receptor',async()=>{
 const game={beds:{flowers:3,daisies:2},plots:{flowers:[{type:'sunflower',stage:3}],daisies:[]}};
 const s=storage(old),f=extrasFixture(s);await f.choose(JSON.stringify({format:'isis-garden',version:1,game}));f.confirm();
 assert.equal(f.reloads(),1);assert.equal(s.values.get(K[0]),JSON.stringify(game));assert.equal(s.values.get(K[1]),old[K[1]]);assert.equal(s.values.get(K[2]),old[K[2]]);assert.equal(s.values.has(J),false);
});
test('Extras null históricos se conservan como ausencia, sin borrar listas existentes',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(backup({'jardin-flores':null,'isis-peliculas':null}));f.confirm();
 assert.equal(f.reloads(),1);assert.equal(s.values.get(K[1]),old[K[1]]);assert.equal(s.values.get(K[2]),old[K[2]]);
});
for(const [name,make] of [
 ['JSON corrupto',()=>'{texto_ficticio_no_revelar'],
 ['versión incompatible',()=>JSON.stringify({...parsed,version:2})],
 ['game array',()=>JSON.stringify({...parsed,game:[]})],
 ['slot incompatible',()=>JSON.stringify({...parsed,game:{plots:{flowers:[{type:'alien',stage:1}],daisies:[]}}})],
 ['phase2 incompatible',()=>JSON.stringify({...parsed,game:{...parsed.game,phase2:{ducks:'cinco'}}})],
 ['JSON extra roto',()=>JSON.stringify({...parsed,extra:{'isis-peliculas':'{texto_ficticio_no_revelar'}})],
 ['lista extra incompatible',()=>JSON.stringify({...parsed,extra:{'isis-peliculas':'{"name":"no lista"}'}})],
 ['flor extra incompatible',()=>JSON.stringify({...parsed,extra:{'jardin-flores':'[{"x":"bad","size":100,"color":0}]'}})],
 ['diario con nota incompatible',()=>JSON.stringify({...parsed,game:{...parsed.game,phase2:{journal:{entries:[{id:'fake',text:4}]}}}})],
 ['recuerdo incompatible',()=>JSON.stringify({...parsed,game:{...parsed.game,phase2:{souvenirs:{owned:['desconocido'],placed:[]}}}})]
])test(`Validación previa ${name}: cero mutaciones y cero revelación de contenido`,async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(make());f.confirm();assert.deepEqual(s.snapshot(),old);assert.equal(mutations(s).length,0);assert.equal(f.reloads(),0);assert.equal(f.document.byId('confirm-import').hidden,true);assert.doesNotMatch(f.document.byId('extras-status').textContent,/texto_ficticio_no_revelar/);
});
for(const error of ['QuotaExceededError','SecurityError']){
 test(`No inicia si no puede reservar registro: ${error}`,async()=>{
  const s=storage(old),f=extrasFixture(s);await f.choose(candidate);s.fault=c=>{if(c.op==='write'&&c.key===J)fail(error);};f.confirm();
  assert.deepEqual(s.snapshot(),old);assert.equal(mutations(s).filter(c=>K.includes(c.key)).length,0);assert.equal(f.reloads(),0);assert.doesNotMatch(f.document.byId('extras-status').textContent,/aplicada y comprobada/);
 });
 for(const key of K)test(`Rollback verificado ante ${error} al escribir ${key}`,async()=>{
  const s=storage(old),f=extrasFixture(s);await f.choose(candidate);let fired=false;s.fault=c=>{if(!fired&&c.op==='write'&&c.key===key){fired=true;fail(error);}};f.confirm();
  assert.ok(fired);assert.deepEqual(s.snapshot(),old);assert.equal(f.reloads(),0);assert.equal(f.blocked(),false);assert.equal(s.values.has(J),false);assert.match(f.document.byId('extras-status').textContent,/anterior sigue intacto/);
 });
}
test('Verificación del registro denegada: ningún destino se escribe; reintento al reiniciar',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);s.fault=c=>{if(c.op==='read'&&c.key===J&&s.values.has(J))fail('SecurityError');};f.confirm();
 assert.deepEqual(Object.fromEntries(K.map(k=>[k,s.values.get(k)])),old);assert.ok(s.values.has(J));assert.equal(f.blocked(),true);assert.equal(mutations(s).filter(c=>K.includes(c.key)).length,0);
 s.fault=null;const reload=recoveryFixture(s);assert.equal(reload.blocked,false);assert.deepEqual(s.snapshot(),old);
});
test('Fallo de lectura de destino tras escribir: rollback previo verificado',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);let fired=false;s.fault=c=>{if(!fired&&c.op==='read'&&c.key===K[1]&&s.values.get(K[1])===target[K[1]]){fired=true;fail('SecurityError');}};f.confirm();
 assert.ok(fired);assert.deepEqual(s.snapshot(),old);assert.equal(f.reloads(),0);assert.equal(f.blocked(),false);
});
test('Fallo en verificación final después de escribir todo: rollback, no éxito',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);let fired=false;s.fault=c=>{if(!fired&&c.op==='read'&&c.key===K[0]&&s.values.get(K[2])===target[K[2]]){fired=true;fail('SecurityError');}};f.confirm();
 assert.ok(fired);assert.deepEqual(s.snapshot(),old);assert.equal(f.reloads(),0);assert.doesNotMatch(f.document.byId('extras-status').textContent,/aplicada y comprobada/);
});
test('Escritura que no conserva el valor se detecta por lectura y no confirma éxito',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);const real=s.setItem;let ignored=false;s.setItem=(key,val)=>{if(!ignored&&key===K[1]){ignored=true;return;}real(key,val);};f.confirm();
 assert.ok(ignored);assert.deepEqual(s.snapshot(),old);assert.equal(f.reloads(),0);
});
test('Fallo de rollback conserva evidencia, bloquea escritores y recupera en próximo arranque',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);
 s.fault=c=>{if(c.op==='write'&&(c.key===K[2]||(c.key===K[0]&&c.value===old[K[0]])))fail();};f.confirm();
 assert.equal(f.blocked(),true);assert.equal(f.recovery.blocked,true);assert.equal(f.reloads(),0);assert.equal(s.values.get(J),journal(old));assert.equal(s.values.get(K[0]),target[K[0]]);
 assert.doesNotMatch(f.document.byId('extras-status').textContent,/anterior sigue intacto|aplicada y comprobada/);
 const stuck=storage(s.snapshot());stuck.writeError='QuotaExceededError';const retry=recoveryFixture(stuck);assert.equal(retry.blocked,true);assert.equal(stuck.values.get(J),journal(old));
 stuck.writeError=null;const recovered=recoveryFixture(stuck);assert.equal(recovered.blocked,false);assert.deepEqual(stuck.snapshot(),old);assert.match(recovered.notice,/Recuperé y comprobé/);
});
test('Fallo al verificar rollback, aunque se restauraron bytes, conserva evidencia hasta reiniciar',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);let rollback=false;
 s.fault=c=>{if(c.op==='write'&&c.key===K[2]){rollback=true;fail();}if(rollback&&c.op==='read'&&c.key===K[0]&&s.values.get(K[0])===old[K[0]])fail('SecurityError');};f.confirm();
 assert.equal(f.blocked(),true);assert.ok(s.values.has(J));assert.equal(f.reloads(),0);s.fault=null;assert.equal(recoveryFixture(s).blocked,false);assert.deepEqual(s.snapshot(),old);
});
test('Recuperación sin claves previas restaura ausencia exacta después de fallo de destino',async()=>{
 const s=storage(),f=extrasFixture(s);await f.choose(candidate);let failed=false;s.fault=c=>{if(!failed&&c.op==='write'&&c.key===K[2]){failed=true;fail();}};f.confirm();
 assert.ok(failed);assert.deepEqual(s.snapshot(),{});assert.equal(f.blocked(),false);assert.equal(f.reloads(),0);
});
test('Nueva restauración no reemplaza evidencia pendiente aparecida tras arrancar',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);const pending='{evidencia_ficticia';s.values.set(J,pending);f.confirm();
 assert.equal(f.blocked(),true);assert.equal(f.reloads(),0);assert.deepEqual(s.snapshot(),{...old,[J]:pending});assert.equal(mutations(s).length,0);
});
test('Captura previa fallida no escribe destinos ni afirma recuperar valores no comprobados',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);s.fault=c=>{if(c.op==='read'&&c.key===K[1])fail('SecurityError');};f.confirm();
 assert.deepEqual(s.snapshot(),old);assert.equal(mutations(s).length,0);assert.equal(f.reloads(),0);assert.match(f.document.byId('extras-status').textContent,/No se ha comenzado/);assert.doesNotMatch(f.document.byId('extras-status').textContent,/Comprobé|aplicada y comprobada/);
});
test('Registro no persistido por el almacenamiento no autoriza ninguna escritura de destino',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);const real=s.setItem;s.setItem=(key,value)=>{if(key!==J)real(key,value);};f.confirm();
 assert.deepEqual(s.snapshot(),old);assert.equal(f.reloads(),0);assert.equal(mutations(s).filter(c=>K.includes(c.key)).length,0);
});
test('Presencia null se recupera quitando solo claves antes ausentes, sin clear ni tocar v1/audio',()=>{
 const previous={...old,[K[0]]:null,[K[1]]:null},s=storage({...target,[J]:journal(previous),'isis-game-v1':'histórica','isis-audio':'preferencia'});
 const r=recoveryFixture(s);assert.equal(r.blocked,false);assert.deepEqual(s.snapshot(),{[K[2]]:old[K[2]],'isis-game-v1':'histórica','isis-audio':'preferencia'});
 assert.ok(s.calls.some(c=>c.op==='remove'&&c.key===K[0]));
});
test('Fallo al retirar clave antes ausente conserva el registro y el bloqueo',()=>{
 const previous={...old,[K[0]]:null},s=storage({...target,[J]:journal(previous)});s.fault=c=>{if(c.op==='remove'&&c.key===K[0])fail('SecurityError');};
 assert.equal(recoveryFixture(s).blocked,true);assert.equal(s.values.get(J),journal(previous));s.fault=null;assert.equal(recoveryFixture(s).blocked,false);assert.equal(s.values.has(K[0]),false);
});
for(const prefix of [0,1,2,3])test(`Reinicio tras interrupción con ${prefix} destinos escritos vuelve al estado anterior`,()=>{
 const partial={...old,[J]:journal(old)};for(const key of K.slice(0,prefix))partial[key]=target[key];const s=storage(partial),r=recoveryFixture(s);
 assert.equal(r.blocked,false);assert.deepEqual(s.snapshot(),old);assert.match(r.notice,/interrumpida/);const again=recoveryFixture(s);assert.equal(again.blocked,false);assert.deepEqual(s.snapshot(),old);
});
test('Snapshots capturados de una restauración real se recuperan en un proceso nuevo simulado',async()=>{
 const s=storage(old),f=extrasFixture(s),snapshots=[];s.afterWrite=()=>snapshots.push(s.snapshot());await f.choose(candidate);f.confirm();assert.equal(f.reloads(),1);
 assert.ok(snapshots.length>=5);for(const snapshot of snapshots){const copy=storage(snapshot);assert.equal(recoveryFixture(copy).blocked,false);assert.deepEqual(copy.snapshot(),snapshot[J]===undefined?target:old);}
});
for(const raw of ['{roto',JSON.stringify({version:2,previous:old}),JSON.stringify({version:1,previous:{'otra-clave':'no restaurar'}})])test('Registro corrupto/incompatible no se borra ni autoriza escritores',()=>{
 const s=storage({...old,[J]:raw}),r=recoveryFixture(s);assert.equal(r.blocked,true);assert.equal(s.values.get(J),raw);assert.equal(mutations(s).length,0);
});
test('Limpieza que falla después del destino verificado no confirma éxito; reinicio hace rollback',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);s.fault=c=>{if(c.op==='remove'&&c.key===J)fail('SecurityError');};f.confirm();
 assert.equal(f.reloads(),0);assert.equal(f.blocked(),true);assert.equal(s.values.get(J),journal(old));assert.deepEqual(Object.fromEntries(K.map(k=>[k,s.values.get(k)])),target);
 s.fault=null;assert.equal(recoveryFixture(s).blocked,false);assert.deepEqual(s.snapshot(),old);
});
test('Error al comprobar limpieza, con registro ya ausente: destino consistente, sin rollback ciego',async()=>{
 const s=storage(old),f=extrasFixture(s);await f.choose(candidate);let removed=false;s.afterWrite=c=>{if(c.op==='remove'&&c.key===J)removed=true;};s.fault=c=>{if(removed&&c.op==='read'&&c.key===J)fail('SecurityError');};f.confirm();
 assert.equal(f.reloads(),0);assert.equal(f.blocked(),true);assert.equal(s.values.has(J),false);assert.deepEqual(s.snapshot(),target);
 s.fault=null;assert.equal(recoveryFixture(s).blocked,false);assert.deepEqual(s.snapshot(),target);
});
test('Reinicio bloqueado por evidencia pendiente impide save principal y escritores auxiliares',()=>{
 const raw='{registro_ficticio_roto',s=storage({...old,[J]:raw});const g=gameFixture(s);assert.equal(g.loadStatus(),'blocked');assert.equal(g.save(),false);
 const m=moviesFixture(s);m.save();const f=flowersFixture(s);f.plant();audioFixture(s).remember();assert.equal(mutations(s).length,0);assert.deepEqual(s.snapshot(),{...old,[J]:raw});g.announceLoadFailure();assert.match(g.document.byId('game-message').textContent,/recuperación/);
});
test('Una operación pendiente aparecida después del arranque bloquea una sesión previamente válida',()=>{
 const s=storage(old),g=gameFixture(s);assert.equal(g.loadStatus(),'loaded');s.values.set(J,journal(old));assert.equal(g.save(),false);assert.equal(mutations(s).length,0);
});
test('Progreso permanente importado sobrevive al protocolo, carga y renovación diaria',async()=>{
 const phase2=restorePhaseTwo({flowers:{sol:3},visitors:['cat'],moments:['picnic'],riverFinds:['shell'],ducks:4,journal:{entries:[{id:'fixture',title:'Ficticia',text:'Nota inventada'}],draft:{text:'Borrador inventado'}},souvenirs:{owned:['light:luci'],placed:[{key:'light:luci',x:500,y:500}]}});
 const game={entered:true,gardenDate:'2026-10-26',plots:{flowers:[{type:'daisy',stage:3}],daisies:[]},keepsakes:['leaf'],decorations:[{type:'pot',x:500,y:500}],phase2};
 const s=storage(old),f=extrasFixture(s);await f.choose(JSON.stringify({format:'isis-garden',version:1,game}));f.confirm();assert.equal(f.reloads(),1);
 const loaded=gameFixture(s).snapshot();assert.deepEqual(loaded.phase2,phase2);assert.deepEqual(loaded.keepsakes,['leaf']);renewDay(loaded,'2099-01-01');assert.deepEqual(loaded.phase2,phase2);
 assert.deepEqual(parseBackup(JSON.stringify({format:'isis-garden',version:1,game:loaded})).game.phase2,phase2);
});
test('Barrera de arranque se carga antes de los scripts de lectura y está en build/worker',async()=>{
 const [html,build,worker]=await Promise.all(['index.html','scripts/build.mjs','sw.js'].map(p=>readFile(new URL('../'+p,import.meta.url),'utf8')));
 assert.match(html,/<script src="restore-storage.js"><\/script>/);assert.ok(html.indexOf('restore-storage.js')<html.indexOf('app.js'));assert.ok(html.indexOf('restore-storage.js')<html.indexOf('game.js'));assert.match(build,/'restore-storage.js'/);assert.match(worker,/'\.\/restore-storage.js'/);
});
