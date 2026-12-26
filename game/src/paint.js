export const c=document.querySelector('canvas').getContext('2d'),ink='#142534',cream='#fff6d6',gold='#ffce39',green='#50ffb0',red='#ff5146'
c.lineJoin='round';c.lineCap='round'
export function poly(fill,pts,stroke,w=1){c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
export function line(color,w,...pts){poly(null,pts,color,w)}
export function oval(color,x,y,a,b=a,stroke,w=1){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
export function box(color,x,y,w,h,r=0,stroke,l=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}}
export function label(t,x,y,size,col=cream,align='center',limit=1300){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font='900 '+size+'px Arial, sans-serif';c.fillText(t,x,y,limit)}
export function gradient(y,h,...colors){let v=c.createLinearGradient(0,y,0,y+h);colors.forEach((a,i)=>v.addColorStop(i/(colors.length-1),a));return v}
export function at(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
export function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
