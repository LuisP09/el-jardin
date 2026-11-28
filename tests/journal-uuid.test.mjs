import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {restoreJournal,commitNote} from '../journal-core.js';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function withCrypto(value,fn){const descriptor=Object.getOwnPropertyDescriptor(globalThis,'crypto');try{Object.defineProperty(globalThis,'crypto',{configurable:true,value});fn();}finally{if(descriptor)Object.defineProperty(globalThis,'crypto',descriptor);else delete globalThis.crypto;}}
const fresh=()=>{const j=restoreJournal();j.draft.text='Texto ficticio';return j;};
test('identificador nativo se usa al crear, y editar conserva ID sin generar otro',()=>withCrypto({randomUUID:()=> 'native-id'},()=>{const j=fresh();assert.equal(commitNote(j).note.id,'native-id');j.draft.text='Editada';withCrypto(undefined,()=>assert.equal(commitNote(j).note.id,'native-id'));assert.equal(j.entries.length,1);}));
test('fallback criptográfico genera UUID v4 diferentes y restaura notas históricas',()=>withCrypto({getRandomValues:array=>webcrypto.getRandomValues(array)},()=>{const j=fresh(),ids=new Set();for(let i=0;i<40;i++){j.draft={id:null,title:'',text:`Ficticia ${i}`};const result=commitNote(j);assert.match(result.note.id,uuid);ids.add(result.note.id);}assert.equal(ids.size,40);const restored=restoreJournal(JSON.parse(JSON.stringify(j)));assert.deepEqual(restored,j);assert.equal(restoreJournal({entries:[{id:'anterior',text:'Nota antigua'}]}).entries[0].id,'anterior');}));
test('sin aleatoriedad o ante excepción conserva borrador y no crea entrada',()=>{for(const provider of [undefined,{getRandomValues(){throw Error('unavailable');}},{randomUUID(){throw Error('unavailable');}}])withCrypto(provider,()=>{const j=fresh(),before=structuredClone(j);assert.deepEqual(commitNote(j),{ok:false,reason:'id-unavailable'});assert.deepEqual(j,before);});});
