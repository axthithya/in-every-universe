import { Pixels, seed, mix } from './pixels'
import { ease } from './timeline'
import { star } from './space'
import { cut, loadCue } from './prologue'

function cloud(p:Pixels,x:number,y:number,w:number) {
  p.poly([[x,y],[x+12,y-4],[x+w*.32,y-5],[x+w*.49,y-9],[x+w*.68,y-8],[x+w*.79,y-4],[x+w,y],[x+w*.82,y+2],[x+11,y+2]],3)
}

function house(p:Pixels,x:number,y:number,w:number,h:number,roof:boolean,tone:number) {
  p.box(x,y,w,h,tone)
  p.box(x+w-7,y,7,h,tone-1)
  if(roof) {
    p.poly([[x-5,y+2],[x+w*.47,y-18],[x+w+5,y+2]],tone+1)
    p.line([x-6,y+2],[x+w+5,y+2],2,2)
    p.box(x+w-11,y-13,3,9,tone)
  } else {
    p.box(x-2,y-2,w+4,3,tone+1)
    p.box(x+4,y-9,12,7,tone)
    p.box(x+5,y-10,10,1,tone+1)
  }
  for(let i=5;i<w-8;i+=13)for(let j=8;j<h-6;j+=14) {
    const light=seed(i+j+x)>.69
    p.box(x+i,y+j,6,7,light?6:2)
    if(light) p.box(x+i+3,y+j,1,7,4)
    p.box(x+i-1,y+j+7,8,1,tone+1)
  }
}

function town(p:Pixels,side:number,t:number) {
  p.box(-15,-25,270,300,2)
  const moonX=side?203:66
  for(let i=0;i<44;i++){
    const x=seed(41+i+side*47)*240,y=seed(i+73)*109
    if(Math.hypot(x-moonX,y-34)>20)p.alpha(.54+.36*Math.sin(i+t*2),()=>p.box(x,y,1,1,5))
  }
  p.oval(moonX,34,17,17,5)
  p.oval(moonX+6,31,14,14,2)
  cloud(p,46+t*3,79,105)
  cloud(p,134+t*2,96,93)
  if(side) {
    p.poly([[0,168],[0,131],[37,105],[54,113],[99,58],[121,84],[143,72],[161,88],[188,101],[213,74],[240,103],[240,168]],3)
    p.poly([[78,84],[99,58],[120,84],[111,78],[107,85],[99,77],[92,86],[90,80]],5)
    p.poly([[194,93],[213,74],[231,93],[219,88],[216,96],[210,86],[204,92]],5)
    p.poly([[0,184],[0,146],[57,125],[102,150],[141,119],[182,147],[214,122],[240,131],[240,184]],2)
    p.poly([[0,193],[0,169],[71,147],[116,169],[170,147],[222,156],[240,145],[240,240]],3)
    for(let i=0;i<8;i++){
      const x=i*34-5,y=164+seed(i+12)*25
      house(p,x,y,18+seed(i)*10,35,true,3+i%2)
    }
    for(let i=0;i<10;i++) {
      const x=i*25+10,y=172+seed(i+13)*30
      p.box(x,y-7,2,17,2)
      p.poly([[x+1,y-16],[x-7,y+3],[x+9,y+3]],2)
    }
  } else {
    for(let row=0;row<2;row++)for(let i=0;i<9;i++){
      const x=i*30-5, y=135+row*24+seed(i+row*4)*23
      house(p,x,y,22+seed(i+6)*10,72,false,3+row)
    }
    p.box(32,129,2,92,2);p.box(208,115,2,112,2)
    for(let x=33;x<209;x++) p.box(x,129-(x-33)*.08+Math.sin((x-33)/176*Math.PI)*11,1,1,3)
    p.poly([[26,218],[27,196],[20,182],[27,178],[37,193],[44,180],[52,182],[39,202],[37,224]],1)
    for(let i=0;i<8;i++) p.oval(26+seed(i+8)*22,178+seed(i)*17,8,4,2)
  }
  const roof=side===1
  house(p,89,166,66,73,roof,4)
  if(!roof) {
    p.box(89,198,57,2,2)
    for(let x=92;x<144;x+=5) p.box(x,195,2,3,3)
  }
  for(let r=3;r>0;r--)p.alpha(.07,()=>p.oval(122,181,11+r*5,6+r*4,8))
  p.box(110,174,23,15,2);p.box(112,176,19,11,8)
  p.poly([[112,176],[116,176],[114,183],[116,187],[112,187]],6)
  p.poly([[131,176],[127,176],[129,183],[127,187],[131,187]],6)
  p.box(121,176,2,11,4);p.box(111,187,21,2,5)
  p.poly([[0,233],[58,224],[107,233],[177,219],[240,226],[240,270],[0,270]],1)
  for(let i=0;i<19;i++) p.box(seed(i+53)*240,236+seed(i+17)*34,2+i%7,1,2)
}

const digits:Record<string,number[]>={
  '0':[7,5,5,5,7],'1':[2,6,2,2,7],'5':[7,4,7,1,7],'6':[7,4,7,5,7],
}
export const roomTimes=['10:56','11:11']
function wallClock(p:Pixels,side:number,t:number){
  const x=side?71:175
  p.box(x-23,81,46,19,2)
  p.box(x-23,79,46,19,5)
  p.box(x-22,80,44,17,1)
  let left=x-18
  for(const digit of roomTimes[side]){
    if(digit===':'){
      p.alpha(.72+.28*Math.cos(t*Math.PI*2),()=>{
        p.box(left,86,2,2,8);p.box(left,90,2,2,8)
      })
      left+=5
      continue
    }
    digits[digit].forEach((mask,row)=>{
      for(let col=0;col<3;col++)if(mask&(4>>col))p.box(left+col*2,84+row*2,2,2,8)
    })
    left+=8
  }
}
function room(p:Pixels,side:number,s:number,m:number) {
  p.box(-25,-30,290,330,2)
  p.box(0,37,240,154,3)
  p.box(0,191,240,6,4);p.box(0,197,240,73,1)
  for(let y=213;y<270;y+=12) p.box(0,y,240,1,2)
  const x=side?166:25
  p.box(x-5,59,53,68,1);p.box(x,64,43,57,2)
  p.oval(x+31,77,7,7,7);p.oval(x+34,75,6,6,2)
  for(let i=0;i<12;i++)p.box(x+seed(i)*39,66+seed(i+5)*28,1,1,5)
  p.poly([[x,108],[x+10,96],[x+25,106],[x+36,88],[x+43,97],[x+43,121],[x,121]],4)
  if(side) for(let i=0;i<4;i++) p.box(x+i*11,97+seed(i)*13,10,25,3)
  p.box(x+21,64,2,57,1);p.box(x,90,43,2,1);p.box(x-6,123,55,3,5)
  p.box(x-10,55,61,2,5)
  const drift=Math.sin(s*m*2)*3
  p.poly([[x-4,57],[x+12,57],[x+8+drift,90],[x+15+drift,126],[x-5,128]],4)
  p.line([x+4,58],[x+5+drift,124],3)
  const pool=side?52:183
  p.alpha(.22,()=>p.poly([[x+9,125],[x+42,125],[pool+40,229],[pool-39,229]],5))
  for(let i=0;i<14;i++){
    const u=(seed(i)+s*.13*m)%1
    p.box(mix(x+23,pool,u)+seed(i+48)*29-15,125+u*76,1,1,5)
  }
  wallClock(p,side,s*m)
  p.poly([[36,178],[188,178],[201,187],[28,187]],5)
  p.box(28,187,173,7,3);p.box(37,194,8,48,3);p.box(185,194,7,48,3)
  p.box(53,169,14,8,3);p.box(57,164,10,4,4)
  p.oval(176,169,5,5,6);p.oval(176,169,3,3,3)
  p.box(162,164,12,14,6);p.box(163,165,10,2,2)
  for(let i=0;i<8;i++)p.box(168+Math.sin(s*m*3+i*.62)*2,161-i*2,2,2,i<4?5:4)
  const screen=122, top=141-12*ease(s/1.3)
  const lit=ease((s-1.15)/.7)
  p.alpha(lit*(.18+.035*Math.sin(s*4+side)*m),()=>{
    p.oval(screen,top+17,57,44,5)
    p.oval(screen,top+17,45,34,6)
  })
  p.alpha(lit*.72,()=>{
    p.poly([[94,top+4],[150,top+4],[185,185],[61,185]],5)
    p.box(72,184,99,2,6)
  })
  p.poly([[88,174],[93,top],[151,top],[156,174]],1)
  p.poly([[93,171],[97,top+4],[147,top+4],[151,171]],3)
  p.alpha(lit,()=>{
    p.poly([[95,169],[98,top+5],[146,top+5],[149,169]],6)
    p.box(105,top+10,34,2,4)
    p.box(108,top+14,28,1,5)
    p.box(103,151,38,6,4)
    p.box(105,153,34*ease((s-1.6)/3.8),2,8)
    p.box(122,163,2,1,Math.sin(s*m*8)>0?8:5)
  })
  p.poly([[88,174],[156,174],[168,181],[78,181]],5)
  p.box(78,181,90,2,2)
  for(let i=0;i<13;i++)p.box(92+i*4,176,2,1,3)
  p.box(screen-7,179,15,1,4)
  p.alpha(lit*.38,()=>{
    for(let i=0;i<6;i++){
      const w=40+i*5
      p.box(screen-w,199+i*4,2*w,1,4)
    }
  })
}

const skyGlyphs: Record<string,readonly number[]> = {
  A:[14,17,17,31,17,17,17], D:[30,17,17,17,17,17,30],
  E:[31,16,16,30,16,16,31], I:[31,4,4,4,4,4,31],
  L:[16,16,16,16,16,16,31], N:[17,25,25,21,19,19,17],
  P:[30,17,17,30,16,16,16],
}

function skyTitle(p:Pixels,name:string,s:number) {
  const left=name==='INDIA'?90:120-(name.length*6-1)*2
  p.alpha(ease((s-.28)/.56),()=>{
    p.frame(()=>{
      for(const [letter,glyph] of [...name].entries()){
        skyGlyphs[glyph].forEach((row,y)=>{
          for(let x=0;x<5;x++) {
            if (row & (16>>x)) p.box(letter*6+x,y,1,1,8)
          }
        })
      }
    },left,16,4)
  })
}

export function split(p:Pixels,s:number,m:number,inside:boolean) {
  for(let side=0;side<2;side++){
    const x=side*240
    p.ctx.save()
    p.ctx.beginPath();p.ctx.rect(x,0,240,270);p.ctx.clip()
    if(inside) {
      const push=ease((s-2.6)/1.76)*m
      const zoom=1+push*3.15
      p.frame(()=>room(p,side,s,m),x+120-122*zoom,mix(151,135,push)-151*zoom,zoom)
    } else {
      const zoom=1+1.74*ease((s-2.2)/2.8)*m
      p.frame(()=>{
        town(p,1-side,s*m)
        skyTitle(p,side===0?'NEPAL':'INDIA',s)
      },x+122*(1-zoom),181*(1-zoom),zoom)
    }
    p.ctx.restore()
  }
  p.box(239,0,2,270,0)
}

export function loadPortal(p:Pixels,t:number,m:number) {
  const rise=ease((t-loadCue.appear)/.49)
  const charge=ease((t-loadCue.appear)/1.1)
  const opening=ease((t-loadCue.open)/(cut.arena-loadCue.open))
  p.alpha(rise*.55,()=>p.box(0,0,480,270,0))
  if(!m && t>=loadCue.open) {
    p.alpha(opening,()=>arena(p,t-cut.arena,m))
  } else if(t>=loadCue.open) {
    const w=mix(112,506,opening),h=mix(4,302,opening)
    const x=Math.round(240-w/2), y=Math.round(135-h/2)
    const ctx=p.ctx
    ctx.save()
    ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip()
    arena(p,t-cut.arena,m)
    ctx.restore()
    p.alpha(1-opening,()=>{
      p.box(x-3,y-3,w+6,3,6);p.box(x-3,y+h,w+6,3,6)
      p.box(x-1,y-1,w+2,1,8);p.box(x-1,y+h,w+2,1,8)
      p.box(x-1,y,1,h,7);p.box(x+w,y,1,h,7)
    })
  }

  if(t<loadCue.open) {
    const w=mix(74,112,charge*m),h=mix(22,34,charge*m)
    const x=240-w/2,y=135-h/2
    p.alpha(rise,()=>{
      for(let fringe=12;fringe>=2;fringe-=2) {
        p.alpha((13-fringe)*.014*charge,()=>p.box(x-fringe,y-fringe,w+fringe*2,h+fringe*2,8))
      }
      p.box(x,y,w,h,7);p.box(x+1,y+1,w-2,h-2,2)
      p.box(x+4,y+h-4,(w-8)*charge,1,7)
    })
  }
}

export function arena(p:Pixels,s:number,m:number) {
  p.box(0,0,480,270,2)
  for(let i=0;i<90;i++){
    const x=seed(i+68)*480
    if(Math.abs(x-240)>82)p.box(x,seed(i)*98,1,1,3+i%3)
  }
  p.poly([[0,222],[0,87],[44,72],[82,93],[115,75],[143,101],[183,85],[233,105],[268,75],[319,93],[361,69],[417,90],[480,72],[480,225]],3)
  const charge=ease((s-2)/2.65)
  for(const side of [-1,1]){
    p.frame(()=>{
      // Receding spectator galleries and hanging pennants flank the gate.
      for(let row=0;row<3;row++){
        const y=113+row*29
        p.box(86,y,154,30,2)
        p.box(86,y,154,2,5)
        for(let i=0;i<6;i++){
          const x=96+i*26
          p.oval(x,y+15,8,9,1)
          p.box(x-8,y+15,17,13,1)
          p.box(x+10,y+4,3,24,4)
          p.box(x+8,y+4,7,3,4)
          p.box(x-2,y+13,5,2,4)
          p.alpha(.4+.3*Math.sin(s*3*m+i+row),()=>p.box(x,y+11,1,3,8))
        }
      }
      for(const x of [122,208]){
        p.box(x,81,2,33,5)
        const tip=99+Math.sin(s*m*3+x)*3
        p.poly([[x+2,83],[x+25,tip-10],[x+19,tip-6],[x+25,tip],[x+2,97]],2)
        p.line([x+3,85],[x+21,tip-9],6)
      }
    },240,0,side,1)
  }
  p.box(0,195,480,75,2)
  for(let i=-6;i<=6;i++){
    p.line([240+i*19,195],[240+i*65,270],1)
  }
  for(const y of [202,217,241]){
    p.box(0,y,480,1,1)
    p.box(0,y+1,480,1,3)
  }
  p.poly([[0,231],[97,228],[160,207],[320,207],[383,228],[480,231],[480,270],[0,270]],3)
  for(let i=0;i<52;i++){
    const x=seed(i+4)*480,y=217+seed(i+91)*53
    p.box(x,y,4+i%11,1,2)
  }
  // Side elevation of a gate, lit progressively by signals from both sides.
  p.poly([[145,213],[145,117],[164,100],[174,73],[192,85],[219,64],[262,64],[289,85],[305,73],[319,99],[336,117],[336,213]],4)
  p.poly([[164,209],[164,123],[176,106],[197,92],[224,79],[256,79],[283,92],[304,107],[316,123],[316,209]],3)
  p.oval(240,157,55,63,6);p.oval(240,157,49,57,2)
  p.oval(240,157,43,51,4);p.oval(240,157,38,46,1)
  for(const side of [-1,1]){
    const x=240+side*74
    p.box(x-10,119,21,92,2)
    p.box(x-7,121,15,88,4)
    p.box(x-5,124,2,82,5)
    for(const y of [117,126,199,207])p.box(x-12,y,25,4,5)
    p.poly([[x,134],[x+6,146],[x,158],[x-6,146]],2)
    p.alpha(.3+.7*charge,()=>p.poly([[x,139],[x+3,146],[x,153],[x-3,146]],8))
  }
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    p.line([240+49*Math.cos(a),157+57*Math.sin(a)],[240+55*Math.cos(a),157+63*Math.sin(a)],2,2)
  }
  p.poly([[229,72],[240,61],[251,72],[240,84]],2)
  p.poly([[234,72],[240,65],[246,72],[240,79]],7)
  p.alpha(charge,()=>{
    for(let i=0;i<48;i++){
      const angle=i*2.4+s*.55*m
      const r=(seed(i+23)+s*(.25+charge*.4)*m)%1
      const dx=Math.cos(angle)*36,dy=Math.sin(angle)*44
      const tail=r*(1-.29*charge)
      p.line([240+dx*tail,157+dy*tail],[240+dx*r,157+dy*r],3+i%4)
    }
  })
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20
    const level=4+((i+Math.floor(s*m*10))%10<3?3:0)
    p.box(240+53*Math.cos(a),157+61*Math.sin(a),2,2,level)
  }
  p.alpha(ease((s-.4)/2),()=>{
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8+s*m*.6
      p.box(240+29*Math.cos(a),157+36*Math.sin(a),2,1,i%4===0?8:5)
    }
  })
  for(let side=0;side<2;side++) {
    const sign=side===0?-1:1
    for(let i=0;i<5;i++) {
      const travel=ease(clampPhase((s-i*.16)/4.65))
      const x=240+sign*mix(219,0,travel)
      const y=mix(238,157,travel)+Math.sin(travel*Math.PI)*14
      star(p,x,y,i===0?1.3:1,Math.max(.16,1-i*.19)*ease(s/.55))
    }
  }
  for(let i=0;i<3;i++){
    const x=150-i*10
    p.box(x,211+i*4,480-2*x,4,2)
    p.box(x,211+i*4,480-2*x,1,6-i)
  }
}
const clampPhase=(n:number)=>Math.max(0,Math.min(1,n))
