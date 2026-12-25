import { Vector3 } from 'three'

export const COLUMNS = 7
export const ROWS = 9
const DROP = 0.125
const BODY = 0.215
const spacing = (row: number): number => 0.062 + 0.062 * (row / (ROWS - 1))

export interface CapeFrame {
  chest: Vector3
  pelvis: Vector3
  up: Vector3
  right: Vector3
  back: Vector3
  wind: Vector3
  /** 1 while gliding: the cloth is held open behind the shoulders like a wing. */
  spread: number
  floor: { point: Vector3; normal: Vector3 }
}

/** Small position-based cloth pinned across the shoulders. */
export class Cape {
  readonly now = Array.from({ length: COLUMNS * ROWS }, () => new Vector3())
  private readonly velocity = this.now.map(() => new Vector3())
  /** 0 hanging, 1 held open like a wing. */
  open = 0
  private readonly previous = this.now.map(() => new Vector3())

  reset(chest: Vector3, up: Vector3, right: Vector3, forward: Vector3): void {
    this.now.forEach((p, i) => {
      const row = Math.floor(i / COLUMNS), column = (i % COLUMNS) - (COLUMNS - 1) / 2
      p.copy(chest).addScaledVector(up, 0.17 - row * DROP).addScaledVector(right, column * spacing(row)).addScaledVector(forward, -0.17)
      this.velocity[i].set(0, 0, 0)
    })
  }

  step(dt: number, f: CapeFrame): void {
    const d = new Vector3()
    const spine = new Vector3().subVectors(f.pelvis, f.chest)
    const spineLength2 = spine.lengthSq() || 1
    this.open += (f.spread - this.open) * (1 - Math.exp(-8 * dt))
    const wide = (row: number): number => spacing(row) * (1 + 1.5 * this.open)
    const wing = new Vector3()
    this.now.forEach((p, i) => {
      this.previous[i].copy(p)
      const v = this.velocity[i]
      v.y -= 9.8 * dt
      v.addScaledVector(d.subVectors(f.wind, v), 1 - Math.exp(-2.6 * dt))
      p.addScaledVector(v, dt)
      if (this.open < 0.02) return
      const row = Math.floor(i / COLUMNS), across = (i % COLUMNS) - (COLUMNS - 1) / 2
      wing.copy(f.chest).addScaledVector(f.up, 0.42 - 0.035 * across * across)
        .addScaledVector(f.right, across * wide(row)).addScaledVector(f.back, 0.1 + row * DROP)
      p.lerp(wing, 0.35 * this.open)
    })
    for (let pass = 0; pass < 6; pass++) {
      for (let c = 0; c < COLUMNS; c++) {
        const across = (c - (COLUMNS - 1) / 2) * wide(0)
        this.now[c].copy(f.chest).addScaledVector(f.up, 0.17 - Math.abs(across) * 0.2).addScaledVector(f.right, across).addScaledVector(f.back, 0.12)
      }
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLUMNS; c++) {
        const i = r * COLUMNS + c
        if (c + 1 < COLUMNS) this.hold(i, i + 1, wide(r))
        if (r + 1 < ROWS) this.hold(i, i + COLUMNS, DROP)
        if (r + 2 < ROWS) this.hold(i, i + COLUMNS * 2, DROP * 2, 0.15)
      }
      for (let i = COLUMNS; i < this.now.length; i++) {
        const p = this.now[i]
        const behind = d.subVectors(p, f.chest).dot(f.back)
        if (behind < 0.16) p.addScaledVector(f.back, 0.16 - behind)
        // keep the cloth outside the torso, even when the hips swing out
        const t = Math.min(1.6, Math.max(0, d.subVectors(p, f.chest).dot(spine) / spineLength2))
        d.copy(f.chest).addScaledVector(spine, t).sub(p).negate()
        const gap = d.length()
        if (gap < BODY) p.addScaledVector(gap > 1e-4 ? d.divideScalar(gap) : f.back, BODY - gap)
        const above = d.subVectors(p, f.floor.point).dot(f.floor.normal)
        if (above < 0.05) p.addScaledVector(f.floor.normal, 0.05 - above)
      }
    }
    this.now.forEach((p, i) => {
      this.velocity[i].subVectors(p, this.previous[i]).divideScalar(dt).clampLength(0, 60)
    })
  }

  private hold(a: number, b: number, rest: number, stiffness = 1): void {
    const pa = this.now[a], pb = this.now[b]
    const dx = pb.x - pa.x, dy = pb.y - pa.y, dz = pb.z - pa.z
    const length = Math.hypot(dx, dy, dz) || 1e-6
    const wa = a < COLUMNS ? 0 : 1, wb = b < COLUMNS ? 0 : 1
    if (wa + wb === 0) return
    const s = ((length - rest) / length / (wa + wb)) * stiffness
    pa.x += dx * s * wa
    pa.y += dy * s * wa
    pa.z += dz * s * wa
    pb.x -= dx * s * wb
    pb.y -= dy * s * wb
    pb.z -= dz * s * wb
  }
}
