import { Vector3 } from 'three'
import { expect, it } from 'vitest'
import { DEFAULT_TUNING } from '../../src/beast/motion'
import { RouteBot, WanderBot } from '../../src/player/bot'
import { Player } from '../../src/player/player'
import { Sim } from '../../src/sim'
import { TICK, makeBeast, random } from '../helpers'

it.each([0, 1, 2])('the wind carries a fallen player back up to cave %i', (highest) => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(4))
  sim.caves.list.slice(0, highest + 1).forEach((c) => (c.awake = c.gust.open = true))
  sim.caves.rescue.open = true
  sim.player.place(sim.bodyPoint(110, 0, 60).setY(0))
  const bot = new RouteBot(sim), cave = sim.surface.point(sim.caves.list[highest].anchor).y
  let seconds = 0
  while (seconds < 90 && !(sim.player.mode === 'beast' && sim.player.position.y > cave - 5)) {
    sim.step(TICK, bot.step(TICK))
    seconds += TICK
  }
  console.log(`back at ${sim.player.position.y.toFixed(0)} m after ${seconds.toFixed(0)} s`)
  expect(seconds).toBeLessThan(90)
})

it.each([true, false])('the seal is finished only by holding on through the last shake (brace: %s)', (hold) => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(2))
  sim.tremors.enabled = false
  sim.player.place(sim.summit().add(new Vector3(0, 1, 0)))
  for (let i = 0; i < 60 * 20 && !sim.finished && !sim.player.falls; i++) {
    sim.step(TICK, { x: 0, y: 0, yaw: 0, jump: false, brace: hold || sim.tremors.state === 'calm' })
  }
  expect(sim.finished).toBe(hold)
  expect(sim.player.falls).toBe(hold ? 0 : 1)
})

it.each([1, 2, 3])('survives 5 minutes of random climbing without sinking in or slipping through (seed %i)', (seed) => {
  const { motion, surface } = makeBeast()
  const player = new Player(motion, surface)
  player.rules = false
  player.place(new Vector3(0, 145, 25 * (seed - 2) - 15).applyMatrix4(motion.bodyFrame(motion.phase)))
  const bot = new WanderBot(random(seed))
  let detached = 0, buried = 0, checks = 0
  for (let i = 0; i < 60 * 300; i++) {
    if (i % (60 * 9) === 0) motion.startShake()
    const was = player.mode === 'beast' && player.position.y > 3
    player.beforeBeast()
    motion.advance(TICK)
    player.step(TICK, bot.next(TICK))
    if (was && player.mode !== 'beast') detached++
    if (player.mode !== 'beast' || i % 6) continue
    checks++
    const body = player.climbing ? player.position.clone().addScaledVector(player.normal, 0.35) : player.position.clone().add(new Vector3(0, 0.9, 0))
    const near = surface.nearest(body, 3)
    if (near && near.distance < 0) buried++
  }
  console.log(`seed ${seed}: buried ${buried}/${checks}`)
  expect(detached).toBe(0)
  expect(buried / checks).toBeLessThan(0.002)
})

it('careless play by the rules never ends up inside the beast', () => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(1))
  const next = random(51), bot = new WanderBot(next, true)
  sim.caves.list.forEach((c) => (c.awake = c.gust.open = true))
  let deepest = 0
  for (let i = 0; i < 60 * 240; i++) {
    if (i % (60 * 24) === 0) sim.player.place(sim.surface.point(sim.caves.list[Math.floor(next() * 3)].anchor).add(new Vector3(0, 2, 0)))
    sim.step(TICK, { ...bot.next(TICK), glide: Math.floor(i / 90) % 2 === 0 })
    if (sim.player.mode !== 'air') continue
    const near = sim.surface.nearest(sim.player.position.clone().add(new Vector3(0, 1, 0)), 6)
    if (near) deepest = Math.min(deepest, near.distance)
  }
  expect(deepest).toBeGreaterThan(-0.5)
})
