import {at,box,line,poly,oval,label,ink,cream,gold,gradient,c} from './paint.js'
import {world} from './plate-world.js'
import {project} from './camera.js'
import {towns,goal} from './towns-and-quests.js'
const wood='#653d36',wall='#ffe3a1',shade='#be754d',metal='#355061'
function cottage(color){
 box(shade,-40,-48,86,47,0,wood,3);poly(wall,[[-40,0],[-40,-48],[-16,-78],[11,-48],[11,0]])
 box(wood,20,-85,10,27);poly(color,[[-18,-82],[25,-82],[57,-42],[5,-42]],wood,3);line(wood,8,[-49,-42],[-18,-82],[9,-43]);line(cream,3,[-48,-45],[-18,-83],[27,-83]);box(wood,-28,-32,19,32);box(metal,20,-34,15,19,0,wall,3);oval(wood,-17,-53,6)
}
function lattice(h,w){for(let side of [-1,1]){line(wood,9,[w*side,0],[w*.52*side,-h]);line(wood,5,[w*side,0],[-w*.72*side,-h/2],[w*.52*side,-h])}}
function landmark(t,time){let col=t.color
 switch(t.kind){
 case 'mill':case 'beacon':{
 poly(wall,[[-53,0],[-29,-159],[31,-159],[54,0]],wood,4);poly(shade,[[14,-159],[31,-159],[54,0],[22,0]])
 if(t.kind==='beacon'){for(let i=0;i<3;i++)box(col,-48+i*7,-42-i*49,96-i*14,23);box(ink,-43,-169,86,11);box(gold,-30,-208,60,39,0,wood,6);oval('#fffdb3',0,-188,15);poly('#ffff995e',[[0,-198],[236,-244],[236,-170],[0,-182]])}
 let y=t.kind==='mill'?-157:-209;poly(col,[[-51,y],[0,y-43],[51,y]],wood,4);box(wood,-12,-43,25,43,7)
 if(t.kind==='mill')at(0,-141,1,()=>{c.rotate(time*.31);for(let i=0;i<4;i++){c.rotate(Math.PI/2);line(wood,8,[0,0],[0,-117]);poly(cream,[[0,-33],[0,-119],[27,-116],[14,-33]],wood,3);for(let j=0;j<4;j++)line(shade,2,[1,-48-18*j],[15+j*3,-48-j*18])}oval(col,0,0,13,wood,4)})
 break}
 case 'tower':lattice(111,47);box(col,-62,-195,124,93,9,wood,5);box('#80dada',-47,-184,16,72);for(let y of [-175,-119])box(metal,-66,y,132,8);poly(col,[[-76,-193],[0,-237],[76,-193]],wood,5);poly(cream,[[0,-166],[-14,-145],[-9,-134],[8,-134],[14,-145]]);break
 case 'mine':lattice(166,63);line(wood,15,[0,-156],[122,0]);box(metal,-56,-180,112,25);oval(col,0,-176,44,wood,6);for(let i=0;i<6;i++)line(wood,5,[0,-176],[40*Math.cos(i*1.047),-176+40*Math.sin(i*1.047)]);break
 case 'crane':lattice(150,40);line(wood,10,[-85,-159],[0,-218],[158,-159]);box(gold,-93,-172,260,21,0,wood,5);box(col,-40,-155,70,52,0,wood,4);line(ink,4,[124,-151],[124,-75]);box(shade,97,-82,54,39,0,wood,4);break
 case 'mast':lattice(205,45);line(col,10,[0,-190],[0,-267]);for(let j=0;j<3;j++)box(cream,-45+j*6,-147-j*33,90-j*12,10);oval('#ff563d',0,-267,12);break
 case 'silo':for(let j=-1;j<=1;j++){let y=-153+Math.abs(j)*29;box(wall,j*56-28,y,56,-y,3,wood,3);poly(col,[[j*56-36,y],[j*56,y-46],[j*56+36,y]],wood,4);box(shade,j*56+9,y+5,14,-y-6)}break
 case 'steps':for(let j=0;j<7;j++){let w=110-j*12;box(j%2?shade:wall,-w,-21*j-21,w*2,21,1,wood,3)}box(col,-36,-200,72,56);box(wood,-51,-207,102,17);box(ink,-12,-180,25,35);break
 case 'dome':oval(col,0,-93,85,85,wood,5);line(ink,34,[8,-122],[89,-205]);line('#82bfdb',12,[6,-134],[78,-206]);box(wall,-93,-95,186,95,4,wood,5);for(let i=-2;i<=2;i++)box(metal,i*34-9,-70,18,50)
 }
}
function garage(){box('#a74f32',-87,-102,174,102,2,wood,5);box(ink,-61,-72,122,72);for(let i=0;i<3;i++)box('#637783',-56,-70+11*i,112,7);box(gold,-98,-132,196,50,6,ink,6);label('WORKSHOP',0,-105,29,ink);for(let i of [-1,1]){box(gold,i*72-7,-73,14,70);for(let j=0;j<4;j++)line(ink,7,[i*72-6,-70+j*17],[i*72+6,-61+j*17])}}
export function settlements(g,objects,signs){
 for(let t of towns){let [X,Y]=world(g,t),[x,y,s]=project(X,Y);if(s<.2||s>1.75||x< -200||x>1480)continue
 let target=t===goal(g),z=Math.min(1.22,s*1.18)
 objects.push([Y,()=>at(x,y,z,()=>{
 oval('#341c3752',20,0,197,32);at(-120,-27,.94,()=>cottage(t.color));at(130,-27,.77,()=>cottage(t.color));landmark(t,g.time);at(-81,13,.72,()=>cottage(t.color));at(113,9,t.shop?.86:.91,()=>t.shop?garage():cottage(t.color))
 })]);if(x<58||x>1222||y>625||s<.31&&!target)continue
 signs.push(()=>at(x,y+28,Math.max(.82,Math.min(1.06,s*1.42)),()=>{
 let w=t.name.length*14+33;box(target?gold:ink,-w/2,-20,w,39,7,target?ink:cream,3);label(t.name,0,1,24,target?ink:cream)
 if(target){poly(gold,[[-14,21],[14,21],[0,37]],ink,3)}
 }))
 }
}
