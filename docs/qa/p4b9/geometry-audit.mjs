// Deterministic geometry only; not a runtime/FPS benchmark.
import {PATH_SLOTS,walkPath,walkFrames} from '../../../clear-wings-core.js';
import {plantArt} from '../../../clear-wings.js';
import {writeFileSync} from 'node:fs';
const positions=[{x:55,y:375},...PATH_SLOTS.map(p=>({x:p.x+45,y:p.y+35}))];
const bounds={minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity};
let routes=0,maxHeadingStep=0;
for(const from of positions)for(const to of positions){
 for(const point of walkPath(from,to)){
  bounds.minX=Math.min(bounds.minX,point.x);bounds.maxX=Math.max(bounds.maxX,point.x);
  bounds.minY=Math.min(bounds.minY,point.y);bounds.maxY=Math.max(bounds.maxY,point.y);
  if(point.x<30||point.x>560||point.y<35||point.y>395)throw Error('Path outside scene');
 }
 for(const angle of [-180,-90,0,90,180]){
  const angles=walkFrames(from,to,angle).frames.map(f=>Number(f.transform.split('rotate(')[1].split('deg')[0]));
  for(let i=1;i<angles.length;i++)maxHeadingStep=Math.max(maxHeadingStep,Math.abs(angles[i]-angles[i-1]));
 }
 routes++;
}
if(maxHeadingStep>120)throw Error('Unexpected heading discontinuity');
const plants=Object.fromEntries(['sunflower','daisy','leaf','sprig','lavender','clover','wildflower'].map(id=>[id,{openingTags:plantArt(id).split('<').filter(s=>s&&s[0]!=='/').length}]));
writeFileSync(new URL('./geometry-audit.json',import.meta.url),JSON.stringify({routes,sampledOrientations:routes*5,bounds,maxHeadingStep,plants,limits:'Pure defined slot/HOME geometry; not runtime motion, DOM count or Android measurement. Tags include wrapper; mounted profile measures real nodes.'},null,2));
console.log({routes,bounds,maxHeadingStep});
