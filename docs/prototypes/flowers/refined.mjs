import {bloomSVG} from '../../../gardening.js';
export function refined(type,stage=3){
 const original=bloomSVG(type,stage);if(stage!==3)return original;
 const daisy=type==='daisy';
 // One rounded path per petal; no wrappers, veins, filters or defs.
 let art=original.replace(/<ellipse cy="-68"[^>]*\/>/g,ellipse=>{
  const fill=ellipse.match(/fill="([^"]+)"/)[1],transform=ellipse.match(/transform="([^"]+)"/)[1];
  const d=daisy?'M-2-56C-4-60-6-72-3-78Q0-83 3-78C6-72 4-60 2-56Q0-54-2-56Z':'M-3-56C-5-61-8-73-4-79Q0-84 4-79C8-73 5-61 3-56Q0-54-3-56Z';
  return `<path d="${d}" fill="${fill}" transform="${transform}"/>`;
 });
 if(!daisy)art=art.replace('</g>','<path d="M-8-51Q-7-59 0-60" fill="none" stroke="#c49654" stroke-width="1" opacity=".45"/></g>');
 return art;
}

export {bloomSVG as original};
