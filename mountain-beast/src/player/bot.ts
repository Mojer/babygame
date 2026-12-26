import { Vector3 } from 'three'
import { FIRST_HOLD, ROUTE } from '../beast/field'
import type { Sim } from '../sim'
import type { Anchor, BeastSurface } from '../beast/surface'
import type { Controls, Player } from './player'

/** Wanders anywhere at random, changing its mind every second or two. */
export class WanderBot {
  private timer = 0
  private readonly held: Controls = { x: 0, y: 1, yaw: 0, brace: false, jump: false }

  constructor(private readonly random: () => number = Math.random, private readonly jumps = false) {}

  next(dt: number): Controls {
    this.timer -= dt
    this.held.jump = false
    if (this.timer <= 0) {
      this.timer = 0.5 + this.random() * 2.5
      const angle = this.random() * Math.PI * 2
      this.held.x = Math.sin(angle)
      this.held.y = Math.cos(angle)
      this.held.yaw = this.random() * Math.PI * 2
      this.held.brace = this.random() < 0.12
      this.held.jump = this.jumps && this.random() < 0.3
    }
    return { ...this.held }
  }
}

/** Heads for the summit: straight up walls and toward the peak on open ground. Out of a dead end it goes sideways, then jumps. */
export class SummitBot {
  private readonly mark = new Vector3()
  private ticks = 0
  private side = 1
  private aside = 0
  private tries = 0

  constructor(private readonly player: Player, private readonly surface: BeastSurface, private readonly summit: () => Vector3) {}

  next(): Controls {
    const p = this.player
    const goal = this.summit()
    const yaw = Math.atan2(goal.x - p.position.x, goal.z - p.position.z)
    if (p.mode !== 'beast' && p.position.y < 5) {
      const near = this.surface.nearest(p.position.clone().setY(8), 60)
      const target = near ? near.point : goal
      return { x: 0, y: 1, yaw: Math.atan2(target.x - p.position.x, target.z - p.position.z), brace: false, jump: false }
    }
    const arrived = p.position.distanceTo(goal) < 2
    if (p.anchor && !arrived && ++this.ticks % 180 === 0) {
      const here = this.surface.bindPoint(p.anchor)
      if (here.distanceTo(this.mark) > 4) {
        this.tries = 0
        this.mark.copy(here)
      } else if (++this.tries % 3 === 0) return { x: 0, y: 1, yaw, brace: false, jump: true }
      else {
        this.side = -this.side
        this.aside = 90
      }
    }
    const around = this.aside-- > 0
    return { x: around ? this.side : 0, y: arrived ? 0 : around ? 0.25 : 1, yaw, brace: false, jump: false }
  }
}

interface Stop {
  trail: number
  anchor: Anchor
  last: boolean
}

const IDLE: Controls = { x: 0, y: 0, yaw: 0, brace: false, jump: false, glide: false }

/** Plays the whole game by the rules along the intended route, resting at every ledge. */
export class RouteBot {
  /** Where the time and trouble went, by trail. */
  readonly log: string[] = []
  /** Lowest stamina seen while climbing, by the trail being climbed to. */
  readonly tightest: number[] = ROUTE.trails.map(() => 100).concat(100)
  private readonly stops: Stop[]
  private readonly foot: Anchor
  private next = 0
  private wasOn = false
  private stuck = 0
  private closest = Infinity

  constructor(private readonly sim: Sim) {
    const k = sim.motion.scale
    const at = (p: readonly number[]) => sim.surface.anchorAtBind(new Vector3(p[0], p[1], p[2]).multiplyScalar(k))
    this.foot = at(FIRST_HOLD)
    this.stops = ROUTE.trails.flatMap((t, trail) => {
      const points = t.pad ? t.points.slice(0, 1) : t.points
      return points.map((p, i) => ({ trail, anchor: at(p), last: i === points.length - 1 }))
    })
  }

  step(dt: number): Controls {
    const { player: p, tremors, caves } = this.sim
    if (p.mode === 'ground') return this.onPlains()
    if (p.mode === 'air') {
      this.wasOn = false
      const goal = p.riding ? this.target() : this.nearestStop()
      return { ...IDLE, y: 1, yaw: this.toward(goal), glide: p.riding || p.velocity.y < 0 }
    }
    if (!this.wasOn) this.resume()
    this.wasOn = true

    if (p.climbing) this.tightest[this.trail] = Math.min(this.tightest[this.trail], p.stamina)
    const alarm = tremors.state !== 'calm' || p.loose > 0.1
    if (alarm && (p.climbing || p.position.y > 150)) return { ...IDLE, brace: true, yaw: this.toward(this.target()) }

    const goal = this.target()
    const distance = p.position.distanceTo(goal)
    this.stuck = distance < this.closest - 0.3 ? 0 : this.stuck + dt
    this.closest = this.stuck ? this.closest : distance

    if (!p.climbing) {
      if (this.next < this.stops.length && distance < 2.6) {
        this.next++
        this.stuck = 0
        this.closest = Infinity
        return { ...IDLE, yaw: this.toward(goal) }
      }
      const here = this.stops[this.next - 1]
      if (here?.last && this.sim.surface.point(here.anchor).distanceTo(p.position) < 7) {
        const cave = caves.near(p.position)
        if (ROUTE.trails[here.trail].cave && cave) return { ...IDLE, brace: true, yaw: this.toward(goal) }
        if (p.stamina < 99.5 || tremors.state !== 'calm') return { ...IDLE, yaw: this.toward(goal) }
        if (this.next < this.stops.length && ROUTE.trails[here.trail + 1].link === 'wind') return { ...IDLE, y: 0, yaw: this.toward(goal), jump: true, glide: true }
      }
      if (this.next >= this.stops.length && this.sim.atSeal && distance < 3) return { ...IDLE, brace: true }
    }
    if (this.stuck > 20) {
      this.log.push(`stuck near ${p.position.y.toFixed(0)} m heading for stop ${this.next}`)
      this.stuck = 0
      return { ...IDLE, y: -1, jump: true }
    }
    return p.climbing ? this.climb(goal) : { ...IDLE, y: 1, yaw: this.toward(goal) }
  }

  private get trail(): number {
    return this.stops[this.next]?.trail ?? ROUTE.trails.length
  }

  private target(): Vector3 {
    const stop = this.stops[this.next]
    return stop ? this.sim.surface.point(stop.anchor) : this.sim.summit()
  }

  private toward(goal: Vector3): number {
    const p = this.sim.player.position
    return Math.atan2(goal.x - p.x, goal.z - p.z)
  }

  private climb(goal: Vector3): Controls {
    const p = this.sim.player, n = p.normal
    const to = goal.clone().sub(p.position)
    const up = new Vector3(0, 1, 0).addScaledVector(n, -n.y).normalize()
    const right = new Vector3().crossVectors(up, n)
    const x = to.dot(right), y = to.dot(up)
    const size = Math.max(Math.hypot(x, y), 0.01)
    return { ...IDLE, x: x / size, y: y / size, yaw: Math.atan2(-n.x, -n.z) }
  }

  private nearestStop(): Vector3 {
    const p = this.sim.player.position
    let best = this.sim.surface.point(this.stops[0].anchor), cost = Infinity
    for (const stop of this.stops) {
      const at = this.sim.surface.point(stop.anchor)
      const drop = p.y - at.y, away = Math.hypot(at.x - p.x, at.z - p.z)
      if (drop < 2 || away > drop * 2.5 || away + drop > cost) continue
      cost = away + drop
      best = at
    }
    return best
  }

  private resume(): void {
    const p = this.sim.player.position
    let best = Infinity
    this.stops.forEach((stop, i) => {
      const d = this.sim.surface.point(stop.anchor).distanceTo(p)
      if (d < best) {
        best = d
        this.next = i
      }
    })
    if (p.y < 14 * this.sim.motion.scale) this.next = 0
    this.stuck = 0
    this.closest = Infinity
  }

  private onPlains(): Controls {
    const { player: p, caves, surface } = this.sim
    if (this.wasOn) this.wasOn = false
    // whoever grabs again at once, with no strength left, only falls again
    if (p.exhausted || (p.stamina < 95 && this.sim.surface.nearest(p.position, 6))) return IDLE
    if (caves.highest) {
      const base = caves.rescue.from
      const close = Math.hypot(base.x - p.position.x, base.z - p.position.z) < 4
      return { ...IDLE, y: 1, yaw: this.toward(base), jump: close && p.stamina > 60, glide: close }
    }
    return { ...IDLE, y: 1, yaw: this.toward(surface.point(this.foot)) }
  }
}
