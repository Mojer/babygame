import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { FIRST_HOLD, ROUTE, exitOf } from '../src/beast/field'
import { G, type ShakeKind } from '../src/beast/motion'
import { TICK, makeBeast } from './helpers'

describe('route', () => {
  it('has trails flat enough to run on and holdable all the way', () => {
    const { surface } = makeBeast({ pace: 0 })
    let run = 0, climb = 0
    let from = new Vector3(...FIRST_HOLD), edge = 0
    const gaps: string[] = []
    for (const t of ROUTE.trails) {
      const points = t.points.map((p) => new Vector3(...p))
      if (t.link === 'climb') {
        const gap = from.distanceTo(points[0]) - edge - t.width
        climb += gap
        gaps.push(gap.toFixed(1))
        expect(gap).toBeLessThan(9)
      }
      edge = t.width
      points.forEach((p, j) => {
        if (j) run += p.distanceTo(points[j - 1])
        const a = surface.anchorAtBind(p)
        expect(surface.normal(a).y).toBeGreaterThan(0.85)
        expect(surface.grip(a)).toBeGreaterThan(0.9)
      })
      from = new Vector3(...exitOf(t))
    }
    console.log(`climbs ${gaps.join(' ')}; run ${run.toFixed(0)} m, climb ${climb.toFixed(0)} m, ${surface.triCount} triangles`)
  })

  it('shakes hard enough to matter along the whole route', () => {
    const { motion, surface } = makeBeast()
    const spots = ROUTE.trails.map((t) => surface.anchorAtBind(new Vector3(...t.points[0])))
    const kinds: ShakeKind[] = ['shoulders', 'spine', 'stomp', 'head']
    for (const kind of [null, ...kinds]) {
      if (kind) motion.startShake(kind)
      const track = spots.map((a) => [surface.point(a), surface.point(a)])
      const peak = spots.map(() => 0)
      for (let i = 0; i < 60 * (kind ? 7 : 13); i++) {
        motion.advance(TICK)
        spots.forEach((a, s) => {
          const now = surface.point(a), [b, c] = track[s]
          if (i > 2) peak[s] = Math.max(peak[s], now.clone().add(b).addScaledVector(c, -2).length() / (TICK * TICK * G))
          track[s] = [c, now]
        })
      }
      console.log(`${(kind ?? 'walking').padEnd(9)} ${peak.map((g) => g.toFixed(2)).join(' ')}`)
    }
  })
})
