import {test} from 'node:test';import assert from 'node:assert/strict';
import {bloomSVG} from '../gardening.js';import {refined} from '../docs/prototypes/flowers/refined.mjs';
test('Piloto conserva semilla/brote exactos y clases/escala de flor madura sin filtros o IDs nuevos',()=>{
 for(const type of ['sunflower','daisy']){
  for(const stage of [1,2])assert.equal(refined(type,stage),bloomSVG(type,stage));
  const art=refined(type,3);assert.match(art,/class="flower-stem"/);assert.doesNotMatch(art,/<filter|<linearGradient| id=/);
  assert.equal((art.match(/transform="rotate/g)||[]).length,type==='daisy'?12:16);
 }
});

test('Ruta pública de producción coincide con B.2 para ambas flores y las tres etapas',()=>{for(const type of ['sunflower','daisy'])for(const stage of [1,2,3])assert.equal(bloomSVG(type,stage),refined(type,stage));});
