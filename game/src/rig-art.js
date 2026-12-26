import {at,c,poly,box,oval,line,label,gradient,cream,gold,ink} from './paint.js'
import {project} from './camera.js'
import {world} from './plate-world.js'
const steel='#476075',orange='#e46a18',yellow='#ffbd1a',light='#fff480',black='#111a2a'
function bolt(x,y,r){oval(black,x,y,r);oval('#81969a',x,y,r*.72);oval(ink,x,y,r*.42);oval(cream,x-2,y-3,r*.18)}
function tread(t){
 box(black,-124,-47,241,62,28,ink,5);box(steel,-119,-40,232,49,24);box(black,-112,-37,217,43,20)
 for(let i=0;i<14;i++){let x=-107+((i*15+t)%210+210)%210;box('#5a6571',x,7,10,8,2);box(ink,x,-49,11,9)}
 for(let i=0;i<5;i++){let x=-88+i*43;oval(steel,x,-16,19);oval(i%2?ink:orange,x,-16,14);bolt(x,-16,10)}
}
function driver(time){
 poly('#e73921',[[-36,-122],[-96,-129+Math.sin(time*9)*6],[-85,-118],[-110,-111],[-45,-107]],ink,3)
 box('#158e98',-48,-121,48,54,15,ink,5);line(ink,14,[-27,-111],[-10,-93],[15,-101]);line('#48cabb',8,[-27,-111],[-10,-93],[15,-101]);line(ink,6,[9,-113],[24,-88]);oval('#ffca89',15,-101,7,7,ink,3)
 oval('#fcaf63',-26,-139,24,24,ink,4);box('#aa3a23',-54,-140,25,26,10,ink,3);box(ink,-34,-145,35,17,7);box('#76e9df',-19,-142,16,10,4);line(cream,3,[-14,-135],[-10,-141]);oval(yellow,-30,-154,26,18,ink,4);box(yellow,-59,-157,65,10,5,ink,4);line(light,4,[-43,-164],[-27,-168]);bolt(-47,-137,10)
}
function chassis(g){
 // Hydraulic boom with two pivot joints and a striped counterweight.
 line(black,24,[-109,-69],[-132,-166],[-77,-207],[51,-157]);line(orange,16,[-109,-69],[-132,-166],[-77,-207],[51,-157]);line(yellow,10,[-115,-88],[-135,-167],[-78,-210],[51,-160]);line(ink,11,[-119,-107],[-69,-201]);line('#c6d5ce',6,[-119,-107],[-69,-201]);line(ink,9,[-48,-181],[27,-151]);line('#ced5c6',4,[-48,-181],[27,-151]);bolt(-131,-166,13);bolt(-77,-207,14);bolt(51,-158,12);line(ink,4,[51,-148],[51,-131],[43,-127],[51,-120],[58,-124])
 box(ink,-94,-146,16,69,3);box(steel,-91,-140,6,39);box(black,-100,-149,26,10,3);box(steel,-77,-112,73,49,6,ink,5)
 driver(g.time)
 poly(orange,[[-127,-91],[54,-91],[103,-77],[116,-29],[-118,-29]],black,5)
 poly(yellow,[[-125,-92],[48,-92],[72,-78],[71,-41],[-121,-41]],black,4)
 poly(light,[[-126,-92],[-103,-101],[75,-101],[124,-81],[69,-78],[50,-89]])
 poly(steel,[[67,-79],[124,-81],[132,-41],[71,-37]],black,5)
 for(let j=0;j<4;j++)line(black,4,[82,-70+j*8],[115,-71+j*8])
 box(black,-115,-79,62,31,4);for(let j=0;j<4;j++)line(steel,6,[-104+j*13,-72],[-109+j*13,-55]);at(-23,-62,1,()=>{c.scale(g.facing,1);label('06',0,0,32,ink)})
 for(let j=0;j<3;j++)poly(ink,[[6+j*17,-79],[17+j*17,-79],[31+j*17,-49],[20+j*17,-49]])
 box(ink,-132,-47,252,13,4);box(orange,-133,-49,196,8,3)
 for(let x of [77,122]){c.shadowColor='#fff983';c.shadowBlur=18;oval(light,x,-74,10,10,black,3);oval('#fff',x,-74,6);c.shadowBlur=0}
 line(ink,20,[88,-29],[157,-44]);line('#abbcbb',11,[88,-29],[157,-44]);poly(orange,[[144,-65],[167,-71],[187,-7],[146,2]],ink,5);poly(yellow,[[139,-61],[150,-65],[159,-9],[121,-6]],ink,4);bolt(143,-35,9)
 box('#e9472a',-131,-80,12,22,4,ink,3)
}
export function rig(g){
 for(let p of g.particles){let [x,y,s]=project(p.x,p.y);if(s<=0||s>3)continue;c.globalAlpha=p.life*.86;oval('#ffe7b1',x,y-75*(1-p.life),p.r*s*(1.8-p.life));c.globalAlpha=1}
 const [x,y,s]=project(...world(g,g)),speed=Math.hypot(g.dx,g.dy)
 at(x,y,.94*s,()=>{
 c.scale(g.facing,1);c.transform(1,-g.facing*0+Math.max(-.13,Math.min(.13,g.dy*.00044)),0,1,0,0)
 oval('#2b163676',15,1,167,32);poly('#fff59659',[[87,-74],[300,-42],[252,4],[86,-67]])
 at(32,-37,.87,()=>tread(g.time*speed));at(0,-14+Math.sin(g.time*23)*Math.min(3,speed*.01),1,()=>chassis(g));tread(g.time*speed)
 })
}
