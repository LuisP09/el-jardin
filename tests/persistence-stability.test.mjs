// Characterization tests: R-* explicitly reproduces a defect, not desired behavior.
// Passing such a test proves the current risk is present; P1-B must revise it with the fix.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renewDay,parseBackup} from '../daily-core.js';
import {restorePhaseTwo} from '../phase-two-core.js';
import {storage,gameFixture,extrasFixture,journalFixture,moviesFixture,flowersFixture,audioFixture,backup} from './helpers/persistence-fixtures.mjs';

for(const error of ['QuotaExceededError','SecurityError']){
 test(`S01 ${error}: save principal devuelve false y preserva bytes anteriores`,()=>{
  const old='{"entered":true}';const s=storage({'isis-game-v2':old}),g=gameFixture(s);s.writeError=error;
  assert.equal(g.save(),false);assert.equal(s.values.get('isis-game-v2'),old);assert.match(g.document.byId('game-saved').textContent,/no permitió guardarlo/);
 });
 test(`S02 ${error}: Guardar nota informa fallo y conserva borrador en memoria`,()=>{
  const s=storage(),f=journalFixture(s);s.writeError=error;f.type('Texto ficticio sin persistir');f.submit();
  assert.match(f.message(),/No se pudo guardar/);assert.equal(s.values.has('journal'),false);assert.equal(f.state.draft.text,'Texto ficticio sin persistir');assert.equal(f.state.entries.length,1);
 });
 test(`S03 ${error}: películas avisa que solo conserva cambios en memoria`,()=>{
  const s=storage({'isis-peliculas':'[]'}),f=moviesFixture(s);s.writeError=error;f.document.byId('movie-name').value='Película ficticia';f.document.byId('movie-note').value='Motivo de prueba';
  f.document.byId('movie-form').onsubmit({preventDefault(){}});
  assert.equal(f.snapshot().length,1);assert.equal(s.values.get('isis-peliculas'),'[]');assert.match(f.document.byId('movie-status').textContent,/no se pudo guardar/);
 });
 test(`S04 ${error}: preferencias de audio informan fallo y conservan bytes`,()=>{
  const s=storage({'isis-audio':'{"volume":0.2,"kind":"stream"}'}),f=audioFixture(s);s.writeError=error;
  assert.doesNotThrow(()=>f.remember());assert.equal(s.values.get('isis-audio'),'{"volume":0.2,"kind":"stream"}');assert.match(f.document.byId('audio-persistence').textContent,/No se pudieron guardar/);
 });
 test(`S05 ${error}: flor original informa fallo y conserva cambio en memoria`,()=>{
  const s=storage({'jardin-flores':'[]'}),f=flowersFixture(s);s.writeError=error;const before=f.snapshot().length;f.plant();
  assert.equal(f.snapshot().length,before+1);assert.equal(s.values.get('jardin-flores'),'[]');assert.ok(f.document.byId('toast').textContent);assert.match(f.document.byId('toast').textContent,/No se pudo guardar/);
 });
}

test('S06 lectura bloqueada: carga principal continúa con valores predeterminados sin escribir',()=>{
 const s=storage({'isis-game-v2':'{"entered":true}'});s.readError='SecurityError';const f=gameFixture(s);
 assert.equal(f.snapshot().entered,false);assert.equal(s.calls.filter(c=>c.op==='write').length,0);
});
test('S07 v2 corrupta conserva bytes originales y bloquea save aunque exista v1 válida',()=>{
 const s=storage({'isis-game-v2':'{rota','isis-game-v1':'{"entered":true,"beds":{"flowers":3}}'}),f=gameFixture(s);
 assert.equal(f.snapshot().entered,false);assert.equal(s.calls.some(c=>c.key==='isis-game-v1'),false);
 assert.equal(f.loadStatus(),'blocked');assert.equal(f.save(),false);assert.equal(s.values.get('isis-game-v2'),'{rota');assert.equal(s.calls.filter(c=>c.op==='write').length,0);assert.match(f.document.byId('game-saved').textContent,/temporal.*no sustituirá/);
});
test('S08 v1 sin v2: migra parterres y deja bytes de v1 intactos',()=>{
 const old=JSON.stringify({entered:true,beds:{flowers:3,daisies:2},position:{x:500,y:500}}),s=storage({'isis-game-v1':old}),f=gameFixture(s);
 assert.equal(f.snapshot().entered,true);assert.equal(f.snapshot().plots.flowers.filter(Boolean).length,6);assert.equal(f.snapshot().plots.flowers[0].stage,3);
 assert.equal(f.save(),true);assert.equal(s.values.get('isis-game-v1'),old);assert.ok(s.values.has('isis-game-v2'));
});
test('S09 estructuras incompletas se normalizan sin perder notas válidas de phase2',()=>{
 const saved={entered:true,position:{x:Infinity,y:'bad'},plots:{flowers:[{type:'bad',stage:999}]},phase2:{ducks:999,journal:{entries:[{id:'fixture',text:'Nota ficticia'}]}}};
 const g=gameFixture(storage({'isis-game-v2':JSON.stringify(saved)})).snapshot();
 assert.equal(g.plots.flowers.length,8);assert.equal(g.plots.flowers[0],null);assert.equal(g.phase2.ducks,5);assert.equal(g.phase2.journal.entries[0].text,'Nota ficticia');
});

for(const [id,text]of [['corrupto','{'],['versión futura',JSON.stringify({format:'isis-garden',version:2,game:{plots:{flowers:[],daisies:[]}}})],['sin parterres',JSON.stringify({format:'isis-garden',version:1,game:{}})]]){
 test(`S10 copia ${id}: rechaza sin escribir ni recargar`,async()=>{
  const s=storage({'isis-game-v2':'anterior'}),f=extrasFixture(s);await f.choose(text);
  assert.equal(f.document.byId('confirm-import').hidden,true);assert.equal(s.calls.filter(c=>c.op!=='read').length,0);assert.equal(f.reloads(),0);assert.equal(s.values.get('isis-game-v2'),'anterior');
 });
}

const previous={'isis-game-v2':'partida previa','jardin-flores':'flores previas','isis-peliculas':'películas previas'};
const imported={'jardin-flores':'[{"x":1,"size":100,"color":0}]','isis-peliculas':'[{"name":"Ficción","note":"Fixture"}]'};
for(const failAt of [1,2,3]){
 test(`${failAt===1?'S11':'S12'} restauración falla en clave de destino ${failAt}: recupera bytes anteriores`,async()=>{
  const s=storage(previous),f=extrasFixture(s);await f.choose(backup(imported));s.writeError='QuotaExceededError';s.failAt=failAt+1;f.confirm();
  assert.deepEqual(s.snapshot(),previous);assert.equal(f.reloads(),0);assert.equal(f.blocked(),false);assert.equal(f.recovery.blocked,false);assert.match(f.document.byId('extras-status').textContent,/jardín anterior sigue intacto/);
 });
}
test('S13 restauración SecurityError al primer set conserva todas las claves',async()=>{
 const s=storage(previous),f=extrasFixture(s);await f.choose(backup(imported));s.writeError='SecurityError';f.confirm();assert.deepEqual(s.snapshot(),previous);assert.equal(f.blocked(),false);
});
test('S14 tras fallo multiclave, save solo se reactiva después de recuperar todos los bytes previos',async()=>{
 const s=storage({...previous,'isis-game-v2':'{"entered":false}'}),g=gameFixture(s),f=extrasFixture(s,{save:g.save,onRestore:g.setRestore});await f.choose(backup(imported));s.writeError='QuotaExceededError';s.failAt=3;f.confirm();
 assert.equal(JSON.parse(s.values.get('isis-game-v2')).entered,false);assert.equal(f.blocked(),false);assert.equal(s.values.has('isis-restore-pending-v1'),false);
 // Exercise the original game save() connected to the real extras beforeRestore callback.
 assert.equal(g.save(),true);assert.equal(JSON.parse(s.values.get('isis-game-v2')).entered,false);
});
test('S15 restauración exitosa suspende guardado y recarga una sola vez con todas las claves nuevas',async()=>{
 const s=storage(previous),f=extrasFixture(s);await f.choose(backup(imported));f.confirm();
 assert.equal(f.blocked(),true);assert.equal(f.reloads(),1);assert.equal(s.values.get('jardin-flores'),imported['jardin-flores']);assert.equal(s.values.get('isis-peliculas'),imported['isis-peliculas']);
});
test('S16 copia con extra JSON corrupto se rechaza antes de registrar recuperación o escribir',async()=>{
 const s=storage(),f=extrasFixture(s);await f.choose(backup({'isis-peliculas':'{roto'}));f.confirm();
 assert.equal(s.values.has('isis-peliculas'),false);assert.equal(f.reloads(),0);assert.equal(f.document.byId('confirm-import').hidden,true);assert.equal(s.calls.filter(c=>c.op!=='read').length,0);
});
test('S17 copia sin extras conserva listas anteriores y lo explica antes de confirmar',async()=>{
 const s=storage(previous),f=extrasFixture(s);await f.choose(backup());assert.match(f.document.byId('extras-status').textContent,/no incluidas se conservarán/);f.confirm();assert.equal(f.reloads(),1);assert.equal(s.values.get('jardin-flores'),previous['jardin-flores']);assert.equal(s.values.get('isis-peliculas'),previous['isis-peliculas']);
});
test('S18 exportar con lectura SecurityError informa y no solicita copia completa ni escribe',()=>{
 const s=storage(),f=extrasFixture(s),before=s.snapshot();s.readError='SecurityError';assert.doesNotThrow(()=>f.export());assert.equal(f.download(),null);assert.equal(f.requests.length,0);assert.deepEqual(s.snapshot(),before);assert.match(f.document.byId('extras-status').textContent,/No pude comprobar una copia completa/);
});
test('S19 memoria sin persistir se rescata solo mediante archivo parcial explícito, sin save',async()=>{
 const s=storage(),f=extrasFixture(s,{save:()=>false});f.export();assert.equal(f.download(),null);f.exportMemory();const raw=await f.download().text(),copy=JSON.parse(raw);assert.deepEqual(copy.game,f.game);assert.equal(copy.complete,false);assert.throws(()=>parseBackup(raw));assert.equal(f.saveCalls(),0);assert.match(f.document.byId('extras-status').textContent,/rescate parcial.*No es una copia completa/);
});
test('S20 decoración conserva colocación visual sin confirmar persistencia fallida',()=>{
 const s=storage(),f=extrasFixture(s,{save:()=>false});f.document.querySelectorAll('[data-decoration]')[0].onclick();assert.equal(f.game.decorations.length,1);assert.equal(s.values.size,0);assert.match(f.document.byId('extras-status').textContent,/No se pudo guardar.*sesión/);
});

test('R21 interrupción antes de 500 ms deja el último texto solo en memoria, no en almacenamiento',()=>{
 const s=storage(),f=journalFixture(s);f.type('Texto ficticio recién escrito');assert.equal(f.timer.pending.size,1);assert.equal(f.state.draft.text,'Texto ficticio recién escrito');
 // Simulate abrupt process termination: no timer or lifecycle event is delivered.
 assert.equal(s.values.has('journal'),false);assert.equal(journalFixture(storage(s.snapshot())).state.draft.text,'');
});
test('S22 flush antes de cerrar guarda el último texto sin esperar el temporizador',()=>{
 const s=storage(),f=journalFixture(s);f.type('Texto ficticio al cerrar');f.journal.dispose();assert.equal(f.timer.pending.size,0);assert.equal(journalFixture(storage(s.snapshot())).state.draft.text,'Texto ficticio al cerrar');
});
test('S23 autosave simulado guarda al ejecutar el timer; un fallo posterior no borra el snapshot previo',()=>{
 const s=storage(),f=journalFixture(s);f.type('Versión ficticia A');f.timer.run();const old=s.values.get('journal');f.type('Versión ficticia B');s.writeError='QuotaExceededError';f.timer.run();
 assert.equal(s.values.get('journal'),old);assert.equal(f.state.draft.text,'Versión ficticia B');assert.match(f.document.byId('journal-editor').children.find(e=>e.tagName==='SMALL').textContent,/No se pudo guardar/);
});
test('S24 save principal suspendido durante restauración no escribe ni altera datos persistidos',()=>{
 const s=storage({'isis-game-v2':'{"entered":true}'}),f=gameFixture(s);s.resetAttempts();f.setRestore(true);assert.equal(f.save(),false);assert.equal(s.calls.length,0);
});
test('S25 fallo aislado de save principal permite reintento con todo el estado en memoria',()=>{
 const s=storage(),f=gameFixture(s);f.mutate(g=>{g.phase2.journal.draft.text='Reintento ficticio';});s.writeError='QuotaExceededError';assert.equal(f.save(),false);s.writeError=null;assert.equal(f.save(),true);assert.equal(JSON.parse(s.values.get('isis-game-v2')).phase2.journal.draft.text,'Reintento ficticio');
});
test('S26 renovación conserva todos los campos permanentes y copia ida/vuelta',()=>{
 const phase2=restorePhaseTwo({flowers:{sol:3},visitors:['cat'],riverFinds:['shell'],moments:['picnic'],ducks:2,souvenirs:{owned:['light:luci'],placed:[{key:'light:luci',x:500,y:500}]},journal:{entries:[{id:'test',text:'Nota permanente ficticia'}],draft:{text:'Borrador permanente ficticio'}},retreat:{anchor:{x:500,y:500}}});
 const g={gardenDate:'2026-10-26',plots:{flowers:[{type:'sunflower',stage:3}],daisies:[]},beds:{flowers:3,daisies:0},finds:['leaf'],keepsakes:['leaf'],decorations:[{type:'pot',x:500,y:500}],letters:['Carta ficticia heredada'],phase2};const permanent=JSON.stringify({phase2,keepsakes:g.keepsakes,decorations:g.decorations,letters:g.letters});
 assert.equal(renewDay(g,'2026-10-27'),true);assert.equal(g.plots.flowers.filter(Boolean).length,0);assert.deepEqual(g.finds,[]);assert.equal(JSON.stringify({phase2:g.phase2,keepsakes:g.keepsakes,decorations:g.decorations,letters:g.letters}),permanent);
 const restored=restorePhaseTwo(parseBackup(JSON.stringify({format:'isis-garden',version:1,game:g})).game.phase2);assert.deepEqual(restored,phase2);
 assert.equal(renewDay(g,'2026-10-27'),false);assert.equal(renewDay(g,'2026-10-26'),false);
});
test('S27 primeras partidas sin fecha conservan las flores heredadas',()=>{
 const g={plots:{flowers:[{type:'sunflower',stage:3}],daisies:[]},finds:['leaf']};assert.equal(renewDay(g,'2026-10-27'),false);assert.equal(g.plots.flowers[0].stage,3);assert.deepEqual(g.finds,['leaf']);
});

test('S28 JSON corrupto en preferencias y actividades auxiliares cae a valores predeterminados',()=>{
 const s=storage({'isis-audio':'{','isis-peliculas':'{','jardin-flores':'{'});
 assert.deepEqual(audioFixture(s).snapshot(),{volume:.45,kind:'rain'});assert.deepEqual(moviesFixture(s).snapshot(),[]);assert.equal(flowersFixture(s).snapshot().length,7);
 assert.equal(s.calls.filter(c=>c.op==='write').length,0);
});
test('S29 lectura SecurityError en actividades auxiliares no detiene la carga de esos bloques',()=>{
 const s=storage();s.readError='SecurityError';assert.deepEqual(moviesFixture(s).snapshot(),[]);assert.equal(flowersFixture(s).snapshot().length,7);assert.deepEqual(audioFixture(s).snapshot(),{volume:.45,kind:'rain'});
});
test('S30 recuperar permisos de lectura no permite que la sesión fallida sobrescriba progreso',()=>{
 const s=storage({'isis-game-v2':'{"entered":true,"phase2":{"ducks":4}}'});s.readError='SecurityError';const g=gameFixture(s);assert.equal(g.snapshot().entered,false);s.readError=null;
 assert.equal(g.save(),false);assert.equal(JSON.parse(s.values.get('isis-game-v2')).phase2.ducks,4);assert.equal(s.calls.filter(c=>c.op==='write').length,0);
});
test('S31 deshacer nota conserva recuperación en memoria e informa escritura fallida',()=>{
 const note={id:'ficticia',title:'Título ficticio',text:'Texto ficticio',created:'2026-10-27',updated:'2026-10-27'},s=storage({journal:JSON.stringify({entries:[note],draft:{id:note.id,title:note.title,text:note.text}})}),f=journalFixture(s);
 f.document.button('Quitar esta nota').onclick();assert.equal(JSON.parse(s.values.get('journal')).entries.length,0);s.writeError='QuotaExceededError';f.document.button('Deshacer última eliminación').onclick();
 assert.equal(f.state.entries.length,1);assert.equal(JSON.parse(s.values.get('journal')).entries.length,0);assert.match(f.message(),/No se pudo guardar.*sesión/);
});
test('S32 guardar copia antes de aplicar confirmación no escribe datos',async()=>{
 const s=storage(previous),f=extrasFixture(s);await f.choose(backup(imported));assert.equal(f.document.byId('confirm-import').hidden,false);assert.deepEqual(s.snapshot(),previous);assert.equal(f.reloads(),0);assert.equal(f.blocked(),false);
});
