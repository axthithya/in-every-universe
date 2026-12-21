import { NicknameCopy } from './nicknames'
import { attacks,closingMessage,emojiAt,quietAt,rounds,winnerAt } from './cussing-cues'
import { memo,useState } from 'react'
import { wrapped as w, awards, emojiNames, number as n } from './wrapped-data'
import { emojiCues,wrappedShot } from './wrapped-timeline'
import { clamp, ease } from './timeline'


type Row=readonly (string|number)[]
function Table({heads,rows}:{heads:readonly string[];rows:readonly Row[]}){
  return <table className="wrapped-table"><thead><tr>{heads.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>{values.map((value,i)=><td key={i}>{typeof value==='number'?n(value):value}</td>)}</tr>)}</tbody></table>
}
const pair=['','Crimm','Siman'],triplet=[...pair,'Combined']
function Metric({value,label}:{value:number|string;label:string}){
  return <div className="wrapped-metric"><strong>{typeof value==='number'?n(value):value}</strong><span>{label}</span></div>
}
function Duo({a,b,labels=['Crimm','Siman']}:{a:number|string;b:number|string;labels?:string[]}){
  return <div className="wrapped-duo"><Metric value={a} label={labels[0]}/><Metric value={b} label={labels[1]}/></div>
}
function Reveal({title,children,note}:{title:string;children?:React.ReactNode;note?:string}){
  return <><h2>{title}</h2>{children}{note&&<p className="wrapped-note">{note}</p>}</>
}

export function WrappedNotes(){
  const [open,setOpen]=useState(false)
  return <div className="wrapped-notes">
    <button type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>About the counts</button>
    {open&&<aside aria-label="Archive coverage and counting definitions">
      <p>Available August–December 2026 exports only. December is partial through December 16–17.</p>
      <p>Conversation entries include text and non-text or empty entries. Media counts classify entries, and one entry may represent more than one file. Matched words, phrases and nicknames count occurrences. Emoji variants are separate unless explicitly grouped.</p>
      <p>Displayed archive times have an unverified timezone. Recorded chat days and the owner-supplied Roblox Wrapped teamed-up days measure different things.</p>
      <button onClick={()=>setOpen(false)}>Close</button>
    </aside>}
  </div>
}

function CussingCaption({time:t,reduced}:{time:number;reduced:boolean}){
  function banner(title:string,note:string,age:number,length:number,kind='round'){
    const enter=ease(age/.22)
    const leave=ease((age-length+.2)/.2)
    const scale=reduced?1:kind==='ko'?1+.65*(1-enter):.9+.1*enter
    return <div className={'fight-banner '+kind} style={{opacity:enter*(1-leave),transform:'scale('+scale+')'}}>
      <h2>{title}</h2>{note&&<p>{note}</p>}
    </div>
  }
  if(t<1.6)return <Reveal title="CHALLENGER APPROACHING..."/>
  if(t<rounds[0].start)return <Reveal title="THE CUSSING CHAMPIONSHIP"/>
  if(t>=emojiAt)return null
  if(t>=quietAt){
    const age=t-quietAt
    const visible=reduced?closingMessage.length:Math.floor(closingMessage.length*clamp((age-.55)/.85))
    return <section className="chapter-dialogue gift-message" style={{opacity:ease(age/.45)*ease((emojiAt-t)/.85)}}>
      <header>September 25, 2026 &middot; Instagram</header>
      <div className="chapter-source">Selected messages</div>
      <div className="chapter-thread">
        <article className="chapter-message" data-sender="Siman" style={{opacity:ease((age-.32)/.32)}}>
          <p className="chapter-speaker">Siman</p>
          <p className="chapter-line"><span className="sr-only">{closingMessage}</span>
            <span aria-hidden="true">{closingMessage.slice(0,visible)}<span className="pending">{closingMessage.slice(visible)}</span></span>
          </p>
        </article>
      </div>
    </section>
  }
  if(t>=winnerAt){
    const age=t-winnerAt
    const strike=ease(age/.34)
    const ribbon=ease((age-.45)/.38)
    const settle=ease((age-1.05)/.42)
    return <div className="champion" style={{opacity:strike*ease((quietAt-t-.85)/.65)}}>
      <h2 style={{transform:reduced?undefined:`scale(${1+.58*(1-strike)})`}}>SIMAN PAUDEL</h2>
      <p className="champion-ribbon" style={{clipPath:`inset(0 ${(1-ribbon)*50}%)`}}>PROFESSIONAL CURSER</p>
      <p className="wrapped-note" style={{opacity:settle,transform:reduced?undefined:`translateY(${(1-settle)*65}%)`}}>UNDISPUTED CHAMPION OF 2026</p>
    </div>
  }
  const index=rounds.findIndex(cue=>t<cue.end)
  const cue=rounds[index]
  if(t>=cue.ko){
    const age=t-cue.ko
    if(index===3)return age<.5?null:banner('GAME OVER',age>1.15?cue.win:'',age-.5,cue.end-cue.ko-.5,'over')
    if(age<.96)return banner('K.O.','',age,.96,'ko')
    return banner(cue.win,'',age-.96,cue.end-cue.ko-.96,'win')
  }
  if(t<cue.attack-.55){
    const names=['A NORMAL CONVERSATION','THE ANIMAL KINGDOM','THE FORK INCIDENT','LAST CHANCE, BRO.']
    return banner(index===3?'FINAL ROUND':'ROUND 0'+(index+1),names[index],t-cue.start,1.55)
  }
  if(t<cue.attack)return banner('FIGHT!','',t-cue.attack+.55,.55,'ko')
  if(index===3&&t>=cue.reply&&t<cue.reply+1.1)return banner('BOSS MODE ACTIVATED','',t-cue.reply,1.1,'win')
  return <span className="sr-only">{cue.weak}. {t>=cue.reply&&attacks[index].join(', ')}</span>
}

export const WrappedView=memo(function WrappedView({time,reduced}:{time:number;reduced:boolean}){
  const {shot,local:t}=wrappedShot(time)
  let content:React.ReactNode
  switch(shot){
    case 'intro':
      if(t<4)content=null
      else if(t<7)content=<Reveal title="IT STARTED WITH ONE MESSAGE."/>
      else if(t<13)content=<Metric value={reduced?w.entries.Combined[2]:Math.max(1,Math.round(w.entries.Combined[2]*ease((t-7)/3.4)))} label="Conversation entries later..."/>
      else content=<Reveal title="TWO PROFESSIONAL YAPPERS"><p>OUR 2026 WRAPPED</p></Reveal>
      break
    case 'platforms':
      if(t<5.5)content=<Duo a={w.entries.Roblox[2]} b={w.entries.Instagram[2]} labels={['Roblox','Instagram']}/>
      else if(t<12)content=<Reveal title={n(w.entries.Combined[2])+" COMBINED ENTRIES"} note={`Roblox ${w.platformShare[0]}% · Instagram ${w.platformShare[1]}%`}><Table heads={triplet} rows={Object.entries(w.entries).map(([key,row])=>[key,...row])}/></Reveal>
      else content=<Reveal title={n(w.text.Total[2])+" ACTUAL TEXT MESSAGES"}><Table heads={triplet} rows={Object.entries(w.text).map(([key,row])=>[key,...row])}/></Reveal>
      break
    case 'novels':
      if(t<6)content=<Reveal title="WE ACCIDENTALLY WROTE FIVE NOVELS"><Table heads={['','Words']} rows={Object.entries(w.words).slice(0,4)}/></Reveal>
      else content=<Reveal title={`${n(w.words.combined)} WORDS`} note={`${n(w.words.characters)} text characters · Comparison uses ~${n(w.words.novel)} words per novel`}><p>Almost five novels’ worth of conversation.</p></Reveal>
      break
    case 'cussing':content=<CussingCaption time={t} reduced={reduced}/>;break
    case 'emoji':{
      const {crimm,siman,ban,stamp,end}=emojiCues
      if(t<crimm){
        content=<div style={{opacity:ease(t/.62)*ease((crimm-t)/.4)}}>
          <Reveal title="THE EMOJI BATTLE" note={n(w.emoji.hands)+' middle-finger variants combined'}>
            <Duo a={w.emoji.Crimm[0][1]} b={w.emoji.Siman[0][1]} labels={['Crimm \u00b7 Crying','Siman \u00b7 middle finger']}/>
          </Reveal>
        </div>
      }else if(t<ban){
        const person=t<siman?'Crimm':'Siman'
        const age=t-(t<siman?crimm:siman)
        content=<div style={{opacity:ease(age/.46)*ease((6-age)/.42)}}>
          <Reveal title={person==='Crimm'?'CRIMM \u2014 SARCASTIC AHH CRY':'SIMAN \u2014 PROFESSIONAL DISRESPECTER'}/>
          <ol className="sr-only">{w.emoji[person].map(([icon,value])=><li key={icon}>{emojiNames[icon]} {n(value)}</li>)}</ol>
        </div>
      }else{
        const land=ease((t-stamp+.22)/.22)
        content=<div className="ban-stamp" style={{opacity:land*ease((end-t)/.42),
          transform:'rotate(-7deg) scale('+(reduced?1:1+1.1*(1-land))+')'}}>OFFICIALLY BANNED</div>
      }
      break
    }
    case 'nicknames':content=<NicknameCopy time={t} reduced={reduced}/>;break
    case 'omg':content=<Reveal title="OMG ADDICT — CRIMM" note="Repeated-letter variations included"><Duo a={w.omg[0]} b={w.omg[1]}/></Reveal>;break
    case 'typing':
      content=t<10?<Reveal title="THE DRAMATIC TYPING CHAMPIONSHIP"><Table heads={pair} rows={w.typing}/></Reveal>:<Reveal title={w.median+" WORDS EACH"} note="Median text-message length"><Duo a={w.typing[4][1]} b={w.typing[4][2]} labels={['Crimm · Longest in words','Siman · Longest in words']}/></Reveal>
      break
    case 'media':
      content=t<11?<Reveal title="MORE THAN JUST TEXT" note="Classified Instagram media entries"><Table heads={triplet} rows={w.media}/></Reveal>:<Reveal title="PODCAST QUEEN"><Metric value={w.media[1][3]} label="Audio entries"/><p>{n(w.media[1][2])} FROM YOU ALONE</p></Reveal>
      break
    case 'city':
      content=t<10?<Reveal title="OUR MONTHS TOGETHER" note="December is partial · available exports through Dec 16–17"><Table heads={['Month','Texts','Entries']} rows={w.months}/></Reveal>:<Reveal title="OCTOBER WAS OUR YAPPING ERA"><Metric value={w.months[2][2]} label="Conversation entries"/></Reveal>
      break
    case 'calendar':
      content=t<7?<Reveal title="OUR FRIENDSHIP CALENDAR"><Table heads={['','Days']} rows={[['Active conversation',w.calendar.active],['Both sent text',w.calendar.bothText],['Active on both platforms',w.calendar.bothPlatforms]]}/></Reveal>:<Reveal title={w.calendar.streak+" DAYS IN A ROW"} note={`Recorded conversation on approximately ${w.calendar.share}% of days in archive range`}><p>Longest recorded conversation streak</p></Reveal>
      break
    case 'peak':
      content=t<5?<Reveal title="PEAK YAPPING DAY" note={w.peak.date}><Duo a={w.peak.days[0][1]} b={w.peak.entries} labels={['Text messages','All entries']}/></Reveal>:t<11?<Reveal title="MOST ACTIVE TEXT DAYS"><Table heads={['Date','Texts']} rows={w.peak.days}/></Reveal>:<Reveal title="BIGGEST ROBLOX CHAT DAY" note={w.peak.robloxDate}><Metric value={w.peak.roblox} label="Messages"/></Reveal>
      break
    case 'midnight':
      content=<Reveal title="THE MIDNIGHT CLUB" note={`Midnight–5 AM · ~${w.midnight.share}% of classified texts · displayed archive times`}><Metric value={w.midnight.texts} label="Text messages"/></Reveal>
      break
    case 'ordinary':{
      const [title,count,label]=w.ordinary[Math.min(5,Math.floor(t/3.5))]
      content=<Reveal title={title}><Metric value={count} label={label}/></Reveal>
      break
    }
    case 'gaming':
      content=t<7?<Reveal title="OUR GAMING WRAPPED"><Table heads={['','']} rows={[['Roblox chat messages',w.gaming.texts],['Active Roblox chat days',w.gaming.chatDays],['Recorded invitation entries',w.gaming.invites],['Roblox mentions',w.gaming.roblox],['Ability Arena mentions',w.gaming.arena]]}/></Reveal>:t<11?<Reveal title={`${w.gaming.teamed} DAYS TEAMED UP`} note="Owner-supplied Roblox Wrapped"/>:<Reveal title="YOUR MOST-PLAYED-WITH FRIEND"><strong className="wrapped-friend">{w.gaming.friend}</strong></Reveal>
      break
    case 'cabinet':{
      const [title,who,value,label]=awards[Math.min(11,Math.floor(t))]
      content=t>=12?<Reveal title="THE ACHIEVEMENT CABINET"/>:<Reveal title={title} note={`${who?who+' · ':''}${n(value)} ${label}`}/>
      break
    }
    case 'ending':content=t>=3.7?<Reveal title="THE LITTLE THINGS."/>:null;break
  }
  return <section data-wrapped-shot={shot} className={`wrapped-copy wrapped-${shot}`} style={{opacity:reduced?1:ease(t/.34)*(shot==='platforms'?ease((18-t)/.5):1)}} aria-label="2026 Wrapped">{content}</section>
})
