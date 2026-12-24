import { Pixels, mix, seed, type Point } from './pixels'
import { clamp, ease } from './timeline'

const hair = [
  [
    '...55555555...', '..5666666655..', '.565555555555.', '.555555555555.',
    '.555577777555.', '.555777777755.', '.555778778755.', '.555777777755.',
    '..5577787755..', '...57777775...', '....777777....', '.....6666.....',
  ],
  [
    '.......666....', '....66665555..', '..66555555555.', '.665555555555.',
    '.655557777755.', '.555577777775.', '..55578778775.', '..55777777777.',
    '...557778777..', '....7777777...', '.....77777....', '.....6666.....',
  ],
] as const

interface Pose {
  motion?:number
  bend?: number
  turn?: number
  near?: Point
  far?: Point
  feet?: readonly [Point,Point?]
  seated?: boolean
}

// The short bob and bun, scarf, swept hair and striped jacket persist across the worlds.
export function person(p: Pixels,x: number,y: number,id: number,scale: number,flip: number,pose: Pose={}) {
  const {bend=0,turn=1,near=[10,23],far=[-8,24],feet=[[-4,36],[5,36]],seated=false}=pose
  const coat=id===0?4:5
  const phase=pose.motion??0
  p.frame(()=>{
    const arm=(from: Point,to: Point,c: number)=>{
      const elbow: Point=[mix(from[0],to[0],.55)+bend,mix(from[1],to[1],.55)+2]
      p.line(from,elbow,c,3);p.line(elbow,to,c,3)
      p.box(to[0]+1,to[1]+1,2,2,7)
    }
    const leg=(end: Point,c: number)=>{
      const knee: Point=seated?[end[0]-2,27]:[end[0]*.7,30]
      p.line([bend-1,24],[knee[0]-1,knee[1]],1,6)
      p.line([knee[0]-1,knee[1]],[end[0]-1,end[1]],1,5)
      p.line([bend,24],knee,c,4);p.line(knee,end,c,3)
      p.box(end[0]-1,end[1],6,2,5)
      p.box(end[0]-1,end[1]+2,6,1,7)
    }
    arm([bend-5,15],far,Math.max(1,coat-1))
    if(feet[1]) leg(feet[1],3)
    leg(feet[0],4)
    p.box(bend-2,10,5,5,6)
    p.poly([[bend-5,13],[bend+5,13],[bend+7,18],[bend+5,25],[bend-6,25],[bend-7,20]],coat)
    if(id===0) {
      const lift=Math.sin(phase)*2
      p.poly([[bend-3,14],[bend-12,13+lift],[bend-19,16+lift],[bend-16,17+lift],[bend-18,20+lift],[bend-11,16+lift],[bend-4,18]],6)
      p.box(bend-5,14,10,2,8)
      p.poly([[bend-3,15],[bend,15],[bend-3,23],[bend-6,21]],7)
    } else {
      p.poly([[bend-6,14],[bend-8,10],[bend-3,12],[bend+3,13],[bend,17]],4)
      p.box(bend-1,17,2,7,3);p.box(bend-5,21,10,2,7)
      p.box(bend+2,18,3,1,7)
    }
    p.frame(()=>{
      if(id===0) {
        p.poly([[-11,4],[-9,3],[-6,3],[-5,7],[-8,9],[-11,8]],4)
        p.box(-10,4,3,1,6)
      }
      p.sprite(hair[id],-7,0)
      p.box(-3,0,6,1,7)
      const blink=phase!==0&&Math.sin(phase*.53+id)>.992
      p.box(-2,6,7,3,7)
      for(const eye of [-1,3])p.box(eye,7,1,blink?1:2,1)
      p.box(1,10,2,1,4)
      p.box(-4,2,4,1,6)
      p.box(-5,3,2,1,6)
      if(id===0)p.box(-6,5,2,2,8)
      else p.poly([[-4,3],[4,3],[1,6],[1,4],[-3,6]],4)
    },bend,1+Math.sin(phase*.62)*.5,turn,1)
    arm([bend+4,15],near,coat)
  },x,y,flip*scale,scale)
}

function horse(p: Pixels,x: number,y: number,id: number,phase: number,size: number) {
  const gait=Math.sin(phase), bob=Math.round(Math.cos(phase*2)*2)
  p.oval(x-5,y+42*size,47*size,4,2)
  for(let i=0;i<9;i++){
    const age=(phase/6.28+i/9)%1
    p.alpha(.6*(1-age),()=>p.box(x-size*(24+age*42),y+size*(42-Math.sin(age*Math.PI)*(3+i%6)),2+i%3,1,6))
  }
  p.frame(()=>{
    const leg=(hip: Point,swing: number,c: number)=>{
      const knee: Point=[hip[0]+swing*.52+3,28-Math.abs(swing)*.13]
      const hoof: Point=[hip[0]+swing,41-Math.max(0,swing)*.34]
      p.line(hip,knee,c,5);p.line(knee,hoof,c,3)
      p.box(hoof[0]-1,hoof[1],6,3,1)
    }
    leg([-24,11],-gait*16,2);leg([21,12],gait*17,2)
    const coat=id===0?5:4
    p.poly([[-39,6],[-32,-7],[-15,-9],[3,-7],[18,-10],[27,-27],[35,-32],[41,-25],[50,-19],[50,-13],[43,-10],[34,-14],[28,6],[22,17],[3,19],[-20,17],[-31,14]],coat)
    p.poly([[-33,11],[-10,13],[9,10],[22,5],[18,17],[4,21],[-23,17]],coat-1)
    p.poly([[17,-9],[22,-24],[29,-32],[35,-33],[35,-27],[28,-22],[25,-9]],2)
    p.poly([[30,-30],[30,-39],[35,-33],[38,-39],[39,-30]],coat)
    p.box(37,-25,2,2,7);p.box(44,-17,6,2,3)
    p.poly([[-35,-2],[-44,3],[-55,13+gait*6],[-53,19+gait*5],[-44,14],[-34,8]],2)
    leg([-25,12],gait*18,coat);leg([18,13],-gait*18,coat)
    p.poly([[-20,-9],[5,-9],[8,3],[-16,7]],3);p.box(-17,4,20,1,6)
    p.line([35,-25],[43,-14],2,2)
    p.line([42,-13],[49,-16],6)
    p.box(47,-18,2,1,1)
    person(p,-7,-40,id,1.12,1,{motion:phase,bend:3+gait,near:[17,19],far:[12,19],seated:true,feet:[[10,43]]})
    p.line([12,-18],[43,-15],3)
  },x,y+bob,size)
}

function clouds(p: Pixels, x:number,y:number,w:number,c:number) {
  p.poly([[x,y],[x+w*.16,y-3],[x+w*.32,y-3],[x+w*.44,y-8],[x+w*.61,y-8],[x+w*.7,y-4],[x+w*.9,y-3],[x+w,y],[x+w*.79,y+2],[x+w*.12,y+2]],c)
}

export function pine(p: Pixels,x:number,y:number,h:number,c:number) {
  p.box(x-1,y-h*.25,3,h*.25,c)
  for(let i=0;i<3;i++){
    const tip=y-h+i*h*.2
    const spread=h*(.17+i*.055)
    p.poly([[x,tip],[x-spread,tip+h*.44],[x-2,tip+h*.4],[x+spread,tip+h*.46]],c)
  }
}

export function riding(p: Pixels,t: number,m: number) {
  p.box(0,0,480,270,2)
  for(let i=0;i<49;i++)p.box(seed(i+30)*480,seed(i)*101,1,1,i%3?3:5)
  p.alpha(.32,()=>p.oval(362,67,40,40,3))
  p.oval(362,67,29,29,6)
  p.oval(371,60,28,27,2)
  clouds(p,318-t*m*2,88,122,3)
  clouds(p,84+t*m*3,48,97,3)
  p.poly([[0,153],[57,121],[118,130],[180,111],[241,129],[301,106],[356,121],[421,105],[480,131],[480,270],[0,270]],3)
  p.poly([[0,177],[53,151],[107,158],[160,146],[237,162],[306,140],[352,150],[432,136],[480,157],[480,270],[0,270]],2)
  for(let i=0;i<22;i++) {
    const x=(i*25+501-t*m*14)%501-10
    pine(p,x,177+seed(i)*10,15+seed(i+8)*37,i%4===0?3:1)
  }
  p.poly([[0,201],[79,195],[149,199],[226,188],[304,194],[394,182],[480,193],[480,270],[0,270]],3)
  p.poly([[0,219],[110,212],[227,214],[373,200],[480,202],[480,235],[352,222],[234,233],[120,240],[0,241]],4)
  for(let i=0;i<79;i++){
    const x=(seed(i+3)*510+510-t*m*47)%510-10
    const y=210+seed(i+90)*53
    p.box(x,y,2+i%8,1,y>242?2:3)
  }
  horse(p,274+t*m*11,155,1,t*m*8.1+2,1.28)
  horse(p,135+(t*10+ease((t-1.7)/2.5)*29)*m,169,0,t*m*8.5,1.48)
  for(const [x,y,h] of [[11,270,104],[55,283,64],[470,273,97]]) {
    const shift=(x+24-t*m*17+516)%516-24
    pine(p,shift,y,h,1)
  }
}

function arches(p: Pixels) {
  p.box(0,0,480,270,2)
  p.box(0,125,480,145,3)
  for(let x=-12;x<480;x+=84) {
    p.box(x,40,65,87,3)
    p.oval(x+32,74,28,34,1);p.box(x+4,73,57,53,1)
    p.oval(x+32,76,21,28,2);p.box(x+11,76,43,46,2)
    p.box(x-3,40,7,88,4);p.box(x-6,43,13,4,5)
    p.box(x-6,119,12,6,4);p.box(x+12,118,42,4,3)
  }
  p.box(0,127,480,3,4)
  p.poly([[0,213],[70,171],[401,171],[480,213],[480,270],[0,270]],4)
  for(let i=0;i<65;i++) {
    const x=seed(i+4)*480, y=176+seed(i+26)*94
    p.box(x,y,5+i%13,1,3)
  }
  p.box(0,48,480,3,4)
}
export function dance(p: Pixels,t:number,m:number) {
  arches(p)
  for(const x of [104,188,272,356]){
    const target=225+Math.sin(t*m*1.7+x)*36
    p.alpha(.11,()=>p.poly([[x-4,47],[x+4,47],[target+55,209],[target-55,209]],6))
  }
  for(let x=0;x<481;x+=3) {
    const y=43+Math.sin(x*Math.PI/160)**2*18
    p.box(x,y,3,1,3)
    if(x%12===0) p.box(x,y+1,2,3,6+Number(Math.sin(x+t*m*2)>.7))
  }
  p.oval(231,208,88,19,5);p.oval(231,207,75,12,4)
  p.box(328,190,68,5,5);p.box(333,195,5,26,2);p.box(387,195,5,26,2)
  const clap=ease((t-1.1)/.5)*m
  const reach=Math.abs(Math.sin(t*7.5))*5*clap
  person(p,360,148,1,1.85,-1,{motion:t*4*m,bend:2+clap,near:[10+reach,27-12*clap],far:[5+5*clap,22-7*clap-reach],seated:true,feet:[[11,39],[15,39]]})
  // Alternate a travelling step and a closing step, keeping the supporting shoe planted.
  const beat=t*m*2
  const phase=beat*Math.PI
  const scale=1.74
  const x=218-14*Math.cos(phase/2)
  const rise=3*Math.sin(phase)**2
  const foot=(right:boolean):Point=>{
    const local=beat%4
    const travel=Math.min(local,4-local)-(right?0:1)
    const progress=ease(travel)
    const position=204+28*progress+(right?9:-9)
    const lift=travel>0&&travel<1?7*Math.sin(travel*Math.PI)**2:0
    return [(position-x)/scale,36+(rise-lift)/scale]
  }
  const sway=Math.sin(phase)
  const sweep=Math.cos(phase*.5)
  p.oval(x,217,22-rise,3,3)
  person(p,x,217-39*scale-rise,0,scale,1,{
    motion:phase,turn:1-.17*sway*sway,bend:2*sway,
    near:[14+3*sway,8+12*sweep],far:[-14+3*sway,8-12*sweep],
    feet:[foot(false),foot(true)],
  })
  p.box(0,0,480,9,1)
}

function board(p: Pixels,x:number,y:number,id:number,motion:number,flip:number,tilt:number) {
  p.oval(x,y+16+motion,26,3,2)
  p.line([x-21,y+tilt],[x+21,y-tilt],7,2)
  p.line([x-19,y+3+tilt],[x+19,y+3-tilt],3,2)
  p.oval(x-13,y+5+tilt,3,3,2);p.oval(x+14,y+5-tilt,3,3,2)
  p.box(x-14,y+5+tilt,2,1,6);p.box(x+13,y+5-tilt,2,1,6)
  person(p,x,y-66,id,1.87,flip,{
    motion:motion*.18,bend:3+motion*.09,near:[13,19-tilt-motion*.33],far:[-13,21+tilt-motion*.34],feet:[[-7,35+tilt*.2],[8,35-tilt*.2]],
  })
}
export function skate(p: Pixels,t:number,m:number) {
  p.box(0,0,480,270,3)
  p.box(0,84,480,35,4)
  p.oval(335,83,27,27,6)
  const baseline=140
  for(let i=0;i<18;i++) {
    const w=14+seed(i+51)*20, x=(i*32+490-t*m*9)%510-10, h=17+seed(i)*41
    p.box(x,baseline-h,w,h,2);p.box(x+3,baseline-h-5,w*.55,5,2)
    for(let j=0;j<3;j++) p.box(x+5+j*6,baseline-h+9,2,3,4)
  }
  p.box(0,140,480,130,3)
  p.box(0,146,480,2,6)
  const rail=(t*m*31)%41
  for(let x=-rail;x<480;x+=41) {p.box(x,145,2,31,5);p.box(x+2,169,4,2,4)}
  p.box(0,174,480,5,2)
  p.poly([[0,187],[102,210],[165,210],[198,199],[252,199],[290,210],[394,210],[480,185],[480,270],[0,270]],5)
  p.poly([[0,192],[102,215],[169,215],[199,204],[251,204],[289,215],[395,215],[480,190],[480,270],[0,270]],4)
  for(let i=0;i<62;i++) p.box((seed(i)*510+510-t*m*42)%510,223+seed(i+45)*46,4+i%10,1,3)
  const hop=Math.sin(clamp((t-1.4)/1.5)*Math.PI)*29*m
  const secondHop=Math.sin(clamp((t-2.46)/1.3)*Math.PI)*24*m
  board(p,m?75+57*t:278,209-hop,0,hop,1,Math.round(hop*.14*Math.cos(t*2)))
  board(p,m?30+49*t:161,213-secondHop,1,secondHop,1,Math.round(secondHop*.1*Math.sin(t*2)))
}

function chair(p: Pixels,x:number,y:number,id:number,flip:number,t:number,m:number) {
  p.frame(()=>{
    p.oval(-4,0,19,20,6);p.oval(-4,0,16,17,2);p.oval(-4,0,13,14,3)
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4
      p.line([-4,0],[-4+Math.cos(angle)*13,Math.sin(angle)*14],4)
    }
    p.oval(-4,0,3,3,6)
    p.oval(21,15,6,6,5);p.oval(21,15,3,3,2)
    p.line([-6,-13],[14,-14],5,3);p.line([-3,0],[21,12],5,2)
    p.line([13,-10],[21,12],6,2);p.line([11,3],[25,3],5,2)
    p.line([-15,-29],[-12,-11],6,4);p.box(-20,-31,8,3,5)
    person(p,-8,-55,id,1.35,1,{
      bend:(id===0?0:2)+Math.sin(t*m*2+id)*.65,
      near:id===0?[12,25]:[14,22],far:id===0?[5,22]:[8,23],
      feet:[[18,40],[14,40]],seated:true,motion:t*m*2+id,
    })
    p.box(-11,-16,20,3,5)
  },x,y,flip*1.23,1.23)
}
export function sunrise(p: Pixels,t:number,m:number) {
  p.box(0,0,480,270,2)
  p.box(0,77,480,80,3)
  p.box(0,115,480,46,4)
  const sunY=128-ease(t/5)*(m?22:14)
  p.alpha(.2,()=>p.oval(240,sunY,55,55,6))
  p.oval(240,sunY,38,38,7)
  p.oval(240,sunY,31,31,8)
  for(let i=0;i<6;i++) p.box(204+i*2,sunY+14+i*3,73-i*4,1,5)
  clouds(p,35+t*m*4,84,143,4);clouds(p,289-t*m*3,75,156,3)
  for(let i=0;i<5;i++){
    const x=125+t*m*33-i*13
    const y=88+Math.abs(i-2)*6-Math.sin(t*m+i)*3
    const wing=Math.round(Math.sin(t*m*6+i)*3)
    for(const side of [-1,1])p.line([x,y],[x+side*4,y+wing],1)
  }
  p.poly([[0,157],[51,121],[105,132],[146,123],[186,146],[230,150],[255,149],[318,125],[355,131],[414,119],[480,149],[480,270],[0,270]],3)
  p.poly([[0,159],[83,150],[146,143],[222,152],[274,152],[347,144],[409,152],[480,147],[480,233],[0,233]],4)
  p.box(0,160,480,72,3)
  for(let i=0;i<23;i++){
    const radius=6+i*.7+Math.sin(i*3+t*m*2)*5
    p.box(240-radius+Math.sin(i+t*m)*6,161+i*2,radius*2,1,i%3?5:7)
  }
  for(let i=0;i<56;i++){
    const y=161+seed(i+4)*55, x=176+seed(i+39)*125
    p.box(x+(Math.sin(t*m*3+i)*5),y,3+i%23,1,i%5===0?7:5)
  }
  p.poly([[0,222],[85,213],[166,219],[244,214],[337,219],[405,210],[480,214],[480,270],[0,270]],1)
  chair(p,171,213,0,1,t,m);chair(p,308,213,1,-1,t,m)
  for(let i=0;i<34;i++){
    const x=seed(i+94)*480, y=227+seed(i+12)*44, h=4+seed(i+31)*11
    p.line([x,y],[x+Math.sin(t*m*2+i)*3,y-h],i%4===0?3:2)
  }
}
