import { Group, Matrix4, SkinnedMesh, Vector3, type Data3DTexture, type IUniform, type InstancedBufferAttribute, type InstancedBufferGeometry, type Skeleton, type Texture } from 'three'
import { DESERT } from '../level'
import { LEAF, LEAF_GLSL, LEAF_SIZE, LEAF_TOP } from '../look/foliage'
import { NOISE } from '../look/paint'
import { INK } from '../look/style'
import { maneAt, smoothstep } from './field'
import { MOSS_TINT } from './hide'
import { emptyRoots, growing, rootedGeometry, type Roots } from './rooted'
import type { Anchor, BeastSurface } from './surface'

interface Layer {
  /** Metres from the viewer's spot of skin. */
  reach: number
  /** Plants per square metre where moss is thick; each is two crossing locks. */
  density: number
  /** Metres from root to tip. */
  size: [number, number]
  /** How many plants the buffers hold. */
  room: number
  /** Covers level ground too, where nobody needs to hold on. */
  lawn?: boolean
}

const LAYERS = {
  fur: { reach: 10, density: INK ? 5 : 27, size: [0.26, 0.56], room: 16000, lawn: true },
  shag: { reach: 34, density: INK ? 0.9 : 3.4, size: [0.70, 1.35], room: 14000, lawn: true },
  ferns: { reach: 22, density: 0.30, size: [0.34, 0.72], room: 1000 },
} satisfies Record<string, Layer>
/** Coarse locks over all of the beast, for whoever looks from further off. */
const MANTLE = { density: INK ? 0.10 : 0.52, size: [1.4, 3.2] as [number, number], from: 30 }
/** Long ones under the points of the mane, which would otherwise end bluntly. */
const BEARD = { density: INK ? 0.5 : 2.6, size: [2.6, 5.2] as [number, number] }
type Kind = keyof typeof LAYERS

/**
 * Further off plants hide behind each other, so fewer and larger ones do. The share that still
 * stands goes down to LEAST between these two parts of the reach.
 */
const THINNING = [0.25, 0.85], LEAST = 0.36
const shareAt = (part: number): number => 1.1 + (LEAST - 1.1) * smoothstep(THINNING[0], THINNING[1], part)

const DECLARE = /* glsl */`
  uniform float time; uniform vec3 focus; uniform float reach; varying vec2 vLeaf; varying vec4 vTint; varying float vHang; ${INK ? 'varying float vUp; varying float vWorldY;' : ''}`
const GROWTH = `${NOISE}${MOSS_TINT} float upward, luck, wall;`

/** own: place in the order in which plants are thinned out, turn, size, how lush the spot is */
const AROUND = /* glsl */`
  vec3 up = rootOut, east = normalize(abs(up.y) < .9 ? vec3(up.z, 0., -up.x) : vec3(1., 0., 0.)), north = cross(up, east);
  float off = distance(rootAt, focus);
  // a negative reach means everywhere but near the player
  float size = own.z * (reach > 0. ? smoothstep(reach, reach * .70, off) : smoothstep(-reach * .72, -reach, off));
  if (reach > 0.) {
    float share = mix(1.1, ${LEAST}, smoothstep(${THINNING[0]}, ${THINNING[1]}, off / reach));
    // pressed flat around the climber, the long ones from further off, so that nobody is lost in the moss
    size *= mix(.26, 1., smoothstep(.62, 1.5 + own.z, off)) * smoothstep(own.x - .10, own.x, share) * (1. + .35 * (1.1 - share));
  }
  float gust = sin(time * 1.7 + rootAt.x * .5 + rootAt.y * .3) + .6 * sin(time * 3.9 + own.y * 40.);
  float b = position.z, r = 6.2831 * fract(own.y + b * .382), s = position.y;
  vec3 any = east * cos(r) + north * sin(r);
  luck = fract(own.x * 7.31 + own.y + b * .618); wall = 0.; upward = s;`

/**
 * On walls a lock lies along the rock and hangs the way water would run; on ledges and
 * under overhangs it stands out from the skin.
 */
const LOCK = /* glsl */`${AROUND}
  wall = smoothstep(.12, .50, 1. - abs(up.y));
  vec3 fall = vec3(0., -1., 0.) + up * up.y;
  vec3 run = normalize(mix(any, normalize(fall + any * .001) + any * .30, wall));
  vec3 across = normalize(cross(up, run) + up * (luck - .5) * mix(.2, .7, wall));
  size *= (.75 + .5 * luck) * mix(.68, 1., wall);
  vec3 spine = up * mix(s * (1. - .20 * s), .07 + s * (.56 - .30 * s), wall) + run * mix(.10 + .26 * s * s, s * 1.18, wall);
  spine += run * gust * mix(.030, .008, wall) * s * s + any * gust * .012 * s * s;
  at = rootAt + (spine + across * position.x * mix(.44 + .10 * s, .30, wall)) * size - up * .03;
  n = normalize(up + across * position.x * .55 + vec3(0., .30, 0.) * wall + run * (s - .5) * .35);
  // moss hangs from the top of its picture, grass grows from the bottom
  vec2 cell = wall > .5 ? vec2(${LEAF.fur}) : luck < .62 ? vec2(${LEAF.grass}) : vec2(${LEAF.tuft});
  vLeaf = cell + vec2(.006 + ${LEAF_SIZE[0] - 0.012} * (position.x * .5 + .5), .004 + ${LEAF_SIZE[1] * LEAF_TOP} * (wall > .5 ? 1. - s : s));`

const FROND = /* glsl */`${AROUND}
  float steep = clamp(1.05 - up.y, 0., 1.4);
  vec3 lean = any, across = cross(up, lean);
  vec3 spine = up * s * (.72 - .50 * s) + lean * s * .85;
  spine.y -= steep * s * s * .55;
  spine += up * .025 * gust * s;
  at = rootAt + (spine + across * position.x * .30) * size;
  n = normalize(up + lean * .3);
  vLeaf = vec2(${LEAF.frond}) + vec2(.004 + ${LEAF_SIZE[0] - 0.008} * (position.x * .5 + .5), .004 + ${LEAF_SIZE[1] - 0.008} * s);`

/** Hanging locks are dark where they lie on the rock, standing ones where they grow out of it. */
const TELL = INK ? /* glsl */`
  vHang = 1.3 * wall; vUp = upward; vWorldY = transformed.y; vTint = vec4(luck, texture(noiseMap, rootAt / 83.).r, wall, 0.);` : /* glsl */`
  vec4 wide = texture(noiseMap, rootAt / 83.), mid = texture(noiseMap, rootAt / 23.);
  // locks hanging in front of the lens give way sooner than grass standing below it
  vHang = 1.3 * wall;
  float coarse = step(reach, 0.);
  vec3 tint = mossTint(wide, mid, own.w);
  tint = mix(tint, tint * vec3(1.35, 1.10, .78), smoothstep(.55, 1., luck) * mix(.6, .22, coarse));
  // on a wall every lock lies in the shade of the one above, swells into the light and turns away at its tip
  float hang = mix(.40, 1.18, smoothstep(0., .62, upward)) - .16 * smoothstep(.66, 1., upward);
  tint *= mix(1., .72 + .56 * fract(luck * 5.3), wall);
  vTint = vec4(tint * mix(.34 + .80 * smoothstep(0., .9, upward), hang, wall), .50 * upward * glowThrough(n, normalize(fromEye)));`

const PAINT = `${LEAF_GLSL}
  void main() {
    vec3 l = leaf(vLeaf);
    l.z *= clearOfLens(vSeen, .5 + vHang, 1.5 + vHang);
    if (l.z < .02) discard;
    ${INK ? /* glsl */`
    float dark = 1. - smoothstep(.10, .95, dot(vLight, vec3(.33)));
    // malachite over malachite, and now and then a stroke of wet ink; each dries toward its tip
    float wet = step(vTint.x, .15), deep = fract(vTint.x * 4.7);
    vec4 pigment = vec4(mix(.05 + .15 * deep, .70, wet) * (1.15 - .75 * l.x) + .10 * dark, mix(.42 + .34 * deep, .15, wet), .08 * vTint.y, .05 + .14 * dark);
    gl_FragColor = vec4(hazed(wash(PAPER, pigment * mix(.30, 1., smoothstep(0., 34., vWorldY)))), l.z * .92);` : /* glsl */`
    vec3 c = vTint.rgb * (reach > 0. ? .34 + 1.55 * l.x : .46 + 1.15 * l.x) * vLight + GLOW * vTint.a * (.4 + l.x);
    gl_FragColor = vec4(hazed(toDisplay(c)), l.z);`}
  }`

/**
 * Moss, grass and fern standing on the skin around the player. Nothing grows on bare rock,
 * so what is soft to look at is what can be held.
 */
export class Undergrowth {
  readonly group = new Group()
  private readonly time: IUniform<number> = { value: 0 }
  private readonly focus: IUniform<Vector3> = { value: new Vector3(1e6, 0, 0) }
  private readonly planted = new Vector3(1e6, 0, 0)
  private readonly beds: { kind: Kind; mesh: SkinnedMesh; roots: Roots; cache: Map<number, Roots | null> }[]

  constructor(private readonly surface: BeastSurface, skeleton: Skeleton, noise: Data3DTexture, leaves: Texture) {
    const grow = (roots: Roots, model: ReturnType<typeof cards>, reach: number, ferns = false): SkinnedMesh => {
      const geometry = rootedGeometry(model, roots)
      const uniforms = { time: this.time, focus: this.focus, reach: { value: reach }, noiseMap: { value: noise }, leafMap: { value: leaves } }
      const material = growing(DECLARE, GROWTH, ferns ? FROND : LOCK, uniforms, TELL, PAINT)
      const mesh = new SkinnedMesh(geometry, material)
      mesh.bind(skeleton, new Matrix4())
      mesh.frustumCulled = false
      mesh.receiveShadow = true
      // before the hide, which then need not be painted under it
      mesh.renderOrder = reach > 0 ? -1 : 1
      this.group.add(mesh)
      return mesh
    }
    this.beds = (Object.keys(LAYERS) as Kind[]).map((kind) => {
      const roots = emptyRoots(LAYERS[kind].room), ferns = kind === 'ferns'
      const mesh = grow(roots, ferns ? cards(5, 4) : cards(2, 3), LAYERS[kind].reach, ferns)
      ;(mesh.geometry as InstancedBufferGeometry).instanceCount = 0
      return { kind, mesh, roots, cache: new Map() }
    })
    const mantle: Roots[] = []
    for (let tri = 0; tri < surface.geometry.index!.count / 3; tri++) {
      const bed = this.sow(tri, this.isBeard(tri) ? BEARD : MANTLE)
      if (bed) mantle.push(bed)
    }
    grow(joined(mantle), cards(1, 3), -MANTLE.from)
  }

  /** Keeps the growth around one spot of skin, or clears it away when there is none near. */
  update(dt: number, near: Anchor | null): void {
    this.time.value += dt
    for (const bed of this.beds) bed.mesh.visible = near !== null
    if (!near) {
      this.focus.value.setScalar(1e6)
      this.planted.copy(this.focus.value)
      return
    }
    this.surface.bindPoint(near, this.focus.value)
    if (this.focus.value.distanceTo(this.planted) < 1.2) return
    this.planted.copy(this.focus.value)
    for (const bed of this.beds) this.plant(bed)
  }

  private isBeard(tri: number): boolean {
    const middle = { tri, b0: 1 / 3, b1: 1 / 3, b2: 1 / 3 }
    if (this.surface.bindNormal(middle, scratch).y > -0.35) return false
    const p = this.surface.bindPoint(middle, scratch).divideScalar(this.surface.scale)
    return p.y < 72 && maneAt(p.x, p.y, p.z) > 0.6
  }

  private plant({ kind, mesh, roots, cache }: (typeof this.beds)[number]): void {
    const { reach, room } = LAYERS[kind]
    let count = 0
    const far = new Map(this.surface.trianglesNear(this.planted, reach + 1.2).map((tri) => [tri, this.surface.bindPoint({ tri, b0: 1 / 3, b1: 1 / 3, b2: 1 / 3 }, scratch).distanceToSquared(this.planted)]))
    // should the room run out, it is the furthest spots that stay bare
    for (const tri of [...far.keys()].sort((a, b) => far.get(a)! - far.get(b)!)) {
      let bed = cache.get(tri)
      if (bed === undefined) cache.set(tri, (bed = this.sow(tri, LAYERS[kind])))
      if (!bed) continue
      // it is planted anew only after 1.2 m, and triangles are wide
      const share = shareAt((Math.sqrt(far.get(tri)!) - 2.7) / reach) + 0.1
      const n = Math.min(Math.ceil((bed.at.length / 3) * Math.min(1, share)), room - count)
      if (n <= 0) break
      roots.at.set(bed.at.subarray(0, n * 3), count * 3)
      roots.out.set(bed.out.subarray(0, n * 3), count * 3)
      roots.own.set(bed.own.subarray(0, n * 4), count * 4)
      roots.bone.set(bed.bone.subarray(0, n * 4), count * 4)
      roots.weight.set(bed.weight.subarray(0, n * 4), count * 4)
      count += n
    }
    if (cache.size > 20000) cache.clear()
    const g = mesh.geometry as InstancedBufferGeometry
    g.instanceCount = count
    for (const [name, size] of [['rootAt', 3], ['rootOut', 3], ['own', 4], ['skinIndex', 4], ['skinWeight', 4]] as const) {
      const attribute = g.attributes[name] as InstancedBufferAttribute
      attribute.clearUpdateRanges()
      attribute.addUpdateRange(0, count * size)
      attribute.needsUpdate = true
    }
  }

  /** The plants of one triangle. They are always the same ones, so nothing changes when the player comes back. */
  private sow(tri: number, { density, size, lawn }: Pick<Layer, 'density' | 'size' | 'lawn'>): Roots | null {
    const s = this.surface
    let seed = (tri + 1) * 7919
    const rnd = () => {
      seed = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x9e3779b9
      return ((seed ^ (seed >>> 13)) >>> 0) / 4294967296
    }
    const wanted = Math.floor(s.bindArea(tri) * density + rnd())
    const keep: Anchor[] = [], lush: number[] = []
    for (let i = 0; i < wanted; i++) {
      let b1 = rnd(), b2 = rnd()
      if (b1 + b2 > 1) [b1, b2] = [1 - b1, 1 - b2]
      const a = { tri, b0: 1 - b1 - b2, b1, b2 }, level = s.bindNormal(a, scratch).y
      const turf = lawn && !DESERT ? smoothstep(0.66, 0.82, level) * (1 - smoothstep(125, 160, s.bindPoint(a, scratch).y)) * 0.7 : 0
      const lushness = Math.max(s.grip(a), turf)
      if (lushness < 0.42 + 0.22 * rnd() || (density === LAYERS.ferns.density && level < 0.6)) continue
      keep.push(a)
      lush.push(lushness)
    }
    if (!keep.length) return null
    const roots = emptyRoots(keep.length), p = new Vector3()
    keep.forEach((a, i) => {
      s.bindPoint(a, p).toArray(roots.at, i * 3)
      s.bindNormal(a, p).toArray(roots.out, i * 3)
      // on the slender horn the coarse locks would bury what they grow on
      const fine = DESERT && size === MANTLE.size ? 1 - 0.55 * smoothstep(118, 150, roots.at[i * 3 + 1] / s.scale) : 1
      roots.own.set([(i + rnd()) / keep.length, rnd(), fine * (size[0] + (size[1] - size[0]) * rnd() ** 1.4) * (0.55 + 0.45 * lush[i]), DESERT ? s.lawn(a) : lush[i]], i * 4)
      s.skinAt(a, roots.bone, roots.weight, i * 4)
    })
    return roots
  }
}

const scratch = new Vector3()

const joined = (parts: Roots[]): Roots => {
  const all = emptyRoots(parts.reduce((n, p) => n + p.at.length / 3, 0))
  let n = 0
  for (const p of parts) {
    all.at.set(p.at, n * 3)
    all.out.set(p.out, n * 3)
    all.own.set(p.own, n * 4)
    all.bone.set(p.bone, n * 4)
    all.weight.set(p.weight, n * 4)
    n += p.at.length / 3
  }
  return all
}

/** position: which edge (-1 or 1), how far from the root (0..1), which card. */
const cards = (count: number, steps: number) => {
  const position: number[] = [], uv: number[] = [], index: number[] = []
  for (let b = 0; b < count; b++) {
    const at = position.length / 3
    for (let i = 0; i <= steps; i++) for (const x of [-1, 1]) {
      position.push(x, i / steps, b)
      uv.push(0, 0)
      if (i && x > 0) {
        const d = at + i * 2 + 1
        index.push(d - 3, d - 2, d - 1, d - 1, d - 2, d)
      }
    }
  }
  return { position, uv, index }
}
