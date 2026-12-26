import {c,box,poly,line,oval,label,ink,cream,gold,green,red,at} from './paint.js'
import {plates,world,distance} from './plate-world.js'
import {project} from './camera.js'
import {minimap} from './minimap.js'
import {towns,goal,journey,nearTown,cargo} from './towns-and-quests.js'
import {upgrades} from './upgrades.js'
export const buttons=[]
function button(x,y,w,h,action){buttons.push({x,y,w,h,action})}
function gear(x,y,r){at(x,y,r,()=>{for(let i=0;i<8;i++){c.rotate(Math.PI/4);box(gold,-.21,-1,.42,.5)}oval(gold,0,0,.8);oval(ink,0,0,.36)})}
function arrow(x,y,d,on){
 at(x,y,1,()=>{c.scale(d,1);poly(on?gold:cream,[[-44,-15],[0,-15],[0,-35],[47,0],[0,35],[0,15],[-44,15]],ink,6);line(on?orange:ink,5,[-25,-7],[-17,0],[-25,7])})
 button(x-50,y-40,100,80,d<0?'j':'l')
}
const orange='#c75319'
export function hud(g,path){
 buttons.length=0
 const t=goal(g),near=nearTown(g),job=towns[journey[Math.min(12,g.done+1)]],shop=near?.shop
 let delta=g.offset[path.next]-g.offset[g.p],sign=delta>0?'L  →':'J  ←'
 box(ink,20,17,476,112,15,cream,3);box(gold,35,30,162,28,5);label('QUEST  '+Math.min(g.done+1,12)+' / 12',116,45,20,ink)
 label((cargo[g.done]||'Network online').toUpperCase(),212,46,19,cream,'left',265)
 label(towns[journey[g.done]].name+'  →  '+job.name,36,83,33,cream,'left',443)
 for(let i=0;i<12;i++)box(i<g.done?green:i===g.done?gold:'#42515c',36+37*i,110,32,7,2)
 let hint=g.pin?'Custom pin   •   X clear':near===t?'E   '+(g.active?'Complete quest':'Accept quest'):delta?'Align road   •   Slide '+sign+'   ×'+Math.abs(delta):'Drive to '+t.name
 if(g.slide)hint='Sliding '+plates[g.p][0]+'   '+(g.slide.dir>0?'→':'←')
 box(ink,22,137,357,46,9);label(hint,39,161,24,gold,'left',324)
 minimap(g);button(962,12,306,188,'m')
 box(ink,986,207,258,40,10);oval(green,1005,227,6);label('Aligned',1018,228,18,cream,'left');oval(red,1111,227,6);label('Sheared',1124,228,18,cream,'left');label('M',1224,228,18,gold)
 let [u,v]=project(...world(g,g));if(g.slide){arrow(u-210,v-25,-1,g.slide.dir===-1);arrow(u+239,v-25,1,g.slide.dir===1)}
 if(g.ttl>0&&!g.slide){box(ink,403,530,474,48,13,cream,2);label(g.message,640,555,24,gold,'center',450)}
 if(near===t){box(gold,447,586,386,55,10,ink,4);label('E    '+(g.active?'Complete quest':'Accept quest'),640,615,28,ink);button(447,586,386,55,'e')}
 box(ink,21,588,365,110,14,cream,3);label(plates[g.p][0].toUpperCase()+'  PLATE',40,615,23,cream,'left');label('OFFSET  '+(g.offset[g.p]>0?'+':'')+g.offset[g.p],367,615,20,gold,'right')
 for(let d of [-1,1]){let x=d<0?36:272;box(Math.abs(g.offset[g.p]+d)>1||g.cool>0?'#73818b':gold,x,640,99,43,7);label(d<0?'←  J':'L  →',x+49,663,27,ink);button(x,640,99,43,d<0?'j':'l')}
 for(let j=-1;j<=1;j++)oval(j===g.offset[g.p]?gold:'#647887',204+j*29,662,10)
 box(ink,895,shop?498:588,363,110+(shop?90:0),15,cream,3)
 gear(929,619,17);label(g.gears+' gears',957,620,25,gold,'left');label(g.done+'/12 linked',1238,620,21,cream,'right')
 if(shop){label('WORKSHOP',915,524,26,gold,'left');label('1 / 2 / 3   Fit',1234,524,20,cream,'right');for(let i=0;i<3;i++){label(upgrades[i][2],962+i*113,560,17,cream,'center',104);label(g.mods[i]?'Fitted':upgrades[i][1]+' gears',962+i*113,582,17,gold)}}
 upgrades.forEach(([name],i)=>{let x=908+i*113;box(g.mods[i]?green:'#3b4d5c',x,645,107,38,7);label((g.mods[i]?'✓ ':shop?(i+1)+' ':'')+name,x+54,665,19,g.mods[i]?ink:cream);button(x,645,107,38,String(i+1))})
 box('#102333e8',398,655,485,43,11);label('WASD Drive   •   J / L Slide   •   M Map   •   P Help',641,677,19,cream,'center',460)
 if(!g.overlay&&g.done<12)return
 buttons.length=0;box('#0c192be8',0,0,1280,720)
 if(g.overlay==='map')return minimap(g,true)
 let win=g.done===12
 label(win?'CONTINENT RECONNECTED':g.overlay==='reset'?'Restart the expedition?':'FAULTLINE   /   PAUSED',640,228,60,gold)
 if(win){label('12 / 12 quests   •   '+g.found.length+' towns found   •   '+g.gears+' gears',640,350,31);label('R   Start again',640,454,27)}
 else if(g.overlay==='reset')label('R   Erase progress and restart      /      Esc   Back',640,370,28)
 else ['WASD or arrows drive. Cross only at green bridges.','J / I or Shift+A / W slides northwest. L / K or Shift+D / S slides southeast.','E takes or finishes a job. Keys 1–3 fit upgrades in workshop towns.','Click to pin a route. X clears it. M opens the map. R restarts.', 'V   Reduced motion '+(g.reduced?'ON':'OFF')+'        •        P    Resume'].forEach((s,i)=>label(s,640,322+54*i,25))
}
