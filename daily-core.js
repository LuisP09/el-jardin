import {ENCOUNTER_SPOTS,PLACES} from './world-layout.js';
import {clampPoint} from './game-core.js';
import {FLOWERS,VISITORS,RIVER_FINDS,MOMENTS,MOMENT_DETAILS,WEATHER} from './phase-two-core.js';
import {SOUVENIRS} from './continuity-core.js';
import {restorePlots} from './gardening-core.js';
export function dayKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function renewDay(state,key=dayKey()){
  if(!state.gardenDate){state.gardenDate=key;return false;}
  if(key<=state.gardenDate)return false;
  state.gardenDate=key;state.plots={flowers:Array(8).fill(null),daisies:Array(8).fill(null)};state.beds={flowers:0,daisies:0};state.finds=[];return true;
}
const spots=ENCOUNTER_SPOTS;
export function dailyEncounters(items,key){
  const day=Math.floor(Date.UTC(...key.split('-').map((n,i)=>Number(n)-(i===1?1:0)))/86400000);
  return items.map((item,i)=>({...item,x:spots[((day%spots.length)+spots.length+i)%spots.length][0],y:spots[((day%spots.length)+spots.length+i)%spots.length][1]}));
}
export function restoreExtras(value={}){
  return {gardenDate:/^\d{4}-\d{2}-\d{2}$/.test(value.gardenDate)?value.gardenDate:null,
    decorations:Array.isArray(value.decorations)?value.decorations.filter(d=>d&&['pot','lamp','bench','stone'].includes(d.type)&&Number.isFinite(d.x)&&Number.isFinite(d.y)).slice(0,30).map(d=>({type:d.type,...clampPoint(d)})):[],
    letters:Array.isArray(value.letters)?value.letters.filter(t=>typeof t==='string'&&t.trim()).slice(0,30).map(t=>t.slice(0,600)):[],
    keepsakes:Array.isArray(value.keepsakes)?[...new Set(value.keepsakes.filter(t=>typeof t==='string'))].slice(0,40):[]};
}
export function parseBackup(text){
  let value;try{value=JSON.parse(text);}catch{throw Error('No pude leer el JSON de esta copia.');}
  if(value?.format!=='isis-garden'||value.version!==1||!value.game||typeof value.game!=='object'||Array.isArray(value.game))throw Error('Este archivo no es una copia del jardín.');
  if(!value.game.plots||!Array.isArray(value.game.plots.flowers)||!Array.isArray(value.game.plots.daisies))throw Error('La copia no contiene los parterres.');
  validateBackupGame(value.game);
  if(value.extra!==undefined){
    if(!record(value.extra)||Object.keys(value.extra).some(key=>!['jardin-flores','isis-peliculas'].includes(key)))invalidBackup();
    for(const [key,raw]of Object.entries(value.extra)){
      if(raw===null)continue;
      if(typeof raw!=='string')invalidBackup();
      let data;try{data=JSON.parse(raw);}catch{invalidBackup();}
      if(!Array.isArray(data))invalidBackup();
      if(key==='isis-peliculas'&&(data.length>50||data.some(item=>!record(item)||typeof item.name!=='string'||typeof item.note!=='string')))invalidBackup();
      if(key==='jardin-flores'&&(data.length>24||data.some(item=>!record(item)||!Number.isFinite(item.x)||!Number.isFinite(item.size)||!Number.isInteger(item.color)||(item.type!==undefined&&!['sunflower','daisy'].includes(item.type)))))invalidBackup();
    }
  }
  return value;
}
export function backupFromSnapshot(snapshot){
  if(!snapshot?.ok||!['stored','previous'].includes(snapshot.source))invalidBackup();
  const values=snapshot.values;
  if(!values||typeof values['isis-game-v2']!=='string'||['jardin-flores','isis-peliculas'].some(key=>values[key]!==null&&typeof values[key]!=='string'))invalidBackup();
  let game;try{game=JSON.parse(values['isis-game-v2']);}catch{invalidBackup();}
  if(!record(game))invalidBackup();
  // Only the known v1 beds representation needs a pure conversion for public v1 copies.
  // This never writes a migration or invents plots for an incomplete current save.
  if(snapshot.gameKey==='isis-game-v1'&&game.plots===undefined){
    if(!record(game.beds)||!['flowers','daisies'].every(key=>[0,1,2,3].includes(game.beds[key])))invalidBackup();
    game={...game,plots:restorePlots(null,game.beds)};
  }
  const copy={format:'isis-garden',version:1,game,extra:{'jardin-flores':values['jardin-flores'],'isis-peliculas':values['isis-peliculas']}};
  return parseBackup(JSON.stringify(copy));
}
const record=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const strings=(value,max=Infinity)=>Array.isArray(value)&&value.length<=max&&value.every(item=>typeof item==='string');
const point=value=>record(value)&&Number.isFinite(value.x)&&Number.isFinite(value.y);
function invalidBackup(){throw Error('La copia contiene datos incompatibles.');}
function validateBackupGame(g){
  for(const id of ['flowers','daisies'])if(g.plots[id].length>8||g.plots[id].some(slot=>slot!==null&&(!record(slot)||!['sunflower','daisy'].includes(slot.type)||![1,2,3].includes(slot.stage))))invalidBackup();
  for(const id of ['entered','day','motionPaused'])if(g[id]!==undefined&&typeof g[id]!=='boolean')invalidBackup();
  if(g.position!==undefined&&!point(g.position))invalidBackup();
  if(g.facing!==undefined&&!['up','down','left','right'].includes(g.facing))invalidBackup();
  if(g.beds!==undefined&&(!record(g.beds)||Object.values(g.beds).some(stage=>![0,1,2,3].includes(stage))))invalidBackup();
  for(const id of ['memories','finds','keepsakes','letters'])if(g[id]!==undefined&&!strings(g[id]))invalidBackup();
  if(g.memories?.some(id=>!Object.hasOwn(PLACES,id)))invalidBackup();
  const encounterIds=['butterfly','leaf','stone','wish','snail','feather','petals','constellation','trail','envelope'];
  for(const id of ['finds','keepsakes'])if(g[id]?.some(key=>!encounterIds.includes(key)))invalidBackup();
  if((g.keepsakes?.length??0)>40||(g.letters?.length??0)>30||g.letters?.some(text=>text.length>600))invalidBackup();
  if(g.gardenDate!==undefined&&g.gardenDate!==null&&!/^\d{4}-\d{2}-\d{2}$/.test(g.gardenDate))invalidBackup();
  if(g.decorations!==undefined&&(!Array.isArray(g.decorations)||g.decorations.length>30||g.decorations.some(d=>!point(d)||!['pot','lamp','bench','stone'].includes(d.type))))invalidBackup();
  const p=g.phase2;if(p===undefined||p===null)return;
  if(!record(p))invalidBackup();
  if(p.entryMenu!==undefined&&typeof p.entryMenu!=='boolean')invalidBackup();
  if(p.flowers!==undefined&&(!record(p.flowers)||Object.entries(p.flowers).some(([id,stage])=>!FLOWERS.some(f=>f.id===id)||![1,2,3].includes(stage))))invalidBackup();
  for(const [id,allowed]of [['visitors',VISITORS],['riverFinds',RIVER_FINDS],['moments',MOMENTS]])if(p[id]!==undefined&&(!strings(p[id])||p[id].some(key=>!Object.hasOwn(allowed,key))))invalidBackup();
  if(p.weather!==undefined&&!Object.hasOwn(WEATHER,p.weather))invalidBackup();
  for(const [id,max]of [['ducks',5],['boats',999]])if(p[id]!==undefined&&(!Number.isInteger(p[id])||p[id]<0||p[id]>max))invalidBackup();
  if(p.riverPosition!==undefined&&!point(p.riverPosition))invalidBackup();
  for(const [id,allowed]of [['designs',null],['details',MOMENT_DETAILS]])if(p[id]!==undefined&&(!record(p[id])||Object.entries(p[id]).some(([key,val])=>!Object.hasOwn(MOMENTS,key)||(allowed?(!strings(val)||val.some(v=>!Object.hasOwn(allowed[key],v))):!['sage','honey','rose'].includes(val)))))invalidBackup();
  if(p.souvenirs!==undefined){const s=p.souvenirs;if(!record(s)||!strings(s.owned)||s.owned.some(key=>!Object.hasOwn(SOUVENIRS,key))||new Set(s.owned).size!==s.owned.length||!Array.isArray(s.placed)||s.placed.some(item=>!point(item)||!s.owned.includes(item.key))||new Set(s.placed.map(item=>item.key)).size!==s.placed.length)invalidBackup();}
  if(p.retreat!==undefined){const r=p.retreat;if(!record(r)||(r.anchor!==null&&r.anchor!==undefined&&!point(r.anchor))||(r.theme!==undefined&&!['sage','honey','rose'].includes(r.theme))||['flowers','lights'].some(id=>r[id]!==undefined&&typeof r[id]!=='boolean'))invalidBackup();}
  if(p.journal!==undefined&&p.journal!==null){
    const j=p.journal;if(!record(j)||!Array.isArray(j.entries)||j.entries.length>80)invalidBackup();
    const ids=new Set();for(const n of j.entries){if(!record(n)||typeof n.id!=='string'||!n.id||n.id.length>100||ids.has(n.id)||typeof n.text!=='string'||!n.text.trim()||n.text.length>3000||typeof n.title!=='string'||n.title.length>80)invalidBackup();ids.add(n.id);for(const field of ['created','updated'])if(n[field]!==undefined&&(typeof n[field]!=='string'||!Number.isFinite(Date.parse(n[field]))))invalidBackup();}
    if(j.draft!==undefined){const d=j.draft;if(!record(d)||typeof d.title!=='string'||d.title.length>80||typeof d.text!=='string'||d.text.length>3000||(d.id!==null&&!ids.has(d.id)))invalidBackup();}
  }
}

// Session-only result: never serialized into a save or public backup.
export function saveOutcome(save){
 try{const result=save();
  if(result===true)return {status:'saved'};
  if(result&&['saved','pending','failed','blocked'].includes(result.status))return {status:result.status};
 }catch{}
 return {status:'failed'};
}
export function saveFeedback(result,success){
 if(result.status==='saved')return success;
 if(result.status==='pending')return 'Pendiente de guardar. El cambio sigue en esta sesión.';
 if(result.status==='blocked')return 'Guardado protegido. El cambio sigue solo en esta sesión. Antes de salir puedes usar el rescate parcial de «Mi copia»; reabre el jardín para reintentar la carga.';
 return 'No se pudo guardar. El cambio sigue en esta sesión. Puedes reintentar o usar el rescate parcial de «Mi copia» antes de salir.';
}
