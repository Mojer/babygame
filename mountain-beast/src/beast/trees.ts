import { Vector3 } from 'three'
import { obstacles } from './obstacles'
import { BUSH, SNAG, beastShape, type TreeKind } from './shape'
import type { Anchor, BeastSurface } from './surface'

export interface Tree {
  vertex: number
  /** Bind-pose position of the foot, in real metres. */
  at: Vector3
  height: number
  turn: number
  kind: TreeKind
  /** How much room it takes, when that is more than a trunk's. */
  wide?: number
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
      if (tree.kind !== BUSH) this.keep(tree)
    }
    for (const { at, wide } of obstacles()) {
      const a = surface.anchorAtBind(new Vector3(at[0], at[1], at[2]).multiplyScalar(surface.scale)), vertex = surface.vertex(a.tri, a.b0 > a.b1 && a.b0 > a.b2 ? 0 : a.b1 > a.b2 ? 1 : 2)
      this.keep({ vertex, at: new Vector3().fromBufferAttribute(position, vertex), height: 0, turn: 0, kind: SNAG, wide })
    }
  }

  private keep(tree: Tree): void {
    const cell = key(tree.at.x, tree.at.y, tree.at.z)
    this.cells.set(cell, [...(this.cells.get(cell) ?? []), tree])
  }

  /** Moves an anchor out of any trunk it has walked into. */
  pushOut(anchor: Anchor, radius = 0.65): void {
    const p = this.surface.bindPoint(anchor)
    const here = this.surface.point(anchor)
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      for (const tree of this.cells.get(key(p.x + i * CELL, p.y + j * CELL, p.z + k * CELL)) ?? []) {
        const room = tree.wide ?? radius
        if (tree.at.distanceToSquared(p) > room * room) continue
        const away = here.clone().sub(this.surface.vertexPoint(tree.vertex))
        if (away.lengthSq() < 1e-6) away.set(1, 0, 0)
        this.surface.walk(anchor, away.setLength(room - tree.at.distanceTo(p)))
      }
    }
  }
}
