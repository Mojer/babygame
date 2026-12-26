import { LEGS, boneIndex } from './beast/field'
import type { Sim } from './sim'

const SOUND_SPEED = 343

/** Placeholder sound, all synthesised: wind, growl, footfalls, heartbeat and chimes. */
export class Sound {
  private context?: AudioContext
  private wind?: { gain: GainNode; filter: BiquadFilterNode }
  private noise?: AudioBuffer
  private master?: GainNode
  private state = 'calm'
  private planted = LEGS.map(() => true)
  private beat = 0
  private falls = 0

  constructor(private readonly sim: Sim) {
    // browsers only allow sound after a gesture
    const start = () => this.start()
    addEventListener('keydown', start, { once: true })
    addEventListener('pointerdown', (e) => e.pointerType === 'mouse' && start())
    // a finger only counts as a gesture once it is lifted
    addEventListener('pointerup', start)
    addEventListener('visibilitychange', () => void (document.hidden ? this.context?.suspend() : this.context?.resume()))
  }

  update(dt: number): void {
    const { player: p, motion, tremors } = this.sim
    if (!this.context || !this.wind) return
    const now = this.context.currentTime
    const height = Math.min(1, Math.max(0, p.position.y / (200 * motion.scale)))
    const rush = p.mode === 'air' ? Math.min(1, p.velocity.length() / 25) : 0
    this.wind.gain.gain.setTargetAtTime(0.03 + 0.09 * height + 0.22 * rush, now, 0.3)
    this.wind.filter.frequency.setTargetAtTime(260 + 500 * height + 900 * rush, now, 0.3)

    if (tremors.state !== this.state) {
      if (tremors.state === 'warning') this.growl(1.6, 0.5)
      if (tremors.state === 'shaking') this.rumble(motion.shakeSeconds, 0.45)
      this.state = tremors.state
    }
    LEGS.forEach((leg, i) => {
      const planted = motion.footPlanted(leg)
      if (planted && !this.planted[i]) {
        const e = motion.world[boneIndex(`foot${leg.id}`)].elements
        const distance = Math.hypot(e[12] - p.position.x, e[13] - p.position.y, e[14] - p.position.z)
        this.thud(distance / SOUND_SPEED, 0.9 / (1 + distance / 90))
      }
      this.planted[i] = planted
    })
    if (p.bracing && p.climbing) {
      this.beat -= dt
      if (this.beat <= 0) {
        this.beat = 0.45 + 0.4 * (p.stamina / 100)
        this.tone(58, 0.14, 0.3)
        this.tone(50, 0.14, 0.22, 0.16)
      }
    } else this.beat = 0
    if (p.falls > this.falls) this.sweep()
    this.falls = p.falls
  }

  chime(notes: number[]): void {
    notes.forEach((f, i) => this.tone(f, 1.6, 0.12, i * 0.13, 'triangle'))
  }

  private start(): void {
    if (this.context) return
    const c = (this.context = new AudioContext())
    this.master = c.createGain()
    this.master.gain.value = 0.8
    this.master.connect(c.destination)
    this.noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    this.wind = this.hiss('bandpass', 300)
    this.wind.gain.gain.value = 0
  }

  private hiss(type: BiquadFilterType, frequency: number, until?: number): { gain: GainNode; filter: BiquadFilterNode } {
    const c = this.context!
    const source = c.createBufferSource(), filter = c.createBiquadFilter(), gain = c.createGain()
    source.buffer = this.noise!
    source.loop = true
    filter.type = type
    filter.frequency.value = frequency
    source.connect(filter).connect(gain).connect(this.master!)
    source.start()
    if (until) source.stop(until)
    return { gain, filter }
  }

  private tone(frequency: number, length: number, volume: number, delay = 0, type: OscillatorType = 'sine'): void {
    if (!this.context) return
    const c = this.context, at = c.currentTime + delay
    const o = c.createOscillator(), g = c.createGain()
    o.type = type
    o.frequency.value = frequency
    g.gain.setValueAtTime(0.0001, at)
    g.gain.exponentialRampToValueAtTime(volume, at + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, at + length)
    o.connect(g).connect(this.master!)
    o.start(at)
    o.stop(at + length + 0.05)
  }

  private growl(length: number, volume: number): void {
    const c = this.context!, at = c.currentTime
    const o = c.createOscillator(), wobble = c.createOscillator(), depth = c.createGain(), f = c.createBiquadFilter(), g = c.createGain()
    o.type = 'sawtooth'
    o.frequency.setValueAtTime(44, at)
    o.frequency.linearRampToValueAtTime(68, at + length * 0.6)
    o.frequency.linearRampToValueAtTime(40, at + length)
    wobble.frequency.value = 17
    depth.gain.value = 9
    wobble.connect(depth).connect(o.frequency)
    f.type = 'lowpass'
    f.frequency.value = 320
    g.gain.setValueAtTime(0.0001, at)
    g.gain.exponentialRampToValueAtTime(volume, at + 0.35)
    g.gain.exponentialRampToValueAtTime(0.0001, at + length)
    o.connect(f).connect(g).connect(this.master!)
    for (const node of [o, wobble]) {
      node.start(at)
      node.stop(at + length)
    }
  }

  private rumble(length: number, volume: number): void {
    const at = this.context!.currentTime
    const { gain } = this.hiss('lowpass', 95, at + length)
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(volume, at + length * 0.4)
    gain.gain.linearRampToValueAtTime(0.0001, at + length)
  }

  private thud(delay: number, volume: number): void {
    this.tone(38, 0.7, volume, delay)
    const at = this.context!.currentTime + delay
    const { gain } = this.hiss('lowpass', 140, at + 0.6)
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(volume * 0.7, at + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.55)
  }

  private sweep(): void {
    const at = this.context!.currentTime
    const { gain, filter } = this.hiss('bandpass', 1400, at + 0.6)
    filter.frequency.exponentialRampToValueAtTime(300, at + 0.5)
    gain.gain.setValueAtTime(0.3, at)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.55)
  }
}
