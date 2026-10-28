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
import * as journalCore from '../../journal-core.js';

const source=file=>readFileSync(new URL(`../../${file}`,import.meta.url),'utf8');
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
export function dom(){
 const nodes=[],ids=new Map(),decor=[];
 const doc={hidden:false,createElement(tag){
  const classes=new Set();let own='';const e={tagName:tag.toUpperCase(),children:[],attributes:{},style:{},dataset:{},value:'',hidden:false,disabled:false,
   append(...items){this.children.push(...items);},replaceChildren(...items){this.children=[...items];},setAttribute(k,v){this.attributes[k]=v;},focus(){doc.activeElement=this;},remove(){},reset(){},close(){},showModal(){},click(){this.onclick?.();},querySelector(tag){return this.children.find(n=>n.tagName===tag.toUpperCase());},
   get firstElementChild(){return this.children[0];},get textContent(){return own+this.children.map(c=>c.textContent||'').join('');},set textContent(v){own=String(v);this.children=[];},
   classList:{contains(c){return classes.has(c);},add(c){classes.add(c);},remove(c){classes.delete(c);},toggle(c,v){if(v??!classes.has(c))classes.add(c);else classes.delete(c);}}
  };nodes.push(e);return e;
 },getElementById(id){return nodes.find(n=>n.id===id)||ids.get(id)||create(id);},querySelector(selector){assert.ok(selector.startsWith('#'));return doc.getElementById(selector.slice(1));},querySelectorAll(selector){return selector==='[data-decoration]'?decor:[];}};
 function create(id){const e=doc.createElement('div');e.id=id;ids.set(id,e);return e;}
 doc.byId=id=>doc.getElementById(id);doc.button=text=>nodes.find(n=>n.tagName==='BUTTON'&&n.textContent===text);
 doc.decoration=()=>{const e=doc.createElement('button');e.dataset.decoration='pot';decor.push(e);return e;};return doc;
}
export function clock(){let id=0;const pending=new Map();return {setTimeout(fn,ms){pending.set(++id,{fn,ms});return id;},clearTimeout(key){pending.delete(key);},run(){const tasks=[...pending.values()];pending.clear();for(const t of tasks)t.fn();},pending};}
function context(store,document=dom(),extra={}){
 const timer=clock();const c=vm.createContext({localStorage:store,document,DOMException,Blob,console,...timer,...extra});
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
 globalThis.probe={save,loadStatus:()=>loadStatus,setRestore(value){restoringBackup=value;},mutate(fn){fn(data);},snapshot(){return JSON.stringify(data);}};`,c,{filename:'game.js:persistence-blocks'});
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
 const env=controller('extras.js','createExtras',store,document,{parseBackup:daily.parseBackup,backupFromSnapshot:daily.backupFromSnapshot,Blob:class extends Blob{constructor(...args){if(failures.blob)throw Error('Fictitious blob failure');super(...args);}},URL:{createObjectURL(blob){download=blob;if(failures.url)throw Error('Fictitious URL failure');return 'blob:test';},revokeObjectURL(url){revoked.push(url);}},location:{reload(){reloads++;}}});
 env.create({getData:()=>{if(failures.memory)throw Error('Fictitious memory failure');return game;},save:()=>{saveCalls++;return save();},position:()=>({x:500,y:500}),renderDecorations(){},stop(){},beforeRestore(value){blocked=value;onRestore(value);}});
 return {document,game,requests,revoked,timer:env.timer,saveCalls:()=>saveCalls,blocked:()=>blocked,reloads:()=>reloads,download:()=>download,
  async choose(text){const target={files:[{size:Buffer.byteLength(text),text:async()=>text}],value:'fixture'};await document.byId('import-garden').onchange({target});return target;},
  recovery:env.c.gardenStorage,confirm(){document.byId('confirm-import').onclick();},export(){document.byId('export-garden').onclick();},exportMemory(){document.byId('export-memory').onclick();}};
}
export function journalFixture(store){
 const state=journalCore.restoreJournal(JSON.parse(store.values.get('journal')||'null')),document=dom();let message='';
 const env=controller('journal.js','createJournal',store,document,journalCore);
 const journal=env.create({body:document.createElement('div'),getState:()=>state,status:text=>{message=text;},save(){try{store.setItem('journal',JSON.stringify(state));return true;}catch{return false;}}});journal.open();
 return {state,document,journal,timer:env.timer,message:()=>message,
  type(text){const words=document.byId('journal-words');words.value=text;words.oninput();},
  submit(){document.byId('journal-editor').onsubmit({preventDefault(){}});}};
}
export function moviesFixture(store){
 const document=dom(),{c}=context(store,document,{$:s=>document.querySelector(s)});
 vm.runInContext(block(source('app.js'),'let movies=[];')+'\nglobalThis.probe={save:saveMovies,snapshot:()=>JSON.stringify(movies)};',c,{filename:'app.js:movies'});
 return {save:c.probe.save,snapshot:()=>JSON.parse(c.probe.snapshot()),document};
}
export function flowersFixture(store){
 const document=dom(),{c}=context(store,document);
 vm.runInContext(block(source('app.js'),'const $ =','const labels=')+'\nglobalThis.probe=()=>JSON.stringify(flowers);',c,{filename:'app.js:flowers'});
 return {snapshot:()=>JSON.parse(c.probe()),plant(){document.byId('plant').onclick();},document};
}
export function audioFixture(store){
 const document=dom(),{c}=context(store,document,{GardenAudio:class {},SOUNDS:{rain:{},stream:{},breeze:{}},render(){}});
 vm.runInContext(block(source('audio.js'),'const $=','function render(')+'\nglobalThis.probe={remember,snapshot:()=>JSON.stringify({volume,kind})};',c,{filename:'audio.js:preferences'});
 return {remember:c.probe.remember,snapshot:()=>JSON.parse(c.probe.snapshot()),document};
}
export function backup(extra={}){return JSON.stringify({format:'isis-garden',version:1,game:{entered:true,plots:{flowers:[],daisies:[]},phase2:phase.restorePhaseTwo()},extra});}
