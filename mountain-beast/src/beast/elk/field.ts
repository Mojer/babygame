/**
 * The elk that carries a mountain. Signed distance field in its bind pose, in reference metres
 * (200 m tall, +Z forward, +Y up, +X is the beast's left).
 */
import { Route } from '../route'
import { capsule, ellipsoid, hash, noise3, smin, smoothstep, type Vec3 } from '../sdf'
import { BUSH, FIR, PINE, SNAG } from '../shape'
import type { BoneName, Leg, Species } from '../species'
import { EYE, EYE_FACING, EYE_RADIUS, SKULL_DOWN, SKULL_OUT, antlers, blocks, carvedAt, crags, elkHead, elkNeck, maneAt, toes } from './sculpt'
import { elkWay } from './way'

const REF_HEIGHT = 200

const BONES = [
  'spine', 'hips', 'chest', 'neck', 'head',
  'thighFL', 'shinFL', 'footFL',
  'thighFR', 'shinFR', 'footFR',
  'thighBL', 'shinBL', 'footBL',
  'thighBR', 'shinBR', 'footBR',
] as const satisfies readonly BoneName[]
type Bone = (typeof BONES)[number]
const boneIndex = (name: Bone): number => BONES.indexOf(name)

const LEGS: readonly Leg[] = [
  { id: 'FL', side: 1, z: 66, front: true },
  { id: 'FR', side: -1, z: 66, front: true },
  { id: 'BL', side: 1, z: -98, front: false },
  { id: 'BR', side: -1, z: -98, front: false },
]

const legJoints = (leg: Leg): { hip: Vec3; knee: Vec3; ankle: Vec3 } => ({
  hip: [34 * leg.side, 62, leg.z - 1],
  knee: [35 * leg.side, 33, leg.z + 6],
  ankle: [36 * leg.side, 8, leg.z],
})

const JOINTS: Record<Bone, Vec3> = (() => {
  const joints: Partial<Record<Bone, Vec3>> = {
    spine: [0, 90, -10],
    hips: [0, 85, -90],
    chest: [0, 88, 55],
    neck: [0, 86, 92],
    head: [0, 94, 116],
  }
  for (const leg of LEGS) {
    const { hip, knee, ankle } = legJoints(leg)
    joints[`thigh${leg.id}`] = hip
    joints[`shin${leg.id}`] = knee
    joints[`foot${leg.id}`] = ankle
  }
  return joints as Record<Bone, Vec3>
})()

const mountain = (x: number, y: number, z: number): number => {
  const radius = 5 + (REF_HEIGHT - y) * 0.54
  const cone = (Math.hypot(x / 0.85, (z + 8) / 1.45) - radius) * 0.8
  return Math.max(cone, y - REF_HEIGHT, 88 - y)
}

const torso = (x: number, y: number, z: number): number => {
  const ax = Math.abs(x)
  let d = ellipsoid(x, y, z, 0, 92, -25, 52, 58, 128)
  d = smin(d, mountain(x, y, z), 18)
  d = smin(d, ellipsoid(x, y, z, 0, 112, -78, 36, 34, 50), 14)
  d = smin(d, ellipsoid(x, y, z, 0, 108, 46, 38, 34, 46), 14)
  d = smin(d, ellipsoid(ax, y, z, 32, 72, 62, 28, 36, 32), 14)
  return smin(d, ellipsoid(ax, y, z, 31, 70, -95, 29, 36, 36), 14)
}

const LEG_JOINTS = LEGS.map(legJoints)

const legParts = (i: number, x: number, y: number, z: number): [number, number, number] => {
  const { hip, knee, ankle } = LEG_JOINTS[i]
  return [
    capsule(x, y, z, hip, knee, 19, 16),
    capsule(x, y, z, knee, ankle, 16, 15),
    ellipsoid(x, y, z, ankle[0], 2, ankle[2] + 3, 20, 13, 23),
  ]
}

/** The body M1 was approved on. The route is traced on it and keeps exactly its shape. */
const routeBody = (x: number, y: number, z: number): number => {
  let d = smin(torso(x, y, z), capsule(x, y, z, [0, 86, 82], [0, 78, 124], 31, 23), 14)
  // the legs are mirrored, so only the pair on this side can be near
  for (let i = x >= 0 ? 0 : 1; i < 4; i += 2) {
    const [thigh, shin, foot] = legParts(i, x, y, z)
    d = smin(d, smin(smin(thigh, shin, 6), foot, 7), 10)
  }
  return Math.max(d, -y)
}

const elkBody = (x: number, y: number, z: number): number => {
  let d = smin(crags(torso(x, y, z), x, y, z), elkNeck(x, y, z), 12)
  d = smin(d, elkHead(x, y, z), 6)
  for (let i = x >= 0 ? 0 : 1; i < 4; i += 2) {
    const [thigh, shin, foot] = legParts(i, x, y, z)
    let leg = smin(smin(thigh, shin, 6), foot, 7)
    if (leg < 14) leg = smin(leg, toes(x, y, z, LEG_JOINTS[i].ankle), 2.5)
    d = smin(d, leg, 10)
  }
  return Math.max(d, -y)
}

/** Centre line of the front left leg, which the route climbs. */
const legAxis = (y: number): [number, number] => {
  const { hip, knee, ankle } = LEG_JOINTS[0]
  const [a, b] = y > knee[1] ? [knee, hip] : [ankle, knee]
  const t = Math.min(1, Math.max(0, (y - a[1]) / (b[1] - a[1])))
  return [a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t]
}

const ROUTE = new Route(routeBody, elkWay(legAxis))

/** Metres around the route that keep M1's shape exactly, and where the elk's has fully taken over. */
const GUARD = [6, 16]

const body = (x: number, y: number, z: number): number => {
  const elk = elkBody(x, y, z)
  if (Math.abs(elk) > 26) return elk
  const away = (1 - ROUTE.near(x, y, z, GUARD[1])) * GUARD[1]
  return away < GUARD[1] ? elk + (routeBody(x, y, z) - elk) * (1 - smoothstep(GUARD[0], GUARD[1], away)) : elk
}

const LEDGE_SPACING = 9

/** 0 on the beds of rock, 1 at their lip: the lips become the resting ledges. */
const beds = (x: number, y: number, z: number): number => {
  const band = (y + noise3(x / 26, y / 45, z / 26) * 8 + noise3(x / 70, 11, z / 70) * 7) / LEDGE_SPACING
  const saw = band - Math.floor(band)
  return saw < 0.82 ? saw / 0.82 : (1 - saw) / 0.18
}

/** The rolling rock M1 was approved on. It still surrounds the route. */
const routeRock = (x: number, y: number, z: number): number =>
  noise3(x / 34 + 7, y / 30, z / 34) * 4.2 + noise3(x / 13, y / 11 + 3, z / 13) * 1.5
  + (beds(x, y, z) - 0.5) * 2.8 * (1 - 0.5 * smoothstep(125, 145, y)) * smoothstep(-0.5, 0.3, noise3(x / 27, y / 27, z / 27 + 5))

/** Broken stone: legs split into tall columns, the back into heavy blocks lying in beds. */
const elkRock = (x: number, y: number, z: number): number => {
  const wx = x + noise3(x / 21, y / 21, z / 21) * 6, wz = z + noise3(x / 21 + 9, y / 21, z / 21) * 6
  const tall = 0.72 + 1.5 * (1 - smoothstep(48, 66, y))
  const broken = blocks(wx, y, wz, 17, tall, 11) * 3.6 + blocks(wx, y, wz, 6.8, tall, 23) * 1.5 - 1.9
  const lips = (beds(x, y, z) - 0.5) * 2.2 * smoothstep(40, 70, y) * (1 - 0.6 * smoothstep(125, 145, y)) * smoothstep(-0.4, 0.4, noise3(x / 27, y / 27, z / 27 + 5))
  return noise3(x / 34 + 7, y / 30, z / 34) * 3.4 + broken * (1 - 0.5 * gripAt(x, y, z)) + lips
}

const field = (x: number, y: number, z: number): number => {
  const base = body(x, y, z)
  const horn = z > 66 && y > 100 ? antlers(x, y, z) : Infinity
  if (Math.abs(base) > 14) return Math.min(base, horn)
  const calm = smoothstep(0, 7, y) * (1 - smoothstep(REF_HEIGHT - 6, REF_HEIGHT - 1, y)) * (1 - ROUTE.near(x, y, z, 8)) * (1 - 0.92 * smoothstep(100, 120, z))
  let rock = 0
  if (calm > 0) {
    const wild = 1 - ROUTE.near(x, y, z, 16)
    const own = smoothstep(0.4, 1, wild)
    rock = (own < 1 ? routeRock(x, y, z) * (1 - own) : 0) + (own > 0 ? elkRock(x, y, z) * own : 0)
  }
  return smin(Math.max(ROUTE.carve(base - rock * calm, x, y, z), -y), horn, 2.5)
}

/** 1 where moss and roots can be held, 0 on bare rock. The route is always holdable. */
const gripAt = (x: number, y: number, z: number): number => {
  const patch = noise3(x / 15 + 40, y / 26, z / 15) + 0.35 * noise3(x / 6, y / 9, z / 6 + 20)
  const moss = smoothstep(0.02, 0.2, patch) * (1 - smoothstep(140, 165, y))
  return Math.max(moss * (1 - smoothstep(-0.4, 0.2, carvedAt(x, y, z))), maneAt(x, y, z), ROUTE.near(x, y, z, 2.5), 1 - smoothstep(9, 12, y))
}

/** Large forms only: cheap enough to cull empty space before sampling the real field. */
const cullField = (x: number, y: number, z: number): number => Math.min(elkBody(x, y, z), antlers(x, y, z))

/** Skin weights at a bind-space point; writes the four strongest bones. */
const weightsAt = (x: number, y: number, z: number, outIndex: number[], outWeight: number[]): void => {
  const parts: [number, number][] = []
  const legs: [number, number, number][] = LEGS.map((_, i) => legParts(i, x, y, z))
  // the crags count as torso, or those that stand near an antler would be dragged along by the head
  const dTorso = crags(torso(x, y, z), x, y, z), dNeck = elkNeck(x, y, z), dHead = Math.min(elkHead(x, y, z), antlers(x, y, z))
  const nearest = Math.min(dTorso, dNeck, dHead, ...legs.flat())
  const strength = (d: number): number => Math.exp((nearest - d) / 5)

  const t = strength(dTorso)
  const rigidPeak = 1 - smoothstep(100, 140, y)
  const toHips = (1 - smoothstep(-105, -35, z)) * rigidPeak
  const toChest = smoothstep(5, 75, z) * rigidPeak
  parts.push([boneIndex('hips'), t * toHips], [boneIndex('chest'), t * toChest])
  parts.push([boneIndex('spine'), t * (1 - toHips - toChest)])
  parts.push([boneIndex('neck'), strength(dNeck)], [boneIndex('head'), strength(dHead)])
  legs.forEach((leg, i) => leg.forEach((d, j) => parts.push([5 + i * 3 + j, strength(d)])))

  parts.sort((a, b) => b[1] - a[1])
  const sum = parts[0][1] + parts[1][1] + parts[2][1] + parts[3][1]
  for (let i = 0; i < 4; i++) {
    outIndex[i] = parts[i][0]
    outWeight[i] = parts[i][1] / sum
  }
}

/** Forest on the back and shoulders: firs on the slopes, pines on the edges, dead wood near the peak. */
const plantAt: Species['plantAt'] = ({ x, y, z, ny, grip, vertex }) => {
  if (y < 40 || ny < 0.42 || z > 96 || ROUTE.offTrail(x, y, z) < 0.8) return null
  const luck = hash(vertex, 3, 4), size = hash(vertex, 8, 1)
  const wood = smoothstep(-0.30, 0.35, noise3(x / 24, y / 40, z / 24 + 9)) * smoothstep(48, 62, y) * (1 - smoothstep(148, 170, y)) * (1 - smoothstep(72, 92, z))
  if (luck < 0.62 * wood && ny > 0.5) return noise3(x / 11 + 30, y / 11, z / 11) > 0.22 ? [PINE, 5.2, 5 + 3.5 * size] : [FIR, 3.1, 6.5 + 6 * size * size + 2 * wood]
  if (luck > 0.80 && y > 52 && grip > 0.3) return [BUSH, 2.6, 1.2 + 1.5 * size]
  return y > 140 && luck > 0.72 ? [SNAG, 6.5, 5 + 4 * size] : null
}

export const ELK: Species = {
  BONES, JOINTS, LEGS, legJoints, ROUTE, field, cullField, gripAt, weightsAt, plantAt, maneAt,
  // whole cells apart from M1's corner (-78, -3, -170), so the route keeps the very same vertices
  BOUNDS: { min: [-94, -3, -186], max: [94, 213, 186], cell: 2 },
  lawnAt: () => 0,
  bareAt: () => 0,
  GAIT: {
    arm: REF_HEIGHT - JOINTS.spine[1],
    neck: { pitch: 2, yaw: 3, roll: 1.5, lift: 20 },
    head: { pitch: 2.5, yaw: 4, roll: 2, lift: 14 },
    loose: [],
  },
  EYE: { at: EYE, radius: EYE_RADIUS, facing: EYE_FACING, along: SKULL_DOWN, up: SKULL_OUT },
}
