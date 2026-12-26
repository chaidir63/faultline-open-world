import {distance} from './plate-world.js'
export const towns=[
 ['Highmill',1,790,820,'mill','#e44e2f',true],
 ['Blackcap',0,880,580,'mine','#f39629'],
 ['Red Hook',3,580,775,'crane','#309aa3',true],
 ['Saltmere',4,660,810,'tower','#3689b8'],
 ['Pinewatch',2,560,895,'beacon','#eb4948',true],
 ['Bloom',5,915,650,'steps','#be5475'],
 ['Far Signal',0,345,375,'mast','#8c89e2'],
 ['Goldgrain',1,340,350,'silo','#739a36'],
 ['Polaris',5,380,320,'dome','#5454ab',true]
].map(([name,p,x,y,kind,color,shop],id)=>({name,p,x,y,kind,color,shop,id}))
export const journey=[0,1,2,3,4,5,7,6,8,2,4,1,0]
export const cargo=['Drill bits','Winch cable','Water pump','Beacon lens','Seed vault','Soil survey','Relay coil','Star charts','Lift motor','Rescue kit','Core sample','Grid key']
export const nearTown=g=>towns.find(t=>t.p===g.p&&distance(t,g)<195)
export const goal=g=>towns[journey[g.done+Number(g.active)]]
