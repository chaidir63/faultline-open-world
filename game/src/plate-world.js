export const W=1440,H=1280,step=155
export const plates=[
 ['Basalt','#847995','#5d5578'],['Sand','#f1bb64','#cc8249'],['Pine','#83bb78','#377e64'],
 ['Clay','#e48654','#ac4c39'],['Salt','#efdec0','#bfa896'],['Moss','#bdcf62','#6c993f']
]
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function fresh(){return {p:4,x:700,y:300,dx:0,dy:0,facing:1,offset:[0,1,0,-1,0,0],done:0,active:false,gears:0,mods:[false,false,false],found:[],time:0,cool:0,shake:0,particles:[],message:'',ttl:0}}
// Local coordinates ride the plate. Only the outer apron stretches into the fixed fault.
export function shift(g,p){let s=g.slide;return step*(s?.p===p?s.from+s.dir*s.ease:g.offset[p])}
function warp(t,max,d){return t+d*clamp(Math.min(t,max-t)/240,0,1)}
export function world(g,{p,x,y}){let d=shift(g,p);return [p%3*W+warp(x,W,d),Math.floor(p/3)*H+warp(y,H,d)]}
export function local(g,X,Y){
 const p=clamp(Math.floor(X/W),0,2)+3*clamp(Math.floor(Y/H),0,1),d=shift(g,p)
 function undo(t,m){return clamp(t<240+d?t*240/(240+d):t>m-240+d?m-(m-t)*240/(240-d):t-d,0,m)}
 return {p,x:undo(X-p%3*W,W),y:undo(Y-Math.floor(p/3)*H,H)}
}
export function notify(g,message){g.message=message;g.ttl=2.3}
