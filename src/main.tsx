import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createRenderer } from './art'
import { screening } from './screening'
import { Pixels } from './pixels'
import { Score } from './score'
import { clamp, duration, ease, prologueEnd, Timeline, wrappedStart } from './timeline'
import { wrappedShot } from './wrapped-timeline'
import { WrappedNotes, WrappedView } from './wrapped-package'
import { captions, cut, loadCue, messages, shotAt } from './prologue'
import { approachCamera } from './space'
import { roomTimes } from './places'
import { ChapterTwo } from './chapter-two-view'
import { chapterShot } from './chapter-two-art'
import '@fontsource/pixelify-sans/latin-400.css'
import '@fontsource/pixelify-sans/latin-700.css'
import './style.css'

const goldMix=(amount:number)=>`color-mix(in srgb,#f7c850 ${amount*100}%,#f4f4f4)`

function MessageGroup({ t, reduced }: { t: number; reduced: boolean }) {
  if(t<cut.dialogue || t>=cut.approach) return null
  const active=messages.find(message=>t>=message.start&&t<message.end)
  const opacity=ease((t-cut.dialogue)/.5)*ease((cut.approach-t)/.85)
  const progress=active?clamp((t-active.start)/(active.done-active.start)):0
  const revealProgress=active?.id==='I36811'?progress<.48?.48*Math.pow(progress/.48,1.7):.48+.52*(progress-.48)/.52:progress
  const visible=active?(reduced?active.text.length:Math.floor(active.text.length*revealProgress)):0
  const typed=active?.text.slice(0,visible)??''
  const highlight=active?.id==='I36816'?typed.indexOf('what if'):-1

  return <section className="conversation" aria-label="Selected messages" style={{opacity}}>
    <header>Oct 15, 2026 <span aria-hidden="true">·</span> Instagram</header>
    <div className="source">Selected messages</div>
    {active&&<article key={active.id} data-quote={active.id} style={{
      opacity:(active.id==='I36806'||active.id==='family')&&t>active.done?(.78+.22*Math.cos((t-active.done)*Math.PI*2))*ease((active.end-t)/.5):ease((t-active.start)/.32)*ease((active.end-t)/.5),
      transform:reduced?undefined:`translateY(${10*(1-ease((t-active.start)/.45))-6*ease((t-active.end+.45)/.45)}px)`,
    }}>
      <h2>{active.sender}</h2>
      <p>
        <span className="sr-only">{active.text}</span>
        <span aria-hidden="true">{highlight<0?typed:<>{typed.slice(0,highlight)}<span style={{color:goldMix(ease((t-32.1)/1.25))}}>what if</span>{typed.slice(highlight+7)}</>}{progress<1&&!reduced&&<i className="cursor" />}<span className="pending">{active.text.slice(visible)}</span></span>
      </p>
    </article>}
    {!active&&!reduced&&<i className="cursor" />}
  </section>
}

function App() {
  const clock=useRef(new Timeline()).current
  const audio=useRef(new Score()).current
  const canvas=useRef<HTMLCanvasElement>(null)
  const textCanvas=useRef<HTMLCanvasElement>(null)
  const shell=useRef<HTMLElement>(null)
  const lastInteraction=useRef(-Infinity)
  const dragging=useRef(false)
  const [started,setStarted]=useState(false)
  const [playing,setPlaying]=useState(false)
  const [t,setTime]=useState(0)
  const [controls,setControls]=useState(false)
  const [muted,setMuted]=useState(false)
  const [volume,setVolume]=useState(.72)
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [audioFailed,setAudioFailed]=useState(false)
  const [fullscreen,setFullscreen]=useState(false)

  function sync() {
    setAudioFailed(false)
    void audio.sync(()=>clock.time).catch(()=>setAudioFailed(true))
    audio.volume(muted?0:volume)
  }
  function play() {
    if(clock.time>=duration) clock.seek(0)
    clock.resume()
    setStarted(true); setPlaying(true)
    sync()
  }
  function pause() {
    clock.pause(); audio.stop(); setPlaying(false)
  }
  function seek(value: number, resync=true) {
    clock.seek(value); setTime(clock.time)
    if(clock.playing && resync) sync()
  }
  function replay() {
    seek(0,false)
    lastInteraction.current=-Infinity
    setControls(false)
    play()
  }
  function interact() {
    lastInteraction.current=performance.now()
    if(started) setControls(true)
  }
  useEffect(()=>{
    if(!started){
      const pixels=new Pixels(canvas.current!)
      screening(pixels,0)
      if(reduced)return
      const opened=performance.now()
      const timer=window.setInterval(()=>{
        if(!document.hidden)screening(pixels,(performance.now()-opened)/1000)
      },1000/24)
      return ()=>clearInterval(timer)
    }
    const renderer=createRenderer(canvas.current!,textCanvas.current!)
    let frame=0
    let previous=-1
    let paintedAt=0
    function render() {
      const time=clock.time
      const now=performance.now()
      const interval=1000/(canvas.current!.clientWidth<620?30:60)
      const elapsed=now-paintedAt
      if(time!==previous&&(!clock.playing||time>=duration||elapsed>=interval-1)) {
        renderer(time,reduced)
        setTime(time)
        previous=time
        paintedAt=!clock.playing||elapsed>=2*interval?now:paintedAt+interval
      }
      if(clock.playing && time>=duration) pause()
      if(!dragging.current&&lastInteraction.current!==-Infinity&&now-lastInteraction.current>3200){
        lastInteraction.current=-Infinity
        setControls(false)
      }
      frame=requestAnimationFrame(render)
    }
    frame=requestAnimationFrame(render)
    return ()=>cancelAnimationFrame(frame)
  },[audio,clock,reduced,started])
  useEffect(()=>{
    const update=()=>setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange',update)
    return ()=>document.removeEventListener('fullscreenchange',update)
  },[])
  useEffect(()=>{ audio.volume(muted?0:volume) },[audio,volume,muted])

  const title=t>=cut.title&&t<prologueEnd+2
  const titleDrift=reduced?0:1-ease((t-cut.title)/2.4)
  const chapterTime=t-prologueEnd
  const inWrapped=t>=wrappedStart
  const shot=shotAt(t)
  const caption=captions.find(cue=>t>=cue.start&&t<cue.end)
  const planetCamera=approachCamera(t,Number(!reduced))
  const promptAge=t-cut.approach-2.65
  const loading=t>=loadCue.appear&&t<loadCue.open
  const timeLabel=(value:number)=>Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0')
  return <main ref={shell} aria-label="Private screening" onPointerMove={interact} onPointerDown={interact} onKeyDown={event=>{
    if(event.key==='Tab') interact()
    if(event.code==='Space'&&event.target===event.currentTarget&&started) {
      event.preventDefault(); interact(); playing?pause():play()
    }
  }} tabIndex={-1}>
    <div className={'stage'+(inWrapped?' wrapped-stage':'')} data-time={t.toFixed(3)} data-shot={inWrapped?wrappedShot(t-wrappedStart).shot:chapterTime>=2?chapterShot(chapterTime):shot}>
      <canvas ref={canvas} width="480" height="270" aria-hidden="true" />
      <canvas className="film-text-layer" ref={textCanvas} width="1440" height="810" aria-hidden="true" />
      {!started&&<button className="start" aria-label="Play opening" onClick={()=>{play();shell.current?.focus()}}><span aria-hidden="true" />Play film</button>}
      {started&&<>
        <MessageGroup t={t} reduced={reduced} />
        {shot==='lands'&&<span className="sr-only">Nepal and India</span>}
        {shot==='rooms'&&<span className="sr-only">Nepal {roomTimes[0]}, India {roomTimes[1]}</span>}
        {shot==='arena'&&<div className="lobby" style={{opacity:ease((t-cut.arena-.35)/.6)*ease((cut.expansion-t)/.4)}}>
          <h1>Ability Arena</h1>
        </div>}
        {shot==='approach'&&promptAge>=0&&<div className="planet-type-frame">
          <div className="planet-type" style={{
            left:(planetCamera.x+planetCamera.r*2.56)/4.8+'%',
            top:planetCamera.y/2.7+'%',
            fontSize:5.3*planetCamera.r/49+'cqw',
            opacity:ease(promptAge/.65)*(1-ease((t-cut.riding+.45)/.45)),
            color:goldMix(1-ease((promptAge-.42)/1.35)),
          }}>OR what if</div>
        </div>}
        {caption&&<div className="film-caption" style={{opacity:ease((t-caption.start)/.54)*ease((caption.end-t)/.52)}}>
          {caption.text}{caption.emphasis&&<> <strong>{caption.emphasis}</strong></>}
        </div>}
        {loading&&<div className="load-label" style={{
          opacity:ease((t-loadCue.appear)/.44)*ease((loadCue.open-t)/.16),
          transform:reduced?undefined:`scale(${1+.36*ease((t-loadCue.appear)/1.1)})`,
        }}>loading....</div>}
        {title&&<div className="title" style={{opacity:1-ease(chapterTime/2)}}>
          <h1 aria-label="In Every Universe">
            <span style={{opacity:ease((t-cut.title)/.85),transform:`translateX(${-6*titleDrift}%)`}}>IN EVERY</span>
            <span style={{opacity:ease((t-cut.title-.38)/1.12),transform:`translateX(${6*titleDrift}%)`}}>UNIVERSE</span>
          </h1>
          <p style={{opacity:ease((t-cut.title-1.7)/1.3)}}>Co &amp; Crimm</p>
          <p style={{opacity:ease((t-cut.title-2.35)/1.3)}}>2026</p>
        </div>}
        {chapterTime>=2&&!inWrapped&&<ChapterTwo time={chapterTime} reduced={reduced}/>}
        {inWrapped&&<WrappedView time={t-wrappedStart} reduced={reduced}/>}
      </>}
    </div>
    {started&&<section aria-label="Playback controls" className={'transport '+(controls||!playing?'visible':'')} onFocus={interact}>
      <label className="seek"><span className="sr-only">Seek</span><input type="range" min="0" max={duration} step=".05" value={t} style={{backgroundSize:`${t/duration*100}% 3px,100% 3px`}} onPointerDown={e=>{
        dragging.current=true
        e.currentTarget.setPointerCapture(e.pointerId)
        if(clock.playing)clock.pause()
        audio.stop()
      }} onLostPointerCapture={()=>{
        dragging.current=false
        interact()
        if(playing){clock.resume();sync()}
      }} onChange={e=>{interact();seek(Number(e.target.value),!dragging.current)}} /><output>{timeLabel(t)} / {timeLabel(duration)}</output></label>
      <div className="actions">
        <button className={playing?'pause':'resume'} onClick={()=>playing?pause():play()}>{playing?'Pause':'Resume'}</button>
        <button onClick={replay}>Replay</button>
        <button aria-pressed={muted} onClick={()=>setMuted(!muted)}>{muted?'Unmute':'Mute'}</button>
        <label className="volume"><span className="sr-only">Volume</span><input type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))} /></label>
        {t<prologueEnd&&<button onClick={()=>seek(prologueEnd)}>Skip opening</button>}
        {t>=prologueEnd&&t<wrappedStart&&<button onClick={()=>seek(wrappedStart)}>Skip to Wrapped</button>}
        {inWrapped&&<WrappedNotes/>}
        {document.fullscreenEnabled&&<button onClick={()=>void (fullscreen?document.exitFullscreen():shell.current!.requestFullscreen()).catch(()=>{})}>{fullscreen?'Exit fullscreen':'Fullscreen'}</button>}
        <button aria-pressed={reduced} onClick={()=>setReduced(!reduced)}>Reduced motion</button>
      </div>
      {audioFailed&&<p role="status">Audio unavailable</p>}
    </section>}
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
