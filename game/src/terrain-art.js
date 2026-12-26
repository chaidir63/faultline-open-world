import {c,poly,oval,box,line,gradient,at,random,ink,cream} from './paint.js'
import {W,H,plates,world} from './plate-world.js'
import {project,visible,unproject} from './camera.js'
import {roads} from './road-alignment.js'
import {towns} from './towns-and-quests.js'
const scatter=plates.map((_,p)=>{const rand=random(811+p);return Array.from({length:990},(_,i)=>({p,x:rand()*W,y:rand()*H,size:.45+rand(),kind:i%12,angle:rand()}))})
export function groundPoint(g,a){return project(...world(g,a))}
// Clip ground-space geometry at the camera's near plane before projection.
export function surface(points,color){
 let near=unproject(0,850)[1],out=[]
 for(let i=0;i<points.length;i++){
  let [x,y]=points[i],[u,v]=points[(i+1)%points.length]
  if(y<=near)out.push(project(x,y))
  if((v<=near)!==(y<=near))out.push(project(x+(u-x)*(near-y)/(v-y),near))
 }
 if(out.length)poly(color,out)
}
export function strip(a,b,width,color){let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,x=dy/l*width,y=-dx/l*width
 surface([[a[0]+x,a[1]+y],[b[0]+x,b[1]+y],[b[0]-x,b[1]-y],[a[0]-x,a[1]-y]],color)}
function river(g,p){let points=[]
 for(let y=0;y<=H;y+=40)points.push(world(g,{p,x:(p%3===2?840:545)+Math.sin(y*Math.PI/320)*54,y}))
 for(let [w,col] of [[92,'#73433665'],[82,'#ffefbd'],[73,'#3dbfc4'],[55,'#198faa'],[34,'#177fa2']])for(let i=1;i<points.length;i++){
 let [x,y]=points[i-1],[u,v]=points[i];surface([[x-w,y-1],[x+w,y-1],[u+w,v+1],[u-w,v+1]],col)
 }
 for(let [i,[x,y]] of points.entries())if(visible(x,y)){let [u,v,s]=project(x,y);oval('#dcfff3ad',u+Math.sin(i*33)*50*s,v,14*s,s*2)}
}
function highways(g){
 for(let [width,col] of [[85,'#65403255'],[76,'#ffe4ae'],[67,'#694d49'],[62,'#52515a'],[42,'#585760']])for(let path of roads){
 let pts=path.map(t=>world(g,t));for(let j=1;j<pts.length;j++)strip(pts[j-1],pts[j],width,col)
 for(let [x,y] of pts.slice(0,-1))if(visible(x,y)){let [u,v,s]=project(x,y);oval(col,u,v,width*s,width*s*s*.58)}
 }
 for(let path of roads)for(let j=1;j<path.length;j++){
 let a=world(g,path[j-1]),b=world(g,path[j]),n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/55),f=t=>a.map((x,i)=>x+(b[i]-x)*t/n)
 for(let i=0;i<n;i++)strip(f(i),f(i+.5),3,'#ffe6a7')
 }
}
export function landscape(g,objects){
 plates.forEach(([,base,dark],p)=>{
 let x=p%3*W,y=p<3?0:H
 surface([[x,y],[x+W,y],[x+W,y+H],[x,y+H]],base)
 for(let a of scatter[p]){
 let [X,Y]=world(g,a);if(!visible(X,Y))continue
 let [u,v,s]=project(X,Y),r=s*a.size
 if(a.kind<3){let b=r*72;poly(dark+'26',[[u-b,v],[u-b*.6,v-13*r],[u+b,v-7*r],[u+b*.4,v+13*r]])}
 if(a.kind===3&&p===4)for(let k=0;k<6;k++){let rad=k*1.047;line('#fffbde92',2*s,[u+50*s*Math.cos(rad),v+24*s*Math.sin(rad)],[u+50*s*Math.cos(rad+1.047),v+24*s*Math.sin(rad+1.047)])}
 if(a.kind>=4){oval(dark+'95',u,v,8*r,2*r);oval('#fff0be91',u-r*5,v-r*2,r*5,r)}
 if(a.kind>1||a.x<75||a.y<66||a.x>W-75||a.y>H-66)continue
 if(Math.abs(a.x-(p%3===2?840:545)-Math.sin(a.y*Math.PI/320)*54)<100||towns.some(t=>t.p===p&&Math.hypot(a.x-t.x,a.y-t.y)<165))continue
 let blocked=roads.some(path=>path[0].p===p&&path.slice(1).some((b,i)=>{let h=path[i],dx=b.x-h.x,dy=b.y-h.y,k=Math.max(0,Math.min(1,((a.x-h.x)*dx+(a.y-h.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(a.x-h.x-dx*k,a.y-h.y-dy*k)<109}))
 if(!blocked)objects.push([Y,()=>at(u,v,r,()=>feature(p,a.angle))])
 }
 river(g,p)
 });highways(g)
}
function feature(p,a){
 oval('#41273342',14,2,36,10)
 if((p===2||p===5)&&a>.17){
 box('#563936',-5,-44,10,44)
 for(let i=0;i<3;i++){let y=-14-i*25,w=42-i*8;poly(['#155053','#17655a','#297d58'][i],[[-w,y],[0,y-72],[w,y],[8,y+9]]);poly(p===5?'#acd449':'#6aae59',[[-w,y],[0,y-72],[-4,y-14],[-17,y-17]])}
 }else if((p===1||p===3)&&a>.64){
 line('#37694b',13,[0,0],[0,-70]);line('#37694b',9,[-23,-47],[-23,-26],[16,-26],[16,-55]);line('#9bba57',4,[-3,-4],[-3,-69]);oval('#f76147',15,-58,6)
 }else if(a>.34){let h=(p===4?57:27)*(1+a),l=p===4?'#fffcdf':'#e29963',m=p===4?'#aedada':'#93534b';if(p===0){l='#a5a8ba';m='#58516a'}
 poly(m,[[-31,0],[-20,-h*.81],[3,-h],[25,-h*.74],[35,-5],[12,5]]);poly(l,[[-31,0],[-20,-h*.81],[3,-h],[0,-7]]);poly('#362e474d',[[0,-7],[25,-h*.74],[35,-5],[12,5]])
 }else for(let i=-3;i<=3;i++)poly(i%2?'#9f733b':'#edd15d',[[0,0],[i*8,-33+Math.abs(i)*5],[i*4,2]])
}
