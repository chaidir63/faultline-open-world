import {world,clamp} from './plate-world.js'
const cam={x:0,y:0,base:0}
export function follow(g,dt){
 let [x,y]=world(g,g),k=1-Math.exp(-7*dt),lead=g.reduced?0:1
 cam.x+=(x+lead*(g.facing*94+g.dx*.28)-cam.x)*k
 cam.y+=(y-cam.y)*k
 cam.base+=(496-clamp(g.dy*.52,0,188)*lead-cam.base)*k
 const shake=g.reduced?0:g.shake**2*9
 cam.sx=shake*Math.sin(g.time*76);cam.sy=shake*Math.sin(g.time*91)
}
export function project(x,y){let z=680/(680+cam.y-y);return [640+(x-cam.x)*z+cam.sx,100+(cam.base-100)*z+cam.sy,z]}
export function unproject(x,y){let z=(y-100-cam.sy)/(cam.base-100);return [cam.x+(x-640-cam.sx)/z,cam.y+680-680/z]}
export function visible(x,y){let [u,v,s]=project(x,y);return s>0&&s<2.1&&u>-180&&u<1460&&v<940}
export const scroll=()=>cam.x
