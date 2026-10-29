import {tree,flower,plant,stone,defs} from './original.mjs';
import {drawWorld} from '../../../world-art.js';
export const refinedTree=(x,y,s=1)=>tree(x,y,s).replace('fill="url(#leaf-deep)"/>','fill="url(#leaf-deep)"/><path d="M-43-32Q-25-8 1-19Q16-11 39-22Q26-34 2-31Q-20-38-43-32Z" fill="#32594b" opacity=".22"/>').replace('stroke="#a9b786" stroke-width="4" opacity=".3"','stroke="#a9b786" stroke-width="4" opacity=".4"');
const shrub=refinedTree(0,0,.45).replace(/<path d="M-7 15[^>]*\/>/,'').replace(/<path d="M0-10[^>]*\/>/,'').replace('<g class="tree-canopy"','<g transform="translate(0 40)" class="tree-canopy"');
const refinedPlant=plant+'<path d="M0-4V-22M-13-15l12 4m2-6l10-7" fill="none" stroke="#b1c28b" stroke-width="1" opacity=".5"/>';
const grass='M-20 8l-3-7m3 7l4-5M0 8l-3-7m3 7l4-5M20 8l-3-7m3 7l4-5';
const newGrass='M-20 8q-2-4-3-7m3 7q1-3 4-5M0 8q-1-4-3-7m3 7q2-2 4-5M20 8q-2-4-3-7m3 7q1-3 4-5';
const scope=(text,id)=>text.replace(/id="([^"]+)"/g,(_,name)=>`id="${id}-${name}"`).replace(/url\(#([^)]*)\)/g,(_,name)=>`url(#${id}-${name})`);
const wrap=(art,view,id)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" aria-hidden="true">${scope(`<defs>${defs}</defs>${art}`,id)}</svg>`;
const assets=[['Árbol','-70 -130 140 180',tree(0,0),refinedTree(0,0)],['Estudio de arbusto · derivado del árbol','-45 -65 90 95',tree(0,0,.45),shrub],['Planta decorativa','-35 -40 70 80',plant,refinedPlant],['Hierba y piedra','-60 -30 130 80',`<g transform="translate(-20 0)"><path d="${grass}" fill="none" stroke="#bdd09a" stroke-width="1.7"/></g><g transform="translate(20 8)">${stone}</g>`,`<g transform="translate(-20 0)"><path d="${newGrass}" fill="none" stroke="#bdd09a" stroke-width="1.7"/></g><g transform="translate(20 8)">${stone}</g>`]];
const host=document.querySelector('#study');let n=0;
for(const [label,view,old,next]of assets){const section=document.createElement('section');section.innerHTML=`<h2>${label}</h2><div class="pair">${[old,next].map((art,i)=>`<article><h3>${i?'Propuesta':'Original'}</h3><div class="sample">${wrap(art,view,'sample-'+n++)}</div></article>`).join('')}</div>`;host.append(section);}
const worldOld=drawWorld({tree,flower});const worldNew=drawWorld({tree:refinedTree,flower}).replace(/l-3-7m3 7l4-5/g,'q-2-4-3-7m3 7q1-3 4-5');
const scene=document.createElement('section');scene.innerHTML=`<h2>Un rincón del mundo real</h2><p>Mismo recorte, caminos y posiciones; vista estática. Escala ajustada o 1 unidad SVG por píxel.</p><div class="scenes">${[worldOld,worldNew].map((art,i)=>`<article><h3>${i?'Propuesta':'Original'}</h3><div class="scene">${wrap(art,'100 100 800 560','scene-'+i)}</div></article>`).join('')}</div>`;host.append(scene);
window.vegetationStudy={worldOld,worldNew,wrap};
for(const button of document.querySelectorAll('[data-scale]'))button.onclick=()=>{document.body.classList.toggle('native',button.dataset.scale==='native');for(const b of document.querySelectorAll('[data-scale]'))b.setAttribute('aria-pressed',String(b===button));};
