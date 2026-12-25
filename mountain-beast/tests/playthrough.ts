import { expect, it } from 'vitest'
import { DEFAULT_TUNING } from '../src/beast/motion'
import { RouteBot } from '../src/player/bot'
import { Sim } from '../src/sim'
import { TICK, random } from './helpers'

/** One file per seed, so vitest plays them at the same time. */
export const playthrough = (seed: number): void => {
  it(`can be finished by the rules, from the plains to the seal (seed ${seed})`, () => {
    const sim = new Sim({ ...DEFAULT_TUNING }, random(seed))
    sim.player.place(sim.bodyPoint(120, 0, 200).setY(0))
    const bot = new RouteBot(sim)
    let highest = 0, report = 0
    const reached: string[] = []
    while (sim.seconds < 1200 && !sim.finished) {
      sim.step(TICK, bot.step(TICK))
      highest = Math.max(highest, sim.player.position.y)
      if (highest > report + 25) reached.push(`${(report += 25)}m@${sim.seconds.toFixed(0)}s`)
    }
    console.log(`seed ${seed}: ${sim.finished ? 'finished' : 'FAILED'} in ${sim.seconds.toFixed(0)} s, ${sim.player.falls} falls, highest ${highest.toFixed(0)} m; ${reached.join(' ')}`)
    console.log(`  lowest stamina per climb: ${bot.tightest.map((s) => s.toFixed(0)).join(' ')}`)
    if (bot.log.length) console.log(`  ${bot.log.slice(0, 8).join('\n  ')}`)
    expect(sim.finished).toBe(true)
  }, 30_000)
}
