export const NOTE_LIMIT=80;
const text=(value,max)=>typeof value==='string'?value.slice(0,max):'';
const date=value=>typeof value==='string'&&Number.isFinite(Date.parse(value))?new Date(value).toISOString():'1970-01-01T00:00:00.000Z';
export function restoreJournal(value){
 const entries=[];
 for(const note of Array.isArray(value?.entries)?value.entries:[]){
  const id=text(note?.id,100);
  if(!note||!id||entries.some(n=>n.id===id)||!text(note.text,3000).trim())continue;
  entries.push({id,title:text(note.title,80),text:text(note.text,3000),created:date(note.created),updated:date(note.updated)});if(entries.length===NOTE_LIMIT)break;
 }
 const draft={id:entries.some(n=>n.id===value?.draft?.id)?value.draft.id:null,title:text(value?.draft?.title,80),text:text(value?.draft?.text,3000)};
 return {entries,draft};
}
function createNoteId(){
 const crypto=globalThis.crypto;
 if(typeof crypto?.randomUUID==='function')return crypto.randomUUID();
 if(typeof crypto?.getRandomValues!=='function')throw new Error('No hay aleatoriedad criptográfica disponible');
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
 const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}
export function commitNote(state,now=new Date().toISOString(),id){
 const draft=state.draft;if(!draft.text.trim())return {ok:false,reason:'empty'};
 const existing=state.entries.find(n=>n.id===draft.id);
 if(!existing&&state.entries.length>=NOTE_LIMIT)return {ok:false,reason:'full'};
 let noteId=existing?.id;
 if(!noteId){try{noteId=id??createNoteId();}catch{return {ok:false,reason:'id-unavailable'};}}
 const note={id:noteId,title:draft.title.trim().slice(0,80),text:draft.text.slice(0,3000),created:existing?.created||now,updated:now};
 state.entries=state.entries.filter(n=>n.id!==note.id);state.entries.unshift(note);state.draft={id:note.id,title:note.title,text:note.text};return {ok:true,note};
}
export function hasUnsavedDraft(state){
 const draft=state.draft,original=state.entries.find(note=>note.id===draft.id);
 return original?draft.title!==original.title||draft.text!==original.text:!!(draft.title||draft.text);
}
