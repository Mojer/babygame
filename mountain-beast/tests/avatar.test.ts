import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { Avatar } from '../src/player/avatar'
import { WanderBot } from '../src/player/bot'
import { Player } from '../src/player/player'
import { TICK, makeBeast, random, randomAnchor } from './helpers'

const setup = (seed: number, jumps: boolean) => {
  const { motion, surface } = makeBeast()
  const player = new Player(motion, surface)
  player.rules = false
  const avatar = new Avatar(player, surface)
  const bot = new WanderBot(random(seed), jumps)
  const tick = () => {
    player.beforeBeast()
    motion.advance(TICK)
    player.step(TICK, bot.next(TICK))
    avatar.step(TICK)
  }
  return { motion, surface, player, avatar, tick }
}

describe('avatar', () => {
  it('stays whole through climbing, shaking, jumping and teleports', () => {
    const { motion, player, avatar, tick } = setup(4, true)
    let farthest = 0
    for (let i = 0; i < 60 * 240; i++) {
      if (i % (60 * 20) === 0) {
        player.place(new Vector3([0, 40, -8, 0][(i / 1200) % 4], 210, [-8, 30, -60, 120][(i / 1200) % 4]).applyMatrix4(motion.bodyFrame(motion.phase)))
        avatar.reset()
      }
      if (i % 540 === 0) motion.startShake()
      tick()
      const reach = avatar.chest.distanceTo(player.position)
      if (!Number.isFinite(reach)) throw new Error(`avatar broke at tick ${i}, mode ${player.mode}, climbing ${player.climbing}`)
      farthest = Math.max(farthest, reach)
    }
    console.log(`chest at most ${farthest.toFixed(2)} m from the contact point`)
    expect(farthest).toBeLessThan(2.2)
  })

  it('swings visibly in a shake, and much less when bracing', () => {
    const lagWhen = (brace: boolean): number => {
      const { motion, surface } = makeBeast({ pace: 0 })
      const player = new Player(motion, surface)
      player.rules = false
      const avatar = new Avatar(player, surface)
      const next = random(3)
      let wall = randomAnchor(surface, next)
      while (surface.point(wall).y < 170 || Math.abs(surface.normal(wall).y) > 0.25) wall = randomAnchor(surface, next)
      player.place(surface.point(wall).addScaledVector(surface.normal(wall), 0.3).add(new Vector3(0, -1, 0)))
      const steady = new Vector3()
      let swing = 0
      for (let i = 0; i < 60 * 14; i++) {
        if (i === 60 * 6) motion.startShake()
        player.beforeBeast()
        motion.advance(TICK)
        player.step(TICK, { x: 0, y: 0, yaw: -Math.PI / 2, brace, jump: false })
        avatar.step(TICK)
        const offset = avatar.pelvis.clone().sub(player.position)
        if (i === 60 * 6) steady.copy(offset)
        if (i > 60 * 6) swing = Math.max(swing, offset.distanceTo(steady))
      }
      expect(player.climbing).toBe(true)
      return swing
    }
    const loose = lagWhen(false), braced = lagWhen(true)
    console.log(`hips swing ${loose.toFixed(2)} m loose, ${braced.toFixed(2)} m braced`)
    expect(loose).toBeGreaterThan(0.3)
    expect(braced).toBeLessThan(loose * 0.5)
  })
})
