import {mobileHeight} from './arrival-core.js';
export function initMobileLayout(){
 let frame=0,keyboard=false,journalCompact=false;
 const journalBaselines=new Map();
 function update(){
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const active=document.activeElement,editing=/INPUT|TEXTAREA|SELECT/.test(active?.tagName),height=mobileHeight(innerHeight,window.visualViewport?.height,editing),visible=editing&&height<innerHeight-100;
   document.documentElement.style.setProperty('--visible-height',`${height}px`);
   document.documentElement.classList.toggle('keyboard-open',visible);
   // Compare against the same orientation before editing; also works when Android
   // resizes the layout viewport instead of only VisualViewport.
   const orientation=screen.orientation?.type?.startsWith('landscape')?'landscape':screen.orientation?.type?.startsWith('portrait')?'portrait':(screen.width>screen.height?'landscape':'portrait');
   const visual=window.visualViewport,actual=Number.isFinite(visual?.height)&&visual.height>0?Math.min(innerHeight,visual.height):innerHeight;
   const journal=document.querySelector('#phase-two-dialog[data-place="journal"][open]');
   const field=journal&&(active?.id==='journal-title'||active?.id==='journal-words');
   if(!field)journalBaselines.set(orientation,Math.max(innerHeight,actual));
   const baseline=journalBaselines.get(orientation)||innerHeight;
   const compact=!!field&&orientation==='landscape'&&actual<=420&&baseline-actual>=60;
   document.documentElement.classList.toggle('journal-keyboard-compact',compact);
   if(compact){
    document.documentElement.style.setProperty('--journal-visible-height',`${actual}px`);
    document.documentElement.style.setProperty('--journal-visible-top',`${Math.max(0,visual?.offsetTop||0)}px`);
    document.documentElement.dataset.journalFocus=active.id==='journal-title'?'title':'words';
    if(!journalCompact)active.scrollIntoView({block:'nearest',behavior:'auto'});
   }else{delete document.documentElement.dataset.journalFocus;document.documentElement.style.removeProperty('--journal-visible-height');document.documentElement.style.removeProperty('--journal-visible-top');}
   journalCompact=compact;
   if(visible&&!keyboard)active.scrollIntoView({block:'nearest',behavior:'auto'});keyboard=visible;
  });
 }
 window.visualViewport?.addEventListener('resize',update);window.visualViewport?.addEventListener('scroll',update);window.addEventListener('resize',update);document.addEventListener('focusin',update);document.addEventListener('focusout',update);update();
}
