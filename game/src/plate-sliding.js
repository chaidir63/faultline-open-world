import {edges,aligned} from './road-alignment.js'
import {notify,world} from './plate-world.js'
import {sound} from './audio.js'
export function dust(g,n,force=1){let [x,y]=world(g,g);for(let i=0;i<n;i++){
 const a=Math.random()*6.28,v=Math.random()*210*force
 g.particles.push({x:x-g.facing*82,y:y+30,vx:Math.cos(a)*v-120*g.facing,vy:Math.sin(a)*v,life:1,r:7+Math.random()*28})
}}
export function slide(g,dir){
 if(g.slide||g.cool>0)return
 if(Math.abs(g.offset[g.p]+dir)>1)return notify(g,'At limit  •  slide the other way')
 g.slide={p:g.p,from:g.offset[g.p],dir,t:0,ease:0};g.dx=g.dy=0;g.shake=.75;dust(g,32,2);sound('slide');g.ttl=0
}
export function settle(g,dt){
 g.cool=Math.max(0,g.cool-dt);g.shake=Math.max(0,g.shake-dt*1.5);g.ttl-=dt
 for(let a of g.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt*1.35}
 g.particles=g.particles.filter(a=>a.life>0)
 let s=g.slide;if(!s)return
 s.t=Math.min(1,s.t+dt/(g.mods[1]?.35:.65));s.ease=s.t*s.t*(3-2*s.t)
 if(s.t===1){g.offset[s.p]+=s.dir;g.slide=null;g.cool=g.mods[1]?.08:.45;g.shake=.55;sound('clunk');dust(g,16)
 if(edges.some(e=>e.includes(g.p)&&aligned(g,...e))){sound('align');notify(g,'Road aligned')} }
}
