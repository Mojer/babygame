/** The beast of this level. Its shape and habits live in ./elk and ./horned. */
import { DESERT } from '../level'
import { ELK } from './elk/field'
import { HORNED } from './horned/field'
import type { BoneName, Species } from './species'
import type { Vec3 } from './sdf'

export { noise3, smoothstep, type Vec3 } from './sdf'
export { exitOf } from './route'
export type { BoneName, Leg } from './species'

/** Every beast is this tall in its own reference metres. */
export const REF_HEIGHT = 200

export const BEAST: Species = DESERT ? HORNED : ELK
export const { CAMP } = BEAST
export const { BONES, LEGS, GAIT, ROUTE, EYE, BOUNDS, legJoints, field, cullField, gripAt, weightsAt, lawnAt, bareAt, plantAt, maneAt } = BEAST
export const JOINTS = BEAST.JOINTS as Record<BoneName, Vec3>
export const { summit: SUMMIT, firstHold: FIRST_HOLD } = ROUTE
export const BONE_COUNT = BONES.length
export const boneIndex = (name: BoneName): number => BONES.indexOf(name)
