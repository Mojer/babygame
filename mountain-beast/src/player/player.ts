import { Vector3 } from 'three'
import { LEGS, boneIndex } from '../beast/field'
import { G, type BeastMotion } from '../beast/motion'
import { cloneAnchor, type Anchor, type BeastSurface, type Nearest } from '../beast/surface'

export interface Controls {
  /** Right / forward (or up when climbing), each -1..1 */
  x: number
  y: number
  /** Heading the camera looks along, radians about +Y from +Z */
  yaw: number
  brace: boolean
  jump: boolean
  /** Holding the cape open while in the air */
  glide?: boolean
}

export type Mode = 'ground' | 'air' | 'beast'

export const RUN_SPEED = 6
export const WALK_SPEED = 4
export const CLIMB_SPEED = 1.2
const GRAVITY = 14
const MAX_FALL = 50
const CHEST = 1
/** Surfaces flatter than this are walked on, with a gap so the mode does not flicker. */
const WALK_ABOVE = 0.72
const CLIMB_BELOW = 0.6

/** Stamina per second, out of 100. */
export const STAMINA = { hang: -2, climb: -6, brace: -6, glide: -15, rest: 25, plains: 40 }
const LEAP_COST = 10
/** After running dry the hands need this much back before they hold again. */
const RECOVERED = 25
const LOSE_HOLD = 0.6
/** Ledges are safe to stand on in a shake, except on the peak where it swings hardest. */
const SAFE_BELOW = 160
const HOLDABLE = 0.5
const GLIDE_SPEED = 9
const GLIDE_SINK = 2.6

const UP = new Vector3(0, 1, 0)
const damp = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt)

export class Player {
  mode: Mode = 'ground'
  /** Feet when standing; the chest contact point when climbing. */
  readonly position = new Vector3()
  readonly velocity = new Vector3()
  anchor: Anchor | null = null
  climbing = false
  bracing = false
  readonly normal = new Vector3(0, 1, 0)
  readonly facing = new Vector3(0, 0, 1)
  /** Movement across the skin, excluding the beast's own motion. */
  readonly slide = new Vector3()
  /** How the skin under the hands is accelerating; this is what shakes the body. */
  readonly surfaceAcceleration = new Vector3()
  readonly surfaceVelocity = new Vector3()
  speedScale = 1

  /** False lets the player climb anything for ever, for testing the skin itself. */
  rules = true
  stamina = 100
  exhausted = false
  gliding = false
  /** Carried by an updraft. */
  riding = false
  /** 0..1 on the way to being thrown off. */
  loose = 0
  falls = 0
  /** Set by the simulation. */
  shaking = false
  wind: ((p: Vector3) => Vector3 | null) | null = null
  forest: { pushOut(anchor: Anchor): void } | null = null
  /** Uneven ground, and what stands on it. Without it the plains are level and empty. */
  land: { groundAt(x: number, z: number): number; keepClear(p: Vector3): void } | null = null

  private readonly before = new Vector3()
  private fresh = true
  private regrab = 0
  /** Metres still to scramble up after stepping onto a wall from its foot. */
  private scramble = 0

  constructor(private readonly motion: BeastMotion, private readonly surface: BeastSurface) {}

  place(position: Vector3): void {
    this.release()
    this.mode = 'air'
    this.position.copy(position)
    this.velocity.set(0, 0, 0)
    this.surfaceAcceleration.set(0, 0, 0)
    this.regrab = 0
    this.stamina = 100
    this.exhausted = false
    this.loose = 0
  }

  /** Call before the beast moves, so the motion of the held spot can be measured. */
  beforeBeast(): void {
    if (this.anchor) this.surface.point(this.anchor, this.before)
  }

  step(dt: number, c: Controls): void {
    this.regrab -= dt
    this.bracing = c.brace && this.mode === 'beast'
    if (this.mode !== 'air') this.gliding = this.riding = false
    if (this.mode === 'beast') this.stepBeast(dt, c)
    else if (this.mode === 'air') this.stepAir(dt, c)
    else this.stepGround(dt, c)
    if (this.rules) this.tire(dt)
  }

  private tire(dt: number): void {
    let rate = 0
    if (this.mode === 'ground') rate = STAMINA.plains
    else if (this.mode === 'air') rate = this.gliding && !this.riding ? STAMINA.glide : 0
    else if (!this.climbing) rate = this.shaking ? 0 : STAMINA.rest
    // a bigger beast has longer climbs and slower shakes, so holding on costs less per second
    else if (this.bracing) rate = STAMINA.brace / Math.sqrt(this.motion.scale)
    else rate = (STAMINA.hang + (STAMINA.climb - STAMINA.hang) * Math.min(1, this.slide.length() / CLIMB_SPEED)) / this.motion.scale
    this.stamina = Math.min(100, Math.max(0, this.stamina + rate * dt))
    if (this.stamina <= 0) this.exhausted = true
    else if (this.stamina >= RECOVERED) this.exhausted = false

    if (this.mode !== 'beast') {
      this.loose = 0
      return
    }
    const load = this.surfaceAcceleration.length() / G
    const exposed = this.position.y > SAFE_BELOW * this.motion.scale
    const thrown = this.climbing ? (this.shaking && load > 0.12) || load > 0.75 : exposed && this.shaking && load > 0.85
    this.loose = Math.max(0, this.loose + (thrown && !this.bracing ? dt / LOSE_HOLD : -2 * dt))
    if (this.loose >= 1 || (this.climbing && this.exhausted)) this.fall()
  }

  private fall(): void {
    const n = this.normal.clone()
    this.velocity.copy(this.surfaceVelocity).addScaledVector(n, 3.5).addScaledVector(UP, this.climbing ? 0.5 : 3)
    if (this.climbing) this.position.addScaledVector(n, 0.4).y -= CHEST
    this.release()
    this.loose = 0
    this.mode = 'air'
    this.regrab = 0.9
    this.falls++
  }

  /** Too steep to stand on and nothing to hold: bare rock, or hands that have given out. */
  private cannotHold(anchor: Anchor, normalY: number): boolean {
    return this.rules && normalY < CLIMB_BELOW && (this.exhausted || this.surface.grip(anchor) < HOLDABLE)
  }

  /** Moves across the skin, stopping at the edge of bare rock. */
  private travel(anchor: Anchor, offset: Vector3): void {
    const from = cloneAnchor(anchor)
    const barred = this.cannotHold(from, this.surface.normal(from).y)
    this.surface.walk(anchor, offset)
    if (!this.climbing) this.forest?.pushOut(anchor)
    if (barred || !this.cannotHold(anchor, this.surface.normal(anchor).y)) return
    // slide along the edge instead of sticking to it
    for (const axis of [UP, new Vector3().crossVectors(UP, this.normal).normalize()]) {
      const part = axis.clone().addScaledVector(this.normal, -axis.dot(this.normal))
      if (part.lengthSq() < 0.01) continue
      part.normalize()
      Object.assign(anchor, from)
      this.surface.walk(anchor, part.multiplyScalar(offset.dot(part)))
      if (!this.cannotHold(anchor, this.surface.normal(anchor).y)) return
    }
    Object.assign(anchor, from)
    this.slide.set(0, 0, 0)
  }

  /** Velocity of the frame the body is riding in plus its own movement. */
  totalVelocity(out = new Vector3()): Vector3 {
    if (this.mode === 'beast') return out.copy(this.surfaceVelocity).add(this.slide)
    return out.copy(this.velocity)
  }

  private wish(c: Controls): Vector3 {
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw)
    const v = new Vector3(s * c.y - k * c.x, 0, k * c.y + s * c.x)
    return v.lengthSq() > 1 ? v.normalize() : v
  }

  private stepGround(dt: number, c: Controls): void {
    const wish = this.wish(c)
    const target = wish.clone().multiplyScalar(RUN_SPEED * this.speedScale)
    this.velocity.lerp(target.setY(0), damp(12, dt))
    this.position.addScaledVector(this.velocity, dt)
    this.land?.keepClear(this.position)
    this.position.y = this.floor()
    this.turn(this.velocity, dt)
    this.normal.lerp(UP, damp(12, dt)).normalize()
    this.surfaceAcceleration.multiplyScalar(1 - damp(6, dt))

    if (c.jump) {
      this.velocity.y = 5.6
      this.mode = 'air'
      this.regrab = 0
      return
    }
    const near = this.surface.nearest(this.chest(), 2.5)
    if (!near) return
    if (near.normal.y < -0.45) {
      if (near.distance < 0.3) this.escapeSole()
    } else if (near.distance < 0.3 || (near.distance < 0.6 && wish.dot(near.normal) < -0.25)) {
      if (this.cannotHold(near.anchor, near.normal.y)) this.bounce(near)
      else this.grab(near)
      this.position.y = Math.max(this.floor(), this.position.y)
    }
  }

  private stepAir(dt: number, c: Controls): void {
    const flow = c.glide ? this.wind?.(this.chest()) ?? null : null
    this.riding = !!flow
    this.gliding = this.riding || (!!c.glide && this.velocity.y < 1 && this.rules && this.stamina > 0 && !this.exhausted)
    if (flow) this.velocity.lerp(flow.addScaledVector(this.wish(c), 2.5), damp(3.5, dt))
    else if (this.gliding) {
      this.velocity.y += (-GLIDE_SINK - this.velocity.y) * damp(4, dt)
      const heading = this.wish(c).multiplyScalar(GLIDE_SPEED)
      this.velocity.x += (heading.x - this.velocity.x) * damp(1.6, dt)
      this.velocity.z += (heading.z - this.velocity.z) * damp(1.6, dt)
    } else {
      this.velocity.y = Math.max(-MAX_FALL, this.velocity.y - GRAVITY * dt)
      this.velocity.addScaledVector(this.wish(c), 5 * dt)
    }
    this.position.addScaledVector(this.velocity, dt)
    this.turn(this.velocity, dt)
    this.normal.lerp(UP, damp(4, dt)).normalize()
    this.surfaceAcceleration.multiplyScalar(1 - damp(6, dt))

    const near = this.surface.nearest(this.chest(), 4)
    if (near && ((near.distance < 0.6 && this.regrab <= 0) || near.distance < 0)) {
      const wall = near.normal.y < CLIMB_BELOW
      if (this.position.y < 1 && near.normal.y < -0.45) this.escapeSole()
      else if (this.cannotHold(near.anchor, near.normal.y) || (this.riding && wall)) this.bounce(near)
      else this.grab(near)
      if (this.mode !== 'air') return
    }
    const floor = this.floor()
    if (this.position.y <= floor) {
      this.position.y = floor
      this.velocity.y = 0
      this.mode = 'ground'
    }
  }

  private stepBeast(dt: number, c: Controls): void {
    const anchor = this.anchor!
    const s = this.surface
    s.point(anchor, this.position)
    const surfaceVelocity = this.position.clone().sub(this.before).divideScalar(dt)
    if (this.fresh) {
      this.fresh = false
      this.surfaceAcceleration.set(0, 0, 0)
    } else {
      const raw = surfaceVelocity.clone().sub(this.surfaceVelocity).divideScalar(dt)
      this.surfaceAcceleration.lerp(raw, damp(12, dt))
    }
    this.surfaceVelocity.copy(surfaceVelocity)

    const n = s.normal(anchor)
    this.normal.lerp(n, damp(14, dt)).normalize()
    if (this.climbing && n.y > WALK_ABOVE) this.climbing = false
    else if (!this.climbing && n.y < CLIMB_BELOW) {
      this.climbing = true
      if (this.slide.y > 0.05) this.scramble = CHEST
    }

    if (c.jump) return this.leap(c)

    const { up, right } = this.tangent(c)
    const wish = up.clone().multiplyScalar(c.y).addScaledVector(right, c.x)
    if (wish.lengthSq() > 1) wish.normalize()
    const stumble = this.rules && this.shaking && !this.climbing ? 0.4 : 1
    const speed = (this.climbing ? CLIMB_SPEED : WALK_SPEED) * this.speedScale * stumble
    this.slide.lerp(wish.multiplyScalar(this.bracing ? 0 : speed), damp(10, dt))
    this.slide.addScaledVector(n, -this.slide.dot(n))

    if (this.climbing && this.scramble > 0) {
      const rise = Math.min(this.scramble, 3.5 * dt)
      this.scramble -= rise
      s.walk(anchor, up.clone().multiplyScalar(rise))
    }
    this.travel(anchor, this.slide.clone().multiplyScalar(dt))
    if (this.climbing && this.scramble <= 0 && this.slide.y < -0.1) this.stepDownOntoLedge(up)

    s.point(anchor, this.position)
    if (this.climbing) this.facing.copy(this.normal).negate()
    else this.turn(this.slide, dt)
    this.touchGround(dt, up)
  }

  /** Movement axes on the skin: wall-relative when climbing, camera-relative when walking. */
  private tangent(c: Controls): { up: Vector3; right: Vector3 } {
    const n = this.normal
    const camera = new Vector3(Math.sin(c.yaw), 0, Math.cos(c.yaw))
    const cameraRight = new Vector3(-camera.z, 0, camera.x)
    const up = UP.clone().addScaledVector(n, -n.y)
    if (!this.climbing || up.length() < 0.3) {
      up.copy(camera).addScaledVector(n, -camera.dot(n)).normalize()
      return { up, right: cameraRight.addScaledVector(n, -cameraRight.dot(n)).normalize() }
    }
    up.normalize()
    const right = new Vector3().crossVectors(up, n)
    if (right.dot(cameraRight) < -0.3) right.negate()
    return { up, right }
  }

  private stepDownOntoLedge(up: Vector3): void {
    const probe = cloneAnchor(this.anchor!)
    this.surface.walk(probe, up.clone().multiplyScalar(-CHEST))
    if (this.surface.normal(probe).y < WALK_ABOVE) return
    if (this.surface.point(probe).y > this.position.y - CHEST * 0.5) return
    this.anchor = probe
    this.climbing = false
  }

  private touchGround(dt: number, up: Vector3): void {
    const y = this.position.y
    if (!this.climbing) {
      if (y < 0.15) this.dropToGround()
      return
    }
    if (y > CHEST) return
    if (this.slide.y < -0.1 || this.normal.y < -0.45) this.dropToGround()
    else if (y < CHEST * 0.8) this.surface.walk(this.anchor!, up.clone().multiplyScalar(2.5 * dt))
  }

  private dropToGround(): void {
    const out = this.normal.clone().setY(0)
    if (out.lengthSq() < 0.01) out.copy(this.facing).negate().setY(0)
    this.release()
    this.position.addScaledVector(out.normalize(), 0.7).setY(0)
    this.velocity.set(0, 0, 0)
    this.mode = 'ground'
    if (this.normal.y < -0.45) this.escapeSole()
  }

  /** A foot is coming down on the player: slip out sideways instead of being buried. */
  private escapeSole(): void {
    let foot = new Vector3(), closest = Infinity
    for (const leg of LEGS) {
      const p = new Vector3().setFromMatrixPosition(this.motion.world[boneIndex(`foot${leg.id}`)])
      const d = Math.hypot(p.x - this.position.x, p.z - this.position.z)
      if (d < closest) {
        closest = d
        foot = p
      }
    }
    const out = this.position.clone().sub(foot).setY(0)
    if (out.lengthSq() < 0.01) out.set(1, 0, 0)
    out.normalize()
    this.position.setY(0)
    for (let i = 0; i < 80; i++) {
      const near = this.surface.nearest(this.chest(), 2.5)
      if (!near || near.distance > 0.7) break
      this.position.addScaledVector(out, 0.5)
    }
    this.velocity.set(0, 0, 0)
    this.mode = 'ground'
  }

  private leap(c: Controls): void {
    if (this.climbing && this.rules && c.y > -0.3) this.stamina = Math.max(0, this.stamina - LEAP_COST)
    const { up, right } = this.tangent(c)
    const push = up.multiplyScalar(c.y).addScaledVector(right, c.x)
    const drop = this.climbing && c.y < -0.3
    const n = this.normal.clone()
    this.velocity.copy(this.surfaceVelocity).addScaledVector(n, drop ? 3 : 2)
    if (!drop) this.velocity.addScaledVector(push, this.climbing ? 3.5 : 4).addScaledVector(UP, this.climbing ? 4 : 5.6)
    if (this.climbing) this.position.addScaledVector(n, 0.4).y -= CHEST
    this.release()
    this.mode = 'air'
    this.regrab = drop ? 0.7 : 0.35
  }

  /** Glances off something that cannot be held. */
  private bounce(near: Nearest): void {
    this.position.addScaledVector(near.normal, Math.min(1, Math.max(0, 0.35 - near.distance)))
    const inward = this.velocity.dot(near.normal)
    if (inward < 0.5) this.velocity.addScaledVector(near.normal, 0.5 - inward)
  }

  private grab(near: Nearest): void {
    this.anchor = near.anchor
    this.mode = 'beast'
    this.position.copy(near.point)
    this.normal.copy(near.normal)
    this.climbing = near.normal.y < (WALK_ABOVE + CLIMB_BELOW) / 2
    this.slide.set(0, 0, 0)
    this.scramble = 0
    this.surface.point(near.anchor, this.before)
    this.fresh = true
    this.surfaceVelocity.set(0, 0, 0)
  }

  private release(): void {
    this.anchor = null
    this.climbing = false
    this.bracing = false
    this.slide.set(0, 0, 0)
  }

  private floor(): number {
    return this.land?.groundAt(this.position.x, this.position.z) ?? 0
  }

  private chest(): Vector3 {
    return this.position.clone().addScaledVector(UP, CHEST)
  }

  private turn(direction: Vector3, dt: number): void {
    const flat = direction.clone().setY(0)
    if (flat.lengthSq() < 0.04) {
      this.facing.setY(0)
      if (this.facing.lengthSq() < 1e-4) this.facing.set(0, 0, 1)
      this.facing.normalize()
      return
    }
    flat.normalize()
    // a pure lerp stalls when turning exactly around
    if (flat.dot(this.facing) < -0.95) flat.add(new Vector3(-flat.z, 0, flat.x).multiplyScalar(0.3))
    this.facing.setY(0).lerp(flat, damp(10, dt)).normalize()
  }
}
