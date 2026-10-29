// QA injection only; never imported by production or precached.
export function installPilot({refined,original}){
 let enabled=false;const bed=document.querySelector('#gardening-bed');
 const control=document.createElement('button');control.id='qa-flower-variant';control.textContent='QA: flores originales';control.setAttribute('aria-pressed','false');control.style.cssText='position:fixed;bottom:4px;left:4px;z-index:100;min-height:44px;background:#f1ecd9;color:#293f38';document.body.append(control);
 function paint(){
  for(const slot of bed.querySelectorAll('.garden-slot[data-stage="3"]')){
   const old=slot.querySelector('.flower-stem');if(!old||old.hasAttribute('data-qa-refined')===enabled)continue;
   const type=slot.getAttribute('aria-label').toLowerCase().includes('margarita')?'daisy':'sunflower';
   const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${(enabled?refined:original)(type,3)}</svg>`,'image/svg+xml');
   const next=document.importNode(doc.documentElement.firstElementChild,true);if(enabled)next.setAttribute('data-qa-refined','');old.replaceWith(next);
  }
 }
 const observer=new MutationObserver(paint);observer.observe(bed,{childList:true,subtree:true});
 control.onclick=()=>{enabled=!enabled;control.setAttribute('aria-pressed',String(enabled));control.textContent=enabled?'QA: flores refinadas':'QA: flores originales';paint();};
 return ()=>{enabled=false;observer.disconnect();paint();control.remove();};
}
