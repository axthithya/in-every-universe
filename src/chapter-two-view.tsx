import { beats, calendarCue, conversationAt, conversations, rewindMonths } from './chapter-two'
import { chapterShot } from './chapter-two-art'
import { clamp, ease } from './timeline'

export function ChapterTwo({time,reduced}:{time:number;reduced:boolean}){
  const shot=chapterShot(time)
  const current=conversationAt(time)
  if(current){
    const {line,group}=current
    const age=time-line.at
    const index=group.lines.indexOf(line)
    const advance=reduced?1:ease(age/.48)
    const first=Math.max(0,index-2)
    const from=Math.max(0,first-Number(advance<1))
    return <section className="chapter-dialogue" style={{opacity:ease((time-group.lines[0].at)/.32)*ease((group.end-time)/.65)}} aria-label="Selected messages">
      <header>{shot==='field'&&<span className="chapter-earlier">Earlier · </span>}{group.date}</header>
      <div className="chapter-source">Selected messages</div>
      <div className="chapter-thread">
        {group.lines.slice(from,index+1).map((message,offset)=>{
          const slot=from+offset-first+(first>0?1-advance:0)
          const current=message===line
          const visible=current&&!reduced?Math.floor(message.text.length*clamp(age/Math.min(.85,message.text.length*.019+.1))):message.text.length
          return <article key={message.at} className={'chapter-message'+(message.highlight?' chapter-highlight':'')}
            data-current={current?'true':undefined} data-sender={message.sender} data-highlight={message.highlight?'true':undefined}
            aria-hidden={slot<0||slot>=3?true:undefined}
            style={{top:slot/3*100+'%',opacity:slot<0?1-advance:current?ease(age/.32):.78}}>
            <p className="chapter-speaker">{message.sender}</p>
            <p className="chapter-line"><span className="sr-only">{message.text}</span>
              <span aria-hidden="true">{message.text.slice(0,visible)}<span className="pending">{message.text.slice(visible)}</span></span>
            </p>
          </article>
        })}
      </div>
    </section>
  }
  if(shot==='phone'){
    const instagram=conversations[0]
    return <section className="sr-only" aria-label="Selected Instagram messages">
      <p>{instagram.date}</p>
      <ol>{instagram.lines.map(message=><li key={message.at}>{message.sender}: {message.text}</li>)}</ol>
    </section>
  }
  if(shot==='rewind'){
    const position=clamp((time-calendarCue.start)/calendarCue.interval,0,4)
    const index=Math.floor(position),flip=ease((position-index-.7)/.3)
    return <div className="chapter-calendar" style={{opacity:1-.72*flip,transform:reduced?undefined:`translateY(${flip*8}px)`}}>
      <span>{rewindMonths[index]}</span><span>2026</span>
    </div>
  }
  if(shot==='laptop'&&time<beats.laptop+3.8)return <p className="chapter-date" style={{opacity:ease((time-beats.laptop)/.55)*ease((beats.laptop+3.8-time)/.7)}}>August 6, 2026 · Roblox</p>
  return null
}
