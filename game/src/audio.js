let ctx,motor,volume
export function ignite(){
 if(ctx){if(ctx.state==='suspended')ctx.resume();return}
 if(!window.AudioContext)return
 ctx=new AudioContext();motor=ctx.createOscillator();volume=ctx.createGain();volume.gain.value=0
 motor.type='triangle';motor.connect(volume).connect(ctx.destination);motor.start()
}
export function engine(speed){if(!ctx)return;motor.frequency.setTargetAtTime(42+speed*.14,ctx.currentTime,.07);volume.gain.setTargetAtTime(Math.min(.06,speed*.0002),ctx.currentTime,.06)}
export function sound(event){
 if(!ctx)return
 const notes={slide:[64,53,44,38],clunk:[95,52],align:[490,735],start:[350,525],finish:[440,550,660,880],fit:[120,320,640]}[event]
 notes.forEach((f,i)=>{let o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*.095;o.type=f<150?'sawtooth':'sine';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f<150?30:f,t+.24);v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.09,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+.31)})
}
