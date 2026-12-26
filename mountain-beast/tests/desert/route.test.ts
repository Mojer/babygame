import { Matrix4, Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { FIRST_HOLD, LEGS, ROUTE, SUMMIT, boneIndex, exitOf, legJoints } from '../../src/beast/field'
import { DEFAULT_TUNING, G, type ShakeKind } from '../../src/beast/motion'
import { RouteBot } from '../../src/player/bot'
import { Sim } from '../../src/sim'
import { TICK, makeBeast, random } from '../helpers'

describe('horned beast', () => {
  it('is a closed surface as tall as the elk', () => {
    const { surface } = makeBeast()
    expect([...surface.neighbours].filter((n) => n < 0)).toHaveLength(0)
    surface.geometry.computeBoundingBox()
    expect(surface.geometry.boundingBox!.max.y).toBeGreaterThan(198)
    expect(surface.geometry.boundingBox!.max.y).toBeLessThan(202)
  })

  it('keeps every leg joined at the ankle', () => {
    const { motion } = makeBeast()
    let gap = 0
    const m = new Matrix4()
    for (let i = 0; i < 60 * 40; i++) {
      if (i % 700 === 300) motion.startShake()
      motion.advance(TICK)
      for (const leg of LEGS) {
        const { knee, ankle } = legJoints(leg)
        const end = new Vector3(ankle[0] - knee[0], ankle[1] - knee[1], ankle[2] - knee[2]).applyMatrix4(m.copy(motion.world[boneIndex(`shin${leg.id}`)]))
        gap = Math.max(gap, end.distanceTo(new Vector3().setFromMatrixPosition(motion.world[boneIndex(`foot${leg.id}`)])))
      }
    }
    expect(gap).toBeLessThan(0.05)
  })
})

describe('way up the horn', () => {
  it('has trails flat enough to run on, holdable all the way, never further apart than a climb', () => {
    const { surface } = makeBeast({ pace: 0 })
    let from = new Vector3(...FIRST_HOLD), edge = 0
    const gaps: string[] = [], bad: string[] = []
    ROUTE.trails.forEach((t, i) => {
      const points = t.points.map((p) => new Vector3(...p))
      const gap = from.distanceTo(points[0]) - edge - t.width
      if (t.link === 'climb') {
        gaps.push(gap.toFixed(1))
        if (gap >= 9) bad.push(`climb to ${i} ${t.name}: ${gap.toFixed(1)} m`)
      }
      edge = t.width
      points.forEach((p, j) => {
        const a = surface.anchorAtBind(p), level = surface.normal(a).y, grip = surface.grip(a), off = surface.bindPoint(a).distanceTo(p)
        if (level < 0.85 || grip < 0.9 || off > 1.5) bad.push(`${i}.${j} ${t.name} y ${p.y.toFixed(0)}: level ${level.toFixed(2)} grip ${grip.toFixed(2)} off ${off.toFixed(1)}`)
      })
      from = new Vector3(...exitOf(t))
    })
    gaps.push((from.distanceTo(new Vector3(...SUMMIT)) - edge).toFixed(1))
    console.log(`climbs ${gaps.join(' ')}; ${surface.triCount} triangles`)
    expect(bad).toEqual([])
  })

  it('shakes no harder above the legs than the elk does at its summit', () => {
    const { motion, surface } = makeBeast()
    const spots = [...ROUTE.trails.filter((t) => t.points[0][1] > 60).map((t) => t.points[0]), SUMMIT].map((p) => surface.anchorAtBind(new Vector3(...p)))
    let worst = 0
    for (const kind of [null, 'shoulders', 'spine', 'stomp', 'head'] as (ShakeKind | null)[]) {
      if (kind) motion.startShake(kind)
      const track = spots.map((a) => [surface.point(a), surface.point(a)]), peak = spots.map(() => 0)
      for (let i = 0; i < 60 * (kind ? 7 : 13); i++) {
        motion.advance(TICK)
        spots.forEach((a, s) => {
          const now = surface.point(a), [b, c] = track[s]
          if (i > 2) peak[s] = Math.max(peak[s], now.clone().add(b).addScaledVector(c, -2).length() / (TICK * TICK * G))
          track[s] = [c, now]
        })
      }
      worst = Math.max(worst, ...peak)
      console.log(`${(kind ?? 'walking').padEnd(9)} ${peak.map((g) => g.toFixed(2)).join(' ')}`)
    }
    expect(worst).toBeLessThan(1.6)
  })
})

it('can be begun from beside the foot, wherever that is in its stride', () => {
  const took: string[] = []
  for (let k = 0; k < 8; k++) {
    const sim = new Sim({ ...DEFAULT_TUNING }, random(k + 1))
    for (let i = 0; i < k * 60; i++) sim.step(TICK, { x: 0, y: 0, yaw: 0, brace: false, jump: false })
    sim.player.place(sim.bodyPoint(70, 0, -20).setY(0))
    const bot = new RouteBot(sim)
    let seconds = 0
    while (seconds < 240 && !sim.caves.list[0].awake) {
      sim.step(TICK, bot.step(TICK))
      seconds += TICK
    }
    took.push(`${seconds.toFixed(0)} s, ${sim.player.falls} falls`)
    expect(seconds).toBeLessThan(240)
  }
  console.log(took.join('; '))
})
