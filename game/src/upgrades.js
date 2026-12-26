import {nearTown} from './towns-and-quests.js'
import {notify} from './plate-world.js'
import {sound} from './audio.js'
export const upgrades=[['Engine',4,'+35% speed'],['Power',6,'Quick slide'],['Ram',8,'+2 per job']]
export function buy(g,i){
 const [name,cost,effect]=upgrades[i]
 if(!nearTown(g)?.shop)return notify(g,'Find a workshop on the map')
 if(g.mods[i])return notify(g,name+' already fitted')
 if(g.gears<cost)return notify(g,'Need '+cost+' gears')
 g.gears-=cost;g.mods[i]=true;sound('fit');notify(g,name+' fitted  •  '+effect)
}
