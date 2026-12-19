import { duration } from './timeline'
import { cut, loadCue, messages, motifStart } from './prologue'

// Original four-note motif, voiced as overlapping sine and triangle partials.
export const motif = [57, 64, 62, 69]
const frequency = (note: number) => 440 * 2 ** ((note-69)/12)

async function compose() {
  const ctx = new OfflineAudioContext(2, 32000*duration, 32000)
  const master = ctx.createGain()
  master.gain.value = .62
  master.connect(ctx.destination)

  function tone(at: number, note: number, length: number, volume: number, attack: number, pan = 0, type: OscillatorType = 'sine', fall = 0) {
    const voice=ctx.createOscillator(), envelope=ctx.createGain(), stereo=ctx.createStereoPanner()
    voice.type=type
    voice.frequency.value=frequency(note)
    if(fall) voice.frequency.exponentialRampToValueAtTime(frequency(note-fall),at+length)
    envelope.gain.setValueAtTime(.00001,at)
    envelope.gain.exponentialRampToValueAtTime(volume,at+attack)
    envelope.gain.exponentialRampToValueAtTime(.00001,at+length)
    stereo.pan.value=pan
    voice.connect(envelope).connect(stereo).connect(master)
    voice.start(at); voice.stop(at+length)
  }
  function chord(at: number, notes: number[], length: number, volume: number) {
    notes.forEach((note,i) => {
      tone(at,note,length,volume/(1+i*.23),Math.min(length*.25,2),(i-1.5)*.28)
      tone(at+.11,note+12,length-.11,volume*.08,.7,(1.5-i)*.22,'triangle')
    })
  }
  function melody(at: number, pace: number, volume: number, shift = 0) {
    motif.forEach((note,i) => {
      const start=at+[0,1,2.6,3.4][i]*pace
      tone(start,note+shift,3.4,volume,.18,(i%2-.5)*.6)
      tone(start+.04,note+shift+12,2.4,volume*.16,.035,0,'triangle')
    })
  }
  function glint(at: number,note: number, pan: number, gain=.042) {
    tone(at,note,1.82,gain,.028,pan)
    tone(at+.045,note+12,1.5,gain*.21,.02,pan,'triangle')
    tone(at+.24,note,1.24,gain*.18,.025,-pan)
  }
  function lift(at: number, note: number, length: number, gain: number, pan=0) {
    tone(at,note,length,gain,length*.63,pan,'sine')
    tone(at+.2,note+12,length-.2,gain*.15,length*.54,-pan,'triangle')
  }

  chord(1.95,[33,45,52,57],15,.07)
  chord(13,[29,41,52,57],16,.068)
  chord(23,[33,45,52,59],17,.078)
  for(const [i,message] of messages.entries()) {
    tone(message.start+.14,65+i*2,.83,.022,.05,i%2?.33:-.33)
    for(let t=message.start+.24;t<message.done;t+=.51) {
      tone(t,78+Math.floor(t*11)%7,.07,.012,.004,-.25,'triangle',18)
    }
  }
  glint(motifStart,76,-.48)
  glint(motifStart+1.1,81,.48)
  melody(35.6,1.14,.095)
  chord(cut.approach,[33,45,52,57,64],10,.16)
  lift(39.4,53,4.55,.052,-.3)
  chord(cut.riding,[29,41,48,55,64],6.25,.124)
  chord(cut.dance,[36,48,55,59,64],6.2,.113)
  chord(cut.skate,[31,43,50,57,62],6,.14)
  chord(cut.sunrise,[38,45,50,57,65],5.85,.112)
  melody(44.4,.78,.069,-12)
  melody(49.35,.86,.097)
  melody(54.03,.62,.098,2)
  glint(60.55,69,-.2,.035)
  glint(61.76,74,.3,.04)
  for(let i=0;i<14;i++) {
    const at=44.52+i*.65
    tone(at, i<7?43:48,.62,.027,.029,(i%2-.5)*.36,'sine',5)
  }
  for(let i=0;i<9;i++) {
    const at=54.15+i*.46
    tone(at,[45,45,52,48][i%4],.54,.064,.026,0,'sine',7)
  }
  glint(64.65,69,-.61)
  glint(65.32,76,.55)
  chord(65.1,[33,45,52,57,64],9,.106)
  for(let i=0;i<7;i++) {
    glint(66+i*.75,[69,74,76,81,78,76,81][i],Math.cos(i*1.7)*.65,.045)
  }
  lift(70.55,33,2.15,.097,.2)
  chord(cut.lands,[34,46,53,58,65],7,.114)
  chord(cut.rooms,[36,48,55,60,67],7,.136)
  tone(cut.rooms+1.15,57,4.2,.04,.31,0,'triangle')
  for(let i=0;i<5;i++) glint(79.18+i*.66,69+i,.15,.02)
  glint(loadCue.appear+.22,76,0,.046)
  lift(loadCue.open-.38,50,1.52,.09)
  chord(cut.arena,[38,50,57,62,69],6.15,.156)
  for(let i=0;i<9;i++) tone(83.6+i*.58,[38,50,45,50][i%4],.65,.075,.03,0,'sine',8)
  lift(86.55,62,3.3,.11)
  tone(cut.expansion,43,2,.119,.045,0,'sine',21)
  chord(cut.expansion,[33,45,52,59,64],10.8,.177)
  chord(94.1,[29,41,53,57,64],6.8,.133)
  melody(91.3,1.15,.12)
  glint(96.21,81,-.4)
  glint(97.8,83,.38)
  lift(97.9,64,3.04,.078)
  chord(cut.title,[21,33,45,57,64,69],6.98,.22)
  tone(cut.title,38,2.9,.14,.034,0,'sine',16)
  glint(102.55,76,.23,.052)
  glint(104.12,81,-.28,.031)
  return ctx.startRendering()
}

export class Score {
  private context?: AudioContext
  private gain?: GainNode
  private buffer?: Promise<AudioBuffer>
  private source?: AudioBufferSourceNode
  private revision = 0

  unlock() {
    if (!this.context) {
      this.context = new AudioContext()
      this.gain = this.context.createGain()
      this.gain.connect(this.context.destination)
    }
    return this.context.resume()
  }

  volume(value: number) {
    if(this.gain && this.context) this.gain.gain.setTargetAtTime(value,this.context.currentTime,.02)
  }

  stop() {
    this.revision++
    this.source?.stop()
    this.source?.disconnect()
    this.source = undefined
  }

  async sync(time: () => number) {
    this.stop()
    const revision=this.revision
    await this.unlock()
    this.buffer ??= compose()
    const buffer=await this.buffer
    const context=this.context!
    const offset=time()
    if(revision!==this.revision || offset>=duration) return
    const source=context.createBufferSource()
    source.buffer=buffer
    source.connect(this.gain!)
    source.start(0,offset)
    this.source=source
  }
}
