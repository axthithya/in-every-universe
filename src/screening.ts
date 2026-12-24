import { Pixels, seed, type Point } from './pixels'
import { person, pine } from './montage'

function moon(p:Pixels){
  for(let i=5;i>0;i--){
    const radius=31+i*i*2
    p.alpha(.075,()=>p.oval(240,69,radius,radius,6))
  }
  p.oval(240,69,30,30,7)
  p.oval(242,67,28,28,8)
  for(const [x,y,r] of [[225,59,7],[230,54,5],[237,52,3],[221,66,5],[226,76,3],[250,79,8],[255,74,5],[241,82,4],[251,55,3],[259,64,2]]){
    p.oval(x,y,r,r*.8,7)
  }
}

function peaks(p:Pixels){
  const ridge:Point[]=[[0,112],[41,83],[77,109],[121,72],[174,117],[198,103],[240,132],[288,100],[312,111],[361,65],[396,98],[421,86],[480,114]]
  p.poly([...ridge,[480,156],[0,156]],4)
  for(let i=1;i<ridge.length-1;i+=2){
    const [x,y]=ridge[i]
    const [left,base]=ridge[i-1]
    const [right,bottom]=ridge[i+1]
    const sign=x<240?1:-1
    p.poly([[x,y],[sign>0?left:right,sign>0?base:bottom],[x-sign*5,y+24],[x-sign*9,y+19]],3)
    p.poly([[x,y],[x+(right-x)*.39,y+(bottom-y)*.39],[x+6,y+9],[x+3,y+12],[x-1,y+5],[x-8,y+14],[x-6,y+9],[x+(left-x)*.45,y+(base-y)*.45]],6)
    p.line([x,y],[x+sign*9,y+9],7)
  }
  for(let layer=0;layer<2;layer++){
    for(let x=0;x<480;x+=3){
      const y=140+layer*10-Math.abs(x-240)*.2+Math.sin(x*.04+layer*4)*9
      p.box(x,y,3,156-y,3-layer)
      if(layer)pine(p,x,y+3,4+seed(x)*10,2)
    }
  }
}

function lakeshore(p:Pixels,t:number){
  p.box(0,155,480,57,3)
  for(let i=0;i<46;i++){
    const x=seed(i+99)*480,y=154-seed(i+7)*8
    p.box(x,y,7,155-y,2)
    p.poly([[x-1,y],[x+3,y-4],[x+8,y]],1)
    p.box(x+1,y+1,2,1,5+i%3)
    for(let j=0;j<4;j++)p.box(x+Math.sin(t*2+i+j)*j,156+j*2+seed(i)*3,3+j,1,5-j%3)
  }
  for(let i=0;i<180;i++){
    const depth=seed(i+36)
    const x=240+(seed(i+91)-.5)*(58+depth*62)
    const wave=Math.sin(t*2.5+depth*31+i)
    p.box(x+wave*4,155+depth*42,3+seed(i)*12,1,Math.abs(x-240)<17?7+Math.round(wave):4+i%3)
  }
  for(const side of [-1,1]){
    for(let i=0;i<19;i++){
      const x=240+side*(102+i*8)
      pine(p,x,198-i,26+i*3+seed(i+side)*27,2)
      pine(p,x+4,216,18+i*5+seed(i+side*3)*38,1)
    }
    for(const offset of [180,228])pine(p,240+side*offset,221,offset-49,0)
  }
}

export function screening(p:Pixels,t:number){
  p.box(0,0,480,270,1)
  for(let i=0;i<12;i++){
    p.alpha(.09,()=>p.box(0,16+i*10,480,150-i*10,4))
  }
  for(let i=0;i<430;i++){
    const x=seed(i)*480,y=seed(i+419)*145
    const shine=.62+.38*Math.sin(t*(1+seed(i))+i)
    p.alpha(shine,()=>{
      if(i%32===0){
        p.box(x-2,y,5,1,5)
        p.box(x,y-2,1,5,5)
      }
      p.box(x,y,1,1,5+i%4)
    })
  }
  moon(p)
  for(let i=0;i<8;i++){
    const x=165+i*22+Math.sin(t*.21+i)*10
    const y=78+i%3*6
    p.alpha(.7,()=>p.box(x-18,y,29+seed(i)*37,1+i%2,5))
  }
  for(const side of [-1,1]){
    const x=240+side*54,y=50-side*15
    const ray=4+Math.sin(t*1.8+side)*1.5
    p.alpha(.15,()=>p.oval(x,y,ray*2,ray*2,5))
    p.box(x-ray,y,ray*2+1,1,7)
    p.box(x,y-ray,1,ray*2+1,7)
    p.box(x-1,y-1,3,3,8)
  }
  const flight=t%9
  if(flight<2)p.alpha(Math.sin(flight*Math.PI/2),()=>{
    const x=410-flight*66,y=8+flight*30
    for(let i=0;i<42;i++)p.box(x+i,y-i*.38,1,1,8-Math.floor(i/7))
  })
  peaks(p)
  lakeshore(p,t)
  p.poly([[0,175],[105,202],[172,194],[214,188],[266,188],[345,198],[480,177],[480,270],[0,270]],0)
  for(let i=0;i<190;i++){
    const x=seed(i)*480,y=192+Math.abs(x-240)*.06+seed(i+33)*15
    const h=seed(i+22)*(Math.abs(x-240)<55?5:16)
    p.line([x,y],[x+Math.sin(t*2+x*.08)*2,y-h],i%5?1:2)
  }
  person(p,206,127,0,1.65,1,{motion:t*2})
  person(p,274,124,1,1.73,-1,{motion:t*2+.9})
}
