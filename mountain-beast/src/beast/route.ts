/**
 * The way up, carved into the beast: ledges and ramps ("trails") joined by short
 * climbs or by riding a wind cave's updraft. All in bind-pose reference metres.
 */
type P3 = [number, number, number]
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
}

export const exitOf = (t: Trail): P3 => (t.pad ? t.points[0] : t.points.at(-1)!)


interface Spec {
  name: string
  link: Link
  axis: 'leg' | 'body'
  /** Degrees around the axis (0 = forward, 90 = the beast's left) and height. */
  from: [number, number]
  to: [number, number]
  width: number
  cave?: boolean
  pad?: boolean
}

/** A climb must never end on the underside of the next shelf, so each one starts clear to the side. */
const SPECS: Spec[] = [
  { name: '腳踝', link: 'climb', axis: 'leg', from: [-6, 10], to: [38, 12], width: 3.4 },
  { name: '前腿', link: 'climb', axis: 'leg', from: [76, 17.5], to: [96, 18.5], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [42, 24], to: [20, 25], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [77, 30.5], to: [97, 31.5], width: 3.4, pad: true },
  { name: '前腿', link: 'climb', axis: 'leg', from: [42, 36.5], to: [20, 37.5], width: 3.4, pad: true },
  { name: '肩部岩棚', link: 'climb', axis: 'leg', from: [78, 43], to: [106, 45], width: 5, cave: true },
  { name: '側腹森林', link: 'wind', axis: 'body', from: [48, 69], to: [90, 77.5], width: 4 },
  { name: '側腹森林', link: 'climb', axis: 'body', from: [101, 82], to: [130, 89.5], width: 3.6 },
  { name: '側腹風穴', link: 'climb', axis: 'body', from: [137.5, 93.5], to: [154, 98], width: 4.4, cave: true },
  { name: '背脊森林', link: 'wind', axis: 'body', from: [140, 124], to: [174, 130], width: 4.5 },
  { name: '背脊森林', link: 'climb', axis: 'body', from: [179.5, 136], to: [225, 145], width: 4.5 },
  { name: '背脊風穴', link: 'climb', axis: 'body', from: [244, 150], to: [262, 151], width: 4.4, cave: true },
  { name: '山峰裸岩', link: 'wind', axis: 'body', from: [262, 175], to: [292, 176], width: 3.6 },
  { name: '山峰裸岩', link: 'climb', axis: 'body', from: [322, 182], to: [345, 184.5], width: 3.4 },
  { name: '山峰裸岩', link: 'climb', axis: 'body', from: [383, 190.5], to: [400, 193], width: 3.2 },
]

export const SUMMIT: P3 = [0, 200, -8]
/** Where the walk across the plains should end: the toes of the front left foot. */
export const FIRST_HOLD: P3 = [38, 3, 90]

/** Shelf undersides taper back into the body this much per metre down. */
const TAPER = 0.22
const HEADROOM = 5.2
const CLIMB_CORRIDOR = 5.5
/** Boxes around the shelves reach this far, which is the largest fade `near` can be asked for. */
const MARGIN = 16

interface Segment { a: P3; b: P3; width: number }
interface Bounded { lo: P3; hi: P3; segments: Segment[] }

export class Route {
  readonly trails: Trail[]
  private readonly shelves: Bounded[]
  private readonly climbs: Segment[]

  constructor(base: Field, legAxis: (y: number) => [number, number]) {
    this.trails = SPECS.map((spec) => ({
      name: spec.name, link: spec.link, width: spec.width, cave: !!spec.cave, pad: !!spec.pad, points: trace(spec, base, legAxis),
    }))
    this.shelves = this.trails.map((t) => {
      const segments = t.points.slice(1).map((b, i) => ({ a: t.points[i], b, width: t.width }))
      const lo: P3 = [Infinity, Infinity, Infinity], hi: P3 = [-Infinity, -Infinity, -Infinity]
      for (const p of t.points) for (let i = 0; i < 3; i++) {
        lo[i] = Math.min(lo[i], p[i] - (i === 1 ? t.width / TAPER : t.width) - MARGIN)
        hi[i] = Math.max(hi[i], p[i] + t.width + MARGIN)
      }
      return { lo, hi, segments }
    })
    this.climbs = []
    let from = FIRST_HOLD
    for (const t of this.trails) {
      if (t.link === 'climb') this.climbs.push({ a: from, b: t.points[0], width: CLIMB_CORRIDOR })
      from = exitOf(t)
    }
    this.climbs.push({ a: from, b: SUMMIT, width: CLIMB_CORRIDOR })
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
        shelf = Math.min(shelf, Math.max((away - s.width + Math.max(0, -over) * TAPER) * 0.93, over))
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
const trace = (spec: Spec, base: Field, legAxis: (y: number) => [number, number]): P3[] => {
  const at = (u: number): P3 => {
    const angle = ((spec.from[0] + (spec.to[0] - spec.from[0]) * u) * Math.PI) / 180
    const y = spec.from[1] + (spec.to[1] - spec.from[1]) * u
    const [cx, cz] = spec.axis === 'leg' ? legAxis(y) : [0, -8]
    const dx = Math.sin(angle), dz = Math.cos(angle)
    let r = spec.axis === 'leg' ? 30 : 150
    while (r > 0 && base(cx + dx * r, y, cz + dz * r) > 0) r -= 0.25
    return [cx + dx * (r - 0.4), y, cz + dz * (r - 0.4)]
  }
  const steps = spec.axis === 'leg' ? 4 : 12
  return Array.from({ length: steps + 1 }, (_, i) => at(i / steps))
}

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
