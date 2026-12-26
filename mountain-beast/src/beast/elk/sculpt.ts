/**
 * The elk: everything about the beast's shape that the route does not depend on.
 * Bind pose, reference metres, mirrored in x unless noted. Only the bake runs this.
 */
import { capsule, ellipsoid, hash, noise3, smin, smoothstep, type Vec3 } from '../sdf'

type Limb = readonly [Vec3, Vec3, number, number]

const chain = (x: number, y: number, z: number, limbs: readonly Limb[], k: number): number => {
  let d = Infinity
  for (const [a, b, ra, rb] of limbs) d = smin(d, capsule(x, y, z, a, b, ra, rb), k)
  return d
}

const smax = (a: number, b: number, k: number): number => -smin(-a, -b, k)

/** Where the skull hangs, and its own axes: `a` runs down the nose, `b` out of the brow. */
export const SKULL: Vec3 = [0, 94, 122]
const PITCH = 0.70
const DOWN: Vec3 = [0, -Math.sin(PITCH), Math.cos(PITCH)]
const OUT: Vec3 = [0, Math.cos(PITCH), Math.sin(PITCH)]
export const SKULL_DOWN = DOWN, SKULL_OUT = OUT
const onSkull = (c: number, a: number, b: number): Vec3 => [c, SKULL[1] + DOWN[1] * a + OUT[1] * b, SKULL[2] + DOWN[2] * a + OUT[2] * b]

/** Centre of the left eyeball. */
export const EYE = onSkull(10.6, 14, 11.2)
export const EYE_RADIUS = 3.5
/** Which way the left eye faces when it looks straight ahead. */
export const EYE_FACING: Vec3 = [0.90, OUT[1] * 0.12 + DOWN[1] * 0.40, OUT[2] * 0.12 + DOWN[2] * 0.40]

/** Metres in from the edge of the dressed stone over brow and nose, and of the band along the cheek. */
const browPlate = (c: number, a: number, b: number): number => {
  const half = 4.2 + 4.6 * smoothstep(10, -4, a) + 2.4 * smoothstep(24, 38, a) - 1.6 * smoothstep(38, 46, a)
  return Math.min(half - c, a + 8, 45.5 - a, b - 5.5)
}
const cheekPlate = (c: number, a: number, b: number): number => Math.min(2.6 - Math.abs(b - 4 - (a - 26) * 0.10), a - 19, 41 - a, c - 3)

/** How far inside carved stone a point lies. Nothing takes root there. */
export const carvedAt = (x: number, y: number, z: number): number => {
  if (z < 104 || y > 128) return -9
  const dy = y - SKULL[1], dz = z - SKULL[2], a = dy * DOWN[1] + dz * DOWN[2], b = dy * OUT[1] + dz * OUT[2]
  return Math.max(browPlate(Math.abs(x), a, b), cheekPlate(Math.abs(x), a, b))
}

/** A long box with rounded edges whose cross-section changes from one end to the other. */
const beam = (c: number, a: number, b: number, from: readonly number[], to: readonly number[], round: number): number => {
  const t = Math.min(1, Math.max(0, (a - from[0]) / (to[0] - from[0])))
  const mix = (i: number) => from[i] + (to[i] - from[i]) * t
  const x = Math.abs(c) - mix(2) + round, y = Math.abs(b - mix(1)) - mix(3) + round
  const z = Math.max(from[0] - a, a - to[0]) + round
  return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - round
}

export const elkHead = (x: number, y: number, z: number): number => {
  const dy = y - SKULL[1], dz = z - SKULL[2]
  const c = Math.abs(x), a = dy * DOWN[1] + dz * DOWN[2], b = dy * OUT[1] + dz * OUT[2]
  if (Math.hypot(c, a - 22, b - 6) > 62) return Math.hypot(c, a - 22, b - 6) - 48

  let d = ellipsoid(c, a, b, 0, 0, 8, 14.5, 19, 14)
  d = smin(d, beam(c, a, b, [8, 8.5, 10.5, 9.5], [47, 5.2, 6.4, 5.8], 3.2), 5)
  d = smin(d, ellipsoid(c, a, b, 0, 48, 5.6, 7.6, 6.2, 6.8), 3)
  // cheek and jaw, parted from the muzzle by the line of the mouth
  d = smin(d, ellipsoid(c, a, b, 8.2, 5, -0.5, 5.6, 12, 9.5), 3)
  d = smin(d, capsule(c, a, b, [0, 6, -6], [0, 42, -3.8], 7, 4.2), 2.5)
  const mouth = Math.max(Math.abs(b + 0.7 + (a - 30) * 0.03) - 0.75, 22 - a, a - 60)
  d = smax(d, -mouth, 0.6)
  // the brow juts over a deep socket
  d = smin(d, capsule(c, a, b, [6.5, 1, 20], [13.4, 17, 15.6], 4.0, 2.2), 1.6)
  d = smax(d, -ellipsoid(c, a, b, 14.2, 14.5, 11, 4.6, 6.4, 4.6), 0.8)
  d = smax(d, -ellipsoid(c, a, b, 5.6, 51, 8.2, 2.0, 3.4, 2.1), 0.7)

  // a plate of carved stone laid over the brow and nose, with a clean step all round
  d = Math.min(d, Math.max(d - 1.5, -browPlate(c, a, b)), Math.max(d - 1.1, -cheekPlate(c, a, b)))

  // ears like broad leaves
  const ex = c - 13, ey = b - 13, ez = a + 9
  const along = ex * 0.90 + ey * 0.30 - ez * 0.31, up = -ex * 0.29 + ey * 0.95 + ez * 0.10, thick = ex * 0.32 + ey * 0.0 + ez * 0.95
  const leaf = ellipsoid(along, up, thick, 14, 0, 0, 15.5, 5.6, 2.7)
  return smin(d, Math.max(leaf, -ellipsoid(along, up, thick, 16, 1, 3.6, 12, 3.6, 2.4)), 2.2)
}

const NECK: Limb = [[0, 100, 70], [0, 103, 114], 35, 18]
/** Moss hanging from the throat, kept clear of the front legs so it swings with the neck alone. */
const MANE: Limb[] = [
  [[0, 78, 94], [0, 30, 104], 15, 2.0],
  [[8, 82, 102], [10, 40, 111], 10, 1.6],
  [[0, 84, 112], [0, 44, 122], 9, 1.6],
  [[5, 88, 118], [6.5, 57, 129], 6.5, 1.4],
  [[13, 84, 94], [16, 52, 101], 7, 1.6],
]

/** 1 in the hanging mane, which is moss through and through. */
export const maneAt = (x: number, y: number, z: number): number =>
  z < 84 || z > 134 || y > 92 || y < 24 ? 0 : (1 - smoothstep(1, 4, chain(Math.abs(x), y, z, MANE, 3.5))) * (1 - smoothstep(78, 90, y))

export const elkNeck = (x: number, y: number, z: number): number =>
  smin(capsule(x, y, z, ...NECK), chain(Math.abs(x), y, z, MANE, 3.5), 6)

/**
 * Splinters of mountain driven up through the back, standing in clumps. Not mirrored.
 * x, z of the foot, height of foot and top, radius, how far the top leans.
 */
const SHARDS: readonly (readonly [number, number, number, number, number, number, number])[] = [
  [31, 42, 96, 176, 13.5, 8, -10], [43, 30, 92, 156, 10.5, 9, -6], [22, 58, 100, 152, 9.5, 4, 2], [44, 48, 88, 138, 8, 7, 3],
  [-32, 36, 96, 169, 14, -9, -9], [-45, 22, 90, 150, 10.5, -9, -4], [-19, 62, 100, 148, 9, -3, 4], [-47, 44, 88, 134, 8.5, -7, 3],
  [15, -34, 128, 185, 10, 3, -5], [27, -27, 122, 171, 10.5, 6, -3], [5, -48, 128, 173, 9.5, 1, -6], [20, -49, 120, 158, 8.5, 5, -7], [-6, -61, 126, 157, 8, -2, -6],
  [-7, -119, 100, 162, 12, -2, -12], [9, -131, 92, 147, 10, 4, -10], [-25, -114, 92, 146, 11, -8, -8], [23, -118, 90, 134, 8.5, 7, -6], [-14, -143, 84, 131, 8.5, -3, -9], [-36, -100, 88, 128, 8, -8, -3],
  [-50, -28, 74, 116, 9.5, -8, -2], [-54, -60, 70, 106, 8.5, -7, -3],
]

const shard = (x: number, y: number, z: number, s: (typeof SHARDS)[number], seed: number): number => {
  const [cx, cz, foot, top, radius, leanX, leanZ] = s
  const t = Math.min(1.1, Math.max(0, (y - foot) / (top - foot)))
  const ux = x - cx - leanX * t, uz = z - cz - leanZ * t
  let d = -Infinity
  for (let i = 0; i < 7; i++) {
    const r = hash(seed, i, 3), turn = (i + 0.75 * hash(seed, i, 1)) * ((2 * Math.PI) / 7)
    // each side is its own flat face, some nearly upright and some falling away
    d = Math.max(d, ux * Math.cos(turn) + uz * Math.sin(turn) - radius * (0.82 + 0.36 * r) * (1 - t * (0.30 + 0.55 * hash(seed, i, 2))))
  }
  // broken off at a slant
  const tx = (hash(seed, 1, 9) - 0.5) * 1.5, tz = (hash(seed, 2, 9) - 0.5) * 1.5
  return Math.max(d * 0.94, (y - top + tx * ux + tz * uz) / Math.hypot(1, tx, tz))
}

export const crags = (torso: number, x: number, y: number, z: number): number => {
  let d = torso
  for (let i = 0; i < SHARDS.length; i++) {
    const s = SHARDS[i]
    if (y < s[2] - 14 || y > s[3] + 14 || Math.hypot(x - s[0], z - s[1]) > s[4] * 1.3 + 30) continue
    d = smin(d, shard(x, y, z, s, i + 1), 3.2)
  }
  return d
}

const TOES: Limb[] = [[[-10, 5.5, 12], [-12, 3.2, 25], 8, 5], [[10, 5.5, 12], [12, 3.2, 25], 8, 5], [[0, 6, 13], [0, 4, 22], 7.5, 5]]
export const toes = (x: number, y: number, z: number, ankle: Vec3): number =>
  chain(x - ankle[0], y, z - ankle[2], TOES, 1.2)

/** Antler beams and tines as smooth curves: [points, root radius, tip radius]. */
const ANTLER: readonly [readonly Vec3[], number, number][] = [
  [[[8, 111, 118], [20, 123, 105], [38, 136, 94], [54, 153, 92], [63, 171, 100], [62, 189, 113]], 5.6, 1.0],
  [[[13, 116, 113], [21, 119, 131], [26, 128, 147], [24, 141, 157]], 3.4, 0.9],
  [[[30, 130, 98], [40, 133, 116], [48, 143, 130], [47, 157, 138]], 3.2, 0.9],
  [[[47, 145, 92], [62, 150, 97], [75, 160, 105], [80, 175, 108]], 3.0, 0.9],
  [[[54, 153, 92], [61, 165, 79], [62, 181, 71]], 2.7, 0.9],
  [[[62, 168, 99], [73, 178, 96], [80, 192, 91]], 2.5, 0.9],
  [[[57, 160, 94], [47, 172, 90], [42, 187, 85]], 2.5, 0.9],
  [[[36, 134, 95], [33, 146, 86], [27, 158, 83]], 2.3, 0.9],
  [[[70, 156, 102], [83, 158, 100], [91, 166, 96]], 1.9, 0.8],
]

const curve = (points: readonly Vec3[], u: number): Vec3 => {
  const at = u * (points.length - 1), i = Math.min(points.length - 2, Math.floor(at)), t = at - i
  const p = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]]
  return [0, 1, 2].map((a) =>
    0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * t + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * t * t + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * t ** 3),
  ) as unknown as Vec3
}

interface Tine { limbs: Limb[]; centre: Vec3; reach: number }

const TINES: Tine[] = ANTLER.map(([points, root, tip], n) => {
  const steps = (points.length - 1) * 3
  // old wood never grows quite straight
  const at = (u: number): Vec3 => {
    const p = curve(points, u), k = 1.5 * Math.sin(Math.PI * Math.min(1, u * 1.4))
    return [p[0] + k * noise3(u * 7, n, 1), p[1] + k * noise3(u * 7, n, 2), p[2] + k * noise3(u * 7, n, 3)]
  }
  const limbs = Array.from({ length: steps }, (_, i): Limb => {
    const a = i / steps, b = (i + 1) / steps
    return [at(a), at(b), root + (tip - root) * a, root + (tip - root) * b]
  })
  const ends = limbs.flatMap((l) => [l[0], l[1]])
  const centre = [0, 1, 2].map((a) => (Math.min(...ends.map((e) => e[a])) + Math.max(...ends.map((e) => e[a]))) / 2) as unknown as Vec3
  return { limbs, centre, reach: Math.max(...ends.map((e) => Math.hypot(e[0] - centre[0], e[1] - centre[1], e[2] - centre[2]))) + root }
})

/** Tips of the antlers on the left side, where the twigs and blossom grow. */
export const ANTLER_TIPS: { at: Vec3; along: Vec3 }[] = TINES.flatMap(({ limbs }) => limbs.slice(-4).map(([a, b]) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  return { at: b, along: [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l] as Vec3 }
}))

export const antlers = (x: number, y: number, z: number): number => {
  const ax = Math.abs(x)
  let d = Infinity
  for (const { limbs, centre, reach } of TINES) {
    const far = Math.hypot(ax - centre[0], y - centre[1], z - centre[2]) - reach
    d = far > 8 ? Math.min(d, far) : smin(d, chain(ax, y, z, limbs, 0.8), 2.2)
  }
  return d
}

/**
 * Broken stone: how far each block stands out from the seams between them, 0..1.
 * `tall` stretches the blocks upward, as in a cliff of columns.
 */
export const blocks = (x: number, y: number, z: number, size: number, tall: number, seed: number): number => {
  const u = x / size, v = y / (size * tall), w = z / size
  const iu = Math.floor(u), iv = Math.floor(v), iw = Math.floor(w)
  let first = 9, second = 9, out = 0
  for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cu = iu + i, cv = iv + j, cw = iw + k
    const dx = cu + hash(cu, cv, cw + seed) - u, dy = cv + hash(cw, cu + seed, cv) - v, dz = cw + hash(cv + seed, cw, cu) - w
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
    if (d < first) {
      second = first
      first = d
      const tilt = hash(cu + 7, cv + seed, cw) - 0.5
      out = 0.45 + 0.55 * hash(cu, cv + 5, cw + seed) + tilt * (dx + dy) * 0.9
    } else if (d < second) second = d
  }
  return Math.max(0, out) * smoothstep(0, 0.20, second - first)
}
