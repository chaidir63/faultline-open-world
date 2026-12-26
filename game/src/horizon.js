import {poly,oval,box,line,gradient,random} from './paint.js'
import {scroll} from './camera.js'
export function horizon(g){
 box(gradient(0,210,'#499dc4','#ffdeb0','#fff0bd'),0,0,1280,300)
 oval('#ffdf9588',800,79,90);oval('#fff6bf',800,79,55)
 let rng=random(315)
 for(let i=0;i<25;i++){
 let x=rng()*1500-100-scroll()*.02,y=25+rng()*75;for(let j=0;j<4;j++)oval('#fff5da8a',x+j*22,y-j*3,30+rng()*52,2+rng()*6)
 }
 for(let j=0;j<3;j++){
 let col=['#cb9d93','#9d8490','#647689'][j]
 for(let i=0;i<42;i++){
 let x=i*48-420-scroll()*(.025+j*.033),y=85+j*29+rng()*38-Math.pow(rng(),4)*56,w=24+rng()*77
 poly(col,[[x-62,220],[x-14,y+22],[x,y+19],[x+3,y+2],[x+w*.7,y-2],[x+w*.77,y+17],[x+w,y+20],[x+w+40,220]])
 poly('#ffe1b331',[[x+4,y+2],[x+w*.26,y],[x+w*.2,y+38],[x-10,y+60]])
 if(i%6===1)for(let k=0;k<3;k++)line(col,3,[x+9*k+8,y+2],[x+9*k+8,y-26+k*7])
 }}
 for(let i=0;i<6;i++){let x=578+i*27+Math.sin(i)*25+g.time%40*2,y=58+Math.sin(i*7+1)*13;line('#514251',2,[x-6,y-2],[x,y+1],[x+5,y-3])}
 box(gradient(177,540,'#ffdda6','#6cc3cb','#23758b','#164361'),0,177,1280,550)
 for(let i=0;i<180;i++)box('#ffffda56',rng()*1280,rng()*540+180,8+rng()*74,1+rng()*3)
}
