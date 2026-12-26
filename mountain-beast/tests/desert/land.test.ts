import { Vector3 } from 'three'
import { expect, it } from 'vitest'
import { LEGS, boneIndex } from '../../src/beast/field'
import { DEFAULT_TUNING } from '../../src/beast/motion'
import { OASES, PLOT, cactusIn, groundAt, groundHeights, palmsOf, shore } from '../../src/land'
import { Sim } from '../../src/sim'
import { TICK, makeBeast, random } from '../helpers'

it('has dunes worth the name, none of them where the beast sets its feet', () => {
  const h = groundHeights()
  expect(h.every(Number.isFinite)).toBe(true)
  expect(Math.max(...h.subarray(0, 60_000))).toBeGreaterThan(10)
  const { motion } = makeBeast({ pace: 20 })
  for (let i = 0; i < 60 * 160; i++) {
    motion.advance(TICK)
    for (const leg of LEGS) {
      const e = motion.world[boneIndex(`foot${leg.id}`)].elements
      expect(groundAt(e[12], e[14])).toBe(0)
      const c = cactusIn(Math.floor(e[12] / PLOT), Math.floor(e[14] / PLOT))
      if (c) expect(Math.hypot(c.x - e[12], c.z - e[14])).toBeGreaterThan(16)
    }
  }
})

it('keeps cacti out of the water and palms round it', () => {
  let cacti = 0
  for (let i = -90; i < 40; i++) for (let j = -60; j < 60; j++) {
    const c = cactusIn(i, j)
    if (!c) continue
    cacti++
    for (const o of OASES) expect(shore(o, c.x, c.z)).toBeGreaterThan(10)
  }
  expect(cacti).toBeGreaterThan(1000)
  for (const o of OASES) expect(palmsOf(o).length).toBeGreaterThan(15)
})

it('lets a runner go anywhere on foot without sinking in or getting stuck in a cactus', () => {
  const sim = new Sim({ ...DEFAULT_TUNING, pace: 0 }, random(1)), p = sim.player, next = random(8)
  sim.tremors.enabled = false
  let inside = 0
  for (let run = 0; run < 12; run++) {
    p.place(new Vector3(200 + 200 * next(), 30, -200 + 700 * next()))
    const yaw = next() * 6.28, from = new Vector3()
    for (let i = 0; i < 60 * 30; i++) {
      sim.step(TICK, { x: 0, y: 1, yaw, brace: false, jump: false })
      if (i === 240) from.copy(p.position)
      if (p.mode !== 'ground') continue
      expect(Math.abs(p.position.y - groundAt(p.position.x, p.position.z))).toBeLessThan(1e-6)
      const c = cactusIn(Math.floor(p.position.x / PLOT), Math.floor(p.position.z / PLOT))
      if (c && Math.hypot(c.x - p.position.x, c.z - p.position.z) < c.radius - 0.01) inside++
    }
    expect(p.position.distanceTo(from)).toBeGreaterThan(100)
  }
  expect(inside).toBe(0)
})
