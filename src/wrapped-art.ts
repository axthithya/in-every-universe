import { nicknameArt } from './nicknames'
import { cussingArt } from './cussing-art'
import { Pixels,mix,seed } from './pixels'
import { ease,clamp } from './timeline'
import { wrapped as w,awards } from './wrapped-data'
import { emojiCues,emojiLineupX,nicknameCues,wrappedCuts,wrappedShot,type WrappedShot } from './wrapped-timeline'
import { drawIcon } from './wrapped-icons'
import { arcade,bookSpread,bookshelf,bubble,cabinet,cassette,clock,laptop,moon,phone } from './wrapped-objects'
import { drawPetalParticles, sunflowerHandoff } from './chapter-two-art'
import { chapterTwoLength } from './chapter-two'

const W=480,H=270
const stars=Array.from({length:100},(_,i)=>[seed(i+12)*480,seed(i+92)*186,i%4] as const)
function sky(p:Pixels,t:number,m:number,amount=1){
  p.alpha(amount,()=>{for(const [x,y,c] of stars)p.box(x+Math.sin(y+t*.24*m)*2,y,1,1,c+2)})
}
const wordCache=new Map<string,HTMLCanvasElement>()
function word(p:Pixels,text:string,x:number,y:number,width:number,tone='#d2d2d2'){
  const key=text+tone
  let tile=wordCache.get(key)
  if(!tile){
    tile=document.createElement('canvas')
    tile.width=text.length*15+2;tile.height=27
    const ctx=tile.getContext('2d')!
    ctx.font='bold 24px monospace';ctx.fillStyle=tone
    ctx.fillText(text,1,21)
    wordCache.set(key,tile)
  }
  p.ctx.drawImage(tile,Math.round(x-width/2),Math.round(y),Math.round(width),Math.round(width/tile.width*tile.height))
}
function intro(p:Pixels,t:number,m:number){
  const lift=ease(t/1.05)
  if(lift<1)sunflowerHandoff(p,t,m,1-lift)
  p.alpha(lift,()=>{
    p.box(0,0,W,H,1)
    sky(p,t,m,.68)
  })
  drawPetalParticles(p,chapterTwoLength+t,m)
  // One message splits into two streams, then settles over the incoming devices.
  const gather=ease((t-6.45)/1.15)
  const depart=ease((t-15)/2)
  const appear=ease((t-1.25)/1.5)
  p.alpha(appear*(1-depart),()=>{
    const size=1+(1-gather)*.55
    for(const side of [-1,1]){
      const x=240+side*gather*(28+88*depart)
      const y=84+side*gather*6+m*Math.sin(t*2+side)*2
      if(side===1&&gather===0)continue
      p.frame(()=>bubble(p,-15,-9,30,17,side===1?6:8),x,y,-side*size,size)
      if(!gather)continue
      for(let i=0;i<10;i++){
        const f=(i/10+t*.36*m)%1
        const distance=48+172*f
        const arc=38*Math.sin(f*Math.PI)
        p.alpha(gather*ease(f/.2)*ease((1-f)/.22),()=>{
          const px=240+side*distance,py=84-arc+Math.sin(i*5)*14
          if(i%3===0)bubble(p,px-9,py-5,18,10,4+i%4)
          else p.box(px,py,3,2,5)
        })
      }
    }
  })
}
const covers=['game','moon','planet','clock','star']
function volume(p:Pixels,i:number,x:number,y:number,size:number){
  p.frame(()=>{
    p.box(-28,-39,57,78,3)
    p.box(-26,-37,54,74,7)
    p.box(-26,34,52,1,5)
    p.box(-29,-43,56,75,5)
    p.box(-28,-42,54,73,i%2?2:3)
    p.box(-28,-42,6,73,4)
    p.box(-22,-42,1,73,1)
    for(const h of [-35,21]){
      p.box(-28,h,6,3,6);p.box(-16,h,37,1,5)
    }
    drawIcon(p,covers[i],-14,-28,1.8)
    for(let j=0;j<=i;j++)p.box(1+5*j-i*2.5,11,2,3,7)
    p.poly([[12,32],[18,32],[18,43],[15,40],[12,43]],6)
  },x,y,size)
}
function platforms(p:Pixels,t:number,m:number){
  sky(p,t,m,.46)
  const join=ease((t-4.5)/1.6)
  const bind=ease((t-14.85)/3.15)
  const y=59+15*(1-ease(t/1.1))*m
  p.alpha(1-bind,()=>{
    laptop(p,69-30*bind*m,y,1.12)
    phone(p,328+30*bind*m,y-11,1.2)
  })
  // Both streams feed the same conversation. The final bubble becomes the cover.
  for(const side of [-1,1])for(let i=0;i<6;i++){
    const f=(i/6+t*.39*m)%1
    const gather=bind*m
    const x=240+side*mix(109,12,f)*(1-gather)
    const yy=mix(mix(y+8,80,f)-Math.sin(f*Math.PI)*44,85,gather)
    const media=i%3===0
    p.alpha((1-bind)*ease(f/.18)*ease((1-f)/.23),()=>{
      if(media)drawIcon(p,side>0?'photo':'film',x-6,yy-6,.7)
      else bubble(p,x-7,yy-4,15,7,5+i%3)
    })
  }
  const pulse=Math.sin(t*5)*m
  p.alpha(join*(1-bind),()=>{
    const size=1+.26*bind+pulse*.035
    p.frame(()=>{
      p.oval(0,0,33,33,2)
      p.box(-21,-14,42,28,7);p.box(-24,-11,48,22,7)
      p.poly([[-14,13],[-14,22],[-4,13]],7)
      for(let i=0;i<3;i++){
        const bounce=Math.sin(t*5-i)*2*m
        p.box((i-1)*10-2,-2+bounce,5,5,2)
      }
    },240,85,size)
  })
  p.alpha(bind,()=>volume(p,2,240,85,1.28))
}
function novels(p:Pixels,t:number,m:number){
  sky(p,18+t,m,.46)
  const open=ease((t-7)/1.35)
  const spread=ease(t/3.5)
  for(const i of [0,4,1,3,2]){
    const offset=i-2
    const arrive=i===2?1:ease((t-(Math.abs(offset)===1?.35:1.95)-(i>2?.57:0))/.95)
    const visible=i===2?1-open:arrive*(1-ease((t-6.65)/.85))
    const arc=Math.sin(arrive*Math.PI)*m
    const x=240+offset*78*(m?arrive:1)
    const y=85+Math.abs(offset)*6-arc*25
    p.alpha(visible,()=>{
      p.oval(x,155,30-arc*7,3,2)
      volume(p,i,x,y,i===2?1.28-.13*spread:1)
    })
  }
  if(!open)return
  p.alpha(open,()=>p.frame(()=>{
    p.oval(0,59,133,6,2)
    for(const side of [-1,1]){
      p.frame(()=>{
        p.poly([[0,-39],[111,-52],[119,48],[0,62]],5)
        p.poly([[0,-44],[107,-57],[115,42],[0,57]],7)
        p.poly([[0,-44],[12,-46],[12,55],[0,57]],6)
        for(let i=0;i<9;i++){
          const write=side<0||!m?1:ease((t-7.8-i*.12)/.25)
          const len=(44+seed(i+side*9)*34)*write
          if(!write)continue
          p.line([19,i*9-31],[19+len,i*9-31-len*.12],4,2)
        }
      },0,0,side,1)
    }
    const turn=((t-9)*.65)%1
    if(m&&t>9){
      const w=107*Math.cos(turn*Math.PI),lift=26*Math.sin(turn*Math.PI)
      p.poly([[0,-44],[w,-57-lift],[w,42-lift],[0,57]],turn>.15&&turn<.5?8:7)
      for(let i=0;i<9;i++)p.line([w*.14,i*9-31-lift*.14],[w*.8,i*9-40-lift*.8],5,2)
    }
    p.box(-1,-44,2,100,4)
  },240,93,1-(1-open)*.7*m,1))
}
function emoji(p:Pixels,t:number,m:number){
  const {crimm,co,ban,stamp,end}=emojiCues
  const start=t<crimm?0:t<co?crimm:t<ban?co:ban
  const stop=t<crimm?crimm:t<co?co:t<ban?ban:end
  const age=t-start
  p.alpha(ease(age/.48)*ease((stop-t)/.42),()=>{
    if(t<crimm){
      const entry=ease(age/.92)
      const clash=Math.pow(Math.max(0,Math.cos((age-2.2)*2.5)),5)*entry*m
      p.poly([[0,10],[259,10],[211,167],[0,167]],2)
      p.poly([[267,10],[480,10],[480,167],[219,167]],3)
      for(const side of [-1,1]){
        const x=240+side*(122+(1-entry)*93*m-42*clash)
        for(let i=0;i<14;i++){
          const trail=(seed(i)*120+age*62*m)%120
          p.box(240+side*(110+trail),17+i*11,8+seed(i+7)*32,1,i%3?4:5)
        }
        p.oval(x,119,44-9*clash,4,1)
        drawIcon(p,side<0?'cry':'lightHand',x-44,24+Math.sin(t*3+side)*4*m,4.8)
      }
      p.poly([[240,65],[265,90],[240,115],[215,90]],1)
      word(p,'VS',240,78,27)
      p.alpha(clash,()=>{
        for(let i=0;i<10;i++){
          const a=i*Math.PI/5,r=29+13*clash
          p.line([240+Math.cos(a)*27,90+Math.sin(a)*27],[240+Math.cos(a)*r,90+Math.sin(a)*r],7,2)
        }
      })
      return
    }
    sky(p,t,m,.8)
    if(t<ban){
      const lineup=t<co?w.emoji.Crimm:w.emoji.Co
      for(const [i,[icon]] of lineup.entries()){
        const enter=ease((age-i*.31)/.48)
        const x=emojiLineupX[i]
        const scale=(i===0?5.45:3.15)*(1+.14*Math.sin(enter*Math.PI)*m)
        const y=(i===0?67:89)+m*((1-enter)*32+Math.sin(age*3+i)*3)
        p.alpha(enter,()=>{
          p.oval(x,131,i===0?48:29,4,3)
          drawIcon(p,icon,x-9*scale,y-9*scale,scale)
        })
      }
      for(const side of [-1,1])drawIcon(p,'star',230+side*60,24+Math.sin(age*4)*4*m,1.1)
      return
    }
    const impact=t-stamp
    const hit=ease(impact/.16)
    const size=6.8+Math.sin(age*4)*.18*m
    const y=80+Math.sin(impact*40)*hit*(1-ease(impact/.45))*5*m
    drawIcon(p,'cry',240-size*9,y-size*9,size)
    for(let i=0;i<12;i++){
      const drop=(age*64*m+seed(i)*61)%61
      p.box(240+(i%2?1:-1)*(32+seed(i+11)*13),99+drop,2,4,6)
    }
    if(impact>0)p.alpha(1-ease(impact/.68),()=>{
      for(let i=0;i<24;i++){
        const a=i*Math.PI/12
        const radius=68+ease(impact/.65)*m*87
        p.box(240+Math.cos(a)*radius,y+Math.sin(a)*radius*.56,3,2,8)
      }
    })
  })
}
function omg(p:Pixels,t:number,m:number){
  const count=clamp(1+Math.floor(t*1.35),1,10)
  const text='OM'+'G'.repeat(count)
  const grow=(54+t*39)*(m?1:.65)
  const frame=ease((t-4.2)/3.2)
  for(let i=0;i<13;i++){
    const v=seed(i+98),d=(t*51*m+i*29)%150
    p.box(240+Math.cos(i)*d,89+Math.sin(i)*d*.55,2+v*3,1,3+i%3)
  }
  word(p,text,240,74-frame*8,mix(grow,318,frame),'#f4f4f4')
}
function typing(p:Pixels,t:number,m:number){
  const length=ease((t-8)/6)
  p.box(108,97,265,57,5);p.box(114,101,253,47,3)
  p.box(136,85,211,16,2);p.box(142,85,201,4,6)
  for(let i=0;i<51;i++)p.box(126+i%17*13,111+Math.floor(i/17)*9,8,5,i%6===0?7:5)
  for(let side=0;side<2;side++){
    const w=side?72:94,x=side?253:128,h=27+53*length
    p.box(x,87-h,w,h,7)
    for(let i=0;i<12;i++){const y=82-i*6;if(y>87-h)p.box(x+7,y,w*(.5+seed(i)*.32),1,4)}
  }
  for(let i=0;i<14;i++){
    const f=(seed(i)+t*.44*m)%1
    word(p,['?','!','A','B'][i%4],59+seed(i+20)*360,16+f*61,8+i%4*4,'#a5a5a5')
  }
}
function media(p:Pixels,t:number,m:number){
  const converge=ease((t-8)/4)
  for(let i=0;i<26;i++){
    const a=seed(i+10)*Math.PI*2+t*.21*m
    const d=19+seed(i+86)*150
    const x=mix(240+Math.cos(a)*d,240+(i%5-2)*18,converge)
    const y=mix(83+Math.sin(a)*d*.42,83+(i%4-2)*14,converge)
    if(i%4===0){
      for(let k=0;k<10;k++)p.box(x+k*2,y-Math.abs(Math.sin(k*1.16+t*5*m))*8,1,3+Math.abs(Math.sin(k*.61))*8,5+i%3)
    }else p.alpha(1-converge,()=>drawIcon(p,['photo','film','phone'][i%3],x,y,1.25+(i%3)*.29))
  }
  p.alpha(converge,()=>cassette(p,155,36,t*m,1.5))
}
const cityLayer=document.createElement('canvas');cityLayer.width=W;cityLayer.height=H
const skyline=new Pixels(cityLayer)
skyline.box(0,0,W,H,1)
sky(skyline,0,0)
for(let i=0;i<32;i++){
  const x=i*17-12,h=12+seed(i+4)*43
  skyline.box(x,174-h,12,h,2)
  skyline.box(x+2,171-h,10,2,3)
}
function city(p:Pixels,t:number,m:number){
  p.ctx.drawImage(cityLayer,0,0)
  const pan=mix(-13,12,ease(t/18))*m
  for(let i=0;i<5;i++){
    const x=48+i*80+pan
    const h=140*w.months[i][2]/w.months[2][2]*ease((t-i*.87)/3.4)
    const y=171-h
    p.box(x,y,55,h,3+i%2);p.box(x+46,y,9,h,2);p.box(x-3,y-3,61,3,5)
    if(h>20){p.box(x+6,y-11,19,8,3);p.box(x+37,y-17,1,14,5)}
    for(let r=0;r<Math.floor(h/12);r++)for(let j=0;j<4;j++){
      const light=ease((t-i*.83-r*.23-j*.07)/1.6)
      p.box(x+5+j*11,y+5+r*12,5,5,light>.72?(i===2?7:6):2)
      if(j%2===0)p.box(x+7+j*11,y+5+r*12,1,5,4)
      if(light>.72)p.box(x+4+j*11,y+10+r*12,7,1,5)
    }
    if(h>45){p.box(x+48,y+6,1,h-6,4);p.box(x+21,159,11,12,2);p.box(x+24,161,5,8,5)}
  }
  p.box(0,172,W,2,4)
  for(let i=0;i<6;i++){
    const x=17+i*88+pan
    p.box(x,151,2,22,5);p.box(x-3,151,9,2,7)
    p.alpha(.27,()=>p.poly([[x-2,153],[x+5,153],[x+13,173],[x-9,173]],4))
  }
}
function calendar(p:Pixels,t:number,m:number,peak=false){
  const detach=peak?0:ease((t-4)/7)
  p.alpha(1-detach,()=>{
    p.box(132,11,216,145,4);p.box(137,16,206,134,2)
    p.box(137,16,206,24,5);p.box(152,6,7,19,7);p.box(321,6,7,19,7)
    if(peak)word(p,t<2.8?['OCT 06','SEP 22','OCT 12','OCT 09','OCT 10'][Math.floor(t*5)%5]:'OCT 10',240,18,87,'#080808')
  })
  const cellCount=peak?35:w.calendar.active
  for(let i=0;i<cellCount;i++){
    const x=peak?155+i%7*25:148+i%11*16.5,y=peak?49+Math.floor(i/7)*19:45+Math.floor(i/11)*9.3
    const wave=peak?Math.sin(t*13*m+i):ease((t-i*.09)/1.55)
    const sx=mix(x,41+seed(i+347)*399,detach*m)
    const sy=mix(y,22+seed(i+175)*133,detach*m)
    p.box(sx,sy,mix(peak?14:10,2,detach),mix(peak?9:6,2,detach),wave>.56?6:4)
  }
  if(peak&&t>2.4)for(let i=0;i<17;i++){
    const age=(i/17+t*.45*m)%1
    const side=i%2===0?1:-1
    bubble(p,240+side*(116+seed(i)*59),156-age*117,8+i%7,5,4+i%3)
  }
  if(detach>.1){
    p.alpha(detach,()=>{
      const points=[[104,111],[158,80],[209,107],[261,51],[318,75],[365,44]] as const
      for(let i=0;i<points.length-1;i++)p.line(points[i],points[i+1],3)
      for(const [x,y] of points)p.box(x,y,2,2,6)
      drawIcon(p,'star',149,71,1);drawIcon(p,'star',251,41,1.2)
    })
  }
}
function midnight(p:Pixels,t:number,m:number){
  sky(p,t,m)
  moon(p,355,64-27*ease(t/8)*m,27)
  p.poly([[0,150],[55,116],[107,136],[194,104],[259,141],[318,118],[480,133],[480,190],[0,190]],2)
  for(let i=0;i<18;i++){
    const x=i*29,y=136+seed(i+8)*23
    p.box(x,y,17,37,3);p.box(x+3,y+5,3,4,ease((t-i*.13)/3)>.74?6:4)
  }
  clock(p,222,83,56,t*m)
}
function ordinary(p:Pixels,t:number,m:number){
  const index=Math.floor(t/3.5),s=t%3.5
  if(index<2){
    p.box(154,15,173,147,4);p.box(159,20,163,137,index===0?1:4)
    if(index===0){sky(p,s,m,.32);moon(p,255+s*9*m,61,21)}
    else p.oval(247,121-ease(s/3.5)*33,25,25,8)
    p.poly([[159,125],[204,86],[232,113],[279,95],[322,119],[322,157],[159,157]],3)
    p.box(237,21,5,134,3);p.box(160,87,160,4,3);p.box(146,159,189,6,5)
    p.box(350,125,30,21,s>1.4&&index===0?3:7);p.box(363,144,3,26,5)
  } else if(index===2){
    for(let i=0;i<11;i++){const f=(seed(i)+s*.53*m)%1;word(p,i%2?'HAHA':'HA',53+seed(i+10)*370,30+Math.abs(Math.sin(f*Math.PI))*89,18+i%4*11)}
  } else if(index===3){
    p.box(191,26,98,12,6);p.box(185,39,110,112,4);p.box(190,44,100,103,2)
    p.box(194,53,3,75,5)
    for(let i=0;i<13;i++){
      const f=ease((s-i*.19)/.88)
      if(f>0){const x=199+seed(i+44)*75,y=mix(8,133-Math.floor(i/3)*13,f);p.box(x,y,12,8,6);p.line([x,y],[x+6,y+4],4)}
    }
  } else if(index===4){
    arcade(p,170,6)
    const icon=['planet','game','star','clock'][Math.floor(s*3)%4]
    drawIcon(p,icon,217,58,2.7)
  } else {
    p.box(143,49,194,65,5);p.box(148,53,184,57,2)
    word(p,'11:11',240,60,151,'#f4f4f4')
    p.alpha(ease(s/.8),()=>{drawIcon(p,'star',112,68,1.15);drawIcon(p,'star',350,76,1)})
  }
}
function gaming(p:Pixels,t:number,m:number){
  arcade(p,170,0)
  if(t<7){
    p.box(197,66,86,13,2);p.box(200,69,80*ease(t/5),6,7)
    if(t>5)drawIcon(p,'game',224,41,1.8)
  }else {
    drawIcon(p,'star',223,45+Math.sin(t*2*m)*3,1.85)
    for(let i=0;i<9;i++)p.box(240+Math.cos(i*2.2)*65,61+Math.sin(i*2.2)*40,2,2,5+i%3)
  }
}
const awardIcons=awards.map(([, , , ,icon])=>icon)
function ending(p:Pixels,t:number,m:number){
  bookshelf(p,8+t,m,true)
  p.alpha(ease((t-1.9)/1.2),()=>{
    p.box(0,0,W,H,1)
    bookSpread(p,t-1.9)
    const leaf=ease((t-3.35)/1.65)
    if(m&&leaf>0&&leaf<1){
      const edge=mix(359,115,leaf)
      p.alpha(Math.sin(leaf*Math.PI)*.84,()=>{
        p.poly([[240,63],[edge,41-20*Math.sin(leaf*Math.PI)],[edge-5,137],[240,162]],7)
        p.line([edge,42-20*Math.sin(leaf*Math.PI)],[edge-5,137],5,2)
      })
    }
  })
}
const previous:Partial<Record<WrappedShot,WrappedShot>>={
  platforms:'intro',cussing:'novels',emoji:'cussing',nicknames:'emoji',
  omg:'nicknames',typing:'omg',media:'typing',city:'media',calendar:'city',peak:'calendar',
  midnight:'peak',ordinary:'midnight',gaming:'ordinary',cabinet:'gaming',ending:'cabinet',
}
export function renderWrapped(p:Pixels,time:number,reduced:boolean){
  const {shot,local}=wrappedShot(time)
  const m=Number(!reduced)
  const draw=(name:WrappedShot,t:number)=>{
    p.box(0,0,W,H,1)
    switch(name){
      case 'intro':intro(p,t,m);break
      case 'platforms':platforms(p,t,m);break
      case 'novels':novels(p,t,m);break
      case 'cussing':cussingArt(p,t,m);break
      case 'emoji':emoji(p,t,m);break
      case 'nicknames':nicknameArt(p,t,m);break
      case 'omg':omg(p,t,m);break
      case 'typing':typing(p,t,m);break
      case 'media':media(p,t,m);break
      case 'city':city(p,t,m);break
      case 'calendar':calendar(p,t,m);break
      case 'peak':calendar(p,t,m,true);break
      case 'midnight':midnight(p,t,m);break
      case 'ordinary':ordinary(p,t,m);break
      case 'gaming':gaming(p,t,m);break
      case 'cabinet':cabinet(p,t,m,awardIcons);break
      case 'ending':ending(p,t,m);break
    }
  }
  draw(shot,local)
  const prior=previous[shot]
  if(shot==='platforms'&&local<.72){
    const fade=1-ease(local/.72)
    p.alpha(fade,()=>p.box(0,0,W,H,1))
    sky(p,17+local,m,.68*fade)
  }else if(reduced&&prior&&shot==='cussing'&&local<.72){
    if(local<.36)draw(prior,wrappedCuts[shot]-wrappedCuts[prior])
    p.alpha(1-ease(Math.abs(local-.36)/.36),()=>p.box(0,0,W,H,1))
  }else if(shot==='cussing'&&local<.72){
    // Switch the arena on like a CRT.
    const q=ease(local/.72)
    const w=Math.round(240*ease(local/.32))
    const h=1+Math.round(179*ease((local-.22)/.5))
    p.ctx.save()
    p.ctx.beginPath()
    p.ctx.rect(0,0,W,H)
    p.ctx.rect(240-w,90-h,w*2,h*2)
    p.ctx.clip('evenodd')
    draw('novels',15+local)
    p.ctx.restore()
    if(m)p.alpha(Math.sin(q*Math.PI),()=>{
      for(const side of [-1,1]){
        p.box(240-w,90+side*h,2*w,1,7)
      }
    })
  }else if(shot==='omg'&&local<.65){
    p.alpha(1-ease(local/.65),()=>draw('nicknames',nicknameCues.end+local))
  }else if(prior&&shot!=='emoji'&&shot!=='nicknames'&&shot!=='omg'&&local<.72){
    const amount=ease(local/.72)
    p.ctx.save()
    p.ctx.beginPath()
    if(reduced||shot==='ending'||shot==='calendar'){
      const aperture=Math.ceil(252*amount)
      p.ctx.rect(0,0,480,270)
      p.ctx.rect(240-aperture,88-aperture,aperture*2,aperture*2)
      p.ctx.clip('evenodd')
    }else if(shot==='typing'||shot==='city'){
      for(let row=0;row<9;row++) {
        const fraction=clamp(amount*1.2-row*.023)
        const edge=Math.round(fraction*480/8)*8
        p.ctx.rect(edge,row*30,480-edge,30)
      }
      p.ctx.clip()
    }else{
      const edge=Math.round(270*amount)
      p.ctx.rect(0,edge,480,270-edge)
      p.ctx.clip()
    }
    draw(prior,wrappedCuts[shot]-wrappedCuts[prior]-.05)
    p.ctx.restore()
  }
  if(shot!=='intro'&&shot!=='nicknames')p.box(0,179,480,91,1)
}
