import { duration } from './timeline'
import { cut } from './prologue'

const scoreUrl = import.meta.env.BASE_URL + 'wrapped%20bgm.m4a'
const bgmDelay = 1
const fadeDuration = 3
const spaceUrl = import.meta.env.BASE_URL + 'bgm%20for%202.m4a'

export class Score {
  private context?: AudioContext
  private gain?: GainNode
  private buffer?: Promise<AudioBuffer>
  private source?: AudioBufferSourceNode
  private spaceBuffer?: Promise<AudioBuffer>
  private spaceSource?: AudioBufferSourceNode
  private revision = 0

  volume(value: number) {
    if(this.gain && this.context) this.gain.gain.setTargetAtTime(value,this.context.currentTime,.02)
  }

  stop() {
    this.revision++
    if(this.source) {
      this.source.stop()
      this.source.disconnect()
      this.source = undefined
    }
    if(this.spaceSource) {
      this.spaceSource.stop()
      this.spaceSource.disconnect()
      this.spaceSource = undefined
    }
  }

  private async syncSpace(time: () => number, revision: number) {
    const context = this.context!
    this.spaceBuffer ??= fetch(spaceUrl).then(async response => {
      if(!response.ok) throw new Error('Unable to load the space music')
      return context.decodeAudioData(await response.arrayBuffer())
    }).catch(error => {
      this.spaceBuffer = undefined
      throw error
    })
    const buffer = await this.spaceBuffer
    const filmTime = time()
    const start = cut.blackout
    const end = start + buffer.duration
    if(revision !== this.revision || filmTime >= end) return
    const offset = Math.max(0, filmTime - start)
    const startAt = context.currentTime + Math.max(0,start-filmTime)
    const endAt = context.currentTime + Math.max(0,end-filmTime)
    const fadeAt = context.currentTime + Math.max(0,end-filmTime-.65)
    const gain = context.createGain()
    const fadeIn = .8
    const fadeInProgress = Math.min(1,offset/fadeIn)
    gain.gain.setValueAtTime(fadeInProgress,context.currentTime)
    gain.gain.setValueAtTime(0,startAt)
    gain.gain.linearRampToValueAtTime(1,startAt+fadeIn)
    gain.gain.setValueAtTime(Math.min(1,(end-filmTime)/.65),fadeAt)
    gain.gain.linearRampToValueAtTime(0,endAt)
    gain.connect(this.gain!)
    const source = context.createBufferSource()
    source.buffer = buffer
    source.connect(gain)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    source.start(startAt,offset)
    source.stop(endAt)
    this.spaceSource = source
  }

  async sync(time: () => number) {
    this.stop()
    const revision = this.revision
    if(!this.context) {
      this.context = new AudioContext()
      this.gain = this.context.createGain()
      this.gain.connect(this.context.destination)
    }
    const context = this.context
    await context.resume()
    if(revision !== this.revision) return
    this.buffer ??= fetch(scoreUrl).then(async response => {
      if(!response.ok) throw new Error('Unable to load the film score')
      return context.decodeAudioData(await response.arrayBuffer())
    }).catch(error => {
      this.buffer = undefined
      throw error
    })
    const buffer = await this.buffer
    const filmTime = time()
    const space = this.syncSpace(time,revision)
    if(revision !== this.revision || filmTime >= duration) return space
    const offset = Math.max(0, filmTime - bgmDelay)
    const trackEnd = bgmDelay + buffer.duration
    const fadeStart = Math.max(bgmDelay, Math.min(duration, trackEnd) - fadeDuration)
    if(filmTime >= trackEnd) return space
    const source = context.createBufferSource()
    source.buffer = buffer
    const gain = context.createGain()
    gain.connect(this.gain!)
    source.connect(gain)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    const startAt = context.currentTime + Math.max(0, bgmDelay - filmTime)
    const endAt = context.currentTime + Math.max(0, Math.min(duration, trackEnd) - filmTime)
    const fadeAt = context.currentTime + Math.max(0, fadeStart - filmTime)
    gain.gain.setValueAtTime(Math.min(1,(Math.min(duration,trackEnd)-filmTime)/fadeDuration),fadeAt)
    gain.gain.linearRampToValueAtTime(0,endAt)
    source.start(startAt,offset,Math.max(0,buffer.duration-offset))
    source.stop(endAt)
    this.source = source
    return space
  }
}
