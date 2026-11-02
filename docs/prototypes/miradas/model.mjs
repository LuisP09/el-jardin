// Observation state and framing only: no DOM, timers, storage or game data.
const rectangle=(x,y,width,height)=>Object.freeze({x,y,width,height});
const flower=rectangle(-42,-94,84,112),leaf=rectangle(-36,-36,72,72);
export const DETAILS=Object.freeze([
 Object.freeze({id:'sunflower-petals',name:'Pétalos de girasol',asset:'sunflower',general:flower,close:rectangle(-16,-86,32,36),description:'Los pétalos dorados alternan tonos claros y ocres. En el borde inferior asoma el centro de la flor.'}),
 Object.freeze({id:'sunflower-heart',name:'Corazón de girasol',asset:'sunflower',general:flower,close:rectangle(-18,-69,36,36),description:'Un círculo marrón contiene una zona más clara, cuatro puntos y un pequeño arco dorado.'}),
 Object.freeze({id:'daisy-heart',name:'Centro de margarita',asset:'daisy',general:flower,close:rectangle(-16,-67,32,32),description:'Dos círculos amarillos se superponen. A su alrededor aparecen las bases de los pétalos claros.'}),
 Object.freeze({id:'leaf-veins',name:'Nervaduras de una hoja',asset:'leaf',general:leaf,close:rectangle(-18,-15,36,36),description:'Una línea diagonal recorre la hoja. Dos marcas más cortas salen hacia sus lados.'})
]);
export function detailFor(id){return DETAILS.find(d=>d.id===id)||null;}
export function frameFor(id,close=false){const detail=detailFor(id);return detail?{...(close?detail.close:detail.general)}:null;}
export const viewBoxFor=frame=>`${frame.x} ${frame.y} ${frame.width} ${frame.height}`;
export function createObservation(){let selected=DETAILS[0].id,close=false,closed=false;return{
 snapshot:()=>({selected,close,closed}),
 select(id){if(closed||!detailFor(id))return false;selected=id;return true;},
 toggle(){if(closed)return false;close=!close;return true;},
 reset(){if(closed)return false;selected=DETAILS[0].id;close=false;return true;},
 close(){closed=true;}
};}
