import { Vector3 } from 'three'
import { G } from '../beast/motion'
import { cloneAnchor, type Anchor, type BeastSurface } from '../beast/surface'
import { FOREARM, SHIN, SPINE, THIGH, UPPER_ARM } from './body'
import { Cape } from './cape'
import { RUN_SPEED, type Player } from './player'

const UP = new Vector3(0, 1, 0)
/** Height of the hips over the soles with the knees all but straight. */
const STAND = 0.95
const damp = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt)
const v3 = (): Vector3 => new Vector3()

export interface Limb {
  side: number
  hand: boolean
  /** Where this limb holds the skin while climbing. */
  hold: Anchor | null
  from: Vector3
  progress: number
  readonly tip: Vector3
  readonly root: Vector3
  readonly joint: Vector3
  /** Which way the elbow or knee bends. */
  readonly pole: Vector3
  /** The same as shares of outward, up and forward, so that it can change smoothly. */
  readonly bend: Vector3
}

/**
 * How the traveller's body moves. The hands hold real points on the beast's skin;
 * chest and hips are masses on springs in world space, so when the skin accelerates
 * away the body genuinely lags behind and swings from the hands.
 */
export class Avatar {
  readonly chest = v3()
  readonly pelvis = v3()
  /** 0 = steady, 1 = legs torn off the wall */
  swing = 0

  private readonly chestVelocity = v3()
  private readonly pelvisVelocity = v3()
  readonly head = v3()
  /** Right arm, left arm, right leg, left leg. */
  readonly limbs: Limb[] = [[1, true], [-1, true], [1, false], [-1, false]].map(([side, hand]) => ({
    side: side as number, hand: hand as boolean, hold: null, from: v3(), progress: 1, tip: v3(), root: v3(), joint: v3(), pole: v3(), bend: v3(),
  }))
  readonly cape = new Cape()
  readonly up = new Vector3(0, 1, 0)
  readonly forward = new Vector3(0, 0, 1)
  readonly right = new Vector3(-1, 0, 0)
  stride = 0
  time = 0
  /** 0 standing, 1 down on one knee with the glove on the ground. */
  private kneel = 0
  private ready = false

  constructor(readonly player: Player, private readonly surface: BeastSurface) {}

  step(dt: number): void {
    const p = this.player
    this.time += dt
    this.updateFrame(dt)

    const load = p.surfaceAcceleration.length() / G
    const pull = Math.min(1, Math.max(0, (load - 0.22) / 0.55)) * (p.bracing ? 0.35 : 1)
    this.swing += ((p.climbing ? pull : 0) - this.swing) * damp(p.climbing && pull > this.swing ? 9 : 3, dt)
    this.kneel += ((p.bracing && !p.climbing ? 1 : 0) - this.kneel) * damp(9, dt)
    for (const limb of this.limbs) limb.bend.lerp(this.bendOf(limb), this.ready ? damp(14, dt) : 1)

    const carried = p.totalVelocity()
    if (!this.ready) {
      this.settle(carried)
      this.ready = true
    }
    if (p.climbing) this.stepClimb(dt, carried)
    else this.stepStand(dt, carried)

    this.head.copy(this.chest).addScaledVector(this.up, 0.3).addScaledVector(this.forward, p.climbing ? -0.02 : 0.03)
    const gust = 0.7 + 0.5 * Math.sin(this.time * 1.7) * Math.sin(this.time * 0.63)
    const height = Math.min(1, Math.max(0, p.position.y) / 200)
    const wind = v3().set(-2.2, 0.15 * gust, 1.4).multiplyScalar(gust * (0.8 + height * 2.2))
    this.cape.step(dt, {
      chest: this.chest, pelvis: this.pelvis, up: this.up, right: this.right, back: this.forward.clone().negate(), wind,
      spread: p.gliding ? 1 : 0,
      floor: p.mode === 'beast' ? { point: p.position, normal: p.normal } : { point: v3().set(p.position.x, p.land?.groundAt(p.position.x, p.position.z) ?? 0, p.position.z), normal: UP },
    })
  }

  /** Bends elbows and knees so that hands and feet reach where they hold. */
  solve(): void {
    for (const limb of this.limbs) {
      const hinge = limb.hand ? this.chest : this.pelvis
      limb.root.copy(hinge).addScaledVector(this.right, limb.side * (limb.hand ? 0.19 : 0.1)).addScaledVector(this.up, limb.hand ? 0.08 : -0.04)
      if (limb.hand && this.player.climbing) {
        // the shoulder goes up with the hand that reaches
        const reach = v3().subVectors(limb.tip, this.chest).dot(this.up) - 0.42
        limb.root.addScaledVector(this.up, Math.min(0.07, Math.max(-0.04, reach * 0.4)))
      } else if (limb.hand && limb.side > 0) limb.root.addScaledVector(this.up, -0.07 * this.kneel)
      const { bend, pole } = limb
      pole.copy(this.right).multiplyScalar(bend.x * limb.side).addScaledVector(this.up, bend.y).addScaledVector(this.forward, bend.z)
      const [a, b] = limb.hand ? [UPPER_ARM, FOREARM] : [THIGH, SHIN]
      twoBone(limb.root, limb.tip, a, b, pole, limb.joint)
    }
  }

  /** Elbows hang below a climber's hands and point back on the ground; a climber's knees open sideways, clear of the rock. */
  private bendOf({ hand }: Limb): Vector3 {
    const { climbing, mode } = this.player
    if (hand) return climbing ? v3().set(0.55, -1, -0.35) : mode === 'air' ? v3().set(1, -0.9, -0.4) : v3().set(0.3, -0.1, -1)
    return climbing ? v3().set(1, 0, 0.25) : v3().set(0.1, 0, 1)
  }

  reset(): void {
    this.ready = false
    this.limbs.forEach((l) => (l.hold = null))
  }

  private updateFrame(dt: number): void {
    const p = this.player
    const up = v3()
    if (p.climbing) {
      up.copy(UP).addScaledVector(p.normal, -p.normal.y)
      if (up.length() < 0.25) up.copy(this.up).addScaledVector(p.normal, -this.up.dot(p.normal))
    } else {
      // stand along felt gravity, so the body leans into the shake
      up.copy(UP).multiplyScalar(G).addScaledVector(p.surfaceAcceleration, 0.8)
    }
    this.up.lerp(up.normalize(), damp(12, dt)).normalize()
    const forward = p.facing.clone()
    if (forward.dot(this.forward) < -0.9) forward.addScaledVector(this.right, 0.4)
    this.forward.lerp(forward, damp(12, dt))
    this.forward.addScaledVector(this.up, -this.forward.dot(this.up)).normalize()
    this.right.crossVectors(this.forward, this.up).normalize()
  }

  private settle(velocity: Vector3): void {
    const base = this.player.position
    this.pelvis.copy(base).addScaledVector(this.up, STAND)
    this.chest.copy(this.pelvis).addScaledVector(this.up, SPINE)
    this.pelvisVelocity.copy(velocity)
    this.chestVelocity.copy(velocity)
    this.cape.reset(this.chest, this.up, this.right, this.forward)
  }

  private stepClimb(dt: number, carried: Vector3): void {
    const p = this.player
    const n = p.normal
    this.moveHolds(dt)

    const grip = this.limbs[0].tip.clone().add(this.limbs[1].tip).multiplyScalar(0.5)
    // hanging from long arms with the hips against the wall; holding tight pulls the chest in as well
    const chest = p.position.clone().addScaledVector(n, p.bracing ? 0.22 : 0.33).addScaledVector(this.up, 0.06)
    const pelvis = p.position.clone().addScaledVector(n, p.bracing ? 0.25 : 0.27).addScaledVector(this.up, 0.06 - SPINE)
    const slack = this.swing
    this.spring(this.chest, this.chestVelocity, chest, carried, 22 - 15.5 * slack, slack * 0.4, dt)
    this.spring(this.pelvis, this.pelvisVelocity, pelvis, carried, 20 - 16 * slack, slack * 0.8, dt)

    for (let i = 0; i < 3; i++) {
      limit(this.chest, this.chestVelocity, grip, 0.6, dt)
      this.keepSpine(dt)
      this.keepOutside(this.chest, this.chestVelocity, 0.19, carried)
      this.keepOutside(this.pelvis, this.pelvisVelocity, 0.19, carried)
    }
  }

  private stepStand(dt: number, carried: Vector3): void {
    const p = this.player
    const speed = p.mode === 'beast' ? p.slide.length() : Math.hypot(p.velocity.x, p.velocity.z)
    const pace = Math.min(1, speed / RUN_SPEED)
    const airborne = p.mode === 'air'
    const kneel = this.kneel
    const crouch = Math.min(0.28, (p.surfaceAcceleration.length() / G) * 0.22) * (1 - kneel)
    this.stride += (speed * dt) / (0.9 + 1.5 * pace)

    const bob = airborne ? 0 : Math.abs(Math.sin(this.stride * Math.PI * 2)) * 0.06 * pace
    const pelvis = p.position.clone().addScaledVector(this.up, STAND - crouch - 0.47 * kneel + bob - 0.08 * pace).addScaledVector(this.forward, -0.06 * kneel)
    const lean = 0.012 + 0.14 * pace + crouch * 0.5 + 0.35 * kneel
    const chest = pelvis.clone().addScaledVector(this.up, Math.sqrt(SPINE * SPINE - Math.min(0.15, lean * lean))).addScaledVector(this.forward, lean)
    this.spring(this.chest, this.chestVelocity, chest, carried, 26, 0, dt)
    this.spring(this.pelvis, this.pelvisVelocity, pelvis, carried, 30, 0, dt)
    this.keepSpine(dt)

    for (const limb of this.limbs) {
      limb.hold = null
      const phase = (this.stride + (limb.side > 0 ? 0 : 0.5) + (limb.hand ? 0.5 : 0)) * Math.PI * 2
      const target = v3()
      if (airborne) {
        const flap = Math.sin(this.time * 9 + limb.side) * 0.05
        target.copy(limb.hand ? this.chest : this.pelvis)
        if (limb.hand) target.addScaledVector(this.right, limb.side * 0.5).addScaledVector(this.up, 0.16 + flap)
        else target.addScaledVector(this.up, -0.72 + 0.12 * limb.side).addScaledVector(this.forward, -0.18 + 0.16 * limb.side)
      } else if (limb.hand) {
        const swing = Math.sin(phase) * pace
        target.copy(this.chest).addScaledVector(this.right, limb.side * (0.255 - 0.05 * Math.max(0, swing))).addScaledVector(this.up, -0.455 + 0.15 * pace + 0.12 * Math.max(0, swing))
          .addScaledVector(this.forward, 0.03 + 0.07 * pace + swing * 0.34)
        // the glove goes to the ground, the other hand rests on the raised knee
        const down = p.position.clone().addScaledVector(this.right, limb.side * 0.15)
          .addScaledVector(this.up, limb.side > 0 ? 0.13 : 0.50).addScaledVector(this.forward, limb.side > 0 ? 0.42 : 0.36)
        target.lerp(down, kneel)
      } else {
        // at rest one foot stands a little ahead of the other
        const reach = Math.sin(phase) * 0.42 * pace - limb.side * 0.045 * (1 - pace) - (limb.side > 0 ? 0.36 : -0.20) * kneel
        const lift = Math.max(0, Math.cos(phase)) * 0.24 * pace + (limb.side > 0 ? 0.06 : 0) * kneel
        const offset = this.forward.clone().multiplyScalar(reach).addScaledVector(this.right, limb.side * (0.115 + 0.03 * kneel))
        if (p.anchor) {
          const foot = cloneAnchor(p.anchor)
          this.surface.walk(foot, offset)
          this.surface.point(foot, target)
        } else target.copy(p.position).add(offset)
        target.addScaledVector(p.normal, lift + 0.06)
      }
      limb.tip.lerp(target, limb.tip.distanceTo(target) > 3 ? 1 : damp(airborne ? 14 : 40, dt))
      if (!airborne) limb.tip.addScaledVector(carried, dt * (1 - damp(40, dt)))
      else {
        // in a fast fall limbs trail behind the body, but only as far as they are long
        const lag = limb.tip.distanceTo(target)
        if (lag > 0.6) limb.tip.lerp(target, 1 - 0.6 / lag)
      }
    }
  }

  /** Hand-over-hand: a limb reaches for a new hold once the body has moved past its old one. */
  private moveHolds(dt: number): void {
    const p = this.player
    const anchor = p.anchor!
    const moving = p.slide.length()
    const reaching = this.limbs.filter((l) => l.progress < 1).length
    this.limbs.forEach((limb, i) => {
      // one hand above the other, and the opposite foot above its fellow
      const height = (limb.hand ? (p.bracing ? 0.40 : 0.52) : p.bracing ? -0.74 : -0.90) + limb.side * (limb.hand ? 0.075 : -0.12)
      const ideal = this.right.clone().multiplyScalar(limb.side * (limb.hand ? 0.24 : 0.20)).addScaledVector(this.up, height)
      if (moving > 0.1) ideal.addScaledVector(p.slide, 0.16 / moving)
      const target = cloneAnchor(anchor)
      this.surface.walk(target, ideal)
      const goal = this.surface.point(target)
      if (!limb.hold) {
        limb.hold = target
        limb.from.copy(limb.tip)
        limb.progress = 0
      }
      const hold = this.surface.point(limb.hold)
      const diagonalBusy = this.limbs[i ^ 3].progress < 1
      if (limb.progress >= 1 && hold.distanceTo(goal) > (moving > 0.1 ? 0.3 : 0.13) && (reaching === 0 || (reaching === 1 && diagonalBusy))) {
        limb.hold = target
        limb.from.copy(hold)
        limb.progress = 0
      }
      const at = this.surface.point(limb.hold)
      if (limb.progress < 1) {
        limb.progress = Math.min(1, limb.progress + dt * (5 + moving * 2.5))
        limb.from.addScaledVector(p.surfaceVelocity, dt)
        const u = limb.progress * limb.progress * (3 - 2 * limb.progress)
        at.lerpVectors(limb.from, at, u).addScaledVector(p.normal, Math.sin(Math.PI * u) * 0.1)
      }
      at.addScaledVector(p.normal, 0.05)
      if (!limb.hand && this.swing > 0.02) {
        // feet lose the wall and trail below the hips
        const dangle = this.pelvis.clone()
          .addScaledVector(UP, -0.74)
          .addScaledVector(this.right, limb.side * 0.13)
          .addScaledVector(this.pelvisVelocity.clone().sub(p.surfaceVelocity), -0.1)
        const clear = dangle.clone().sub(p.position).dot(p.normal)
        if (clear < 0.08) dangle.addScaledVector(p.normal, 0.08 - clear)
        at.lerp(dangle, Math.min(1, this.swing * 1.6))
      }
      limb.tip.copy(at)
    })
  }

  /** Critically damped spring toward a moving target; its sag under acceleration is the swing. */
  private spring(x: Vector3, v: Vector3, target: Vector3, targetVelocity: Vector3, rate: number, weight: number, dt: number): void {
    const damping = rate * (1.7 - 0.9 * this.swing)
    v.addScaledVector(v3().subVectors(target, x), rate * rate * dt)
    v.y -= weight * G * dt
    v.sub(targetVelocity).multiplyScalar(1 / (1 + damping * dt)).add(targetVelocity)
    x.addScaledVector(v, dt)
    if (x.distanceTo(target) > 4) {
      x.copy(target)
      v.copy(targetVelocity)
    }
  }

  private keepSpine(dt: number): void {
    const d = v3().subVectors(this.pelvis, this.chest)
    const error = d.length() - SPINE
    d.normalize().multiplyScalar(error * 0.5)
    this.chest.add(d)
    this.pelvis.sub(d)
    this.chestVelocity.addScaledVector(d, 0.3 / dt)
    this.pelvisVelocity.addScaledVector(d, -0.3 / dt)
  }

  private keepOutside(x: Vector3, v: Vector3, clearance: number, carried: Vector3): void {
    const n = this.player.normal
    const depth = clearance - v3().subVectors(x, this.player.position).dot(n)
    if (depth <= 0) return
    x.addScaledVector(n, depth)
    const inward = v3().subVectors(v, carried).dot(n)
    if (inward < 0) v.addScaledVector(n, -inward)
  }
}

const limit = (x: Vector3, v: Vector3, centre: Vector3, max: number, dt: number): void => {
  const d = v3().subVectors(x, centre)
  const over = d.length() - max
  if (over <= 0) return
  d.normalize()
  x.addScaledVector(d, -over)
  v.addScaledVector(d, (-over * 0.5) / dt)
}

export const twoBone = (root: Vector3, tip: Vector3, a: number, b: number, pole: Vector3, joint: Vector3): void => {
  const dir = v3().subVectors(tip, root)
  const length = Math.min(Math.max(dir.length(), 0.05), a + b - 0.002)
  dir.normalize()
  tip.copy(root).addScaledVector(dir, length)
  const along = (a * a - b * b + length * length) / (2 * length)
  const bend = Math.sqrt(Math.max(0, a * a - along * along))
  const out = pole.addScaledVector(dir, -pole.dot(dir)).normalize()
  joint.copy(root).addScaledVector(dir, along).addScaledVector(out, bend)
}
