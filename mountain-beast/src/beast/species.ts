import type { Vec3 } from './sdf'
import type { Route } from './route'

type LegId = 'FL' | 'FR' | 'BL' | 'BR'
export type BoneName =
  | 'spine' | 'hips' | 'chest' | 'neck' | 'head'
  | `${'thigh' | 'shin' | 'foot'}${LegId}`
  | 'earL' | 'earR' | `tail${1 | 2 | 3 | 4 | 5}`

export interface Leg { id: LegId; side: 1 | -1; z: number; front: boolean }

/** How a part swings about its joint, in radians: pitch, yaw, roll. */
export type Swing = (now: { walk: number; time: number; breath: number; shake: (lag: number) => number }) => Vec3

/** Everything the game has to know about one kind of beast. Bind pose, reference metres, +Z forward, +X its left. */
export interface Species {
  BONES: readonly BoneName[]
  JOINTS: Partial<Record<BoneName, Vec3>>
  LEGS: readonly Leg[]
  legJoints(leg: Leg): { hip: Vec3; knee: Vec3; ankle: Vec3 }
  GAIT: {
    /** Metres from the middle of the spine to the summit: the longer, the slower a shake of the same strength. */
    arm: number
    neck: { pitch: number; yaw: number; roll: number; lift: number }
    head: { pitch: number; yaw: number; roll: number; lift: number }
    /** Parts that hang from others: they follow, and swing by themselves. */
    loose: readonly { bone: BoneName; parent: BoneName; swing: Swing }[]
  }
  ROUTE: Route
  field(x: number, y: number, z: number): number
  /** Large forms only: cheap enough to cull empty space before sampling the real field. */
  cullField(x: number, y: number, z: number): number
  /** The box the skin is grown in, and how fine. */
  BOUNDS: { min: Vec3; max: Vec3; cell: number }
  /** 1 where the skin can be held, 0 on bare rock. The route is always holdable. */
  gripAt(x: number, y: number, z: number): number
  /** Skin weights at a bind-space point; writes the four strongest bones. */
  weightsAt(x: number, y: number, z: number, outIndex: number[], outWeight: number[]): void
  /** 0 forest … 1 open grass, wherever it is green. */
  lawnAt(x: number, y: number, z: number): number
  /** 1 on horn, claw and hide, where nothing ever grew; 0 on rock and green. */
  bareAt(x: number, y: number, z: number): number
  /** What takes root at a vertex: [kind, room it needs, height, lean], or null. */
  plantAt(spot: { x: number; y: number; z: number; ny: number; grip: number; vertex: number }): [number, number, number] | null
  /** 1 in hair that hangs long. */
  maneAt(x: number, y: number, z: number): number
  /** A hut and its keeper on the back, by where they stand. */
  CAMP?: { hut: Vec3; keeper: Vec3 }
  /** The left eye: where it is, how big, where it looks, and which ways its slit and its brow run. */
  EYE: { at: Vec3; radius: number; facing: Vec3; along: Vec3; up: Vec3; /** How far the lids stand apart; 1 is half asleep. */ open?: number }
}
