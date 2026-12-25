import { expect, it } from 'vitest'
import { DEFAULT_TUNING } from '../src/beast/motion'
import { RouteBot } from '../src/player/bot'
import { Sim } from '../src/sim'
import { TICK, random } from './helpers'

it.each([0, 1, 2])('the wind carries a fallen player back up to cave %i', (highest) => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(4))
  sim.caves.list.slice(0, highest + 1).forEach((c) => (c.awake = c.gust.open = true))
  sim.caves.rescue.open = true
  sim.player.place(sim.bodyPoint(highest === 2 ? -130 : 130, 0, 40).setY(0))
  const bot = new RouteBot(sim)
  const cave = sim.surface.point(sim.caves.list[highest].anchor).y
  let seconds = 0
  while (seconds < 90 && !(sim.player.mode === 'beast' && sim.player.position.y > cave - 5)) {
    sim.step(TICK, bot.step(TICK))
    seconds += TICK
  }
  console.log(`back at ${sim.player.position.y.toFixed(0)} m after ${seconds.toFixed(0)} s`)
  expect(seconds).toBeLessThan(90)
})
