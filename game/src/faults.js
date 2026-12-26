import {poly,box,c,line,oval,random,at,red,green,cream,ink,gold,label} from './paint.js'
import {world,W,H} from './plate-world.js'
import {edges,aligned,gate} from './road-alignment.js'
import {project,visible} from './camera.js'
import {surface,strip} from './terrain-art.js'
function fissure(x,y,vertical,length,seed){
 let rand=random(seed),points=[]
 for(let i=0;i<=length;i+=20)points.push([i,rand()*31-15,rand()*25+33])
 const pos=(i,d)=>vertical?[x+d,y+i]:[x+i,y+d]
 for(let [factor,col] of [[1.43,'#7e363577'],[1.16,'#ffb453'],[1.03,'#692d38'],[.81,'#311e32'],[.54,'#170f29'],[.28,'#e74330'],[.15,'#ff9a39'],[.057,'#fff280']]){
 for(let j=1;j<points.length;j++){
 let [i,d,r]=points[j-1],[k,e,s]=points[j];surface([pos(i-1,d-r*factor),pos(k+1,e-s*factor),pos(k+1,e+s*factor),pos(i-1,d+r*factor)],col)
 }}
 for(let [i,d,r] of points){if(rand()>.26)continue
 let a=rand()>.5?1:-1,start=pos(i,d+a*r*.34),mid=pos(i+29,d+a*68),end=pos(i+16,d+a*127)
 surface([start,mid,end,pos(i+16,d+a*74),pos(i-16,d+a*r*.53)],'#622e3b');strip(start,mid,2,'#ff9732')
 }
}
export function faults(g){
 fissure(0,H,false,W*3,92);fissure(W,0,true,2*H,42);fissure(2*W,0,true,2*H,123)
 for(let [a,b] of edges){
 const ok=aligned(g,a,b),vertical=b-a===3,col=ok?green:red
 for(let [p,q] of [[a,b],[b,a]]){
 const [X,Y]=world(g,gate(p,q)),dir=Math.sign(p-q)
 if(!visible(X,Y))continue
 let f=(u,v)=>vertical?[X+u,Y+v*dir]:[X+v*dir,Y+u]
 let start=ok?0:55
 strip(f(0,start),f(0,145),79,ink);strip(f(0,start),f(0,145),66,'#454655')
 for(let i=start;i<145;i+=21)strip(f(0,i),f(0,i+6),63,'#787681')
 c.shadowBlur=16;c.shadowColor=col
 for(let side of [-69,69])strip(f(side,start),f(side,146),6,col)
 strip(f(0,start),f(0,start+10),80,col);c.shadowBlur=0
 for(let side of [-74,74]){
 let [x,y,s]=project(...f(side,start+9));if(s<=0)continue
 at(x,y,s,()=>{box(ink,-8,-40,16,43,3);box(col,-9,-39,18,14,3);box(cream,-6,-38,12,4);box(col,-7,-13,14,6)})}
 const [x,y,s]=project(...f(0,98));if(s<=0)continue
 at(x,y,Math.max(.65,s),()=>{
 if(ok){for(let k of [-8,9])line(green,8,[-26,k+6],[0,k-6],[26,k+6])}
 else{box('#701d2b',-49,-20,98,40,6,red,4);let d=Math.sign(g.offset[q]-g.offset[p])||1
 line(cream,6,[-30*d,0],[30*d,0]);line(cream,6,[17*d,-11],[30*d,0],[17*d,11])}
 })
 }
 }
}
export function navigation(g,route){
 const pts=route.points.map(a=>world(g,a)),col=g.pin?'#7cffff':gold
 let phase=g.time*40%47
 for(let i=1;i<pts.length;i++){
 let [x,y]=pts[i-1],[u,v]=pts[i],n=Math.hypot(u-x,v-y)
 let f=t=>[x+(u-x)*t/n,y+(v-y)*t/n]
 for(let j=phase;j<n;j+=47){let a=f(j),b=f(Math.min(n,j+27));strip(a,b,8,'#553126a8');strip(a,b,5,col)}
 phase=(phase-n%47+47)%47
 }
 let [x,y,s]=project(...pts.at(-1));if(s>0&&s<2){oval('#ffdd422e',x,y,s*151,s*s*65,col,5);oval('#ffffff00',x,y,s*137,s*s*57,cream,2)}
}
