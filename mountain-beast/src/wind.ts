import { Matrix4, Vector3 } from 'three'
import { ROUTE } from './beast/field'
import type { BeastMotion } from './beast/motion'
import type { Anchor, BeastSurface } from './beast/surface'

const RADIUS = 7
const SAMPLES = 24

/** A curved column of rising air that rides along with the beast. */
export class Gust {
  open = false
  readonly from = new Vector3()
  readonly bend = new Vector3()
  readonly to = new Vector3()
  private readonly carry = new Vector3()
  private fresh = true

  constructor(readonly speed: number, private readonly place: (g: Gust) => void) {}

  update(dt: number): void {
    const before = this.from.clone()
    this.place(this)
    if (this.fresh) this.fresh = false
    else this.carry.lerp(before.subVectors(this.from, before).divideScalar(dt), 1 - Math.exp(-4 * dt))
  }

  at(t: number, out = new Vector3()): Vector3 {
    const u = 1 - t
    return out.set(0, 0, 0).addScaledVector(this.from, u * u).addScaledVector(this.bend, 2 * u * t).addScaledVector(this.to, t * t)
  }

  /** Air velocity at a point, or null outside the column. */
  flow(p: Vector3): Vector3 | null {
    if (!this.open) return null
    let best = -1, bestDistance = RADIUS
    const c = new Vector3()
    for (let i = 0; i <= SAMPLES; i++) {
      const d = this.at(i / SAMPLES, c).distanceTo(p)
      if (d < bestDistance) {
        bestDistance = d
        best = i / SAMPLES
      }
    }
    if (best < 0 || best > 0.97) return null
    const ahead = this.at(Math.min(1, best + 0.06), new Vector3())
    const tangent = ahead.clone().sub(this.at(best, c)).normalize()
    return tangent.multiplyScalar(this.speed).addScaledVector(ahead.sub(p), 0.5).add(this.carry)
  }
}

export interface Cave {
  name: string
  anchor: Anchor
  /** 0..1, filled by pressing the glove to the ground beside it. */
  waking: number
  awake: boolean
  gust: Gust
}

const REACH = 7
const WAKE_SECONDS = 1

/** The three wind caves, plus the gust from the plains back to the highest one awake. */
export class Caves {
  readonly list: Cave[]
  readonly rescue: Gust

  constructor(private readonly motion: BeastMotion, private readonly surface: BeastSurface) {
    const k = motion.scale
    const frame = new Matrix4()
    const outward = (p: readonly number[], centre: readonly [number, number], out = new Vector3()): Vector3 =>
      out.set(p[0] - centre[0], 0, p[2] - centre[1]).normalize().transformDirection(frame)

    this.list = ROUTE.trails.flatMap((trail, i) => {
      if (!trail.cave) return []
      const mouth = trail.points.at(-1)!, landing = ROUTE.trails[i + 1].points[0]
      const at = (p: readonly number[]) => surface.anchorAtBind(new Vector3(p[0], p[1], p[2]).multiplyScalar(k))
      const anchor = at(mouth), target = at(landing)
      const gust = new Gust(8, (g) => {
        motion.bodyFrame(motion.phase, frame)
        surface.point(anchor, g.from).y += 1.5
        surface.point(target, g.to).y += 3.5
        const side = outward([(mouth[0] + landing[0]) / 2, 0, (mouth[2] + landing[2]) / 2], trail.hub ?? [0, mouth[2] * 0.6])
        g.bend.addVectors(g.from, g.to).multiplyScalar(0.5).addScaledVector(side, trail.arch * k)
      })
      return [{ name: trail.name, anchor, waking: 0, awake: false, gust }]
    })

    this.rescue = new Gust(17, (g) => {
      const cave = this.highest ?? this.list[0]
      const mouth = surface.bindPoint(cave.anchor).divideScalar(k)
      motion.bodyFrame(motion.phase, frame)
      surface.point(cave.anchor, g.to).y += 3.5
      const side = new Vector3(Math.sign(mouth.x) * 88, 0, mouth.z)
      g.from.copy(side).multiplyScalar(k).applyMatrix4(frame).setY(0)
      g.bend.copy(g.from).setY(g.to.y * 0.95)
    })
    this.update(1 / 60)
  }

  get highest(): Cave | undefined {
    return this.list.filter((c) => c.awake).at(-1)
  }

  update(dt: number): void {
    for (const cave of this.list) cave.gust.update(dt)
    this.rescue.update(dt)
  }

  /** The nearest sleeping cave within reach. */
  near(p: Vector3): Cave | undefined {
    return this.list.find((c) => !c.awake && this.surface.point(c.anchor).distanceTo(p) < REACH * this.motion.scale)
  }

  /** Returns the cave that has just woken, if any. */
  touch(dt: number, p: Vector3, pressing: boolean): Cave | undefined {
    const near = this.near(p)
    for (const cave of this.list) {
      if (cave.awake) continue
      cave.waking = Math.min(1, Math.max(0, cave.waking + (cave === near && pressing ? dt / WAKE_SECONDS : -dt)))
    }
    if (!near || near.waking < 1) return
    near.awake = near.gust.open = this.rescue.open = true
    return near
  }

  flow(p: Vector3): Vector3 | null {
    for (const cave of this.list) {
      const flow = cave.gust.flow(p)
      if (flow) return flow
    }
    return this.rescue.flow(p)
  }

  reset(): void {
    for (const cave of this.list) {
      cave.awake = cave.gust.open = false
      cave.waking = 0
    }
    this.rescue.open = false
  }
}
