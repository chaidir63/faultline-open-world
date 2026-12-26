import {W,H,clamp,distance,notify} from './plate-world.js'
import {edges,aligned,gate,onRoad} from './road-alignment.js'
import {dust} from './plate-sliding.js'
import {nearTown} from './towns-and-quests.js'
import {sound} from './audio.js'
export function drive(g,x,y,dt){
 const speed=(g.mods[0]?440:326)*(onRoad(g)?1:.72)/Math.max(1,Math.hypot(x,y))
 for(let [k,d] of [['dx',x],['dy',y]])g[k]+=(d*speed-g[k])*(1-Math.exp(-dt*(d?5:9)))
 if(Math.abs(g.dx)>12)g.facing=Math.sign(g.dx)
 g.x+=dt*g.dx;g.y+=dt*g.dy
 let dir=g.x<0?-1:g.x>W?1:g.y<0?-3:g.y>H?3:0
 if(dir){const q=g.p+dir,a=gate(g.p,q)
 if(edges.some(e=>e.includes(g.p)&&e.includes(q))&&aligned(g,g.p,q)&&distance(g,a)<69){
   g.p=q;g.x-=(dir%3)*W;g.y-=Math.trunc(dir/3)*H;sound('align')
 }else{if(Math.abs(dir)===1)g.dx=0;else g.dy=0;g.x=clamp(g.x,0,W);g.y=clamp(g.y,0,H)} }
 if(Math.hypot(g.dx,g.dy)>95&&Math.random()<dt*22)dust(g,1,.3)
 if(g.pin?.p===g.p&&distance(g,g.pin)<70)g.pin=null
 let t=nearTown(g);if(t&&!g.found.includes(t.id)){g.found.push(t.id);g.gears++;notify(g,t.name+' discovered   +1 gear');sound('start')}
}
