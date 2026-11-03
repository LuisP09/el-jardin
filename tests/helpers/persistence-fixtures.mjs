import {mountImpressions,leafPrintsPilotAllowed} from '../../leaf-prints.js';
import {mountObservation,miradasPilotAllowed} from '../../miradas.js';
import {mountClearWings,clearWingsPilotAllowed,catarinaSVG} from '../../clear-wings.js';
// Test-only adapters: execute original controllers or delimited source blocks in a VM.
// No browser, real localStorage, network, production exports or source edits are used.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import * as daily from '../../daily-core.js';
import * as gameCore from '../../game-core.js';
import * as world from '../../world-layout.js';
import * as motion from '../../motion.js';
import * as gardening from '../../gardening-core.js';
import * as phase from '../../phase-two-core.js';
import * as continuity from '../../continuity-core.js';
import * as phaseArt from '../../phase-two-art.js';
import * as gardenArt from '../../garden-art.js';
import * as arrival from '../../arrival-core.js';
import {retreatArt} from '../../retreat-art.js';
import {postcardArt,POSTCARD_THEMES} from '../../calm-postcards.js';
import {riverSceneSVG,floatingArt,riverPilotAllowed,applyRiverSceneVariant} from '../../river-scene.js';
import * as calmCore from '../../calm-games-core.js';
import * as journalCore from '../../journal-core.js';

const source=file=>readFileSync(new URL(`../../${file}`,import.meta.url),'utf8').replace(/\r\n/g,'\n');
export function block(text,start,end){
 const a=text.indexOf(start),b=end?text.indexOf(end,a+start.length):text.length;
 assert.ok(a>=0&&b>a,`Source boundary changed: ${start} -> ${end}`);
 return text.slice(a,b);
}
export function storage(seed={}){
 const values=new Map(Object.entries(seed));let writes=0;
 const s={values,calls:[],readError:null,writeError:null,failAt:0,
  getItem(key){const call={op:'read',key};s.calls.push(call);s.fault?.(call);if(s.readError)throw new DOMException('Simulated read denial',s.readError);return values.get(key)??null;},
  setItem(key,value){writes++;const call={op:'write',key,value:String(value),attempt:writes};s.calls.push(call);s.fault?.(call);if(s.writeError&&(!s.failAt||s.failAt===writes))throw new DOMException('Simulated write failure',s.writeError);values.set(key,String(value));s.afterWrite?.(call);},
  removeItem(key){const call={op:'remove',key};s.calls.push(call);s.fault?.(call);values.delete(key);s.afterWrite?.(call);},
  resetAttempts(){writes=0;s.calls.length=0;},
  snapshot(){return Object.fromEntries(values);}
 };return s;
}
export function events(target={}){const handlers=new Map();target.addEventListener=(type,fn)=>{if(!handlers.has(type))handlers.set(type,[]);handlers.get(type).push(fn);};target.dispatchEvent=event=>{for(const fn of handlers.get(event.type)||[])fn(event);return true;};return target;}
export function dom(){
 const nodes=[],ids=new Map(),decor=[];
 const matches=(e,selector)=>selector.startsWith('.')?(e.className||'').split(' ').includes(selector.slice(1)):selector.startsWith('[data-')?Object.hasOwn(e.dataset,selector.slice(6,-1).replace(/-([a-z])/g,(_,v)=>v.toUpperCase())):e.tagName===selector.toUpperCase();
 const descendants=e=>e.children.flatMap(c=>[c,...descendants(c)]);
 const doc={hidden:false,createElement(tag){
  const classes=new Set();let own='';const e={tagName:tag.toUpperCase(),children:[],attributes:{},style:{},dataset:{},value:'',hidden:false,disabled:false,
   append(...items){this.children.push(...items);},replaceChildren(...items){this.children=[...items];},setAttribute(k,v){this.attributes[k]=v;},focus(){doc.activeElement=this;},remove(){},reset(){},before(){},after(){},insertBefore(n){this.append(n);},addEventListener(){},close(){this.open=false;},showModal(){this.open=true;},click(){this.onclick?.();},querySelector(selector){return selector.startsWith(':scope > ')?this.children.find(n=>matches(n,selector.slice(9))):this.querySelectorAll(selector)[0];},querySelectorAll(selector){return descendants(this).filter(n=>matches(n,selector));},get elements(){return Object.fromEntries(descendants(this).filter(n=>n.name).map(n=>[n.name,n]));},
   get firstElementChild(){return this.children[0];},get firstChild(){return this.children[0];},get textContent(){return own+this.children.map(c=>c.textContent||'').join('');},set textContent(v){own=String(v);this.children=[];},
   classList:{contains(c){return classes.has(c)||(e.className||'').split(' ').includes(c);},add(c){classes.add(c);},remove(c){classes.delete(c);},toggle(c,v){if(v??!classes.has(c))classes.add(c);else classes.delete(c);}}
  };events(e);e.close=function(){this.open=false;this.dispatchEvent({type:'close'});};nodes.push(e);return e;
 },getElementById(id){return nodes.findLast(n=>n.id===id)||ids.get(id)||create(id);},querySelector(selector){assert.ok(selector.startsWith('#'));return doc.getElementById(selector.slice(1));},querySelectorAll(selector){return selector==='[data-decoration]'?decor:[];}};
 function create(id){const e=doc.createElement('div');e.id=id;ids.set(id,e);return e;}
 doc.createElementNS=(_,tag)=>doc.createElement(tag);events(doc);doc.documentElement={dataset:{}};
 doc.byId=id=>doc.getElementById(id);doc.button=text=>nodes.findLast(n=>n.tagName==='BUTTON'&&n.textContent===text);
 doc.decoration=()=>{const e=doc.createElement('button');e.dataset.decoration='pot';decor.push(e);return e;};return doc;
}
export function clock(){let id=0;const pending=new Map();return {setTimeout(fn,ms){pending.set(++id,{fn,ms});return id;},clearTimeout(key){pending.delete(key);},run(){const tasks=[...pending.values()];pending.clear();for(const t of tasks)t.fn();},pending};}
function context(store,document=dom(),extra={}){
 const timer=clock();const c=vm.createContext({localStorage:store,document,DOMException,Blob,console,crypto:globalThis.crypto,...timer,...extra});
 if(extra.storageGetter)Object.defineProperty(c,'localStorage',{get:extra.storageGetter});
 vm.runInContext(source('restore-storage.js'),c,{filename:'restore-storage.js'});
 return {c,timer,document};
}
export function recoveryFixture(store,overrides={}){return context(store,dom(),overrides).c.gardenStorage;}
export function gameFixture(store,overrides={}){
 const document=dom(),g=source('game.js');
 const {c}=context(store,document,{...daily,...gameCore,...world,...motion,...gardening,...phase,el:id=>document.byId(id),motionPreference:{matches:false},...overrides});
 document.byId('game-welcome').append(document.createElement('p'),document.createElement('small'));
 vm.runInContext(block(g,'const stations =','const motionPreference=')+block(g,'let data =','function say(')+`
 globalThis.probe={save,saveWithResult,loadStatus:()=>loadStatus,setRestore(value){restoringBackup=value;},mutate(fn){fn(data);},snapshot(){return JSON.stringify(data);}};`,c,{filename:'game.js:persistence-blocks'});
 vm.runInContext(block(g,'function say(','let luciExpanded=')+'let luciExpanded=false;',c);
 return {...c.probe,snapshot:()=>JSON.parse(c.probe.snapshot()),document,announceLoadFailure(){vm.runInContext(block(g,"if(loadStatus==='blocked'){say(",'\n\nfunction checkDay('),c);}};
}
function controller(file,name,store,document,extra){
 const env=context(store,document,extra);
 const code=source(file).replace(/^import .*;\r?$/gm,'').replace(/export function /g,'function ');
 vm.runInContext(code+`\nglobalThis.controller=${name};`,env.c,{filename:file});return {...env,create:env.c.controller};
}
export function extrasFixture(store,{game={plots:{flowers:[],daisies:[]},decorations:[]},save=()=>true,onRestore=()=>{},failures={}}={}){
 const document=dom();document.decoration();let blocked=false,reloads=0,download=null,saveCalls=0;const requests=[],revoked=[];
 const create=document.createElement;document.createElement=function(tag){const e=create.call(document,tag);if(tag==='a')e.click=()=>{if(failures.click)throw Error('Fictitious click failure');requests.push({filename:e.download,url:e.href});};return e;};
 const env=controller('extras.js','createExtras',store,document,{parseBackup:daily.parseBackup,backupFromSnapshot:daily.backupFromSnapshot,saveOutcome:daily.saveOutcome,saveFeedback:daily.saveFeedback,Blob:class extends Blob{constructor(...args){if(failures.blob)throw Error('Fictitious blob failure');super(...args);}},URL:{createObjectURL(blob){download=blob;if(failures.url)throw Error('Fictitious URL failure');return 'blob:test';},revokeObjectURL(url){revoked.push(url);}},location:{reload(){reloads++;}}});
 env.create({getData:()=>{if(failures.memory)throw Error('Fictitious memory failure');return game;},save:()=>{saveCalls++;return save();},position:()=>({x:500,y:500}),renderDecorations(){},stop(){},beforeRestore(value){blocked=value;onRestore(value);}});
 return {document,game,requests,revoked,timer:env.timer,saveCalls:()=>saveCalls,blocked:()=>blocked,reloads:()=>reloads,download:()=>download,
  async choose(text){const target={files:[{size:Buffer.byteLength(text),text:async()=>text}],value:'fixture'};await document.byId('import-garden').onchange({target});return target;},
  recovery:env.c.gardenStorage,confirm(){document.byId('confirm-import').onclick();},export(){document.byId('export-garden').onclick();},exportMemory(){document.byId('export-memory').onclick();}};
}
export function journalFixture(store,{save}={}){
 const state=journalCore.restoreJournal(JSON.parse(store.values.get('journal')||'null')),document=dom();let message='';
 const env=controller('journal.js','createJournal',store,document,{...journalCore,...daily});
 const journal=env.create({body:document.createElement('div'),getState:()=>state,status:text=>{message=text;},save:save||function(){try{store.setItem('journal',JSON.stringify(state));return {status:'saved'};}catch{return {status:'failed'};}}});journal.open();
 return {state,document,journal,timer:env.timer,message:()=>message,
  type(text){const words=document.byId('journal-words');words.value=text;words.oninput();},
  submit(){document.byId('journal-editor').onsubmit({preventDefault(){}});}};
}
export function moviesFixture(store){
 const document=dom(),{c}=context(store,document,{$:s=>document.querySelector(s)});
 vm.runInContext(block(source('app.js'),'let movies=[]')+'\nglobalThis.probe={save:saveMovies,snapshot:()=>JSON.stringify(movies)};',c,{filename:'app.js:movies'});
 return {save:c.probe.save,snapshot:()=>JSON.parse(c.probe.snapshot()),document};
}
export function flowersFixture(store){
 const document=dom(),{c}=context(store,document);
 vm.runInContext(block(source('app.js'),'const $ =','const labels=')+'\nglobalThis.probe=()=>JSON.stringify(flowers);',c,{filename:'app.js:flowers'});
 return {snapshot:()=>JSON.parse(c.probe()),save:()=>vm.runInContext('saveFlowers()',c),plant(){document.byId('plant').onclick();},document};
}
export function audioFixture(store){
 const document=dom(),{c}=context(store,document,{GardenAudio:class {},SOUNDS:{rain:{},stream:{},breeze:{}},render(){}});
 vm.runInContext(block(source('audio.js'),'const $=','function render(')+'\nglobalThis.probe={remember,snapshot:()=>JSON.stringify({volume,kind})};',c,{filename:'audio.js:preferences'});
 return {remember:c.probe.remember,snapshot:()=>JSON.parse(c.probe.snapshot()),document};
}
export function backup(extra={}){return JSON.stringify({format:'isis-garden',version:1,game:{entered:true,plots:{flowers:[],daisies:[]},phase2:phase.restorePhaseTwo()},extra});}

export function phaseFixture(store,{game={phase2:phase.restorePhaseTwo(),keepsakes:[],decorations:[]},save}={}){
 const document=dom(),messages=[],frames=new Map(),window=events();let frame=0;
 const env=controller('phase-two.js','createPhaseTwo',store,document,{...daily,...phase,...phaseArt,...continuity,...gardenArt,...arrival,retreatArt,postcardArt,riverSceneSVG,floatingArt,riverPilotAllowed,applyRiverSceneVariant,mountClearWings,clearWingsPilotAllowed,catarinaSVG,mountObservation,miradasPilotAllowed,mountImpressions,leafPrintsPilotAllowed,...journalCore,...calmCore,POSTCARD_THEMES,window,CustomEvent:class {constructor(type,options){this.type=type;Object.assign(this,options);}},requestAnimationFrame(fn){frames.set(++frame,fn);return frame;},cancelAnimationFrame(id){frames.delete(id);}});
 for(const file of ['journal.js','calm-games.js','game-menus.js'])vm.runInContext(source(file).replace(/^import .*;$/gm,'').replace(/export function /g,'function '),env.c,{filename:file});
 const control=env.create({getData:()=>game,save:save||function(){try{store.setItem('isis-game-v2',JSON.stringify(game));return {status:'saved'};}catch{return {status:'failed'};}},stop(){},onMessage:text=>messages.push(text),encounters:()=>[],motionPaused:()=>false,getPosition:()=>({x:500,y:500}),onRetreatTravel(){}});
 return {...control,document,window,timer:env.timer,game,messages,frames,message:()=>document.byId('phase-two-status').textContent};
}
