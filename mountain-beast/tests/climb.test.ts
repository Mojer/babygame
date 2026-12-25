import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { SummitBot, WanderBot } from '../src/player/bot'
import { Player, WALK_SPEED } from '../src/player/player'
import { TICK, anchorAt, makeBeast, random, randomAnchor } from './helpers'

const summitOf = (b: ReturnType<typeof makeBeast>) => {
  const k = b.motion.scale
  const a = anchorAt(b.surface, 0, 200 * k, -8 * k)
  return () => b.surface.point(a)
}

describe('climbing', () => {
  it.each([1, 2, 3])('survives 5 minutes of random climbing on a walking, shaking beast (seed %i)', (seed) => {
    const beast = makeBeast()
    const { motion, surface } = beast
    const player = new Player(motion, surface)
    player.rules = false
    player.place(new Vector3(30, 150, 20))
    const bot = new WanderBot(random(seed))
    let detached = 0, landed = false, worstJump = 0, buried = 0, checks = 0
    const last = new Vector3()

    for (let i = 0; i < 60 * 300; i++) {
      if (i % (60 * 9) === 0) motion.startShake()
      const wasOnBeast = player.mode === 'beast' && player.position.y > 3
      player.beforeBeast()
      last.copy(player.anchor ? surface.point(player.anchor) : player.position)
      motion.advance(TICK)
      const carried = player.anchor ? surface.point(player.anchor).clone() : last
      player.step(TICK, bot.next(TICK))
      if (player.mode === 'beast') {
        landed = true
        if (wasOnBeast) worstJump = Math.max(worstJump, player.position.distanceTo(carried))
        if (i % 6 === 0) {
          checks++
          const body = player.climbing ? player.position.clone().addScaledVector(player.normal, 0.35) : player.position.clone().add(new Vector3(0, 0.9, 0))
          const near = surface.nearest(body, 3)
          if (near && near.distance < 0) buried++
        }
      } else if (landed && wasOnBeast) detached++
      expect(Number.isFinite(player.position.lengthSq())).toBe(true)
    }
    console.log(`seed ${seed}: buried ${buried}/${checks}, largest hop ${worstJump.toFixed(3)} m`)
    expect(landed).toBe(true)
    expect(detached).toBe(0)
    expect(worstJump).toBeLessThan(1.1)
    expect(buried / checks).toBeLessThan(0.002)
  })

  it('holds on wherever it starts: belly, legs, head, horns', () => {
    const { motion, surface } = makeBeast()
    const next = random(11)
    let detached = 0, lowest = Infinity, hangs = 0
    for (let run = 0; run < 40; run++) {
      const player = new Player(motion, surface)
      player.rules = false
      let start = randomAnchor(surface, next)
      while (surface.point(start).y < 12) start = randomAnchor(surface, next)
      player.place(surface.point(start).addScaledVector(surface.normal(start), 0.3).add(new Vector3(0, -1, 0)))
      const bot = new WanderBot(next)
      for (let i = 0; i < 60 * 20; i++) {
        if (i === 300) motion.startShake()
        const before = player.mode === 'beast' && player.position.y > 3
        player.beforeBeast()
        motion.advance(TICK)
        player.step(TICK, bot.next(TICK))
        if (before && player.mode !== 'beast') detached++
        if (player.mode === 'beast') {
          lowest = Math.min(lowest, player.normal.y)
          if (player.normal.y < -0.5) hangs++
        }
      }
    }
    console.log(`steepest overhang ${lowest.toFixed(2)}, ${(hangs * TICK).toFixed(0)} s hanging under it`)
    expect(detached).toBe(0)
    expect(lowest).toBeLessThan(-0.8)
  })

  it('lands on the back from any height without passing through', () => {
    const { motion, surface } = makeBeast()
    const next = random(9)
    for (let i = 0; i < 60; i++) {
      const player = new Player(motion, surface)
      player.rules = false
      const start = new Vector3((next() - 0.5) * 60, 230 + next() * 300, -110 + next() * 170).applyMatrix4(motion.bodyFrame(motion.phase))
      player.place(start)
      if (i % 10 === 0) motion.startShake()
      for (let t = 0; t < 60 * 20 && player.mode === 'air'; t++) {
        player.beforeBeast()
        motion.advance(TICK)
        player.step(TICK, { x: 0, y: 0, yaw: 0, brace: false, jump: false })
      }
      expect(player.mode).toBe('beast')
      expect(player.position.y).toBeGreaterThan(40)
    }
  })

  it('jumping around never tunnels inside the beast', () => {
    const { motion, surface } = makeBeast()
    const player = new Player(motion, surface)
    player.rules = false
    player.place(new Vector3(20, 160, 30))
    const bot = new WanderBot(random(5), true)
    let deepest = 0
    for (let i = 0; i < 60 * 300; i++) {
      if (i % (60 * 9) === 0) motion.startShake()
      player.beforeBeast()
      motion.advance(TICK)
      player.step(TICK, bot.next(TICK))
      if (player.mode === 'beast') continue
      const near = surface.nearest(player.position.clone().add(new Vector3(0, 1, 0)), 6)
      if (near) deepest = Math.min(deepest, near.distance)
    }
    expect(deepest).toBeGreaterThan(-0.3)
  })

  it('can go from the grass to the summit', () => {
    const beast = makeBeast()
    const { motion, surface } = beast
    const player = new Player(motion, surface)
    player.rules = false
    player.place(new Vector3(80, 0, 90))
    const summit = summitOf(beast)
    const bot = new SummitBot(player, surface, summit)
    let seconds = 0, climbing = 0, walking = 0
    while (seconds < 1200 && player.position.distanceTo(summit()) > 6) {
      player.beforeBeast()
      motion.advance(TICK)
      player.step(TICK, bot.next())
      seconds += TICK
      if (player.mode === 'beast') player.climbing ? (climbing += TICK) : (walking += TICK)
    }
    console.log(`summit in ${seconds.toFixed(0)} s: climbing ${climbing.toFixed(0)} s, walking ${walking.toFixed(0)} s (≈${(walking * WALK_SPEED).toFixed(0)} m)`)
    expect(player.position.distanceTo(summit())).toBeLessThan(6.1)
  })
})
