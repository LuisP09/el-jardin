export function at(a,b,t){const c={x:(a.x+b.x)/2,y:(a.y+b.y)/2-2},u=1-t;return{x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y}}
