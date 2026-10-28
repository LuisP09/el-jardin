import {test} from 'node:test';
import assert from 'node:assert/strict';
import {restorePhaseTwo} from '../phase-two-core.js';
import {storage,gameFixture} from './helpers/persistence-fixtures.mjs';

const key='isis-game-v2';
const valid=JSON.stringify({entered:true,beds:{flowers:3},phase2:{ducks:3,flowers:{sol:3},journal:{draft:{text:'Borrador ficticio anterior'}}}});
const writes=s=>s.calls.filter(c=>c.op==='write');

test('Carga nueva: solo ausencia comprobada de v2 y v1 permite inicializar y guardar',()=>{
 const s=storage(),g=gameFixture(s);assert.equal(g.loadStatus(),'new');assert.equal(g.snapshot().entered,false);assert.equal(writes(s).length,0);
 assert.deepEqual(s.calls.filter(c=>c.key!=='isis-restore-pending-v1').map(c=>c.key),[key,'isis-game-v1']);assert.equal(g.save(),true);assert.equal(JSON.parse(s.values.get(key)).phase2.journal.draft.text,'');
});
test('Carga válida: respeta v2, no consulta v1 y conserva progreso permanente al guardar',()=>{
 const s=storage({[key]:valid,'isis-game-v1':'{otra partida'}),g=gameFixture(s);assert.equal(g.loadStatus(),'loaded');assert.equal(g.snapshot().entered,true);assert.equal(g.snapshot().phase2.ducks,3);
 assert.equal(s.calls.some(c=>c.key==='isis-game-v1'),false);assert.equal(g.save(),true);
 const saved=JSON.parse(s.values.get(key));assert.equal(saved.phase2.journal.draft.text,'Borrador ficticio anterior');assert.equal(saved.phase2.flowers.sol,3);
});
for(const raw of ['', 'null', '[]', 'false', '123', '"texto"']){
 test(`Raíz incompatible ${JSON.stringify(raw)}: no se confunde con ausencia ni se sobrescribe`,()=>{
  const s=storage({[key]:raw,'isis-game-v1':valid}),g=gameFixture(s);assert.equal(g.loadStatus(),'blocked');
  for(let i=0;i<4;i++)assert.equal(g.save(),false);
  assert.equal(s.values.get(key),raw);assert.equal(s.values.get('isis-game-v1'),valid);assert.equal(writes(s).length,0);
 });
}
test('JSON v1 corrupto: sin v2 se preserva la clave histórica y no se crea una v2 inicial',()=>{
 const s=storage({'isis-game-v1':'{histórica rota'}),g=gameFixture(s);assert.equal(g.loadStatus(),'blocked');assert.equal(g.save(),false);assert.equal(s.values.has(key),false);assert.equal(s.values.get('isis-game-v1'),'{histórica rota');assert.equal(writes(s).length,0);
});
test('Fallo al leer v1 tras v2 ausente tampoco autoriza una partida nueva persistente',()=>{
 const s=storage({'isis-game-v1':valid}),read=s.getItem;
 s.getItem=k=>{if(k==='isis-game-v1')throw new DOMException('Lectura ficticia denegada','SecurityError');return read(k);};
 const g=gameFixture(s);assert.equal(g.loadStatus(),'blocked');assert.equal(g.save(),false);assert.equal(s.values.has(key),false);assert.equal(writes(s).length,0);
});
test('SecurityError al obtener localStorage queda protegido igual que al llamar getItem',()=>{
 const s=storage({[key]:valid}),g=gameFixture(s,{storageGetter(){throw new DOMException('Acceso ficticio denegado','SecurityError');}});
 assert.equal(g.loadStatus(),'blocked');assert.equal(g.save(),false);assert.equal(s.values.get(key),valid);assert.equal(writes(s).length,0);
});
test('Excepción inesperada del normalizador: conserva bytes y no guarda estado parcial/default',()=>{
 const s=storage({[key]:valid}),g=gameFixture(s,{restorePhaseTwo(value){if(value!==undefined)throw new TypeError('Fallo ficticio del normalizador');return restorePhaseTwo();}});
 assert.equal(g.loadStatus(),'blocked');assert.equal(g.snapshot().phase2.ducks,0);assert.equal(g.save(),false);assert.equal(s.values.get(key),valid);assert.equal(writes(s).length,0);
});
test('Reabrir después de SecurityError reintenta lectura y carga los datos antes de volver a guardar',()=>{
 const s=storage({[key]:valid});s.readError='SecurityError';const first=gameFixture(s);s.readError=null;
 first.mutate(g=>{g.phase2.ducks=0;g.phase2.journal.draft.text='Paseo temporal ficticio';});assert.equal(first.save(),false);assert.equal(s.values.get(key),valid);
 const retry=gameFixture(s);assert.equal(retry.loadStatus(),'loaded');assert.equal(retry.snapshot().phase2.ducks,3);assert.equal(retry.snapshot().phase2.journal.draft.text,'Borrador ficticio anterior');assert.equal(retry.save(),true);
 // An older failed session stays blocked even after another session loaded successfully.
 const saved=s.values.get(key);assert.equal(first.save(),false);assert.equal(s.values.get(key),saved);
});
test('Reabrir después de recuperar normalizador vuelve a intentar carga sin eliminar claves',()=>{
 const s=storage({[key]:valid}),failed=gameFixture(s,{restorePhaseTwo(value){if(value)throw Error('Fallo ficticio');return restorePhaseTwo();}});
 assert.equal(failed.save(),false);const retry=gameFixture(s);assert.equal(retry.loadStatus(),'loaded');assert.equal(retry.snapshot().phase2.flowers.sol,3);assert.equal(s.values.get(key),valid);
});
test('QuotaExceededError tras una carga válida conserva el valor y permite reintentar escritura',()=>{
 const s=storage({[key]:valid}),g=gameFixture(s);g.mutate(data=>{data.phase2.ducks=4;});s.writeError='QuotaExceededError';assert.equal(g.save(),false);assert.equal(s.values.get(key),valid);assert.equal(g.loadStatus(),'loaded');
 s.writeError=null;assert.equal(g.save(),true);assert.equal(JSON.parse(s.values.get(key)).phase2.ducks,4);
});
test('Mensaje de carga fallida aparece en bienvenida, Luci y estado de guardado sin exponer JSON',()=>{
 const secret='{valor_ficticio_no_mostrar',s=storage({[key]:secret}),g=gameFixture(s);g.announceLoadFailure();g.save();
 const welcome=g.document.byId('game-welcome').querySelector('p').textContent;
 assert.match(welcome,/temporal.*no sustituirá.*nombre del jardín/);assert.equal(g.document.byId('game-message').textContent,welcome);assert.equal(g.document.byId('luci-announcement').textContent,welcome);assert.equal(g.document.byId('game-saved').textContent,welcome);assert.ok(!welcome.includes(secret));
 assert.match(g.document.byId('game-welcome').querySelector('small').textContent,/no se guardarán/);
});
test('Carga válida no muestra el aviso de fallo',()=>{
 const g=gameFixture(storage({[key]:valid}));g.announceLoadFailure();assert.equal(g.document.byId('game-welcome').querySelector('p').textContent,'');assert.equal(g.document.byId('game-message').textContent,'');
});
