import { Pixels } from './pixels'
import { cut, loadCue, shotAt } from './prologue'
import { ease, prologueEnd, wrappedStart } from './timeline'
import { renderChapterTwo } from './chapter-two-art'
import { dance, riding, skate, sunrise } from './montage'
import { arena, loadPortal, split } from './places'
import { approach, crossing, expansion, titleSky } from './space'

export function createRenderer(canvas: HTMLCanvasElement,textCanvas:HTMLCanvasElement,wrapped?: (p:Pixels,t:number,reduced:boolean)=>void) {
  const p = new Pixels(canvas)
  const text=textCanvas.getContext('2d')!
  text.setTransform(textCanvas.width/480,0,0,textCanvas.height/270,0,0)
  const shade=(amount:number,tone=0)=>p.alpha(amount,()=>p.box(0,0,480,270,tone))
  const worlds={riding,dance,skate,sunrise}

  return (t: number,reduced:boolean) => {
    const m=Number(!reduced)
    const shot=shotAt(t)
    const s=t-cut[shot]
    p.box(0,0,480,270,0)
    text.clearRect(0,0,480,270)
    if(t>=wrappedStart) {
      wrapped?.(p,t-wrappedStart,reduced)
      return
    }
    if(t>=prologueEnd+2) {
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
        worlds[shot](p,s,m)
        shade(Math.max(1-ease(s/.42),ease((s-4.5)/.5)))
        break
      case 'crossing':
        crossing(p,s,m)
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
        arena(p,s,m)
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
