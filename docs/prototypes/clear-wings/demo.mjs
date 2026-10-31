import {mountClearWings} from './clear-wings.mjs';
const root=document.getElementById('clear-root'),entry=document.getElementById('entry'),open=document.getElementById('enter-clear');let activity;
function enter(){activity?.dispose();entry.hidden=true;root.hidden=false;activity=mountClearWings(root,{onExit:()=>{root.hidden=true;entry.hidden=false;open.focus();}});}
open.addEventListener('click',enter);enter();
