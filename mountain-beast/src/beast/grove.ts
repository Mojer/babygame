import { Group, Matrix4, Mesh, Skeleton, SkinnedMesh, Sphere, Vector3, type Data3DTexture, type IUniform, type Texture } from 'three'
import { DESERT } from '../level'
import { LEAF, LEAF_GLSL, LEAF_SIZE } from '../look/foliage'
import { INK } from '../look/style'
import { emptyRoots, growing, growingShadow, rootedGeometry } from './rooted'
import { BUSH, FIR, PALM, PINE, SNAG, type TreeKind } from './shape'
import type { BeastSurface } from './surface'
import type { Forest, Tree } from './trees'

/** Trees are drawn in clumps this many metres across, so those out of sight cost nothing. */
const CLUMP = 55

interface Model { position: number[]; uv: number[]; normal: number[]; index: number[] }

const DECLARE = /* glsl */`
  uniform float time; varying vec2 vLeaf; varying float vHigh; varying float vOwn; ${INK ? 'varying float vWorldY;' : 'varying float vGlow; varying vec3 vNeedle;'}`

/** own: height, turn, luck, lean */
const GROW = /* glsl */`
  float c = cos(own.y), s = sin(own.y);
  vec3 p = position;
  float gust = sin(time * .9 + rootAt.x * .06 + rootAt.z * .04) + .5 * sin(time * 2.3 + own.y * 5.);
  p.xz += vec2(.012, .008) * gust * p.y * p.y;
  p = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c) * own.x;
  p.xz += rootOut.xz * p.y * own.w;
  at = rootAt + p - vec3(0., .4, 0.);
  n = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  vLeaf = uv; vHigh = position.y; vOwn = own.z;`

/** The length of a model's normal tells how much light reaches that part of the tree. */
const TELL = INK ? 'vWorldY = transformed.y;' : /* glsl */`
  vLight *= length(normal);
  vGlow = glowThrough(n, fromEye / vSeen);
  vNeedle = mix(${DESERT ? 'vec3(.110, .190, .060), vec3(.245, .270, .085)' : 'vec3(.105, .148, .062), vec3(.190, .185, .072)'}, vOwn * vOwn);`

const PAINT = `${LEAF_GLSL}
  void main() {
    bool wood = vLeaf.x < 0.;
    vec3 l = leaf(vLeaf);
    if (wood) {
      // ridges of bark that part and meet again, cracked across
      float ridge = sin(vLeaf.y * 50. + 2.4 * sin(vHigh * 37. + vOwn * 40.) + 1.5 * sin(vHigh * 91. + vLeaf.y * 13.));
      l = vec3(.42 + .26 * ridge + .16 * sin(vHigh * 230. + 5. * sin(vLeaf.y * 25. + vHigh * 11.)), 0., 1.);
    }
    // nothing may stand between the eye and the climber
    l.z *= clearOfLens(vSeen, 1.2, 3.4);
    if (l.z < .02) discard;
    ${INK ? /* glsl */`
    float dark = 1. - smoothstep(.10, .95, dot(vLight, vec3(.33)));
    float stroke = 1. - l.x;
    // dark crowns over feet lost in mist; some trees in wet ink, some in thin ink, some in malachite
    float crown = mix(.30, 1., smoothstep(.12, .75, vHigh)), wet = mix(.45, 1.15, smoothstep(.15, .85, vOwn)), green = step(.55, fract(vOwn * 5.3));
    vec4 pigment = wood ? vec4(.55 + .75 * stroke * stroke + .3 * dark, 0., .30, .10)
      : vec4(crown * wet * mix(1.15, .55, green) * (.45 + 1.10 * stroke) + .20 * dark, crown * mix(.15, .95, green), .04, .20 + .25 * dark);
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * mix(.25, 1., smoothstep(0., 60., vWorldY)))), l.z * (wood ? 1. : .92));` : /* glsl */`
    vec3 c = wood ? mix(vec3(.040, .032, .026), vec3(.150, .125, .098), l.x) : mix(vec3(.016, .030, .017), vNeedle, l.x * (.55 + .75 * vHigh));
    gl_FragColor = vec4(hazed(toDisplay(c * vLight + GLOW * vGlow * (wood ? .02 : .34 * l.x))), l.z);`}
  }`

const MODELS: Record<TreeKind, () => Model> = { [FIR]: () => fir(), [PINE]: () => pine(), [BUSH]: () => bush(), [SNAG]: () => snag(), [PALM]: () => palm() }

/** Trees with their feet on the ground instead of on the beast. */
export const standingTrees = (kind: TreeKind, trees: { at: Vector3; height: number; turn: number; lean: number }[], noise: Data3DTexture, leaves: Texture, time: IUniform<number>): Mesh => {
  const uniforms = { time, leafMap: { value: leaves }, noiseMap: { value: noise } }, roots = emptyRoots(trees.length)
  trees.forEach((t, i) => {
    t.at.toArray(roots.at, i * 3)
    roots.out.set([Math.cos(t.turn), 1, Math.sin(t.turn)], i * 3)
    roots.own.set([t.height, t.turn, (t.turn * 7.13) % 1, t.lean], i * 4)
  })
  const mesh = new Mesh(rootedGeometry(MODELS[kind](), roots), growing(DECLARE, '', GROW, uniforms, TELL, PAINT, true))
  const centre = trees.reduce((sum, t) => sum.add(t.at), new Vector3()).divideScalar(trees.length)
  mesh.geometry.boundingSphere = new Sphere(centre, Math.max(...trees.map((t) => t.at.distanceTo(centre) + t.height * 1.4)))
  mesh.customDepthMaterial = growingShadow(DECLARE, GROW, uniforms, LEAF_GLSL, 'if (vLeaf.x >= 0. && leaf(vLeaf).z < .5) discard;')
  mesh.castShadow = mesh.receiveShadow = true
  mesh.renderOrder = 1
  return mesh
}

export class Grove {
  readonly group = new Group()
  private readonly time: IUniform<number> = { value: 0 }
  private readonly clumps: { mesh: SkinnedMesh; anchor: Tree; reach: number }[] = []

  constructor(private readonly surface: BeastSurface, forest: Forest, skeleton: Skeleton, noise: Data3DTexture, leaves: Texture) {
    const uniforms = { time: this.time, leafMap: { value: leaves }, noiseMap: { value: noise } }
    const material = growing(DECLARE, '', GROW, uniforms, TELL, PAINT)
    const shadow = growingShadow(DECLARE, GROW, uniforms, LEAF_GLSL, 'if (vLeaf.x >= 0. && leaf(vLeaf).z < .5) discard;')

    const models = new Map([...new Set(forest.trees.map((t) => t.kind))].map((kind) => [kind, MODELS[kind]()]))
    const clumps = new Map<string, Tree[]>()
    for (const tree of forest.trees) {
      const key = [tree.kind, ...tree.at.toArray().map((v) => Math.floor(v / CLUMP))].join()
      clumps.set(key, [...(clumps.get(key) ?? []), tree])
    }
    for (const trees of clumps.values()) {
      const roots = emptyRoots(trees.length), out = surface.geometry.attributes.normal
      trees.forEach((tree, i) => {
        tree.at.toArray(roots.at, i * 3)
        new Vector3().fromBufferAttribute(out, tree.vertex).toArray(roots.out, i * 3)
        roots.own.set([tree.height, tree.turn, (tree.turn * 7.13) % 1, tree.kind === PINE ? 0.30 : 0.08], i * 4)
        const skin = surface.boneWeights(tree.vertex)
        roots.bone.set(skin.index, i * 4)
        roots.weight.set(skin.weight, i * 4)
      })
      const mesh = new SkinnedMesh(rootedGeometry(models.get(trees[0].kind)!, roots), material)
      mesh.bind(skeleton, new Matrix4())
      mesh.boundingSphere = new Sphere()
      mesh.customDepthMaterial = shadow
      mesh.castShadow = mesh.receiveShadow = true
      mesh.renderOrder = 1
      const centre = trees.reduce((sum, t) => sum.add(t.at), new Vector3()).divideScalar(trees.length)
      const anchor = trees.reduce((a, b) => (a.at.distanceTo(centre) < b.at.distanceTo(centre) ? a : b))
      this.clumps.push({ mesh, anchor, reach: Math.max(...trees.map((t) => t.at.distanceTo(anchor.at) + t.height)) + 6 })
      this.group.add(mesh)
    }
  }

  update(dt: number): void {
    this.time.value += dt
    for (const { mesh, anchor, reach } of this.clumps) {
      this.surface.vertexPoint(anchor.vertex, mesh.boundingSphere!.center)
      mesh.boundingSphere!.radius = reach
    }
  }
}

const model = (): Model => ({ position: [], uv: [], normal: [], index: [] })

/** A tapering stem through the given points: x, y, z, radius. */
const stem = (m: Model, points: number[][], sides: number): void => {
  const first = m.position.length / 3
  points.forEach(([x, y, z, r], i) => {
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2
      m.position.push(x + Math.cos(a) * r, y, z + Math.sin(a) * r)
      m.normal.push(Math.cos(a), 0.1, Math.sin(a))
      m.uv.push(-1, k / sides)
      if (i && k) {
        const d = first + i * (sides + 1) + k, b = d - sides - 1
        m.index.push(b - 1, d - 1, b, b, d - 1, d)
      }
    }
  })
}

const luck = (i: number): number => Math.abs((Math.sin(i * 91.7) * 43758.5453) % 1)

const fir = (): Model => {
  const m = model()
  stem(m, [[0, 0, 0, 0.024], [0, 0.45, 0, 0.016], [0, 0.98, 0, 0.003]], 6)
  const layers = 10
  for (let l = 0; l < layers; l++) {
    // the lowest boughs clear a climber's head
    const t = l / (layers - 1), y = 0.30 + 0.635 * t ** 0.94, radius = 0.030 + 0.175 * (1 - t) ** 0.85, drop = 0.055 + 0.105 * (1 - t)
    const sides = Math.round(9 - 4 * t)
    // every side is one bough of its own, so the skirt is ragged and never stretched
    for (let k = 0; k < sides; k++) {
      const first = m.position.length / 3, wide = radius * (0.72 + 0.60 * luck(k + l * 13)), low = drop * (0.75 + 0.6 * luck(k + l * 29)), lift = 0.05 + 0.02 * luck(k + l * 7)
      for (const u of [0, 1]) {
        const a = ((k + 0.5 + (u - 0.5) * 1.35) / sides) * Math.PI * 2 + l * 0.9
        for (const [r, dy, v] of [[0.004, lift, 1], [wide * 0.62, -low * 0.15, 0.55], [wide, -low, 0]]) {
          m.position.push(Math.cos(a) * r, y + dy, Math.sin(a) * r)
          // dark where it leaves the trunk, under the boughs above
          const light = (1.18 - 0.86 * v ** 1.3) * (0.80 + 0.25 * t)
          m.normal.push(Math.cos(a) * 0.78 * light, 0.62 * light, Math.sin(a) * 0.78 * light)
          m.uv.push(LEAF.bough[0] + LEAF_SIZE[0] * (0.004 + 0.992 * u), LEAF.bough[1] + LEAF_SIZE[1] * (0.004 + 0.99 * v))
        }
      }
      for (const i of [0, 1]) m.index.push(first + i, first + i + 1, first + i + 3, first + i + 3, first + i + 1, first + i + 4)
    }
  }
  return m
}

/** A shallow dome of needles, thicker in the middle. */
const pad = (m: Model, x: number, y: number, z: number, radius: number, thick: number, cell: readonly [number, number], tilt = 0): void => {
  const first = m.position.length / 3, n = 3
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const u = i / n, v = j / n, px = u * 2 - 1, pz = v * 2 - 1, rise = (1 - (px * px + pz * pz) * 0.5) * thick
    m.position.push(x + px * radius, y + rise + px * tilt * radius, z + pz * radius)
    const light = (0.78 + 0.34 * Math.min(1, px * px + pz * pz)) / Math.hypot(px * 0.6, 0.8, pz * 0.6)
    m.normal.push(px * 0.6 * light, 0.8 * light, pz * 0.6 * light)
    m.uv.push(cell[0] + LEAF_SIZE[0] * (0.008 + u * 0.984), cell[1] + LEAF_SIZE[1] * (0.008 + v * 0.984))
    if (i && j) {
      const d = first + j * (n + 1) + i
      m.index.push(d - n - 2, d - 1, d - n - 1, d - n - 1, d - 1, d)
    }
  }
}

/** Bent by the wind, its needles lying in level clouds. */
const pine = (): Model => {
  const m = model()
  const trunk = [[0, 0, 0, 0.040], [0.035, 0.20, 0.01, 0.032], [0.015, 0.42, 0.03, 0.027], [0.085, 0.62, 0.02, 0.020], [0.14, 0.82, 0.05, 0.012], [0.19, 0.94, 0.05, 0.005]]
  stem(m, trunk, 6)
  const clouds = [[0.20, 0.93, 0.05, 0.17], [0.02, 0.83, -0.08, 0.17], [0.31, 0.78, 0.14, 0.18], [-0.10, 0.68, 0.10, 0.16], [0.30, 0.61, -0.12, 0.16], [-0.17, 0.53, -0.09, 0.15], [0.17, 0.52, 0.21, 0.13]]
  clouds.forEach(([x, y, z, r], i) => {
    const from = trunk[Math.min(4, 2 + Math.floor((y - 0.45) * 5))]
    stem(m, [[from[0], Math.min(from[1], y - 0.05), from[2], 0.012], [x, y - 0.005, z, 0.004]], 3)
    pad(m, x, y - 0.012, z, r, 0.055, LEAF.pad, 0.05 * Math.cos(i * 2))
    pad(m, x + 0.01, y + 0.030, z - 0.012, r * 0.72, 0.050, LEAF.pad)
  })
  return m
}

/** A slender ringed stem that bends toward the light, under one crown of arching fronds. */
const palm = (): Model => {
  const m = model()
  const at = (t: number): number[] => [0.10 * t * t, t * 0.80, 0.03 * Math.sin(t * 3)]
  stem(m, Array.from({ length: 6 }, (_, i) => [...at(i / 5), 0.030 - 0.012 * (i / 5) ** 0.6 + (i ? 0 : 0.012)]), 7)
  const top = at(1), fronds = 17, steps = 5
  for (let k = 0; k < fronds; k++) {
    const first = m.position.length / 3, a = k * 2.39996, young = 1 - k / fronds, long = 0.36 + 0.10 * luck(k), rise = -0.30 + 1.55 * young
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, r = long * t * (1 - 0.16 * t), y = top[1] + long * (rise * t - (0.75 + 0.35 * young) * t * t)
      const wide = 0.085 * Math.min(1, 0.12 + t * 3.2)
      for (const side of [-1, 1]) {
        m.position.push(top[0] + Math.cos(a) * r - Math.sin(a) * wide * side, y - 0.018 * (1 - t), top[2] + Math.sin(a) * r + Math.cos(a) * wide * side)
        const light = 0.55 + 0.55 * t + 0.15 * young
        m.normal.push((Math.cos(a) * 0.45 * t - Math.sin(a) * 0.35 * side) * light, 0.85 * light, (Math.sin(a) * 0.45 * t + Math.cos(a) * 0.35 * side) * light)
        m.uv.push(LEAF.frond[0] + LEAF_SIZE[0] * (0.01 + 0.49 * (side + 1)), LEAF.frond[1] + LEAF_SIZE[1] * (0.01 + 0.92 * t))
        if (i && side > 0) {
          const d = first + i * 2 + 1
          m.index.push(d - 3, d - 2, d - 1, d - 1, d - 2, d)
        }
      }
    }
  }
  return m
}

const bush = (): Model => {
  const m = model()
  pad(m, 0, 0.42, 0, 0.62, 0.42, LEAF.spray)
  pad(m, 0.24, 0.30, 0.16, 0.50, 0.36, LEAF.spray, -0.3)
  pad(m, -0.22, 0.26, -0.14, 0.54, 0.34, LEAF.spray, 0.3)
  return m
}

const snag = (): Model => {
  const m = model()
  const trunk = [[0, 0, 0, 0.042], [0.02, 0.3, 0.01, 0.030], [-0.02, 0.62, 0.02, 0.018], [0.05, 0.97, 0, 0.003]]
  stem(m, trunk, 6)
  for (let i = 0; i < 8; i++) {
    const y = 0.34 + i * 0.075, a = i * 2.4, r = 0.24 * (1.15 - y)
    const out = (u: number): number[] => [Math.cos(a) * r * u, y + 0.13 * u * u * (i % 3 ? 1 : -0.5), Math.sin(a) * r * u]
    stem(m, [[...out(0), 0.011], [...out(0.55), 0.007], [...out(1), 0.0015]], 3)
  }
  return m
}
