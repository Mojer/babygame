import { BufferAttribute, BufferGeometry, DoubleSide, Matrix4, Ray, Sphere, Triangle, Vector3 } from 'three'
import { MeshBVH, type HitPointInfo } from 'three-mesh-bvh'
import { DESERT } from '../level'
import { BONE_COUNT, REF_HEIGHT } from './field'
import { beastShape } from './shape'

/** A material point on the beast: it stays on the same spot of skin however the beast moves. */
export interface Anchor {
  tri: number
  b0: number
  b1: number
  b2: number
}

export const cloneAnchor = (a: Anchor): Anchor => ({ ...a })

export interface Nearest {
  anchor: Anchor
  point: Vector3
  normal: Vector3
  /** Negative when the query point is inside the beast. */
  distance: number
}

/**
 * The beast's skin. Rendering and climbing share this one mesh and the same
 * bone transforms, so an anchor lands exactly on the drawn surface.
 */
export class BeastSurface {
  readonly geometry: BufferGeometry
  /** Metres per reference metre. */
  readonly scale: number
  readonly triCount: number
  /** Neighbour triangle across the edge opposite each corner, or -1. */
  readonly neighbours: Int32Array

  private readonly pos: Float32Array
  private readonly nor: Float32Array
  private readonly index: Uint32Array
  private readonly skinIndex: Uint8Array
  private readonly skinWeight: Float32Array
  private readonly hold: Float32Array
  private readonly bvh: MeshBVH
  private readonly boneBounds: { x: number; y: number; z: number; r: number }[]

  constructor(height: number, private readonly skin: Float64Array) {
    const shape = beastShape()
    this.scale = height / REF_HEIGHT
    this.pos = shape.position.map((v) => v * this.scale)
    this.skinIndex = shape.skinIndex
    this.skinWeight = shape.skinWeight
    this.hold = shape.grip

    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(this.pos, 3))
    g.setIndex(new BufferAttribute(shape.index.slice(), 1))
    g.setAttribute('skinIndex', new BufferAttribute(this.skinIndex, 4))
    g.setAttribute('skinWeight', new BufferAttribute(this.skinWeight, 4))
    g.setAttribute('grip', new BufferAttribute(this.hold, 1))
    g.setAttribute('open', new BufferAttribute(shape.open, 1))
    if (DESERT) {
      g.setAttribute('lawn', new BufferAttribute(shape.lawn, 1, true))
      g.setAttribute('bare', new BufferAttribute(shape.bare, 1, true))
    }
    g.computeVertexNormals()
    this.nor = g.attributes.normal.array as Float32Array
    // reorders the index buffer, so everything keyed by triangle is built after it
    this.bvh = new MeshBVH(g)
    this.index = g.index!.array as Uint32Array
    this.triCount = this.index.length / 3
    this.geometry = g
    this.neighbours = buildNeighbours(this.index, this.pos.length / 3)
    this.boneBounds = this.computeBoneBounds()
  }

  /** 1 in open grass, 0 in forest. */
  lawn(a: Anchor): number {
    const { lawn } = this.geometry.attributes
    return a.b0 * lawn.getX(this.vertex(a.tri, 0)) + a.b1 * lawn.getX(this.vertex(a.tri, 1)) + a.b2 * lawn.getX(this.vertex(a.tri, 2))
  }

  /** World position of an anchor right now. */
  point(a: Anchor, out = new Vector3()): Vector3 {
    this.corners(a.tri)
    return out.set(
      a.b0 * va.x + a.b1 * vb.x + a.b2 * vc.x,
      a.b0 * va.y + a.b1 * vb.y + a.b2 * vc.y,
      a.b0 * va.z + a.b1 * vb.z + a.b2 * vc.z,
    )
  }

  /** Smooth world normal at an anchor. */
  normal(a: Anchor, out = new Vector3()): Vector3 {
    out.set(0, 0, 0)
    const b = [a.b0, a.b1, a.b2]
    for (let c = 0; c < 3; c++) {
      const v = this.index[a.tri * 3 + c]
      const x = this.nor[v * 3], y = this.nor[v * 3 + 1], z = this.nor[v * 3 + 2]
      for (let j = 0; j < 4; j++) {
        const w = this.skinWeight[v * 4 + j] * b[c]
        const m = this.skinIndex[v * 4 + j] * 12
        out.x += w * (this.skin[m] * x + this.skin[m + 1] * y + this.skin[m + 2] * z)
        out.y += w * (this.skin[m + 4] * x + this.skin[m + 5] * y + this.skin[m + 6] * z)
        out.z += w * (this.skin[m + 8] * x + this.skin[m + 9] * y + this.skin[m + 10] * z)
      }
    }
    return out.normalize()
  }

  /** How well the skin can be held here: 1 moss, 0 bare rock. */
  grip(a: Anchor): number {
    const at = a.tri * 3
    return a.b0 * this.hold[this.index[at]] + a.b1 * this.hold[this.index[at + 1]] + a.b2 * this.hold[this.index[at + 2]]
  }

  /** Where an anchor sits in the bind pose. */
  bindPoint(a: Anchor, out = new Vector3()): Vector3 {
    const b = [a.b0, a.b1, a.b2]
    out.set(0, 0, 0)
    for (let c = 0; c < 3; c++) {
      const v = this.index[a.tri * 3 + c] * 3
      out.x += b[c] * this.pos[v]
      out.y += b[c] * this.pos[v + 1]
      out.z += b[c] * this.pos[v + 2]
    }
    return out
  }

  bindNormal(a: Anchor, out = new Vector3()): Vector3 {
    const b = [a.b0, a.b1, a.b2]
    out.set(0, 0, 0)
    for (let c = 0; c < 3; c++) {
      const v = this.index[a.tri * 3 + c] * 3
      out.x += b[c] * this.nor[v]
      out.y += b[c] * this.nor[v + 1]
      out.z += b[c] * this.nor[v + 2]
    }
    return out.normalize()
  }

  bindArea(tri: number): number {
    const at = (corner: number, out: Vector3) => out.fromArray(this.pos, this.index[tri * 3 + corner] * 3)
    return e0v.subVectors(at(1, vb), at(0, va)).cross(e1v.subVectors(at(2, vc), va)).length() / 2
  }

  /** Triangles with any part inside a ball in the bind pose. */
  trianglesNear(centre: Vector3, radius: number): number[] {
    const ball = new Sphere(centre, radius), found: number[] = []
    this.bvh.shapecast({
      intersectsBounds: (box) => ball.intersectsBox(box),
      intersectsTriangle: (triangle, tri) => {
        if (triangle.closestPointToPoint(centre, e2v).distanceToSquared(centre) < radius * radius) found.push(tri)
        return false
      },
    })
    return found
  }

  /** The four bones that carry a point inside a triangle, blended from its corners. */
  skinAt(a: Anchor, bones: Uint8Array, weights: Float32Array, at: number): void {
    const b = [a.b0, a.b1, a.b2], sum = new Float32Array(BONE_COUNT)
    for (let c = 0; c < 3; c++) {
      const v = this.index[a.tri * 3 + c] * 4
      for (let j = 0; j < 4; j++) sum[this.skinIndex[v + j]] += this.skinWeight[v + j] * b[c]
    }
    let total = 0
    for (let j = 0; j < 4; j++) {
      let best = 0
      for (let i = 1; i < BONE_COUNT; i++) if (sum[i] > sum[best]) best = i
      bones[at + j] = best
      weights[at + j] = sum[best]
      total += sum[best]
      sum[best] = -1
    }
    for (let j = 0; j < 4; j++) weights[at + j] = Math.max(0, weights[at + j]) / total
  }

  /** The skin closest to a bind-pose position. */
  anchorAtBind(p: Vector3): Anchor {
    const hit = this.bvh.closestPointToPoint(p, hitInfo)!
    return this.anchorFromBind(hit.faceIndex, hit.point)
  }

  /**
   * Slides an anchor along the deformed surface by a world-space offset,
   * unfolding across triangle edges. Never leaves the skin.
   * Returns the distance actually travelled.
   */
  walk(a: Anchor, offset: Vector3): number {
    const d = step.copy(offset)
    let left = d.length()
    const wanted = left
    if (left < 1e-9) return 0
    this.corners(a.tri)
    faceNormal(n0)
    d.addScaledVector(n0, -d.dot(n0))
    const flat = d.length()
    if (flat < 1e-6 * wanted) return 0
    d.multiplyScalar(1 / flat)

    for (let hop = 0; hop < 48 && left > 1e-7; hop++) {
      const [g0, g1, g2] = baryRates(d)
      let t = left, exit = -1
      if (g0 < -1e-12 && a.b0 / -g0 < t) { t = a.b0 / -g0; exit = 0 }
      if (g1 < -1e-12 && a.b1 / -g1 < t) { t = a.b1 / -g1; exit = 1 }
      if (g2 < -1e-12 && a.b2 / -g2 < t) { t = a.b2 / -g2; exit = 2 }
      t = Math.max(0, t)
      a.b0 += g0 * t
      a.b1 += g1 * t
      a.b2 += g2 * t
      left -= t
      if (exit < 0) break
      const next = this.neighbours[a.tri * 3 + exit]
      if (next < 0) break
      this.crossEdge(a, exit, next, d)
    }
    normalise(a)
    return wanted - left
  }

  private crossEdge(a: Anchor, exit: number, next: number, d: Vector3): void {
    const bary = [a.b0, a.b1, a.b2]
    const c1 = (exit + 1) % 3, c2 = (exit + 2) % 3
    const v1 = this.index[a.tri * 3 + c1], v2 = this.index[a.tri * 3 + c2]
    const p = [va, vb, vc]
    edge.copy(p[c2]).sub(p[c1]).normalize()
    const along = d.dot(edge)
    const across = Math.sqrt(Math.max(0, 1 - along * along))

    const w1 = Math.max(0, bary[c1]), w2 = Math.max(0, bary[c2])
    const sum = w1 + w2 || 1
    const out = [0, 0, 0]
    for (let c = 0; c < 3; c++) {
      const v = this.index[next * 3 + c]
      if (v === v1) out[c] = w1 / sum
      else if (v === v2) out[c] = w2 / sum
    }
    a.tri = next
    a.b0 = out[0]
    a.b1 = out[1]
    a.b2 = out[2]

    this.corners(next)
    faceNormal(n0)
    inward.crossVectors(n0, edge)
    // corner order puts the shared edge reversed in the neighbour, so flip to face into it
    d.copy(edge).multiplyScalar(along).addScaledVector(inward, -across).normalize()
  }

  /** Closest skin point to a world position, searched through each bone's own frame. */
  nearest(p: Vector3, maxDistance: number): Nearest | null {
    let best: Anchor | null = null
    let bestDistance = maxDistance
    for (let bone = 0; bone < BONE_COUNT; bone++) {
      const bound = this.boneBounds[bone]
      if (bound.r < 0) continue
      this.toBind(bone, p, q)
      if (Math.hypot(q.x - bound.x, q.y - bound.y, q.z - bound.z) > bound.r + maxDistance * 1.5) continue
      let candidate: Anchor | null = null
      let candidateDistance = Infinity
      for (let pass = 0; pass < 4; pass++) {
        const hit = this.bvh.closestPointToPoint(q, hitInfo, 0, maxDistance * 2 + 4)
        if (!hit) break
        const anchor = this.anchorFromBind(hit.faceIndex, hit.point)
        const d = this.point(anchor, world).distanceTo(p)
        if (d >= candidateDistance - 1e-4) break
        candidateDistance = d
        candidate = anchor
        this.blendedToBind(anchor, p, q)
      }
      // bone frames are only approximate where joints blend, so finish on the real skin
      if (!candidate || candidateDistance > bestDistance + 2) continue
      candidateDistance = this.closeIn(candidate, p)
      if (candidateDistance < bestDistance) {
        bestDistance = candidateDistance
        best = candidate
      }
    }
    if (!best) return null
    const point = this.point(best)
    const normal = this.normal(best)
    const outside = world.copy(p).sub(point).dot(this.outward(best, way)) >= 0
    return { anchor: best, point, normal, distance: outside ? bestDistance : -bestDistance }
  }

  /** Moves an anchor to the spot closest to p in the stretch of skin around it. Returns the distance. */
  private closeIn(a: Anchor, p: Vector3): number {
    const waiting = [a.tri], seen = new Set(waiting)
    let best = Infinity
    while (waiting.length && seen.size < 90) {
      const tri = waiting.pop()!
      this.corners(tri)
      face.set(va, vb, vc).closestPointToPoint(p, spot)
      const d = spot.distanceTo(p)
      if (d < best) {
        best = d
        Object.assign(a, this.anchorAmongCorners(tri, spot))
      }
      if (d > best + 0.6) continue
      for (let c = 0; c < 3; c++) {
        const next = this.neighbours[tri * 3 + c]
        if (next < 0 || seen.has(next)) continue
        seen.add(next)
        waiting.push(next)
      }
    }
    return best
  }

  /**
   * Which way is out at an anchor, not normalised. Blended normals lean too far over a sharp
   * edge to tell the inside from the outside there; the faces that meet at the spot never do.
   */
  private outward(a: Anchor, out: Vector3): Vector3 {
    const onEdge = [a.b0, a.b1, a.b2].map((v) => v < 1e-3), edges = onEdge.filter(Boolean).length
    if (edges < 2) {
      this.corners(a.tri)
      faceNormal(out)
      const next = edges ? this.neighbours[a.tri * 3 + onEdge.indexOf(true)] : -1
      if (next >= 0) {
        this.corners(next)
        out.add(faceNormal(n0))
      }
      return out
    }
    // at a corner every face around it counts by its angle there
    out.set(0, 0, 0)
    let tri = a.tri, corner = onEdge.indexOf(false)
    const vertex = this.vertex(tri, corner)
    for (let i = 0; i < 32; i++) {
      this.corners(tri)
      const p = [va, vb, vc]
      edge.subVectors(p[(corner + 1) % 3], p[corner])
      inward.subVectors(p[(corner + 2) % 3], p[corner])
      out.addScaledVector(faceNormal(n0), edge.angleTo(inward))
      tri = this.neighbours[tri * 3 + ((corner + 1) % 3)]
      if (tri < 0 || tri === a.tri) break
      corner = [0, 1, 2].findIndex((c) => this.vertex(tri, c) === vertex)
    }
    return out
  }

  /**
   * Distance along a ray to the skin, treating the area around `near` as rigid.
   * Good for short rays such as the camera boom.
   */
  raycastNear(near: Anchor, origin: Vector3, direction: Vector3, far: number): number {
    this.blend(near, blended)
    const inverse = blended.invert()
    ray.origin.copy(origin).applyMatrix4(inverse)
    ray.direction.copy(direction).transformDirection(inverse)
    const hit = this.bvh.raycastFirst(ray, DoubleSide, 0, far)
    return hit ? hit.distance : far
  }

  boneWeights(vertex: number): { index: number[]; weight: number[] } {
    const at = vertex * 4
    return { index: [...this.skinIndex.subarray(at, at + 4)], weight: [...this.skinWeight.subarray(at, at + 4)] }
  }

  vertexPoint(vertex: number, out = new Vector3()): Vector3 {
    this.skinVertex(vertex, out)
    return out
  }

  vertex(tri: number, corner: number): number {
    return this.index[tri * 3 + corner]
  }

  private corners(tri: number): void {
    this.skinVertex(this.index[tri * 3], va)
    this.skinVertex(this.index[tri * 3 + 1], vb)
    this.skinVertex(this.index[tri * 3 + 2], vc)
  }

  private skinVertex(v: number, out: Vector3): void {
    const x = this.pos[v * 3], y = this.pos[v * 3 + 1], z = this.pos[v * 3 + 2]
    let ox = 0, oy = 0, oz = 0
    for (let j = 0; j < 4; j++) {
      const w = this.skinWeight[v * 4 + j]
      if (w === 0) continue
      const m = this.skinIndex[v * 4 + j] * 12
      ox += w * (this.skin[m] * x + this.skin[m + 1] * y + this.skin[m + 2] * z + this.skin[m + 3])
      oy += w * (this.skin[m + 4] * x + this.skin[m + 5] * y + this.skin[m + 6] * z + this.skin[m + 7])
      oz += w * (this.skin[m + 8] * x + this.skin[m + 9] * y + this.skin[m + 10] * z + this.skin[m + 11])
    }
    out.set(ox, oy, oz)
  }

  /** Bones are rigid, so the inverse is a transpose. */
  private toBind(bone: number, p: Vector3, out: Vector3): void {
    const s = this.skin, m = bone * 12
    const x = p.x - s[m + 3], y = p.y - s[m + 7], z = p.z - s[m + 11]
    out.set(s[m] * x + s[m + 4] * y + s[m + 8] * z, s[m + 1] * x + s[m + 5] * y + s[m + 9] * z, s[m + 2] * x + s[m + 6] * y + s[m + 10] * z)
  }

  private blend(a: Anchor, out: Matrix4): Matrix4 {
    const r = new Array<number>(12).fill(0)
    const b = [a.b0, a.b1, a.b2]
    for (let c = 0; c < 3; c++) {
      const v = this.index[a.tri * 3 + c]
      for (let j = 0; j < 4; j++) {
        const w = this.skinWeight[v * 4 + j] * b[c]
        const m = this.skinIndex[v * 4 + j] * 12
        for (let e = 0; e < 12; e++) r[e] += w * this.skin[m + e]
      }
    }
    return out.set(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11], 0, 0, 0, 1)
  }

  private blendedToBind(a: Anchor, p: Vector3, out: Vector3): void {
    out.copy(p).applyMatrix4(this.blend(a, blended).invert())
  }

  private anchorFromBind(tri: number, p: Vector3): Anchor {
    const at = (corner: number, out: Vector3) => out.fromArray(this.pos, this.index[tri * 3 + corner] * 3)
    at(0, va)
    at(1, vb)
    at(2, vc)
    return this.anchorAmongCorners(tri, p)
  }

  /** The place of p in the triangle whose corners were fetched last. */
  private anchorAmongCorners(tri: number, p: Vector3): Anchor {
    const e0 = e0v.subVectors(vb, va), e1 = e1v.subVectors(vc, va), e2 = e2v.subVectors(p, va)
    const d00 = e0.dot(e0), d01 = e0.dot(e1), d11 = e1.dot(e1), d20 = e2.dot(e0), d21 = e2.dot(e1)
    const denominator = d00 * d11 - d01 * d01 || 1
    const b1 = (d11 * d20 - d01 * d21) / denominator
    const b2 = (d00 * d21 - d01 * d20) / denominator
    return normalise({ tri, b0: 1 - b1 - b2, b1, b2 })
  }

  private computeBoneBounds(): { x: number; y: number; z: number; r: number }[] {
    return Array.from({ length: BONE_COUNT }, (_, bone) => {
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]
      for (let v = 0; v < this.pos.length / 3; v++) {
        if (this.skinIndex[v * 4] !== bone) continue
        for (let a = 0; a < 3; a++) {
          lo[a] = Math.min(lo[a], this.pos[v * 3 + a])
          hi[a] = Math.max(hi[a], this.pos[v * 3 + a])
        }
      }
      if (lo[0] === Infinity) return { x: 0, y: 0, z: 0, r: -1 }
      return {
        x: (lo[0] + hi[0]) / 2,
        y: (lo[1] + hi[1]) / 2,
        z: (lo[2] + hi[2]) / 2,
        r: Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2,
      }
    })
  }
}

const va = new Vector3(), vb = new Vector3(), vc = new Vector3()
const n0 = new Vector3(), edge = new Vector3(), inward = new Vector3(), step = new Vector3()
const q = new Vector3(), world = new Vector3(), way = new Vector3(), spot = new Vector3()
const face = new Triangle()
const e0v = new Vector3(), e1v = new Vector3(), e2v = new Vector3()
const blended = new Matrix4()
const ray = new Ray()
const hitInfo: HitPointInfo = { point: new Vector3(), distance: 0, faceIndex: 0 }

const faceNormal = (out: Vector3): Vector3 => out.crossVectors(e0v.subVectors(vb, va), e1v.subVectors(vc, va)).normalize()

/** Change of each barycentric coordinate per metre travelled along d. */
const baryRates = (d: Vector3): [number, number, number] => {
  const e0 = e0v.subVectors(vb, va), e1 = e1v.subVectors(vc, va)
  const d00 = e0.dot(e0), d01 = e0.dot(e1), d11 = e1.dot(e1), d20 = d.dot(e0), d21 = d.dot(e1)
  const denominator = d00 * d11 - d01 * d01 || 1e-12
  const g1 = (d11 * d20 - d01 * d21) / denominator
  const g2 = (d00 * d21 - d01 * d20) / denominator
  return [-g1 - g2, g1, g2]
}

const normalise = (a: Anchor): Anchor => {
  a.b0 = Math.max(0, a.b0)
  a.b1 = Math.max(0, a.b1)
  a.b2 = Math.max(0, a.b2)
  const sum = a.b0 + a.b1 + a.b2 || 1
  a.b0 /= sum
  a.b1 /= sum
  a.b2 /= sum
  return a
}

const buildNeighbours = (index: Uint32Array, vertexCount: number): Int32Array => {
  const halfEdges = new Map<number, number>()
  for (let t = 0; t < index.length / 3; t++) for (let c = 0; c < 3; c++) {
    const from = index[t * 3 + ((c + 1) % 3)], to = index[t * 3 + ((c + 2) % 3)]
    const key = from * vertexCount + to
    if (halfEdges.has(key)) throw new Error('beast mesh is not edge-manifold')
    halfEdges.set(key, t)
  }
  const neighbours = new Int32Array(index.length).fill(-1)
  for (let t = 0; t < index.length / 3; t++) for (let c = 0; c < 3; c++) {
    const from = index[t * 3 + ((c + 1) % 3)], to = index[t * 3 + ((c + 2) % 3)]
    neighbours[t * 3 + c] = halfEdges.get(to * vertexCount + from) ?? -1
  }
  return neighbours
}
