import { Pixels, gold, seed, mix, type Point } from './pixels'
import { clamp, ease } from './timeline'
import { cut, motifStart } from './prologue'

const stars=Array.from({length:190},(_,i)=>({
  x:seed(i+50)*480,y:seed(i+591)*270,depth:1+i%3,bright:i%19===0,
}))

export function star(p: Pixels,x:number,y:number,size=1,intensity=1) {
  p.alpha(intensity,()=>{
    p.box(x-size*4,y,size*9,size,gold.ember)
    p.box(x,y-size*4,size,size*9,gold.ember)
    p.box(x-size*2,y,size*5,size,gold.ray)
    p.box(x,y-size*2,size,size*5,gold.ray)
    p.box(x,y,size,size,gold.core)
  })
}

function field(p: Pixels,t:number,scale:number,brightness=1) {
  p.alpha(brightness,()=>stars.forEach(({x,y,depth,bright},i)=>{
    const sx=240+(x-240)*scale+t*depth*.7
    const sy=135+(y-135)*scale
    if(sx<0||sx>=480||sy<0||sy>=270) return
    p.box(sx,sy,bright?2:1,1,depth+1)
    if(bright)p.alpha(.5+.5*Math.sin(t*1.8+i),()=>{
      p.box(sx,sy-2,1,5,5)
      p.box(sx-2,sy,5,1,6)
      p.box(sx,sy,1,1,8)
    })
  }))
}

function makePlanet() {
  const canvas=document.createElement('canvas')
  canvas.width=160;canvas.height=160
  const p=new Pixels(canvas)
  p.oval(80,80,77,77,3)
  const ctx=p.ctx
  ctx.save();ctx.beginPath();ctx.arc(80.5,80.5,76,0,Math.PI*2);ctx.clip()
  p.poly([[0,12],[45,7],[78,23],[106,17],[110,35],[130,50],[118,71],[100,76],[94,98],[73,112],[51,101],[43,79],[25,78],[3,64]],4)
  p.poly([[26,27],[45,25],[55,15],[72,23],[70,39],[88,44],[92,51],[81,56],[86,73],[76,83],[62,79],[58,71],[43,66],[43,55],[31,49]],6)
  p.poly([[65,83],[82,81],[91,90],[105,95],[98,110],[90,115],[85,130],[73,140],[72,124],[66,113],[70,101]],5)
  p.poly([[101,17],[119,13],[141,22],[155,42],[143,54],[135,44],[118,41],[112,31]],5)
  p.poly([[111,61],[128,60],[138,69],[141,84],[151,92],[137,99],[129,90],[121,89],[115,76]],4)
  p.poly([[15,80],[36,90],[38,103],[59,113],[64,128],[77,143],[68,158],[26,157],[7,137]],2)
  p.poly([[102,90],[119,93],[127,108],[153,111],[161,136],[126,160],[94,160],[98,143],[110,126]],2)
  const ribbons: Point[][]=[
    [[6,34],[27,29],[58,30],[70,25],[105,26],[111,30],[78,33],[66,36],[31,34],[15,38]],
    [[11,51],[39,46],[57,49],[78,45],[101,47],[115,45],[135,51],[110,52],[96,51],[65,54],[36,52]],
    [[19,75],[37,72],[52,75],[82,71],[96,75],[116,76],[107,79],[88,78],[73,80],[42,79]],
    [[38,104],[63,104],[79,108],[106,104],[116,108],[92,112],[75,112],[54,109]],
    [[59,130],[84,132],[103,126],[124,128],[108,132],[89,136],[75,136]],
  ]
  for(const [i,points] of ribbons.entries()) p.alpha(.37,()=>p.poly(points,i<2?8:6))
  for(let i=0;i<165;i++){
    const x=seed(i+52)*152+4,y=seed(i+54)*147+4
    p.alpha(.33,()=>p.box(Math.round(x/2)*2,Math.round(y/2)*2,i%4===0?4:1,1,i%3===0?7:3))
  }
  ctx.restore()
  for(let angle=3.65;angle<5.73;angle+=.012) {
    p.box(80+77*Math.cos(angle),80+77*Math.sin(angle),1,1,7)
  }
  // The backing canvas is opaque. Mask its corners on the finished texture.
  const texture=document.createElement('canvas')
  texture.width=texture.height=160
  const output=texture.getContext('2d')!
  output.drawImage(canvas,0,0)
  const image=output.getImageData(0,0,160,160)
  for(let y=0;y<160;y++)for(let x=0;x<160;x++){
    if((x-80)**2+(y-80)**2>78**2) image.data[(y*160+x)*4+3]=0
  }
  output.putImageData(image,0,0)
  return texture
}

const planetTexture=makePlanet()
function planet(p: Pixels,x:number,y:number,r:number) {
  if(r<2) return
  p.ctx.drawImage(planetTexture,Math.round(x-r),Math.round(y-r),Math.round(r*2),Math.round(r*2))
}

export function approachCamera(t:number,m:number) {
  const s=t-cut.approach
  const zoom=ease((s-4.7)/3.2)*m
  return {x:mix(126,240,zoom),y:mix(133,135,zoom),r:mix(49,139,zoom),zoom}
}

export function approach(p: Pixels,t:number,m:number) {
  const s=t-cut.approach
  const {x,y,r,zoom}=approachCamera(t,m)
  // Keep the reading area clear as the first few stars appear at the margins.
  if(s<2)p.alpha(.54*ease((t-2)/7)*(1-ease((s+1)/3)),()=>{
    for(const {x,y,depth} of stars){
      if(x<65||x>370||y<28||y>241)p.box(x,y+Math.sin(x+t*.35)*3*m,1,1,depth+1)
    }
  })
  field(p,Math.max(0,s)*m,1+.3*zoom,ease((s+.7)/2.6))
  p.alpha(ease((s+1.2)/2.8),()=>planet(p,x,y,r))

  function flight(at:number,index:number): Point {
    const progress=ease((at+.42-index*.26)/4.8)
    const camera=ease((at-4.7)/3.2)*m
    const radius=mix(49,139,camera)
    const bend=Math.sin(progress*Math.PI)*(index===0?-37:33)*m
    return [
      mix(index===0?410:377,mix(126,240,camera)+radius*(index===0?.49:.23),progress),
      mix(index===0?146:181,mix(133,135,camera)+radius*(index===0?-.16:.22),progress)+bend,
    ]
  }

  for(const index of [0,1]) {
    const age=t-motifStart-index*.28
    if(age<0) continue
    const [sx,sy]=flight(s,index)
    const brightness=ease(age/.48)*(.9+.1*Math.cos(age*4*m+index))
    if(m && age<2.45) {
      for(let j=0;j<8;j++) {
        const life=(age-j*.085)/1.65
        if(life<=0 || life>=1) continue
        const angle=seed(j+index*19)*Math.PI*2
        const reach=4+life*(11+seed(j+28)*18)
        p.alpha((1-life)*.9,()=>p.box(sx+Math.cos(angle)*reach,sy+Math.sin(angle)*reach,j%3===0?2:1,1,j%3===0?gold.core:gold.ray))
      }
    }
    if(m && s>0 && s<5) {
      for(let j=24;j>0;j--) {
        const [tx,ty]=flight(s-j*.029,index)
        p.alpha((1-j/25)*.6,()=>p.box(tx,ty,1,1,j<9?gold.ray:gold.trail))
      }
    }
    star(p,sx,sy,1.65,brightness)
  }
}

function crossingPoint(s:number,sign:number,m:number): Point {
  const side=sign===0?-1:1
  if(s<3.2) {
    const enter=ease((s-.55)/2.65)
    return [mix(204,242,enter)+side*mix(148,-51,enter),
      mix(144,133,enter)+side*(mix(21,13,enter)-Math.sin(enter*Math.PI)*21)*m]
  }
  const progress=ease((s-3.2)/4.8)
  const centerX=mix(242,311,progress),centerY=mix(133,122,progress)
  const radius=mix(74,7,progress)
  const phase=(-.26+progress*2.52*m)*Math.PI+sign*Math.PI
  const landing=ease((s-6.55)/1.1)
  const zoom=ease((s-6)/2.5)*m
  const earthRadius=mix(40,174,zoom)
  const offset=sign===0?1:-1
  const targetX=mix(311,240,zoom)+offset*(10+.13*earthRadius)
  const targetY=mix(123,130,zoom)+offset*.07*earthRadius
  return [
    mix(centerX+radius*Math.cos(phase),targetX,landing),
    mix(centerY+radius*.25*Math.sin(phase),targetY,landing),
  ]
}

export function crossing(p: Pixels,s:number,m:number) {
  const zoom=ease((s-6)/2.5)
  field(p,s*m,1+.25*zoom*m,.55*ease((s-.8)/2))
  p.alpha(ease((s-5.15)/1.65),()=>planet(p,mix(311,240,zoom*m),mix(123,130,zoom*m),mix(40,174,zoom*m)))
  for(const side of [0,1]) {
    if(m) for(let i=70;i>=1;i--){
      const [x,y]=crossingPoint(s-i*.021,side,m)
      p.alpha(ease((s-.55)/.75)*(1-i/71)*.92,()=>p.box(x,y,i<12?2:1,1,i<13?gold.ray:i<30?gold.trail:gold.ember))
    }
    const [x,y]=crossingPoint(s,side,m)
    star(p,x,y,1.45,ease((s-.45)/.65)*(1-ease((s-7.65)/.6)))
  }
}

const dust=Array.from({length:275},(_,i)=>{
  const radius=.07+Math.sqrt(seed(i+23))*.96
  const angle=(i%3)*Math.PI*2/3 + radius*5.45 +(seed(i+37)-.5)*(.34+radius*.62)
  return { radius,angle,tone:radius<.36?4+i%3:2+i%3 }
})
function galaxy(p:Pixels,x:number,y:number,r:number,tilt:number,time:number,m:number,featured=false) {
  const c=Math.cos(tilt),s=Math.sin(tilt),rotation=time*.19*m
  const point=(a:number,b:number): Point=>[x+a*c-b*s,y+a*s+b*c]
  for(const {radius,angle,tone} of dust) {
    const [px,py]=point(Math.cos(angle+rotation)*r*radius,Math.sin(angle+rotation)*r*radius*.42)
    if(px<0||px>=480||py<0||py>=270)continue
    p.box(px,py,featured&&radius<.48?2:1,1,tone+1)
  }
  for(let i=0;i<3;i++){
    const start=rotation+i*Math.PI*2/3
    for(let j=0;j<64;j++){
      const radius=j/80,theta=start+radius*5.45
      const [px,py]=point(Math.cos(theta)*radius*r,Math.sin(theta)*radius*r*.42)
      p.box(px,py,j<18?2:1,1,7-Math.floor(j/14))
    }
  }
  p.oval(x,y,Math.max(2,r*.035),Math.max(1,r*.016),7)
  p.box(x-1,y,3,1,8)
  for(let i=0;i<2;i++) {
    const angle=rotation*2+i*Math.PI+.6
    const [px,py]=point(Math.cos(angle)*r*.77,Math.sin(angle)*r*.34)
    star(p,px,py,featured?1.55:1.12,.8+.19*Math.sin(time*2.4*m+i))
  }
}

const islands = [
  [244,127,70,-.21],[78,94,38,.32],[391,81,42,-.42],
  [123,191,34,-.24],[378,186,34,.39],[222,65,27,.35],
  [442,145,22,.35],[40,143,20,-.46],
] as const
export function expansion(p: Pixels,s:number,m:number) {
  const pull=ease(s/3.8),far=ease((s-3.35)/5.8)
  field(p,-s*m,1.9-.9*pull*m,.35+.55*pull)
  p.alpha(ease((s-2)/2.6),()=>{
    for(const [i,[x,y,r,tilt]] of islands.entries()){
      const visibility=i===0?1:ease((s-4.2-i*.09)/2.6)
      const stretch=m?mix(4.2,1,far):1
      p.alpha(visibility,()=>galaxy(p,244+(x-244)*stretch,127+(y-127)*stretch,r*stretch,tilt,s+i*.7,m,i===0))
    }
  })
  p.alpha(1-ease((s-2.2)/1.5),()=>{
    planet(p,240,131,mix(178,11,pull))
    star(p,240-30*(1-pull),130-10*(1-pull),1)
    star(p,240+30*(1-pull),132+10*(1-pull),1)
  })
}

export function titleSky(p: Pixels,s:number,m:number) {
  p.alpha(.43*ease(s/2),()=>{
    field(p,s*m*.18,1,.42)
    galaxy(p,240,134,186,-.34,s-3,m,true)
    galaxy(p,413,70,32,.25,s,m)
  })
  const settle=ease(s/2.5)
  for(const side of [-1,1]){
    const x=240+side*(175+55*(1-settle)*m)
    const y=116-side*(48+22*(1-settle)*m+Math.sin(s)*2*m)
    const extent=ease((s-.45)/2.8)
    p.alpha(.52*extent,()=>{
      let previous:Point=[x,y]
      for(let i=1;i<=44;i++){
        const u=i/44*extent
        const next:Point=[x-side*166*u,y-side*(117*u-79*u*u)]
        p.line(previous,next,3)
        if(i%11===0)p.box(next[0],next[1],2,2,6)
        previous=next
      }
    })
    star(p,x,y,1,ease(s/.8)*(.72+.19*Math.sin(s*2+side)*m))
  }
}
