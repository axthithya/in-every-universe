import { Pixels,mix,seed } from './pixels'
import { clamp,ease } from './timeline'
import { attacks,championshipAt,emojiAt,fractureAt,quietAt,ratSigns,rounds,winnerAt } from './cussing-cues'
import { person } from './montage'
import { drawIcon } from './wrapped-icons'

const typeCache=new Map<string,HTMLCanvasElement>()
function type(p:Pixels,label:string,x:number,y:number,size:number,tone='#f4f4f4'){
  const key=label+tone
  let tile=typeCache.get(key)
  if(!tile){
    tile=document.createElement('canvas')
    const ink=tile.getContext('2d')!
    ink.font='800 28px system-ui'
    tile.width=Math.ceil(ink.measureText(label).width)+4
    tile.height=38
    ink.font='800 28px system-ui'
    ink.lineWidth=3;ink.strokeStyle='#080808';ink.fillStyle=tone
    ink.strokeText(label,2,29);ink.fillText(label,2,29)
    typeCache.set(key,tile)
  }
  const w=tile.width*size/28,h=tile.height*size/28
  p.ctx.drawImage(tile,Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h))
}
function angel(p:Pixels,x:number,y:number,scale:number,phase:number,coronation=0,reach=0){
  p.frame(()=>{
    for(const side of [-1,1]){
      const tip=14+Math.sin(phase)*4
      for(let i=0;i<4;i++){
        const w=26-i*3, y=-tip+i*5
        p.poly([[side*5,-3],[side*w,y],[side*(w-3),y+6],[side*6,9]],7-i%2)
        p.line([side*8,i*2],[side*(w-1),y+1],8)
      }
    }
    person(p,0,-17,0,.86,-1,{
      motion:phase,near:[12+9*reach,18+5*reach],far:[-11,19],feet:[[-4,35],[5,36]],
    })
    p.alpha(1-coronation,()=>{
      const y=-21+Math.sin(phase*.6)
      p.oval(0,y,10,3,8);p.oval(0,y,7,1,1)
      p.box(-7,y-4,1,5,8)
    })
    if(coronation>0){
      const top=-16-(1-coronation)*26
      p.poly([[-7,top],[-8,top-8],[-4,top-4],[0,top-11],[4,top-4],[8,top-8],[7,top]],8)
      p.box(-6,top,12,1,4)
      p.oval(0,top-4,2,2,5);p.box(0,top-5,1,2,8)
    }
  },x,y,scale)
}
function challenger(p:Pixels,x:number,y:number,phase:number,reach=0){
  const sway=Math.sin(phase)
  p.frame(()=>{
    p.line([-5,-14],[-17,-11+sway*2],5,2)
    p.line([-17,-11+sway*2],[-22,-17+sway*2],5,2)
    for(const side of [-1,1]){
      p.oval(side*6,-36,4,4,6)
      p.oval(side*6,-36,2,2,3)
    }
    person(p,0,-38,1,1,1,{motion:phase,near:[12+10*reach,17+sway+8*reach],far:[-8,22],feet:[[-6,36],[6,36]]})
  },x,y,1.23)
}

export function rat(p:Pixels,x:number,y:number,s:number,step:number,tall=false){
  p.frame(()=>{
    const h=tall?21:10
    p.line([-8,-3],[-16,-2-step],5,2);p.line([-16,-2-step],[-21,-8-step],5)
    p.line([-21,-8-step],[-24,-7-step*2],6)
    p.oval(-3,-6,10,6,5)
    p.oval(-5,-8,6,3,6);p.oval(-7,-5,5,4,5)
    p.box(1,-h,6,h-3,6)
    p.oval(5,-h,7,5,7);p.oval(2,-h-5,3,3,6)
    p.oval(2,-h-5,2,2,4);p.box(1,-h-7,3,1,7)
    p.oval(9,-h+2,4,2,8)
    p.box(6,-h-2,3,3,1);p.box(6,-h-2,1,1,8)
    p.box(12,-h,2,2,3)
    p.line([10,-h+2],[15,-h+3],6)
    p.line([9,-h+3],[13,-h+5],6)
    p.box(-8+step,0,5,2,7);p.box(3-step,0,4,2,7)

  },x,y,s)
}
function fork(p:Pixels,x:number,y:number,s:number,vertical=false){
  p.frame(()=>{
    if(vertical){
      p.box(-2,-28,4,34,7);p.box(-8,3,16,4,8)
      for(let i=0;i<4;i++)p.box(-8+i*5,5,2,13,8)
    }else{
      p.box(-9,-1,32,3,7);p.box(-12,-7,4,14,8)
      for(let i=0;i<4;i++)p.box(-21,-7+i*4,11,2,8)
    }
  },x,y,s)
}
function donkey(p:Pixels,x:number,y:number){
  p.oval(x,y,22,11,5)
  p.box(x-17,y+5,5,15,6);p.box(x+11,y+5,5,15,6)
  p.line([x+18,y-3],[x+30,y-10],6,2)
  p.oval(x-20,y-8,10,8,7);p.oval(x-27,y-4,8,5,6)
  p.box(x-24,y-24,4,13,7);p.box(x-17,y-27,4,14,6)
  p.box(x-23,y-11,2,2,1)
}
const trophyBlocks=[
      [-15,-21,30,3,8],[-12,-18,24,6,7],[-10,-12,20,5,8],[-7,-7,14,4,7],
      [-2,-4,4,10,6],[-9,6,18,4,7],[-13,10,26,4,5],
      [-18,-17,5,8,6],[13,-17,5,8,6],[-15,-10,5,3,6],[10,-10,5,3,6],
    ] as const
function trophy(p:Pixels,x:number,y:number,s:number,breakup:number,m:number){
  const burst=Math.sin(breakup*Math.PI)*m
  for(const [i,[a,b,w,h,c]] of trophyBlocks.entries()){
    if(burst<.001){
      p.box(x+a*s,y+b*s,w*s,h*s,c)
      continue
    }
    for(let u=0;u<w;u+=2)for(let v=0;v<h;v+=2){
      const key=i*1000+u*31+v
      const dx=(a+u)*3+seed(key)*54-27
      const dy=(b+v)*1.4+seed(key+9)*65-35
      p.box(x+(a+u)*s+dx*burst,y+(b+v)*s+dy*burst,
        Math.min(2,w-u)*s,Math.min(2,h-v)*s,c)
    }
  }
}
function flag(p:Pixels,x:number,y:number){
  p.line([x,y+21],[x,y],6)
  p.poly([[x,y],[x+15,y+3],[x+15,y+11],[x,y+8]],8)
}
function sparks(p:Pixels,x:number,y:number,age:number,m:number,count=13){
  if(age<0||age>.5)return
  p.alpha(1-age*2,()=>{
    for(let i=0;i<count;i++){
      const a=i*2.4,r=4+ease(age/.42)*(25+seed(i)*24)*m
      const dx=Math.cos(a),dy=Math.sin(a)*.75
      const tail=r-Math.min(r,12*(1-age*2))*m
      p.line([x+dx*tail,y+dy*tail],[x+dx*r,y+dy*r],7+i%2,1+i%2)
    }
  })
}
function arena(p:Pixels){
  p.box(24,13,432,156,4);p.box(27,16,426,150,2);p.box(30,19,420,144,1)
  for(let y=54;y<134;y+=9)p.box(31,y,418,1,2)
  for(const side of [-1,1]){
    const x=240+side*145
    p.alpha(.45,()=>p.poly([[x-11,47],[x+11,47],[x+58,132],[x-58,132]],2))
    for(let i=-2;i<=2;i++)p.box(x+i*6,47,4,2,5)
  }
  p.box(31,132,418,31,2)
  for(let i=-6;i<=6;i++)p.line([240+i*26,132],[240+i*34,162],3)
  for(const y of [132,138,158])p.box(31,y,418,1,3)
  for(const x of [94,378])p.oval(x,142,33,4,1)
  p.box(33,149,414,2,4)
}
function health(p:Pixels,x:number,w:number,value:number,tone:number,y=36){
  p.box(x,y,w,8,5);p.box(x+1,y+1,w-2,6,2);p.box(x+2,y+2,(w-4)*value,4,tone)
}
function roundArt(p:Pixels,t:number,m:number,index:number){
  const cue=rounds[index]
  const elapsed=t-cue.reply
  const hit=index===0?cue.reply+.73:index===1?cue.reply+.95:index===2?cue.reply+1.0:cue.reply+1.55
  const ko=t>=cue.ko
  const builtDamage=clamp((t-hit)/(cue.ko-hit))
  const hp=ko?0:index===0?1-attacks[0].reduce((damage,_,i)=>damage+.164*ease((t-hit-i*.49)/.13),0):1-.93*builtDamage
  const boss=index===3&&elapsed>=0
  const awaitingBoss=index===3&&t<cue.reply
  const freeze=index===2&&elapsed>=3.45&&elapsed<3.78
  const shake=boss&&!ko?Math.sin(elapsed*28)*2*m:0
  arena(p)
  if(!ko||index!==3){
    type(p,'CRIMM',107,27,10)
    health(p,47,120,hp,7)
  }else{
    'CRIMM'.split('').forEach((letter,i)=>p.alpha(1-ease((t-cue.ko)/.48),()=>type(p,letter,89+i*9,27+(t-cue.ko)*(12+i*9)*m,10)))
    sparks(p,102,39,t-cue.ko,m,20)
  }
  if(!awaitingBoss){
    type(p,'CO',373,27,10)
    const width=boss?mix(120,262,ease(elapsed/.42)):120
    health(p,433-width,width,t>=cue.reply-.27&&index!==3?.96:1,8,36+(boss?10*ease(elapsed/.42):0))
    angel(p,378,108+shake+Math.sin(t*3)*3*m,1.54+(boss?.68*ease(elapsed/.65):0),t*5*m)
  }
  const out=ease((t-cue.ko)/.63)*m
  const impact=(t-hit)%(index===0?.49:.35)
  const recoil=builtDamage>0&&!ko?-Math.sin(Math.PI*clamp(impact/.23))*6*m:0
  const push=index===1?(14*ease((elapsed-2.28)/.6)+88*ease((elapsed-3.63)/.42))*m:0
  const dodge=boss&&!ko?Math.sin(elapsed*10)*26*m:0
  const cx=91+recoil+dodge-push-(index===1?37*out:0)
  const cy=101+(index===1?0:62*out)-(freeze?9:0)
  p.alpha(ko?1-out:1,()=>challenger(p,cx-(index===3?45*out:0),cy+35-(freeze?7:0),t*8*m))
  if(ko)sparks(p,94,114,t-cue.ko,m,20)
  if(index>=2&&(ko||boss&&builtDamage>.75))flag(p,cx+13,102)
  if(index===1&&ko)rat(p,81,36,.66,0)
  if(index===2&&ko&&t<cue.ko+.48){
    fork(p,109,111,1.66,true)
    sparks(p,109,126,t-cue.ko,m,22)
  }
  if(t>=cue.attack&&t<cue.reply-.15){
    const u=ease((t-cue.attack)/(cue.reply-cue.attack-.3))
    const x=mix(113,355,m?u:.47)
    type(p,cue.weak,x,88,15)
    if(index===1){
      p.poly([[x-7,111],[x,99],[x+7,111]],7);p.box(x-9,111,18,2,8)
    }
    if(index!==3)sparks(p,356,102,t-(cue.reply-.36),m,4)
  }
  if(elapsed<0||ko)return
  if(index===0){
    attacks[0].forEach((label,i)=>{
      const age=elapsed-i*.49
      if(age<0||age>1.03)return
      type(p,label,mix(339,108,m?ease(age/.78):.56),68+i%3*25+Math.sin(age*10)*5*m,16+i%3*4)
      sparks(p,104,80+i%3*24,age-.73,m)
    })
    if(elapsed>2.75){
      const slam=ease((elapsed-3.04)/.74)
      p.alpha(1-slam,()=>type(p,'DUMMY',121,106,11))
      type(p,'STFU',mix(367,98,m?slam:.7),103,21+18*slam)
    }
  }
  if(index===1){
    ratSigns.forEach((label,i)=>{
      const age=elapsed-i*.27
      if(age<0)return
      const x=mix(432-i%2*18,59+i%5*60,m?ease(age/(1.25+i%3*.2)):.8)
      const y=140-i%3*22-(i===7?16:0)-Math.abs(Math.sin(age*10))*5*m
      rat(p,x,y,i===8?1.14:.82,Math.sin(age*18)*m,i===8)
      p.box(x-1,y-24-(i===8?9:0),1,12,6)
      type(p,label,x,y-29-(i===8?9:0),9)
    })
    if(elapsed<.55)type(p,'RAT',310,78,19)
    if(elapsed>2.28){
      const enter=ease((elapsed-2.28)/.95)
      donkey(p,mix(450,226,m?enter:.85),125)
      if(elapsed<3.22)type(p,'U DONKEY',266,84,18)
    }
    if(elapsed>3.22)type(p,'STUPID LITTLE DONKEY',mix(333,179,m?ease((elapsed-3.22)/.63):.65),106,24)
  }
  if(index===2){
    const broken=ease((elapsed-1.45)/2)
    p.poly([[116,92],[132,92],[130,111],[124,116],[117,109]],6)
    p.line([120,96],[127,95],8,2)
    if(broken>.1)p.line([129,95],[121,107],1,1+broken)
    if(elapsed<.93){
      fork(p,mix(371,133,m?ease(elapsed/.62):.73),100,.82)
      type(p,'FORK OFF',250,76,19)
      sparks(p,134,100,elapsed-.58,m,7)
    }
    if(!freeze){
      for(let i=0;i<24;i++){
        const age=elapsed-.92-i*.065
        if(age<0||age>1.45)continue
        fork(p,mix(i%3?416:42,120,m?ease(age/1.42):.45),62+seed(i+23)*91,.44+seed(i+5)*.42,i%5===0)
      }
      attacks[2].slice(1).forEach((label,i)=>{
        const age=elapsed-1.03-i*.39
        if(age<0||age>.82)return
        type(p,label,mix(349,132,m?ease(age/.8):.53),66+i%3*25,15+i%2*4)
        if(i===4){
          p.oval(182,112,8,11,6)
          p.poly([[177,109],[166,103],[176,115],[188,115],[199,103],[188,109]],7)
          p.box(178,109,2,2,1);p.box(184,109,2,2,1)
        }
      })
    }
    if(elapsed>=3.45)fork(p,109,mix(41,111,ease((elapsed-3.78)/.34)*m),1.66,true)
  }
  if(boss&&elapsed>1.05){
    // Stagger the volleys across three lanes, then clear the stage for one final hit.
    const wave=elapsed-1.05
    for(const [i,label] of attacks[3].entries()){
      const age=wave-i*.255
      if(age<0||age>1.02)continue
      const final=i===10
      const progress=m?ease(age/.86):.55
      const x=mix(final?287:354,final?211:105,progress)
      const y=final?101:72+i%3*29+Math.sin(age*7)*4*m
      const fade=ease(age/.12)*(final?1:1-ease((age-.76)/.26))
      p.alpha(fade,()=>{
        if(age>.69&&i===1)rat(p,x,y,1,Math.sin(age*16)*m)
        else if(age>.69&&i===6)donkey(p,x,y)
        else type(p,label,x,y,final?18+10*progress:17+i%3*2)
      })
      if(!final)sparks(p,107,y,age-.78,m,6)
    }
  }
}

export function cussingArt(p:Pixels,t:number,m:number){
  if(t<rounds[0].start){
    arena(p)
    p.alpha(1-.36*m*(1-ease(Math.abs(t-.22)/.12)),()=>{
      const online=ease((t-.48)/.75)
      health(p,47,120,online,7);health(p,313,120,online,8)
      if(t<.8){
        p.box(154,104,172,5,4);p.box(156,105,168*ease(t/.78),3,8)
      }else{
        type(p,'CRIMM',106,27,10);type(p,'CO',374,27,10)
        challenger(p,91,136,t*5*m);angel(p,378,108,1.54,t*5*m)
        drawIcon(p,'star',110,68,.56+.22*Math.sin(t*8)*m)
        const impact=t-championshipAt
        for(const side of [-1,1]){
          const distance=24+53*(1-ease((impact+.52)/.52))*m
          p.alpha(ease((t-.8)/.2)*ease(-impact/.14),()=>{
            for(let i=0;i<3;i++){
              const x=240+side*(distance+i*12)
              for(const dy of [-10,10])p.line([x+side*7,90+dy],[x,90],8-i,3)
            }
          })
        }
        if(impact>=0){
          p.alpha(ease((rounds[0].start-t)/.22),()=>{
            type(p,'VS',240,90,28+12*(1-ease(impact/.2))*m)
            if(m&&impact<.5)sparks(p,240,90,impact,m,22)
          })
        }
      }
    })
    return
  }
  if(t<winnerAt){
    const index=rounds.findIndex(cue=>t<cue.end)
    roundArt(p,t,m,index)
    return
  }
  const age=t-winnerAt
  const reveal=ease(age/1.15)
  const breakup=ease((t-fractureAt-.15)/1.35)
  const fade=ease((t-emojiAt)/1.05)
  const gesture=ease((t-quietAt-.32)/1.1)
  const cup=mix(240,mix(160,120,gesture),breakup)
  const angelX=mix(370,193,breakup)-gesture*16
  const drop=ease((age-.77)/.42)
  p.alpha(1-breakup,()=>arena(p))
  p.alpha(1-fade,()=>{
    p.alpha(reveal,()=>challenger(p,82,138,t*5*m,gesture))
    angel(p,angelX,104+Math.sin(t*3)*3*m,1.65,t*4*m,reveal,breakup)
    const cupY=mix(103-(1-drop)*98*m,118+gesture*12,breakup)-Math.sin(gesture*Math.PI)*7*m
    p.alpha(drop,()=>trophy(p,cup,cupY,mix(3,.78,breakup),breakup,m))
    sparks(p,240,142,age-1.18,m,26)
    if(t>=fractureAt&&breakup<.04){
      p.line([236,42],[248,62],2,2);p.line([248,62],[233,78],2,2)
      p.line([233,78],[241,93],2,2)
    }
    if(t>quietAt+1.35)drawIcon(p,'star',99,86,.75)
  })
}
