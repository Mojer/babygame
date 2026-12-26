/**
 * The horned beast, a walking oasis: forest, grass and stone in patches on a body like a house on
 * pillars. Same frame as the elk: 200 m tall to the tip of its horn, +Z forward, +X its left.
 */
import { Route, drape } from '../route'
import { capsule, ellipsoid, hash, noise3, smin, smoothstep, type Vec3 } from '../sdf'
import { BUSH, PALM, PINE } from '../shape'
import type { BoneName, Leg, Species } from '../species'
import { EAR_ROOT, EYE_AT, EYE_FACING, EYE_RADIUS, TAIL, claws, ears, head, neck, socket, tailParts, torso, tusks } from './sculpt'
import { patches, stoneAt } from './sketch'
import { hornedWay } from './way'

const BONES = [
  'spine', 'hips', 'chest', 'neck', 'head',
  'thighFL', 'shinFL', 'footFL',
  'thighFR', 'shinFR', 'footFR',
  'thighBL', 'shinBL', 'footBL',
  'thighBR', 'shinBR', 'footBR',
  'earL', 'earR', 'tail1', 'tail2', 'tail3', 'tail4', 'tail5',
] as const satisfies readonly BoneName[]
type Bone = (typeof BONES)[number]
const bone = (name: Bone): number => BONES.indexOf(name)

const LEGS: readonly Leg[] = [
  { id: 'FL', side: 1, z: 40, front: true },
  { id: 'FR', side: -1, z: 40, front: true },
  { id: 'BL', side: 1, z: -46, front: false },
  { id: 'BR', side: -1, z: -46, front: false },
]
const legJoints = (leg: Leg): { hip: Vec3; knee: Vec3; ankle: Vec3 } => ({
  hip: [22 * leg.side, 66, leg.z - 1],
  knee: [23 * leg.side, 36, leg.z + 5],
  ankle: [24 * leg.side, 8, leg.z],
})
const LEG_JOINTS = LEGS.map(legJoints)

const knot = (i: number): Vec3 => [TAIL[i][0], TAIL[i][1], TAIL[i][2]]
const JOINTS: Record<Bone, Vec3> = {
  spine: [0, 92, -6], hips: [0, 90, -42], chest: [0, 88, 30], neck: [0, 84, 38], head: [0, 80, 52],
  earL: EAR_ROOT, earR: [-EAR_ROOT[0], EAR_ROOT[1], EAR_ROOT[2]],
  tail1: knot(0), tail2: knot(2), tail3: knot(3), tail4: knot(4), tail5: knot(5),
  ...(Object.fromEntries(LEGS.flatMap((leg, i) => [
    [`thigh${leg.id}`, LEG_JOINTS[i].hip], [`shin${leg.id}`, LEG_JOINTS[i].knee], [`foot${leg.id}`, LEG_JOINTS[i].ankle],
  ])) as Record<Exclude<Bone, 'spine' | 'hips' | 'chest' | 'neck' | 'head' | 'earL' | 'earR' | `tail${1 | 2 | 3 | 4 | 5}`>, Vec3>),
}

const legParts = (i: number, x: number, y: number, z: number): [number, number, number] => {
  const { hip, knee, ankle } = LEG_JOINTS[i]
  return [
    capsule(x, y, z, hip, knee, 17, 14.6),
    capsule(x, y, z, knee, ankle, 14.6, 14),
    ellipsoid(x, y, z, ankle[0], 2, ankle[2] + 1, 17, 12, 18),
  ]
}

/** All that carries growth, without its bumps. The route is traced on it. */
const body = (x: number, y: number, z: number): number => {
  let d = smin(smin(torso(x, y, z), neck(x, y, z), 10), head(x, y, z), 9)
  // the legs are mirrored, so only the pair on this side can be near
  for (let i = x >= 0 ? 0 : 1; i < 4; i += 2) {
    const [thigh, shin, foot] = legParts(i, x, y, z)
    d = smin(d, smin(smin(thigh, shin, 6), foot, 6), 9)
  }
  return Math.max(socket(d, x, y, z), -y)
}

/** Horn, claw and skin, on which nothing grows. */
const bare = (x: number, y: number, z: number): number => {
  let d = Math.min(tusks(x, y, z), z < 62 ? ears(x, y, z) : Infinity, z < -50 ? tailParts(x, y, z).reduce((a, b) => smin(a, b, 1.5)) : Infinity)
  if (y < 26) for (let i = x >= 0 ? 0 : 1; i < 4; i += 2) d = Math.min(d, claws(x, y, z, LEG_JOINTS[i].ankle))
  return d
}

/** Centre line of the hind left leg, which the route climbs. */
const legAxis = (y: number): [number, number] => {
  const { hip, knee, ankle } = LEG_JOINTS[2]
  const [a, b] = y > knee[1] ? [knee, hip] : [ankle, knee]
  const t = Math.min(1, Math.max(0, (y - a[1]) / (b[1] - a[1])))
  return [a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t]
}

const ROUTE = new Route(body, hornedWay(legAxis))

/** Courses of squared blocks, as drawn: how far a point stands out from the seams between them, 0..1. */
const masonry = (x: number, y: number, z: number): number => {
  const course = y / 5.4 + noise3(x / 30, y / 30, z / 30) * 0.5, row = Math.floor(course)
  const seam = (v: number): number => Math.min(v - Math.floor(v), Math.ceil(v) - v)
  const along = (x * 0.72 + z) / 6.6 + (row & 1) * 0.5, across = (x - z * 0.72) / 6.6 + (row & 1) * 0.5
  const own = hash(row, Math.floor(along), Math.floor(across))
  return (0.55 + 0.45 * own) * smoothstep(0.03, 0.13, Math.min(seam(course), seam(along) * 1.1, seam(across) * 1.1))
}

const relief = (x: number, y: number, z: number): number => {
  const soft = noise3(x / 26 + 7, y / 24, z / 26) * 2.2 + noise3(x / 10, y / 10 + 3, z / 10) * 1.1
  const stone = stoneAt(x, y, z)
  // forest swells over the edge of the grass
  const wood = smoothstep(1, -1, patches(x, y, z).grass) * 0.9
  return stone > 0 ? soft * (1 - 0.7 * stone) + (masonry(x, y, z) * 2.6 - 0.5) * stone + wood * (1 - stone) : soft + wood
}

const field = (x: number, y: number, z: number): number => {
  const base = body(x, y, z), plain = bare(x, y, z)
  if (Math.abs(base) > 12) return Math.min(base, plain)
  const slim = z > 90 && y > 96 ? 0.4 : 1
  const calm = smoothstep(0, 7, y) * (1 - smoothstep(194, 199, y)) * (1 - ROUTE.near(x, y, z, 8)) * slim * smoothstep(5, 9, Math.hypot(Math.abs(x) - EYE_AT[0], y - EYE_AT[1], z - EYE_AT[2]))
  return smin(Math.max(ROUTE.carve(calm > 0 ? base - relief(x, y, z) * calm : base, x, y, z), -y), plain, 1.6)
}

/** Whichever lies nearer the surface decides: growth ends where horn and skin begin. */
const bareAt = (x: number, y: number, z: number): number =>
  Math.max(polished(x, y, z), smoothstep(0.8, -0.6, bare(x, y, z) - Math.max(0, body(x, y, z) - 2.5)))

/** The upper horn is clean but for the steps up it and a strip of wood along its outer edge, as drawn. */
const polished = (x: number, y: number, z: number): number => {
  if (z < 90 || y < 112) return 0
  const wander = noise3(x / 7 + 21, y / 7, z / 7) * 4 + noise3(x / 2.6, y / 2.6 + 5, z / 2.6) * 1.3
  const strip = smoothstep(0.5, -0.5, Math.abs(x) + wander * 0.4 - 4.2 * smoothstep(172, 135, y)) * smoothstep(-1, 1, z - 116)
  return smoothstep(-1, 1, y - 128 + wander) * (1 - strip) * (1 - ROUTE.near(x, y, z, 2.8 + wander * 0.25))
}

const gripAt = (x: number, y: number, z: number): number => {
  const soft = 1 - bareAt(x, y, z), held = Math.max(ROUTE.near(x, y, z, 2.5), (1 - smoothstep(9, 12, y)) * soft)
  if (held >= 1) return 1
  const green = soft * (1 - stoneAt(x, y, z))
  const eye = smoothstep(8, 10.5, Math.hypot(Math.abs(x) - EYE_AT[0], y - EYE_AT[1], z - EYE_AT[2]))
  return Math.max(green * eye * smoothstep(0.80, 0.62, noise3(x / 9 + 40, y / 12, z / 9)), held)
}

const lawnAt = (x: number, y: number, z: number): number => smoothstep(-0.8, 0.8, patches(x, y, z).grass)

const weightsAt = (x: number, y: number, z: number, outIndex: number[], outWeight: number[]): void => {
  const parts: [number, number][] = []
  const legs = LEGS.map((_, i) => legParts(i, x, y, z)), tail = tailParts(x, y, z)
  const dTorso = torso(x, y, z), dNeck = neck(x, y, z), dHead = Math.min(head(x, y, z), tusks(x, y, z)), dEar = ears(x, y, z)
  legs.forEach((leg, i) => (leg[2] = Math.min(leg[2], claws(x, y, z, LEG_JOINTS[i].ankle))))
  const nearest = Math.min(dTorso, dNeck, dHead, dEar, ...legs.flat(), ...tail)
  const strength = (d: number): number => Math.exp((nearest - d) / 5)
  // thin parts keep to themselves, or the back would wag with them
  const own = (d: number): number => Math.exp((nearest - d) / 2)

  const t = strength(dTorso), toHips = 1 - smoothstep(-44, -8, z), toChest = smoothstep(-4, 34, z)
  parts.push([bone('hips'), t * toHips], [bone('chest'), t * toChest], [bone('spine'), t * Math.max(0, 1 - toHips - toChest)])
  parts.push([bone('neck'), strength(dNeck)], [bone('head'), strength(dHead)], [bone(x >= 0 ? 'earL' : 'earR'), own(dEar)])
  legs.forEach((leg, i) => leg.forEach((d, j) => parts.push([bone('thighFL') + i * 3 + j, strength(d)])))
  // the first two pieces of the tail turn as one
  tail.forEach((d, i) => parts.push([bone('tail1') + Math.max(0, i - 1), own(d)]))

  parts.sort((a, b) => b[1] - a[1])
  const sum = parts[0][1] + parts[1][1] + parts[2][1] + parts[3][1]
  for (let i = 0; i < 4; i++) {
    outIndex[i] = parts[i][0]
    outWeight[i] = parts[i][1] / sum
  }
}

/** Palms and flat-topped thorn trees where the drawing has forest; shrubs hang on where it is too steep for trees. */
const plantAt: Species['plantAt'] = ({ x, y, z, ny, grip, vertex }) => {
  if (y < 14 || grip < 0.6 || ROUTE.offTrail(x, y, z) < 0.8 || Math.hypot(x + 7, z + 38) < 9 || Math.hypot(x, z + 26) < 4.5) return null
  const luck = hash(vertex, 3, 4), size = hash(vertex, 8, 1), lawn = lawnAt(x, y, z), onHorn = z > 88 && y > 98
  if (ny < 0.45 || onHorn) {
    if (ny < -0.25 || ROUTE.near(x, y, z, 1.5) > 0) return null
    return luck < (lawn > 0.5 ? 0.05 : 0.5) ? [BUSH, onHorn ? 4.2 : 3.4, onHorn ? 1.2 + size : 1.6 + 2 * size] : null
  }
  if (lawn > 0.5) return luck < 0.02 ? [PALM, 14, 8 + 4 * size] : luck > 0.96 ? [BUSH, 4, 0.8 + size] : null
  if (luck < 0.30) return [PALM, 5.4, 8.5 + 5 * size]
  if (luck < 0.52) return [PINE, 5.6, 6 + 3.5 * size]
  return luck > 0.66 ? [BUSH, 2.6, 1.3 + 1.7 * size] : null
}

const rad = (deg: number): number => (deg * Math.PI) / 180

const [hut, keeper] = drape([[-7.2, -37], [0.2, -26]], body)

export const HORNED: Species = {
  CAMP: { hut, keeper },
  BONES, JOINTS, LEGS, legJoints, ROUTE, field, gripAt, lawnAt, bareAt, weightsAt, plantAt,
  cullField: (x, y, z) => Math.min(body(x, y, z), bare(x, y, z)),
  BOUNDS: { min: [-50, -3, -114], max: [50, 209, 138], cell: 1.4 },
  maneAt: () => 0,
  GAIT: {
    arm: 140,
    // so long a horn turns the smallest nod into metres at its tip
    neck: { pitch: 0.5, yaw: 2.2, roll: 1, lift: 5 },
    head: { pitch: 0.7, yaw: 3.4, roll: 0.15, lift: 6 },
    loose: [
      ...([['earL', 1], ['earR', -1]] as const).map(([name, side]) => ({
        bone: name, parent: 'head' as const,
        swing: ({ walk, time, shake }: Parameters<Species['GAIT']['loose'][number]['swing']>[0]): Vec3 => {
          // now and then one of them flicks
          const beat = (time + (side > 0 ? 0 : 4.1)) % 9.7, flick = beat < 1.6 ? Math.sin((beat / 1.6) * Math.PI) ** 2 * Math.sin(beat * 7) : 0
          return [rad(2.6) * Math.sin(2 * walk - 0.8), rad(4) * flick * side, rad(2.2) * Math.sin(walk + side) + rad(3) * flick + 2.2 * shake(0.34)]
        },
      })),
      ...(['tail1', 'tail2', 'tail3', 'tail4', 'tail5'] as const).map((name, i) => ({
        bone: name, parent: i ? (`tail${i}` as BoneName) : ('hips' as const),
        swing: ({ walk, time, shake }: Parameters<Species['GAIT']['loose'][number]['swing']>[0]): Vec3 =>
          [rad(1.2 + i * 0.5) * Math.sin(time * 0.55 - i * 0.6), rad(1.5 + i) * Math.sin(walk - i * 0.7), rad(2.4 + i * 0.6) * Math.sin(walk - 0.6 - i * 0.75) - 0.8 * shake(0.1 + i * 0.07)],
      })),
    ],
  },
  EYE: { open: 1.5, at: EYE_AT, radius: EYE_RADIUS, facing: EYE_FACING, along: [-0.40, -0.22, 0.89], up: [0, 1, 0] },
}
