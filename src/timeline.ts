import { chapterTwoLength } from './chapter-two'
import { wrappedLength } from './wrapped-timeline'

export const prologueEnd = 109
export const wrappedStart = prologueEnd + chapterTwoLength
export const duration = wrappedStart + wrappedLength
export const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n))
export const ease = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x) }

export class Timeline {
  private offset = 0
  private anchor = 0
  playing = false

  get time() {
    return clamp(this.offset + (this.playing ? (performance.now() - this.anchor) / 1000 : 0), 0, duration)
  }

  seek(time: number) {
    this.offset = clamp(time, 0, duration)
    this.anchor = performance.now()
  }

  pause() {
    this.seek(this.time)
    this.playing = false
  }

  resume() {
    this.anchor = performance.now()
    this.playing = true
  }
}

