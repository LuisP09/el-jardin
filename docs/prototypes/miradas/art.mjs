import{bloomSVG}from'../../../gardening.js';import{gardenIcon}from'../../../garden-art.js';
export function illustration(asset){if(asset==='sunflower'||asset==='daisy')return bloomSVG(asset,3);if(asset==='leaf')return gardenIcon('leaf').replace(/^<svg[^>]*>|<\/svg>$/g,'');throw new Error('Ilustración desconocida');}
