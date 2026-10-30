export function riverSceneSVG({refined=false}={}){
 const grass=Array.from({length:36},(_,i)=>{const x=25+i*23,y=i%2?354:105;return `<path d="M${x} ${y}l-3-9m3 9l5-7"/>`;}).join('');
 const stones=[[60,127],[133,121],[256,129],[550,116],[667,125],[722,278],[605,291],[304,292],[78,278]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${9+i%3*3}" ry="5" fill="${i%2?'#c3c2a2':'#a7af96'}"/>`).join('');
 const trees=[[48,51,1],[200,28,.65],[755,45,.8],[570,370,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="25" rx="38" ry="13" fill="#426c5022"/><path d="M-4 24V-10h8v34" fill="#9d8763"/><path d="M-38-4Q-45-35-16-40Q3-65 24-39Q51-30 36-4Q19 19 0 9Q-24 22-38-4" fill="#688f6d"/><path d="M-26-15q17-24 38-12" fill="none" stroke="#a4bb89" stroke-width="5" opacity=".6"/></g>`).join('');
 const art=`<svg id="river-map" viewBox="0 0 800 400" role="group" aria-label="Río explorable con puente y dos orillas"><defs><linearGradient id="river-water" x2="0" y2="1"><stop stop-color="#6da39a"/><stop offset="1" stop-color="#356f70"/></linearGradient><linearGradient id="river-ground" x2="0" y2="1"><stop stop-color="#b1c298"/><stop offset="1" stop-color="#92ae85"/></linearGradient><linearGradient id="river-wood"><stop stop-color="#c7ad7e"/><stop offset="1" stop-color="#a78b62"/></linearGradient><path id="river-channel" d="M0 145Q190 110 350 149T800 140V270Q590 240 390 268T0 260Z"/><clipPath id="river-water-clip"><use href="#river-channel"/></clipPath></defs>
 <rect width="800" height="400" fill="url(#river-ground)"/><path d="M273 0q38 90 126 127m3 154q-80 49-100 119" fill="none" stroke="#d0c39c" stroke-width="37"/><path d="M0 139Q190 104 350 143T800 134M0 266q190 26 390 8t410 2" fill="none" stroke="#cccfaa" stroke-width="14"/>
 <use href="#river-channel" fill="url(#river-water)"/><g class="river-reflections" fill="none" stroke="#bfd7bf" stroke-width="2.5" opacity=".36"><path d="M28 190q100-20 210 0m270 8q130-25 260-3M100 239q85 10 180-5m210 0q140 10 240-6"/></g>
 <g stroke="#6f946b" stroke-width="2" fill="none" opacity=".5">${grass}</g>${stones}${trees}<g fill="#e9e4be"><circle cx="266" cy="78" r="3"/><circle cx="282" cy="69" r="3"/><circle cx="679" cy="336" r="3"/><circle cx="695" cy="346" r="3"/></g>
 <ellipse cx="220" cy="75" rx="23" ry="8" fill="#446f4d33"/><path d="M196 62h48m-48 9h48m-40 3v13m32-13v13" fill="none" stroke="#ac9068" stroke-width="5" stroke-linecap="round"/>
 <path d="M350 158h110v110H350Z" fill="#254b4522"/><g id="river-floaters" clip-path="url(#river-water-clip)"><g id="river-boats" aria-hidden="true"></g><g id="river-ducks" aria-hidden="true"></g></g>
 <g id="river-bridge"><path d="M350 120H450V285H350Z" fill="url(#river-wood)" stroke="#9b825c" stroke-width="5"/><path d="M355 139h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90" stroke="#e0c9a0" stroke-width="3"/><path d="M347 113v179m106-179v179" stroke="#8a7759" stroke-width="7"/><g fill="#cbb58a" stroke="#907d5c" stroke-width="2"><circle cx="347" cy="117" r="6"/><circle cx="453" cy="117" r="6"/><circle cx="347" cy="286" r="6"/><circle cx="453" cy="286" r="6"/></g></g>
 <g id="river-treasures"></g><g id="river-avatar" aria-hidden="true"><ellipse cy="20" rx="14" ry="5" fill="#35533d" opacity=".25"/><path d="M-9-7L-16 14Q0 24 16 14L9-7" fill="#c0caa4"/><path d="M-5 17v8m10-8v8" stroke="#b38d6f" stroke-width="4"/><ellipse cy="-22" rx="13" ry="18" fill="#574638"/><circle cy="-18" r="10" fill="#e4c3a0"/><path d="M-11-20Q-7-38 12-27L12-17 0-27Z" fill="#574638"/><circle cx="9" cy="-30" r="4" fill="#e9d088"/></g></svg>`;
 return refined===true?refinedRiverSVG(art):art;
}
function refinedRiverSVG(art){
 const banks='<g data-river-detail="water" clip-path="url(#river-water-clip)" aria-hidden="true" pointer-events="none"><use href="#river-channel" fill="none" stroke="#254b45" stroke-width="12" opacity=".16"/><use href="#river-channel" fill="none" stroke="#bfd7bf" stroke-width="2" opacity=".3"/></g>';
 const stones='<path data-river-detail="stones" d="'+[[60,127],[133,121],[256,129],[550,116],[667,125],[722,278],[605,291],[304,292],[78,278]].map(([x,y])=>`M${x-5} ${y-1}q5-3 10 0`).join('')+'" fill="none" stroke="#e9e4be" stroke-width="1.4" stroke-linecap="round" opacity=".4" pointer-events="none"/>';
 return art.replace('<svg id="river-map"','<svg class="river-refined" id="river-map"')
  .replace('<stop offset="1" stop-color="#356f70"/>','<stop offset=".45" stop-color="#4c8580"/><stop offset="1" stop-color="#356f70"/>')
  .replace('stroke="#cccfaa"','data-river-bank="" stroke="#b1c298"')
  .replace('<g class="river-reflections"',banks+'<g class="river-reflections"')
  .replace('stroke-width="2.5" opacity=".36">','stroke-width="1.8" opacity=".32"><path d="M28 190q100-20 210 0m270 8q130-25 260-3" stroke="#bfd7bf" stroke-width="17" opacity=".1"/>')
  .replace('<g id="river-floaters"',stones+'<g id="river-floaters"')
  .replace('</g></g>\n <g id="river-treasures"','</g><path data-river-detail="planks" d="M355 143h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90m-90 21h90" stroke="#907d5c" stroke-width="1" opacity=".28" pointer-events="none"/></g>\n <g id="river-treasures"');
}
export function riverPilotAllowed(location=globalThis.location){
 if(!location||!['localhost','127.0.0.1','[::1]'].includes(location.hostname))return false;
 const query=new URLSearchParams(location.search);
 return query.get('preview')==='1'&&query.get('river-pilot')==='1';
}
// Targeted static-art swap. Live controller nodes never leave the connected SVG.
export function applyRiverSceneVariant(map,refined=false){
 const holder=map.ownerDocument.createElement('div');holder.innerHTML=riverSceneSVG({refined});const source=holder.firstElementChild;
 const reflections=map.querySelector('.river-reflections'),next=source.querySelector('.river-reflections');
 const time=reflections.getAnimations()[0]?.currentTime;
 for(const node of map.querySelectorAll('[data-river-detail]'))node.remove();
 map.querySelector('#river-water').replaceWith(source.querySelector('#river-water'));
 const bank='path[stroke="#cccfaa"],path[data-river-bank]';map.querySelector(bank).replaceWith(source.querySelector(bank));
 for(const attribute of ['stroke-width','opacity'])reflections.setAttribute(attribute,next.getAttribute(attribute));
 reflections.replaceChildren(...next.childNodes);
 const water=source.querySelector('[data-river-detail="water"]');if(water)reflections.before(water);
 const stones=source.querySelector('[data-river-detail="stones"]');if(stones)map.querySelector('#river-floaters').before(stones);
 const planks=source.querySelector('[data-river-detail="planks"]');if(planks)map.querySelector('#river-bridge').append(planks);
 map.classList.toggle('river-refined',refined===true);if(map.getAttribute('class')==='')map.removeAttribute('class');
 const animation=reflections.getAnimations()[0];if(animation&&time!=null)animation.currentTime=time;
}
export function floatingArt(kind,index=0){
 const y=kind==='duck'?(index%2?224:191):210;
 const wake='<path d="M-29 7q-10 4-18 0m24 7q-13 4-23 0" fill="none" stroke="#bfd8c1" stroke-width="1.5" opacity=".5"/>';
 const art=kind==='duck'?'<ellipse cy="5" rx="20" ry="8" fill="#315e5d" opacity=".18"/><path d="M-22-5q10 6 25 1v-13q0-11 10-11q13 1 12 13q0 9-10 10Q16 15-6 14Q-22 10-22-5" fill="#f5ebce" stroke="#dbd7b5" stroke-width="1.5"/><path d="M-14 1q12-11 19 0q-3 10-19 0" fill="#dfd6ae"/><path d="M24-15l12 4-13 4Z" fill="#d5a05e"/><circle cx="17" cy="-18" r="1.6" fill="#4e5746"/>':'<path d="M-24-4h48l-10 16H-14Z" fill="#f5e9cd" stroke="#bba77d" stroke-width="1.5"/><path d="M-15-5L4-25 7-5Z" fill="#fff5dc"/><path d="M4-25l16 20H7Z" fill="#ddcda7"/>';
 return `<g transform="translate(0 ${y})">${wake}${art}</g>`;
}
