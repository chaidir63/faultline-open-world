import {buttons} from './hud.js'
import {mapRect} from './minimap.js'
import {unproject} from './camera.js'
import {W,H,local,fresh} from './plate-world.js'
import {ignite} from './audio.js'
import {interact} from './quest-loop.js'
import {buy} from './upgrades.js'
import {slide} from './plate-sliding.js'
export const keys=new Set()
export function action(g,k){
 if(k==='r'){
 if(g.overlay==='reset'||g.done===12){for(let f in g)delete g[f];Object.assign(g,fresh());keys.clear()}
 else g.overlay='reset';return}
 if(g.done===12)return
 if(k==='v')g.reduced=!g.reduced
 if(k==='Escape'){g.overlay=null;return}
 if(k==='m'||k==='p'){let mode=k==='m'?'map':'pause';g.overlay=g.overlay===mode?null:mode;return}
 if(g.overlay||g.slide)return
 if(k==='x')g.pin=null
 if(k==='e')interact(g)
 if(['1','2','3'].includes(k))buy(g,+k-1)
 if(['i','j','l','k'].includes(k))slide(g,'ij'.includes(k)?-1:1)
}
export function bind(g,changed){
 window.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;e.preventDefault();if(e.repeat)return;ignite();let k=e.key.length===1?e.key.toLowerCase():e.key;keys.add(k);action(g,e.shiftKey&&'wasd'.includes(k)?('wa'.includes(k)?'j':'l'):k);changed()})
 window.addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));window.addEventListener('blur',()=>keys.clear())
 const canvas=document.querySelector('canvas');canvas.onpointerdown=e=>{
 ignite();let rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*1280/rect.width,y=(e.clientY-rect.top)*720/rect.height
 let b=buttons.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)
 if(b)action(g,b.action)
 else if(g.overlay==='map'){let [u,v,w,h]=mapRect(true);if(x>=u&&x<u+w&&y>=v&&y<v+h){g.pin=local(g,(x-u)*3*W/w,(y-v)*2*H/h);g.overlay=null}}
 else if(!g.overlay&&g.done<12&&y>175)g.pin=local(g,...unproject(x,y));changed()
 }
}
export function axes(){let down=(a,b)=>Number(keys.has(a)||keys.has(b));return keys.has('Shift')?[0,0]:[down('d','ArrowRight')-down('a','ArrowLeft'),down('s','ArrowDown')-down('w','ArrowUp')]}
