import {c,box,oval,line,poly,label,cream,ink,gold,red,green,at} from './paint.js'
import {plates,W,H,world} from './plate-world.js'
import {towns,goal} from './towns-and-quests.js'
import {edges,aligned,gate,hub} from './road-alignment.js'
export function mapRect(big){return big?[136,73,1008,574]:[970,20,288,172]}
export function minimap(g,big=false){
 let [x,y,w,h]=mapRect(big),r=big?2:1,point=a=>{let [X,Y]=world(g,a);return [x+w*X/(W*3),y+h*Y/(H*2)]}
 box(ink,x-7,y-7,w+14,h+14,13,'#fff4cd',3)
 plates.forEach(([name,col],p)=>{
 let u=x+p%3*w/3,v=y+Math.floor(p/3)*h/2
 box(col,u+2,v+2,w/3-4,h/2-4,5)
 for(let i=-1;i<=1;i++)oval(i===g.offset[p]?cream:ink,u+(23+10*i)*r,v+11*r,3.6*r,ink,1.5)
 if(big)label(name.toUpperCase(),u+w/3-16,v+23,20,ink,'right')
 })
 for(let [a,b] of edges){let points=[hub(a),gate(a,b),gate(b,a),hub(b)].map(point);line(ink,7*r,...points);line(aligned(g,a,b)?green:red,3.5*r,...points)}
 for(let t of towns){let [u,v]=point(t);if(t===goal(g)){oval(gold,u,v,11*r,ink,2);oval(ink,u,v,8*r)}
 oval(t.shop?gold:cream,u,v,4.4*r,ink,2)
 if(big){box(ink,u-71,v+12,142,29,6);label(t.name+(t.shop?' ⚙':''),u,v+27,19,t.shop?gold:cream)} }
 if(g.pin)oval('#77ffff',...point(g.pin),8*r,ink,2)
 at(...point(g),r,()=>{c.rotate(Math.atan2(g.dy,g.dx||g.facing));poly('#fff',[[14,0],[-10,-10],[-6,0],[-10,10]],ink,3)})
 if(big){label('FAULTLINE     /     '+g.found.length+' OF 9 TOWNS FOUND',640,36,27);label('Gold dots = workshops     •     Click to pin     •     M  Close',640,684,23)}
}
