import {W,H,distance} from './plate-world.js'
import {towns,goal} from './towns-and-quests.js'
export const edges=[[0,1],[1,2],[3,4],[4,5],[0,3],[1,4],[2,5]]
export function aligned(g,a,b){return g.offset[a]===g.offset[b]&&![a,b].includes(g.slide?.p)}
export function gate(p,q){let d=q-p;return {p,x:d===1?W:d===-1?0:p%3===2?340:W-340,y:d===3?H:d===-3?0:p<3?585:470}}
export const hub=p=>({p,x:760,y:625})
export function approach(p,q){const a=gate(p,q);return {...a,x:a.x===0?240:a.x===W?W-240:a.x,y:a.y===0?240:a.y===H?H-240:a.y}}
export const roads=[]
for(const [a,b] of edges)for(const [p,q] of [[a,b],[b,a]])roads.push([hub(p),approach(p,q),gate(p,q)])
for(const t of towns)roads.push([hub(t.p),t])
export function onRoad(g){return roads.some(path=>path[0].p===g.p&&path.slice(1).some((b,i)=>{
 const a=path[i],dx=b.x-a.x,dy=b.y-a.y,k=Math.max(0,Math.min(1,((g.x-a.x)*dx+(g.y-a.y)*dy)/(dx*dx+dy*dy)))
 return distance(g,{x:a.x+dx*k,y:a.y+dy*k})<74
}))}
// Search simple paths, trading distance for the number of notches to move.
export function route(g,target=g.pin||goal(g)){
 let cost=Infinity,best
 function walk(a,path,spent){
  if(spent>=cost)return
  if(a.p===target.p){let total=spent+distance(a,target);if(total<cost){cost=total;best=path}return}
  for(const pair of edges){if(!pair.includes(a.p))continue
   let q=pair.find(p=>p!==a.p);if(path.includes(q))continue
   walk(gate(q,a.p),[...path,q],spent+distance(a,gate(a.p,q))+390*Math.abs(g.offset[a.p]-g.offset[q]))
  }
 }
 walk(g,[g.p],0)
 let points=[g]
 for(let i=1;i<best.length;i++){
  let p=best[i-1],q=best[i],a=approach(p,q),b=gate(p,q)
  if(distance(points.at(-1),b)>265)points.push(a)
  points.push(b,gate(q,p))
 }
 points.push(target);return {points,next:best[1],target}
}
