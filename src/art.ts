import { Pixels } from './pixels'
import { cut, loadCue, shotAt } from './prologue'
import { ease, prologueEnd, wrappedStart } from './timeline'
import { renderChapterTwo } from './chapter-two-art'
import { beats } from './chapter-two'
import { dance, riding, skate, sunrise } from './montage'
import { arena, loadPortal, split } from './places'
import { approach, crossing, expansion, titleSky } from './space'
import { renderWrapped } from './wrapped-package'

export function createRenderer(canvas: HTMLCanvasElement,textCanvas:HTMLCanvasElement) {
  const p = new Pixels(canvas)
  const text=textCanvas.getContext('2d')!
  text.setTransform(textCanvas.width/480,0,0,textCanvas.height/270,0,0)
  const shade=(amount:number,tone=0)=>p.alpha(amount,()=>p.box(0,0,480,270,tone))
  const worlds={riding,dance,skate,sunrise}
  const outgoing=document.createElement('canvas')
  outgoing.width=480
  outgoing.height=270
  const back=new Pixels(outgoing)
  const earlier={dance:riding,skate:dance,sunrise:skate,crossing:sunrise}
  function blendWorld(shot:keyof typeof earlier,s:number,m:number){
    const span=shot==='crossing'?.8:.48
    if(s>=span)return
    // Sample the outgoing world from film time so a seek reproduces the same overlap.
    earlier[shot](back,5+s,m)
    const q=ease(s/span)
    if(!m||shot==='crossing'){
      p.alpha(1-q,()=>p.ctx.drawImage(outgoing,0,0))
      return
    }
    // Pass a foreground tree, ballroom column or streetlight between worlds.
    const x=Math.round(532-584*q)
    const visible=Math.min(480,x)
    if(visible>0)p.ctx.drawImage(outgoing,0,0,visible,270,0,0,visible,270)
    p.box(x-8,0,17,270,1)
    if(shot==='dance'){
      for(let i=0;i<6;i++){
        const y=i*55-32
        p.poly([[x,y],[x-41,y+59],[x,y+43],[x+41,y+68]],1)
      }
    }else if(shot==='skate'){
      p.box(x-12,0,24,270,2)
      p.box(x-9,0,2,270,4)
      p.box(x-17,0,34,37,1);p.box(x-17,232,34,38,1)
    }else{
      p.box(x-6,0,2,270,4)
      p.box(x-14,195,28,75,1)
    }
  }
  let hadPhoneText=true

  return (t: number,reduced:boolean) => {
    const m=Number(!reduced)
    const shot=shotAt(t)
    const s=t-cut[shot]
    p.box(0,0,480,270,0)
    if(hadPhoneText)text.clearRect(0,0,480,270)
    hadPhoneText=false
    if(t>=wrappedStart) {
      renderWrapped(p,t-wrappedStart,reduced)
      return
    }
    if(t>=prologueEnd+2) {
      hadPhoneText=t>=prologueEnd+beats.phone-2&&t<prologueEnd+beats.field
      renderChapterTwo(p,text,t-prologueEnd,reduced)
      return
    }

    switch(shot) {
      case 'dialogue':
      case 'approach':
        approach(p,t,m)
        shade(ease((t-cut.riding+.4)/.4))
        break
      case 'riding':
      case 'dance':
      case 'skate':
      case 'sunrise':
        if(shot==='riding'){
          riding(p,s,m)
          shade(1-ease(s/.25))
        }else{
          worlds[shot](p,s,m)
          blendWorld(shot,s,m)
        }
        break
      case 'crossing':
        crossing(p,s,m)
        blendWorld(shot,s,m)
        shade(ease((s-8.1)/.4),4)
        break
      case 'lands':
        split(p,s,m,false)
        shade(Math.max((1-ease(s/.53))*.8,ease((s-4.82)/.18)*.85),4)
        break
      case 'rooms':
        split(p,s,m,true)
        shade((1-ease(s/.36))*.75,4)
        if(t>=loadCue.appear) loadPortal(p,t,m)
        break
      case 'arena':
        const rush=ease((s-4.5)/1.48)*m
        p.frame(()=>arena(p,s,m),-240*rush,-157*rush,1+rush)
        shade(ease((s-5.69)/.31)*(reduced?.35:.84),7)
        break
      case 'expansion':
        expansion(p,s,m)
        shade((1-ease(s/.48))*(reduced?.36:1),7)
        break
      case 'blackout':
        break
      case 'title':
        titleSky(p,s,m)
        shade(ease((t-prologueEnd)/2))
        break
    }
    if(t>=cut.blackout-.65&&t<cut.blackout) shade(ease((t-cut.blackout+.65)/.65))
  }
}
