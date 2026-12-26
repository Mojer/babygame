/**
 * The horned beast's body: pillar legs, a back that rises toward the rump, a low heavy head,
 * one enormous horn, ears like sails and a tail that curls higher than the back.
 * Bind pose, reference metres, mirrored in x unless noted. Only the bake runs this.
 */
import { capsule, ellipsoid, smin, type Vec3 } from '../sdf'

type Limb = readonly [Vec3, Vec3, number, number]
const smax = (a: number, b: number, k: number): number => -smin(-a, -b, k)

const chain = (x: number, y: number, z: number, limbs: readonly Limb[], k: number): number => {
  let d = Infinity
  for (const [a, b, ra, rb] of limbs) d = smin(d, capsule(x, y, z, a, b, ra, rb), k)
  return d
}

/** x, y, z, radius along a curve, joined into limbs. */
type Knot = readonly [number, number, number, number]
const limbs = (knots: readonly Knot[]): Limb[] =>
  knots.slice(1).map((b, i): Limb => [[knots[i][0], knots[i][1], knots[i][2]], [b[0], b[1], b[2]], knots[i][3], b[3]])

export const torso = (x: number, y: number, z: number): number => {
  let d = ellipsoid(x, y, z, 0, 97, -36, 35, 37, 35)
  d = smin(d, ellipsoid(x, y, z, 0, 92, -4, 32, 35, 43), 12)
  return smin(d, ellipsoid(x, y, z, 0, 80, 36, 29, 29, 27), 12)
}

export const neck = (x: number, y: number, z: number): number => ellipsoid(x, y, z, 0, 79, 46, 23, 26, 14)

const skull = (x: number, y: number, z: number): number =>
  smin(ellipsoid(x, y, z, 0, 70, 58, 21, 31.5, 20), ellipsoid(x, y, z, 0, 46, 62, 10.5, 11, 11), 12)

const HORN: readonly Knot[] = [
  [0, 76, 68, 21.5], [0, 78, 88, 17.5], [0, 86, 102, 13.6], [0, 102, 111.5, 11], [0, 125, 116, 9.4],
  [0, 150, 116, 7.8], [0, 175, 113, 6.3], [0, 190, 110.8, 5.0], [0, 200, 109.5, 4.0],
]
const HORN_LIMBS = limbs(HORN)
export const horn = (x: number, y: number, z: number): number => Math.max(chain(x, y, z, HORN_LIMBS, 3), y - 200)

/** Middle of the horn at a height, where it stands upright. */
export const hornAxis = (y: number): [number, number] => {
  const i = Math.min(HORN.length - 1, Math.max(3, HORN.findIndex((k, n) => n > 2 && k[1] >= y)))
  const a = HORN[i - 1], b = HORN[i]
  return [0, a[2] + ((b[2] - a[2]) * (y - a[1])) / (b[1] - a[1])]
}

/** Left eye: on the flat of the head, high up just before the root of the ear. */
export const EYE_FACING: Vec3 = [0.90, 0.20, 0.38]
export const EYE_AT: Vec3 = [16.4, 88, 56]
export const EYE_RADIUS = 5.2

export const head = (x: number, y: number, z: number): number => {
  const ax = Math.abs(x)
  return smin(skull(ax, y, z), horn(ax, y, z), 7)
}

/** The ring round the eye stands proud of whatever `d` is there, the eye lies deep in it. */
export const socket = (d: number, x: number, y: number, z: number): number => {
  const ax = Math.abs(x)
  const ex = ax - EYE_AT[0], ey = y - EYE_AT[1], ez = z - EYE_AT[2]
  const l = Math.hypot(...EYE_FACING), out = (ex * EYE_FACING[0] + ey * EYE_FACING[1] + ez * EYE_FACING[2]) / l
  const round = Math.sqrt(Math.max(0, ex * ex + ey * ey + ez * ez - out * out))
  if (round > 16 || Math.abs(out) > 18) return d
  // whatever lies over the eye is taken off first, down to a flat about its middle
  const open = smax(d, -Math.max(round - 9.5, 1.2 - out), 3)
  return smax(smin(open, Math.hypot(round - 7.4, out - 1.6) - 2.3, 2), -(Math.hypot(round, out - 2.6) - 6.0), 0.7)
}

/** The short horn on either side of the face, curling down like a tusk. */
const TUSK = limbs([[17, 80, 68, 5.0], [25, 76, 76, 4.9], [28.5, 65, 81, 4.3], [27, 52, 81, 3.3], [22, 41, 76, 1.5]])
export const tusks = (x: number, y: number, z: number): number => {
  const ax = Math.abs(x)
  const far = Math.hypot(ax - 23, y - 62, z - 75) - 32
  return far > 6 ? far : chain(ax, y, z, TUSK, 1.5)
}

/** Ears as long as the horn is tall over the back: root, tip, and the way their hollow side looks. */
export const EAR_ROOT: Vec3 = [16, 94, 37]
const EAR_TIP: Vec3 = [33, 179, 15]
export const EAR_LOOK: Vec3 = [0.62, 0, 0.78]
const EAR_LONG = Math.hypot(EAR_TIP[0] - EAR_ROOT[0], EAR_TIP[1] - EAR_ROOT[1], EAR_TIP[2] - EAR_ROOT[2])
const LENGTH: Vec3 = [(EAR_TIP[0] - EAR_ROOT[0]) / EAR_LONG, (EAR_TIP[1] - EAR_ROOT[1]) / EAR_LONG, (EAR_TIP[2] - EAR_ROOT[2]) / EAR_LONG]
const FRONT: Vec3 = (() => {
  const s = EAR_LOOK[0] * LENGTH[0] + EAR_LOOK[1] * LENGTH[1] + EAR_LOOK[2] * LENGTH[2]
  const v = [0, 1, 2].map((i) => EAR_LOOK[i] - LENGTH[i] * s), l = Math.hypot(v[0], v[1], v[2])
  return [v[0] / l, v[1] / l, v[2] / l]
})()
/** Along the ear 0..1, across it, and out of its hollow side, in metres. */
export const onEar = (x: number, y: number, z: number): [number, number, number] => {
  const p = [Math.abs(x) - EAR_ROOT[0], y - EAR_ROOT[1], z - EAR_ROOT[2]]
  const a = p[0] * LENGTH[0] + p[1] * LENGTH[1] + p[2] * LENGTH[2], f = p[0] * FRONT[0] + p[1] * FRONT[1] + p[2] * FRONT[2]
  const side = p[0] * (LENGTH[1] * FRONT[2] - LENGTH[2] * FRONT[1]) + p[1] * (LENGTH[2] * FRONT[0] - LENGTH[0] * FRONT[2]) + p[2] * (LENGTH[0] * FRONT[1] - LENGTH[1] * FRONT[0])
  return [a / EAR_LONG, side, f]
}
/** Half the width of the leaf: narrow stem, widest two thirds up, pointed. */
const earWidth = (t: number): number => (t < 0.55 ? 4.4 + 5.0 * Math.sin((t / 0.55) * (Math.PI / 2)) : 9.4 * Math.max(0, 1 - ((t - 0.55) / 0.46) ** 2.1))
export const ears = (x: number, y: number, z: number): number => {
  const [t, side, f] = onEar(x, y, z)
  if (Math.hypot((t - 0.5) * EAR_LONG, side, f) > 62) return Math.hypot((t - 0.5) * EAR_LONG, side, f) - 52
  const wide = earWidth(Math.min(1, Math.max(0, t))), u = Math.min(1, Math.abs(side) / Math.max(wide, 0.5))
  // a sheet folded lengthwise: its edges come forward
  const sheet = Math.abs(f - 3.2 * u * u + 0.8) - (2.5 + 0.9 * (1 - u))
  return smax(smax(sheet * 0.8, (Math.abs(side) - wide) * 0.75, 2.6), Math.max((t - 1) * EAR_LONG * 0.6, (-0.06 - t) * EAR_LONG), 1)
}

/** One claw in front, two beside it. */
const CLAWS: Limb[] = [-9.5, 0, 9.5].map((x): Limb => [[x, 8.5, 12 - Math.abs(x) * 0.25], [x * 1.25, 1.2, 29 - Math.abs(x) * 0.45], 4.3, 0.9])
export const claws = (x: number, y: number, z: number, ankle: Vec3): number => chain(x - ankle[0], y, z - ankle[2], CLAWS, 0.6)

/** Not mirrored: it leaves the rump, dips, and curls up behind the back to a forked tip. */
export const TAIL: readonly Knot[] = [
  [0, 114, -62, 6], [1.5, 101, -79, 4.6], [4, 100, -93, 3.8], [7, 115, -102, 3.4], [8, 138, -102, 3.0], [6, 161, -97, 2.6], [3, 182, -92, 2.2],
]
const TAIL_LIMBS = limbs(TAIL)
const FORK: Limb[] = [[[3, 182, -92], [3, 195, -99], 2.1, 1.3], [[3, 182, -92], [1, 194, -82], 2.1, 1.3]]
export const tailParts = (x: number, y: number, z: number): number[] => {
  const d = TAIL_LIMBS.map(([a, b, ra, rb]) => capsule(x, y, z, a, b, ra, rb))
  d[d.length - 1] = smin(d[d.length - 1], chain(x, y, z, FORK, 1), 1.5)
  return d
}
