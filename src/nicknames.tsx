import { Pixels,mix,seed,type Point } from './pixels'
import { ease,clamp } from './timeline'
import { nicknameCues as cue } from './wrapped-timeline'
import { rat } from './cussing-art'
import { drawIcon } from './wrapped-icons'

const clusters=[
  ['Crim','Crom','Cream','Cream Chan','Aathithya','Aathaithya','Aathathya','Vasanth'],
  ['Best bro','My dear best bro','Brotha','Brow','Twin','Birthday boy','Birthday boi','Kuchupuchu'],
  ['Princess','Mr Steel','Tuff man','Weirdo screenager'],
  ['Oldie','Oldie bro','Old man','Grandpa','Old rat','Oldie rat'],
  ['Shortie','Short king','Super average short king'],
  ['Yoda','Baby Yoda','Old Yoda','Dumbass Yoda','Overstimulated Baby Yoda'],
  ['Dog','Random dog','Stray dog','Good dog','Rat','Donkey','Smart cow','Horse'],
  ['Loser','Idiot','Stupid','Dumbo','Dumbass','Fool','Weirdo'],
  ['Peasant','Lazy ass','Stranger','Gay bro','Yag bro','Neplai bro'],
  ['My personal diary','My life savior','My savior','Gem bro'],
]
const species=[
  'Rat','Rude rat','Old rat','Oldie rat','Dramatic rat','Evil rat','Stupid rat','Dumb rat',
  'Loser rat','Pathetic rat','Useless rat','Unlucky rat','Corny rat','Giraffe rat','Stranger rat',
  'Smart rat','Hygienic rat','Funny rat','Dead rat','Bald rat','Villain rat','Fuckass rat',
  'Fucking rat','Stupid stinky rat','Rat boy','Rat fellow','Rude ass rat',
  'Multiple personality disorder rat','Little slender rat','Stupid dumb rat',
]
const exchange=[
  {at:0,sender:'Crimm',text:'chat gpt really had to leave all his other works and remember u some random dudes bday',typing:3},
  {at:3.9,sender:'Crimm',text:'wow',typing:.28},
  {at:5,sender:'Siman',text:'Random duded no bro you my best bro now',typing:2.1},
] as const
const endLines=['Some names were jokes.','Some became habits.','Some were your way of showing affection.']
const highlighted=[[6,7,8],[0,3,4,5],[1,2,9]]
const bestBro=cue.chat+exchange[2].at+exchange[2].typing*(exchange[2].text.indexOf('best bro')+8)/exchange[2].text.length
const stars=Array.from({length:105},(_,i)=>[seed(i+90)*480,seed(i+302)*212,i%3+2])
const groupTime=(cue.universe-cue.map)/clusters.length
const groupAt=(t:number)=>clamp(Math.floor((t-cue.map)/groupTime),0,clusters.length-1)
const groupAge=(t:number)=>t-cue.map-groupAt(t)*groupTime
const pairTime=(cue.peak-cue.tree)/(species.length/2)
const pairAt=(t:number)=>clamp(Math.floor((t-cue.tree)/pairTime),0,14)
const fade=(t:number,a:number,b:number,d=.4)=>ease((t-a)/d)*ease((b-t)/d)
const center:Point=[240,108]
function node(i:number,count:number):Point{
  const side=i%2?1:-1
  const row=Math.floor(i/2)
  const rows=Math.ceil((count-i%2)/2)
  return [240+side*(85+Math.sin(row*2)*13),108+(row-(rows-1)/2)*42]
}
function light(p:Pixels,x:number,y:number,r:number){
  p.alpha(.13,()=>p.oval(x,y,r*4,r*4,6))
  p.alpha(.28,()=>p.oval(x,y,r*2,r*2,7))
  p.oval(x,y,r,r,8)
}
function connect(p:Pixels,from:Point,to:Point,k:number,tone=4){
  const x=mix(from[0],to[0],k),y=mix(from[1],to[1],k)
  p.line(from,[x,y],tone)
  if(k>0)light(p,x,y,1)
}
function web(p:Pixels,t:number,m:number,highlight:readonly number[]=[]){
  const pull=ease((t-cue.universe+.8)/2)*m
  for(const [i,group] of clusters.entries()){
    const age=t-cue.map-i*groupTime
    if(age<0)break
    const a=i*2.4+.13*Math.sin(t*.24)*m
    const hub:Point=[240+Math.cos(a)*(157-32*pull),108+Math.sin(a)*(87-26*pull)]
    p.alpha(highlight.length?(highlight.includes(i)?1:.21):.45+pull*.5,()=>{
      connect(p,center,hub,ease(age/.65),highlight.includes(i)?7:3)
      group.forEach((_,j)=>{
        const b=a+j*2.4
        const leaf:Point=[hub[0]+Math.cos(b)*(23+j*3),hub[1]+Math.sin(b)*(13+j*2)]
        connect(p,hub,leaf,ease((age-.3-j*.06)/.5),highlight.includes(i)?6:3)
      })
    })
  }
}
function specimen(p:Pixels,id:number,x:number,y:number,t:number,m:number){
  const beat=Math.sin(t*10+id)*m
  const hop=[6,17,21,22,26,29].includes(id)?Math.abs(beat)*12:0
  const flat=id===18
  const tall=id===13||id===28||id===29
  p.frame(()=>{
    if(id===4)p.alpha(.35,()=>p.poly([[-5,-43],[5,-43],[21,3],[-21,3]],6))
    if(id===20||id===29)p.poly([[-2,-10],[-26,-16+beat*2],[-19,0],[1,-4]],7)
    rat(p,0,0,1,beat*2,tall)
    const h=tall?21:10
    if(id===2||id===3)p.line([13,0],[13,-10],7,2)
    if(id===5||id===20)p.line([3,-14],[9,-11],0,2)
    if([8,9,10].includes(id))p.box(8,-7+beat,1,5,8)
    if(id===11)p.box(16,-38+ease((t%1)*2)*34,6,5,6)
    if(id===12){p.oval(15,-6,3,6,7);p.box(14,-9,1,7,4)}
    if(id===15){p.oval(7,-11,4,4,1);p.oval(7,-11,3,3,6);p.box(7,-11,1,1,1)}
    if(id===16||id===19||id===29)drawIcon(p,'star',2,-h-15,.65)
    if(id===23)for(let i=0;i<3;i++)p.oval(-9+i*4,-17-i*4+beat,3,2,4)
    if(id===24)drawIcon(p,'star',-7,-10,.5)
    if(id===25){p.box(-1,-19,9,6,5);p.box(-4,-14,15,2,8)}
    if(id===27)p.box(5,-12,Math.sin(t*10*m)>0?5:1,2,1)
  },x,y-hop,id===28?1:1.75,flat?.45:1.75)
}
const branches:Point[]=species.map((_,i)=>{
  const angle=(i%6)*Math.PI/3+.28+Math.sin(i*2.4)*.27
  const radius=.24+Math.floor(i/6)*.18
  return [240+Math.cos(angle)*radius*219,94+Math.sin(angle)*radius*81]
})
function tree(p:Pixels,t:number,m:number){
  const age=(t-cue.tree)/pairTime
  const pair=pairAt(t)
  const peak=ease((t-cue.peak+.25)/.6)
  const root:Point=[240,90]
  for(let i=0;i<species.length;i++){
    const unlock=age-Math.floor(i/2)-(i%2)*.15
    if(unlock<0)break
    const point=branches[i]
    p.alpha(.28+.72*peak,()=>{
      connect(p,i<6?root:branches[i-6],point,ease(unlock/.4),4)
      p.alpha(ease(unlock/.35),()=>rat(p,point[0],point[1],.65,Math.sin(t*8+i)*m,i===13))
    })
  }
  p.alpha(1-peak,()=>{
    for(let side=0;side<2;side++){
      const id=pair*2+side
      const appear=ease((age-pair-side*.08)/.22)
      const x=side?350:130
      connect(p,root,[x,113],appear)
      p.alpha(appear,()=>specimen(p,id,x,110+(1-appear)*14*m,t,m))
    }
  })
}
export function nicknameArt(p:Pixels,t:number,m:number){
  p.alpha(fade(t,.4,cue.end,1.1),()=>{
    for(const [x,y,c] of stars)p.box(x,y+Math.sin(t*.4+x)*m,1,1,c)
  })
  if(t<cue.tree){
    const zoom=ease((t-cue.rat+1.35)/1.55)*m
    p.alpha(1-ease((t-cue.rat)/1.1),()=>p.frame(()=>web(p,t,m),-328*zoom,-63*zoom,1+zoom))
    if(t>1.95&&t<cue.map)p.alpha(fade(t,1.95,cue.map,.5),()=>{
      for(let i=0;i<7;i++){
        const a=i*2.4
        connect(p,center,[240+Math.cos(a)*78,108+Math.sin(a)*48],ease((t-1.95-i*.14)/1.1),5)
      }
    })
    const group=clusters[groupAt(t)]
    const age=groupAge(t)
    if(t>=cue.map&&t<cue.universe)p.alpha(fade(age,0,groupTime,.16),()=>{
      for(let i=0;i<group.length;i++)connect(p,center,node(i,group.length),ease((age-i*.055)/.34),5)
    })
    const pulse=1+Math.sin(t*5)*.24*m
    if(t>cue.rat-.85){
      const focus=ease((t-cue.rat+.85)/1.1)
      const x=mix(328,240,focus),y=mix(63,108,focus)
      p.alpha(fade(t,cue.rat-.85,cue.rat+.45,.25),()=>light(p,x,y,3*pulse))
    }
    p.alpha(ease(t/.5)*(1-ease((t-cue.rat)/.6)),()=>light(p,240,mix(135,108,ease((t-3)/1.8)),pulse*2))
    if(t>cue.rat)p.alpha(fade(t,cue.rat,cue.tree),()=>rat(p,240,123,2.3,Math.sin(t*10)*m))
  }else if(t<cue.return){
    p.alpha(fade(t,cue.tree,cue.return,.45),()=>tree(p,t,m))
  }else{
    const line=Math.min(2,Math.floor((t-cue.return)/2))
    const leaves=1-ease((t-cue.favourite)/4)
    const zoom=mix(.71,1,ease((t-cue.return)/1.35))*m+(1-m)
    if(leaves>0)p.alpha(ease((t-cue.return)/.8)*leaves,()=>p.frame(
      ()=>web(p,cue.universe+2+(t-cue.return)*.45,m,highlighted[line]),240*(1-zoom),108*(1-zoom),zoom))
    const glow=ease((t-bestBro)/.48)
    const split=ease((t-cue.stars)/1.15)
    const meet=ease((t-cue.stars-1.05)/1.95)
    const spread=m?split*(1-meet):t>=cue.stars&&t<cue.end-.4?.42:0
    p.alpha(ease((t-cue.return)/.4)*(1-ease((t-cue.end+.25)/.8)),()=>{
      for(const side of [-1,1])light(p,240+side*24*spread,108+side*8*spread,2+glow*2-split)
    })
  }
}
export function NicknameCopy({time:t,reduced}:{time:number;reduced:boolean}){
  const motion=Number(!reduced)
  if(t<cue.map)return <div className="names-opening">
    <p style={{opacity:fade(t,.4,3.95)}}>Apparently, one name wasn't enough for me.</p>
    <strong className="names-origin" style={{opacity:fade(t,1.95,cue.map)}}>CRIMM</strong>
    <p style={{opacity:fade(t,1.95,3.95)}}>So you kept giving me new ones.</p>
    <h2 style={{opacity:fade(t,3.8,cue.map)}}>THE NICKNAME COLLECTION</h2>
  </div>
  if(t<cue.universe){
    const index=groupAt(t)
    const group=clusters[index]
    const age=groupAge(t)
    const length=groupTime
    return <div className={'names-map cluster-'+index} style={{opacity:fade(age,0,length,.15)}}>
      <strong>CRIMM</strong>
      {group.map((name,i)=>{
        const [x,y]=node(i,group.length)
        const enter=ease((age-i*.055)/.32)
        const shift=index===6?Math.sin(t*8+i)*3:index===7||index===8?(1-enter)*12:0
        return <span key={name} style={{[i%2?'left':'right']:(i%2?x+6:486-x)/4.8+'%',top:y/2.7+'%',
          opacity:enter,transform:"translateY(-50%) translateY("+shift*motion+"px)"}}>{name}</span>
      })}
    </div>
  }
  if(t<cue.tree)return <div className="names-bottom">
    <p style={{opacity:fade(t,cue.universe,cue.rat+.15)}}>And then there's this...</p>
    {t>=cue.rat+.15&&<h2 style={{opacity:ease((t-cue.rat-.15)/.4)}}>YOUR ENTIRE RAT COLLECTION</h2>}
  </div>
  if(t<cue.peak){
    const pair=pairAt(t)
    return <div className="names-tree" style={{opacity:fade(t,cue.tree,cue.peak,.22)}}>
      <h2>YOUR ENTIRE RAT COLLECTION</h2>
      {species.slice(pair*2,pair*2+2).map((name,i)=><span key={name} style={{opacity:ease(((t-cue.tree)/pairTime-pair-i*.08)/.18)}}>{name}</span>)}
    </div>
  }
  if(t<cue.return)return <h2 className="names-bottom" style={{opacity:fade(t,cue.peak,cue.return)}}>At this point, I think you've discovered an entire species.</h2>
  if(t<cue.favourite){
    const i=Math.floor((t-cue.return)/2)
    const start=cue.return+i*2
    const names=[['Dumbo','Rat','Old Yoda'],['Cream Chan','Oldie','Brow'],['Twin','My personal diary','Gem bro']][i]
    return <>
      <div className="names-memory" style={{opacity:fade(t,start,start+2)}}>
        {names.map((name,j)=><span key={name} style={{transform:reduced?undefined:`translateY(${Math.sin(t*2+j)*3}px)`}}>{name}</span>)}
      </div>
      <p className="names-bottom" style={{opacity:fade(t,start,start+2)}}>{endLines[i]}</p>
    </>
  }
  if(t<cue.bro)return <p className="names-bottom" style={{opacity:fade(t,cue.favourite,cue.bro,.65)}}>But out of everything you've ever called me, there's one that'll always be my favourite.</p>
  if(t>=cue.stars)return null
  return <>
    <h2 className="names-best" style={{opacity:fade(t,cue.bro,cue.stars,.55)}}>BEST BRO</h2>
    {t>=cue.chat&&<section className="names-exchange" aria-label="Selected Instagram messages" style={{opacity:fade(t,cue.chat,cue.stars,.75)}}>
      <header>September 22, 2026 &middot; Instagram</header>
      {exchange.filter(message=>t>=cue.chat+message.at).map(message=>{
        const age=t-cue.chat-message.at
        const shown=reduced?message.text.length:Math.floor(message.text.length*clamp(age/message.typing))
        return <article key={message.at} style={{opacity:ease(age/.28)}}>
          <p className="chapter-speaker">{message.sender}</p>
          <p className="names-line"><span className="sr-only">{message.text}</span>
            <span aria-hidden="true">{message.text.slice(0,shown)}<span className="pending">{message.text.slice(shown)}</span></span>
          </p>
        </article>
      })}
    </section>}
  </>
}
