import {mountImpressions} from '/leaf-prints.js';
import {mountClearWings} from '/clear-wings.js';
import {mountObservation} from '/miradas.js';
const activity=document.querySelector('#activity'),variant=document.querySelector('#variant'),root=document.querySelector('#stage'),notice=document.querySelector('#notice'),open=document.querySelector('#open');let current;
function close(){current?.dispose();current=null;root.replaceChildren();root.className='';notice.textContent='Actividad cerrada. Puedes elegir otra versión.';open.focus();}
function start(){current?.dispose();root.replaceChildren();root.className=variant.value;const choices={leaf:mountImpressions,lady:mountClearWings,look:mountObservation};current=choices[activity.value](root,{onExit:close});if(variant.value==='proposal'&&activity.value==='lady'){const tools=root.querySelector('.cw-edit-tools'),details=document.createElement('details'),summary=document.createElement('summary');details.className='study-edit';summary.textContent='Editar plantas';tools.before(details);details.append(summary,tools);}notice.textContent=`${activity.selectedOptions[0].textContent}: ${variant.selectedOptions[0].textContent}.`;}
open.addEventListener('click',start);
