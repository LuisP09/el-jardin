import {bloomSVG} from './gardening.js';
import {encounterArt} from './phase-two-art.js';
import {gardenIcon} from './garden-art.js';
import {createClearModel} from './clear-wings-core.js';
const NAMES={sunflower:'Girasol',daisy:'Margarita'};
const LANDINGS={sunflower:{x:150,y:196},daisy:{x:450,y:196}},HOME={x:300,y:80};
const translate=p=>`translate(${p.x}px, ${p.y}px)`;
export function mountClearWings(root,{onExit=()=>{},onState=()=>{},embedded=false,initialFocus=null,hostMotion={}}={}) {
 const doc=root.ownerDocument,win=doc.defaultView,media=win.matchMedia('(prefers-reduced-motion: reduce)');
 const model=createClearModel({reduced:media.matches}),events=new AbortController();
 let flight=null,disposed=false,point={...HOME};
 root.classList.add('cw');root.classList.toggle('cw-embedded',embedded);model.hostMotion(hostMotion);
 root.innerHTML=`<header class="cw-header"><div><span class="cw-eyebrow">EL JARDÍN DE ISIS</span><h1>Un claro de alas</h1></div><button type="button" data-exit aria-label="Salir del claro">×</button></header>
 <div class="cw-body"><p class="cw-intro">¿Girasol o margarita? Tú eliges.</p>
 <div class="cw-scene"><svg viewBox="0 0 600 320" aria-hidden="true" focusable="false"><rect width="600" height="320" rx="24" fill="#b1c298"/><path d="M0 254Q120 213 265 258T600 244V320H0Z" fill="#92ae85"/><circle cx="514" cy="48" r="22" fill="#e8c263" opacity=".35"/>
 <g opacity=".5"><svg x="36" y="238" width="30" height="30" viewBox="-36 -36 72 72">${gardenIcon('leaf').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><svg x="535" y="268" width="25" height="25" viewBox="-36 -36 72 72">${gardenIcon('leaf').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g>
 <g data-flower="sunflower"><ellipse cx="150" cy="282" rx="64" ry="17" fill="#102c28" opacity=".12"/><ellipse class="cw-ring" cx="150" cy="280" rx="69" ry="23"/><g transform="translate(150 275) scale(1.65)">${bloomSVG('sunflower',3)}</g></g>
 <g data-flower="daisy"><ellipse cx="450" cy="282" rx="64" ry="17" fill="#102c28" opacity=".12"/><ellipse class="cw-ring" cx="450" cy="280" rx="69" ry="23"/><g transform="translate(450 275) scale(1.65)">${bloomSVG('daisy',3)}</g></g>
 <g data-cw-fly><svg x="-39.2" y="-63" width="78.4" height="73.5" viewBox="0 0 160 150">${encounterArt('butterfly').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g></svg></div>
 <p class="cw-status" role="status" aria-live="polite" aria-atomic="true"><strong>Luci</strong> · <span data-status></span></p>
 <div class="cw-flowers" role="group" aria-label="Elegir una flor-posadero"><button type="button" data-select="sunflower" aria-pressed="false"><strong><span class="cw-check" aria-hidden="true">✓</span> Girasol</strong><span>Un posadero de miel</span></button><button type="button" data-select="daisy" aria-pressed="false"><strong><span class="cw-check" aria-hidden="true">✓</span> Margarita</strong><span>Un descanso entre pétalos</span></button></div>
 <div class="cw-actions"><button type="button" data-invite>Invitar a la mariposa</button><button type="button" data-observe>Solo observar</button></div>

 <div class="cw-tools"><button type="button" data-pause aria-pressed="false">Pausar</button><button type="button" data-reset>Volver a empezar</button></div><p class="cw-note" data-motion></p></div>`;
 if(embedded)root.querySelector('.cw-header').remove();
 const $=s=>root.querySelector(s),fly=$('[data-cw-fly]');fly.style.transform=translate(point);
 const messages={idle:'La mariposa descansa en el claro.',selected:'Flor elegida. Puedes invitarla cuando quieras.',approaching:'La mariposa se acerca a tu flor.',perched:'La mariposa se ha posado.',observing:'Puedes quedarte mirando, sin hacer nada más.',paused:'El claro está en pausa.',closed:'Has salido del claro.'};
 function render(){const s=model.snapshot();root.dataset.phase=s.viewPhase;root.dataset.basePhase=s.phase;root.dataset.selected=s.selected||'';root.dataset.reduced=String(s.reduced);
  const message=messages[s.viewPhase]+(s.selected&&!s.paused?` ${NAMES[s.selected]}.`:'');if($('[data-status]').textContent!==message)$('[data-status]').textContent=message;
  $('[data-motion]').textContent=s.reduced?'Movimiento reducido · sin vuelo.':'Sin guardado ni sonido.';
  for(const b of root.querySelectorAll('[data-select]')){const chosen=b.dataset.select===s.selected;b.setAttribute('aria-pressed',String(chosen));}
  for(const g of root.querySelectorAll('[data-flower]'))g.classList.toggle('chosen',g.dataset.flower===s.selected);
  const inviteDisabled=!s.selected||s.paused||s.phase==='approaching';
  if(inviteDisabled&&doc.activeElement===$('[data-invite]')&&s.selected)$(`[data-select="${s.selected}"]`).focus({preventScroll:true});
  $('[data-invite]').disabled=inviteDisabled;$('[data-invite]').textContent=['perched','observing'].includes(s.phase)&&s.selected?'Invitar otra vez':'Invitar a la mariposa';
  $('[data-observe]').disabled=s.paused||s.phase==='approaching';$('[data-pause]').textContent=s.hostPaused?'Pausa del jardín':s.manualPaused?'Reanudar':'Pausar';$('[data-pause]').disabled=s.hostPaused;$('[data-pause]').setAttribute('aria-pressed',String(s.manualPaused));onState(s);
 }
 function currentPoint(){const matrix=new win.DOMMatrix(win.getComputedStyle(fly).transform);return{x:matrix.e,y:matrix.f};}
 function cancelFlight(){if(!flight)return;point=currentPoint();fly.style.transform=translate(point);const old=flight;flight=null;old.cancel();}
 function land(token){if(!model.arrive(token))return;point={...LANDINGS[model.snapshot().selected]};fly.style.transform=translate(point);render();}
 function startFlight(){cancelFlight();const s=model.snapshot();if(s.phase!=='approaching')return;if(s.reduced||!fly.animate){if(!s.paused)land(s.token);render();return;}
  const target=LANDINGS[s.selected],control={x:(point.x+target.x)/2,y:Math.max(20,Math.min(point.y,target.y)-60)};
  const frames=Array.from({length:9},(_,i)=>{const t=i/8,u=1-t;return{offset:t,transform:translate({x:u*u*point.x+2*u*t*control.x+t*t*target.x,y:u*u*point.y+2*u*t*control.y+t*t*target.y})};});
  const a=fly.animate(frames,{duration:1800,easing:'ease-in-out',fill:'forwards'});flight=a;if(s.paused)a.pause();
  a.finished.then(()=>{if(disposed||flight!==a)return;flight=null;fly.style.transform=translate(target);point={...target};a.cancel();land(s.token);},()=>{});
 }
 function syncPause(){const s=model.snapshot();if(s.phase==='approaching'){if(s.reduced){cancelFlight();if(!s.paused)land(s.token);}else if(flight){s.paused?flight.pause():flight.play();}else startFlight();}render();}
 function select(id){if(!model.select(id))return;render();if(model.snapshot().phase==='approaching')startFlight();}
 function reset(){cancelFlight();model.reset();point={...HOME};fly.style.transform=translate(point);render();}
 function dispose(){if(disposed)return;disposed=true;cancelFlight();events.abort();media.removeEventListener('change',reducedChange);model.close();root.dataset.phase='closed';for(const key of ['basePhase','selected','reduced'])delete root.dataset[key];root.classList.remove('cw','cw-embedded');root.replaceChildren();onState(model.snapshot());}
 function close(){if(disposed)return;dispose();onExit();}
 const reducedChange=e=>{model.reduce(e.matches);syncPause();};media.addEventListener('change',reducedChange);
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!root.contains(b))return;if(b.matches('[data-select]'))select(b.dataset.select);else if(b.matches('[data-invite]')){if(model.invite()){render();startFlight();}}else if(b.matches('[data-observe]')){model.observe();render();}else if(b.matches('[data-pause]')){model.pause(!model.snapshot().manualPaused);syncPause();}else if(b.matches('[data-reset]'))reset();else if(b.matches('[data-exit]'))close();},{signal:events.signal});
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}},{signal:events.signal});
 doc.addEventListener('visibilitychange',()=>{model.hide(doc.hidden);syncPause();},{signal:events.signal});
 win.addEventListener('pagehide',()=>{model.hide(true);syncPause();},{signal:events.signal});
 win.addEventListener('pageshow',()=>{model.hide(doc.hidden);syncPause();},{signal:events.signal});
 model.hide(doc.hidden);render();(initialFocus||$('[data-exit]'))?.focus({preventScroll:true});
 return{dispose,close,getState:model.snapshot,setHostMotion:value=>{if(disposed)return;model.hostMotion(value);syncPause();}};
}

// Same explicit loopback/preview gate pattern as the river pilot; no stored preference.
export function clearWingsPilotAllowed(location=globalThis.location){
 if(!location||!['localhost','127.0.0.1','[::1]'].includes(location.hostname))return false;
 const p=new URLSearchParams(location.search);return p.get('preview')==='1'&&p.get('clear-wings-pilot')==='1';
}
