import { BufferAttribute, BufferGeometry, Color, MathUtils, Vector3 } from 'three'

/** Collects simple solids into one painted mesh. */
export class Form {
  private readonly position: number[] = []
  private readonly colour: number[] = []
  private readonly index: number[] = []

  /** A round body along a line of points [x, y, z, radius]; ribs make it a cactus. Colours run from groove to crest. */
  tube(points: readonly (readonly number[])[], sides: number, groove: Color, crest: Color, ribs = false, deep = 0.80): this {
    const first = this.position.length / 3
    const at = points.map((p) => new Vector3(p[0], p[1], p[2])), side = new Vector3(), up = new Vector3(), way = new Vector3()
    points.forEach((p, i) => {
      way.subVectors(at[Math.min(at.length - 1, i + 1)], at[Math.max(0, i - 1)]).normalize()
      side.set(Math.abs(way.y) < 0.9 ? 0 : 1, Math.abs(way.y) < 0.9 ? 1 : 0, 0).cross(way).normalize()
      up.crossVectors(way, side)
      for (let k = 0; k < sides; k++) {
        const a = (k / sides) * Math.PI * 2, out = ribs && k % 2 ? 1 : ribs ? deep : 1, r = p[3] * out
        this.position.push(p[0] + (side.x * Math.cos(a) + up.x * Math.sin(a)) * r, p[1] + (side.y * Math.cos(a) + up.y * Math.sin(a)) * r, p[2] + (side.z * Math.cos(a) + up.z * Math.sin(a)) * r)
        const c = groove.clone().lerp(crest, ribs ? (k % 2 ? 1 : 0) : i / (points.length - 1))
        this.colour.push(c.r, c.g, c.b)
        if (!i) continue
        const b = first + i * sides, k1 = (k + 1) % sides
        this.index.push(b - sides + k, b - sides + k1, b + k, b + k, b - sides + k1, b + k1)
      }
    })
    return this
  }

  /** A ball squeezed along its axes, turned about y. */
  ball(x: number, y: number, z: number, rx: number, ry: number, rz: number, turn: number, low: Color, high: Color, across = 10, down = 7, tilt = 0): this {
    const first = this.position.length / 3, p = new Vector3(), Y = new Vector3(0, 1, 0), X = new Vector3(1, 0, 0)
    for (let j = 0; j <= down; j++) for (let i = 0; i <= across; i++) {
      const v = (j / down) * Math.PI, u = (i / across) * Math.PI * 2
      p.set(Math.sin(v) * Math.cos(u) * rx, Math.cos(v) * ry, Math.sin(v) * Math.sin(u) * rz).applyAxisAngle(X, tilt).applyAxisAngle(Y, turn)
      this.position.push(x + p.x, y + p.y, z + p.z)
      const c = low.clone().lerp(high, MathUtils.smoothstep(Math.cos(v), -0.8, 0.9))
      this.colour.push(c.r, c.g, c.b)
      if (!i || !j) continue
      const d = first + j * (across + 1) + i
      this.index.push(d - across - 2, d - across - 1, d - 1, d - 1, d - across - 1, d)
    }
    return this
  }

  /** A box with its own corner points, for walls that lean: eight corners, bottom ring first. */
  block(corners: readonly (readonly number[])[], colour: Color, top = colour): this {
    for (const [a, b, c, d] of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]]) {
      const first = this.position.length / 3
      for (const v of [a, b, c, d]) {
        this.position.push(...corners[v])
        const paint = v > 3 ? top : colour
        this.colour.push(paint.r, paint.g, paint.b)
      }
      this.index.push(first, first + 2, first + 1, first, first + 3, first + 2)
    }
    return this
  }

  box(x: number, y: number, z: number, w: number, h: number, d: number, colour: Color, top = colour): this {
    const ring = (yy: number) => [[x - w / 2, yy, z - d / 2], [x + w / 2, yy, z - d / 2], [x + w / 2, yy, z + d / 2], [x - w / 2, yy, z + d / 2]]
    return this.block([...ring(y), ...ring(y + h)], colour, top)
  }

  build(): BufferGeometry {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.position), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.colour), 3))
    g.setIndex(this.index)
    g.computeVertexNormals()
    return g
  }
}
