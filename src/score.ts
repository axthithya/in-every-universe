import { duration, wrappedStart } from './timeline'
import scoreUrl from './assets/film-score.mp3?url'
import wrappedUrl from './assets/wrapped-score.mp3?url'

export class Score {
  private context?: AudioContext
  private gain?: GainNode
  private buffer?: Promise<AudioBuffer>
  private wrapped?: Promise<AudioBuffer>
  private sources: AudioBufferSourceNode[]=[]
  private queued=false
  private revision=0

  unlock() {
    if(!this.context){
      this.context=new AudioContext({sampleRate:24000})
      this.gain=this.context.createGain()
      this.gain.connect(this.context.destination)
    }
    return this.context.resume()
  }

  volume(value:number){
    if(this.gain&&this.context)this.gain.gain.setTargetAtTime(value,this.context.currentTime,.02)
  }

  stop(){
    this.revision++
    for(const source of this.sources){source.stop();source.disconnect()}
    this.sources=[]
    this.queued=false
  }

  private async load(url:string){
    const response=await fetch(url)
    if(!response.ok)throw new Error('Unable to load the film score')
    return this.context!.decodeAudioData(await response.arrayBuffer())
  }

  private attach(buffer:AudioBuffer,when:number,offset:number,opening=false){
    const source=this.context!.createBufferSource()
    source.buffer=buffer
    source.connect(this.gain!)
    source.onended=()=>{
      if(!this.sources.includes(source))return
      source.disconnect()
      this.sources=this.sources.filter(node=>node!==source)
      if(opening)this.buffer=undefined
    }
    source.start(when,offset)
    this.sources.push(source)
  }

  queueWrapped(time:()=>number){
    if(this.queued||!this.context)return
    this.queued=true
    const revision=this.revision
    this.wrapped??=this.load(wrappedUrl)
    void this.wrapped.then(buffer=>{
      if(revision!==this.revision)return
      const now=time()
      if(now>=duration)return
      this.attach(buffer,this.context!.currentTime+Math.max(0,wrappedStart-now),Math.max(0,now-wrappedStart))
    }).catch(()=>{if(revision===this.revision)this.queued=false})
  }

  async sync(time:()=>number){
    this.stop()
    const revision=this.revision
    await this.unlock()
    if(revision!==this.revision)return
    if(time()>=wrappedStart){
      this.queued=true
      this.wrapped??=this.load(wrappedUrl)
      const buffer=await this.wrapped
      const offset=time()
      if(revision===this.revision&&offset<duration)this.attach(buffer,0,offset-wrappedStart)
      return
    }
    this.buffer??=this.load(scoreUrl)
    const buffer=await this.buffer
    const offset=time()
    if(revision!==this.revision||offset>=duration)return
    if(offset<wrappedStart)this.attach(buffer,0,offset,true)
    if(offset>=wrappedStart-12)this.queueWrapped(time)
  }
}
