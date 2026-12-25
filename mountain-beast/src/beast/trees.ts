import { Vector3 } from 'three'
import { BUSH, beastShape, type TreeKind } from './shape'
import type { Anchor, BeastSurface } from './surface'

export interface Tree {
  vertex: number
  /** Bind-pose position of the foot, in real metres. */
  at: Vector3
  height: number
  turn: number
  kind: TreeKind
}

const CELL = 8
const key = (x: number, y: number, z: number): string => `${Math.floor(x / CELL)},${Math.floor(y / CELL)},${Math.floor(z / CELL)}`

/** The forest on the beast's back. Trunks are solid, bushes are not. */
export class Forest {
  readonly trees: Tree[] = []
  private readonly cells = new Map<string, Tree[]>()

  constructor(private readonly surface: BeastSurface) {
    const { trees } = beastShape()
    const position = surface.geometry.attributes.position
    for (let i = 0; i < trees.length; i += 4) {
      const tree: Tree = {
        vertex: trees[i], at: new Vector3().fromBufferAttribute(position, trees[i]),
        height: trees[i + 1], turn: trees[i + 2], kind: trees[i + 3] as TreeKind,
      }
      this.trees.push(tree)
      if (tree.kind === BUSH) continue
      const cell = key(tree.at.x, tree.at.y, tree.at.z)
      this.cells.set(cell, [...(this.cells.get(cell) ?? []), tree])
    }
  }

  /** Moves an anchor out of any trunk it has walked into. */
  pushOut(anchor: Anchor, radius = 0.65): void {
    const p = this.surface.bindPoint(anchor)
    const here = this.surface.point(anchor)
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      for (const tree of this.cells.get(key(p.x + i * CELL, p.y + j * CELL, p.z + k * CELL)) ?? []) {
        if (tree.at.distanceToSquared(p) > radius * radius) continue
        const away = here.clone().sub(this.surface.vertexPoint(tree.vertex))
        if (away.lengthSq() < 1e-6) away.set(1, 0, 0)
        this.surface.walk(anchor, away.setLength(radius - tree.at.distanceTo(p)))
      }
    }
  }
}
