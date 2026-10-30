// QA only. Explicit injection; never imported, built or precached by the game.
export function installVegetationPilot() {
 if (document.querySelector('#qa-vegetation')) throw Error('Piloto ya instalado');
 const scenery=document.querySelector('#map-scenery'),settings=document.querySelector('#pocket-settings');
 if (!scenery||!settings) throw Error('Abre el jardín antes de instalar el piloto');
 const trees=[...scenery.querySelectorAll('.tree-canopy')].map(canopy=>{
  const root=canopy.parentElement,values=root.getAttribute('transform').match(/translate\(([^ ]+) ([^)]+)\)/);
  return {canopy,root,x:Number(values[1]),y:Number(values[2])};
 });
 // Select existing instances near two review areas; no relocation or new shrubs.
 const selected=[],anchors=[{x:470,y:540},{x:850,y:340}];
 for(const anchor of anchors)for(const tree of [...trees].sort((a,b)=>Math.hypot(a.x-anchor.x,a.y-anchor.y)-Math.hypot(b.x-anchor.x,b.y-anchor.y))){
  if(selected.includes(tree))continue;selected.push(tree);if(selected.length%6===0)break;
 }
 const entries=selected.slice(0,12).map(({canopy,...rest})=>{
  const highlight=canopy.querySelector('path[stroke="#a9b786"]'),opacity=highlight.getAttribute('opacity');
  const shade=document.createElementNS('http://www.w3.org/2000/svg','path');
  for(const [k,v]of Object.entries({d:'M-43-32Q-25-8 1-19Q16-11 39-22Q26-34 2-31Q-20-38-43-32Z',fill:'#32594b',opacity:'.18','data-qa-vegetation':'','pointer-events':'none'}))shade.setAttribute(k,v);
  return {...rest,canopy,highlight,opacity,shade};
 });
 let enabled=false,removed=false;
 const panel=document.createElement('fieldset');panel.id='qa-vegetation';
 const legend=document.createElement('legend');legend.textContent='QA local · 12 copas';
 const button=document.createElement('button');button.type='button';button.style.minHeight='44px';panel.append(legend,button);settings.append(panel);
 function setEnabled(value){
  if(removed)throw Error('Piloto retirado');enabled=!!value;
  for(const e of entries){if(enabled){e.canopy.insertBefore(e.shade,e.highlight);e.highlight.setAttribute('opacity','.38');}else{e.shade.remove();e.highlight.setAttribute('opacity',e.opacity);}}
  button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'QA: volver a copas originales':'QA: probar 12 copas refinadas';
 }
 button.onclick=()=>setEnabled(!enabled);setEnabled(false);
 return {setEnabled,get enabled(){return enabled;},selected:entries.map(({x,y})=>({x,y})),uninstall(){if(removed)return;setEnabled(false);panel.remove();removed=true;}};
}
