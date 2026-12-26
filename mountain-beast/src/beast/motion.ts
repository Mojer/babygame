import { Matrix4, Quaternion, Vector3, Euler } from 'three'
import { BONES, BONE_COUNT, GAIT, JOINTS, LEGS, REF_HEIGHT, boneIndex, legJoints, type BoneName, type Leg } from './field'

export const G = 9.8

export interface BeastTuning {
  height: number
  /** 1 = natural pace for this size, 0 = standing still */
  pace: number
  shakeDeg: number
  /** Peak acceleration at the summit, in g. The shake's duration is derived from it. */
  shakeLoad: number
}

export const DEFAULT_TUNING: BeastTuning = {
  height: 200,
  pace: 1,
  shakeDeg: 2.2,
  shakeLoad: 1.4,
}

const PATH_RADIUS = 600
const DUTY = 0.65
const STRIDE = 30
const CYCLE = 12
const FOOT_LIFT = 6
const CROUCH = 2.6
const STEP_OFFSET: Record<Leg['id'], number> = { BL: 0, FL: 0.25, BR: 0.5, FR: 0.75 }
/** How far each part trails the hips (fraction of a shake), so it travels along the spine. */
const SHAKE_LAG = { hips: 0, spine: 0.07, chest: 0.14, neck: 0.18, head: 0.22 }

/**
 * One slow swing each way, easing in and out over the whole shake. At this
 * size a short fade would itself jolt harder than the swing, so there is none.
 */
const shakeWave = (u: number): number => (u > 0 && u < 1 ? Math.sin(Math.PI * u) ** 2 * Math.sin(2 * Math.PI * u) : 0)
const [WAVE_PEAK, WAVE_CURVATURE] = (() => {
  let peak = 0, curvature = 0
  const h = 1e-3
  for (let u = h; u < 1 - h; u += h) {
    peak = Math.max(peak, Math.abs(shakeWave(u)))
    curvature = Math.max(curvature, Math.abs(shakeWave(u + h) - 2 * shakeWave(u) + shakeWave(u - h)) / (h * h))
  }
  return [peak, curvature]
})()

/**
 * What each kind of shake moves, as a share of the summit's swing (roll, yaw)
 * or in reference metres (sway sideways, heave up and down).
 */
export type ShakeKind = 'shoulders' | 'spine' | 'stomp' | 'head'
const SHAKES: Record<ShakeKind, { roll: number; yaw: number; sway: number; heave: number; head: number }> = {
  shoulders: { roll: 1, yaw: 0, sway: 0, heave: 0, head: 1 },
  spine: { roll: 0.5, yaw: 1.1, sway: 2.2, heave: 0, head: 1 },
  stomp: { roll: 0.35, yaw: 0, sway: 0, heave: 2.6, head: 0.5 },
  head: { roll: 0.6, yaw: 0.5, sway: 1.8, heave: 0, head: 3 },
}

const minJerk = (u: number): number => u * u * u * (10 + u * (6 * u - 15))
const rad = (deg: number): number => (deg * Math.PI) / 180
const X = new Vector3(1, 0, 0)

/**
 * Procedural walk + shake. The pose is a pure function of phase and shake
 * time, so footholds are exact and any moment can be reproduced in a test.
 */
export class BeastMotion {
  phase = 0.1
  time = 0
  private shakeTime = Infinity
  private shakeSign = 1
  private shake = SHAKES.shoulders
  /** 0..1, how far the head is raised to look at the sky. */
  lift = 0

  /** Row-major 3x4 skinning transforms, bind space to world. */
  readonly skin = new Float64Array(BONE_COUNT * 12)
  readonly world: Matrix4[] = BONES.map(() => new Matrix4())

  constructor(readonly tuning: BeastTuning) {
    this.update()
  }

  get scale(): number {
    return this.tuning.height / REF_HEIGHT
  }

  get cycleSeconds(): number {
    return CYCLE * Math.sqrt(this.scale)
  }

  /** Seconds one part of the body takes to shake. */
  get shakeSeconds(): number {
    const arc = GAIT.arm * this.scale * Math.sin(rad(this.tuning.shakeDeg))
    return Math.sqrt((arc / WAVE_PEAK) * WAVE_CURVATURE / (this.tuning.shakeLoad * G))
  }

  get shaking(): boolean {
    return this.shakeTime < this.shakeSeconds * (1 + SHAKE_LAG.head)
  }

  startShake(kind: ShakeKind = 'shoulders'): void {
    if (this.shaking) return
    this.shake = SHAKES[kind]
    this.shakeTime = 0
    this.shakeSign = -this.shakeSign
  }

  advance(dt: number): void {
    this.time += dt
    this.shakeTime += dt
    this.phase += (dt * this.tuning.pace) / this.cycleSeconds
    this.update()
  }

  bodyFrame(phase: number, out = new Matrix4()): Matrix4 {
    const angle = (STRIDE * this.scale * phase) / PATH_RADIUS
    out.makeRotationY(-angle)
    return out.setPosition(PATH_RADIUS * (Math.cos(angle) - 1), 0, PATH_RADIUS * Math.sin(angle))
  }

  footPlanted(leg: Leg): boolean {
    const p = this.phase - STEP_OFFSET[leg.id]
    return p - Math.floor(p) < DUTY
  }

  /** -1..1 */
  private shakeSwing(lag: number): number {
    const u = this.shakeTime / this.shakeSeconds - lag
    return (this.shakeSign * shakeWave(u)) / WAVE_PEAK
  }

  /** Only ever downward, because the legs are nearly straight when standing. */
  private shakeDrop(): number {
    const u = this.shakeTime / this.shakeSeconds
    return u > 0 && u < 1 ? (Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * u)) ** 2 : 0
  }

  private update(): void {
    const k = this.scale
    const w = 2 * Math.PI * this.phase
    const breath = Math.sin((this.time * 2 * Math.PI) / (7 * Math.sqrt(k)))
    const shake = this.shake
    const twist = rad(this.tuning.shakeDeg)
    const roll = (part: keyof typeof SHAKE_LAG) => shake.roll * twist * this.shakeSwing(SHAKE_LAG[part])
    const yaw = (part: keyof typeof SHAKE_LAG) => shake.yaw * twist * this.shakeSwing(SHAKE_LAG[part] * 1.6)

    const body = this.bodyFrame(this.phase)
    const spine = this.world[boneIndex('spine')]
    spine.copy(body).multiply(
      local(
        (JOINTS.spine[0] + 1.6 * Math.sin(w) + shake.sway * this.shakeSwing(0)) * k,
        (JOINTS.spine[1] - CROUCH + 0.9 * Math.cos(2 * w) - shake.heave * this.shakeDrop()) * k,
        JOINTS.spine[2] * k,
        rad(0.5) * Math.sin(2 * w),
        rad(1) * Math.sin(w + 0.6) + yaw('spine'),
        rad(0.9) * Math.sin(w + 0.3) + roll('spine'),
      ),
    )
    this.attach('hips', 'spine', 0, rad(1.6) * Math.sin(w) + yaw('hips') - yaw('spine'), rad(0.8) * Math.sin(w - 0.6) + roll('hips') - roll('spine'))
    this.attach('chest', 'spine', rad(0.5) * breath, rad(-1.6) * Math.sin(w) + yaw('chest') - yaw('spine'), rad(0.8) * Math.sin(w + 0.9) + roll('chest') - roll('spine'))
    const { neck, head } = GAIT
    this.attach('neck', 'chest', rad(neck.pitch) * Math.sin(2 * w + 0.5) + rad(1) * breath - rad(neck.lift) * this.lift, rad(neck.yaw) * Math.sin(w + 1.2), neck.roll * (roll('neck') - roll('chest')))
    this.attach('head', 'neck', rad(head.pitch) * Math.sin(2 * w) - rad(head.lift) * this.lift, rad(head.yaw) * Math.sin(w + 1.8), head.roll * shake.head * twist * this.shakeSwing(SHAKE_LAG.head))
    const now = { walk: w, time: this.time / Math.sqrt(k), breath, shake: (lag: number) => twist * this.shakeSwing(lag) }
    for (const { bone, parent, swing } of GAIT.loose) this.attach(bone, parent, ...swing(now))

    for (const leg of LEGS) this.poseLeg(leg)

    for (let i = 0; i < BONE_COUNT; i++) {
      const e = this.world[i].elements
      const [jx, jy, jz] = JOINTS[BONES[i]]
      for (let r = 0; r < 3; r++) {
        const a = e[r], b = e[r + 4], c = e[r + 8]
        this.skin[i * 12 + r * 4] = a
        this.skin[i * 12 + r * 4 + 1] = b
        this.skin[i * 12 + r * 4 + 2] = c
        this.skin[i * 12 + r * 4 + 3] = e[r + 12] - (a * jx + b * jy + c * jz) * k
      }
    }
  }

  private attach(bone: BoneName, parent: BoneName, pitch: number, yaw: number, roll: number): void {
    const j = JOINTS[bone], p = JOINTS[parent], k = this.scale
    this.world[boneIndex(bone)]
      .copy(this.world[boneIndex(parent)])
      .multiply(local((j[0] - p[0]) * k, (j[1] - p[1]) * k, (j[2] - p[2]) * k, pitch, yaw, roll))
  }

  private foothold(leg: Leg, step: number, out: Vector3): Vector3 {
    const { ankle } = legJoints(leg)
    const midStance = step + STEP_OFFSET[leg.id] + DUTY / 2
    return out.set(ankle[0] * this.scale, 0, ankle[2] * this.scale).applyMatrix4(this.bodyFrame(midStance))
  }

  private poseLeg(leg: Leg): void {
    const k = this.scale
    const joints = legJoints(leg)
    const p = this.phase - STEP_OFFSET[leg.id]
    const step = Math.floor(p)
    const u = Math.max(0, (p - step - DUTY) / (1 - DUTY))

    const ankle = this.foothold(leg, step, new Vector3())
    if (u > 0) ankle.lerp(this.foothold(leg, step + 1, new Vector3()), minJerk(u))
    ankle.y = joints.ankle[1] * k + FOOT_LIFT * k * Math.sin(Math.PI * u) ** 2

    const parent: BoneName = leg.front ? 'chest' : 'hips'
    const pj = JOINTS[parent]
    const hip = new Vector3(joints.hip[0] - pj[0], joints.hip[1] - pj[1], joints.hip[2] - pj[2])
      .multiplyScalar(k)
      .applyMatrix4(this.world[boneIndex(parent)])

    const facing = this.bodyFrame(step + STEP_OFFSET[leg.id] + DUTY / 2 + minJerk(u))
    const side = new Vector3().setFromMatrixColumn(facing, 0)
    const forward = new Vector3().setFromMatrixColumn(facing, 2)

    const thigh = distance(joints.hip, joints.knee) * k
    const shin = distance(joints.knee, joints.ankle) * k
    const reach = ankle.clone().sub(hip)
    const length = Math.min(reach.length(), (thigh + shin) * 0.9999)
    reach.normalize()
    const along = (thigh * thigh - shin * shin + length * length) / (2 * length)
    const bend = Math.sqrt(Math.max(0, thigh * thigh - along * along))
    const pole = forward.clone().addScaledVector(reach, -forward.dot(reach)).normalize()
    const knee = hip.clone().addScaledVector(reach, along).addScaledVector(pole, bend)

    aim(this.world[boneIndex(`thigh${leg.id}`)], hip, knee, side, joints.hip, joints.knee)
    aim(this.world[boneIndex(`shin${leg.id}`)], knee, ankle, side, joints.knee, joints.ankle)
    const toe = new Quaternion().setFromAxisAngle(X, rad(14) * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * u) ** 2)
    this.world[boneIndex(`foot${leg.id}`)]
      .makeRotationFromQuaternion(new Quaternion().setFromRotationMatrix(facing).multiply(toe))
      .setPosition(ankle)
  }
}

const distance = (a: readonly number[], b: readonly number[]): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

const local = (x: number, y: number, z: number, pitch: number, yaw: number, roll: number): Matrix4 =>
  new Matrix4().makeRotationFromEuler(new Euler(pitch, yaw, roll, 'YXZ')).setPosition(x, y, z)

const basis = (dir: Vector3, side: Vector3): Matrix4 => {
  const x = side.clone().addScaledVector(dir, -side.dot(dir)).normalize()
  return new Matrix4().makeBasis(x, dir, new Vector3().crossVectors(x, dir))
}

/** Rotates a leg segment from its bind direction onto from→to. */
const aim = (out: Matrix4, from: Vector3, to: Vector3, side: Vector3, bindFrom: readonly number[], bindTo: readonly number[]): void => {
  const bindDir = new Vector3(bindTo[0] - bindFrom[0], bindTo[1] - bindFrom[1], bindTo[2] - bindFrom[2]).normalize()
  const now = basis(to.clone().sub(from).normalize(), side)
  out.copy(now).multiply(basis(bindDir, X).transpose()).setPosition(from)
}
