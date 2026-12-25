/** The traveller's body as a distance field, and its bake. Only tools/bake.mjs runs this. */
import { BufferAttribute, BufferGeometry } from 'three'
import { openness } from '../beast/bake'
import { meshOf } from '../beast/mesher'
import { capsule, ellipsoid, noise3, smin, smoothstep, type Vec3 } from '../beast/sdf'
import { ARM_DIR, FIGURE_BONES, LEG_DIR, REST, type FigureShape } from './body'

const smax = (a: number, b: number, k: number): number => -smin(-a, -b, k)
const mix = (a: number, b: number, t: number): number => a + (b - a) * t

/** Linear colours, and how much each glows. */
const CLOTH = [0.052, 0.070, 0.086, 0], TRIM = [0.36, 0.25, 0.10, 0], TROUSER = [0.060, 0.052, 0.044, 0]
const LEATHER = [0.115, 0.062, 0.034, 0], DARK = [0.040, 0.026, 0.019, 0], RED = [0.40, 0.045, 0.026, 0]
const SKIN = [0.42, 0.24, 0.155, 0], GOLD = [0.52, 0.31, 0.09, 1], BINDING = [0.085, 0.047, 0.025, 0.10], PALM = [0.26, 0.150, 0.060, 0.62], ROPE = [0.33, 0.25, 0.15, 0]
type Tint = readonly number[]

/** Half width, half depth and forward lean of the tunic at each height. */
const TUNIC: readonly (readonly [number, number, number, number])[] = [
  [0.52, 0.222, 0.182, 0.004], [0.66, 0.200, 0.156, 0.002], [0.84, 0.166, 0.124, 0], [0.96, 0.136, 0.100, 0], [1.10, 0.150, 0.108, 0],
  [1.25, 0.180, 0.118, 0.004], [1.35, 0.176, 0.104, 0.008], [1.43, 0.090, 0.080, 0.012], [1.50, 0.060, 0.060, 0.012],
]
const tunicAt = (y: number): [number, number, number] => {
  const i = Math.min(TUNIC.length - 2, Math.max(0, TUNIC.findIndex((r) => r[0] > y) - 1))
  const a = TUNIC[i], b = TUNIC[i + 1], u = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0]))), t = u * u * (3 - 2 * u)
  return [mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)]
}

/** Position within a limb: how far along it (metres), and how far from its axis. */
const onLimb = (x: number, y: number, z: number, from: Vec3, dir: Vec3): [number, number] => {
  const dx = x - from[0], dy = y - from[1], dz = z - from[2], t = dx * dir[0] + dy * dir[1] + dz * dir[2]
  return [t, Math.hypot(dx - dir[0] * t, dy - dir[1] * t, dz - dir[2] * t)]
}
/** A round limb whose radius follows the given [along, radius] list. */
const turned = (t: number, away: number, profile: readonly (readonly [number, number])[]): number => {
  const first = profile[0], last = profile.at(-1)!
  let r = last[1]
  for (let i = 1; i < profile.length; i++) if (t < profile[i][0]) {
    const a = profile[i - 1], b = profile[i], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])))
    r = mix(a[1], b[1], u)
    break
  }
  return Math.max(away - r, Math.max(first[0] - t, t - last[0])) * 0.85
}

type Part = [number, Tint]

const body = (sx: number, y: number, z: number): Part[] => {
  const x = Math.abs(sx), parts: Part[] = []
  const crease = noise3(sx * 9, y * 13, z * 9) * 0.008 + noise3(sx * 22 + 5, y * 9, z * 22) * 0.004

  if (y > 0.46 && y < 1.56) {
    const [a, b, lean] = tunicAt(y)
    const turn = Math.atan2(z, sx), skirt = smoothstep(0.90, 0.56, y)
    const pleat = Math.sin(turn * 13 + noise3(sx * 5, y * 3, z * 5) * 3) * 0.010 * skirt
    let d = (Math.hypot(sx / a, (z - lean) / b) - 1) * Math.min(a, b) - crease * (0.5 + skirt) - pleat
    // below the belt the cloth is a hanging shell, open in front
    d = smax(d, y - 1.49, 0.02)
    const hem = 0.545 + 0.012 * noise3(sx * 14, 2, z * 14)
    d = Math.max(d, hem - y)
    if (y < 0.80) d = Math.max(d, -Math.max(d + 0.030, y - 0.78))
    const slit = 0.018 + (0.80 - y) * 0.26
    if (z < 0) d = smax(d, -Math.max(x - slit, y - 0.79), 0.012)
    const edge = Math.min(y - hem, z < 0 && y < 0.79 ? x - slit : 1)
    parts.push([d, edge < 0.026 ? TRIM : CLOTH])

    const belt = Math.max((Math.hypot(sx / (a + 0.014), (z - lean) / (b + 0.014)) - 1) * b, Math.abs(y - 0.955) - 0.030)
    parts.push([belt, LEATHER])
    parts.push([ellipsoid(sx, y, z, 0, 0.955, -0.116, 0.030, 0.026, 0.014), TRIM])
    // a strap over the right shoulder, a pouch behind the hip, a coil of rope on the other
    const strap = Math.max((Math.hypot(sx / (a + 0.012), (z - lean) / (b + 0.012)) - 1) * b, Math.abs((y - 1.18) * 0.74 + sx * 0.66) - 0.018, 0.93 - y, y - 1.40)
    parts.push([strap, LEATHER])
    const px = Math.abs(sx - 0.158) - 0.028, py = Math.abs(y - 0.885) - 0.050, pz = Math.abs(z - 0.035) - 0.046
    parts.push([Math.hypot(Math.max(px, 0), Math.max(py, 0), Math.max(pz, 0)) + Math.min(Math.max(px, py, pz), 0) - 0.014, y > 0.895 ? DARK : LEATHER])
    const coil = Math.hypot(Math.hypot((y - 0.845) * 0.8, z - 0.01) - 0.070, (sx + 0.176 - (0.845 - y) * 0.10) * 0.72) - 0.021
    parts.push([coil + 0.004 * Math.sin(Math.atan2(y - 0.845, z) * 26 + sx * 160), ROPE])
  }

  if (y > 1.30) {
    // the red cowl, heaped round the neck, where the cape hangs from
    const ring = Math.hypot(sx * 0.94, (z - 0.008) * 1.10)
    const cowl = Math.hypot((ring - 0.112) * 0.86, y - 1.415 - 0.020 * (z > 0 ? 1 : 0.2) + 0.020 * noise3(sx * 11, y * 6, z * 11)) - 0.050 + crease * 1.4 + 0.006 * Math.sin((y + ring * 0.7) * 150 + noise3(sx * 8, 1, z * 8) * 5)
    parts.push([cowl, RED])

    let hood = smin(ellipsoid(sx, y, z, 0, 1.595, 0.012, 0.128, 0.158, 0.150), ellipsoid(sx, y, z, 0, 1.690, 0.105, 0.050, 0.055, 0.085), 0.05)
    hood = smin(hood, ellipsoid(sx, y, z, 0, 1.46, 0.02, 0.110, 0.08, 0.10), 0.05) - crease * 0.9
    const mouth = ellipsoid(sx, y, z, 0, 1.562, -0.155, 0.086, 0.118, 0.120)
    hood = Math.max(hood, -ellipsoid(sx, y, z, 0, 1.572, -0.030, 0.099, 0.126, 0.130), -mouth)
    parts.push([hood, mouth < 0.018 ? TRIM : CLOTH])

    let face = ellipsoid(sx, y, z, 0, 1.560, -0.042, 0.074, 0.100, 0.088)
    face = smin(face, ellipsoid(sx, y, z, 0, 1.552, -0.128, 0.011, 0.020, 0.018), 0.02)
    const eye = Math.hypot((x - 0.030) * 0.8, (y - 1.575) * 1.8, (z + 0.125) * 0.6) < 0.016
    const fringe = ellipsoid(sx, y, z, 0.02, 1.640, -0.055, 0.082, 0.040, 0.082)
    parts.push([face, eye ? DARK : y < 1.528 ? RED : SKIN], [fringe, DARK])
  }

  {
    const [t, away] = onLimb(x, y, z, REST.shoulder, ARM_DIR)
    if (t > -0.16 && t < 0.80 && away < 0.20) {
      const sleeve = turned(t, away, [[-0.08, 0.050], [0, 0.066], [0.14, 0.060], [0.24, 0.056], [0.33, 0.063], [0.345, 0.050]]) - crease * 0.9 - 0.003 * Math.sin(t * 95 + z * 30) * smoothstep(0.12, 0.30, t)
      parts.push([sleeve, t > 0.322 ? TRIM : CLOTH])
      // the glove runs up the forearm; its bright bands show how much strength is left
      const glove = turned(t, away, [[0.300, 0.044], [0.345, 0.058], [0.372, 0.055], [0.388, 0.047], [0.52, 0.034], [0.575, 0.032]])
      const band = Math.min(Math.abs(t - 0.366), Math.abs(t - 0.470))
      parts.push([glove - (band < 0.008 ? 0.003 : 0), band < 0.0085 ? GOLD : t > 0.545 ? PALM : BINDING])
      // palm down toward the body: `across` runs from the little finger to the thumb, `out` away from the palm
      const across = -z, out = (x - REST.wrist[0]) * 0.60 + (y - REST.wrist[1]) * 0.80, f = t - 0.57
      const palm = ellipsoid(f, across, out, 0.045, 0, 0, 0.058, 0.043, 0.021)
      let hand = palm
      for (let i = 0; i < 4; i++) {
        const w = 0.0315 - i * 0.021, l = [0.066, 0.078, 0.074, 0.058][i]
        hand = smin(hand, capsule(f, across, out, [0.078, w, 0], [0.078 + l * 0.62, w * 1.10, -0.010], 0.0118, 0.0112), 0.006)
        hand = smin(hand, capsule(f, across, out, [0.078 + l * 0.62, w * 1.10, -0.010], [0.078 + l, w * 1.12, -0.030], 0.0112, 0.0098), 0.004)
      }
      hand = smin(hand, capsule(f, across, out, [0.022, 0.034, -0.006], [0.068, 0.066, -0.020], 0.0145, 0.0112), 0.010)
      parts.push([hand, PALM])
    }
  }

  if (y < 0.92) {
    const [t, away] = onLimb(x, y, z, REST.hip, LEG_DIR)
    const trouser = turned(t, away, [[-0.06, 0.080], [0.04, 0.088], [0.22, 0.078], [0.40, 0.064], [0.47, 0.066], [0.56, 0.060]]) - crease
    parts.push([trouser, TROUSER])
    const boot = turned(t, away - 0.006 * (z > 0 ? 1 : 0), [[0.500, 0.066], [0.515, 0.079], [0.560, 0.077], [0.572, 0.066], [0.66, 0.062], [0.78, 0.048], [0.87, 0.046]])
    const strapped = Math.min(Math.abs(t - 0.645), Math.abs(t - 0.735)) < 0.011
    let foot = capsule(x, y, z, [REST.ankle[0], REST.ankle[1] - 0.012, 0.036], [REST.ankle[0] + 0.012, REST.ankle[1] - 0.020, -0.120], 0.047, 0.039)
    foot = smax(foot, REST.ankle[1] - 0.060 - y, 0.012)
    const sole = y < REST.ankle[1] - 0.040
    parts.push([smin(boot - (strapped ? 0.005 : 0) + crease * 0.4, foot, 0.022), sole || strapped ? DARK : LEATHER])
  }
  return parts
}

const figure = (x: number, y: number, z: number): number => {
  let d = 0.2
  for (const [e] of body(x, y, z)) d = Math.min(d, e)
  return d
}

/** Segments of the skeleton and how thick the flesh around each is, for the right side. */
const FLESH: readonly (readonly [number, Vec3, Vec3, number])[] = [
  [0, [0, 0.82, 0], [0, 0.99, 0], 0.13], [1, [0, 1.12, 0], [0, 1.40, 0], 0.15], [2, [0, 1.52, 0], [0, 1.68, 0.02], 0.13],
  [3, REST.shoulder, REST.elbow, 0.05], [4, REST.elbow, REST.wrist, 0.045], [5, [REST.wrist[0] + 0.02, REST.wrist[1] - 0.015, 0], [REST.wrist[0] + 0.12, REST.wrist[1] - 0.09, 0], 0.03],
  [9, REST.hip, REST.knee, 0.075], [10, REST.knee, REST.ankle, 0.055], [11, [REST.ankle[0], REST.ankle[1] - 0.03, 0.03], [REST.ankle[0], REST.ankle[1] - 0.03, -0.12], 0.03],
]

const carry = (x: number, y: number, z: number): number[] => {
  const w = new Array<number>(FIGURE_BONES).fill(0)
  for (const [bone, a, b, r] of FLESH) for (const side of bone < 3 ? [1] : [1, -1]) {
    const d = Math.max(0, capsule(x * side, y, z, a, b, r, r)) / 0.040
    w[bone + (side < 0 ? 3 : 0)] = Math.exp(-d * d) + 1e-7 / (1 + d)
  }
  // sleeves and hood must not pull at each other
  if (Math.abs(x) > 0.24) w[2] = 0
  if (y > 1.52) for (let i = 3; i < 9; i++) w[i] = 0
  return w
}

export const bakeFigure = (log: (line: string) => void = () => {}): FigureShape => {
  const raw = meshOf({ field: figure, min: [-0.84, -0.125, -0.24], max: [0.84, 1.80, 0.26], cell: 0.0115 })
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(raw.positions, 3))
  g.setIndex(new BufferAttribute(raw.index.slice(), 1))
  g.computeVertexNormals()
  const count = raw.positions.length / 3
  log(`traveller: ${raw.index.length / 3} triangles, ${count} vertices`)
  const shape: FigureShape = {
    position: raw.positions, index: raw.index, skinIndex: new Uint8Array(count * 4), skinWeight: new Uint8Array(count * 4),
    tint: new Uint8Array(count * 4), open: Uint8Array.from(openness(g, 48, 0.55, 0), (v) => Math.round(v * 255)),
  }
  for (let i = 0; i < count; i++) {
    const [x, y, z] = raw.positions.subarray(i * 3, i * 3 + 3)
    const weights = carry(x, y, z), order = weights.map((_, b) => b).sort((a, b) => weights[b] - weights[a]).slice(0, 4)
    const total = order.reduce((sum, b) => sum + weights[b], 0)
    let left = 255
    order.forEach((b, k) => {
      const w = k === 3 ? left : Math.min(left, Math.round((weights[b] / total) * 255))
      shape.skinIndex[i * 4 + k] = b
      shape.skinWeight[i * 4 + k] = w
      left -= w
    })
    if (left > 0) shape.skinWeight[i * 4] += left
    const parts = body(x, y, z), nearest = Math.min(...parts.map((p) => p[0]))
    const tint = [0, 0, 0, 0]
    let share = 0
    for (const [d, c] of parts) {
      const w = Math.exp(-(((d - nearest) / 0.0035) ** 2))
      share += w
      c.forEach((v, k) => (tint[k] += w * v))
    }
    // stored as square roots, so that dark cloth keeps its shades
    tint.forEach((v, k) => (shape.tint[i * 4 + k] = Math.round(255 * Math.sqrt(v / share))))
  }
  return shape
}
