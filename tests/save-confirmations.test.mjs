import {test} from 'node:test';
import assert from 'node:assert/strict';
import {storage,gameFixture,journalFixture,extrasFixture,phaseFixture} from './helpers/persistence-fixtures.mjs';
import {saveOutcome,saveFeedback,parseBackup,renewDay} from '../daily-core.js';
import {restorePhaseTwo} from '../phase-two-core.js';
const K='isis-game-v2',J='isis-restore-pending-v1';
const note={id:'ficticia',title:'Ensayo',text:'Texto inventado',created:'2026-10-27',updated:'2026-10-27'};
const seed=()=>({entries:[note],draft:{id:note.id,title:note.title,text:note.text}});
const hint=f=>f.document.byId('journal-editor').children.find(e=>e.tagName==='SMALL').textContent;
const mutations=s=>s.calls.filter(c=>c.op==='write'||c.op==='remove');
const safeMessage=text=>{assert.match(text,/No se pudo guardar|Guardado protegido|Pendiente de guardar/);assert.doesNotMatch(text,/vuelve a estar guardada|permanece contigo|No desaparece|guardado en tu cuaderno/);};

test('Resultado explícito: undefined, null, promesa y ausencia de excepción no prueban éxito',()=>{
 for(const value of [undefined,null,false,{},Promise.resolve(true)])assert.equal(saveOutcome(()=>value).status,'failed');
 assert.equal(saveOutcome(()=>true).status,'saved');
 for(const status of ['saved','pending','failed','blocked'])assert.equal(saveOutcome(()=>({status})).status,status);
 assert.equal(saveOutcome(()=>{throw Error('Fallo ficticio');}).status,'failed');
});
test('Mensajes distinguen los cuatro estados sin revelar errores o contenido',()=>{
 assert.equal(saveFeedback({status:'saved'},'Confirmado'),'Confirmado');
 for(const status of ['pending','failed','blocked'])safeMessage(saveFeedback({status},'Guardado en tu cuaderno'));
});
test('Guardado principal explícito persiste datos antes de devolver saved; API booleana conservada',()=>{
 const s=storage(),g=gameFixture(s);assert.equal(g.saveWithResult().status,'saved');assert.deepEqual(JSON.parse(s.values.get(K)),g.snapshot());assert.equal(g.save(),true);
});
test('Suspensión de restauración devuelve blocked, no undefined ni escrituras',()=>{
 const s=storage(),g=gameFixture(s);s.resetAttempts();g.setRestore(true);assert.equal(g.saveWithResult().status,'blocked');assert.equal(g.save(),false);assert.equal(mutations(s).length,0);
});
test('Borrador pendiente no se confirma guardado antes del timer; flush completa y cancela timer',()=>{
 const s=storage(),f=journalFixture(s);f.type('Borrador ficticio');assert.equal(f.journal.getResult().status,'pending');safeMessage(hint(f));assert.equal(mutations(s).length,0);
 assert.equal(f.journal.flush().status,'saved');assert.equal(f.timer.pending.size,0);assert.equal(JSON.parse(s.values.get('journal')).draft.text,'Borrador ficticio');assert.match(hint(f),/guardados en este dispositivo/);
});
test('Guardar nota nueva escribe la entrada una sola vez y no duplica al reintentar',()=>{
 const s=storage(),f=journalFixture(s);f.type('Nota ficticia nueva');f.submit();assert.equal(f.state.entries.length,1);assert.equal(f.journal.getResult().status,'saved');assert.equal(mutations(s).length,1);assert.match(f.message(),/permanece contigo/);
 const id=f.state.entries[0].id;f.document.button('Reintentar guardado').onclick();assert.equal(f.state.entries[0].id,id);assert.equal(f.state.entries.length,1);assert.deepEqual(JSON.parse(s.values.get('journal')),JSON.parse(JSON.stringify(f.state)));
});
for(const error of ['QuotaExceededError','SecurityError']){
 test(`${error}: diario conserva edición y nota en memoria, no bytes; reintento persiste sin duplicar`,()=>{
  const s=storage({journal:JSON.stringify(seed())}),f=journalFixture(s),before=s.snapshot();s.writeError=error;f.type('Edición ficticia');f.submit();assert.equal(f.journal.getResult().status,'failed');assert.deepEqual(s.snapshot(),before);assert.equal(f.state.entries[0].text,'Edición ficticia');assert.equal(f.state.draft.text,'Edición ficticia');safeMessage(f.message());safeMessage(hint(f));
  s.writeError=null;f.document.button('Reintentar guardado').onclick();assert.equal(f.journal.getResult().status,'saved');assert.deepEqual(JSON.parse(s.values.get('journal')),JSON.parse(JSON.stringify(f.state)));assert.equal(f.state.entries.length,1);assert.match(f.message(),/guardados/);
 });
 test(`${error}: timer informa fallo y deja reintento visible`,()=>{
  const s=storage(),f=journalFixture(s);s.writeError=error;f.type('Ensayo de timer');assert.equal(f.journal.getResult().status,'pending');f.timer.run();assert.equal(f.journal.getResult().status,'failed');safeMessage(hint(f));assert.equal(f.document.button('Reintentar guardado').hidden,false);assert.equal(s.values.size,0);assert.equal(f.state.draft.text,'Ensayo de timer');
 });
 test(`${error}: deshacer recupera solo en memoria y respeta borrador nuevo`,()=>{
  const s=storage({journal:JSON.stringify(seed())}),f=journalFixture(s);f.document.button('Quitar esta nota').onclick();const before=s.snapshot();f.type('Otro borrador ficticio');s.writeError=error;f.document.button('Deshacer última eliminación').onclick();assert.deepEqual(s.snapshot(),before);assert.equal(f.state.entries[0].id,note.id);assert.equal(f.state.draft.text,'Otro borrador ficticio');safeMessage(f.message());safeMessage(hint(f));
  s.writeError=null;f.journal.flush();assert.equal(JSON.parse(s.values.get('journal')).entries.length,1);
 });
 test(`${error}: quitar informa fallo y conserva deshacer hasta salir`,()=>{
  const s=storage({journal:JSON.stringify(seed())}),f=journalFixture(s),before=s.snapshot();s.writeError=error;f.document.button('Quitar esta nota').onclick();assert.deepEqual(s.snapshot(),before);assert.equal(f.state.entries.length,0);safeMessage(f.message());assert.equal(f.document.button('Deshacer última eliminación').hidden,false);
 });
 for(const action of ['colocar','mover','quitar'])test(`${error}: decoración ${action} distingue cambio visual y persistencia; reintento`,()=>{
  const s=storage(),game={plots:{flowers:[],daisies:[]},decorations:action==='colocar'?[]:[{type:'pot',x:400,y:400}]};s.values.set(K,JSON.stringify(game));
  const f=extrasFixture(s,{game,save(){try{s.setItem(K,JSON.stringify(game));return {status:'saved'};}catch{return {status:'failed'};}}});
  if(action!=='colocar'){f.document.byId('open-personalize').onclick();f.document.byId('decoration-list').children[0].onclick();}
  const before=s.snapshot();s.writeError=error;
  if(action==='colocar')f.document.querySelectorAll('[data-decoration]')[0].onclick();else f.document.byId(action==='mover'?'move-decoration':'remove-decoration').onclick();
  assert.deepEqual(s.snapshot(),before);safeMessage(f.document.byId('extras-status').textContent);assert.equal(f.document.byId('retry-decoration').hidden,false);
  assert.equal(game.decorations.length,action==='quitar'?0:1);if(action!=='quitar')assert.equal(game.decorations[0].x,500);
  s.writeError=null;f.document.byId('retry-decoration').onclick();assert.deepEqual(JSON.parse(s.values.get(K)),JSON.parse(JSON.stringify(game)));assert.equal(f.document.byId('retry-decoration').hidden,true);assert.match(f.document.byId('extras-status').textContent,/guardados/);
 });
 for(const activity of ['moments','souvenir'])test(`${error}: ${activity} conserva recuerdo creativo sin prometer permanencia`,()=>{
  const s=storage(),f=phaseFixture(s);s.values.set(K,JSON.stringify(f.game));const before=s.snapshot();s.writeError=error;
  if(activity==='moments'){f.open('moments');f.document.button('Guardar este momento').onclick();assert.deepEqual([...f.game.phase2.moments],['picnic']);}
  else{f.open('games');f.document.button('Algo sencillo').onclick();f.document.button('Ver la postal completa').onclick();f.document.button('Guardar en mi cuaderno').onclick();assert.equal(f.game.phase2.souvenirs.owned.length,1);safeMessage(f.messages.at(-1));}
  assert.deepEqual(s.snapshot(),before);safeMessage(f.message());assert.equal(f.document.byId('retry-phase-save').hidden,false);
  s.writeError=null;f.document.byId('retry-phase-save').onclick();assert.deepEqual(JSON.parse(s.values.get(K)),JSON.parse(JSON.stringify(f.game)));assert.match(f.message(),/guardados/);
 });
}
for(const mode of ['load','restore','pending-record']){
 test(`${mode}: barrera real bloquea diario y decoración sin tocar originales, incluso al reintentar`,()=>{
  const s=storage({[K]:mode==='load'?'{corrupto ficticio':JSON.stringify({entered:true,phase2:restorePhaseTwo()})}),g=gameFixture(s);
  if(mode==='restore')g.setRestore(true);if(mode==='pending-record')s.values.set(J,'{registro ficticio corrupto');const before=s.snapshot();s.resetAttempts();
  const f=journalFixture(s,{save:()=>g.saveWithResult()});f.type('Texto ficticio protegido');f.submit();assert.equal(f.journal.getResult().status,'blocked');safeMessage(f.message());assert.equal(f.state.entries.length,1);f.document.button('Reintentar guardado').onclick();
  const d=extrasFixture(s,{save:()=>g.saveWithResult()});d.document.querySelectorAll('[data-decoration]')[0].onclick();safeMessage(d.document.byId('extras-status').textContent);d.document.byId('retry-decoration').onclick();assert.equal(d.game.decorations.length,1);assert.deepEqual(s.snapshot(),before);assert.equal(mutations(s).length,0);
 });
}
test('Decoración exitosa confirma solo después de escribir y conserva otros campos permanentes',()=>{
 const s=storage(),game={plots:{flowers:[],daisies:[]},decorations:[],phase2:restorePhaseTwo({ducks:4,flowers:{sol:3},journal:seed()}),keepsakes:['leaf']};const permanent=JSON.stringify(game.phase2);
 const f=extrasFixture(s,{game,save(){s.setItem(K,JSON.stringify(game));return {status:'saved'};}});f.document.querySelectorAll('[data-decoration]')[0].onclick();assert.equal(JSON.parse(s.values.get(K)).decorations.length,1);assert.match(f.document.byId('extras-status').textContent,/colocada y guardada/);assert.equal(JSON.stringify(game.phase2),permanent);
 renewDay(game,'2099-01-01');assert.equal(JSON.stringify(game.phase2),permanent);assert.equal(game.keepsakes[0],'leaf');assert.deepEqual(parseBackup(JSON.stringify({format:'isis-garden',version:1,game})).game.phase2,game.phase2);
});
test('Copia histórica cargada usa el mismo contrato sin cambiar su formato',()=>{
 const raw=JSON.stringify({entered:true,beds:{flowers:3},phase2:{ducks:2}}),s=storage({'isis-game-v1':raw}),g=gameFixture(s);assert.equal(g.saveWithResult().status,'saved');assert.equal(s.values.get('isis-game-v1'),raw);assert.equal(JSON.parse(s.values.get(K)).phase2.ducks,2);
});
test('Recuerdo colocado queda visible en memoria tras fallo sin mensaje de guardado',()=>{
 const s=storage(),f=phaseFixture(s);f.open('games');f.document.button('Algo sencillo').onclick();f.document.button('Ver la postal completa').onclick();s.writeError='QuotaExceededError';f.document.button('Poner junto a Isis').onclick();assert.equal(f.game.phase2.souvenirs.placed.length,1);safeMessage(f.message());safeMessage(f.messages.at(-1));assert.equal(s.values.size,0);
});
test('Rincón fallido conserva ubicación en memoria sin prometer que sobreviva al día',()=>{
 const s=storage(),f=phaseFixture(s);f.open('retreat');const before=s.snapshot();s.writeError='SecurityError';f.document.button('Usar este lugar').onclick();assert.ok(f.game.phase2.retreat.anchor);assert.deepEqual(s.snapshot(),before);safeMessage(f.message());
});

test('Timer exitoso cambia pending a saved solo después de persistir',()=>{
 const s=storage(),f=journalFixture(s);f.type('Timer ficticio válido');assert.equal(f.journal.getResult().status,'pending');f.timer.run();assert.equal(f.journal.getResult().status,'saved');assert.equal(JSON.parse(s.values.get('journal')).draft.text,'Timer ficticio válido');assert.match(hint(f),/guardados/);assert.equal(f.document.button('Reintentar guardado').hidden,true);
});
test('Callback sin resultado no confirma nota aunque no lance excepción',()=>{
 const s=storage(),f=journalFixture(s,{save:()=>{}});f.type('Nota ficticia sin retorno');f.submit();assert.equal(f.journal.getResult().status,'failed');safeMessage(f.message());assert.equal(f.state.entries.length,1);assert.equal(s.values.size,0);
});
test('Diario integrado persiste dentro de la partida principal, sin campos de resultado nuevos',()=>{
 const s=storage(),g=gameFixture(s),session=g.snapshot();const f=journalFixture(s,{save(){g.mutate(data=>{data.phase2.journal=f.state;});return g.saveWithResult();}});f.type('Integración ficticia');f.submit();const saved=JSON.parse(s.values.get(K));assert.equal(saved.phase2.journal.entries[0].text,'Integración ficticia');assert.equal(saved.phase2.ducks,session.phase2.ducks);assert.equal(Object.hasOwn(saved,'status'),false);assert.equal(Object.hasOwn(saved.phase2.journal,'status'),false);assert.equal(f.journal.getResult().status,'saved');
});
for(const error of ['QuotaExceededError','SecurityError']){
 test(`${error}: descubrir flor informa fallo sin cambiar la regla de mezcla`,()=>{
  const s=storage(),f=phaseFixture(s);f.open('greenhouse');const body=f.document.byId('phase-two-body'),form=body.children.find(e=>e.tagName==='FORM');const before=s.snapshot();s.writeError=error;form.onsubmit({preventDefault(){}});assert.ok(Object.keys(f.game.phase2.flowers).length);safeMessage(f.message());assert.deepEqual(s.snapshot(),before);
 });
 test(`${error}: hallazgo del río no promete página guardada si falla escritura`,()=>{
  const s=storage(),f=phaseFixture(s);f.open('river');s.writeError=error;f.document.button('Mirar: una concha del río').onclick();for(let i=0;i<12;i++){const [id,fn]=f.frames.entries().next().value;f.frames.delete(id);fn(100+i*50);}assert.ok(f.game.phase2.riverFinds.includes('shell'));safeMessage(f.message());assert.equal(s.values.size,0);
 });
}
test('Recuerdo creativo exitoso confirma después de persistir sin cambiar recompensas',()=>{
 const s=storage(),f=phaseFixture(s);f.open('games');f.document.button('Algo sencillo').onclick();f.document.button('Ver la postal completa').onclick();f.document.button('Guardar en mi cuaderno').onclick();assert.equal(JSON.parse(s.values.get(K)).phase2.souvenirs.owned.length,1);assert.match(f.message(),/Recuerdo guardado/);assert.match(f.messages.at(-1),/Guardé/);
});

test('Editar colores después de guardar no deja una confirmación anterior si falla la nueva escritura',()=>{
 const s=storage(),f=phaseFixture(s);f.open('moments');f.document.button('Guardar este momento').onclick();const before=s.snapshot();s.writeError='QuotaExceededError';f.document.button('Miel y girasoles').onclick();safeMessage(f.message());assert.deepEqual(s.snapshot(),before);assert.equal(f.game.phase2.designs.picnic,'honey');
});
test('Cambiar detalles del rincón informa fallo aunque su ubicación ya estuviera guardada',()=>{
 const s=storage(),f=phaseFixture(s);f.open('retreat');f.document.button('Usar este lugar').onclick();const before=s.snapshot();s.writeError='SecurityError';f.document.button('Farolitos').onclick();safeMessage(f.message());assert.deepEqual(s.snapshot(),before);
});
