import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial, Quaternion, ShaderMaterial, Vector3,
  type Data3DTexture, type IUniform, type Texture,
} from 'three'
import { OASES, PLOT, cactusIn, palmsOf, shore, type Cactus, type CactusKind, type Oasis } from '../land'
import { standingTrees } from '../beast/grove'
import { PALM } from '../beast/shape'
import { Form } from './forms'
import { AIR, FOG, NOISE } from './paint'
import { INK } from './style'

/** Cacti are drawn this far off, and with all their ribs up to NEAR. */
const FAR = 460, NEAR = 95

/** Water, the palms round it, and the cacti of the open sand. */
export class Oases {
  readonly group = new Group()
  private readonly time: IUniform<number> = { value: 0 }
  private readonly walker: IUniform<Vector3> = { value: new Vector3() }
  private readonly beds: { kind: CactusKind; variant: number; near: boolean; mesh: InstancedMesh }[] = []
  private readonly planted = new Vector3(1e6, 0, 0)

  constructor(noise: Data3DTexture, leaves: Texture) {
    const water = new ShaderMaterial({
      transparent: true, side: DoubleSide,
      uniforms: { noiseMap: { value: noise }, time: this.time, walker: this.walker },
      vertexShader: 'attribute float deep; varying float vDeep; varying vec3 vWorld; void main(){ vDeep = deep; vWorld = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.); }',
      fragmentShader: `${AIR}\n${NOISE}\n${FOG}\n${WATER}`,
    })
    for (const o of OASES) {
      const pool = new Mesh(poolOf(o), water)
      pool.renderOrder = 4
      this.group.add(pool)
      this.group.add(standingTrees(PALM, palmsOf(o).map((p) => ({ at: new Vector3(p.x, 0, p.z), height: p.height, turn: p.turn, lean: 0.10 })), noise, leaves, this.time))
    }
    const skin = new MeshLambertMaterial({ vertexColors: true })
    for (const near of [true, false]) for (const kind of ['pillar', 'barrel', 'paddle', 'rock'] as const) for (let variant = 0; variant < (kind === 'pillar' ? 3 : 1); variant++) {
      const mesh = new InstancedMesh(MODELS[kind](near, variant), skin, near ? 90 : 420)
      mesh.castShadow = near
      mesh.receiveShadow = true
      mesh.frustumCulled = false
      mesh.count = 0
      this.beds.push({ kind, variant, near, mesh })
      this.group.add(mesh)
    }
  }

  update(dt: number, viewer: Vector3, walker: Vector3): void {
    this.time.value += dt
    this.walker.value.copy(walker)
    if (Math.hypot(viewer.x - this.planted.x, viewer.z - this.planted.z) < 12) return
    this.planted.copy(viewer)
    const found: { c: Cactus; far: number }[] = [], i0 = Math.floor(viewer.x / PLOT), j0 = Math.floor(viewer.z / PLOT), reach = Math.ceil(FAR / PLOT)
    for (let i = i0 - reach; i <= i0 + reach; i++) for (let j = j0 - reach; j <= j0 + reach; j++) {
      const c = cactusIn(i, j), far = c ? Math.hypot(c.x - viewer.x, c.z - viewer.z) : Infinity
      if (c && far < FAR) found.push({ c, far })
    }
    const m = new Matrix4(), q = new Quaternion(), up = new Vector3(0, 1, 0), at = new Vector3(), size = new Vector3()
    for (const { kind, variant, near, mesh } of this.beds) {
      mesh.count = 0
      for (const { c, far } of found) {
        if (c.kind !== kind || far < NEAR !== near || (kind === 'pillar' && Math.floor(c.turn * 10) % 3 !== variant) || mesh.count >= mesh.instanceMatrix.count) continue
        // the furthest rise out of the sand instead of popping up
        const grown = Math.min(1, (FAR - far) / 60)
        mesh.setMatrixAt(mesh.count++, m.compose(at.set(c.x, c.y - 0.15, c.z), q.setFromAxisAngle(up, c.turn), size.setScalar(c.size * grown)))
      }
      mesh.instanceMatrix.needsUpdate = true
    }
  }
}

const poolOf = (o: Oasis): BufferGeometry => {
  const position: number[] = [], deep: number[] = [], index: number[] = [], around = 112, rings = 7
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= around; i++) {
    const a = (i / around) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a)
    // the shore is where the distance to it is nought along this ray
    const edge = o.radius - shore(o, o.x + c * o.radius, o.z + s * o.radius), r = edge * (1 - (1 - j / rings) ** 1.6)
    position.push(o.x + c * r, 0.07, o.z + s * r)
    deep.push(edge - r)
    if (i && j) {
      const d = j * (around + 1) + i
      index.push(d - around - 2, d - around - 1, d - 1, d - 1, d - around - 1, d)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setAttribute('deep', new BufferAttribute(new Float32Array(deep), 1))
  g.setIndex(index)
  return g
}

const WATER = /* glsl */`
  uniform float time; uniform vec3 walker; varying float vDeep; varying vec3 vWorld;
  void main() {
    vec3 toEye = cameraPosition - vWorld; float seen = length(toEye); vec3 V = toEye / seen;
    vec2 p = vWorld.xz;
    float calm = exp(-seen / 90.);
    vec2 a = texture(noiseMap, vec3(p / 5.3 + time * vec2(.012, .017), time * .021)).rg - .5, b = texture(noiseMap, vec3(p / 1.7 - time * vec2(.021, .013), time * .034)).ba - .5;
    vec2 slope = a * .16 + b * .10 * calm;
    // rings from wading feet
    vec2 off = p - walker.xz; float r = length(off);
    slope += off / max(r, .1) * cos(r * 9. - time * 7.) * exp(-r * .9) * .22 * step(walker.y, 1.);
    vec3 N = normalize(vec3(slope.x, 1., slope.y)), R = reflect(-V, N);
    float slant = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
    float deep = smoothstep(0., 9., vDeep), sun = max(dot(R, SUN_DIR), 0.);
    ${INK ? /* glsl */`
    float wave = smoothstep(.55, .75, texture(noiseMap, vec3(p.x / 3., p.y / 14., time * .02)).r);
    vec3 c = wash(PAPER, vec4(.06 + .14 * wave, .30 * (1. - deep), 0., .22 + .50 * deep + .16 * wave));` : /* glsl */`
    vec3 c = mix(mix(vec3(.46, .56, .42), vec3(.16, .46, .46), smoothstep(0., .30, deep)), vec3(.045, .245, .300), deep);
    c = mix(c, airColor(normalize(vec3(R.x, abs(R.y) + .02, R.z))), clamp(slant * 1.15, 0., .92));
    c += vec3(1., .93, .75) * (pow(sun, 420.) * .9 + pow(sun, 40.) * .10);`}
    float keep = exp(-fogDepth(-toEye, cameraPosition.y));
    gl_FragColor = vec4(mix(airColor(-V), c, keep), smoothstep(.02, .9, vDeep) * .94);
  }`

const paint = (r: number, g: number, b: number): Color => new Color(r, g, b)
const GROOVE = paint(0.030, 0.085, 0.045), CREST = paint(0.190, 0.300, 0.130), PALE = paint(0.330, 0.390, 0.190)
const PINK = paint(0.72, 0.12, 0.20), GOLD = paint(0.85, 0.52, 0.10), WHITE = paint(0.85, 0.78, 0.62)
const luck = (i: number): number => Math.abs((Math.sin(i * 57.3 + 4.1) * 43758.5453) % 1)

/** All one unit tall, standing on the ground. */
const MODELS: Record<CactusKind, (near: boolean, variant: number) => BufferGeometry> = {
  pillar: (near, variant) => {
    const f = new Form(), sides = near ? 22 : 8, steps = near ? 9 : 5
    const trunk = Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      return [0.012 * Math.sin(t * 4 + variant), t < 0.5 ? t * 1.7 - 0.02 : 0.83 + (t - 0.5) * 0.34, 0, 0.062 * (0.88 + 0.22 * Math.sin(t * 2.6)) * Math.sqrt(Math.max(0.02, 1 - Math.max(0, (t - 0.62) / 0.38) ** 2.2))]
    })
    f.tube(trunk, sides, GROOVE, CREST, near)
    const arms = [[2, 0.40], [3, 0.55], [1, 0.33]][variant][0]
    for (let k = 0; k < arms; k++) {
      const a = k * 2.5 + variant * 1.1, y = 0.34 + 0.13 * k + 0.05 * variant, tall = 0.26 + 0.12 * luck(k + variant * 5), out = 0.135 + 0.03 * luck(k + 9), c = Math.cos(a), s = Math.sin(a)
      const arm = [[0.02, 0, 0.032], [0.08, 0.004, 0.040], [out * 0.92, 0.030, 0.043], [out, 0.09, 0.044], [out * 1.01, 0.09 + tall * 0.55, 0.045], [out, 0.09 + tall * 0.88, 0.034], [out, 0.09 + tall, 0.006]]
      f.tube(arm.map(([r, h, w]) => [c * r, y + h, s * r, w]), near ? 16 : 6, GROOVE, CREST, near)
      if (near) for (let b = 0; b < 4; b++) f.ball(c * out + 0.016 * Math.cos(b * 1.6), y + 0.09 + tall, s * out + 0.016 * Math.sin(b * 1.6), 0.010, 0.013, 0.010, 0, WHITE, WHITE, 5, 3)
    }
    if (near) for (let b = 0; b < 7; b++) f.ball(trunk.at(-1)![0] + 0.024 * Math.cos(b * 0.9), 0.995, 0.024 * Math.sin(b * 0.9), 0.012, 0.016, 0.012, 0, WHITE, WHITE, 5, 3)
    return f.build()
  },
  barrel: (near) => {
    const f = new Form()
    for (const [x, z, r] of [[0, 0, 0.52], [0.68, 0.16, 0.36], [-0.34, 0.62, 0.30], [0.22, -0.66, 0.26]]) {
      const n = near ? 8 : 4
      f.tube(Array.from({ length: n + 1 }, (_, i) => {
        const v = -0.35 + (i / n) * 1.92
        return [x, r * 0.95 * (Math.sin(v) + 0.34), z, Math.max(0.01, r * Math.cos(v))]
      }), near ? 26 : 8, GROOVE, PALE, near, 0.86)
      if (near) for (let b = 0; b < 9; b++) f.ball(x + r * 0.27 * Math.cos(b * 0.7), r * 1.26, z + r * 0.27 * Math.sin(b * 0.7), r * 0.075, r * 0.11, r * 0.075, 0, GOLD, GOLD, 5, 3)
    }
    return f.build()
  },
  paddle: (near) => {
    const f = new Form(), n = near ? 10 : 6, m = near ? 7 : 4
    const pads = [[0, 0.22, 0, 0.17, 0.24, 0.3], [0.13, 0.50, 0.05, 0.13, 0.18, 0.9], [-0.15, 0.47, -0.04, 0.14, 0.19, -0.3], [0.23, 0.74, 0.12, 0.10, 0.14, 1.6], [0.03, 0.78, -0.02, 0.11, 0.15, 0.2], [-0.27, 0.70, -0.10, 0.10, 0.14, -0.9], [-0.10, 0.76, 0.08, 0.09, 0.13, 1.2],
      [0.40, 0.18, 0.16, 0.15, 0.20, 1.3], [0.50, 0.42, 0.12, 0.11, 0.15, 0.4], [-0.36, 0.16, 0.22, 0.13, 0.18, 2.2]]
    pads.forEach(([x, y, z, w, h, turn], i) => {
      f.ball(x, y, z, w, h, 0.036, turn, CREST, PALE, n, m, 0.12 * Math.sin(i * 2))
      if (near && i > 2 && i !== 7) for (let b = -1; b <= 1; b++) f.ball(x + Math.cos(turn) * b * w * 0.6, y + h * (1 - 0.18 * b * b), z - Math.sin(turn) * b * w * 0.6, 0.020, 0.032, 0.020, 0, PINK, PINK, 5, 4)
    })
    return f.build()
  },
  rock: (near) => {
    const f = new Form(), low = paint(0.23, 0.115, 0.060), high = paint(0.56, 0.36, 0.215)
    f.ball(0, 0.22, 0, 0.74, 0.62, 0.58, 0.4, low, high, near ? 9 : 6, near ? 6 : 4).ball(0.58, 0.06, 0.34, 0.40, 0.36, 0.34, 1.2, low, high, 7, 4).ball(-0.52, 0.04, 0.46, 0.27, 0.24, 0.30, 2.1, low, high, 6, 4)
    const g = f.build(), p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      // broken along beds, as sandstone is; equal corners must move alike
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.16 * Math.sin(x * 7.1 + y * 3.3) * Math.sin(z * 6.3 - y * 4.7)
      p.setXYZ(i, x * k, (Math.round(y * 9) / 9) * 0.6 + y * 0.4, z * k)
    }
    const flat = g.toNonIndexed()
    flat.computeVertexNormals()
    return flat
  },
}
