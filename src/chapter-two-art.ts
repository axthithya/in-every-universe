import { Pixels, gold, mix, seed, type Point } from './pixels'
import { clamp, ease } from './timeline'
import { beats, calendarCue, chapterTwoLength, conversations, reflectionLine, sunflowerLine } from './chapter-two'

const width=480,height=270
const bloomTones={stem:'#597743',leaf:'#74974B',shade:'#C88327',petal:'#E9B642',tip:'#F8D763',disk:'#54391F',pollen:'#9B682C'}
const petalRelease=sunflowerLine.end-2.35
const petalAngle=(index:number)=>index*Math.PI*2/15
const bloomHead=(sway:number,droop:number):Point=>[sway+6*droop,-85+4*droop]
const releasingPetals=[0,6,12,4,10,2,14,8]
const releaseTime=(order:number)=>petalRelease+.25+order*.19
const chapterCues=(Object.entries(beats) as [keyof typeof beats,number][]).reverse()
export function chapterShot(t:number) {
  return chapterCues.find(([,start])=>t>=start)?.[0]??'handoff'
}

function colorOval(p:Pixels,x:number,y:number,rx:number,ry:number,tone:number,color:string,amount:number) {
  p.oval(x,y,rx,ry,tone)
  if(amount>0)p.alpha(amount,()=>p.oval(x,y,rx,ry,color))
}
function sunflower(p:Pixels,x:number,y:number,scale:number,sway:number,color=0,dim=false,time=-1) {
  p.frame(()=>{
    const droop=ease((time-petalRelease)/2.3)
    const head=bloomHead(sway,droop)
    const lower:Point=[sway*.52+2*droop,-39]
    const drawStem=(stem:number|string,leaf:number|string)=>{
      p.line([0,0],lower,stem,2);p.line(lower,head,stem,2)
      p.poly([[0,-24],[-12,-35+3*droop],[-22,-38+5*droop],[-17,-29+4*droop],[-9,-24+2*droop]],leaf)
      p.poly([[lower[0],-40],[12,-55+4*droop],[20,-57+7*droop],[16,-47+5*droop],[8,-41+2*droop]],leaf)
    }
    drawStem(dim?4:6,dim?3:5)
    if(color>0)p.alpha(color,()=>drawStem(bloomTones.stem,bloomTones.leaf))
    for(let i=0;i<15;i++){
      const a=petalAngle(i)
      const release=releasingPetals.indexOf(i)
      const dissolved=release<0?0:ease((time-releaseTime(release))/.25)
      if(dissolved<1)p.alpha(1-dissolved,()=>{
        colorOval(p,head[0]+Math.cos(a)*15,head[1]+Math.sin(a)*14,5,4,dim?4:i%3===0?7:8,i%3===0?bloomTones.shade:bloomTones.petal,color)
        colorOval(p,head[0]+Math.cos(a)*18,head[1]+Math.sin(a)*17,3,2,dim?5:8,bloomTones.tip,color)
      })
    }
    colorOval(p,head[0],head[1],11,10,dim?2:4,bloomTones.disk,color)
    for(let i=0;i<21;i++){
      const a=i*2.4,r=Math.sqrt(i)*1.8
      const x=head[0]+Math.cos(a)*r,y=head[1]+Math.sin(a)*r*.9
      p.box(x,y,1,1,dim?5:6)
      if(color>0)p.alpha(color,()=>p.box(x,y,1,1,bloomTones.pollen))
    }
  },x,y,scale)
}

function calendar(p:Pixels,t:number,m:number) {
  const step=clamp((t-calendarCue.start)/calendarCue.interval,0,4)
  const index=Math.floor(step)
  const flip=ease(step-index)*m
  p.box(0,0,width,height,1)
  for(let i=4;i>=0;i--)p.box(154+i*2,39+i*4,163,150,i===0?6:2+i%3)
  p.box(161,46,149,133,2);p.box(161,46,149,43,3)
  p.box(174,33,7,17,7);p.box(291,33,7,17,7)
  for(let i=0;i<28;i++)p.box(174+i%7*18,98+Math.floor(i/7)*17,12,8,i===(index===4?5:23-index*3)?7:4)
  if(index<4)p.alpha(flip*.78,()=>p.poly([[155,90],[317,90],[307,148-flip*86],[166,157-flip*82]],4))
}

function reflections(p:Pixels,t:number,m:number,focus:number) {
  const dissolve=ease((t-reflectionLine.at-.22)/5)
  const center=mix(240,323,focus)
  const drift=Math.sin((t-8)*.34)*8*m*(1-dissolve)
  p.box(0,0,width,height,1)
  const vanishing:Point=[center+drift,119]
  for(const x of [-200,-10,86,160,230,386,490,730]){
    p.alpha(.7*(1-dissolve),()=>p.line([x,258],vanishing,3))
  }
  for(let i=9;i>=0;i--){
    const depth=i/9
    const span=34+depth*257
    const tall=25+depth*110
    const fracture=(dissolve-depth*.38)/.55
    const broken=ease(fracture)
    const intact=1-broken
    const shift=drift*(.3+depth*.76)
    const left=center+shift-span,right=center+shift+span
    const top=120-tall,bottom=120+tall
    const edge=4+depth*7
    p.alpha(intact,()=>{
      p.line([left,top],[right,top],3+Number(depth>.7))
      p.line([left,bottom],[right,bottom],3)
      p.line([left,top],[left,bottom],4,2)
      p.line([right,top],[right,bottom],4,2)
      for(const side of [-1,1]){
        const x=side===-1?left:right
        const far=x-side*(18+depth*21)
        p.poly([[x,top],[far,top+edge*2],[far,bottom-edge*2],[x,bottom]],3)
        p.line([x,top],[far,top+edge*2],6)
        p.line([far,top+edge*2],[far,bottom-edge*2],5)
        p.line([x,top+12],[far,top+20],4)
        const flowerScale=.13+depth*.3
        sunflower(p,(x+far)/2,123+tall*.42,flowerScale,Math.sin(t*.8+i)*m,0,true)
        const glint=(t*.28+i*.171)%1
        p.alpha(Math.sin(glint*Math.PI)*.52,()=>p.line([far,top+glint*tall],[x,top+glint*tall+edge],7))
        if(fracture>0&&m){
          const crack:Point=[(x+far)/2,120-tall*.26]
          p.alpha(1-ease(fracture/.46),()=>{
            p.line([far,120-tall*.73],crack,7)
            p.line(crack,[x,120+tall*.38],8)
            p.line(crack,[far,120+tall*.07],6)
          })
        }
      }
    })
    if(m&&broken>0&&broken<1){
      for(const side of [-1,1])for(let k=0;k<7;k++){
        const key=i*17+k+side*7
        const x=center+shift+side*(span-edge+broken*(18+seed(key)*64))
        const y=mix(top,bottom,(k+.5)/7)+broken*((k-3)*9-27+67*broken)
        const a=side*(seed(key+77)*4+broken*3)
        const r=(5+depth*8)*(.5+seed(key+23))
        const dx=Math.cos(a)*r,dy=Math.sin(a)*r
        const tip:Point=[x+dx,y+dy],base:Point=[x-dx,y-dy]
        p.alpha(Math.sin(Math.PI*Math.sqrt(broken)),()=>{
          p.poly([tip,base,[x-dy*.66,y+dx*.66]],3+k%3)
          p.line(tip,base,Math.abs(Math.sin(a))>.92?8:5)
        })
      }
    }
  }
  p.alpha(.45+.3*dissolve,()=>p.oval(center,182,51,7,3))
  const glow=ease((dissolve-.68)/.32)
  const pulse=Math.sin(t*3)*m
  p.alpha(glow*.16,()=>p.oval(center,83,43+pulse*3,39+pulse*3,gold.ember))
  p.alpha(glow*.18,()=>p.oval(center,83,31,28,gold.trail))
  sunflower(p,center,178,1.12,Math.sin(t*.7)*1.25*m)
  p.alpha(glow*.68,()=>{
    for(const [x,y] of [[-29,-7],[27,-14],[23,19]]){
      p.box(center+x-2,83+y,5,1,gold.ray)
      p.box(center+x,81+y,1,5,gold.ray)
    }
  })
}

function wilt(p:Pixels,x:number,y:number,h:number,bend:number,tone:number) {
  const neck=x+8+bend
  p.line([x,y],[x-2+bend*.4,y-h*.53],tone)
  p.line([x-2+bend*.4,y-h*.53],[neck,y-h],tone)
  p.line([neck,y-h],[neck+6,y-h+5],tone)
  p.oval(neck+7,y-h+6,4+h*.11,2+h*.035,Math.max(2,tone-1))
  p.line([x,y-h*.28],[x-6,y-h*.4],tone)
}
function fieldBloom(t:number,m:number) {
  const lightLeft=1-ease((t-petalRelease)/2.8)
  const daylight=ease((t-sunflowerLine.at-.5)/4.7)*lightLeft
  const glide=ease((t-beats.field+1.9)/14)*m
  return {lightLeft,daylight,glide,scale:1.36+.15*glide,sway:Math.sin(t*.92)*m*(1.1+daylight*2.6)}
}
function field(p:Pixels,t:number,m:number,colorWeight=1) {
  const alive=ease((t-sunflowerLine.at)/1.8)
  const {lightLeft,daylight,glide,scale,sway}=fieldBloom(t,m)
  p.box(0,0,width,height,2)
  p.alpha(daylight,()=>{
    p.oval(316,75,149,54,3);p.oval(316,75,75,37,4);p.oval(316,77,24,24,6)
  })
  for(let i=0;i<6;i++){
    const x=i*99-54+((i<3?-1:1)*daylight*57+Math.sin(t*.19+i)*9)*m
    const y=34+seed(i+70)*47
    p.poly([[x,y],[x+21,y-7],[x+48,y-13],[x+82,y-9],[x+118,y],[x+87,y+5],[x+19,y+6]],i%2?1:3)
  }
  p.poly([[0,126],[69,112],[127,120],[193,108],[239,117],[314,108],[370,116],[426,104],[480,119],[480,270],[0,270]],3)
  p.poly([[0,149],[128,134],[226,143],[356,128],[480,140],[480,270],[0,270]],2)
  p.alpha(daylight*.48,()=>p.poly([[298,103],[323,103],[432,226],[242,226]],5))
  p.poly([[0,191],[99,175],[176,184],[286,165],[382,174],[480,159],[480,270],[0,270]],1)
  for(let row=0;row<3;row++)for(let i=0;i<27;i++){
    const x=seed(row*61+i+17)*519-20+glide*(xDirection(i)*12+row*4)
    const y=137+row*37+seed(i+90)*23-glide*(9-row*5)
    const stem=8+row*9+seed(i+63)*21
    if(row>0&&Math.abs(x-327)<33)continue
    const gust=Math.sin(t*1.85-x*.035+row*.8)
    const wind=(gust*(.55+daylight)+Math.sin(t*.9+i*.7)*.35)*m*(2+row)
    wilt(p,x,y,stem,wind,row===0?3:4)
  }
  for(let i=0;i<49;i++){
    const x=seed(i+293)*480,y=171+seed(i+13)*90
    p.line([x,y],[x+Math.sin(t*1.85-x*.035+1.6)*(.35+daylight)*m*5,y-3-i%7],i%3===0?3:2)
  }
  sunflower(p,327,199,scale,sway,alive*colorWeight*lightLeft,false,t)
}

// Both shots sample the same release times so each fleck survives the cut at its current position.
export function drawPetalParticles(p:Pixels,t:number,m:number) {
  if(t<releaseTime(0)||t>=chapterTwoLength+8.5)return
  for(const [order,petal] of releasingPetals.entries()){
    const release=releaseTime(order)
    const age=t-release
    if(age<=0)continue
    const {scale,sway}=fieldBloom(release,m)
    const [hx,hy]=bloomHead(sway,ease((release-petalRelease)/2.3))
    const a=petalAngle(petal)
    const originX=327+(hx+Math.cos(a)*17)*scale
    const originY=199+(hy+Math.sin(a)*16)*scale
    for(let i=0;i<8;i++){
      const key=order*8+i
      const spread=ease(age/(4.8+seed(key+41)*4))*m
      const x=originX+(seed(key+100)*300-206)*spread+(seed(key+18)-.5)*9
      const y=originY-(13+seed(key+87)*69)*spread+(seed(key+39)-.5)*7
      const size=i%4===0?3:1+i%2
      const opacity=ease(age/.22)*(1-ease((t-chapterTwoLength-5.9)/2.6))*(.42+seed(key+75)*.48)
      p.alpha(opacity,()=>{
        p.box(x,y,size,1,8)
        if(size===3)p.box(x+1,y+1,1,1,7)
      })
    }
  }
}
export function sunflowerHandoff(p:Pixels,t:number,m:number,color:number) {
  field(p,chapterTwoLength+t,m,color)
}
const xDirection=(i:number)=>i%2===0?-1:1

type Screen=readonly [x:number,y:number,w:number,h:number]
const laptop:Screen=[143,65,194,110],phone:Screen=[208,39,64,164],full:Screen=[0,0,width,height]
function screenMix(a:Screen,b:Screen,k:number):Screen {
  return [mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]
}
function display(p:Pixels,screen:Screen,keyboard:number,phoneWeight:number,draw:()=>void) {
  const [x,y,w,h]=screen
  p.box(0,0,width,height,1)
  p.oval(240,212,143,11,2)
  p.box(x-4,y-4,w+8,h+8,5);p.box(x-2,y-2,w+4,h+4,2)
  p.alpha(keyboard,()=>{
    p.poly([[x,y+h],[x+w,y+h],[x+w+26,y+h+18],[x-26,y+h+18]],5)
    p.box(x-26,y+h+18,w+52,4,3)
    for(let i=0;i<18;i++)p.box(x+2+i*(w-4)/18,y+h+6,6,2,3)
  })
  p.alpha(phoneWeight,()=>p.box(x+w*.42,y-3,w*.16,1,7))
  p.ctx.save();p.ctx.beginPath();p.ctx.rect(x,y,w,h);p.ctx.clip()
  p.frame(draw,x,y,w/width,h/height)
  p.ctx.restore()
}

function layoutMessages(ctx:CanvasRenderingContext2D){
  return conversations[0].lines.map(message=>{
    const rows:string[]=[]
    let row=''
    for(const word of message.text.split(' ')){
      const next=row?row+' '+word:word
      if(row&&ctx.measureText(next).width>139){rows.push(row);row=word}
      else row=next
    }
    rows.push(row)
    const bubbleWidth=Math.ceil(Math.max(...rows.map(text=>ctx.measureText(text).width)))+20
    return {message,rows,bubbleWidth,bubbleHeight:rows.length*17+10}
  })
}
let bubbles:ReturnType<typeof layoutMessages>|undefined
function scrolling(p:Pixels,ctx:CanvasRenderingContext2D,t:number,m:number,[x,y,w,h]:Screen,opacity:number) {
  if(opacity<=0)return
  const age=Math.max(0,t-beats.phone-1.13)*m
  p.alpha(opacity,()=>p.box(0,0,width,height,2))
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(w/192,h/492)
  ctx.globalAlpha=opacity
  ctx.fillStyle='#303030'
  ctx.fillRect(0,0,192,43)
  ctx.font='bold 19px system-ui'
  ctx.fillStyle='#d2d2d2'
  ctx.fillText('Instagram',14,27)
  ctx.font='10px system-ui'
  ctx.fillText('CO',14,58)
  ctx.textAlign='right'
  ctx.fillText('CRIMM',178,58)
  ctx.textAlign='left'
  ctx.beginPath();ctx.rect(0,66,192,426);ctx.clip()
  ctx.font='15px system-ui'
  let top=72-age*age*23
  bubbles??=layoutMessages(ctx)
  for(const {message,rows,bubbleWidth,bubbleHeight} of bubbles){
    if(top>492)break
    if(top+bubbleHeight<66){top+=bubbleHeight+5;continue}
    const outgoing=message.sender==='Crimm'
    const left=outgoing?184-bubbleWidth:8
    ctx.fillStyle=outgoing?'#505050':'#303030'
    ctx.beginPath()
    ctx.roundRect(left,top,bubbleWidth,bubbleHeight,outgoing?[11,11,4,11]:[11,11,11,4])
    ctx.fill()
    ctx.fillStyle=message.highlight?'#f7c850':'#f4f4f4'
    rows.forEach((text,index)=>ctx.fillText(text,left+10,top+16+index*17))
    top+=bubbleHeight+5
  }
  ctx.restore()
}

export function renderChapterTwo(p:Pixels,text:CanvasRenderingContext2D,t:number,reduced:boolean) {
  const m=Number(!reduced)
  const shot=chapterShot(t)
  if(shot==='rewind'){
    calendar(p,t,m)
    p.alpha(Math.max(1-ease((t-2)/.55),ease((t-beats.laptop+.42)/.42)),()=>p.box(0,0,width,height,0))
    return
  }
  if(shot==='laptop'||shot==='reflections'||shot==='pullback'){
    const inward=ease((t-beats.reflections+3.8)/3.8)
    const outward=ease((t-beats.pullback)/2.25)
    const morph=ease((t-beats.phone+2)/2)
    const focus=inward*(1-outward)
    const target=screenMix(laptop,phone,morph)
    const screen=screenMix(target,full,focus)
    display(p,screen,(1-focus)*(1-morph),morph,()=>{
      const fade=ease((morph-.42)/.53)
      p.box(0,0,width,height,1)
      if(fade<1){
        // Keep the laptop image at a fixed size while the device narrows around it.
        const scaleX=morph>0?laptop[2]/screen[2]:1
        const scaleY=morph>0?laptop[3]/screen[3]:1
        p.alpha(1-fade,()=>p.frame(()=>reflections(p,t,m,focus),
          width*(1-scaleX)/2,height*(1-scaleY)/2,scaleX,scaleY))
      }
      if(fade>0)scrolling(p,text,t,m,[240-phone[2]/2,screen[1],phone[2],screen[3]],fade)
    })
    if(shot==='laptop')p.alpha(1-ease((t-beats.laptop)/.85),()=>p.box(0,0,width,height,0))
  } else if(shot==='phone'){
    const dive=ease((t-beats.phone-1.13)/4.87)
    const zoom=1+8.2*dive
    const w=phone[2]*zoom,h=phone[3]*zoom
    const screen:Screen=[240-w/2,mix(phone[1]+phone[3]/2,135,dive)-h/2,w,h]
    const reveal=ease((dive-.58)/.42)
    display(p,screen,0,1-dive,()=>scrolling(p,text,t,m,screen,1-reveal))
    p.alpha(reveal,()=>{
      p.ctx.save();p.ctx.beginPath();p.ctx.rect(...screen);p.ctx.clip()
      field(p,t,m)
      p.ctx.restore()
    })
  } else if(shot==='field')field(p,t,m)
  if(t>=conversations[0].lines[0].at){
    const scrim=(1-ease((t-beats.pullback+.3)/.7))+ease((t-beats.field)/.85)
    for(let i=0;i<12;i++)p.alpha(scrim*.13*(1-i/12),()=>p.box(0,0,195+i*7,height,0))
  }
  if(shot==='field')drawPetalParticles(p,t,m)
}
