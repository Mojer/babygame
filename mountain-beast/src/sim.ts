import { Vector3 } from 'three'
import { SUMMIT } from './beast/field'
import { groundAt, keepClear } from './land'
import { DESERT } from './level'
import { BeastMotion, type BeastTuning } from './beast/motion'
import { BeastSurface, type Anchor } from './beast/surface'
import { Forest } from './beast/trees'
import { Tremors } from './beast/tremors'
import { Player, type Controls } from './player/player'
import { Caves, type Cave } from './wind'

const SEAL_REACH = 5
const SEAL_SECONDS = 9
/** The last great shake starts once the glove has been down this long (share of the whole). */
const SEAL_SHAKE = 0.15

/** Beast, player and rules, stepped in the one order that keeps hands glued to the skin. */
export class Sim {
  readonly motion: BeastMotion
  readonly surface: BeastSurface
  readonly player: Player
  readonly tremors: Tremors
  readonly caves: Caves
  readonly forest: Forest
  /** 0..1; the beast wakes at 1. */
  seal = 0
  finished = false
  seconds = 0
  /** Told when a cave wakes. */
  onWake: (cave: Cave) => void = () => {}
  private sealShaken = false
  private readonly summitAnchor: Anchor

  constructor(tuning: BeastTuning, random: () => number = Math.random) {
    this.motion = new BeastMotion(tuning)
    this.surface = new BeastSurface(tuning.height, this.motion.skin)
    this.player = new Player(this.motion, this.surface)
    this.tremors = new Tremors(this.motion, random)
    this.caves = new Caves(this.motion, this.surface)
    this.forest = new Forest(this.surface)
    this.player.wind = (p) => this.caves.flow(p)
    this.player.forest = this.forest
    if (DESERT) this.player.land = { groundAt, keepClear }
    this.summitAnchor = this.surface.anchorAtBind(new Vector3(...SUMMIT).multiplyScalar(this.motion.scale))
  }

  summit(): Vector3 {
    return this.surface.point(this.summitAnchor)
  }

  get atSeal(): boolean {
    return this.player.mode === 'beast' && this.player.position.distanceTo(this.summit()) < SEAL_REACH * this.motion.scale
  }

  step(dt: number, controls: Controls): void {
    const p = this.player
    if (!this.finished) this.seconds += dt
    this.tremors.step(dt, p.mode === 'beast' && !this.finished ? p.position.y / this.motion.scale : null)
    if (this.finished) this.motion.lift += (1 - this.motion.lift) * (1 - Math.exp(-0.35 * dt))
    p.beforeBeast()
    this.motion.advance(dt)
    this.caves.update(dt)
    p.shaking = this.motion.shaking
    p.step(dt, controls)

    const woken = this.caves.touch(dt, p.position, p.bracing)
    if (woken) this.onWake(woken)
    this.press(dt)
  }

  restart(): void {
    this.caves.reset()
    this.tremors.reset()
    this.motion.lift = 0
    this.seal = this.seconds = this.player.falls = 0
    this.finished = this.sealShaken = false
  }

  /** Bind-pose metres (at 200 m scale) to the current world, following the walk but not the skin. */
  bodyPoint(x: number, y: number, z: number): Vector3 {
    return new Vector3(x, y, z).multiplyScalar(this.motion.scale).applyMatrix4(this.motion.bodyFrame(this.motion.phase))
  }

  private press(dt: number): void {
    if (this.finished) return
    if (!this.atSeal) {
      this.seal = Math.max(0, this.seal - 0.2 * dt)
      if (this.seal === 0) this.sealShaken = false
      return
    }
    this.seal = Math.max(0, this.seal + (this.player.bracing ? dt / SEAL_SECONDS : -0.08 * dt))
    if (this.seal > SEAL_SHAKE && !this.sealShaken && this.tremors.state === 'calm') {
      this.sealShaken = true
      this.tremors.warn('shoulders')
    }
    if (this.seal >= 1 && this.tremors.state === 'calm' && this.sealShaken) this.finished = true
    this.seal = Math.min(1, this.seal)
  }
}
