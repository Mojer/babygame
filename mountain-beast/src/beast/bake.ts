import { BufferAttribute, BufferGeometry, DoubleSide, Ray, Vector3 } from 'three'
import { MeshBVH } from 'three-mesh-bvh'
import { ROUTE, field, gripAt, noise3, smoothstep, weightsAt } from './field'
import { buildMesh, type RawMesh } from './mesher'
import { hash } from './sdf'
import { BUSH, FIR, PINE, SNAG, type Shape } from './shape'

export interface BakeOptions {
  /** Edges are halved while their middle lies further off the true surface than this share of their length. */
  tolerance: number
  /** Edges shorter than this are left alone. */
  finest: number
  passes: number
  rays: number
}

export const DESKTOP: BakeOptions = { tolerance: 0.13, finest: 1.5, passes: 2, rays: 24 }

/** Everything within this many metres of the route stays exactly as M1 left it. */
const HANDS_OFF = 5

export const bakeShape = (options: BakeOptions = DESKTOP, log: (line: string) => void = () => {}): Shape => {
  const raw = buildMesh()
  log(`2 m mesh: ${raw.index.length / 3} triangles`)
  const mesh = refine(raw, options, log)
  const count = mesh.positions.length / 3
  const shape: Shape = {
    position: mesh.positions, index: mesh.index,
    skinIndex: new Uint8Array(count * 4), skinWeight: new Float32Array(count * 4),
    grip: new Float32Array(count), open: new Float32Array(count), trees: new Float32Array(0),
  }
  const bones = [0, 0, 0, 0], weights = [0, 0, 0, 0]
  for (let i = 0; i < count; i++) {
    const x = mesh.positions[i * 3], y = mesh.positions[i * 3 + 1], z = mesh.positions[i * 3 + 2]
    weightsAt(x, y, z, bones, weights)
    shape.skinIndex.set(bones, i * 4)
    shape.skinWeight.set(weights, i * 4)
    shape.grip[i] = gripAt(x, y, z)
  }
  log('weights done')
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(mesh.positions, 3))
  g.setIndex(new BufferAttribute(mesh.index.slice(), 1))
  g.computeVertexNormals()
  const normal = g.attributes.normal.array as Float32Array
  shape.open = openness(g, options.rays, 90, 60)
  log('light done')
  shape.trees = plant(mesh.positions, normal, shape.grip)
  log(`${shape.trees.length / 4} trees`)
  return shape
}

/** Moves a point onto the skin along the steepest way down the field. */
const settle = (p: number[], reach: number): void => {
  const e = 0.12, [x0, y0, z0] = p
  let f = field(x0, y0, z0)
  if (Math.abs(f) < 0.004) return
  const gx = (field(x0 + e, y0, z0) - f) / e, gy = (field(x0, y0 + e, z0) - f) / e, gz = (field(x0, y0, z0 + e) - f) / e
  const steep = Math.max(0.2, gx * gx + gy * gy + gz * gz)
  for (let i = 0; i < 3 && Math.abs(f) > 0.01; i++) {
    if (i) f = field(p[0], p[1], p[2])
    p[0] -= (gx * f) / steep
    p[1] -= (gy * f) / steep
    p[2] -= (gz * f) / steep
  }
  const dx = p[0] - x0, dy = p[1] - y0, dz = p[2] - z0, moved = Math.hypot(dx, dy, dz)
  if (moved <= reach) return
  p[0] = x0 + (dx * reach) / moved
  p[1] = y0 + (dy * reach) / moved
  p[2] = z0 + (dz * reach) / moved
}

/** Splits edges wherever flat triangles miss the sculpture. Splits are shared, so the skin stays closed. */
const refine = (raw: RawMesh, { tolerance, finest, passes }: BakeOptions, log: (line: string) => void): RawMesh => {
  const position = Array.from(raw.positions)
  let index = Array.from(raw.index)
  const fixed: boolean[] = []
  const isFixed = (v: number): boolean =>
    (fixed[v] ??= position[v * 3 + 1] < 0.6 || ROUTE.near(position[v * 3], position[v * 3 + 1], position[v * 3 + 2], HANDS_OFF) > 0)
  const relax = () => smooth(position, index, isFixed)

  relax()
  for (let pass = 0; pass < passes; pass++) {
    const N = position.length / 3 + 1
    const middle = new Map<number, number>()
    const split = (a: number, b: number): number => {
      const key = a < b ? a * N + b : b * N + a
      const known = middle.get(key)
      if (known !== undefined) return known
      const A = a * 3, B = b * 3
      const length = Math.hypot(position[A] - position[B], position[A + 1] - position[B + 1], position[A + 2] - position[B + 2])
      let made = -1
      if (length > finest && !(isFixed(a) && isFixed(b))) {
        const m = [(position[A] + position[B]) / 2, (position[A + 1] + position[B + 1]) / 2, (position[A + 2] + position[B + 2]) / 2]
        const p = m.slice()
        settle(p, length * 0.35)
        if (Math.hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]) > length * tolerance) {
          made = position.length / 3
          position.push(p[0], p[1], p[2])
        }
      }
      middle.set(key, made)
      return made
    }
    const next: number[] = []
    for (let t = 0; t < index.length; t += 3) {
      const v = [index[t], index[t + 1], index[t + 2]]
      const m = [split(v[0], v[1]), split(v[1], v[2]), split(v[2], v[0])]
      const cuts = m.filter((e) => e >= 0).length
      if (cuts === 0) next.push(...v)
      else if (cuts === 3) next.push(v[0], m[0], m[2], m[0], v[1], m[1], m[2], m[1], v[2], m[0], m[1], m[2])
      else if (cuts === 1) {
        const i = m.findIndex((e) => e >= 0), a = v[i], b = v[(i + 1) % 3], c = v[(i + 2) % 3]
        next.push(a, m[i], c, m[i], b, c)
      } else {
        // the corner between the two cuts comes off, the rest is a quad
        const i = m.findIndex((e) => e < 0), a = v[i], b = v[(i + 1) % 3], c = v[(i + 2) % 3]
        const bc = m[(i + 1) % 3], ca = m[(i + 2) % 3]
        next.push(ca, bc, c)
        if (gap(position, a, bc) < gap(position, b, ca)) next.push(a, b, bc, a, bc, ca)
        else next.push(a, b, ca, b, bc, ca)
      }
    }
    index = next
    relax()
    log(`pass ${pass + 1}: ${index.length / 3} triangles`)
  }
  unfold(position, index, isFixed, log)
  return { positions: new Float32Array(position), index: new Uint32Array(index) }
}

/**
 * Opens the places where triangles have slid over each other in sharp corners, clefts too narrow
 * for a body and notches too low for a head. A fold shows as a black slit, and its back faces
 * turn inside and outside around for whoever climbs there.
 */
const unfold = (position: number[], index: number[], isFixed: (v: number) => boolean, log: (line: string) => void): void => {
  const N = position.length / 3
  const around: Set<number>[] = Array.from({ length: N }, () => new Set())
  const faces: number[][] = Array.from({ length: N }, () => [])
  const across = new Map<number, number>()
  const every: number[] = []
  for (let t = 0; t < index.length; t += 3) {
    every.push(t)
    for (let c = 0; c < 3; c++) {
      const v = index[t + c], next = index[t + ((c + 1) % 3)]
      around[v].add(next).add(index[t + ((c + 2) % 3)])
      faces[v].push(t)
      across.set(v * N + next, t)
    }
  }
  // normals as long as their triangles are large, by triangle and by corner
  const face = new Float64Array(index.length), corner = new Float64Array(position.length)
  const dot = (a: Float64Array, i: number, b: Float64Array, j: number) => a[i] * b[j] + a[i + 1] * b[j + 1] + a[i + 2] * b[j + 2]
  const cosine = (a: Float64Array, i: number, b: Float64Array, j: number) => dot(a, i, b, j) / (Math.sqrt(dot(a, i, a, i) * dot(b, j, b, j)) || 1)
  /** How far one corner lies out along a normal, seen from another. */
  const rise = (to: number, from: number, n: Float64Array, i: number) =>
    (position[to * 3] - position[from * 3]) * n[i] + (position[to * 3 + 1] - position[from * 3 + 1]) * n[i + 1] + (position[to * 3 + 2] - position[from * 3 + 2]) * n[i + 2]
  const isFolded = (t: number) => [0, 1, 2].some((c) => cosine(corner, index[t + c] * 3, face, t) < 0.05)
  /** The next face stands over this one, closer than a right angle. */
  const isCleft = (t: number, v: number, w: number) => {
    const o = across.get(w * N + v)!, tip = [index[o], index[o + 1], index[o + 2]].find((k) => k !== v && k !== w)!
    return cosine(face, t, face, o) < -0.1 && rise(tip, v, face, t) > 0
  }
  /** Floor and overhang meet here. The lip of a ledge has both as well, but there the neighbours fall away. */
  const isNotch = (v: number) => {
    const level = faces[v].map((t) => face[t + 1] / (Math.sqrt(dot(face, t, face, t)) || 1))
    return Math.max(...level) > 0.5 && Math.min(...level) < -0.15 && [...around[v]].reduce((sum, n) => sum + rise(n, v, corner, v * 3), 0) > 0
  }

  let stale: Iterable<number> = every, folds = 0
  for (let round = 0; round < 60; round++) {
    const touched = new Set<number>()
    for (const t of stale) {
      const [a, b, c] = [index[t] * 3, index[t + 1] * 3, index[t + 2] * 3]
      const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2]
      const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2]
      face.set([uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], t)
      for (let k = 0; k < 3; k++) touched.add(index[t + k])
    }
    const suspects = new Set<number>()
    for (const v of touched) {
      for (let e = 0; e < 3; e++) corner[v * 3 + e] = faces[v].reduce((sum, t) => sum + face[t + e], 0)
      for (const t of faces[v]) suspects.add(t)
    }
    const bent = new Set<number>()
    for (const t of suspects) {
      const folded = isFolded(t)
      if (folded && !round) folds++
      for (let c = 0; c < 3; c++) {
        const v = index[t + c], w = index[t + ((c + 1) % 3)]
        if (folded || isCleft(t, v, w)) bent.add(v).add(w)
      }
    }
    for (const v of touched) if (isNotch(v)) bent.add(v)
    const loose = [...bent].filter((v) => !isFixed(v))
    if (!loose.length) break
    const moved = loose.map((v) => [0, 1, 2].map((e) => position[v * 3 + e] * 0.4 + ([...around[v]].reduce((sum, n) => sum + position[n * 3 + e], 0) / around[v].size) * 0.6))
    loose.forEach((v, i) => moved[i].forEach((x, e) => (position[v * 3 + e] = x)))
    stale = new Set(loose.flatMap((v) => faces[v]))
  }
  log(`folds: ${folds} triangles, ${every.filter(isFolded).length} left`)
}

const gap = (p: number[], a: number, b: number): number =>
  Math.hypot(p[a * 3] - p[b * 3], p[a * 3 + 1] - p[b * 3 + 1], p[a * 3 + 2] - p[b * 3 + 2])

/** Evens out the triangles by sliding vertices along the skin, then puts them back onto it. */
const smooth = (position: number[], index: number[], isFixed: (v: number) => boolean): void => {
  const count = position.length / 3
  const sum = new Float64Array(count * 3), normal = new Float64Array(count * 3), links = new Uint16Array(count)
  for (let t = 0; t < index.length; t += 3) {
    const [a, b, c] = [index[t] * 3, index[t + 1] * 3, index[t + 2] * 3]
    const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2]
    const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2]
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]
    for (const [i, j, k] of [[a, b, c], [b, c, a], [c, a, b]]) {
      for (let e = 0; e < 3; e++) {
        sum[i + e] += position[j + e] + position[k + e]
        normal[i + e] += n[e]
      }
      links[i / 3] += 2
    }
  }
  for (let v = 0; v < count; v++) {
    if (isFixed(v)) continue
    const i = v * 3, l = Math.hypot(normal[i], normal[i + 1], normal[i + 2]) || 1
    const n = [normal[i] / l, normal[i + 1] / l, normal[i + 2] / l]
    const d = [0, 1, 2].map((e) => sum[i + e] / links[v] - position[i + e])
    const lift = d[0] * n[0] + d[1] * n[1] + d[2] * n[2]
    const p = [0, 1, 2].map((e) => position[i + e] + (d[e] - n[e] * lift) * 0.45)
    settle(p, 0.7)
    for (let e = 0; e < 3; e++) position[i + e] = p[e]
  }
}

/**
 * Casts rays from every vertex to see how much of the sky the body itself hides. Things further
 * than `reach` hide nothing; rays that would strike the ground within `floor` count as open.
 */
export const openness = (g: BufferGeometry, rays: number, reach: number, floor: number): Float32Array => {
  const bvh = new MeshBVH(g)
  const position = g.attributes.position.array as Float32Array, normal = g.attributes.normal.array as Float32Array
  const out = new Float32Array(position.length / 3)
  const n = new Vector3(), t = new Vector3(), b = new Vector3(), ray = new Ray()
  for (let i = 0; i < out.length; i++) {
    n.fromArray(normal, i * 3)
    t.set(Math.abs(n.y) < 0.9 ? 0 : 1, Math.abs(n.y) < 0.9 ? 1 : 0, 0).cross(n).normalize()
    b.crossVectors(n, t)
    ray.origin.fromArray(position, i * 3).addScaledVector(n, reach / 600)
    let seen = 0, whole = 0
    const spin = hash(i, 5, 7) * 6.283
    for (let k = 0; k < rays; k++) {
      const u = (k + 0.5) / rays, r = Math.sqrt(u), a = k * 2.399963 + spin
      ray.direction.copy(n).multiplyScalar(Math.sqrt(1 - u)).addScaledVector(t, r * Math.cos(a)).addScaledVector(b, r * Math.sin(a))
      // light comes mostly from above; what little rises from the ground is worth less
      const share = 0.35 + 0.65 * smoothstep(-0.5, 0.5, ray.direction.y)
      whole += share
      const hit = ray.direction.y < -0.02 && ray.origin.y / -ray.direction.y < floor ? null : bvh.raycastFirst(ray, DoubleSide, 0, reach)
      seen += share * (hit ? Math.min(1, hit.distance / reach) ** 0.8 : 1)
    }
    out[i] = seen / whole
  }
  return out
}

/** Forest on the back and shoulders: firs on the slopes, pines on the edges, dead wood near the peak. */
const plant = (position: Float32Array, normal: Float32Array, grip: Float32Array): Float32Array => {
  const order = Array.from({ length: position.length / 3 }, (_, i) => i).sort((a, b) => hash(a, 1, 2) - hash(b, 1, 2))
  const out: number[] = [], taken = new Map<string, number[][]>()
  for (const i of order) {
    const x = position[i * 3], y = position[i * 3 + 1], z = position[i * 3 + 2], ny = normal[i * 3 + 1]
    if (y < 40 || ny < 0.42 || z > 96 || ROUTE.offTrail(x, y, z) < 0.8) continue
    const luck = hash(i, 3, 4)
    const wood = smoothstep(-0.30, 0.35, noise3(x / 24, y / 40, z / 24 + 9)) * smoothstep(48, 62, y) * (1 - smoothstep(148, 170, y)) * (1 - smoothstep(72, 92, z))
    const edge = noise3(x / 11 + 30, y / 11, z / 11)
    let kind = -1, room = 0
    if (luck < 0.62 * wood && ny > 0.5) [kind, room] = edge > 0.22 ? [PINE, 5.2] : [FIR, 3.1]
    else if (luck > 0.80 && y > 52 && grip[i] > 0.3) [kind, room] = [BUSH, 2.6]
    else if (y > 140 && luck > 0.72) [kind, room] = [SNAG, 6.5]
    if (kind < 0) continue
    const cell = (dx: number, dy: number, dz: number) => `${Math.floor(x / 7) + dx},${Math.floor(y / 7) + dy},${Math.floor(z / 7) + dz}`
    let free = true
    for (let k = 0; k < 27 && free; k++) {
      for (const [ox, oy, oz, r] of taken.get(cell((k % 3) - 1, (Math.floor(k / 3) % 3) - 1, Math.floor(k / 9) - 1)) ?? []) {
        if (Math.hypot(x - ox, y - oy, z - oz) < (r + room) / 2) free = false
      }
    }
    if (!free) continue
    taken.set(cell(0, 0, 0), [...(taken.get(cell(0, 0, 0)) ?? []), [x, y, z, room]])
    const size = hash(i, 8, 1)
    out.push(i, kind === FIR ? 6.5 + 6 * size * size + 2 * wood : kind === PINE ? 5 + 3.5 * size : kind === BUSH ? 1.2 + 1.5 * size : 5 + 4 * size, hash(i, 2, 9) * 6.283, kind)
  }
  return new Float32Array(out)
}
