// Session-only state machine. No DOM, timers, storage or game state.
export const FLOWER_IDS = Object.freeze(['sunflower', 'daisy']);
export function createClearModel({reduced=false,choices=FLOWER_IDS}={}) {
 let state={phase:'idle',selected:null,manualPaused:false,hidden:false,hostPaused:false,hostReduced:false,reduced,token:0};
 const paused=()=>state.manualPaused||state.hidden||state.hostPaused;
 const snapshot=()=>({...state,reduced:state.reduced||state.hostReduced,paused:paused(),viewPhase:state.phase==='closed'?'closed':paused()?'paused':state.phase});
 return {
  snapshot,
  select(id){if(state.phase==='closed'||!choices.includes(id))return false;const travelling=state.phase==='approaching';state.selected=id;state.phase=travelling?'approaching':'selected';state.token++;return true;},
  invite(){if(state.phase==='closed'||!state.selected||paused())return false;state.phase='approaching';state.token++;return true;},
  arrive(token){if(state.phase!=='approaching'||token!==state.token||paused())return false;state.phase='perched';return true;},
  observe(){if(state.phase==='closed'||state.phase==='approaching')return false;state.phase='observing';state.token++;return true;},
  pause(value){if(state.phase!=='closed')state.manualPaused=!!value;},
  hide(value){if(state.phase!=='closed')state.hidden=!!value;},
  reduce(value){if(state.phase!=='closed')state.reduced=!!value;},
  hostMotion({paused:hostPaused=false,reduced:hostReduced=false}={}){if(state.phase!=='closed'){state.hostPaused=!!hostPaused;state.hostReduced=!!hostReduced;}},
  reset(){if(state.phase==='closed')return false;state={...state,phase:'idle',selected:null,token:state.token+1};return true;},
  close(){state={...state,phase:'closed',token:state.token+1};}
 };
}

// Composition and ordered route are session-only; the existing machine owns lifecycle.
export const PLANT_IDS=Object.freeze(['sunflower','daisy','leaf','sprig','lavender','clover','wildflower']);
export const PATH_SLOTS=Object.freeze(Array.from({length:9},(_,i)=>Object.freeze({id:`p${i+1}`,x:110+i%3*190,y:85+Math.floor(i/3)*125})));
const pattern=(label,ids,closed=false)=>Object.freeze({label,ids:Object.freeze(ids),closed});
export const PATH_PATTERNS=Object.freeze({line:pattern('Línea',['p4','p5','p6']),curve:pattern('Curva',['p7','p4','p2','p3','p6','p9']),zigzag:pattern('Zigzag',['p1','p4','p2','p5','p3','p6']),circle:pattern('Círculo',['p1','p2','p3','p6','p9','p8','p7','p4'],true),inward:pattern('Vuelta al centro',['p1','p2','p3','p6','p9','p8','p7','p4','p5']),snake:pattern('Serpiente',['p1','p2','p3','p6','p5','p4','p7','p8','p9'])});
export function createPathModel({reduced=false}={}){
 const lifecycle=createClearModel({reduced,choices:PATH_SLOTS.map(p=>p.id)});
 let plants=Array(9).fill(null),order=[],plan=[],cursor=0,revision=0,tool='sunflower',focused=null,shape='custom',previous=null;
 const remember=()=>{previous={plants:[...plants],order:[...order],shape};};
 const index=id=>PATH_SLOTS.findIndex(p=>p.id===id),open=()=>lifecycle.snapshot().phase!=='closed';
 function changed(focus,preserve=true){const before=lifecycle.snapshot(),oldPlan=plan,oldCursor=cursor;const travelling=before.phase==='approaching';focused=focus;plan=[...order];if(shape==='circle'&&order.length>1)plan.push(order[0]);cursor=0;
  if(preserve&&plan.length&&['approaching','perched'].includes(before.phase)){const remaining=oldPlan.slice(oldCursor).find(id=>plan.includes(id));cursor=Math.max(0,plan.indexOf(remaining));}
  revision++;if(plan.length){lifecycle.select(plan[cursor]);if(travelling)lifecycle.invite();}else lifecycle.reset();return true;}
 function snapshot(){return{...lifecycle.snapshot(),tool,focused,shape,revision,canUndo:!!previous,plants:PATH_SLOTS.map((p,i)=>({...p,type:plants[i]})),order:[...order],route:[...plan],cursor,hasNext:cursor+1<plan.length};}
 return{
  snapshot,
  chooseType(type){if(!open()||!PLANT_IDS.includes(type))return false;tool=type;return true;},
  place(id,type=tool){const i=index(id);if(!open()||i<0||!PLANT_IDS.includes(type))return false;focused=id;if(plants[i]===type)return false;remember();if(!plants[i])order.push(id);plants[i]=type;shape='custom';return changed(id);},
  remove(id){const i=index(id);if(!open()||i<0||!plants[i])return false;remember();plants[i]=null;order=order.filter(p=>p!==id);shape='custom';return changed(id);},
  move(from,to){const a=index(from),b=index(to);if(!open()||a<0||b<0||a===b||!plants[a])return false;remember();[plants[a],plants[b]]=[plants[b],plants[a]];order=order.map(id=>id===from?to:id===to?from:id);shape='custom';return changed(to);},
  pattern(name){const p=PATH_PATTERNS[name];if(!open()||!p)return false;remember();plants.fill(null);order=[...p.ids];for(const id of order)plants[index(id)]=tool;shape=name;return changed(order[0],false);},
  undo(){if(!open()||!previous)return false;const old=previous;previous=null;plants=[...old.plants];order=[...old.order];shape=old.shape;return changed(order[0]);},
  invite(){if(!open()||!plan.length||lifecycle.snapshot().paused)return false;cursor=0;lifecycle.select(plan[0]);return lifecycle.invite();},
  arrive(token){return lifecycle.arrive(token);},
  next(){const s=lifecycle.snapshot();if(!open()||s.phase!=='perched'||s.paused||cursor+1>=plan.length)return false;cursor++;lifecycle.select(plan[cursor]);return lifecycle.invite();},
  observe(){return lifecycle.observe();},pause:lifecycle.pause,hide:lifecycle.hide,reduce:lifecycle.reduce,hostMotion:lifecycle.hostMotion,
  reset(){if(!open())return false;plants.fill(null);previous=null;order=[];plan=[];cursor=0;focused=null;shape='custom';revision++;return lifecycle.reset();},
  close:lifecycle.close
 };
}

// Bounded quadratic bow and eased sampled keyframes; no timers or DOM in planning.
export function walkPath(from,to){const dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy),bend=Math.min(18,length*.1);const cx=(from.x+to.x)/2-(length?dy/length*bend:0),cy=(from.y+to.y)/2+(length?dx/length*bend:0);return Array.from({length:13},(_,i)=>{const t=i/12,u=1-t;return{x:u*u*from.x+2*u*t*cx+t*t*to.x,y:u*u*from.y+2*u*t*cy+t*t*to.y};});}
export function walkFrames(from,to,initialAngle=0){if(Math.hypot(to.x-from.x,to.y-from.y)<.001){const transform=`translate(${from.x}px, ${from.y}px) rotate(${initialAngle}deg)`;return{frames:[{offset:0,transform},{offset:1,transform}],duration:420,angle:initialAngle};}const path=walkPath(from,to),travel=Math.max(160,Math.hypot(to.x-from.x,to.y-from.y)/160*1000),duration=travel+420;let angle=initialAngle;const frames=path.map((p,i)=>{const next=path[Math.min(i+1,12)],prev=path[Math.max(0,i-1)];let heading=Math.atan2(next.y-prev.y,next.x-prev.x)*180/Math.PI+90;while(heading-angle>180)heading-=360;while(heading-angle< -180)heading+=360;angle=i===0?initialAngle:i<3?angle+(heading-angle)*.65:heading;return{offset:(Math.acos(1-2*i/12)/Math.PI)*travel/duration,transform:`translate(${p.x}px, ${p.y}px) rotate(${angle}deg)`,easing:'linear'};});frames.push({...frames.at(-1),offset:1});return{frames,duration,angle};}
