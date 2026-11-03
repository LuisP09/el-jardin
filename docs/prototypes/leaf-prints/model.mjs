export const LEAVES=Object.freeze([{id:'oval',name:'Hoja ovalada',description:'Una hoja ancha, con una nervadura diagonal.'},{id:'slender',name:'Hoja alargada',description:'La misma hoja afinada y orientada hacia arriba.'},{id:'sprout',name:'Dos hojitas',description:'El brote del jardín, con dos hojas a los lados del tallo.'}].map(Object.freeze));
const points={9:[[66,68],[180,59],[293,72],[72,195],[178,210],[288,194],[64,328],[184,335],[293,325]],12:[[66,61],[180,55],[292,62],[72,151],[177,159],[290,148],[65,248],[184,240],[292,254],[70,338],[179,346],[288,337]]};
const angles=[-18,12,-9,24,-14,15,-20,9,22,-12,18,-8];
export const LAYOUTS=Object.freeze(Object.fromEntries(Object.entries(points).map(([key,rows])=>[key,Object.freeze(rows.map(([x,y],i)=>Object.freeze({id:'p'+(i+1),x,y,angle:angles[i]})))])));
export const DEFAULT_LAYOUT=9;
export const SPOTS=LAYOUTS[DEFAULT_LAYOUT];
export function createComposition({layout=DEFAULT_LAYOUT}={}){
 const spots=LAYOUTS[layout];if(!spots)throw Error('Distribución desconocida');
 let leaf='oval',focused='p1',selected=null,mode='edit',closed=false;
 let placed=Object.fromEntries(spots.map(p=>[p.id,null]));
 const snapshot=()=>({leaf,focused,selected,mode,closed,layout:Number(layout),placed:{...placed}});
 const result=(kind,message,changed=false)=>({ok:kind!=='invalid',kind,message,changed});
 const editable=()=>!closed&&mode==='edit',valid=id=>spots.some(p=>p.id===id),name=id=>LEAVES.find(l=>l.id===id).name;
 function choose(id){if(!editable()||!LEAVES.some(l=>l.id===id))return result('invalid','Vuelve a editar para elegir una hoja.');const different=leaf!==id;leaf=id;if(selected){const changed=placed[selected]!==id;placed[selected]=id;return result(changed?'changed':'noop',changed?`Hoja ${selected.slice(1)} cambiada. Puedes moverla o quitarla.`:'Esta hoja ya es de ese tipo. Puedes moverla, quitarla o cancelar.',changed);}return result('chosen',`${name(id)} para colocar. Toca lugares vacíos.`,different);}
 function navigate(id){if(!editable()||!valid(id))return result('invalid','Ese lugar no está disponible.');focused=id;return result('focused',selected?`Destino ${id.slice(1)}. Pulsa Enter para mover o intercambiar.`:`Lugar ${id.slice(1)}. Pulsa Enter para ${placed[id]?'editar su hoja':'colocar una hoja'}.`);}
 function cancel(){if(!editable())return result('invalid','Vuelve a editar para cambiar el papel.');const changed=!!selected;selected=null;return result('cancelled','Selección cancelada. Puedes seguir colocando hojas.',changed);}
 function tap(id){if(!editable()||!valid(id))return result('invalid','Vuelve a editar para tocar el papel.');focused=id;
  if(selected){if(selected===id)return cancel();const from=selected,moving=placed[from],other=placed[id];placed[id]=moving;placed[from]=other;leaf=moving;selected=null;return result(other?'swapped':'moved',other?`Hojas ${from.slice(1)} y ${id.slice(1)} intercambiadas. Puedes seguir colocando.`:`Hoja movida al lugar ${id.slice(1)}. Puedes seguir colocando.`,true);}
  if(placed[id]){selected=id;leaf=placed[id];return result('selected',`Hoja ${id.slice(1)} seleccionada. Toca destino para mover; la paleta cambia su tipo.`,true);}
  placed[id]=leaf;return result('placed',`Hoja colocada en ${id.slice(1)}. Toca otro lugar para continuar.`,true);
 }
 function remove(){if(!editable()||!selected)return result('invalid','Toca una hoja para poder quitarla.');const id=selected;placed[id]=null;focused=id;selected=null;return result('removed',`Hoja ${id.slice(1)} quitada. El lugar está libre.`,true);}
 function print(){if(closed)return result('invalid','El taller ha terminado.');if(!Object.values(placed).some(Boolean))return result('invalid','Coloca una hoja para imprimir.');mode='print';selected=null;return result('printed','Tu impresión está lista. Vuelve a editar cuando quieras.',true);}
 function edit(){if(closed)return result('invalid','El taller ha terminado.');mode='edit';selected=null;return result('editing','Tu composición sigue aquí. Toca vacío para colocar o una hoja para editar.',true);}
 function reset(){if(closed)return result('invalid','El taller ha terminado.');leaf='oval';focused='p1';selected=null;mode='edit';placed=Object.fromEntries(spots.map(p=>[p.id,null]));return result('reset','Papel vacío. Elige hoja y toca para colocar.',true);}
 function close(){closed=true;}
 return{snapshot,choose,navigate,tap,cancel,remove,print,edit,reset,close};
}
