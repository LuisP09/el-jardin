// Session-only state machine. No DOM, timers, storage or game state.
export const FLOWER_IDS = Object.freeze(['sunflower', 'daisy']);
export function createClearModel({reduced=false}={}) {
 let state={phase:'idle',selected:null,manualPaused:false,hidden:false,hostPaused:false,hostReduced:false,reduced,token:0};
 const paused=()=>state.manualPaused||state.hidden||state.hostPaused;
 const snapshot=()=>({...state,reduced:state.reduced||state.hostReduced,paused:paused(),viewPhase:state.phase==='closed'?'closed':paused()?'paused':state.phase});
 return {
  snapshot,
  select(id){if(state.phase==='closed'||!FLOWER_IDS.includes(id))return false;const travelling=state.phase==='approaching';state.selected=id;state.phase=travelling?'approaching':'selected';state.token++;return true;},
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
