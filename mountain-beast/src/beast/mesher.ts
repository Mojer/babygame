import { cullField, field } from './field'

export interface RawMesh {
  positions: Float32Array
  index: Uint32Array
}

type Field = (x: number, y: number, z: number) => number

export interface Sculpture {
  field: Field
  /** Cheap stand-in for the field; cells further than `skip` from it are not sampled. */
  cull?: Field
  skip?: number
  min: readonly number[]
  max: readonly number[]
  cell: number
}

const BLOCK = 4

/** The beast in its bind pose. */
export const buildMesh = (): RawMesh => meshOf({
  field, cull: cullField, skip: 8 + BLOCK * 2 * 0.87 * 1.5,
  // whole cells apart from M1's corner (-78, -3, -170), so the route keeps the very same vertices
  min: [-94, -3, -186], max: [94, 213, 186], cell: 2,
})

/** Naive surface nets over a signed distance field. Guaranteed edge-manifold. */
export const meshOf = ({ field, cull, skip: reach = Infinity, min: MIN, max: MAX, cell }: Sculpture): RawMesh => {
  const n = MIN.map((lo, i) => Math.ceil((MAX[i] - lo) / cell / BLOCK) * BLOCK + 1)
  const [nx, ny, nz] = n
  const sx = 1, sy = nx, sz = nx * ny
  const values = new Float32Array(nx * ny * nz)
  const px = (i: number) => MIN[0] + i * cell
  const py = (j: number) => MIN[1] + j * cell
  const pz = (k: number) => MIN[2] + k * cell

  for (let k0 = 0; k0 < nz; k0 += BLOCK) for (let j0 = 0; j0 < ny; j0 += BLOCK) for (let i0 = 0; i0 < nx; i0 += BLOCK) {
    const half = BLOCK / 2
    const coarse = cull ? cull(px(i0 + half), py(j0 + half), pz(k0 + half)) : 0
    const skip = Math.abs(coarse) > reach
    for (let k = k0; k < Math.min(k0 + BLOCK, nz); k++) for (let j = j0; j < Math.min(j0 + BLOCK, ny); j++) {
      let at = i0 + j * sy + k * sz
      for (let i = i0; i < Math.min(i0 + BLOCK, nx); i++) values[at++] = skip ? coarse : field(px(i), py(j), pz(k))
    }
  }

  removeAmbiguousFaces(values, n, cell)

  const vertexOf = new Int32Array(values.length).fill(-1)
  const positions: number[] = []
  const corners = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz]
  const edges: [number, number][] = [
    [0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7],
  ]
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const at = i + j * sy + k * sz
    let x = 0, y = 0, z = 0, count = 0
    for (const [a, b] of edges) {
      const va = values[at + corners[a]], vb = values[at + corners[b]]
      if (va < 0 === vb < 0) continue
      const t = va / (va - vb)
      x += (a & 1) + ((b & 1) - (a & 1)) * t
      y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t
      z += (a >> 2) + ((b >> 2) - (a >> 2)) * t
      count++
    }
    if (!count) continue
    vertexOf[at] = positions.length / 3
    positions.push(px(i + x / count), py(j + y / count), pz(k + z / count))
  }

  const index: number[] = []
  const dist2 = (a: number, b: number): number => {
    const dx = positions[a * 3] - positions[b * 3]
    const dy = positions[a * 3 + 1] - positions[b * 3 + 1]
    const dz = positions[a * 3 + 2] - positions[b * 3 + 2]
    return dx * dx + dy * dy + dz * dz
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean): void => {
    if (flip) [b, d] = [d, b]
    if (dist2(a, c) <= dist2(b, d)) index.push(a, b, c, a, c, d)
    else index.push(b, c, d, b, d, a)
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const at = i + j * sy + k * sz
    const inside = values[at] < 0
    const v = vertexOf
    if (inside !== values[at + sx] < 0) quad(v[at - sy - sz], v[at - sz], v[at], v[at - sy], !inside)
    if (inside !== values[at + sy] < 0) quad(v[at - sx - sz], v[at - sx], v[at], v[at - sz], !inside)
    if (inside !== values[at + sz] < 0) quad(v[at - sx - sy], v[at - sy], v[at], v[at - sx], !inside)
  }

  return keepLargestPart(positions, index)
}

/**
 * Two diagonal corners inside a cell face make four quads meet on one edge.
 * Filling in one of the outer corners fixes it; only ever filling (never
 * carving) means the passes cannot undo each other.
 */
const removeAmbiguousFaces = (values: Float32Array, [nx, ny, nz]: number[], cell: number): void => {
  const sy = nx, sz = nx * ny
  const axes: [number, number][] = [[1, sy], [1, sz], [sy, sz]]
  for (let changed = true; changed;) {
    changed = false
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const at = i + j * sy + k * sz
      for (const [u, v] of axes) {
        const a = values[at] < 0, b = values[at + u] < 0, c = values[at + v] < 0, d = values[at + u + v] < 0
        if (a !== d || b !== c || a === b) continue
        const [p, q] = a ? [at + u, at + v] : [at, at + u + v]
        values[values[p] < values[q] ? p : q] = -0.01 * cell
        changed = true
      }
    }
  }
}

const keepLargestPart = (positions: number[], index: number[]): RawMesh => {
  const parent = Int32Array.from({ length: positions.length / 3 }, (_, i) => i)
  const find = (i: number): number => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]]
    return i
  }
  for (let t = 0; t < index.length; t += 3) {
    parent[find(index[t + 1])] = find(index[t])
    parent[find(index[t + 2])] = find(index[t])
  }
  const size = new Map<number, number>()
  for (const i of index) size.set(find(i), (size.get(find(i)) ?? 0) + 1)
  const largest = [...size.entries()].reduce((a, b) => (b[1] > a[1] ? b : a))[0]

  const remap = new Int32Array(parent.length).fill(-1)
  const outPositions: number[] = []
  const outIndex: number[] = []
  for (const i of index) {
    if (find(i) !== largest) continue
    if (remap[i] < 0) {
      remap[i] = outPositions.length / 3
      outPositions.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
    }
    outIndex.push(remap[i])
  }
  return { positions: new Float32Array(outPositions), index: new Uint32Array(outIndex) }
}
