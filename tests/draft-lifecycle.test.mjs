import {test} from 'node:test';
import assert from 'node:assert/strict';
import {storage,journalFixture,phaseFixture,gameFixture,audioFixture,flowersFixture,moviesFixture} from './helpers/persistence-fixtures.mjs';
const K='isis-game-v2',J='isis-restore-pending-v1';
const writes=(s,key)=>s.calls.filter(c=>c.op==='write'&&(!key||c.key===key));
const json=v=>JSON.parse(JSON.stringify(v));
const draft=f=>f.document.byId('journal-words');
const seedJournal=(f,text)=>{draft(f).value=text;draft(f).oninput();};

test('Debounce agrupa modificaciones y un callback antiguo no escribe antes del vigente',()=>{
 const s=storage(),f=journalFixture(s);f.type('A ficticia');const old=[...f.timer.pending.values()][0].fn;f.type('B ficticia');f.type('C ficticia');old();assert.equal(writes(s).length,0);assert.equal(f.timer.pending.size,1);assert.equal([...f.timer.pending.values()][0].ms,500);f.timer.run();assert.equal(writes(s).length,1);assert.equal(JSON.parse(s.values.get('journal')).draft.text,'C ficticia');
});
test('Pérdida de foco del campo guarda pendiente y cancela timer; blur repetido no escribe',()=>{
 const s=storage(),f=journalFixture(s);f.type('Texto ficticio al salir del campo');draft(f).onblur();assert.equal(f.timer.pending.size,0);assert.equal(writes(s).length,1);assert.equal(f.journal.getResult().status,'saved');draft(f).onblur();f.journal.flush();assert.equal(writes(s).length,1);
});
for(const transition of ['hidden','pagehide','blur','update','close','switch'])test(`Ciclo ${transition}: guarda el borrador más reciente antes del debounce`,()=>{
 const s=storage(),f=phaseFixture(s);f.open('journal');seedJournal(f,'Texto ficticio '+transition);assert.equal(writes(s).length,0);
 if(transition==='hidden'){f.document.hidden=true;f.document.dispatchEvent({type:'visibilitychange'});}
 if(transition==='pagehide')f.window.dispatchEvent({type:'pagehide'});
 if(transition==='blur')f.window.dispatchEvent({type:'blur'});
 if(transition==='update')f.window.dispatchEvent({type:'garden-before-update'});
 if(transition==='close')f.document.byId('close-phase-two').onclick();
 if(transition==='switch')f.open('weather');
 assert.equal(JSON.parse(s.values.get(K)).phase2.journal.draft.text,'Texto ficticio '+transition);assert.equal(f.timer.pending.size,0);
 // Visibility/blur/pagehide can occur back to back: only the first flush writes the diary.
 if(!['close','switch'].includes(transition)){const count=writes(s).length;f.window.dispatchEvent({type:'pagehide'});f.document.hidden=true;f.document.dispatchEvent({type:'visibilitychange'});assert.equal(writes(s).length,count);}
});
test('Callback y oninput de vista cerrada no restauran texto anterior al reabrir',()=>{
 const s=storage(),f=journalFixture(s);f.type('Anterior ficticio');const oldNode=draft(f),oldCallback=[...f.timer.pending.values()][0].fn;f.journal.dispose();f.journal.open();f.type('Nuevo ficticio');oldNode.value='Obsoleto ficticio';oldNode.oninput();oldCallback();assert.equal(f.state.draft.text,'Nuevo ficticio');f.timer.run();assert.equal(JSON.parse(s.values.get('journal')).draft.text,'Nuevo ficticio');
});
test('Callback cancelado después del cierre no vuelve a escribir',()=>{
 const s=storage(),f=journalFixture(s);f.type('Último ficticio');const old=[...f.timer.pending.values()][0].fn;f.journal.dispose();const before=s.snapshot(),count=writes(s).length;old();assert.deepEqual(s.snapshot(),before);assert.equal(writes(s).length,count);
});
test('Abrir y cerrar diario sin cambios no programa ni escribe guardado de borrador',()=>{
 const s=storage(),f=journalFixture(s);f.journal.flush();f.journal.dispose();assert.equal(f.timer.pending.size,0);assert.equal(writes(s).length,0);
});
for(const error of ['QuotaExceededError','SecurityError']){
 test(`${error}: flush fallido conserva texto, reabrir vista conserva pendiente y reintento`,()=>{
  const s=storage(),f=journalFixture(s);f.type('Texto pendiente ficticio');s.writeError=error;assert.equal(f.journal.dispose().status,'failed');assert.equal(f.state.draft.text,'Texto pendiente ficticio');assert.equal(s.values.size,0);f.journal.open();assert.equal(draft(f).value,'Texto pendiente ficticio');assert.equal(f.document.button('Reintentar guardado').hidden,false);s.writeError=null;f.document.button('Reintentar guardado').onclick();assert.equal(f.journal.getResult().status,'saved');assert.equal(JSON.parse(s.values.get('journal')).draft.text,'Texto pendiente ficticio');
 });
 test(`${error}: evento pagehide conserva memoria sin confirmación falsa`,()=>{
  const s=storage(),f=phaseFixture(s);f.open('journal');seedJournal(f,'Ficticio conservado');s.writeError=error;f.window.dispatchEvent({type:'pagehide'});assert.equal(f.game.phase2.journal.draft.text,'Ficticio conservado');assert.equal(s.values.size,0);assert.match(f.document.byId('journal-editor').textContent,/No se pudo guardar/);assert.doesNotMatch(f.document.byId('journal-editor').textContent,/Borrador y notas guardados/);
 });
 for(const kind of ['audio','flowers','movies'])test(`${error}: ${kind} informa fallo y permite reintentar sin repetir la acción`,()=>{
  const key={audio:'isis-audio',flowers:'jardin-flores',movies:'isis-peliculas'}[kind],s=storage({[key]:kind==='audio'?'{"volume":0.2,"kind":"stream"}':'[]'}),f=kind==='audio'?audioFixture(s):kind==='flowers'?flowersFixture(s):moviesFixture(s),before=s.snapshot();s.writeError=error;
  const result=kind==='audio'?f.remember():f.save();assert.equal(result.status,'failed');assert.deepEqual(s.snapshot(),before);
  const status=kind==='audio'?'audio-persistence':kind==='flowers'?'toast':'movie-status';assert.match(f.document.byId(status).textContent,/No se pudieron guardar|No se pudo guardar|no se pudo guardar/);const inMemory=json(f.snapshot());s.writeError=null;assert.equal((kind==='audio'?f.remember():f.save()).status,'saved');assert.deepEqual(json(f.snapshot()),inMemory);assert.ok(s.values.has(key));
 });
}
for(const mode of ['load','restore'])test(`Diario ${mode}: foco y timer no saltan la barrera principal`,()=>{
 const s=storage({[K]:mode==='load'?'{incompatible ficticio':'{"entered":true}'}),g=gameFixture(s),f=journalFixture(s,{save:()=>g.saveWithResult()});if(mode==='restore')g.setRestore(true);const before=s.snapshot();s.resetAttempts();f.type('Protegido ficticio');draft(f).onblur();f.timer.run();assert.equal(f.journal.getResult().status,'blocked');assert.deepEqual(s.snapshot(),before);assert.equal(writes(s).length,0);
});
for(const kind of ['audio','flowers','movies']){
 const key={audio:'isis-audio',flowers:'jardin-flores',movies:'isis-peliculas'}[kind];
 const fixture=s=>kind==='audio'?audioFixture(s):kind==='flowers'?flowersFixture(s):moviesFixture(s);
 const save=f=>kind==='audio'?f.remember():f.save();
 for(const raw of ['{corrupto ficticio','null','42'])test(`${kind}: carga incompatible ${raw} no autoriza sustituir originales`,()=>{
  const s=storage({[key]:raw}),f=fixture(s);assert.equal(save(f).status,'blocked');assert.equal(s.values.get(key),raw);assert.equal(writes(s).length,0);
 });
 test(`${kind}: lectura denegada no desbloquea defaults cuando vuelven permisos`,()=>{
  const initial=kind==='audio'?'{"volume":0.3,"kind":"rain"}':'[]',s=storage({[key]:initial});s.readError='SecurityError';const f=fixture(s);s.readError=null;assert.equal(save(f).status,'blocked');assert.equal(s.values.get(key),initial);assert.equal(writes(s).length,0);const reopened=fixture(s);assert.equal(save(reopened).status,'saved');
 });
 test(`${kind}: registro de restauración aparecido tras carga bloquea sin tocar claves`,()=>{
  const s=storage({[key]:kind==='audio'?'{}':'[]'}),f=fixture(s);s.values.set(J,'{ficticio');const before=s.snapshot();assert.equal(save(f).status,'blocked');assert.deepEqual(s.snapshot(),before);assert.equal(writes(s).length,0);
 });
 test(`${kind}: cambio externo detectado rechaza snapshot anterior incluso en reintento`,()=>{
  const s=storage({[key]:kind==='audio'?'{}':'[]'}),f=fixture(s),changed=kind==='audio'?'{} ':'[ ]';s.values.set(key,changed);assert.equal(save(f).status,'blocked');assert.equal(save(f).status,'blocked');assert.equal(s.values.get(key),changed);assert.equal(writes(s).length,0);
 });
 test(`${kind}: ausencia comprobada permite guardar sin introducir formato nuevo`,()=>{
  const s=storage(),f=fixture(s);assert.equal(save(f).status,'saved');const value=JSON.parse(s.values.get(key));if(kind==='audio')assert.deepEqual(value,{volume:.45,kind:'rain'});else assert.ok(Array.isArray(value));assert.equal(save(f).status,'saved');
 });
}
test('Dos sesiones principales: la antigua no pisa una escritura posterior ni una eliminación externa',()=>{
 const s=storage({[K]:'{"entered":true}'}),old=gameFixture(s),fresh=gameFixture(s);fresh.mutate(g=>{g.phase2.ducks=4;});assert.equal(fresh.saveWithResult().status,'saved');const raw=s.values.get(K);old.mutate(g=>{g.phase2.journal.draft.text='Antiguo ficticio';});assert.equal(old.saveWithResult().status,'blocked');assert.equal(s.values.get(K),raw);assert.equal(old.saveWithResult().status,'blocked');s.values.delete(K);assert.equal(fresh.saveWithResult().status,'blocked');assert.equal(s.values.has(K),false);
});
test('Flush del diario principal rechaza datos externos más recientes y conserva texto temporal',()=>{
 const s=storage({[K]:'{"entered":true}'}),g=gameFixture(s),f=journalFixture(s,{save(){g.mutate(data=>{data.phase2.journal=f.state;});return g.saveWithResult();}});f.type('Memoria ficticia');const newer='{"entered":true,"phase2":{"ducks":5}}';s.values.set(K,newer);draft(f).onblur();assert.equal(f.journal.getResult().status,'blocked');assert.equal(s.values.get(K),newer);assert.equal(f.state.draft.text,'Memoria ficticia');
});
test('Interrupción sin eventos (límite R21): si no llegan timer, foco ni eventos, el último texto solo existe en memoria',()=>{
 const s=storage(),f=journalFixture(s);f.type('Interrupción ficticia');assert.equal(f.state.draft.text,'Interrupción ficticia');assert.equal(s.values.size,0);assert.equal(journalFixture(storage(s.snapshot())).state.draft.text,'');
});
