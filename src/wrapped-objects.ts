import { Pixels, mix, seed } from './pixels'
import { ease } from './timeline'
import { drawIcon } from './wrapped-icons'

export function bubble(p:Pixels,x:number,y:number,w=22,h=10,c=5){
  p.box(x+2,y,w-4,h,c);p.box(x,y+2,w,h-4,c)
  p.poly([[x+4,y+h-1],[x+9,y+h-1],[x+4,y+h+3]],c)
  p.box(x+4,y+3,w*.51,1,2);p.box(x+4,y+5,w*.32,1,3)
}
export function laptop(p:Pixels,x:number,y:number,scale=1){
  p.frame(()=>{
    p.box(0,0,106,63,5);p.box(2,2,102,59,1);p.box(6,6,94,49,3)
    for(let i=0;i<5;i++)bubble(p,14+(i%2)*38,11+i*8,24+i%3*7,5,4+i%3)
    p.poly([[0,62],[106,62],[123,75],[-17,75]],6)
    p.box(-17,75,140,3,3)
    for(let i=0;i<12;i++)p.box(i*8+5,66,5,2,3)
    p.box(42,71,22,2,4)
  },x,y,scale)
}
export function phone(p:Pixels,x:number,y:number,scale=1){
  p.frame(()=>{
    p.box(2,0,40,82,5);p.box(0,3,44,76,5);p.box(3,3,38,76,1)
    p.box(6,8,32,65,3);p.box(17,4,10,1,7);p.box(16,76,12,1,6)
    for(let i=0;i<5;i++)bubble(p,9+(i%2)*8,15+i*11,17+i%2*6,6,5+i%2)
  },x,y,scale)
}
export function arcade(p:Pixels,x:number,y:number){
  p.poly([[x+9,y],[x+128,y],[x+137,y+14],[x+130,y+106],[x+142,y+121],[x+140,y+169],[x,y+169],[x,y+119],[x+12,y+101],[x,y+14]],5)
  p.box(x+7,y+8,125,19,7);p.box(x+13,y+12,113,11,2)
  p.box(x+17,y+32,106,68,1);p.box(x+22,y+37,96,57,3)
  p.poly([[x+17,y+103],[x+123,y+103],[x+136,y+118],[x+4,y+118]],6)
  p.box(x+34,y+101,3,13,2);p.oval(x+36,y+100,5,4,8)
  p.oval(x+100,y+111,5,3,7);p.oval(x+114,y+111,5,3,4)
  p.box(x+12,y+127,114,42,3)
  p.box(x+62,y+134,13,20,2);p.box(x+65,y+141,7,2,6)
}
export function cassette(p:Pixels,x:number,y:number,t:number,scale=1){
  p.frame(()=>{
    p.box(3,0,108,63,5);p.box(0,3,114,57,5)
    p.box(4,5,105,42,7);p.box(8,15,97,29,3)
    p.box(42,23,29,13,2);p.box(45,26,23,6,5)
    for(const cx of [28,85]){
      p.oval(cx,29,13,13,6);p.oval(cx,29,10,10,2)
      for(let j=0;j<5;j++){const a=j*Math.PI*.4+t*2.8;p.box(cx+Math.cos(a)*7,29+Math.sin(a)*7,2,2,7)}
      p.oval(cx,29,3,3,6)
    }
    p.poly([[20,61],[27,48],[87,48],[96,61]],2)
    for(let i=0;i<5;i++)p.box(35+i*11,54,3,2,5)
  },x,y,scale)
}
export function clock(p:Pixels,x:number,y:number,r:number,t:number){
  p.oval(x,y,r+4,r+4,4);p.oval(x,y,r,r,6);p.oval(x,y,r-3,r-3,2)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    p.box(x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9),i%3?1:3,i%3?1:3,7)
  }
  p.line([x,y],[x+Math.sin(t*.23)*r*.53,y-Math.cos(t*.23)*r*.53],8,2)
  p.line([x,y],[x+Math.sin(t*.81)*r*.74,y-Math.cos(t*.81)*r*.74],6)
  p.oval(x,y,3,3,7)
}
export function moon(p:Pixels,x:number,y:number,r:number){
  p.oval(x,y,r,r,7);p.oval(x+r*.43,y-r*.28,r*.85,r*.85,1)
}
export function bookshelf(p:Pixels,s:number,m:number,exit=false){
  p.box(0,0,480,270,1)
  p.box(57,10,366,213,3);p.box(65,18,350,199,2)
  for(let i=0;i<100;i++){
    const x=64+seed(i+20)*352,y=16+seed(i+334)*205
    p.box(x,y,3+i%18,1,i%4?3:4)
  }
  p.box(60,82,361,6,4);p.box(60,168,361,8,5);p.box(60,176,361,4,3)
  for(const x of [62,412]){p.box(x,14,8,208,5);p.box(x+2,14,1,207,6)}
  for(let j=0;j<5;j++){
    const grow=ease((s-1.45-j*.62)/.76)
    if(!grow)continue
    const h=51+seed(j+15)*22
    const exitMove=exit&&j===2?ease((s-1)/2)*m:0
    const x=126+j*46+exitMove*21,y=168-h*grow-exitMove*21,w=30+j%2*4
    p.ctx.save()
    p.ctx.beginPath();p.ctx.rect(60,0,360,168);p.ctx.clip()
    p.box(x+4,y,w,h,j%2?4:6);p.box(x,y+2,7,h-2,2)
    p.box(x+4,y+6,w,2,7);p.box(x+4,y+h-7,w,2,4)
    for(let k=0;k<3;k++)p.box(x+12,y+15+k*4,10+k%2*3,1,3)
    p.oval(x+17,y+h-18,4,4,4)
    p.ctx.restore()
  }
}
export function bookSpread(p:Pixels,t:number){
  const open=ease(t/1.4)
  p.poly([[240,62],[240-125*open,39],[240-136*open,143],[240,171],[240+136*open,143],[240+125*open,39]],4)
  for(const side of [-1,1]){
    p.poly([[240,63],[240+side*119*open,44],[240+side*126*open,137],[240,162]],7)
    p.poly([[240,63],[240+side*18*open,59],[240+side*17*open,158],[240,162]],6)
  }
  const symbols=['tape','watch','book','bowl','planet','paw','star']
  if(open>.7)for(let i=0;i<symbols.length;i++){
    const right=i>=4,index=right?i-4:i
    const x=(right?261:136)+(index%2)*39,y=62+Math.floor(index/2)*45
    p.alpha(ease((t-1.15-i*.11)/.45),()=>drawIcon(p,symbols[i],x,y,1.65))
  }
}
export function cabinet(p:Pixels,t:number,m:number,icons:readonly string[]){
  const pull=ease((t-9)/3)*m
  const scale=mix(1.11,.92,pull)
  p.frame(()=>{
    p.box(74,7,333,203,3);p.box(83,17,317,184,2)
    for(let i=0;i<80;i++)p.box(76+seed(i)*329,9+seed(i+202)*199,4+i%13,1,i%3?3:4)
    p.box(70,8,341,7,5);p.box(78,201,326,9,5)
    for(let i=0;i<3;i++)p.box(83,74+i*57,316,6,5)
    for(let i=0;i<icons.length;i++){
      const week=ease((t-i)/.5),x=103+i%4*75,y=34+Math.floor(i/4)*57
      if(week===0)continue
      p.alpha(week,()=>{
        p.box(x-3,y+25,41,5,4);p.box(x,y+24,35,3,6)
        drawIcon(p,icons[i],x+4,y-(1-week)*16*m,1.45)
      })
    }
  },240*(1-scale),83*(1-scale),scale)
}
