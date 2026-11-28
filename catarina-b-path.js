export const SPEEDS=Object.freeze({tranquilo:18,natural:27});
export function lengthOf(points){let sum=0;for(let i=1;i<points.length;i++)sum+=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);return sum}
export function pointAt(points,d){if(!points.length)return null;let left=Math.max(0,d);for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i],n=Math.hypot(b.x-a.x,b.y-a.y);if(n&&left<=n){let t=left/n;return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90}}left-=n}return {...points.at(-1),angle:points.length>1?Math.atan2(points.at(-1).y-points.at(-2).y,points.at(-1).x-points.at(-2).x)*180/Math.PI+90:0}}
export function svgPath(points){return points.map((p,i)=>`${i?'L':'M'} ${p.x.toFixed(3)} ${p.y.toFixed(3)}`).join(' ')}
