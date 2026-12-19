import { duration } from './timeline'
import scoreUrl from './assets/film-score.mp3?url'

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

  private async load() {
    const response=await fetch(scoreUrl)
    if(!response.ok) throw new Error('Unable to load the film score')
    return this.context!.decodeAudioData(await response.arrayBuffer())
  }

  async sync(time: () => number) {
    this.stop()
    const revision=this.revision
    await this.unlock()
    this.buffer ??= this.load()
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
