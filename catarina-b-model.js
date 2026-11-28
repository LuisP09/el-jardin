// Catarina B: estado de sesión aislado, sin DOM, audio, temporizadores ni almacenamiento.
// No reemplaza ni modifica createPathModel de la actividad existente.
import {PLANT_IDS} from './clear-wings-core.js';
export const CATARINA_B_LIMITS=Object.freeze({strokes:64,pointsPerStroke:500,totalPoints:12000,blooms:80,minLength:.6,minSpacing:.35,history:30});
export const CATARINA_B_PLACES=Object.freeze(Array.from({length:12},(_,i)=>Object.freeze({id:i,x:[13,37,62,87][i%4],y:[17,50,83][Math.floor(i/4)],type:['sunflower','daisy','lavender','leaf','clover','wildflower'][i%6]})));
const patterns={line:['Línea',[4,5,6,7]],curve:['Curva',[8,4,1,2,7,11]],zigzag:['Zigzag',[0,4,1,5,2,6,3,7]],contour:['Contorno',[0,1,2,3,7,11,10,9,8,4],true],center:['Vuelta hacia el centro',[0,1,2,3,7,11,10,9,8,4,5]],snake:['Serpiente',[0,1,2,3,7,6,5,4,8,9,10,11]],star:['Estrella',[1,11,4,3,9],true]};
export const CATARINA_B_IDEAS=Object.freeze(Object.fromEntries(Object.entries(patterns).map(([id,[label,ids,closed=false]])=>[id,Object.freeze({label,ids:Object.freeze(ids),closed})])));
const clone=x=>structuredClone(x),validId=i=>Number.isInteger(i)&&i>=0&&i<12;
function length(points){let n=0;for(let i=1;i<points.length;i++)n+=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);return n}
function pointAt(points,d){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],n=Math.hypot(b.x-a.x,b.y-a.y);if(n&&d<=n){const t=d/n;return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}d-=n}return {...points.at(-1)}}
export function createCatarinaBModel({reduced=false}={}){
 let mode='create',phase='idle',observedPhase='idle',manual=false,host=false,hidden=false,hostReduced=false,systemReduced=!!reduced,revision=0,cursor=0,walkDistance=0,transitionProgress=0,nextBloom=0,replaying=false,freeDraftOrigin=null;
 let plants=CATARINA_B_PLACES.map(p=>p.type),order=[],awakened=[],closedRoute=false,history=[],strokes=[],blooms=[],draft=[];
 const paused=()=>manual||host||hidden, reducedMotion=()=>systemReduced||hostReduced,open=()=>phase!=='closed';
 const snapshot=()=>clone({mode,phase,paused:paused(),manualPaused:manual,hostPaused:host,hidden,reduced:reducedMotion(),revision,cursor,walkDistance,transitionProgress,plants,order,awakened,closedRoute,strokes,blooms,draft,canUndo:mode==='create'?history.length>0:strokes.length>0});
 const remember=()=>{history.push(clone({plants,order,awakened,closedRoute}));if(history.length>CATARINA_B_LIMITS.history)history.shift()};
 function invalidate(){revision++;phase='idle';cursor=0;walkDistance=0;transitionProgress=0;nextBloom=0}
 function editAllowed(){if(!open()||mode!=='create'||phase==='observing')return false;if(['walking','transition','returning'].includes(phase)){if(!paused())return false;invalidate()}return true}
 function changed(){awakened=[];invalidate()}
 function prepareIdea(id){const idea=CATARINA_B_IDEAS[id];return idea?clone({...idea,missing:idea.ids.filter(i=>!plants[i])}):null}
 function addBlooms(index,d){const path=strokes[index];while(nextBloom<=d&&blooms.length<CATARINA_B_LIMITS.blooms){blooms.push({stroke:index,distance:nextBloom,...pointAt(path,nextBloom)});nextBloom+=10}if(d===length(path)&&d<5&&blooms.length<CATARINA_B_LIMITS.blooms)blooms.push({stroke:index,distance:d/2,...pointAt(path,d/2)})}
 const api={snapshot,
  select(i){if(!validId(i)||!plants[i]||!editAllowed())return false;remember();const at=order.indexOf(i);if(at<0)order.push(i);else order.splice(at,1);if(order.length<2)closedRoute=false;changed();return true},
  place(i,type){if(!validId(i)||!PLANT_IDS.includes(type)||plants[i]===type||!editAllowed())return false;remember();if(!plants[i]&&!order.includes(i))order.push(i);plants[i]=type;changed();return true},
  remove(i){if(!validId(i)||!plants[i]||!editAllowed())return false;remember();plants[i]=null;order=order.filter(x=>x!==i);if(order.length<2)closedRoute=false;changed();return true},
  move(from,to){if(!validId(from)||!validId(to)||from===to||!plants[from]||!editAllowed())return false;remember();[plants[from],plants[to]]=[plants[to],plants[from]];order=order.map(i=>i===from?to:i===to?from:i);changed();return true},
  prepareIdea,applyIdea(id){const p=prepareIdea(id);if(!p||p.missing.length||!editAllowed())return false;remember();order=p.ids;closedRoute=p.closed;changed();return true},
  undo(){if(!open()||phase==='walking'||phase==='transition'||phase==='returning'||phase==='observing')return false;if(mode==='free'){if(!strokes.length)return false;strokes.pop();blooms=[];invalidate();return true}const prev=history.pop();if(!prev)return false;({plants,order,awakened,closedRoute}=prev);invalidate();return true},
  clearRoute(){if(!editAllowed())return false;remember();order=[];closedRoute=false;changed();return true},
  empty(){if(!editAllowed())return false;remember();plants.fill(null);order=[];closedRoute=false;changed();return true},
  observe(){if(!open()||mode!=='create'||!['idle','finished'].includes(phase)||paused())return false;observedPhase=phase;phase='observing';return true},leaveObservation(){if(phase!=='observing')return false;phase=observedPhase;return true},
  setMode(next){if(!open()||!['create','free'].includes(next)||next===mode||draft.length)return false;invalidate();mode=next;return true},
  addSample(p){if(!open()||mode!=='free'||!['idle','finished'].includes(phase)||!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>100||p.y<0||p.y>100)return 'invalid';if(strokes.length>=CATARINA_B_LIMITS.strokes||draft.length>=CATARINA_B_LIMITS.pointsPerStroke||strokes.reduce((n,s)=>n+s.length,0)+draft.length>=CATARINA_B_LIMITS.totalPoints)return 'limit';if(phase==='finished'){freeDraftOrigin='finished';phase='idle'}if(draft.length&&Math.hypot(p.x-draft.at(-1).x,p.y-draft.at(-1).y)<CATARINA_B_LIMITS.minSpacing)return 'near';draft.push({x:p.x,y:p.y});return 'added'},
  finishStroke(){if(!open()||mode!=='free'||phase!=='idle')return false;if(draft.length<2||length(draft)<CATARINA_B_LIMITS.minLength){draft=[];if(freeDraftOrigin==='finished')phase='finished';freeDraftOrigin=null;return false}strokes.push(clone(draft));draft=[];freeDraftOrigin=null;blooms=[];invalidate();return true},cancelStroke(){if(!open()||!draft.length)return false;draft=[];if(freeDraftOrigin==='finished')phase='finished';freeDraftOrigin=null;return true},
  clearDrawing(){if(!open()||mode!=='free'||phase==='walking'||phase==='transition')return false;draft=[];strokes=[];blooms=[];invalidate();return true},
  invite(){if(!open()||paused()||phase==='walking'||phase==='transition'||phase==='returning'||phase==='observing'||draft.length||!(mode==='create'?order.length:strokes.length))return false;revision++;cursor=0;walkDistance=0;transitionProgress=0;nextBloom=0;replaying=mode==='free'&&blooms.length>0;phase='walking';return true},
  arrive(token){if(!open()||mode!=='create'||phase!=='walking'||paused()||token!==revision||cursor>=order.length)return false;const id=order[cursor++];if(!awakened.includes(id))awakened.push(id);if(cursor===order.length)phase=closedRoute&&order.length>1?'returning':'finished';return true},
  advanceCreate(d,token){if(!open()||mode!=='create'||!['walking','returning'].includes(phase)||paused()||token!==revision||!Number.isFinite(d)||d<walkDistance)return false;walkDistance=d;return true},
  finishReturn(token){if(!open()||mode!=='create'||phase!=='returning'||paused()||token!==revision)return false;phase='finished';return true},
  advanceFree(d,token){if(!open()||mode!=='free'||phase!=='walking'||paused()||token!==revision||!Number.isFinite(d)||d<walkDistance)return false;const n=length(strokes[cursor]);walkDistance=Math.min(d,n);if(!replaying)addBlooms(cursor,walkDistance);if(walkDistance>=n){if(cursor+1<strokes.length){cursor++;phase='transition'}else phase='finished'}return true},
  advanceTransition(progress,token){if(!open()||mode!=='free'||phase!=='transition'||paused()||token!==revision||!Number.isFinite(progress)||progress<transitionProgress||progress>1)return false;transitionProgress=progress;return true},
  completeTransition(token){if(!open()||mode!=='free'||phase!=='transition'||paused()||token!==revision)return false;walkDistance=0;transitionProgress=0;nextBloom=0;phase='walking';return true},
  next(){if(!reducedMotion()||paused())return false;if(mode==='free'&&phase==='transition')this.completeTransition(revision);if(mode==='create'&&phase==='returning')return this.finishReturn(revision);if(phase!=='walking')return false;return mode==='create'?this.arrive(revision):this.advanceFree(length(strokes[cursor]),revision)},
  finishAll(){if(!reducedMotion()||paused()||!['walking','transition','returning'].includes(phase))return false;while(['walking','transition','returning'].includes(phase)){if(!this.next())return false}return phase==='finished'},
  restart(){if(!open())return false;invalidate();return true},
  pause(value){if(open())manual=!!value},hide(value){if(open())hidden=!!value},reduce(value){if(open())systemReduced=!!value},hostMotion({paused:p=false,reduced:r=false}={}){if(open()){host=!!p;hostReduced=!!r}},
  close(){if(!open())return;phase='closed';revision++;freeDraftOrigin=null;plants=[];order=[];awakened=[];history=[];strokes=[];blooms=[];draft=[]}
 };return api;
}
