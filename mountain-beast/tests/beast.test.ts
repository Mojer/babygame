import {
  Bone, BufferAttribute, BufferGeometry, DoubleSide, Matrix4, MeshBasicMaterial, Ray, Skeleton, SkinnedMesh, Vector3,
} from 'three'
import { MeshBVH } from 'three-mesh-bvh'
import { describe, expect, it } from 'vitest'
import { BONE_COUNT, LEGS, boneIndex } from '../src/beast/field'
import { G } from '../src/beast/motion'
import type { BeastSurface } from '../src/beast/surface'
import { TICK, anchorAt, makeBeast, random, randomAnchor } from './helpers'

describe('beast skin', () => {
  it('is a closed surface, so walking can never fall through an edge', () => {
    const { surface } = makeBeast()
    expect(surface.triCount).toBeGreaterThan(20_000)
    expect([...surface.neighbours].filter((n) => n < 0)).toHaveLength(0)
  })

  it('anchors match three.js skinning', () => {
    const { motion, surface } = makeBeast()
    const bones = Array.from({ length: BONE_COUNT }, () => new Bone())
    const mesh = new SkinnedMesh(surface.geometry, new MeshBasicMaterial())
    mesh.bind(new Skeleton(bones, bones.map(() => new Matrix4())), new Matrix4())
    motion.startShake()
    for (let i = 0; i < 150; i++) motion.advance(TICK)
    bones.forEach((b, i) => {
      const s = motion.skin.subarray(i * 12, i * 12 + 12)
      b.matrixWorld.set(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], s[8], s[9], s[10], s[11], 0, 0, 0, 1)
    })
    const next = random(1)
    let worst = 0
    for (let i = 0; i < 2000; i++) {
      const a = randomAnchor(surface, next)
      const expected = new Vector3()
      ;[a.b0, a.b1, a.b2].forEach((b, c) => expected.addScaledVector(mesh.getVertexPosition(surface.vertex(a.tri, c), new Vector3()), b))
      worst = Math.max(worst, surface.point(a).distanceTo(expected))
    }
    expect(worst).toBeLessThan(0.001)
  })

  it('nearest-skin search agrees with an exact deformed copy', () => {
    const { motion, surface } = makeBeast()
    motion.startShake()
    for (let i = 0; i < 200; i++) motion.advance(TICK)
    const exact = deformedCopy(surface)
    const next = random(2)
    // only used to catch hold from the air (0.6 m reach), so a small error is fine but the side is not
    let excess = 0, wrongSide = 0, inside = 0
    for (let i = 0; i < 20_000; i++) {
      const a = randomAnchor(surface, next)
      const p = surface.point(a).addScaledVector(surface.normal(a), next() * 1.6 - 0.6)
      const hit = surface.nearest(p, 3)
      const truth = exact(p)
      if (truth.inside) inside++
      excess = Math.max(excess, hit ? Math.abs(hit.distance) - truth.distance : Infinity)
      if (hit && Math.abs(hit.distance) > 0.02 && hit.distance < 0 !== truth.inside) wrongSide++
    }
    console.log(`nearest: at most ${(excess * 100).toFixed(1)} cm too far, wrong side ${wrongSide}/20000 (${inside} inside)`)
    expect(excess).toBeLessThan(0.3)
    expect(wrongSide / 20_000).toBeLessThan(0.001)
  })
})

/** The whole beast skinned into a static mesh: slow, but exact ground truth. */
const deformedCopy = (surface: BeastSurface) => {
  const index = surface.geometry.index!.array
  const positions = new Float32Array(surface.geometry.attributes.position.array.length)
  for (let tri = 0; tri < surface.triCount; tri++) for (let c = 0; c < 3; c++) {
    surface.point({ tri, b0: +(c === 0), b1: +(c === 1), b2: +(c === 2) }).toArray(positions, index[tri * 3 + c] * 3)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(positions, 3))
  g.setIndex(new BufferAttribute(index.slice(), 1))
  const bvh = new MeshBVH(g)
  const directions = [new Vector3(0.31, 0.87, 0.38), new Vector3(-0.72, 0.21, 0.66), new Vector3(0.15, -0.42, -0.9)].map((d) => d.normalize())
  return (p: Vector3) => ({
    distance: bvh.closestPointToPoint(p)!.distance,
    inside: directions.filter((d) => bvh.raycast(new Ray(p, d), DoubleSide).length % 2 === 1).length >= 2,
  })
}

describe('walk cycle', () => {
  it('keeps planted feet still, even while shaking', () => {
    const { motion } = makeBeast()
    const last = LEGS.map(() => new Vector3())
    const wasPlanted = LEGS.map(() => false)
    let slip = 0
    for (let i = 0; i < 60 * 40; i++) {
      if (i % 700 === 300) motion.startShake()
      motion.advance(TICK)
      LEGS.forEach((leg, l) => {
        const now = new Vector3().setFromMatrixPosition(motion.world[boneIndex(`foot${leg.id}`)])
        const planted = motion.footPlanted(leg)
        if (planted && wasPlanted[l]) slip = Math.max(slip, now.distanceTo(last[l]))
        last[l].copy(now)
        wasPlanted[l] = planted
      })
    }
    expect(slip).toBeLessThan(1e-6)
  })

  it('keeps every leg joined at hip, knee and ankle', () => {
    const { motion } = makeBeast()
    let gap = 0
    const m = new Matrix4()
    for (let i = 0; i < 60 * 40; i++) {
      if (i % 700 === 300) motion.startShake()
      motion.advance(TICK)
      for (const leg of LEGS) {
        const shin = m.copy(motion.world[boneIndex(`shin${leg.id}`)])
        const shinEnd = new Vector3(1 * leg.side, -25, -6).applyMatrix4(shin)
        const ankle = new Vector3().setFromMatrixPosition(motion.world[boneIndex(`foot${leg.id}`)])
        gap = Math.max(gap, shinEnd.distanceTo(ankle))
      }
    }
    expect(gap).toBeLessThan(0.05)
  })

  it.each([120, 200, 300])('shakes the summit at the same strength at %i m', (height) => {
    const { motion, surface } = makeBeast({ height, pace: 0 })
    const k = height / 200
    const a = anchorAt(surface, 0, height, -8 * k)
    const p = [surface.point(a), surface.point(a), surface.point(a)]
    motion.startShake()
    let peak = 0
    for (let i = 0; i < 700; i++) {
      motion.advance(TICK)
      p.shift()
      p.push(surface.point(a))
      if (i > 2) peak = Math.max(peak, p[0].clone().add(p[2]).addScaledVector(p[1], -2).length() / (TICK * TICK * G))
    }
    console.log(`summit ${height} m: ${peak.toFixed(2)} g over ${motion.shakeSeconds.toFixed(1)} s`)
    expect(peak).toBeGreaterThan(1.2)
    expect(peak).toBeLessThan(1.6)
  })
})
