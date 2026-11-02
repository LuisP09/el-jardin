import{mountObservation}from'./observation.mjs';
const dialog=document.querySelector('#look-dialog'),root=document.querySelector('#look-root'),open=document.querySelector('#open-looking');let session=null;
open.addEventListener('click',()=>{session?.dispose();dialog.showModal();session=mountObservation(root,{onExit:()=>dialog.close()});dialog.setAttribute('aria-labelledby',session.titleId);});
dialog.addEventListener('close',()=>{session?.dispose();session=null;open.focus({preventScroll:true});});
dialog.addEventListener('cancel',event=>{event.preventDefault();dialog.close();});
