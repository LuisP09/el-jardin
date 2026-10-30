import {stationIcons} from './illustration.js';
import {WORLD} from './game-core.js';
import {REGIONS,overviewSVG,regionAt} from './world-layout.js';
export function createWorldMap({getPosition,stations,walkTo,onZoom}){
 const $=id=>document.getElementById(id),map=$('garden-overview-svg');
 const mini=$('garden-mini-svg');mini.innerHTML=overviewSVG()+'<circle id="mini-player" r="50" fill="#fff2be" stroke="#3d6552" stroke-width="18"/>';
 map.innerHTML=overviewSVG()+REGIONS.map(r=>`<text x="${r.x}" y="${r.y-160}" text-anchor="middle" class="overview-region">${({garden:'Girasoles',stars:'Colina',glass:'Invernadero',woods:'Bosque',meadow:'Pradera',river:'Ribera'})[r.id]}</text>`).join('')+stations.map(s=>`<g class="overview-station" data-map-station="${s.id}" role="button" tabindex="0" aria-label="Caminar a ${s.name}" transform="translate(${s.x} ${s.y})"><circle r="48"/><g transform="scale(3.2)" class="overview-poi-icon">${stationIcons[s.id]||stationIcons.flowers}</g></g>`).join('')+'<circle id="overview-player" r="30" fill="#fff5cb" stroke="#466e58" stroke-width="12"/>';
 for(const node of map.querySelectorAll('[data-map-station]')){const s=stations.find(s=>s.id===node.dataset.mapStation);node.onclick=()=>choose(s);node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(s);}};}
 $('world-map-destinations').replaceChildren();for(const s of stations){const b=document.createElement('button');b.type='button';b.textContent=s.name;b.onclick=()=>choose(s);$('world-map-destinations').append(b);}
 function choose(s){$('world-map-dialog').close();walkTo(s);}
 $('world-map-open').onclick=()=>{update(true);$('world-map-dialog').showModal();};$('close-world-map').onclick=()=>$('world-map-dialog').close();
 $('world-map-dialog').addEventListener('close',()=>$('world-map-open').focus({preventScroll:true}));
 let wide=false;$('world-zoom').onclick=()=>{wide=!wide;$('world-zoom').setAttribute('aria-pressed',String(wide));$('world-zoom').setAttribute('aria-label',wide?'Acercar la cámara':'Alejar la cámara');$('world-zoom').textContent=wide?'＋':'−';onZoom(wide?.73:1);};
 let last={x:-1000,y:-1000};
 function update(force=false){const p=getPosition();if(!force&&Math.hypot(last.x-p.x,last.y-p.y)<10)return;last={...p};$('mini-player').setAttribute('cx',p.x);$('mini-player').setAttribute('cy',p.y);$('overview-player').setAttribute('cx',p.x);$('overview-player').setAttribute('cy',p.y);$('world-map-location').textContent=regionAt(p).name;}
 // Screen-space label typography, independent from camera coordinates and saved data.
 const world=$('game-map'),stationLayer=$('map-stations'),fullNames=new WeakMap();let labelFrame=0,lastProjection='',labelRecords=[],projection=null,hudBoxes=[];
 function queueLabels(){if(!labelFrame)labelFrame=requestAnimationFrame(()=>{labelFrame=0;layoutLabels();});}
 function layoutLabels(){
  const matrix=world.getScreenCTM(),scale=matrix&&Math.hypot(matrix.a,matrix.b);if(!scale)return;
  world.style.setProperty('--station-label-font',`${Math.max(9,12/scale)}px`);
  world.style.setProperty('--station-label-stroke',`${Math.min(3,1.25/scale)}px`);
  const labels=[...stationLayer.querySelectorAll('.station-label')],maxWidth=Math.min(150,Math.max(100,world.clientWidth*.42))/scale;
  for(const label of labels){
   if(!fullNames.has(label))fullNames.set(label,label.textContent);
   const name=fullNames.get(label);label.firstChild.nodeValue=name;label.style.visibility='visible';label.setAttribute('x','0');label.setAttribute('y',Math.max(57,37+15/scale));
   if(label.getComputedTextLength()>maxWidth){let low=0,high=name.length;while(low<high){const mid=Math.ceil((low+high)/2);label.firstChild.nodeValue=name.slice(0,mid)+'…';if(label.getComputedTextLength()<=maxWidth)low=mid;else high=mid-1;}label.firstChild.nodeValue=name.slice(0,low)+'…';}
  }
  const position=getPosition();
  const priority=label=>label.parentElement===document.activeElement?-2:label.parentElement.classList.contains('nearest')?-1:Math.hypot((stations.find(s=>`station-${s.id}`===label.parentElement.id)?.x??0)-position.x,(stations.find(s=>`station-${s.id}`===label.parentElement.id)?.y??0)-position.y);
  const mapBox=world.getBoundingClientRect(),view=world.viewBox.baseVal;projection={scale,left:mapBox.left,top:mapBox.top,right:mapBox.right,bottom:mapBox.bottom};
  hudBoxes=[...document.querySelectorAll('.world-tools,.location-label')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
  labelRecords=labels.sort((a,b)=>priority(a)-priority(b)).map(label=>{const r=label.getBoundingClientRect();return {label,priority:priority(label),baseline:Number(label.getAttribute('y')),x:(r.left-mapBox.left)/scale+view.x,y:(r.top-mapBox.top)/scale+view.y,width:r.width,height:r.height};});placeLabels();
 }
 function placeLabels(){
  if(!projection)return;const view=world.viewBox.baseVal,placed=[],{scale,left,top}=projection;
  const overlaps=(a,b)=>a.left<b.right+4&&a.right>b.left-4&&a.top<b.bottom+4&&a.bottom>b.top-4;
  for(const record of labelRecords){
   const x=left+(record.x-view.x)*scale,y=top+(record.y-view.y)*scale,base={left:x,top:y,right:x+record.width,bottom:y+record.height};let box=base,dx=0,dy=0;
   if(record.priority<0&&hudBoxes.some(r=>overlaps(base,r))){
    const shifts=hudBoxes.flatMap(r=>[{x:r.left-5-base.right,y:0},{x:r.right+5-base.left,y:0},{x:0,y:r.top-5-base.bottom},{x:0,y:r.bottom+5-base.top}]);
    const choices=shifts.map(d=>({...d,box:{left:base.left+d.x,right:base.right+d.x,top:base.top+d.y,bottom:base.bottom+d.y}})).filter(d=>d.box.left>=left+2&&d.box.right<=projection.right-2&&d.box.top>=top+2&&d.box.bottom<=projection.bottom-2&&!hudBoxes.some(r=>overlaps(d.box,r))).sort((a,b)=>a.x*a.x+a.y*a.y-b.x*b.x-b.y*b.y);
    if(choices.length){dx=choices[0].x;dy=choices[0].y;box=choices[0].box;}
   }
   const labelX=String(dx/scale),labelY=String(record.baseline+dy/scale);if(record.label.getAttribute('x')!==labelX)record.label.setAttribute('x',labelX);if(record.label.getAttribute('y')!==labelY)record.label.setAttribute('y',labelY);
   const visible=!hudBoxes.some(r=>overlaps(box,r))&&!placed.some(r=>overlaps(box,r));if(record.label.style.visibility!==(visible?'visible':'hidden'))record.label.style.visibility=visible?'visible':'hidden';if(visible)placed.push(box);
  }

 }
 new ResizeObserver(queueLabels).observe(world);
 new MutationObserver(()=>{const view=world.getAttribute('viewBox')?.split(' ').slice(2).join(' ');if(view!==lastProjection){lastProjection=view;queueLabels();}else placeLabels();}).observe(world,{attributes:true,attributeFilter:['viewBox']});
 new MutationObserver(queueLabels).observe(stationLayer,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 new MutationObserver(queueLabels).observe($('game-welcome'),{attributes:true,attributeFilter:['hidden']});
 for(const node of document.querySelectorAll('.world-tools,.location-label'))new MutationObserver(queueLabels).observe(node,{childList:true,subtree:true,characterData:true});
 stationLayer.addEventListener('focusin',queueLabels);stationLayer.addEventListener('focusout',queueLabels);
 update(true);queueLabels();return {update};
}
