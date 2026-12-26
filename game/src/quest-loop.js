import {nearTown,goal,journey,towns} from './towns-and-quests.js'
import {notify} from './plate-world.js'
import {sound} from './audio.js'
import {buy} from './upgrades.js'
export function interact(g){
 const t=nearTown(g)
 if(t!==goal(g)){
  if(t?.shop&&g.mods.includes(false))return buy(g,g.mods.indexOf(false))
  return notify(g,'Head to '+goal(g).name)
 }
 g.pin=null
 if(!g.active){g.active=true;sound('start');return notify(g,'Quest accepted  •  '+goal(g).name)}
 const pay=4+2*Number(g.mods[2]);g.gears+=pay;g.done++;g.active=false;sound('finish');notify(g,'Connected!   +'+pay+' gears')
 // An aftershock displaces the next destination if it was already level.
 if(g.done<12){let p=towns[journey[g.done+1]].p
  if(g.offset[p]===g.offset[g.p])g.offset[p]=g.offset[p]===1?-1:1
 }
}
