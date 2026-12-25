import { Vector3 } from 'three'
import { ROUTE } from '../src/beast/field'
import { DEFAULT_TUNING } from '../src/beast/motion'
import { RouteBot } from '../src/player/bot'
import { Sim } from '../src/sim'
import { TICK, random } from './helpers'

/** Everything about the beast's shape that the player can feel. */
export interface Feel {
  /** With the beast kept calm: lowest stamina on the way to each trail (the last one is the summit), once per wait. */
  calm: { stamina: number[]; seconds: number }[]
  runs: { seed: number; seconds: number; falls: number; stamina: number }[]
  /** Every point of every trail: metres the skin lies off it, how level it is, how well it holds. */
  trails: { off: number; level: number; grip: number }[]
}

/**
 * Seconds to stand still before setting out. Where a ride on the wind ends depends on the step the
 * beast is in: a tenth of a second decides between landing on a ledge and on the wall below it.
 */
const WAITS = [0, 0.4, 1.1, 1.9, 2.7, 3.6]

/** The traveller at the edge of the plains, after standing still for a while. */
const setOut = (seed: number, tremors: boolean, wait: number): Sim => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(seed))
  sim.tremors.enabled = tremors
  sim.player.place(sim.bodyPoint(120, 0, 200).setY(0))
  while (sim.seconds < wait) sim.step(TICK, { x: 0, y: 0, yaw: 0, brace: false, jump: false })
  return sim
}

const play = (seed: number, tremors: boolean, wait = 0): { sim: Sim; bot: RouteBot } => {
  const sim = setOut(seed, tremors, wait)
  const bot = new RouteBot(sim)
  while (sim.seconds < 700 && !sim.finished) sim.step(TICK, bot.step(TICK))
  return { sim, bot }
}

/** Ledges tilt with every step of the beast, so the trails are measured in the pose it has after `poseAt` seconds. */
export const measureFeel = (poseAt: number): Feel => {
  const round = (v: number, digits = 1) => +v.toFixed(digits)
  const calm = WAITS.map((wait) => play(1, false, wait)), { surface } = setOut(1, false, poseAt)
  return {
    calm: calm.map(({ sim, bot }, i) => ({ stamina: bot.tightest.map((s) => round(s)), seconds: round(sim.seconds - WAITS[i]) })),
    runs: [1, 2, 3].map((seed) => {
      const { sim, bot } = play(seed, true)
      return { seed, seconds: sim.finished ? round(sim.seconds) : Infinity, falls: sim.player.falls, stamina: round(Math.min(...bot.tightest)) }
    }),
    trails: ROUTE.trails.flatMap((t) => t.points.map((p) => {
      const at = new Vector3(...p), a = surface.anchorAtBind(at)
      return { off: round(surface.bindPoint(a).distanceTo(at), 3), level: round(surface.normal(a).y, 3), grip: round(surface.grip(a), 3) }
    })),
  }
}
