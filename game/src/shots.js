import {fresh} from './plate-world.js'
import {slide,settle} from './plate-sliding.js'
import {interact} from './quest-loop.js'
import {buy} from './upgrades.js'
export function snapshot(name){
 let g=fresh();g.time=3;g.active=true;g.found=[0,1,2,3];g.gears=12;g.done=3;g.mods[0]=true
 switch(name){
 case 'cover':Object.assign(g,{x:929,y:562,offset:[0,1,0,-1,-1,0]});slide(g,1);settle(g,.29);break
 case 'quest':Object.assign(g,{p:3,x:706,y:905,active:false,done:2,gears:7,found:[0,1,2],facing:-1});interact(g);break
 case 'crossing':Object.assign(g,{p:5,x:340,y:26,dy:-282,done:9,offset:[1,0,0,0,1,0],found:[0,1,2,3,4,5,6,7,8],gears:27,mods:[true,true,true]});break
 case 'workshop':Object.assign(g,{p:1,x:675,y:965,done:6,gears:21,offset:[1,0,0,-1,0,0],found:[0,1,2,3,4,5,7]});buy(g,1);break
 default:return null
 }return g
}
