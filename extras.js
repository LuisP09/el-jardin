import {parseBackup,backupFromSnapshot,saveOutcome,saveFeedback} from './daily-core.js';
export function createExtras({getData,save,position,renderDecorations,stop,beforeRestore,storage=globalThis.gardenStorage}){
 const $=id=>document.getElementById(id);let selected=-1;
 function persist(success){const result=saveOutcome(save);$('retry-decoration').hidden=result.status==='saved';$('extras-status').textContent=saveFeedback(result,success);return result;}
 $('retry-decoration').onclick=()=>persist('Los cambios de este paseo están guardados en este dispositivo.');
 const labels={pot:'Maceta',lamp:'Farolito',bench:'Banca',stone:'Piedras'};
 function render(){
  const data=getData();$('decoration-list').replaceChildren();
  data.decorations.forEach((d,i)=>{const b=document.createElement('button');b.textContent=`${labels[d.type]} ${i+1}`;b.setAttribute('aria-pressed',String(selected===i));b.onclick=()=>{selected=i;render();};$('decoration-list').append(b);});
  $('move-decoration').disabled=selected<0||!data.decorations[selected];$('remove-decoration').disabled=$('move-decoration').disabled;
 }
 $('open-personalize').onclick=()=>{stop();$('backpack').close();render();$('personalize-dialog').showModal();};
 $('close-personalize').onclick=()=>$('personalize-dialog').close();
 document.querySelectorAll('[data-decoration]').forEach(b=>b.onclick=()=>{const data=getData();if(data.decorations.length>=30){$('extras-status').textContent='Puedes mover o quitar alguna de tus 30 decoraciones.';return;}data.decorations.push({type:b.dataset.decoration,...position()});selected=data.decorations.length-1;renderDecorations();render();persist('Decoración colocada y guardada donde está Isis. Para cambiarla de lugar, camina a otro punto y elige «Traer aquí».');});
 $('move-decoration').onclick=()=>{const d=getData().decorations[selected];if(d){Object.assign(d,position());renderDecorations();persist('Tu decoración está junto a Isis y guardada en este dispositivo.');}};
 $('remove-decoration').onclick=()=>{getData().decorations.splice(selected,1);selected=-1;renderDecorations();render();persist('Decoración retirada y cambio guardado en este dispositivo.');};
 function download(payload,filename,message){
  let url;
  try{
   const text=JSON.stringify(payload,null,2);if(typeof text!=='string')throw Error('No data');
   const blob=new Blob([text],{type:'application/json'}),a=document.createElement('a');url=URL.createObjectURL(blob);a.href=url;a.download=filename;a.click();
   $('extras-status').textContent=message;
  }catch{$('extras-status').textContent='No pude preparar o solicitar la descarga. Tus datos no se han modificado. Puedes intentarlo de nuevo.';}
  finally{if(url){const release=()=>{try{URL.revokeObjectURL(url);}catch{}};try{setTimeout(release,10000);}catch{release();}}}
 }
 $('export-garden').onclick=()=>{
  try{
   const snapshot=storage?.readSnapshot();if(!snapshot?.ok){$('extras-status').textContent=snapshot?.message||'No pude comprobar una copia completa. No se ha solicitado la descarga. Puedes intentar el rescate parcial de memoria.';return;}
   const copy=backupFromSnapshot(snapshot);
   download(copy,'jardin-de-isis.json',snapshot.source==='previous'
    ?'Solicitud de descarga del jardín anterior al intento de restauración enviada al navegador. La recuperación sigue pendiente. Comprueba que recibiste el archivo.'
    :'Solicitud de descarga de los datos guardados enviada al navegador. No incluye cambios que solo estén en memoria. Comprueba que recibiste el archivo.');
  }catch{$('extras-status').textContent='No pude validar una copia completa de tus datos guardados. No se ha solicitado esa descarga. Conservé los originales; puedes intentar el rescate parcial de memoria.';}
 };
 $('export-memory').onclick=()=>{
  try{const game=getData();if(!game||typeof game!=='object'||Array.isArray(game))throw Error('No memory');
   download({format:'isis-garden-rescue',version:1,complete:false,source:'memory',game},'rescate-parcial-de-isis.json','Solicitud de descarga del rescate parcial enviada al navegador. Incluye solo el paseo en memoria, no las listas auxiliares. No es una copia completa ni se puede restaurar como jardín. Comprueba que recibiste el archivo.');
  }catch{$('extras-status').textContent='No pude preparar el rescate parcial de memoria. No se ha solicitado la descarga; tus datos no se han modificado.';}
 };
 let pending=null;
 $('import-garden').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>1000000)throw Error('Too large');pending=parseBackup(await file.text());$('confirm-import').hidden=false;$('extras-status').textContent='Copia compatible. Restaurarla sustituirá el jardín de este dispositivo. Las listas antiguas no incluidas se conservarán; puedes exportar tu jardín primero.';}catch{pending=null;$('confirm-import').hidden=true;$('extras-status').textContent='No pude validar esta copia. No se ha sustituido tu jardín. Comprueba el archivo y su versión.';}finally{e.target.value='';}};
 $('confirm-import').onclick=()=>{if(!pending)return;try{beforeRestore(true);const changes={'isis-game-v2':JSON.stringify(pending.game)};for(const key of ['jardin-flores','isis-peliculas'])if(typeof pending.extra?.[key]==='string')changes[key]=pending.extra[key];const result=storage.restore(changes);$('extras-status').textContent=result.message;if(result.ok){pending=null;$('confirm-import').hidden=true;location.reload();}else beforeRestore(result.pending===true);}catch{beforeRestore(true);$('extras-status').textContent='No pude comprobar la restauración. El guardado queda protegido. Vuelve a abrir el jardín para reintentar la recuperación.';}};
}
