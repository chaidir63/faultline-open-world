import {drive} from './rig-driving.js'
import {settle} from './plate-sliding.js'
import {route} from './road-alignment.js'
import {follow} from './camera.js'
import {load,save} from './save.js'
import {horizon} from './horizon.js'
import {landscape} from './terrain-art.js'
import {faults,navigation} from './faults.js'
import {settlements} from './town-art.js'
import {rig} from './rig-art.js'
import {hud} from './hud.js'
import {engine} from './audio.js'
import {bind,axes} from './input.js'
import {snapshot} from './shots.js'
import {box,gradient} from './paint.js'
const params=new URLSearchParams(location.search),shot=snapshot(params.get('shot')),g=shot||load()
let held=!!shot,last=performance.now(),timer=0
function autosave(){if(!shot)save(g)}
bind(g,()=>{held=false;autosave()});window.addEventListener('pagehide',autosave)
function draw(){
 const path=route(g),objects=[],signs=[]
 horizon(g);landscape(g,objects);faults(g);navigation(g,path);settlements(g,objects,signs)
 objects.sort((a,b)=>a[0]-b[0]).forEach(([,paint])=>paint())
 box(gradient(150,140,'#ffe2b584','#fff0ba00'),0,140,1280,150)
 signs.forEach(fn=>fn());rig(g);hud(g,path)
}
function frame(now){let dt=Math.min(.08,(now-last)/1000);last=now
 if(!held){let moving=!g.overlay&&g.done<12
 if(moving){let [x,y]=axes();g.time+=dt;settle(g,dt);if(!g.slide)drive(g,x,y,dt);follow(g,dt);timer+=dt;if(timer>1){timer=0;autosave()}}
 engine(moving?Math.hypot(g.dx,g.dy):0);draw()}
 requestAnimationFrame(frame)
}
follow(g,5);draw();requestAnimationFrame(frame)
