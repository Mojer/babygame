import type { Schema } from '../beast/shape'

export const UPPER_ARM = 0.29, FOREARM = 0.28, THIGH = 0.43, SHIN = 0.43, SPINE = 0.42

type P3 = [number, number, number]
const along = (a: P3, d: P3, l: number): P3 => [a[0] + d[0] * l, a[1] + d[1] * l, a[2] + d[2] * l]

/** The pose the traveller is sculpted in: x to their right, y up, z behind them. Right side only. */
export const ARM_DIR: P3 = [0.80, -0.60, 0], LEG_DIR: P3 = [0.0995, -0.995, 0]
const PELVIS: P3 = [0, 0.85, 0], CHEST: P3 = [0, 0.85 + SPINE, 0]
const SHOULDER: P3 = [0.19, CHEST[1] + 0.08, 0], HIP: P3 = [0.10, PELVIS[1] - 0.04, 0]
export const REST = {
  pelvis: PELVIS, chest: CHEST, head: [0, CHEST[1] + 0.3, -0.03] as P3,
  shoulder: SHOULDER, elbow: along(SHOULDER, ARM_DIR, UPPER_ARM), wrist: along(SHOULDER, ARM_DIR, UPPER_ARM + FOREARM),
  hip: HIP, knee: along(HIP, LEG_DIR, THIGH), ankle: along(HIP, LEG_DIR, THIGH + SHIN),
}

/** hips, chest, head, then upper, lower and end of: right arm, left arm, right leg, left leg. */
export const FIGURE_BONES = 15

/** The sculpted traveller as the game loads it. */
export interface FigureShape {
  position: Float32Array
  index: Uint32Array
  skinIndex: Uint8Array
  skinWeight: Uint8Array
  /** Colour, and in the fourth channel how brightly it glows. */
  tint: Uint8Array
  /** How much sky each vertex sees. */
  open: Uint8Array
}

export const FIGURE_PARTS: Schema = [
  ['position', Float32Array], ['index', Uint32Array], ['skinIndex', Uint8Array], ['skinWeight', Uint8Array], ['tint', Uint8Array], ['open', Uint8Array],
]
