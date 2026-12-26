/**
 * The way up, carved into the beast: ledges and ramps ("trails") joined by short
 * climbs or by riding a wind cave's updraft. All in bind-pose reference metres.
 */
export type P3 = [number, number, number]
type Field = (x: number, y: number, z: number) => number

export type Link = 'climb' | 'wind'

export interface Trail {
  name: string
  /** How the player gets here from the end of the previous trail. */
  link: Link
  /** Half the width of the path. */
  width: number
  points: P3[]
  /** A wind cave opens at the last point. */
  cave: boolean
  /** Just a place to rest: the way on leaves from the same end it arrives at. */
  pad: boolean
  taper: number
  /** The middle of the slender thing it winds around, if any, at the height of its last point. */
  hub: [number, number] | null
  arch: number
}

export const exitOf = (t: Trail): P3 => (t.pad ? t.points[0] : t.points.at(-1)!)

/** What a trail winds around: its middle at each height, how far out to look for the skin, and into how many pieces a trail is cut. */
export interface Axis {
  at: (y: number) => [number, number]
  from: number
  steps: number
  /** Slender enough for the wind to blow around it instead of around the whole body. */
  hub?: boolean
}

export interface Spec {
  name: string
  link: Link
  width: number
  /** Around an axis: degrees (0 = forward, 90 = the beast's left) and height, from one end to the other. */
  axis?: string
  from?: [number, number]
  to?: [number, number]
  /** Or over the back: x and z of every point. */
  over?: [number, number][]
  cave?: boolean
  pad?: boolean
  /** How quickly the underside runs back into the body; the usual is TAPER. */
  taper?: number
  /** How far its middle stands out from the skin; the usual ledge is cut in a little. */
  out?: number
  /** How far out the wind from its cave swings on the way up. */
  arch?: number
}

/** A climb must never end on the underside of the next shelf, so each one has to start clear to the side. */
export interface Way { specs: readonly Spec[]; axes: Record<string, Axis>; summit: P3; firstHold: P3 }

/** Shelf undersides taper back into the body this much per metre down. */
const TAPER = 0.22
const HEADROOM = 5.2
const CLIMB_CORRIDOR = 5.5
/** Boxes around the shelves reach this far, which is the largest fade `near` can be asked for. */
const MARGIN = 16

interface Segment { a: P3; b: P3; width: number; taper: number }
interface Bounded { lo: P3; hi: P3; segments: Segment[] }

export class Route {
  readonly trails: Trail[]
  readonly summit: P3
  readonly firstHold: P3
  private readonly shelves: Bounded[]
  private readonly climbs: Segment[]

  constructor(base: Field, { specs, axes, summit, firstHold }: Way) {
    this.summit = summit
    this.firstHold = firstHold
    this.trails = specs.map((spec) => ({
      name: spec.name, link: spec.link, width: spec.width, cave: !!spec.cave, pad: !!spec.pad, taper: spec.taper ?? TAPER,
      points: spec.over ? drape(spec.over, base) : trace(spec, base, axes[spec.axis!]),
      arch: spec.arch ?? 15,
      hub: spec.axis && axes[spec.axis].hub ? axes[spec.axis].at(spec.to![1]) : null,
    }))
    this.shelves = this.trails.map((t) => {
      const segments = t.points.slice(1).map((b, i) => ({ a: t.points[i], b, width: t.width, taper: t.taper }))
      const lo: P3 = [Infinity, Infinity, Infinity], hi: P3 = [-Infinity, -Infinity, -Infinity]
      for (const p of t.points) for (let i = 0; i < 3; i++) {
        lo[i] = Math.min(lo[i], p[i] - (i === 1 ? t.width / t.taper : t.width) - MARGIN)
        hi[i] = Math.max(hi[i], p[i] + t.width + MARGIN)
      }
      return { lo, hi, segments }
    })
    this.climbs = []
    let from = firstHold
    for (const t of this.trails) {
      if (t.link === 'climb') this.climbs.push({ a: from, b: t.points[0], width: CLIMB_CORRIDOR, taper: TAPER })
      from = exitOf(t)
    }
    this.climbs.push({ a: from, b: summit, width: CLIMB_CORRIDOR, taper: TAPER })
  }

  /** Adds the shelves to a rough body distance, then clears headroom above every one of them. */
  carve(d: number, x: number, y: number, z: number): number {
    let solid = d, clear = Infinity
    for (const { lo, hi, segments } of this.shelves) {
      if (x < lo[0] || x > hi[0] || y < lo[1] || y > hi[1] || z < lo[2] || z > hi[2]) continue
      let shelf = Infinity
      for (const s of segments) {
        const { away, top } = across(s, x, z)
        const over = y - top
        shelf = Math.min(shelf, Math.max((away - s.width + Math.max(0, -over) * s.taper) * 0.93, over))
        clear = Math.min(clear, Math.max(away - s.width, -over, over - HEADROOM))
      }
      solid = smin(solid, shelf, 1.2)
    }
    return Math.max(solid, -clear)
  }

  /** 1 on the route, fading to 0 a few metres off it. */
  near(x: number, y: number, z: number, fade: number): number {
    let gap = Infinity
    for (const { lo, hi, segments } of this.shelves) {
      if (x < lo[0] || x > hi[0] || y < lo[1] || y > hi[1] || z < lo[2] || z > hi[2]) continue
      for (const s of segments) {
        const { away, top } = across(s, x, z)
        gap = Math.min(gap, Math.max(away - s.width, y - top - 3, top - 4 - y))
      }
    }
    for (const s of this.climbs) gap = Math.min(gap, distance(s, x, y, z) - s.width)
    return 1 - Math.min(1, Math.max(0, gap / fade))
  }

  /** Metres outside the walkable width of the closest trail at this height. */
  offTrail(x: number, y: number, z: number): number {
    let gap = Infinity
    for (const { segments } of this.shelves) for (const s of segments) {
      const { away, top } = across(s, x, z)
      if (Math.abs(y - top) < 6) gap = Math.min(gap, away - s.width)
    }
    return gap
  }
}

/** Walks the arc from → to, finding the body surface in each direction. */
const trace = (spec: Spec, base: Field, axis: Axis): P3[] => {
  const from = spec.from!, to = spec.to!
  const out = spec.out ?? -0.4
  const at = (u: number): P3 => {
    const angle = ((from[0] + (to[0] - from[0]) * u) * Math.PI) / 180
    const y = from[1] + (to[1] - from[1]) * u
    const [cx, cz] = axis.at(y)
    const dx = Math.sin(angle), dz = Math.cos(angle)
    let r = axis.from
    while (r > 0 && base(cx + dx * r, y, cz + dz * r) > 0) r -= 0.25
    return [cx + dx * (r + out), y, cz + dz * (r + out)]
  }
  return Array.from({ length: axis.steps + 1 }, (_, i) => at(i / axis.steps))
}

/** Lays a path over the body from above. */
export const drape = (over: readonly [number, number][], base: Field): P3[] => over.map(([x, z]) => {
  let y = 210
  while (y > 0 && base(x, y, z) > 0) y -= 0.25
  return [x, y, z]
})

const across = (s: Segment, x: number, z: number): { away: number; top: number } => {
  const bx = s.b[0] - s.a[0], bz = s.b[2] - s.a[2]
  const t = Math.min(1, Math.max(0, ((x - s.a[0]) * bx + (z - s.a[2]) * bz) / (bx * bx + bz * bz || 1)))
  return { away: Math.hypot(x - s.a[0] - bx * t, z - s.a[2] - bz * t), top: s.a[1] + (s.b[1] - s.a[1]) * t }
}

const distance = (s: Segment, x: number, y: number, z: number): number => {
  const bx = s.b[0] - s.a[0], by = s.b[1] - s.a[1], bz = s.b[2] - s.a[2]
  const px = x - s.a[0], py = y - s.a[1], pz = z - s.a[2]
  const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1)))
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t)
}

const smin = (a: number, b: number, k: number): number => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}
