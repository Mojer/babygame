import { Vector3 } from 'three'
import { BeastMotion, DEFAULT_TUNING, type BeastTuning } from '../src/beast/motion'
import { BeastSurface, type Anchor } from '../src/beast/surface'

export const TICK = 1 / 60

export const makeBeast = (tuning: Partial<BeastTuning> = {}) => {
  const motion = new BeastMotion({ ...DEFAULT_TUNING, ...tuning })
  const surface = new BeastSurface(motion.tuning.height, motion.skin)
  return { motion, surface }
}

export const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

export const randomAnchor = (surface: BeastSurface, next: () => number): Anchor => {
  let b1 = next(), b2 = next()
  if (b1 + b2 > 1) [b1, b2] = [1 - b1, 1 - b2]
  return { tri: Math.floor(next() * surface.triCount), b0: 1 - b1 - b2, b1, b2 }
}

export const anchorAt = (surface: BeastSurface, x: number, y: number, z: number): Anchor => {
  const found = surface.nearest(new Vector3(x, y, z), 60)
  if (!found) throw new Error(`no surface near ${x},${y},${z}`)
  return found.anchor
}
