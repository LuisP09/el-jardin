// Derived study only. Actual source, channels and functional geometry stay untouched.
import {riverSceneSVG,floatingArt} from '../../../river-scene.js';
import {riverArt} from '../../../phase-two-art.js';
const NS='http://www.w3.org/2000/svg';
function shape(name,attrs){const node=document.createElementNS(NS,name);for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));return node;}
export function scene({variant='original',theme='day',prefix='sample'}={}){
 const svg=new DOMParser().parseFromString(riverSceneSVG().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '),'image/svg+xml').documentElement;
 const byId=id=>svg.querySelector(`#${id}`),night=theme==='night',proposed=variant!=='original';
 if(proposed){
  const water=byId('river-water'),stops=water.querySelectorAll('stop');stops[0].setAttribute('stop-color',night?'#4c8580':'#6da39a');stops[1].setAttribute('stop-color',night?'#254b45':'#356f70');water.insertBefore(shape('stop',{offset:'.45','stop-color':night?'#356f70':'#4c8580'}),stops[1]);
  if(night){const ground=byId('river-ground').querySelectorAll('stop');ground[0].setAttribute('stop-color','#75996c');ground[1].setAttribute('stop-color','#45694f');for(const n of svg.querySelectorAll('[fill="#688f6d"]'))n.setAttribute('fill','#456e50');for(const n of svg.querySelectorAll('[stroke="#a4bb89"]'))n.setAttribute('stroke','#819769');}
  const reflections=svg.querySelector('.river-reflections');reflections.setAttribute('stroke-width','1.8');reflections.setAttribute('opacity',night?'.29':'.32');
  if(variant==='banks'){
   // Preserve original d/width of both banks. Only change their material color.
   const bank=svg.querySelector('[stroke="#cccfaa"]');bank.setAttribute('stroke',night?'#819769':'#b1c298');
   const details=shape('g',{'clip-path':'url(#river-water-clip)','aria-hidden':'true','pointer-events':'none'});
   details.append(shape('use',{href:'#river-channel',fill:'none',stroke:'#254b45','stroke-width':'12',opacity:'.16'}),shape('use',{href:'#river-channel',fill:'none',stroke:'#bfd7bf','stroke-width':'2',opacity:'.3'}));reflections.before(details);
   reflections.prepend(shape('path',{d:'M28 190q100-20 210 0m270 8q130-25 260-3',stroke:'#bfd7bf','stroke-width':'17',opacity:'.1'}));
   byId('river-bridge').append(shape('path',{d:'M355 143h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90',stroke:'#907d5c','stroke-width':'1',opacity:'.28','pointer-events':'none'}));
   const highlights=shape('path',{d:[[60,127],[133,121],[256,129],[550,116],[667,125],[722,278],[605,291],[304,292],[78,278]].map(([x,y])=>`M${x-5} ${y-1}q5-3 10 0`).join(''),fill:'none',stroke:'#e9e4be','stroke-width':'1.4','stroke-linecap':'round',opacity:'.4','pointer-events':'none'});byId('river-floaters').before(highlights);
  }
 }
 // Fictional fixture, same existing pieces/positions on both sides, no controller/save.
 for(const [kind,index,delay]of [['boat',0,-3],['duck',0,-6],['duck',1,-14]]){const g=shape('g',{class:`river-drifter ${kind==='duck'?'river-duck':'river-paper'}`,style:`animation-delay:${delay}s`});g.innerHTML=floatingArt(kind,index);byId(kind==='duck'?'river-ducks':'river-boats').append(g);}
 for(const [id,x,y]of [['shell',170,322],['reed',635,100],['reflection',710,320]]){const g=shape('g',{transform:`translate(${x} ${y})`,'aria-hidden':'true'});g.innerHTML=`<circle r="24" fill="#f0e1b1" opacity=".45"/><svg x="-23" y="-28" width="46" height="46" viewBox="0 0 160 150">${riverArt(id).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;byId('river-treasures').append(g);}
 byId('river-avatar').setAttribute('transform','translate(110 300) scale(1.5)');
 // Prefix only demo IDs; preserve source ID as metadata for contract assertions.
 for(const n of svg.querySelectorAll('[id]')){const id=n.id;n.dataset.riverId=id;n.id=`${prefix}-${id}`;}
 svg.dataset.riverId='river-map';svg.id=`${prefix}-river-map`;
 for(const n of [svg,...svg.querySelectorAll('*')])for(const a of [...n.attributes]){let value=a.value.replace(/url\(#([^)]*)\)/g,(_,id)=>`url(#${prefix}-${id})`);if(a.name==='href'&&value.startsWith('#'))value=`#${prefix}-${value.slice(1)}`;if(value!==a.value)n.setAttribute(a.name,value);}
 return document.importNode(svg,true);
}
