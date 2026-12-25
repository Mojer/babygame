import {
  AdditiveBlending, BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, NormalBlending, PlaneGeometry, ShaderMaterial,
  Vector3, type Camera, type Data3DTexture, type IUniform,
} from 'three'
import { FIRST_HOLD, ROUTE } from './beast/field'
import type { Anchor } from './beast/surface'
import { NOISE } from './look/paint'
import { INK } from './look/style'
import type { Sim } from './sim'
import type { Gust } from './wind'

const WISPS = 240, MOTES = 110

/** Makes the wind readable: seeds circling where the glove goes, wisps where the air climbs, a spark over the way on. */
export class GustView {
  readonly group = new Group()
  private readonly marks: Mark[]
  private readonly seal: Mark
  private readonly columns: { gust: Gust; mesh: Mesh }[]
  private readonly guide: Mesh
  private readonly guideLight: IUniform<number> = { value: 1 }
  private readonly entries: Anchor[]
  private readonly time: IUniform<number> = { value: 0 }

  constructor(private readonly sim: Sim, noise: Data3DTexture) {
    this.marks = sim.caves.list.map(() => new Mark(this.time, noise, 1))
    this.seal = new Mark(this.time, noise, 1.25)
    const at = (p: readonly number[]) => sim.surface.anchorAtBind(new Vector3(p[0], p[1], p[2]).multiplyScalar(sim.motion.scale))
    this.entries = [FIRST_HOLD, ...ROUTE.trails.map((t) => t.points[0])].map(at)
    this.guide = new Mesh(new PlaneGeometry(2, 2), glowing({
      uniforms: { light: this.guideLight },
      vertexShader: 'varying vec2 at; void main(){ at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: SPARK,
    }))
    ;(this.guide.material as ShaderMaterial).depthTest = false
    this.guide.renderOrder = 5
    const ribbon = ribbons()
    this.columns = [...sim.caves.list.map((c) => c.gust), sim.caves.rescue].map((gust) => {
      const mesh = new Mesh(ribbon, glowing({
        uniforms: { from: { value: gust.from }, bend: { value: gust.bend }, to: { value: gust.to }, rate: { value: 0 }, span: { value: 0 }, time: this.time },
        vertexShader: WISP,
        fragmentShader: WISP_PAINT,
      }))
      mesh.frustumCulled = false
      return { gust, mesh }
    })
    this.group.add(this.guide, this.seal.group, ...this.marks.map((m) => m.group), ...this.columns.map((c) => c.mesh))
  }

  update(dt: number, camera: Camera): void {
    this.time.value += dt
    this.pointTheWay(camera)
    const { caves, surface } = this.sim
    caves.list.forEach((cave, i) => {
      this.marks[i].lay(surface.point(cave.anchor), surface.normal(cave.anchor), cave.awake ? 1 : cave.waking)
    })
    this.seal.lay(this.sim.summit(), UP, this.sim.finished ? 1 : this.sim.seal)
    for (const { gust, mesh } of this.columns) {
      mesh.visible = gust.open
      const length = gust.from.distanceTo(gust.bend) + gust.bend.distanceTo(gust.to), { rate, span } = (mesh.material as ShaderMaterial).uniforms
      rate.value = gust.speed / length
      span.value = 7 / length
    }
  }

  /** A spark over the next ledge up, the same size on screen however far it is. */
  private pointTheWay(camera: Camera): void {
    const { player: p, surface, caves } = this.sim
    const next = p.mode === 'ground' && !caves.highest ? this.entries[0]
      : p.mode === 'beast' ? this.entries.find((a, i) => i > 0 && surface.point(a).y > p.position.y + (p.climbing ? 0 : 2)) : undefined
    this.guide.visible = !!next && !caves.near(p.position)
    if (!next) return
    surface.point(next, this.guide.position).y += 1.6 + 0.2 * Math.sin(this.time.value * 2.5)
    this.guide.scale.setScalar(0.040 * Math.max(6, this.guide.position.distanceTo(camera.position)))
    this.guide.quaternion.copy(camera.quaternion)
    // never on top of the player
    const a = this.guide.position.clone().project(camera), b = p.position.clone().project(camera)
    const clear = Math.min(1, Math.max(0, (Math.hypot((a.x - b.x) * 1.6, a.y - b.y) - 0.06) / 0.12))
    this.guideLight.value = (0.75 + 0.25 * Math.sin(this.time.value * 2.5)) * clear
  }
}

/** Seeds and threads of air turning over one spot; golden while the wind sleeps, pale once it is awake. */
class Mark {
  readonly group = new Group()
  private readonly wake: IUniform<number> = { value: 0 }

  constructor(time: IUniform<number>, noise: Data3DTexture, size: number) {
    const uniforms = { time, wake: this.wake, noiseMap: { value: noise } }
    const swirl = new Mesh(new PlaneGeometry(10, 10), glowing({ uniforms, vertexShader: 'varying vec2 at; void main(){ at = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: SWIRL }))
    swirl.position.z = 0.42
    const motes = new Mesh(quads(MOTES), glowing({ uniforms, vertexShader: MOTE, fragmentShader: MOTE_PAINT }))
    motes.frustumCulled = false
    this.group.add(swirl, motes)
    this.group.scale.setScalar(size)
  }

  lay(at: Vector3, normal: Vector3, wake: number): void {
    this.group.position.copy(at)
    this.group.quaternion.setFromUnitVectors(FORWARD, normal)
    this.wake.value = wake
  }
}

const UP = new Vector3(0, 1, 0), FORWARD = new Vector3(0, 0, 1)

const glowing = (parts: { uniforms: Record<string, IUniform>; vertexShader: string; fragmentShader: string }): ShaderMaterial => new ShaderMaterial({
  ...parts, transparent: true, depthWrite: false, side: 2, blending: INK ? NormalBlending : AdditiveBlending,
})

const luck = (i: number, k: number): number => Math.abs((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1)

const instanced = (position: number[], index: number[], count: number, seed: (i: number) => number[]): InstancedBufferGeometry => {
  const g = new InstancedBufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3))
  g.setIndex(index)
  g.setAttribute('seed', new InstancedBufferAttribute(new Float32Array(Array.from({ length: count }, (_, i) => seed(i)).flat()), 4))
  g.instanceCount = count
  return g
}

const quads = (count: number): InstancedBufferGeometry =>
  instanced([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], [0, 1, 2, 2, 1, 3], count, (i) => [luck(i, 1), luck(i, 2), luck(i, 3), luck(i, 4)])

const ribbons = (): InstancedBufferGeometry => {
  const position: number[] = [], index: number[] = [], steps = 12
  for (let i = 0; i <= steps; i++) {
    position.push(-1, i / steps, 0, 1, i / steps, 0)
    if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1)
  }
  return instanced(position, index, WISPS, (i) => [(i * 0.618034) % 1, i * 2.39996, 1 + 5 * ((i * 0.754877) % 1), luck(i, 4)])
}

const GOLD = INK ? 'vec3(.70, .36, .13)' : 'vec3(1., .74, .36)', PALE = INK ? 'vec3(.20, .33, .38)' : 'vec3(.70, .98, .90)'

const SWIRL = /* glsl */`
  uniform float time, wake; varying vec2 at; ${NOISE}
  void main() {
    float r = length(at), a = atan(at.y, at.x), drift = texture(noiseMap, vec3(at * .09, time * .03)).r;
    float spin = a * 3. - log(r + .15) * 6.5 + time * (.9 + 1.6 * wake) + drift * 5.;
    float thread = pow(.5 + .5 * sin(spin), 26.) + .55 * pow(.5 + .5 * sin(spin * 2. + 1.7), 40.);
    float ring = smoothstep(1.1, 2.3, r) * smoothstep(4.4, 2.9, r);
    float a0 = (thread * ${INK ? '.95' : '.62'} + .05) * ring * (.72 + .28 * sin(time * 2.2));
    gl_FragColor = vec4(mix(${GOLD}, ${PALE}, wake), a0);
  }`

const MOTE = /* glsl */`
  attribute vec4 seed; uniform float time, wake; varying vec2 at; varying float strong;
  void main() {
    float life = fract(seed.z + time * (.05 + .06 * seed.w) * (1. + 4. * wake)), a = seed.x * 6.2832 + time * (.35 + .5 * seed.y) * (1. + 1.8 * wake) + life * 2.;
    float r = 1.5 + 1.7 * seed.y + .22 * sin(time * 1.3 + seed.w * 20.);
    vec3 p = vec3(cos(a) * r, sin(a) * r, .20 + life * mix(1.5, 5., wake));
    vec4 v = modelViewMatrix * vec4(p, 1.);
    // a seed never shrinks below a pixel or two
    v.xy += position.xy * max(.030 + .035 * seed.w, -v.z * .0016);
    at = position.xy; strong = sin(3.1416 * life) * (.45 + .55 * seed.w);
    gl_Position = projectionMatrix * v;
  }`
const MOTE_PAINT = /* glsl */`
  uniform float wake; varying vec2 at; varying float strong;
  void main() { float r = dot(at, at); gl_FragColor = vec4(mix(${GOLD}, ${PALE}, wake), exp(-r * 4.) * (1. - smoothstep(.7, 1., r)) * strong); }`

const WISP = /* glsl */`
  attribute vec4 seed; uniform vec3 from, bend, to; uniform float time, rate, span; varying vec2 at; varying float strong;
  vec3 path(float t) {
    float u = 1. - t, a = seed.y + t * 5., r = seed.z * (1. - .3 * t);
    return from * u * u + bend * 2. * u * t + to * t * t + vec3(cos(a) * r, 0., sin(a) * r);
  }
  void main() {
    float t = fract(seed.x + time * rate), s = t + position.y * span * (.5 + seed.w);
    vec3 p = path(s), way = normalize(path(s + .004) - p), eye = cameraPosition - p;
    p += normalize(cross(way, eye)) * position.x * max(.028, length(eye) * .0010);
    at = position.xy; strong = sin(3.1416 * t) * smoothstep(1.5, 5., length(eye));
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }`
const WISP_PAINT = /* glsl */`
  varying vec2 at; varying float strong;
  void main() { gl_FragColor = vec4(${PALE}, (1. - at.x * at.x) * sin(3.1416 * at.y) * strong * ${INK ? '.75' : '.42'}); }`

const SPARK = /* glsl */`
  uniform float light; varying vec2 at;
  void main() {
    float r = length(at), edge = 1. - smoothstep(.75, 1., r);
    float rays = exp(-abs(at.x) * 34.) * exp(-abs(at.y) * 4.2) + exp(-abs(at.y) * 34.) * exp(-abs(at.x) * 6.);
    ${INK
      ? 'float a = clamp(1. - smoothstep(.16, .20, max(abs(at.x) * 1.5, abs(at.y))) + rays * .5, 0., 1.); gl_FragColor = vec4(.76, .24, .15, a * light * edge);'
      : 'gl_FragColor = vec4(mix(vec3(1., .70, .28), vec3(1., .96, .84), exp(-r * r * 60.)), clamp(exp(-r * r * 90.) + rays * .85 + exp(-r * 6.) * .30, 0., 1.) * light * edge);'}
  }`
