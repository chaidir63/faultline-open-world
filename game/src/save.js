import {fresh,notify,W,H} from './plate-world.js'
const key='faultline.1',fields=['x','y','p','offset','done','active','mods','gears','found','facing','reduced']
let blocked=false
function valid(s){return s?.version===1&&Number.isInteger(s.p)&&s.p>=0&&s.p<6&&Number.isFinite(s.x)&&s.x>=0&&s.x<=W&&Number.isFinite(s.y)&&s.y>=0&&s.y<=H&&s.offset?.length===6&&s.offset.every(v=>[-1,0,1].includes(v))&&Number.isInteger(s.done)&&s.done>=0&&s.done<=12&&typeof s.active==='boolean'&&!(s.active&&s.done===12)&&s.mods?.length===3&&s.mods.every(v=>typeof v==='boolean')&&Array.isArray(s.found)&&Number.isInteger(s.gears)&&s.gears>=0&&[-1,1].includes(s.facing)}
export function load(){let g=fresh();for(let k of [key,key+'.bak'])try{
 let s=JSON.parse(localStorage.getItem(k));if(s?.version>1){blocked=true;notify(g,'Newer save protected');break}
 if(valid(s)){for(let f of fields)g[f]=s[f];if(k!==key)notify(g,'Backup restored');break}
 }catch{}return g}
export function save(g){if(blocked||g.slide)return
 try{let s={version:1};for(let f of fields)s[f]=g[f];let text=JSON.stringify(s),prev=localStorage.getItem(key);if(text===prev)return
 try{if(valid(JSON.parse(prev)))localStorage.setItem(key+'.bak',prev)}catch{}
 localStorage.setItem(key,text)}catch{notify(g,'Storage unavailable')}}
