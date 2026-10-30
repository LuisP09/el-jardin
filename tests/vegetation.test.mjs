import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {drawWorld} from '../world-art.js';
import {tree as originalTree,flower} from '../docs/prototypes/vegetation/original.mjs';
const source=await readFile(new URL('../game.js',import.meta.url),'utf8');
const original=source.slice(source.indexOf('function tree('),source.indexOf('function flower('));
const refinement=source.slice(source.indexOf('const refinedCrownPositions='),source.indexOf('function scenery('));
const art=vm.runInNewContext(`${original}\n${refinement}\n({tree,gardenTree,refinedCrownPositions})`);
const approved=JSON.parse(await readFile(new URL('../docs/prototypes/vegetation/evidence-b6/chromium-390x844-metrics.json',import.meta.url),'utf8')).metrics.selected;
test('Las copas integradas conservan exactamente las doce ubicaciones aprobadas',()=>{
 assert.deepEqual([...art.refinedCrownPositions].sort(),approved.map(p=>`${p.x},${p.y}`).sort());
 let total=0,refined=0;
 drawWorld({flower,tree:(x,y,s)=>{total++;const current=art.gardenTree(x,y,s);if(approved.some(p=>p.x===x&&p.y===y)){refined++;assert.equal((current.match(/class="canopy-volume"/g)||[]).length,1);assert.ok(current.includes('pointer-events="none"'));}else assert.equal(current,originalTree(x,y,s));return current;}});
 assert.equal(total,255);assert.equal(refined,12);
});
test('El generador original y las proporciones de cada árbol siguen disponibles',()=>{
 for(const p of [...approved,{x:65,y:65}])for(const scale of [.45,.85,1.57])assert.equal(art.tree(p.x,p.y,scale),originalTree(p.x,p.y,scale));
 for(const p of approved){const result=art.gardenTree(p.x,p.y,1.21).replace(/<path[^>]*class="canopy-volume"[^>]*\/>/,'').replace('opacity=".38"','opacity=".3"');assert.equal(result,originalTree(p.x,p.y,1.21));}
});
test('La escena integrada solo añade doce sombras, sin QA ni preferencias en el render',()=>{
 const before=drawWorld({tree:art.tree,flower}),after=drawWorld({tree:art.gardenTree,flower});
 assert.equal((after.match(/class="canopy-volume"/g)||[]).length,12);
 assert.equal(after.replace(/<path[^>]*class="canopy-volume"[^>]*\/>/g,'').replaceAll('opacity=".38"','opacity=".3"'),before);
 assert.ok(source.includes('drawWorld({tree:gardenTree,flower})'));
 assert.doesNotMatch(refinement,/localStorage|setInterval|requestAnimationFrame|__qa|qa-vegetation/);
});
