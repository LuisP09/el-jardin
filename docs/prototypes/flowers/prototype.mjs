import {bloomSVG} from '../../../gardening.js';
import {proposed} from './first-proposal.mjs';
import {refined} from './refined.mjs';
const wrap=art=>`<svg viewBox="-48 -100 96 135" aria-hidden="true">${art}</svg>`;
const sample=(type,proposal)=>`<article class="card"><div class="caption">${['Original','P3-B.1','P3-B.2'][proposal]}</div><div class="canvas">${wrap(([bloomSVG,proposed,refined][proposal])(type,3))}</div><div class="stages">${[1,2,3].map(stage=>`<div>${wrap(([bloomSVG,proposed,refined][proposal])(type,stage))}${['Semilla','Brote','En flor'][stage-1]}</div>`).join('')}</div></article>`;
document.querySelector('#samples').innerHTML=['sunflower','daisy'].map(type=>`<section><h2>${type==='daisy'?'Margarita':'Girasol'}</h2><div class="pair">${sample(type,0)}${sample(type,1)}${sample(type,2)}</div></section>`).join('');
for(const button of document.querySelectorAll('[data-size]'))button.onclick=()=>{document.body.classList.toggle('small',button.dataset.size==='small');for(const b of document.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',String(b===button));};

document.querySelector('#stage').onchange=event=>{
 const stage=Number(event.target.value);
 document.querySelectorAll('.canvas').forEach((canvas,i)=>{canvas.innerHTML=wrap([bloomSVG,proposed,refined][i%3](i<3?'sunflower':'daisy',stage));});
};
