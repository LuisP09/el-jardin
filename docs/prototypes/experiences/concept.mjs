// Guion de estados fijos. Importa únicamente generadores puros ya existentes.
import {gardenIcon} from '../../../garden-art.js';
import {encounterArt} from '../../../phase-two-art.js';
const states=[
 {title:'Podemos quedarnos aquí',text:'Una mariposa descansa entre girasoles y margaritas. No hay nada que completar.',luci:'Si te apetece, podemos dejarle una flor cerca.',actions:['Mirar un momento','Ofrecer un posadero','Volver al jardín'],landed:false,note:'Entrada propuesta desde un encuentro existente, sin interrumpir el paseo automáticamente.'},
 {title:'Una flor para descansar',text:'Elige un posadero amplio. Las flores de esta escena no se toman de tus parterres.',luci:'Un girasol o una margarita. Los dos están bien.',actions:['Girasol','Margarita','Solo observar','Volver al jardín'],landed:false,note:'Decisión propuesta sin arrastrar, apuntar al insecto ni acertar en un tiempo concreto.'},
 {title:'Un descanso en la margarita',text:'La mariposa se ha posado. Puedes cambiar de flor, dejarle espacio o seguir tu paseo.',luci:'Me quedo cerca. No hace falta hacer nada más.',actions:['Otra flor','Dejarle espacio','Volver al jardín'],landed:true,note:'Resultado fijo de esta viñeta; no hay puntuación, premio, guardado ni obligación de repetir.'},
 {title:'Todo puede esperar',text:'La escena queda quieta. Sus controles y la salida conservan su lugar.',luci:'Cuando quieras, seguimos.',actions:['Reanudar','Volver al jardín'],landed:true,note:'Pausa conceptual. Con movimiento reducido se propone esta misma postura legible, sin vuelos ni destellos.'},
 {title:'Seguimos paseando',text:'Volvemos al lugar donde estaba Isis. Las flores del jardín siguen como estaban.',luci:'Las mariposas no necesitan cuidados cuando te vas.',actions:['Volver al jardín'],landed:false,note:'Salida conceptual sin penalización. La muestra no abre ni modifica el juego real.'}
];
const scene=document.getElementById('scene');
scene.innerHTML=['sun','daisy','sun'].map(id=>`<span class="flower">${gardenIcon(id)}</span>`).join('')+`<span class="butterfly">${encounterArt('butterfly')}</span>`;
function show(index){const s=states[index];document.getElementById('title').textContent=s.title;document.getElementById('description').textContent=s.text;document.getElementById('luci').textContent=s.luci;document.getElementById('state-note').textContent=s.note;scene.dataset.landed=String(s.landed);scene.setAttribute('aria-label',s.landed?'Mariposa quieta sobre una margarita, entre dos girasoles':'Mariposa entre girasoles y una margarita');const actions=document.getElementById('actions');actions.replaceChildren(...s.actions.map(text=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=true;return b;}));for(const b of document.querySelectorAll('[data-state]'))b.setAttribute('aria-pressed',String(Number(b.dataset.state)===index));}
for(const b of document.querySelectorAll('[data-state]'))b.addEventListener('click',()=>show(Number(b.dataset.state)));
show(0);
