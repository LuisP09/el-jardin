import {bloomSVG} from '../../../gardening.js';
// Prototype-only adaptation. No production import calls a controller or writes storage.
export function proposed(type,stage=3){
 if(stage!==3)return bloomSVG(type,stage);
 const daisy=type==='daisy',count=daisy?12:16;
 const petals=Array.from({length:count},(_,i)=>{
  const angle=i*360/count,fill=daisy?(i%2?'#fff8e6':'#e9e8d6'):(i%2?'#ecc35b':'#dba746');
  return `<g transform="rotate(${angle} 0 -51)"><path d="M0-53C-${daisy?5:6}-57 -${daisy?5:6}-74 0-${daisy?81:83}C${daisy?5:6}-76 ${daisy?5:6}-58 0-53Z" fill="${fill}"/><path d="M0-57Q-2-68 0-${daisy?77:79}" fill="none" stroke="${daisy?'#d6d7bd':'#b9893c'}" stroke-width=".7" opacity=".5"/></g>`;
 }).join('');
 return `<g class="flower-stem"><ellipse cy="9" rx="19" ry="5" fill="#3d352d" opacity=".15"/><path d="M0 8Q-5-25 0-52" fill="none" stroke="#6c965c" stroke-width="3"/><path d="M-1-15Q-31-36-25-20Q-20-8-1-15M-1-31Q25-53 24-34Q17-25-1-31" fill="#87a86a"/><path d="M-1-15L-22-23M-1-31L20-38" stroke="#b1c28b" fill="none"/>${petals}<ellipse cy="-50" rx="${daisy?7:12}" ry="${daisy?7:12}" fill="${daisy?'#d8b14b':'#71513b'}"/><ellipse cy="-54" cx="-2" rx="${daisy?4:8}" ry="${daisy?3:6}" fill="${daisy?'#eacb6c':'#906b43'}"/><path d="M-1 3Q-4-20-1-44" fill="none" stroke="#b1c28b" stroke-width=".8" opacity=".65"/>${Array.from({length:daisy?4:8},(_,i)=>`<circle cx="${Math.cos(i*2.4)*(daisy?3:7)}" cy="${-51+Math.sin(i*2.4)*(daisy?3:7)}" r="${daisy?.65:1}" fill="${daisy?'#b78c4f':'#c49654'}"/>`).join('')}</g>`;
}
const wrap=art=>`<svg viewBox="-48 -100 96 135" aria-hidden="true">${art}</svg>`;
const sample=(type,proposal)=>`<article class="card"><div class="caption">${proposal?'Propuesta':'Original'}</div><div class="canvas">${wrap((proposal?proposed:bloomSVG)(type,3))}</div><div class="stages">${[1,2,3].map(stage=>`<div>${wrap((proposal?proposed:bloomSVG)(type,stage))}${['Semilla','Brote','En flor'][stage-1]}</div>`).join('')}</div></article>`;
document.querySelector('#samples').innerHTML=['sunflower','daisy'].map(type=>`<section><h2>${type==='daisy'?'Margarita':'Girasol'}</h2><div class="pair">${sample(type,false)}${sample(type,true)}</div></section>`).join('');
for(const button of document.querySelectorAll('[data-size]'))button.onclick=()=>{document.body.classList.toggle('small',button.dataset.size==='small');for(const b of document.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',String(b===button));};
