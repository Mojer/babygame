import { PerspectiveCamera, Vector3 } from 'three'
import type { BeastMotion } from './beast/motion'
import type { BeastSurface } from './beast/surface'
import type { Player } from './player/player'

/** The lens keeps this many metres from the skin on every side; any closer the rock is only a blur across the picture. */
const CLEAR = 1.2

const damp = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt)

export class CameraRig {
  readonly camera = new PerspectiveCamera(52, 1, 0.12, 6000)
  yaw = 0
  pitch = -0.12
  /** Multiplies the automatic distance; the wheel changes it. */
  zoom = 1
  /** Seconds the view takes to catch up; larger means the player visibly swings on screen. */
  lag = 0.22
  sinceLook = 10
  /** 0..1, trembles the view while the beast is about to move. */
  rumble = 0
  private still = 0
  private time = 0

  private readonly focus = new Vector3()
  private readonly rideOrigin = new Vector3()
  private boom = 8
  /** Metres the lens stands to the player's right, so they never hide what they look at. */
  private aside = 0
  private distance = 8
  private readonly nudge = new Vector3()
  /** Where there is room for the lens while a wall stands behind the player. */
  private clear: number | null = null
  private untilSearch = 0

  constructor(private readonly player: Player, private readonly motion: BeastMotion, private readonly surface: BeastSurface) {}

  look(dx: number, dy: number): void {
    this.yaw -= dx
    this.pitch = Math.min(1.35, Math.max(-1.35, this.pitch - dy))
    this.sinceLook = 0
  }

  snap(): void {
    this.focus.copy(this.target())
    this.rideOrigin.setFromMatrixPosition(this.motion.bodyFrame(this.motion.phase))
  }

  update(dt: number): void {
    this.sinceLook += dt
    const p = this.player
    // ride along with the walk, but follow the shake late so it can be seen
    const origin = new Vector3().setFromMatrixPosition(this.motion.bodyFrame(this.motion.phase))
    if (p.mode === 'beast') this.focus.add(origin).sub(this.rideOrigin)
    this.rideOrigin.copy(origin)
    const target = this.target()
    if (this.focus.distanceTo(target) > 60) this.focus.copy(target)
    this.focus.lerp(target, damp(1 / (p.mode === 'air' ? 0.06 : this.lag), dt))
    if (p.anchor) {
      // a swinging leg must not overtake the view, or it looks out from inside the rock
      const late = this.focus.clone().sub(target)
      if (p.climbing) late.clampLength(0, 1.6)
      late.addScaledVector(p.normal, Math.max(0, -0.2 - late.dot(p.normal)))
      this.focus.copy(target).add(late)
    }

    const behind = p.climbing && Math.abs(p.normal.y) < 0.9 ? Math.atan2(-p.normal.x, -p.normal.z) : null, wish = this.clear ?? behind
    if (this.sinceLook > 2.5 && wish !== null) {
      const turn = Math.atan2(Math.sin(wish - this.yaw), Math.cos(wish - this.yaw))
      this.yaw += turn * damp(this.clear === null ? 1.2 : 2.5, dt)
      if (p.climbing) this.pitch += (0.12 - this.pitch) * damp(0.8, dt)
    }

    this.time += dt
    this.still = p.mode === 'beast' && !p.climbing && !p.bracing && p.slide.length() < 0.3 ? this.still + dt : 0
    const resting = this.still > 1.2
    const wanted = (p.climbing ? 6.5 : p.riding ? 12 : p.gliding ? 10 : resting ? 13 : p.mode === 'beast' ? 8.5 : 6.5) * this.zoom
    this.distance += (wanted - this.distance) * damp(resting ? 0.8 : 2.5, dt)
    const back = this.backward(this.yaw)
    const free = this.room(this.yaw)
    this.untilSearch -= dt
    if (this.untilSearch < 0) {
      this.untilSearch = 0.3
      this.clear = Math.min(free, behind === null ? free : this.room(behind)) < 0.45 * this.distance ? this.roomiest() : null
    }
    this.boom = Math.min(free, this.boom + (free - this.boom) * damp(4, dt))

    this.aside += ((p.mode === 'ground' ? 1.5 : p.mode === 'air' ? 0.6 : 0) - this.aside) * damp(1.6, dt)
    this.camera.position.copy(this.focus).addScaledVector(back, this.boom)
    // an upright phone has little room beside the player
    const aside = this.aside * Math.min(1, this.camera.aspect)
    this.camera.position.x -= Math.cos(this.yaw) * aside
    this.camera.position.z += Math.sin(this.yaw) * aside
    const skin = p.anchor && this.surface.nearest(this.camera.position, CLEAR)
    this.nudge.lerp(skin ? skin.normal.multiplyScalar(CLEAR - skin.distance) : new Vector3(), damp(5, dt))
    this.camera.position.add(this.nudge)
    const { x, z } = this.camera.position
    this.camera.position.y = Math.max(0.35 + (p.land?.groundAt(x, z) ?? 0), this.camera.position.y)
    // looking past the clamp keeps low angles pointing up at the beast
    if (this.rumble > 0) {
      this.camera.position.x += Math.sin(this.time * 61) * 0.025 * this.rumble
      this.camera.position.y += Math.sin(this.time * 73 + 1) * 0.025 * this.rumble
    }
    this.camera.lookAt(this.camera.position.clone().sub(back))
  }

  private backward(yaw: number): Vector3 {
    return new Vector3(-Math.sin(yaw) * Math.cos(this.pitch), -Math.sin(this.pitch), -Math.cos(yaw) * Math.cos(this.pitch))
  }

  /** Metres the lens can stand back when looking this way. */
  private room(yaw: number): number {
    const { anchor } = this.player
    return anchor ? Math.max(1, this.surface.raycastNear(anchor, this.focus, this.backward(yaw), this.distance + 0.5) - 0.5) : this.distance
  }

  /** The way to look with most room behind; the less it has to turn for it the better. */
  private roomiest(): number {
    let best = this.yaw, most = 0
    for (let i = 0; i < 12; i++) {
      const turn = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * (Math.PI / 6), room = this.room(this.yaw + turn) * (1 - 0.12 * Math.abs(turn))
      if (room > most) [best, most] = [this.yaw + turn, room]
    }
    return best
  }

  private target(): Vector3 {
    const p = this.player
    if (p.climbing) return p.position.clone().addScaledVector(p.normal, 0.5).add(new Vector3(0, 0.2, 0))
    return p.position.clone().add(new Vector3(0, 1.45, 0))
  }
}
