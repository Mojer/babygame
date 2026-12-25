import { Vector3 } from 'three'
import { expect, it } from 'vitest'
import { DEFAULT_TUNING } from '../src/beast/motion'
import { WanderBot } from '../src/player/bot'
import type { Controls } from '../src/player/player'
import { Sim } from '../src/sim'
import { TICK, random, randomAnchor } from './helpers'

const IDLE: Controls = { x: 0, y: 0, yaw: 0, brace: false, jump: false, glide: false }

it('bare rock cannot be held, moss can', () => {
  const sim = new Sim({ ...DEFAULT_TUNING, pace: 0 }, random(1))
  sim.tremors.enabled = false
  const next = random(6)
  const held = { rock: 0, moss: 0 }
  for (const kind of ['rock', 'moss'] as const) for (let run = 0; run < 25; run++) {
    let a = randomAnchor(sim.surface, next)
    const fits = () => {
      const grip = sim.surface.grip(a), slope = sim.surface.normal(a).y
      return sim.surface.point(a).y > 20 && Math.abs(slope) < 0.3 && (kind === 'rock' ? grip < 0.05 : grip > 0.95)
    }
    while (!fits()) a = randomAnchor(sim.surface, next)
    sim.player.place(sim.surface.point(a).addScaledVector(sim.surface.normal(a), 0.3).add(new Vector3(0, -1, 0)))
    for (let i = 0; i < 6; i++) sim.step(TICK, IDLE)
    if (sim.player.climbing) held[kind]++
  }
  expect(held).toEqual({ rock: 0, moss: 25 })
})

it.each([true, false])('the seal is finished only by holding on through the last shake (brace: %s)', (hold) => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(2))
  sim.tremors.enabled = false
  sim.player.place(sim.summit().add(new Vector3(0, 1, 0)))
  for (let i = 0; i < 60 * 20 && !sim.finished && !sim.player.falls; i++) {
    sim.step(TICK, { ...IDLE, brace: hold || sim.tremors.state === 'calm' })
  }
  expect(sim.finished).toBe(hold)
  expect(sim.player.falls).toBe(hold ? 0 : 1)
})

it.each([1, 2])('careless play by the rules never ends up inside the beast (seed %i)', (seed) => {
  const sim = new Sim({ ...DEFAULT_TUNING }, random(seed))
  const next = random(seed + 50), bot = new WanderBot(next, true)
  sim.caves.list.forEach((c) => (c.awake = c.gust.open = true))
  let deepest = 0, modes = { ground: 0, air: 0, beast: 0 }
  for (let i = 0; i < 60 * 240; i++) {
    if (i % (60 * 24) === 0) sim.player.place(sim.surface.point(sim.caves.list[Math.floor(next() * 3)].anchor).add(new Vector3(0, 2, 0)))
    const c = bot.next(TICK)
    sim.step(TICK, { ...c, glide: Math.floor(i / 90) % 2 === 0 })
    modes[sim.player.mode]++
    expect(Number.isFinite(sim.player.position.lengthSq())).toBe(true)
    if (sim.player.mode !== 'air') continue
    const near = sim.surface.nearest(sim.player.position.clone().add(new Vector3(0, 1, 0)), 6)
    if (near) deepest = Math.min(deepest, near.distance)
  }
  console.log(`seed ${seed}: deepest ${deepest.toFixed(2)} m, ${sim.player.falls} falls`, modes)
  expect(deepest).toBeGreaterThan(-0.5)
})
